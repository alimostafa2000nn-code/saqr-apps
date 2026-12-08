// اختبار ٧٦٠: مناطق الإصابة ومعاملاتها زي ببجي (طلب علي ٥:٠٧) — راس ٢.٥ / صدر ١ / بطن ١.١ / دراع ٠.٩ / رجل ٠.٩
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
globalThis.window = globalThis;
globalThis.document = { createElement: () => ({ style: {}, getContext: () => null }), getElementById: () => null, querySelector: () => null, head: { appendChild() {} }, body: { appendChild() {} } };

const CB = await import('../src/modules/combat.js');
const { WEAPONS } = await import('../src/data.js');
const { ZONE_MULT, hitDamage, zoneOf, botArmor, headLethal } = CB;

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };

// بوت وهمي عند الأصل — بنحسب الضرر على ارتفاعات مختلفة
const mkBot = (level) => ({ level: level || 0, m: { position: { x: 0, y: 0, z: 0 }, rotation: { y: 0 } } });
const P = (y, x) => ({ x: x || 0, y, z: 0 });
const dmgAt = (id, y, level, x) => hitDamage({ def: WEAPONS[id] }, P(y, x), mkBot(level), {});

// ---- المعاملات نفسها ----
ok('الراس ×٢.٥', ZONE_MULT.head === 2.5, ZONE_MULT.head);
ok('الصدر ×١', ZONE_MULT.chest === 1, ZONE_MULT.chest);
ok('البطن ×١.١', ZONE_MULT.belly === 1.1, ZONE_MULT.belly);
ok('الدراع ×٠.٩', ZONE_MULT.arm === 0.9, ZONE_MULT.arm);
ok('الرجل ×٠.٩', ZONE_MULT.leg === 0.9, ZONE_MULT.leg);

// ---- المنطقة بتتحدد من ارتفاع الإصابة ----
const bot0 = mkBot(0);
ok('ارتفاع ١.٥ = راس', zoneOf(P(1.5), bot0) === 'head', zoneOf(P(1.5), bot0));
ok('ارتفاع ١.٢ = صدر', zoneOf(P(1.2), bot0) === 'chest', zoneOf(P(1.2), bot0));
ok('ارتفاع ٠.٩ = بطن', zoneOf(P(0.9), bot0) === 'belly', zoneOf(P(0.9), bot0));
ok('ارتفاع ٠.٥ = رجل', zoneOf(P(0.5), bot0) === 'leg', zoneOf(P(0.5), bot0));
ok('بعيد عن المحور = دراع', zoneOf(P(1.2, 0.5), bot0) === 'arm', zoneOf(P(1.2, 0.5), bot0));

// ---- AKM = m762 في اللعبة (٤٦ ضرر) ----
const AK = WEAPONS.m762;
ok('AKM/m762 ضرره ٤٦', AK.dmg === 46, AK.dmg);
const akHead = dmgAt('m762', 1.5, 0), akChest = dmgAt('m762', 1.2, 0), akBelly = dmgAt('m762', 0.9, 0), akLeg = dmgAt('m762', 0.5, 0), akArm = dmgAt('m762', 1.2, 0, 0.5);
ok('AKM راس من غير خوذة = موت فوري', akHead.lethal === true && akHead.dmg >= 110, akHead);
ok('AKM صدر = ٤٦', akChest.dmg === 46, akChest.dmg);
ok('AKM بطن = ٥١ (٤٦×١.١)', akBelly.dmg === 51, akBelly.dmg);
ok('AKM رجل = ٤١ (٤٦×٠.٩)', akLeg.dmg === 41, akLeg.dmg);
ok('AKM دراع = ٤١', akArm.dmg === 41, akArm.dmg);

// ---- الخوذة بتقلل: ١=−٣٠٪ ٢=−٤٠٪ ٣=−٥٥٪ ----
const h1 = dmgAt('m762', 1.5, 2), h2 = dmgAt('m762', 1.5, 3);
const h3 = hitDamage({ def: WEAPONS.m762 }, P(1.5), { level: 3, helmet: 3, m: { position: { x: 0, y: 0, z: 0 }, rotation: { y: 0 } } }, {});
ok('خوذة ١ = ٨١ (١١٥×٠.٧) ومش موت فوري', h1.dmg === 81 && h1.lethal === false, h1);
ok('خوذة ٢ = ٦٩ (١١٥×٠.٦)', h2.dmg === 69, h2);
ok('خوذة ٣ = ٥٢ (١١٥×٠.٤٥)', h3.dmg === 52, h3);
ok('خوذة ٣ متقتلش على طول (٥٢ < ١٠٠)', h3.dmg < 100, h3.dmg);
ok('مستوى البوت ٠ = من غير خوذة', botArmor(mkBot(0), 'head').helmet.lvl === 0, botArmor(mkBot(0), 'head').helmet);
ok('headLethal صح على بوت من غير خوذة', headLethal(mkBot(0), 'head') === true);
ok('headLethal غلط على بوت بخوذة ٣', headLethal({ level: 3, helmet: 3, m: { position: { x: 0, y: 0, z: 0 } } }, 'head') === false);
ok('headLethal غلط على الصدر', headLethal(mkBot(0), 'chest') === false);

// ---- كل سلاح ليه ضرره: ٣٥ سلاح (زاد AKM) وكلهم فيهم damage ----
const ids = Object.keys(WEAPONS);
ok('٣٥ سلاح في القائمة', ids.length === 35, ids.length);
const noDmg = ids.filter(id => !(typeof WEAPONS[id].dmg === 'number' && WEAPONS[id].dmg > 0));
ok('كل السلاح عندها damage', noDmg.length === 0, noDmg);

// ---- كل سلاح: الراس دايمًا أكبر من الصدر، والرجل أصغر من الصدر ----
let bad = [];
for (const id of ids) {
  if (id === 'knife' || id === 'grenade') continue;   // مش رصاص
  const hd = dmgAt(id, 1.5, 0), ch = dmgAt(id, 1.2, 0), lg = dmgAt(id, 0.5, 0), bl = dmgAt(id, 0.9, 0);
  if (!(hd.dmg > ch.dmg && ch.dmg > lg.dmg && bl.dmg > ch.dmg)) bad.push([id, hd.dmg, ch.dmg, bl.dmg, lg.dmg]);
}
ok('كل بندقية: راس > صدر، بطن > صدر، رجل < صدر', bad.length === 0, bad);

// ---- أرقام مطلوبة للتقرير: مسدس / قناصة / شوزن ----
const p92 = dmgAt('p92', 1.2, 0), p92h = dmgAt('p92', 1.5, 0);
ok('مسدس p92 صدر ٢٨ وراس ٧٠ (مش موت فوري بالرقم بس القاعدة بتقتل)', p92.dmg === 28 && p92h.dmg >= 9999, [p92.dmg, p92h.dmg]);
const awm = dmgAt('awm', 1.2, 0), awmh = dmgAt('awm', 1.5, 0);
ok('قناصة AWM صدر ١٢٠ = موت', awm.dmg === 120, awm.dmg);
ok('AWM راس قاتل', awmh.lethal === true, awmh);
const sg = dmgAt('s686', 1.2, 0);
ok('شوزن s686 الصدر = ١١٧ للخرطوشة الواحدة', sg.dmg === 117, sg.dmg);

console.log('hitzone: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
