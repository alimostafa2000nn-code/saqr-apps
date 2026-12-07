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
victim.team = 0; killer.team = 1;   // ٧٦٠: لازم يكونوا أعداء — الزميل مابيقتلش زميله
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


/* ٩) بدلة التمويه (415): مسافة الكشف بتقصر */
ok('بدون بدلة: مسافة كاملة', bots.concealMul({ crouch: 0, prone: 0, speed: 0 }, false) === 1);
const cmStill = bots.concealMul({ crouch: 0, prone: 0, speed: 0 }, true);
const cmCrouch = bots.concealMul({ crouch: 1, prone: 0, speed: 0 }, true);
const cmProne = bots.concealMul({ crouch: 1, prone: 1, speed: 0 }, true);
const cmRun = bots.concealMul({ crouch: 0, prone: 0, speed: 7 }, true);
ok('واقف ساكن بالبدلة', Math.abs(cmStill - bots.GHILLIE.still) < 1e-9, cmStill);
ok('قاعد أقصر من واقف', cmCrouch < cmStill, { cmCrouch, cmStill });
ok('منبطح أقصرهم', cmProne < cmCrouch, { cmProne, cmCrouch });
ok('الجري بيلغي معظم التمويه', cmRun > cmStill, { cmRun, cmStill });

// التكامل: بوت مداه ٦٠م، اللاعب على ٣٥م منبطح بالبدلة → مش شايفه؛ من غير البدلة → شايفه
const probe = bots.list()[3];
probe.x = 300; probe.z = 300; probe.yaw = 0; probe.alive = true; probe.team = 1; probe.target = null;
const far = { x: 300, z: 335, y: 1.7, hp: 100, dead: 0, team: 0, isPlayer: true, crouch: 1, prone: 1, speed: 0 };
bots.setPlayer(far);
const seenPlain = bots.__test.perceive(probe, performance.now(), { ghillie: false });
const seenGhillie = bots.__test.perceive(probe, performance.now(), { ghillie: true });
ok('من غير بدلة البوت شايفه على ٣٥م', !!seenPlain && seenPlain.kind === 'player', seenPlain && seenPlain.dist);
ok('بالبدلة منبطح البوت مش شايفه على ٣٥م', !seenGhillie || seenGhillie.kind !== 'player', seenGhillie && seenGhillie.kind + '@' + seenGhillie.dist);

/* ٥١٤) قنبلة البوت على اللاعب المتحصّن — الهوك اللي بيرجّع false مش بيوقف السلسلة */
const calls = [];
const b514 = { team: 1 };
ok('nade: هوك بيرجّع false → بيكمّل على grenades.throwAt',
  bots.nadeAt(b514, 5, 6, { grenadeAt: () => false }, () => ({ throwAt: (x, z, t) => (calls.push([x, z, t]), true) })) === true &&
  calls.length === 1 && calls[0][0] === 5 && calls[0][2] === 1, calls);
ok('nade: هوك بيرجّع true → بيوقف عنده',
  bots.nadeAt(b514, 1, 2, { grenadeAt: () => true }, () => { throw new Error('ماكانش المفروض يتنادى'); }) === true);
ok('nade: مفيش هوك ولا موديول → window.__GREN.throwAt', (() => {
  window.__GREN = { throwAt: (x, z) => x === 9 && z === 9 };
  const r = bots.nadeAt(b514, 9, 9, {}, null);
  delete window.__GREN;
  return r === true;
})());
ok('nade: مفيش أي مسار → false', bots.nadeAt(b514, 3, 3, {}, () => null) === false);
ok('nade: موديول بيرمي استثناء مش بيوقع اللعبة', bots.nadeAt(b514, 3, 3, {}, () => { throw new Error('x'); }) === false);


/* ٧٦٠ (علي ٤:٣٣): مفيش صديق بيضرب صديق */
ok('PLAYER_TEAM = ٠', bots.PLAYER_TEAM === 0);
ok('sameTeam: صديق', bots.sameTeam({ team: 0 }, { team: 0 }) === true);
ok('sameTeam: عدو', bots.sameTeam({ team: 0 }, { team: 1 }) === false);
ok('sameTeam: من غير فريق = مش صديق', bots.sameTeam({}, { team: 0 }) === false);
const ally = bots.list().find(b => b.team === 0) || bots.list()[0];
const foe = bots.list().find(b => b.team !== ally.team) || bots.list()[1];
ally.team = 0; foe.team = 1; ally.alive = true; foe.alive = true;
ally.hp = 100; foe.hp = 100;
bots.damageBot(ally, 40, { team: 0, x: 0, z: 0 });
ok('الزميل مابيتأذيش من الرصاص', ally.hp === 100, ally.hp);
bots.damageBot(foe, 40, { team: 0, x: 0, z: 0 });
ok('العدو بيتأذى عادي', foe.hp === 60, foe.hp);
ally.hp = 100;
bots.damageBot(ally, 40, null);
ok('ضرر من غير مصدر (منطقة/سقوط) بيشتغل على الزميل', ally.hp === 60, ally.hp);

console.log('bots: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
