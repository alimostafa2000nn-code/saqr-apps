// اختبارات bots.js من غير متصفح: الحالات الجديدة (511/513/515/520/522/524/525/526/514)
// + الدخان + نسبة القتلة. شغّله من جذر الريبو: node tests/bots.test.mjs
globalThis.window = globalThis;

const bots = await import('../src/modules/bots.js');
const api = bots.init({ boxes: [], bounds: 120, scene: null, spawns: null });

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };
const P = { x: 0, z: 0, y: 1.7, hp: 100, dead: 0, team: 0, isPlayer: true };

/* ١) توليد */
ok('spawn', api.spawn(5, 2) === 5 && bots.list().length === 5, bots.list().length);

/* ٢) الدخان بيحجب خط النظر (634/830/892) */
ok('los قبل الدخان', bots.losClear(0, 0, 30, 30, 1.3) === true);
window.__SMOKE_BLOCK = () => true;
ok('los مع الدخان', bots.losClear(0, 0, 30, 30, 1.3) === false);
delete window.__SMOKE_BLOCK;
ok('los بعد الدخان', bots.losClear(0, 0, 30, 30, 1.3) === true);

/* ٣) السلاح حسب المسافة (522) */
const L = bots.__test.loadoutFor;
ok('قريب = شوزن', L(6).id === 'shotgun');
ok('متوسط = رشاش', L(30).id === 'akm');
ok('بعيد = قناصة', L(80).id === 'mosin');

/* ٤) الضرر والمدى بيتغيّروا بالسلاح */
const b0 = bots.list()[0];
b0.wpn = L(6); const dmgClose = bots.__test.wpnDmg(b0);
b0.wpn = L(80); const dmgFar = bots.__test.wpnDmg(b0);
ok('ضرر الشوزن أعلى من القناصة', dmgClose > dmgFar, { dmgClose, dmgFar });
b0.wpn = L(6);
ok('مدى الشوزن أقصر', bots.__test.wpnRange(b0) <= 14, bots.__test.wpnRange(b0));

/* ٥) نسبة القتلة: بوت قتل بوت → مش اللاعب */
const victim = bots.list()[1], killer = bots.list()[2];
victim.hp = 5;
bots.damageBot(victim, 999, killer);
ok('البوت مات', victim.alive === false && victim.hp === 0, { alive: victim.alive, hp: victim.hp });
ok('القتلة اتحسبت للبوت', killer.kills === 1, killer.kills);

/* ٦) تحديث ٦٠ فريم مع لاعب جنبهم — مفيش رمي */
let threw = null;
try { for (let i = 0; i < 60; i++) api.update(1 / 60, P); } catch (e) { threw = String(e && e.message || e); }
ok('update ٦٠ فريم من غير رمي', threw === null, threw);

/* ٧) الزون: من غير modes مفيش زون → الحالة مش zone */
ok('مفيش زون من غير modes', bots.__test.zoneInfo() === null);

/* ٨) اختيار الساتر بيرجّع نقطة أو null، ومابيرميش */
const cov = bots.__test.chooseCover(bots.list()[0], 20, 20);
ok('chooseCover آمن', cov === null || (typeof cov.x === 'number' && typeof cov.z === 'number'), cov);

console.log('bots: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
