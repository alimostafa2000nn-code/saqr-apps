// اختبار lootinv.js من غير متصفح — شغّله من جذر الريبو: node tests/lootinv.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
await import('../src/modules/lootinv.js');
const LI = await import('../src/modules/lootinv.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const { INV, ITEMS, CFG, capacity, used, free, addItem, removeItem, count, setBackpack,
  equipArmor, absorb, repairArmor, useItem, tickHeal, boostSpeed, canUse, buildingKind,
  makeDropContents, dropSpot } = LI;

/* ---- السعة ومستويات الشنطة (129، 140، 413، 645) ---- */
LI.resetMatch();
ok(capacity() === CFG.baseSlots, 'من غير شنطة: ' + capacity() + ' خانة');
setBackpack(1); ok(capacity() === CFG.baseSlots + 4, 'شنطة ١: ' + capacity());
setBackpack(3); ok(capacity() === CFG.baseSlots + 12, 'شنطة ٣: ' + capacity());
setBackpack(2); ok(capacity() === CFG.baseSlots + 8, 'تبديل لشنطة ٢ بيرجّع السعة لـ' + capacity());

/* ---- إضافة وتكديس ---- */
LI.resetMatch();
setBackpack(3);
addItem('bandage', 10);
ok(count('bandage') === 10 && INV.slots.filter(x=>x.id==='bandage').length === 2, 'الباندج بيتكدس ٨ في الخانة والتاني في خانة تانية: ' + count('bandage'));
addItem('bandage', 4);
ok(count('bandage') === 14, 'باقي الباندج اتضاف: ' + count('bandage'));
addItem('medkit', 4);
ok(used() <= capacity(), 'مش بنعدي السعة: ' + used() + '/' + capacity());
const before = count('medkit');
addItem('medkit', 4);
ok(count('medkit') >= before && used() <= capacity(), 'السعة بتمنع الزيادة');

/* ---- الدروع: بتقلل مش بتمنع (898)، الصدر بس (410)، الانفجار بنص (423) ---- */
LI.resetMatch();
INV.equip.vest = { id: 'vest3', lvl: 3, dur: 130, max: 130, broken: false };
const chest = absorb('chest', 100, {});
ok(chest.dmg === 45, 'سترة ٣ على الصدر: ١٠٠ → ' + chest.dmg);
const arm = absorb('arm', 100, {});
ok(arm.dmg === 100, 'الدراع مش محمي بالسترة: ١٠٠ → ' + arm.dmg);
const boom = absorb('chest', 100, { explosive: true });
ok(boom.dmg === 73, 'الانفجار بيقلل بنص النسبة: ١٠٠ → ' + boom.dmg);
INV.equip.helmet = { id: 'helmet3', lvl: 3, dur: 110, max: 110, broken: false };
const head = absorb('head', 100, {});
ok(head.dmg === 45, 'خوذة ٣ على الراس: ١٠٠ → ' + head.dmg);
INV.equip.helmet.broken = true; INV.equip.helmet.dur = 0;
const headBroken = absorb('head', 100, {});
ok(headBroken.dmg === 100, 'خوذة مكسورة مش بتحمي (411)');
INV.equip.vest = null; INV.equip.pan = true;
const back = absorb('belly', 100, { behind: true });
ok(back.dmg === 60, 'الطاسة على الظهر بتحمي من ورا (386): ١٠٠ → ' + back.dmg);

/* ---- التلف والإصلاح (412، 641) ---- */
LI.resetMatch();
INV.equip.vest = { id: 'vest2', lvl: 2, dur: 90, max: 90, broken: false };
for (let i = 0; i < 8; i++) absorb('chest', 40, {});
ok(INV.equip.vest.dur < 90, 'الدرع بيتلف مع الضرب: ' + Math.round(INV.equip.vest.dur));
addItem('repairkit', 1);
const r = repairArmor('vest');
ok(r === 1 && INV.equip.vest.dur > 0, 'شنطة الإصلاح بترجّع الدرع');

/* ---- العلاج (141، 753-755، 419) ---- */
LI.resetMatch();
INV.hp = 40;
addItem('firstaid', 1);
ok(canUse('firstaid'), 'الإسعاف الأولي ينفع وانت مصاب');
const dur = useItem('firstaid', 40);
ok(dur > 0, 'استخدام الإسعاف بياخد وقت: ' + dur + 'ث');
ok(count('firstaid') === 0, 'الإسعاف اتشال من الشنطة');
let done = null;
for (let i = 0; i < 200 && !done; i++) done = tickHeal(0.05, 40);
ok(!!done, 'العلاج بيخلص');
ok(INV.hp === 75, 'الإسعاف الأولي بيوقف عند ٧٥ (753): ' + INV.hp);
INV.hp = 40; addItem('medkit', 1); useItem('medkit', 40);
for (let i = 0; i < 300 && INV.heal; i++) tickHeal(0.05, 40);
ok(INV.hp === 100, 'شنطة الإسعاف بترجع الصحة كاملة (754): ' + INV.hp);
INV.hp = 90; addItem('bandage', 1); addItem('medkit', 1);
ok(!canUse('bandage'), 'الباندج بيقف عند ٧٥ (755)');
ok(canUse('medkit'), 'شنطة الإسعاف بس اللي تكمّل فوق ٧٥');

/* ---- الطاقة (142، 417، 758) ---- */
LI.resetMatch();
INV.hp = 70; addItem('energy', 1); useItem('energy', 70);
for (let i = 0; i < 120 && INV.heal; i++) tickHeal(0.05, 70);
ok(INV.boost > 0, 'مشروب الطاقة بيملا شريط الطاقة: ' + Math.round(INV.boost));
const hp0 = INV.hp;
for (let i = 0; i < 40; i++) tickHeal(0.05, INV.hp);
ok(INV.hp > hp0, 'شريط الطاقة بيرجّع صحة بالتدريج: ' + Math.round(INV.hp));
ok(boostSpeed() > 1, 'الطاقة بتزوّد السرعة: ' + boostSpeed().toFixed(3));
addItem('adrenaline', 1); INV.boost = 0; useItem('adrenaline', 80);
for (let i = 0; i < 120 && INV.heal; i++) tickHeal(0.05, 80);
ok(INV.boost >= 99, 'الأدرينالين بيملا الطاقة كاملة (758): ' + Math.round(INV.boost));

/* ---- نوع المبنى (772، 773) ---- */
ok(buildingKind({ id: 'town_house_row_12', material: 'mud_brick', floors: 1 }) === 'house', 'بيت شعبي = house');
ok(buildingKind({ id: 'tunnel_bunker_2', material: 'stone', floors: 1 }) === 'military', 'بنكر = military');
ok(buildingKind({ id: 'town_b_004', material: 'concrete', floors: 3 }) === 'clinic', 'عمارة كبيرة = علاج أكتر');
ok(buildingKind({ id: 'farm_barn_1', material: 'wood', floors: 1 }) === 'farm', 'عزبة = farm');

/* ---- صندوق الرعاية (724، 725، 737) ---- */
const drop = makeDropContents(() => 0.1);
ok(drop.some(x => x.kind === 'weapon'), 'الصندوق فيه سلاح');
ok(drop.some(x => x.id === 'vest3'), 'الصندوق فيه درع مستوى ٣ (737)');
ok(drop.some(x => x.id === 'helmet3'), 'الصندوق فيه خوذة مستوى ٣');
const mapJ = { bounds: { max: [450, 0, 450] }, buildings: [{ id: 'b', position: [10, 0, 10], size: [10, 6, 10] }] };
let inside = 0, roof = 0, outside = 0;
// مولّد مثبّت: الاختبار ده كان بيقع عشوائيًا كل ~٤ تشغيلات لما Math.random يطلعش نقطة بره
let _seed = 987654321;
const rnd = () => { _seed = (_seed * 1103515245 + 12345) & 0x7fffffff; return _seed / 0x7fffffff; };
for (let i = 0; i < 4000; i++) {
  const s = dropSpot(mapJ, rnd);
  if (Math.abs(s.x) > 450) outside++;
  else if (s.y > 1) roof++;
  else inside++;
}
ok(outside > 0, 'الصندوق ممكن يقع بره الحدود (734): ' + outside);
ok(roof > 0, 'الصندوق ممكن يقع على سطح: ' + roof);
ok(inside > 0, 'وغالبًا على الأرض: ' + inside);

console.log('\n' + (fail ? 'FAILED ' + fail + ' / ' : 'ALL LOOTINV TESTS PASSED (') + (pass + fail) + (fail ? '' : ' passed)'));
process.exit(fail ? 1 : 0);
