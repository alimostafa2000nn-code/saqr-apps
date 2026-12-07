// اختبارات audiofx.js وsurfacesfx.js (البند ٨٠٧) من غير متصفح:
//   node tests/audiofx.test.mjs
// بيختبر حسابات المساحة والاتجاه والصدى والتحذيرات — من غير ما يشغّل صوت.
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '',
  classList: { add() { }, remove() { } },
  appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
});
globalThis.document = {
  createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
globalThis.localStorage = { getItem: () => null, setItem() { }, removeItem() { } };

const { registry } = await import('../src/shared.js');
const afx = await import('../src/modules/audiofx.js');
const { __test: T } = afx;
const { surfacesfx, floorAt } = await import('../src/modules/surfacesfx.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const near = (a, b, e = 0.01) => Math.abs(a - b) <= e;

/* ---------- ٢٠٢: الاتجاه (يمين/شمال/قدام/ورا) ---------- */
let s = T.spatial(10, 0, 0, 0, 0);            // مصدر على اليمين، اللاعب بيبص -Z
ok(near(s.pan, 1) && near(s.front, 0), 'right source -> pan +1, front 0');
s = T.spatial(-10, 0, 0, 0, 0);
ok(near(s.pan, -1), 'left source -> pan -1');
s = T.spatial(0, -10, 0, 0, 0);
ok(near(s.front, 1), 'source ahead (-Z) -> front +1');
s = T.spatial(0, 10, 0, 0, 0);
ok(near(s.front, -1), 'source behind (+Z) -> front -1');
s = T.spatial(-10, 0, 0, 0, Math.PI / 2);     // اللاعب لف ٩٠° شمال: قدامه بقى -X
ok(near(s.front, 1), 'after yaw 90deg the -X source is in front');
s = T.spatial(0, 0, 0, 0, 0);
ok(s.dist === 0 && s.pan === 0, 'same spot does not divide by zero');

/* ---------- ٢٣٤: المسافة -> علو وفلاتر وتأخير ---------- */
ok(near(T.gainFor(0), 1) && near(T.gainFor(4), 1), 'gain is 1 up close');
ok(T.gainFor(40) < T.gainFor(10) && T.gainFor(40) > 0, 'gain falls with distance');
ok(T.gainFor(200) === 0, 'beyond 140 m nothing is played');
ok(T.lpFor(40, 0) < 9000 && T.lpFor(120, 0) < T.lpFor(40, 0), 'distant shot is muffled more');
ok(T.lpFor(40, -1) < T.lpFor(40, 1), 'behind you is duller than in front');
ok(T.lpFor(500, 0) >= 1100, 'lowpass never goes below 1.1 kHz');
ok(near(T.delayFor(34.4), 0.1, 0.001) && T.delayFor(999) <= 0.6, 'sound delay follows speed of sound');

/* ---------- ٢٣٥: الصدى حسب انفتاح المكان ---------- */
ok(near(T.openness([], 0, 0), 0.8), 'no boxes = open');
const walls = []; for (let i = 0; i < 20; i++) walls.push({ x: i, z: 0, w: 1, d: 1, r: 0 });
ok(T.openness(walls, 5, 0) <= 0.05 + 1e-9, 'inside a built-up area = no echo');

/* ---------- ٢٤٥: تحذير قفل الدايرة ---------- */
ok(T.zoneTick({ stage: 1, shrinking: false }, -1, 25000) === 'warn', '25 s to shrink -> warn');
ok(T.zoneTick({ stage: 1, shrinking: false }, 1, 25000) === null, 'same stage warns once');
ok(T.zoneTick({ stage: 2, shrinking: false }, 1, 45000) === null, '45 s to shrink -> wait');
ok(T.zoneTick({ stage: 2, shrinking: true }, -1, 5000) === null, 'already shrinking -> no warn');
ok(T.zoneTick(null, -1, 5000) === null, 'no zone -> nothing');

/* ---------- ٨٠٧: الدور بيغير صوت الخطوة ---------- */
ok(floorAt({ y: 0 }) === 'ground' && floorAt({ y: 2 }) === 'upper' && floorAt({ y: 6 }) === 'roof', 'floor from player height');
const g = surfacesfx.step('sand', false, 1, 'ground');
const u = surfacesfx.step('sand', false, 1, 'upper');
const r = surfacesfx.step('sand', false, 1, 'roof');
ok(g && g.floor === 'ground' && u.floor === 'upper' && r.floor === 'roof', 'step logs the floor');
ok(u.freq < g.freq && r.freq > g.freq, 'upper floor is duller, roof is brighter than the ground');

/* ---------- التسجيل ---------- */
ok(!!registry.get('audiofx'), 'audiofx module registered');
ok(!!globalThis.__AUDIOFX && typeof globalThis.__AUDIOFX.state === 'function', '__AUDIOFX hook exists');
const st = globalThis.__AUDIOFX.state();
ok(st.botVoice === true && typeof st.botShots === 'number', 'state exposes counters');
ok(globalThis.__AUDIOFX.setBotVoice(false) === false && globalThis.__AUDIOFX.state().botVoice === false, 'bot voice can be muted in one call');
globalThis.__AUDIOFX.setBotVoice(true);
ok(T.botWeapon({}, 0) && typeof T.botWeapon({}, 0) === 'string', 'bot weapon id resolved for its sound');

/* ---------- ٤٠٤: مسار صوت السلاح ميبنيش [object Object] ---------- */
const SFXMAP = { rifle: 'm16a4', smg: 'mp5k', shotgun: 's686', sniper: 'm24', pistol: 'p92', lmg: 'm249',
  knife: 'machete', m762: 'beryl', scar_l: 'scarl', kar98k: 'kar98', pp19: 'bizon', r1895: 'r45',
  sawed_off: 's1897', qbz: 'qbu' };
const pathOf = id => 'weapons/' + (SFXMAP[id] || id) + '.ogg';
ok(T.botWeapon({ wpn: { id: 'akm', dmgMul: 1, rpmMul: 1 } }, 0) === 'akm', 'بوت شايل أوبجكت سلاح بيرجّع id نص');
ok(T.botWeapon({ wpn: 'm416' }, 0) === 'm416', 'بوت شايل id نص بيرجّعه زي ما هو');
ok(T.botWeapon({ wpnId: 'ump45', wpn: { id: 'akm' } }, 0) === 'ump45', 'السلاح الحقيقي (wpnId) بيغلب لودأوت المسافة — مش كل بوت AKM');
ok(T.botWeapon({ wpnId: 'kar98k' }, 3) === 'kar98k', 'wpnId لسلاح قناص بيرجع زي ما هو');
const sids = [...new Set([...Object.keys(SFXMAP), ...Object.values(SFXMAP),
  T.botWeapon({}, 0), T.botWeapon({ wpn: { id: 'groza' } }, 1), T.botWeapon({ wpn: { id: 'qbu' } }, 2)])];
const badPaths = sids.map(pathOf).filter(p => !/\.(ogg|mp3|wav)$/.test(p) || p.indexOf('[object') >= 0);
ok(badPaths.length === 0, 'كل مسارات أصوات الأسلحة .ogg ومفيش [object (' + sids.length + ' مسار)');

console.log('\n' + (fail ? 'AUDIOFX TESTS FAILED' : 'ALL AUDIOFX TESTS PASSED') + ' (' + pass + ' passed' + (fail ? ', ' + fail + ' failed' : '') + ')');
process.exit(fail ? 1 : 0);
