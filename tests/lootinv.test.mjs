// اختبار lootinv.js من غير متصفح — شغّله من جذر الريبو: node tests/lootinv.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
await import('../src/modules/lootinv.js');
const LI = await import('../src/modules/lootinv.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const { INV, ITEMS, CFG, capacity, used, free, addItem, removeItem, count, setBackpack,
  equipArmor, absorb, repairArmor, useItem, tickHeal, boostSpeed, canUse, buildingKind,
  makeDropContents, dropSpot, levelColor, itemLabel, syncGearVisual, weightUsed, addWorld,
  medDropDue, makeMedDropContents, makeArmorDropContents, flareAt, callDrop, teamNeeds, itemParts, wouldOverflow, overflowTag, armorPct, armorText, toggleAuto, autoList, takeBagItem, takeAllBag, openBag, isFull, capText, weightCap, overweight, kgOf, splitStack, tickEquip } = LI;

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

/* ---- الذخيرة كانت مش متسجلة أصلاً (باج) ---- */
LI.resetMatch(); setBackpack(3);
const gotAmmo = addItem('5.56', 60);
ok(gotAmmo === 60, 'الذخيرة بتتاخد من الأرض: ' + gotAmmo + '/60');
ok(count('5.56') === 60, 'الذخيرة في الشنطة: ' + count('5.56'));
ok(used() > 0 && used() < 6, '٦٠ طلقة بتاخد ' + used().toFixed(2) + ' خانة (٢٠ طلقة/خانة)');

/* ---- 145: حدود الوزن بالكيلو ---- */
LI.resetMatch();
ok(weightUsed() === 0, 'أول الماتش الوزن صفر');
ok(weightCap() === 9, 'سقف الوزن من غير شنطة = ٩ كجم: ' + weightCap());
setBackpack(3);
ok(weightCap() === 26, 'شنطة ٣ سقفها ٢٦ كجم: ' + weightCap());
LI.resetMatch(); setBackpack(3);
addItem('5.56', 180);
ok(Math.abs(weightUsed() - 1.8) < 0.01, '١٨٠ طلقة = ' + weightUsed().toFixed(2) + ' كجم (٠.٠١ للرصاصة)');
const capW = weightCap();
let took = 0;
for (let i = 0; i < 40; i++) took += addItem('5.56', 180);   // لغاية السقف
ok(weightUsed() <= capW + 0.001, 'الوزن مش بيعدي السقف: ' + weightUsed().toFixed(1) + '/' + capW + ' كجم');
ok(took < 40 * 180, 'السقف بيمنع زيادة (' + took + ' طلقة بس)');
// الدرع بيتلبس مش بيتشحن، فمسموح حتى لو تقيل
ok(addItem('vest3', 1) === 1, 'الدرع التقيل بيتلبس عادي مش بيتزنق في الوزن');
// القسري بيتعدى سقف الوزن (سقف ضيّق مؤقت عشان الخانات متبقاش هي اللي بتمنع)
LI.resetMatch();
const savedCap = CFG.packWeight[0];
CFG.packWeight[0] = 1;
ok(addItem('medkit', 2) === 0, 'سقف الوزن بيرفض الشنطة التقيلة (٣.٢ كجم > ١)');
ok(addItem('medkit', 2, { force: true }) === 2, 'القسري بيتعدى سقف الوزن');
ok(overweight() === true, 'overweight() بتقر الوزن الزيادة');
CFG.packWeight[0] = savedCap;

/* ---- 765: تقسيم الذخيرة ---- */
LI.resetMatch(); setBackpack(3);
addItem('5.56', 100);
const before100 = count('5.56'), slotsBefore = INV.slots.length;
const took2 = splitStack(0, 30);
ok(took2 === 30, 'التقسيم طلّع ' + took2 + ' طلقة لخانة تانية');
ok(count('5.56') === before100, 'الكمية الكلية ما اتغيرتش: ' + count('5.56'));
ok(INV.slots.length === slotsBefore + 1, 'بقى فيه خانة زيادة: ' + INV.slots.length);
ok(INV.slots[0].n === 70 && INV.slots[1].n === 30, 'التقسيم ١٠٠ → ٧٠ + ٣٠');
ok(splitStack(0) === 35, 'التقسيم من غير رقم = نص الكمية (٣٥)');
ok(splitStack(0, 999) === 34 && INV.slots[0].n === 1, 'التقسيم بيسيب طلقة على الأقل في الخانة الأصلية');
addItem('bandage', 1);
const bi = INV.slots.findIndex(x => x.id === 'bandage');
ok(splitStack(bi) === 0, 'خانة فيها واحد مش بتتقسّم');

/* ---- 779: الدرع بيتلبس بوقت ---- */
LI.resetMatch();
INV.equipTask = { kind: 'vest', id: 'vest2', opts: {}, t: 0, dur: CFG.equipDur };
const fakeP = { speedMul: 1, dead: false };
ok(tickEquip(CFG.equipDur * 0.5, fakeP) === null, 'نص الوقت: اللبس لسه ما تمّش');
ok(INV.equip.vest === null, 'السترة لسه مش متلبسة في نص الوقت');
ok(Math.abs(fakeP.speedMul - CFG.equipMoveMul) < 1e-6, 'أثناء اللبس الحركة أبطأ: ' + fakeP.speedMul);
const doneEq = tickEquip(CFG.equipDur, fakeP);
ok(doneEq && doneEq.done === true, 'اللبس خلص بعد الوقت');
ok(INV.equip.vest && INV.equip.vest.id === 'vest2', 'السترة اتلبست: ' + (INV.equip.vest || {}).id);
ok(INV.equipTask === null, 'مفيش لبس معلّق بعد ما خلص');


/* ---- 427: العتاد على الأرض باين مستواه ---- */
ok(itemLabel({ kind: 'vest', id: 'vest2', n: 1 }) === 'سترة ٢', 'اللافتة بتقول اسم السترة ومستواها: ' + itemLabel({ kind: 'vest', id: 'vest2', n: 1 }));
ok(levelColor('vest', 3) === 0xe8c060, 'سترة ٣ دهبي');
ok(levelColor('vest', 2) === 0x9b6bff, 'سترة ٢ بنفسجي');
ok(levelColor('vest', 1) === 0x8d8d8d, 'سترة ١ رمادي');
ok(levelColor('helmet', 3) !== levelColor('helmet', 1), 'الخوذة كمان بلون المستوى');
ok(levelColor('med', 0) === 0xe6e6e6, 'الأدوية لونها ثابت مش لون مستوى');


/* ---- 414: مزامنة شكل العتاد مع الموديل (آمنة لو الموديل مش موجود) ---- */
ok(syncGearVisual(null) === 0, 'من غير موديل syncGearVisual بترجع ٠ ومابتكسرش');
const fakeModel = { userData: {}, scale: { y: 1 }, add() {}, traverse() {}, updateMatrixWorld() {} };
ok(typeof syncGearVisual(fakeModel) === 'number', 'لو character مش مسجّل بترجع رقم مش استثناء');
ok(INV.gearDirty === true || INV.gearDirty === false, 'gearDirty موجودة كحالة');


/* ---- 720: صندوق علاج قبل آخر دايرة ---- */
ok(medDropDue({ stages: 5, stage: 3 }, false) === true, 'آخر دورتين: صندوق العلاج مستحق');
ok(medDropDue({ stages: 5, stage: 2 }, false) === false, 'لسه بدري: مش مستحق');
ok(medDropDue({ stages: 5, stage: 4 }, false) === true, 'آخر دورة: مستحق');
ok(medDropDue({ stages: 5, stage: 3 }, true) === false, 'لو نزل خلاص مش بينزل تاني');
ok(medDropDue(null, false) === false, 'من غير زون مفيش صندوق');
const medC = makeMedDropContents();
ok(medC.every(x => x.kind === 'med' || x.kind === 'boost'), 'صندوق العلاج فيه علاج وطاقة بس');
ok(medC.some(x => x.id === 'medkit'), 'فيه شنطة إسعاف مضمونة');

/* ---- 733: الفلير الأزرق بيجيب مدرعة ---- */
const armC = makeArmorDropContents(() => 0.9);
ok(armC.some(x => x.id === 'vest3') && armC.some(x => x.id === 'helmet3'), 'المدرعة فيها سترة ٣ وخوذة ٣');
ok(armC.some(x => x.kind === 'ballistic' || x.id === 'medkit'), 'وفيها حاجة زيادة');

/* ---- 732/733: الفلير آمن من غير مشهد ---- */
ok(flareAt(0, 0, 'blue') === null, 'الفلير من غير مشهد مابيكسرش (بيرجع null)');

/* ---- شكل سطر الذخيرة: الاسم الأول والكمية بعده ---- */
ok(itemLabel({ kind: 'ammo', id: '5.56', n: 30 }) === 'عيار 5.56 ' + String(30).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + ' طلقة', 'الذخيرة: الاسم الأول وبعده الكمية: ' + itemLabel({ kind: 'ammo', id: '5.56', n: 30 }));
ok(itemLabel({ kind: 'bag' }) === 'شنطة', 'الشنطة اسمها في اللافتة');


/* ---- 425: فريقك محتاج إيه ---- */
const tn = teamNeeds();
ok(typeof tn.count === 'number' && typeof tn.hurt === 'number', 'teamNeeds بترجع أرقام من غير squad مسجّل');
ok(tn.count === 0 && tn.hurt === 0, 'من غير squad: صفر ومابتكسرش');


/* ---- سطر العنصر: الاسم الأول والكمية بعده، كل واحد لوحده ---- */
const pp1 = itemParts({ kind: 'ammo', id: '5.56', n: 60 });
ok(pp1.name === 'عيار 5.56' && pp1.qty === '٦٠ طلقة', 'الذخيرة: الاسم الأول وبعده الكمية بكلمة واضحة');
const pp2 = itemParts({ kind: 'med', id: 'medkit', n: 1 });
ok(pp2.name === 'شنطة إسعاف' && pp2.qty === '', 'علاج واحد: مفيش كمية');
const pp3 = itemParts({ kind: 'med', id: 'bandage', n: 3 });
ok(pp3.name === 'باندج' && pp3.qty === '×٣', 'الكمية بعد الاسم لما تكون أكتر من واحد');
ok(itemLabel({ kind: 'ammo', id: '5.56', n: 60 }) === 'عيار 5.56 ٦٠ طلقة', 'itemLabel زي الأول للّي بيستخدمها');


/* ---- الشنطة: العنصر اللي ما دخلش يفضل في الشنطة (باج اللعب الحقيقي) ---- */
LI.resetMatch();
while (free() > 0) { const g = addItem('medkit', 1); if (!g) break; }
ok(isFull() === true, 'الشنطة اتملت (free=' + free() + ')');
const bag1 = { kind: 'bag', bagItems: [{ kind: 'med', id: 'bandage', n: 3 }, { kind: 'ammo', id: '5.56', n: 60 }] };
LI.openBag(bag1);
const tookFull = LI.takeAllBag();
ok(tookFull === 0, '«خد الكل» وهو مليان مابياخدش حاجة (took=' + tookFull + ')');
ok((bag1.bagItems || []).length === 2, 'والحاجة فضلت في الشنطة مش اتمسحت (left=' + (bag1.bagItems || []).length + ')');
const one = LI.takeBagItem(0);
ok(one === 0 && (bag1.bagItems || []).length === 2, '«خد» عنصر وهو مليان بيرجع ٠');

/* ---- نصّ الدخول: الذخيرة بتاخد اللي يسيب مساحة بس والباقي يفضل ---- */
LI.resetMatch();
addItem('medkit', 1); addItem('medkit', 1);
ok(isFull() === true, 'مليان تاني');
const bag2 = { kind: 'bag', bagItems: [{ kind: 'ammo', id: '5.56', n: 60 }] };
LI.openBag(bag2);
const part = LI.takeBagItem(0);
ok(part === 0 && bag2.bagItems[0].n === 60, 'ذخيرة والشنطة مليانة: ولا طلقة تاخد والـ٦٠ كلهم فضلوا');

/* ---- سلاح من غير وحدة الأسلحة: يفضل في الشنطة ---- */
LI.resetMatch();
const bag3 = { kind: 'bag', bagItems: [{ kind: 'weapon', id: 'm416', n: 1 }] };
LI.openBag(bag3);
const wg = LI.takeBagItem(0);
ok(wg === 0 && bag3.bagItems.length === 1, 'سلاح من غير وحدة أسلحة مابيضيعش');

/* ---- سطر السعة بأرقام عربية ---- */
LI.resetMatch();
addItem('5.56', 30);
const ct = LI.capText();
ok(/^[٠-٩.]+\/[٠-٩]+$/.test(ct), 'سطر السعة مقرّب وبأرقام عربية: ' + ct);


/* ---- 145: الأرقام الجديدة (قرار 12:31) والعلامة قبل الأخذ ---- */
LI.resetMatch();
ok(weightCap() === 9, 'من غير شنطة: ٩ كجم');
setBackpack(1); ok(weightCap() === 12, 'شنطة ١: ١٢ كجم');
setBackpack(2); ok(weightCap() === 18, 'شنطة ٢: ١٨ كجم');
setBackpack(3); ok(weightCap() === 26, 'شنطة ٣: ٢٦ كجم');
ok(Math.abs(kgOf('5.56', 100) - 1) < 1e-9, '١٠٠ رصاصة = ١ كجم بالظبط');
LI.resetMatch();
ok(wouldOverflow('medkit', 1) === false, 'شنطة فاضية: مفيش تعدية');
ok(overflowTag('5.56', 30) === '', 'الذخيرة الخفيفة مابتتعلمش');
// الواقع الحالي: الخانات بتتملي قبل الوزن (أقصى وزن ممكن ٣.٢ كجم في ٨ خانات) —
// فبنجرّب العلامة بسقف ضيّق مؤقت عشان نتأكد إنها بتظهر وبتقول ليه
const saveP0 = CFG.packWeight[0];
CFG.packWeight[0] = 1;
addItem('medkit', 1, { force: true });
ok(wouldOverflow('medkit', 1) === true, 'لما السقف يتقفل، العنصر التقيل بيتعلّم قبل الأخذ');
ok(overflowTag('medkit', 1).indexOf('السقف') > 0, 'العلامة بتقول ليه: ' + overflowTag('medkit', 1));
CFG.packWeight[0] = saveP0;


/* ---- شكل الأسماء: العيار لاتيني والسلاح بحروف كبيرة ---- */
ok(itemParts({ kind:'ammo', id:'5.56', n:30 }).name === 'عيار 5.56', 'العيار لاتيني: ' + itemParts({ kind:'ammo', id:'5.56', n:30 }).name);
ok(itemParts({ kind:'ammo', id:'9mm', n:30 }).name.indexOf('٩') < 0, 'مفيش أرقام عربية في العيار: ' + itemParts({ kind:'ammo', id:'9mm', n:30 }).name);
ok(itemParts({ kind:'weapon', id:'m416', n:1 }).name === 'M416', 'السلاح بحروف كبيرة: ' + itemParts({ kind:'weapon', id:'m416', n:1 }).name);


/* ---- 217: شريط الدرع منفصل ---- */
LI.resetMatch();
ok(armorPct() === 0 && armorText() === 'مفيش درع', 'من غير درع: صفر');
equipArmor('vest', 'vest2', { instant: true });
ok(armorPct() > 0.9, 'درع جديد = ١٠٠٪: ' + armorPct().toFixed(2));
INV.equip.vest.dur = INV.equip.vest.max * 0.4;
ok(Math.abs(armorPct() - 0.4) < 0.02, 'نص تالف = ٤٠٪: ' + armorPct().toFixed(2));
INV.equip.vest.broken = true;
ok(armorPct() === 0 && armorText() === 'مفيش درع', 'درع مكسور: الشريط بيختفي');

/* ---- 494/495: فلتر اللقط ---- */
LI.resetMatch();
ok(autoList().length === 6, 'ستة أزرار في الفلتر (خمسة أنواع + ذخيرتي بس)');
const before495 = LI.AUTO.med;
ok(toggleAuto('med') === !before495, 'الزر بيقلب النوع');
ok(LI.AUTO.med === !before495, 'الحالة اتغيّرت فعلاً');
toggleAuto('med');
ok(LI.AUTO.med === before495, 'والزر بيرجّعها زي ما كانت');
ok(toggleAuto('مش_نوع') === false, 'نوع مش موجود: مفيش تغيير');


/* ---- 194: تنبيه لحظة ما الزميل يتسقط ---- */
const team1 = [{ name:'أنا', me:true, hp:100 }, { name:'خالد', hp:100 }, { name:'سيف', hp:100 }];
const prev0 = { 'خالد':'up', 'سيف':'up' };
ok(LI.teamDownedEvents(team1, prev0).length === 0, 'كل الفريق سليم: مفيش تنبيه');
const team2 = [{ name:'أنا', me:true, hp:100 }, { name:'خالد', hp:0, downed:true }, { name:'سيف', hp:100 }];
const ev1 = LI.teamDownedEvents(team2, prev0);
ok(ev1.length === 1 && ev1[0].name === 'خالد' && ev1[0].kind === 'downed', 'خالد اتسقط: تنبيه واحد');
ok(LI.teamDownedEvents(team2, { 'خالد':'downed', 'سيف':'up' }).length === 0, 'مش بيتكرر كل فريم');
const team3 = [{ name:'أنا', me:true }, { name:'خالد', hp:0, dead:true }];
ok(LI.teamDownedEvents(team3, { 'خالد':'downed' })[0].kind === 'dead', 'من سقوط لموت: تنبيه موت');
ok(LI.teamDownedEvents([{ name:'أنا', me:true }], {}).length === 0, 'مفيش تنبيه على نفسك');


const owned0 = LI.AUTO_USED_AMMO_ONLY.on;
ok(LI.toggleAuto('ammoOwned') === !owned0, '«ذخيرتي بس» بيقلب');
ok(LI.AUTO_USED_AMMO_ONLY.on === !owned0, 'الحالة اتغيّرت');
LI.toggleAuto('ammoOwned');
ok(LI.AUTO_USED_AMMO_ONLY.on === owned0, 'ورجع زي ما كان');


/* ---- كل سطر بيقول حالته وليه ---- */
LI.resetMatch();
const stNormal = LI.bagRowState({ kind:'med', id:'bandage', n:2 });
ok(stNormal.disabled === false && stNormal.label === 'خد', 'عنصر عادي: زرار شغال');
const stWeapon = LI.bagRowState({ kind:'weapon', id:'m416', n:1 });
ok(stWeapon.disabled === true && stWeapon.label === 'مفيش سلاح' && stWeapon.reason.length > 0, 'سلاح من غير وحدة: معطّل وسببه مكتوب');
LI.INV.equipTask = { kind:'vest', id:'vest2', t:0, dur:1.2 };
const stBusy = LI.bagRowState({ kind:'vest', id:'vest3', n:1 });
ok(stBusy.disabled === true && stBusy.label === 'مشغول' && stBusy.reason.indexOf('بتلبس') >= 0, 'درع واللبس شغال: «مشغول» وسببه');
LI.INV.equipTask = null;
const saveP = LI.CFG.packWeight[0]; LI.CFG.packWeight[0] = 1; addItem('medkit', 1, { force: true });
const stHeavy = LI.bagRowState({ kind:'med', id:'medkit', n:1 });
ok(stHeavy.disabled === true && stHeavy.label === 'تقيل' && stHeavy.reason.indexOf('السقف') >= 0, 'تقيل: معطّل وسببه');
LI.CFG.packWeight[0] = saveP;


const stNull = LI.bagRowState(null);
ok(stNull.disabled === false && stNull.label === 'خد', 'سطر فاضي: مفيش تعطيل');
const stVest2 = LI.bagRowState({ kind:'vest', id:'vest2', n:1 });
ok(stVest2.disabled === false, 'درع من غير لبس شغال: الزرار شغال');


/* ---- 214: عجلة الأدوية ---- */
LI.resetMatch();
ok(LI.wheelSlots().length === 0, '214: من غير دوا = مفيش خانات');
addItem('bandage', 2, { force: true });
addItem('medkit', 1, { force: true });
addItem('energy', 2, { force: true });
INV.hp = 50;
const ws = LI.wheelSlots();
ok(ws.length === 3, '214: تلات خانات للأدوية اللي معاك');
ok(ws[0].id === 'bandage' && ws[2].id === 'energy', '214: العلاج قبل الطاقة');
ok(ws[0].n === 2 && ws[0].ok === true, '214: العدد على الخانة والزرار شغال');
ok(LI.wheelPick(0, 0, 4) === -1, '214: في النص = إلغاء');
ok(LI.wheelPick(0, -60, 4) === 0, '214: فوق = أول خانة');
ok(LI.wheelPick(60, 0, 4) === 1, '214: يمين = تاني خانة');
ok(LI.wheelPick(0, 60, 4) === 2, '214: تحت = تالت خانة');
ok(LI.wheelPick(-60, 0, 4) === 3, '214: شمال = رابع خانة');
ok(LI.wheelPick(12, -70, 4) === 0, '214: ميل بسيط مش بيغيّر الخانة');
ok(LI.wheelPick(0, -60, 3) === 0 && LI.wheelPick(70, 0, 3) === 1, '214: بتشتغل مع ٣ خانات كمان');
ok(LI.wheelPick(0, -5, 4) === -1, '214: حركة صغيرة = مفيش اختيار');
ok(LI.wheelPick(60, 0, 0) === -1, '214: من غير خانات = -1');
const durW = LI.wheelUse(0);
ok(durW > 0 && INV.heal && INV.heal.id === 'bandage', '214: السحب على خانة بيستخدم الدوا');
ok(LI.wheelSlots()[0].why === 'بتتعالج دلوقتي', '214: وانت بتتعالج الخانة معطّلة وسببها مكتوب');
INV.heal = null; INV.hp = 100;
ok(LI.wheelSlots()[0].ok === false && LI.wheelSlots()[0].why.indexOf('مليانة') >= 0, '214: صحة مليانة = الخانة معطّلة وسببها مكتوب');

/* ---- التخزين: إعدادات بس، والجرد مش بيتحفظ ---- */
const mem = {};
globalThis.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
LI.AUTO.med = false; LI.AUTO.ammo = true; LI.AUTO_USED_AMMO_ONLY.on = false;
LI.saveLocal();
LI.AUTO.med = true; LI.AUTO_USED_AMMO_ONLY.on = true;
LI.loadLocal();
ok(LI.AUTO.med === false && LI.AUTO.ammo === true, 'تخزين: إعدادات الالتقاط بترجع بعد إعادة التحميل');
ok(LI.AUTO_USED_AMMO_ONLY.on === false, 'تخزين: «ذخيرتي بس» بترجع كمان');
const rawSaved = JSON.parse(mem['maydan_combat_v1']);
ok(!('slots' in rawSaved) && !('backpack' in rawSaved) && !('gear' in rawSaved), 'تخزين: الجرد مش بيتحفظ — كل ماتش من الأول');

/* ---- 631/900: زراير الشنطة والدوا مش فوق زراير الحركة (hud.js:53-54) ولا فوق القنبلة (grenades.js:376) ---- */
import { readFileSync } from 'node:fs';
const SRC = readFileSync(new URL('../src/modules/lootinv.js', import.meta.url), 'utf8');
ok(!/#li-med\{[^}]*bottom:150px/.test(SRC), 'ليّوت: زر الدوا ساب 150px اللي كانت فوق «انحناء» و«التقط»');
ok(/#li-btn\{[^}]*bottom:calc\(78vmin \+ 2vmin\)/.test(SRC), 'ليّوت: زر الشنطة فوق عمود الحركة (78vmin+2)');
ok(/#li-med\{[^}]*bottom:calc\(78vmin \+ 15vmin\)/.test(SRC), 'ليّوت: زر الدوا فوقه بـ15vmin');
ok(/#li-btn\{[^}]*right:3vmin/.test(SRC) && /#li-med\{[^}]*right:3vmin/.test(SRC), 'ليّوت: الزرارين في نفس عمود الحركة بـvmin مش px');
ok(/@media \(orientation:landscape\)\{\s*#li-btn\{bottom:2vmin\}\s*#li-med\{bottom:15vmin\}\s*\}/.test(SRC), 'ليّوت: في العرضي الزرارين ينزلوا تحت العمود (مفيش مكان فوقه)');

/* ---- ٧٦٠: الزراير على عمود hud.js الرسمي (registerAction) ---- */
const regd = [];
const fakeEl = { dataset: {}, style: {}, classList: { toggle() {}, contains() { return false; } },
  addEventListener() {}, querySelector() { return null; }, appendChild() {} };
const fakeReg = { registerAction: (id, icon, cb, where) => { regd.push({ id, icon: !!icon, where, cb: typeof cb }); return fakeEl; } };
ok(LI.hookHudActions(fakeReg) === true, '٧٦٠: registerAction موجود → الزراير بتتنقل على عموده');
ok(regd.length === 2 && regd[0].id === 'inventory' && regd[1].id === 'med', '٧٦٠: الشنطة والدوا بأساميهم الرسمية');
ok(regd.every(r => r.where === 'aux'), '٧٦٠: الاتنين في صندوق aux بتاع hud.js');
ok(LI.hookHudActions(null) === false && LI.hookHudActions({}) === false, '٧٦٠: بيلد مفيهوش API → مفيش كسر، بنرجع للـCSS بتاعنا');
ok(LI.hookHudActions(fakeReg) === true && regd.length === 2, '٧٦٠: مش بيسجّل مرتين على نفس العمود');

/* ---- ٧٦٠: مواد التصنيع (بطارية/بارود) للاقتصاد — C4 ---- */
ok(ITEMS.battery && ITEMS.battery.ar === 'بطارية' && ITEMS.battery.w === 1 && ITEMS.battery.kg > 0,
  'مواد: البطارية عنصر عادي (وزن ' + (ITEMS.battery && ITEMS.battery.w) + '، ' + (ITEMS.battery && ITEMS.battery.kg) + ' كجم)');
ok(ITEMS.gunpowder && ITEMS.gunpowder.ar === 'بارود' && ITEMS.gunpowder.w === 1 && ITEMS.gunpowder.kg > 0,
  'مواد: البارود عنصر عادي');
ok(ITEMS.battery.mat === true && ITEMS.gunpowder.mat === true && ITEMS.battery.kind === 'mat',
  'مواد: متعلّمين mat:true وkind:gear — الاقتصاد بيلاقيهم من غير ما يلمس اللوت');
ok(LI.MAT_CAP.battery === 8 && LI.MAT_CAP.gunpowder === 4, 'مواد: سقف الماتش ٨ بطارية و٤ بارود');

// توزيع حقيقي: بنشغّل مولّد اللوت على خريطة حقيقية ونعدّ
const THREE = await import('three');
const shared = await import('../src/shared.js');
const lootArr = [];
shared.get('lootinv').init({ loot: lootArr, scene: new THREE.Scene(), boxes: [], bounds: 120 });
const mapJson = JSON.parse(readFileSync(new URL('../www/assets/maps/map_classic_falcon.json', import.meta.url), 'utf8'));
const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let nBat = 0, nGun = 0, nItems = 0;
const RUNS = 12;
for (let r = 0; r < RUNS; r++) {
  lootArr.length = 0;
  LI.spawnMapLoot(mapJson, mul(500 + r));
  nItems += lootArr.length;
  for (const it of lootArr) { if (it.id === 'battery') nBat++; else if (it.id === 'gunpowder') nGun++; }
}
const avgBat = nBat / RUNS, avgGun = nGun / RUNS;
ok(avgBat > 0 && avgBat <= 8, 'مواد: بطارية ' + avgBat.toFixed(2) + ' في الماتش (من ' + (nItems / RUNS).toFixed(0) + ' عنصر)');
ok(avgGun > 0 && avgGun <= 4, 'مواد: بارود ' + avgGun.toFixed(2) + ' في الماتش');
ok(avgBat > avgGun, 'مواد: البطارية أسهل من البارود (' + avgBat.toFixed(2) + ' ضد ' + avgGun.toFixed(2) + ')');

/* ---- ٧٦٠: البيوت مش فاضية — ٢-٤ عناصر جوّه كل بيت (طلب علي ١٥:٢٨) ---- */
lootArr.length = 0;
const bmap = { loot_points: [], buildings: [
  { id: 'h1', position: [10, 0, 10], size: [10, 3, 8], rotation_y: 0, material: 'mud_brick', floors: 1 },
  { id: 'h2', position: [-30, 0, 12], size: [12, 3, 9], rotation_y: 90, material: 'mud_brick', floors: 1 },
  { id: 'h3', position: [50, 0, -20], size: [8, 3, 8], rotation_y: 37, material: 'stone', floors: 1 },
  { id: 'bunker_1', position: [0, 0, 60], size: [20, 4, 14], rotation_y: 0, material: 'concrete', floors: 2 },
  { id: 'tiny', position: [70, 0, 70], size: [1.2, 2, 1.2], rotation_y: 0, material: 'mud_brick', floors: 1 },
] };
const made = LI.spawnMapLoot(bmap, mul(9));
// ٨:٣٠: لوت التغطية (cover) والذخيرة المرافقة (companion) مش من ميزانية البيوت
const insideOf = (bd) => lootArr.filter((it) => {
  if (it.cover || it.companion) return false;
  const dx = it.m.position.x - bd.position[0], dz = it.m.position.z - bd.position[2];
  const rot = (bd.rotation_y || 0) * Math.PI / 180, c = Math.cos(rot), sn = Math.sin(rot);
  const lx = dx * c + dz * sn, lz = -dx * sn + dz * c;   // عكس دوران البيت
  return Math.abs(lx) <= bd.size[0] / 2 && Math.abs(lz) <= bd.size[2] / 2;
});
const realB = bmap.buildings.filter((b) => b.id !== 'tiny');
const counts = realB.map((b) => insideOf(b).length);
ok(counts.every((c) => c >= 2 && c <= 4), '٧٦٠: كل بيت فيه ٢-٤ عناصر (' + counts.join(',') + ')');
ok(insideOf(bmap.buildings[4]).length === 0, '٧٦٠: البيت الصغير أوي (١.٢م) بيتخطى');
ok(made === lootArr.length && lootArr.filter((it) => !it.cover && !it.companion).length === counts.reduce((a, b) => a + b, 0),
  '٧٦٠: العدد اللي رجع = العناصر اللي في المشهد (' + made + ')');
ok(lootArr.every((it) => it.indoor === true || it.cover === true), '٧٦٠: عناصر البيوت متعلّمة indoor (ما عدا لوت التغطية بره)');
// ٥:٣٥: الشكل بقى شايل ارتفاعه في الجيومتري نفسه (مش offset على الميش)، فالقياس بقى على الـbounding box
const notBuried = (it) => {
  const g = it && it.m && it.m.children[0] && it.m.children[0].geometry;
  if (!g) return false;
  const bb = new THREE.Box3().setFromBufferAttribute(g.attributes.position);
  return it.m.position.y >= 0 && bb.min.y >= -0.01 && bb.max.y > 0.05;
};
ok(lootArr.every(notBuried), '٧٦٠: العنصر مش مدفون في الأرضية (قاعدته فوق ٠ والجسم واقف)');
// خريطة حقيقية: كل بيت في falcon لازم ياخد لوت
lootArr.length = 0;
const falconInside = LI.spawnMapLoot(mapJson, mul(77));
const bigB = mapJson.buildings.filter((b) => (b.size[0] / 2 - 0.9) > 0.8 && (b.size[2] / 2 - 0.9) > 0.8);
const emptyB = bigB.filter((bd) => !lootArr.some((it) => {
  const dx = it.m.position.x - bd.position[0], dz = it.m.position.z - bd.position[2];
  const rot = (bd.rotation_y || 0) * Math.PI / 180, c = Math.cos(rot), sn = Math.sin(rot);
  const lx = dx * c + dz * sn, lz = -dx * sn + dz * c;
  return Math.abs(lx) <= bd.size[0] / 2 && Math.abs(lz) <= bd.size[2] / 2;
}));
ok(emptyB.length === 0, '٧٦٠ falcon: ' + bigB.length + ' بيت كلهم فيهم لوت (فاضي: ' + emptyB.length + ')');
// إعادة التوليد على نفس الخريطة بعد التصفير = نفس العدد (مش ضعف، ومش صفر)
const n1 = lootArr.length;
LI.spawnMapLoot(mapJson, mul(77));
ok(lootArr.length === n1, '٧٦٠: إعادة spawnMapLoot على نفس الخريطة مش بتضاعف اللوت (' + lootArr.length + ' = ' + n1 + ')');
ok(lootArr.filter((it) => it.indoor).length > 0, '٧٦٠: وبعد الإعادة لسه فيه لوت في البيوت');
const falconIndoor = lootArr.filter((it) => it.indoor && !it.companion).length;
ok(falconIndoor <= CFG.interiorMax, '٧٦٠: عناصر البيوت في السقف (' + falconIndoor + ' ≤ ' + CFG.interiorMax + ')');
ok(falconInside === lootArr.length, '٧٦٠: إجمالي لوت falcon ' + falconInside + ' (بيوت ' + falconIndoor + ' + برة ' + (falconInside - falconIndoor) + ')');

LI.resetMatch(); setBackpack(3);
ok(addItem('battery', 2) > 0 && count('battery') >= 2, 'مواد: البطارية بتتاخد في الشنطة زي أي عنصر');
ok(addItem('gunpowder', 1) > 0 && count('gunpowder') >= 1, 'مواد: البارود كمان');
ok(String(itemLabel({ kind: 'gear', id: 'battery', n: 1 })).indexOf('بطارية') >= 0, 'مواد: اللافتة بتطلع اسمها العربي');

/* ---- ٧٦٠: اللوت لازم يمشي مع تصغير الخريطة (main بيعمل applyMapScale بعد التوليد) ---- */
const wfake = (typeof globalThis.window === 'object' && globalThis.window) ? globalThis.window : (globalThis.window = {});
wfake.__BOTSOBJ = () => new Array(8).fill({});
const scaleNow = LI.mapScaleNow();
ok(scaleNow > 0 && scaleNow <= 1, '٧٦٠: حجم الخريطة مع ٩ لاعبين = ' + scaleNow + ' (معامل صالح — الرقم بيتغير مع كل خريطة)');
lootArr.length = 0;
LI.spawnMapLoot(mapJson, mul(31));
const rmsOf = (arr) => Math.sqrt(arr.reduce((a, it) => a + it.m.position.x ** 2 + it.m.position.z ** 2, 0) / Math.max(1, arr.length));
const big = rmsOf(lootArr);
LI.respawnMapLoot();
const small = rmsOf(lootArr);
/* ٨/١٢: مفيش ضغط مواضع خلاص (قرار المالك) — اللوت بيفضل في مكانه المؤلف بالحرف */
ok(Math.abs(small - big) <= big * 0.15, '٧٦٠: بعد التصغير اللوت فضل في مكانه المؤلف (RMS ' + big.toFixed(0) + ' → ' + small.toFixed(0) + ')');
const scaled = JSON.parse(JSON.stringify(mapJson));
const { scaleMapJson: smj } = await import('../src/modules/world.js');
smj(scaled, scaleNow);   // نفس معامل اللوت — مش رقم مثبّت بيتقادم
const inScaled = lootArr.filter((it) => scaled.buildings.some((bd) => {
  const dx = it.m.position.x - bd.position[0], dz = it.m.position.z - bd.position[2];
  const rot = (bd.rotation_y || 0) * Math.PI / 180, c = Math.cos(rot), sn = Math.sin(rot);
  const lx = dx * c + dz * sn, lz = -dx * sn + dz * c;
  return Math.abs(lx) <= bd.size[0] / 2 && Math.abs(lz) <= bd.size[2] / 2;
})).length;
ok(inScaled >= scaled.buildings.length * 2, '٧٦٠: على الخريطة المصغّرة ' + inScaled + ' عنصر جوه ' + scaled.buildings.length + ' بيت (٢ لكل بيت على الأقل)');
/* ٨/١٢: نص الخريطة بقى من المحتوى — لازم كل اللوت يبقى جوه النص اللي اللاعب بيمشي فيه */
const halfScaled = (scaled.bounds && scaled.bounds.max && scaled.bounds.max[0]) || 0;
const outsideScaled = lootArr.filter((it) => Math.abs(it.m.position.x) > halfScaled + 1 || Math.abs(it.m.position.z) > halfScaled + 1).length;
ok(halfScaled > 0 && outsideScaled === 0, '٧٦٠: كل اللوت جوه نص الخريطة ' + halfScaled.toFixed(0) + 'م (بره: ' + outsideScaled + ')');
delete wfake.__BOTSOBJ;

/* ٧٦٠: resetMatch لازم يشيل لوت الماتش القديم — كان بيسيبه في المشهد
   فالماتش الجديد بيضيف نسخة تانية فوقه (بوكسين في نفس النقطة، اتقاس حي). */
const scene = { kids: [], add(o) { this.kids.push(o); o.parent = this; }, remove(o) { const i = this.kids.indexOf(o); if (i >= 0) this.kids.splice(i, 1); o.parent = null; } };
LI.__test.setCtx({ scene, loot: [], boxes: [], P: { x: 0, z: 0 }, map: {} });
LI.resetMatch();
ok(LI.worldLoot().length === 0, 'لوت: البداية فاضية');
const w1 = addWorld('ammo', 'ammo_762', 5, 5, { n: 30 });
const w2 = addWorld('med', 'bandage', 5, 5, { n: 1 });
ok(LI.worldLoot().length === 2 && scene.kids.length === 2, 'لوت: عنصرين اتضافوا (' + LI.worldLoot().length + ')');
LI.resetMatch();
ok(LI.worldLoot().length === 0, 'لوت: resetMatch شال لوت الماتش القديم (' + LI.worldLoot().length + ')');
ok(scene.kids.length === 0, 'لوت: ميشات اللوت اتشالت من المشهد (' + scene.kids.length + ')');
addWorld('ammo', 'ammo_762', 5, 5, { n: 30 });
ok(LI.worldLoot().length === 1 && scene.kids.length === 1, 'لوت: بعد التصفير عنصر واحد بس (' + LI.worldLoot().length + ')');
LI.resetMatch();


/* ---- ٥:٠٧: مفيش لافتة ٣D في العالم (طلب علي: «شيل اللافتة الـ٣D خالص») ---- */
{
  LI.resetMatch();
  const plain = addWorld('ammo', 'ammo_762', 6, 6, { n: 30 });
  const gear = addWorld('vest', null, 7, 6, { lvl: 2 });
  const bag = addWorld('bag', null, 8, 6, {});
  for (const pair of [['ذخيرة', plain], ['عتاد', gear], ['شنطة', bag]]) {
    const name = pair[0], it = pair[1];
    const kids = (it && it.m && it.m.children) || [];
    ok(it && it.label === null, name + ': مالوش label');
    ok(!kids.some(k => k.type === 'Sprite'), name + ': مفيش Sprite طاير');
    ok(!kids.some(k => k.geometry && k.geometry.type === 'PlaneGeometry'), name + ': مفيش لوح نص 3D');
  }
  LI.resetMatch();
}


/* ---- ٧٦٠: حالة الخوذة/السترة والبوست للـHUD ---- */
LI.resetMatch();
ok(LI.armorState().helmet === null && LI.armorState().vest === null, 'من غير عتاد: الحالتين null');
LI.equipArmor('vest', 'vest2', { instant: true });
LI.equipArmor('helmet', 'helmet1', { instant: true });
const AS = LI.armorState();
ok(AS.vest && AS.vest.lvl === 2 && AS.vest.dur > 0, 'السترة: lvl=' + (AS.vest && AS.vest.lvl) + ' dur=' + (AS.vest && AS.vest.dur));
ok(AS.helmet && AS.helmet.lvl === 1, 'الخوذة: lvl=' + (AS.helmet && AS.helmet.lvl));
ok(AS.vest.max >= AS.vest.dur && AS.vest.pct > 0 && AS.vest.pct <= 1, 'نسبة السترة 0..1: ' + AS.vest.pct);
ok(AS.vest.broken === false, 'السترة مش مكسورة');
/* ---- ٧٦٠: قايمة اللوت القريبة مش على عصا الحركة ---- */
const LI_SRC = (await import('node:fs')).readFileSync(new URL('../src/modules/lootinv.js', import.meta.url), 'utf8');
const nearCss = (LI_SRC.match(/#li-near\{[^}]*\}/) || [''])[0];
ok(/left:calc\(4vmin \+ 22vw\)/.test(nearCss), 'القايمة على يمين العصا: ' + nearCss.slice(0, 60));
ok(!/left:3vmin/.test(nearCss), 'مش عالقة على 3vmin (مكان العصا)');

/* ٧٦٠: بوابة العلاج + كسر الدرع */
LI.resetMatch();
ok(LI.healing() === false, 'مش بتتعالج في الأساس');
addItem('bandage'); INV.hp = 40;
LI.useItem('bandage', 40);
ok(LI.healing() === true, 'وانت بتتعالج: healing() بترجّع true');
ok(LI.healTaskLeft() > 0, 'فاضل وقت للعلاج: ' + LI.healTaskLeft());
LI.tickHeal(99);
ok(LI.healing() === false, 'بعد ما خلص: healing() بترجع false');
LI.equipArmor('vest', 'vest1', { instant: true });
const brk = LI.absorb('chest', 200, {});
ok(brk.broke === true && LI.armorState().vest.broken === true, 'السترة اتكسرت والفلاج اتسجل');
ok(LI.ARMOR_BREAK_FADE_MS === 400, 'زمن ومضة الكسر ٠.٤ث');


/* ---- ٥:٣٥: شكل الغنيمة لكل فئة، مش مكعب أبيض واحد (طلب علي) ---- */
{
  LI.resetMatch();
  const kinds = ['weapon', 'ammo', 'med', 'boost', 'gear', 'vest', 'helmet', 'backpack', 'pan', 'ghillie', 'ballistic', 'bag', 'drop'];   // ٩:٣٠: 'box' بقى صندوق بغطا (ميشين) وليه بلوك اختبار تحت
  const body = (it) => {
    const kids = (it && it.m && it.m.children) || [];
    return kids.filter(k => k.isMesh && k.material && k.material.vertexColors);
  };
  const geos = new Map(), boxes = new Map();
  let bodies = 0;
  for (const k of kinds) {
    const it = addWorld(k, k === 'weapon' ? 'm416' : null, 3, 3, { lvl: 2 });
    const ms = body(it);
    bodies += ms.length;
    ok(ms.length === 1, k + ': ميش جسم واحد بس (دراو كول واحد) — ' + ms.length);
    const g = ms[0] && ms[0].geometry;
    geos.set(k, g);
    const bb = new THREE.Box3().setFromBufferAttribute(g.attributes.position);
    boxes.set(k, bb);
    const ca = g.attributes.color;
    ok(!!ca && ca.count === g.attributes.position.count, k + ': كل رأس ليه لون (vertex colors)');
    ok(bb.min.y > -0.03, k + ': قاعدة الشكل على الأرض مش غرقانة فيها (' + bb.min.y.toFixed(3) + ')');
    ok(bb.max.y < 0.75, k + ': الشكل مش طاير فوق (' + bb.max.y.toFixed(2) + ')');
  }
  ok(bodies === kinds.length, 'كل فئة ليها جسم واحد: ' + bodies + '/' + kinds.length);
  ok(new Set([...geos.values()]).size === kinds.length, 'مفيش فئتين ليهم نفس الشكل (' + new Set([...geos.values()]).size + '/' + kinds.length + ')');

  const w = boxes.get('weapon'), med = boxes.get('med'), helm = boxes.get('helmet'), bag = boxes.get('bag'), ammo = boxes.get('ammo');
  ok((w.max.x - w.min.x) > 0.7 && (w.max.y - w.min.y) < 0.35, 'السلاح رفيع وطويل: طول ' + (w.max.x - w.min.x).toFixed(2) + ' وارتفاع ' + (w.max.y - w.min.y).toFixed(2));
  ok((med.max.x - med.min.x) < 0.35, 'الدوا علبة صغيرة: عرض ' + (med.max.x - med.min.x).toFixed(2));
  ok((helm.max.y - helm.min.y) < 0.25 && (helm.max.x - helm.min.x) > 0.3, 'الخوذة قبة مش علبة: ' + (helm.max.x - helm.min.x).toFixed(2) + '×' + (helm.max.y - helm.min.y).toFixed(2));
  const vol = (b) => (b.max.x - b.min.x) * (b.max.y - b.min.y) * (b.max.z - b.min.z);
  ok(vol(bag) > vol(ammo) * 4, 'شنطة الموت أكبر بكتير من صندوق الذخيرة (' + vol(bag).toFixed(3) + ' مقابل ' + vol(ammo).toFixed(3) + ')');

  // ألوان: مش أبيض مكتوم — كل فئة لونها مختلف، والعلبة فيها لونين
  const hexes = new Map();
  const firstColor = (k) => {
    const ca = geos.get(k).attributes.color.array;
    return [ca[0], ca[1], ca[2]].map(v => Math.round(v * 255));
  };
  for (const k of ['weapon', 'ammo', 'med', 'boost', 'gear', 'vest', 'bag']) hexes.set(k, firstColor(k).join(','));
  ok(new Set([...hexes.values()]).size === hexes.size, 'ألوان الفئات مختلفة: ' + [...hexes.entries()].map(e => e[0]).join(' '));
  for (const k of ['weapon', 'ammo', 'boost', 'gear', 'bag']) {
    const c = firstColor(k);
    ok(!(c[0] > 200 && c[1] > 200 && c[2] > 200), k + ': مش أبيض (' + c.join(',') + ')');
  }
  const medColors = new Set();
  { const ca = geos.get('med').attributes.color.array; for (let i = 0; i < ca.length; i += 3) medColors.add([ca[i], ca[i + 1], ca[i + 2]].map(v => v.toFixed(2)).join(',')); }
  ok(medColors.size >= 2, 'علبة الدوا فيها لونين (صليب أحمر على أبيض): ' + medColors.size);
  const wColors = new Set();
  { const ca = geos.get('weapon').attributes.color.array; for (let i = 0; i < ca.length; i += 3) wColors.add([ca[i], ca[i + 1], ca[i + 2]].map(v => v.toFixed(2)).join(',')); }
  ok(wColors.size >= 2, 'السلاح فيه أكتر من لون (جسم + مخزن): ' + wColors.size);

  // التشبّع بتاع الهيد لسه شغال على ألوان اللوت (مش شلناه)
  // ٥:٥٥: اللوت مستثنى من التشبّع، و mute() نفسها متلمستش (مستخدمة في الـHUD)
  const spread = (c) => { const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255; return Math.max(r, g, b) - Math.min(r, g, b); };
  ok(typeof LI.lootTint === 'function' && /c\.set\(lootTint\(p\.c\)\)/.test(LI_SRC), 'اللوت بيستخدم lootTint مش mute');
  ok(['0xd32f2f', '0x1e9be0', '0x8a6b1e'].every(h => spread(LI.lootTint(+h)) >= 0.85 * spread(+h)), 'lootTint بيسيب التشبّع (٨٨٪)');
  ok(['0xd32f2f', '0x1e9be0', '0x8a6b1e'].every(h => spread(LI.mute(+h)) < 0.72 * spread(+h)), 'mute() نفسها لسه بتشبّع ٤٠٪ (متلمستش)');
  ok(LI.mute(0xf2f2f2) === 0xffffff && LI.lootTint(0xf2f2f2) === 0xf2f2f2, 'الأبيض: mute بيرفعه لأبيض محروق، lootTint بيسيبه');
  // وعمود الضوء بتاع العتاد لسه موجود على العتاد بس
  const vItem = addWorld('vest', 'vest1', 9, 9, {});
  const plainItem = addWorld('gear', 'battery', 9, 9, {});
  const beam = (it) => ((it && it.m && it.m.children) || []).filter(k => k.isMesh && k.material && k.material.blending === THREE.AdditiveBlending).length;
  ok(beam(vItem) === 1 && beam(plainItem) === 0, 'عمود الضوء على العتاد بس: ' + beam(vItem) + '/' + beam(plainItem));
  LI.resetMatch();
}


/* ---- ٨:٣٠: تغطية الأسلحة — كل فئة في كل ماتش، وكل سلاح على مدى الماتشات، وذخيرته جنبه (طلب علي) ---- */
{
  const fsx = await import('node:fs');
  const mapSaha = JSON.parse(fsx.readFileSync(new URL('../www/assets/maps/map_arena_saha.json', import.meta.url), 'utf8'));
  await import('../src/modules/weapons.js');
  const D2 = await import('../src/data.js');
  const real = Object.keys(D2.WEAPONS).filter(i => !{ rifle: 1, smg: 1, shotgun: 1, sniper: 1, pistol: 1, lmg: 1, grenade: 1 }[i]);
  const cl = []; const sc = { add() {}, remove() {} };
  LI.__test.setCtx({ scene: sc, loot: cl, boxes: [], P: { x: 0, z: 0 }, map: {} });
  let sd = 11; const rr = () => { sd |= 0; sd = sd + 0x6D2B79F5 | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  LI.resetWeaponDeck();
  const seen = new Set(); let missAmmo = 0, wn = 0, catsAll = true; const calib = new Set();
  const NEED = Object.keys(LI.COVER_PER_MATCH);
  for (let m = 0; m < 12; m++) {
    LI.spawnMapLoot(mapSaha, rr);
    const cs = new Set();
    for (const it of cl) {
      if (it.kind === 'ammo') calib.add(it.id);
      if (it.kind !== 'weapon') continue;
      seen.add(it.id); cs.add(D2.WEAPONS[it.id].cat || (D2.SPEC[it.id] && D2.SPEC[it.id].category_en) || (it.id === 'knife' ? 'melee' : '?'));
      const am = D2.WEAPONS[it.id].ammo;
      if (am) { wn++; if (!cl.some(o => o.kind === 'ammo' && o.id === am && Math.hypot(o.m.position.x - it.m.position.x, o.m.position.z - it.m.position.z) < 1.2)) missAmmo++; }
    }
    if (!NEED.every(c => cs.has(c))) catsAll = false;
  }
  ok(catsAll, 'كل ماتش: كل الفئات موجودة (' + NEED.join('/') + ')');
  ok(real.every(i => seen.has(i)), 'كل الأسلحة الحقيقية طلعت على ١٢ ماتش: ' + seen.size + '/' + real.length + ' ناقص: ' + real.filter(i => !seen.has(i)).join(','));
  ok(missAmmo === 0, 'كل سلاح جنبه ذخيرته: ناقص ' + missAmmo + '/' + wn);
  for (const c of ['5.56', '7.62', '9mm', '12g', '45', '300', '57']) ok(calib.has(c), 'العيار ' + c + ' بيطلع في اللوت');
  ok(!seen.has('rifle') && !seen.has('smg') && !seen.has('pistol') && !seen.has('grenade'), 'القوالب العامة والقنبلة بره التوزيع');
  ok(!!D2.AMMO['57'] && !!LI.ITEMS['57'], 'عيار 5.7 (P90) متسجّل');
  ok(D2.WEAPONS.vss.ammo === '9mm', 'VSS على 9mm');
  ok(LI.ammoStackFor('s686').id === '12g' && LI.ammoStackFor('s686').n >= 10, 'ذخيرة S686: ' + JSON.stringify(LI.ammoStackFor('s686')));
  ok(LI.ammoStackFor('knife') === null, 'السكينة من غير ذخيرة');
  LI.resetMatch();
}


/* ---- ٩:٣٠: صندوق اللوت: كابينة بغطا بيتفتح، نادر غير العادي، ومش بيلف ولا بيطفو ---- */
{
  const cscene = { kids: [], add(o) { this.kids.push(o); o.parent = this; }, remove(o) { const i = this.kids.indexOf(o); if (i >= 0) this.kids.splice(i, 1); o.parent = null; } };
  LI.__test.setCtx({ scene: cscene, loot: [], boxes: [], P: { x: 100, z: 100 }, map: {} });
  LI.resetMatch();
  const P0 = { x: 100, z: 100 };
  const cm = addWorld('box', 'box', 3, 3, { tier: 'common' });
  const rr2 = addWorld('box', 'box', 8, 3, { tier: 'rare' });
  const meshesOf = (it) => { const o = []; it.m.traverse(k => { if (k.isMesh) o.push(k); }); return o; };
  ok(cm && cm.crate && rr2 && rr2.crate, 'الصندوق ليه crate');
  ok(meshesOf(cm).length === 2, 'الصندوق العادي: جسم + غطا (' + meshesOf(cm).length + ' ميش)');
  ok(meshesOf(rr2).length === 3, 'الصندوق النادر: جسم + غطا + عمود ضوء (' + meshesOf(rr2).length + ')');
  ok(cm.crate.body.geometry !== rr2.crate.body.geometry, 'شكل/لون النادر غير العادي');
  const bbc = new THREE.Box3().setFromBufferAttribute(cm.crate.body.geometry.attributes.position);
  ok(bbc.min.y >= -0.01 && bbc.max.y < 0.4 && (bbc.max.x - bbc.min.x) > 0.5, 'الصندوق على الأرض ومقاسه كابينة: ' + (bbc.max.x - bbc.min.x).toFixed(2) + '×' + bbc.max.y.toFixed(2));
  ok(!meshesOf(cm).some(k => k.isSprite) && cm.label === null, 'مفيش لافتة/Sprite 3D على الصندوق');
  // main.js بيلف ويطلّع: الصندوق يتجاهل
  cm.m.rotation.y = 3.3; cm.m.position.y = 0.5;
  ok(cm.m.rotation.y === 0 && cm.m.position.y === 0, 'الصندوق مش بيلف ولا بيطفو (main بيكتب، بيتجاهل)');
  // الغطا: بعيد مقفول، قريب مفتوح، وبيتقفل تاني
  for (let i = 0; i < 60; i++) LI.tickCrates(0.05, P0);
  ok(Math.abs(cm.crate.lid.rotation.x) < 0.02, 'اللاعب بعيد: الغطا مقفول');
  for (let i = 0; i < 80; i++) LI.tickCrates(0.05, { x: 3, z: 5 });
  ok(cm.crate.lid.rotation.x < -0.9, 'اللاعب قريب: الغطا اتفتح (' + cm.crate.lid.rotation.x.toFixed(2) + ')');
  // مؤشر الفتح: ميش واحد مشترك على أقرب صندوق
  const best = LI.tickCrates(0.05, { x: 3, z: 5 });
  const mk = cscene.kids.find(k => k.geometry && k.geometry.type === 'OctahedronGeometry');
  ok(best === cm && mk && mk.visible && Math.abs(mk.position.x - 3) < 0.01, 'مؤشر الفتح ظاهر فوق أقرب صندوق');
  LI.tickCrates(0.05, P0);
  ok(!mk.visible, 'المؤشر بيختفي لما اللاعب يبعد');
  for (let i = 0; i < 80; i++) LI.tickCrates(0.05, P0);
  ok(Math.abs(cm.crate.lid.rotation.x) < 0.02, 'الغطا بيتقفل لما يبعد');
  // اتفتح من اللعبة: يفضل مفتوح ومفيش مؤشر
  cm.items = []; cm.open = true;
  for (let i = 0; i < 80; i++) LI.tickCrates(0.05, P0);
  ok(cm.crate.lid.rotation.x < -0.9, 'صندوق اتفتح يفضل مفتوح');
  ok(LI.tickCrates(0.05, { x: 3, z: 5 }) !== cm, 'مفيش مؤشر فتح على صندوق اتفتح');
  LI.resetMatch();
}

console.log('\n' + (fail ? 'FAILED ' + fail + ' / ' : 'ALL LOOTINV TESTS PASSED (') + (pass + fail) + (fail ? '' : ' passed)'));
process.exit(fail ? 1 : 0);
