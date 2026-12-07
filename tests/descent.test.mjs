// اختبارات descent.js من غير متصفح: شغّله من جذر الريبو: node tests/descent.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم صغير للـDOM (الوحدة بتبني لوحة أزرار) ---------- */
const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '',
  classList: { add() { }, remove() { } },
  appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 220, height: 220 }),
  getContext: () => ({ clearRect() { }, fillRect() { }, strokeRect() { }, beginPath() { }, moveTo() { }, lineTo() { }, arc() { }, stroke() { }, fill() { }, setLineDash() { }, fillStyle: '', strokeStyle: '', lineWidth: 1 }),
});
globalThis.document = {
  createElement: () => mkEl(), body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };

const { registry, emit } = await import('../src/shared.js');
const { EV } = await import('../src/shared.js');
const { __test: T, update } = await import('../src/modules/descent.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- ctx وهمي ---------- */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 4000);
const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, dead: 0, ads: 0, crouch: 0, vy: 0, grounded: 1 };
const keys = {};
const toasts = [];
// صندوق كبير = حدود خريطة 250م (المسار بيقطعها كلها)
const ctx = { scene, camera, P, keys, boxes: [{ x: 0, z: 0, w: 250, d: 250, r: 0, h: 4, k: 'concrete' }], toast: (m) => toasts.push(m) };
globalThis.__FLOORS = [];

const mod = registry.get('descent');
ok(!!mod, 'descent module registered');
mod.init(ctx);

const tick = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) { update(dt, performance.now() + i * dt * 1000); } };

/* ---------- 113: مسار عشوائي ---------- */
const p1 = T.randomPath(200, () => 0.1), p2 = T.randomPath(200, () => 0.87);
ok(Math.abs(p1.a - p2.a) > 1e-6, '113: مسار الطيارة بيختلف مع كل بذرة');
const p3 = T.randomPath(200, () => 0.1);
ok(Math.abs(p1.a - p3.a) < 1e-9 && Math.abs(p1.ax - p3.ax) < 1e-9, '113: نفس البذرة = نفس المسار (قابل للتكرار)');
ok(Math.abs(p1.len) > 400, '113: المسار بيقطع الخريطة كلها');

/* ---------- البداية ---------- */
T.reset();
ok(T.start({ seed: 12345 }) === true, 'start() بيرجّع true');
let s = T.state();
ok(s.phase === 'plane', 'المرحلة الأولى: جوه الطيارة');
ok(Math.abs(P.y - (T.ALT + T.EYE)) < 0.01, 'اللاعب على ارتفاع الطيارة 320م');
ok(camera.position.y > 300, 'الكاميرا جوّه الطيارة (مش عند اللاعب)');
const alt0 = s.y, x0p = s.x, z0p = s.z;

tick(60);
s = T.state();
ok(Math.hypot(s.x - x0p, s.z - z0p) > 100, 'الطيارة بتتحرك على المسار (' + Math.hypot(s.x - x0p, s.z - z0p).toFixed(0) + 'م في ثانيتين)');
ok(Math.abs(s.y - alt0) < 0.01, 'الارتفاع ثابت جوه الطيارة (320م)');
ok(s.phase === 'plane', 'لسه جوه الطيارة بعد ثانيتين');

/* ---------- 114: القفز باختياري ---------- */
ok(T.jumpOut(false) === true, '114: القفز بمزاج اللاعب');
s = T.state();
ok(s.phase === 'freefall', 'بعد القفز: سقوط حر');
const yJump = s.y;

/* ---------- 115: سقوط حر أسرع من المظلة ---------- */
keys.KeyW = 1;
tick(30);
s = T.state();
ok(s.vy < -20, '115: السقوط الحر بيوصل سرعة عالية (' + s.vy + ' م/ث)');
ok(s.y < yJump, 'اللاعب بينزل فعلاً');
ok(s.phase === 'freefall' || s.phase === 'chute', 'لسه في الهوا');
keys.KeyW = 0;

/* ---------- 125: فتح المظلة يدوي ---------- */
if (T.state().phase === 'freefall') {
  ok(T.openChute() === true, '125: فتح المظلة يدوي قبل الارتفاع التلقائي');
}
s = T.state();
ok(s.phase === 'chute' && s.chute === true, 'المظلة اتفتحت');
ok(!!s.color, '119: المظلة بلون واضح (' + s.color + ')');

/* ---------- 116: التأرجح بياخد مسافة أطول ---------- */
tick(120);   // نستنى سرعة الفتح تهدى الأول عشان المقارنة تبقى عادلة
const x0 = T.state().x, z0 = T.state().z;
tick(30);
const distIdle = Math.hypot(T.state().x - x0, T.state().z - z0);
keys.KeyW = 1; tick(30);
const distFast = Math.hypot(T.state().x - x0, T.state().z - z0) - distIdle;
keys.KeyW = 0;
ok(distFast > distIdle * 1.05, '116: التأرجح قدّام بياخد مسافة أطول (' + distIdle.toFixed(1) + 'م مقابل ' + distFast.toFixed(1) + 'م)');
const vyIdle = T.state().vy;
keys.KeyW = 1; tick(40);
ok(T.state().vy < vyIdle, '116: القدّام بينزّل أسرع (مقايضة المسافة بالسرعة)');
keys.KeyW = 0;

/* ---------- قفل/فتح المظلة تاني ---------- */
ok(T.closeChute() === true, '125: تقدر تقفل المظلة وتنزل تاني');
ok(T.state().phase === 'freefall', 'بعد القفل: سقوط حر');
T.openChute();

/* ---------- 120/463: الهبوط على سطح ---------- */
// سطح مبنى على 3.4م تحت اللاعب
globalThis.__FLOORS = [{ x: 0, z: 0, w: 40, d: 40, r: 0, y: 3.4 }];
T.S.pos.x = 0; T.S.pos.z = 0; T.S.pos.y = 12; T.S.vel.vy = -6;
tick(120);
s = T.state();
ok(s.phase === 'landed' || s.phase === 'idle', '120: اللاعب هبط');
ok(Math.abs(P.y - (3.4 + T.EYE)) < 0.05, '463: الهبوط على السطح على ارتفاع 3.4م (' + P.y.toFixed(2) + ')');

/* ---------- 126: قفل قصير بعد الهبوط ---------- */
// نهبط تاني من غير ما نستنى القفل يخلص
T.reset(); globalThis.__FLOORS = [{ x: 0, z: 0, w: 40, d: 40, r: 0, y: 3.4 }];
T.start({ seed: 5 }); T.jumpOut(false); T.openChute();
T.S.pos.x = 0; T.S.pos.z = 0; T.S.pos.y = 6.0; T.S.vel.vy = -6; T.S.vel.x = 0; T.S.vel.z = 0;
for (let i = 0; i < 40 && T.state().phase !== 'landed'; i++) update(1 / 30, performance.now() + i * 33);
ok(T.state().phase === 'landed', 'وصلنا مرحلة الهبوط');
const px = P.x, pz = P.z;
P.x = px + 5; P.z = pz + 5;            // اللاعب بيحاول يجري فورًا
update(1 / 30, performance.now());
ok(Math.abs(P.x - px) < 0.01 && Math.abs(P.z - pz) < 0.01, '126: مفيش جري في أول نص ثانية بعد الهبوط');
tick(30);
ok(T.state().phase === 'idle', 'بعد القفل الوحدة بترجع الحركة للمحرك');

/* ---------- الهبوط على الأرض ---------- */
T.reset();
globalThis.__FLOORS = [];
T.start({ seed: 999 });
T.jumpOut(false);
T.openChute();
T.S.pos.x = 12; T.S.pos.z = -8; T.S.pos.y = 6; T.S.vel.vy = -6;
tick(90);
s = T.state();
ok(s.phase === 'landed' || s.phase === 'idle', '120: الهبوط على الأرض');
ok(Math.abs(P.y - T.EYE) < 0.06, 'على الأرض P.y = ارتفاع العين (' + P.y.toFixed(2) + ')');

/* ---------- 752: الطيارة بترميك لوحدها في آخر المسار ---------- */
T.reset();
T.start({ seed: 4242 });
tick(600);   // 20 ثانية — المسار بيخلص
s = T.state();
ok(s.phase !== 'plane', '752: الطيارة رمت اللاعب لوحده آخر المسار (' + s.phase + ')');
ok(s.log.some(l => l.indexOf('jump') === 0), 'القفز التلقائي اتسجّل');

/* ---------- 115: الفتح التلقائي على 110م ---------- */
T.reset();
T.start({ seed: 777 });
T.jumpOut(false);
let opened = false;
for (let i = 0; i < 1200 && !opened; i++) { update(1 / 30, performance.now() + i * 33); if (T.state().phase === 'chute') opened = true; }
ok(opened, '115: المظلة بتتفتح لوحدها على الارتفاع المحدد');
s = T.state();
ok(s.agl <= T.CHUTE_AUTO + 6, 'الفتح التلقائي عند 110م تقريبًا (agl=' + s.agl + ')');

/* ---------- بعد ما الوحدة تخلص، مفيش أي تدخل ---------- */
T.reset();
const yAfter = P.y;
tick(60);
ok(Math.abs(P.y - yAfter) < 3, 'الوحدة مش بتتحكم في اللاعب بعد ما تخلص');

console.log('');
/* ---------- لون المظلة من الاقتصاد (fallback للعشوائي) ---------- */
{
  const palette = T.CHUTE_COLORS;
  globalThis.window = globalThis.window || {};
  delete globalThis.window.__ECO;
  T.start({ seed: 21 });
  ok(palette.includes(T.state().color), 'من غير __ECO اللون من البالِت: ' + T.state().color);
  globalThis.window.__ECO = { chutePaint: () => 0x123456 };
  T.start({ seed: 22 });
  ok(T.state().color === 0x123456, 'اللون المتنركب بيتاخد: ' + T.state().color);
  globalThis.window.__ECO = { chutePaint: () => null };
  T.start({ seed: 23 });
  ok(palette.includes(T.state().color), 'لو رجّع null بيرجع للعشوائي: ' + T.state().color);
  globalThis.window.__ECO = { chutePaint: () => { throw new Error('x'); } };
  T.start({ seed: 24 });
  ok(palette.includes(T.state().color), 'لو رمى exception بيرجع للعشوائي');
  delete globalThis.window.__ECO;
  T.cancel();
}

/* ---------- hold / cancel: مفيش بدء تلقائي ---------- */
T.start({ seed: 11 });
ok(T.state().phase === 'plane', 'start() بيبدأ النزول');
T.cancel();
ok(T.state().phase === 'idle', 'cancel() بيرجّع الوحدة idle');
T.start({ seed: 12 });
T.hold();
ok(T.state().phase === 'idle', 'hold() بيوقف النزول');
emit(EV.MAP_LOADED, { id: 'map_classic_falcon' });
await new Promise(r => setTimeout(r, 20));
ok(T.state().phase === 'idle', 'MAP_LOADED مش بيبدأ النزول لوحده');
ok(T.S.pendingMap === 'map_classic_falcon', 'الخريطة اتسجلت للانتظار: ' + T.S.pendingMap);

console.log((fail === 0 ? 'ALL DESCENT TESTS PASSED (' + pass + ' passed)' : 'DESCENT TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)'));
if (fail) process.exitCode = 1;
