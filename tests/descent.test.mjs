// اختبارات descent.js من غير متصفح: شغّله من جذر الريبو: node tests/descent.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم صغير للـDOM (الوحدة بتبني لوحة أزرار) ---------- */
const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '',
  classList: { add() { }, remove() { }, has() { return false; } },
  appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), querySelectorAll: () => [],
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 220, height: 220 }),
  getContext: () => ({ clearRect() { }, fillRect() { }, strokeRect() { }, beginPath() { }, moveTo() { }, lineTo() { }, arc() { }, stroke() { }, fill() { }, setLineDash() { }, save() { }, restore() { }, translate() { }, rotate() { }, closePath() { }, quadraticCurveTo() { }, fillStyle: '', strokeStyle: '', lineWidth: 1 }),
});
globalThis.document = {
  createElement: () => mkEl(), body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
// شيم localStorage (الوحدة بتحفظ شكل المظلة على الجهاز)
const LS = new Map();
globalThis.localStorage = {
  getItem: k => (LS.has(k) ? LS.get(k) : null),
  setItem: (k, v) => { LS.set(k, String(v)); },
  removeItem: k => { LS.delete(k); },
};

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
const clearKeys = () => { for (const k in keys) delete keys[k]; };

/* ---------- مسار عشوائي ---------- */
const p1 = T.randomPath(200, () => 0.1), p2 = T.randomPath(200, () => 0.87);
ok(Math.abs(p1.a - p2.a) > 1e-6, 'مسار الطيارة بيختلف مع كل بذرة');
const p3 = T.randomPath(200, () => 0.1);
ok(Math.abs(p1.a - p3.a) < 1e-9 && Math.abs(p1.ax - p3.ax) < 1e-9, 'نفس البذرة = نفس المسار (قابل للتكرار)');
ok(Math.abs(p1.len) > 400, 'المسار بيقطع الخريطة كلها');

/* ---------- البداية ---------- */
T.reset(); clearKeys();
ok(T.start({ seed: 12345 }) === true, 'start() بيرجّع true');
let s = T.state();
ok(s.phase === 'plane', 'المرحلة الأولى: جوه الطيارة');
ok(Math.abs(P.y - (T.ALT + T.EYE)) < 0.01, 'اللاعب على ارتفاع الطيارة 320م');
ok(camera.position.y > 300, 'الكاميرا جوّه الطيارة (مش عند اللاعب)');
const alt0 = s.y, x0p = s.x, z0p = s.z;

tick(60);
s = T.state();
const flew = Math.hypot(s.x - x0p, s.z - z0p);
ok(flew > 100, 'الطيارة بتتحرك على المسار (' + flew.toFixed(0) + 'م في ثانيتين)');
ok(Math.abs(s.y - alt0) < 0.01, 'الارتفاع ثابت جوه الطيارة (320م)');
ok(s.phase === 'plane', 'لسه جوه الطيارة بعد ثانيتين');

/* ---------- الزحزحة جوّه الطيارة (نقطة القفز بتتحرك على الخريطة) ---------- */
{
  // الإزاحة بتتقاس نسبة للطيارة (الطيارة نفسها بتتحرك ٦٢م/ث على المسار)
  const rel = () => { const e = T.exitPoint(), p = T.S.plane; return { x: e.x - p.x, z: e.z - p.z }; };
  const r0 = rel();
  keys.KeyW = 1; tick(30); clearKeys();          // ثانية قدّام
  const r1 = rel();
  const moved = Math.hypot(r1.x - r0.x, r1.z - r0.z);
  ok(moved > 40 && moved < 80, 'الزحزحة قدّام بتقدّم نقطة القفز على المسار (' + moved.toFixed(1) + 'م/ثانية)');
  ok(T.state().shift.a > 40, 'الإزاحة قدّام مسجّلة: ' + T.state().shift.a + 'م');

  const r2 = rel();
  keys.KeyD = 1; tick(30); clearKeys();          // ثانية يمين
  const r3 = rel();
  const side = Math.hypot(r3.x - r2.x, r3.z - r2.z);
  ok(side > 40 && side < 80, 'الزحزحة يمين بتحرّك نقطة القفز عرضيًا (' + side.toFixed(1) + 'م/ثانية)');
  ok(T.state().shift.s > 40, 'الإزاحة العرضية مسجّلة: ' + T.state().shift.s + 'م');
  // ورا وشمال بيرجعوا
  keys.KeyS = 1; keys.KeyA = 1; tick(30); clearKeys();
  ok(T.state().shift.a < 40 && T.state().shift.s < 40, 'ورا/شمال بيقلّلوا الإزاحة (' + T.state().shift.a + ',' + T.state().shift.s + ')');
  // الحدود: مفيش نقطة قفز بره الخريطة
  T.S.shift = { a: 0, s: 0 };
  T.S.plane.x = 120; T.S.plane.z = 0;
  T.S.shift.s = T.SHIFT_S;
  const e2 = T.exitPoint();
  ok(Math.abs(e2.x) <= T.S.bound && Math.abs(e2.z) <= T.S.bound, 'نقطة القفز مقصوصة على الخريطة (' + e2.x.toFixed(0) + ',' + e2.z.toFixed(0) + ')');
  T.S.shift = { a: 0, s: 0 };
}

/* ---------- القفز باختياري من مكان الإزاحة ---------- */
T.reset(); clearKeys();
T.start({ seed: 777 });
T.S.shift = { a: 55, s: -40 };
const ex0 = T.exitPoint();
ok(T.jumpOut(false) === true, 'القفز بمزاج اللاعب');
s = T.state();
ok(s.phase === 'freefall', 'بعد القفز: سقوط حر');
ok(Math.hypot(s.x - ex0.x, s.z - ex0.z) < 0.01, 'القفز من نقطة الإزاحة بالظبط (' + ex0.x.toFixed(0) + ',' + ex0.z.toFixed(0) + ')');
const yJump = s.y;

/* ---------- سقوط حر أسرع من المظلة ---------- */
keys.KeyW = 1;
tick(30);
s = T.state();
ok(s.vy < -20, 'السقوط الحر بيوصل سرعة عالية (' + s.vy + ' م/ث)');
ok(s.y < yJump, 'اللاعب بينزل فعلاً');
keys.KeyW = 0;

/* ---------- الأسهم بتشتغل زي WASD ---------- */
{
  const vy0 = T.state().vy;
  keys.ArrowUp = 1; tick(20); clearKeys();
  ok(T.state().vy <= vy0, 'سهم فوق = غوص (سرعة نزول أعلى: ' + T.state().vy + ')');
  const hsA = T.state().hs;
  keys.ArrowDown = 1; tick(40); clearKeys();
  ok(T.state().hs < hsA, 'سهم تحت = سحب (مسافة أفقية أقل: ' + T.state().hs + ' مقابل ' + hsA + ')');
}

/* ---------- فتح المظلة يدوي ---------- */
if (T.state().phase === 'freefall') ok(T.openChute() === true, 'فتح المظلة يدوي قبل الفتح الإجباري');
s = T.state();
ok(s.phase === 'chute' && s.chute === true, 'المظلة اتفتحت');
ok(!!s.color, 'المظلة بلون واضح (' + s.color + ')');

/* ---------- التأرجح بياخد مسافة أطول ---------- */
tick(120);   // نستنى سرعة الفتح تهدى الأول عشان المقارنة تبقى عادلة
const x0 = T.state().x, z0 = T.state().z;
tick(30);
const distIdle = Math.hypot(T.state().x - x0, T.state().z - z0);
keys.KeyW = 1; tick(30);
const distFast = Math.hypot(T.state().x - x0, T.state().z - z0) - distIdle;
keys.KeyW = 0;
ok(distFast > distIdle * 1.05, 'التأرجح قدّام بياخد مسافة أطول (' + distIdle.toFixed(1) + 'م مقابل ' + distFast.toFixed(1) + 'م)');
const vyIdle = T.state().vy;
keys.KeyW = 1; tick(40);
ok(T.state().vy < vyIdle, 'القدّام بينزّل أسرع (مقايضة المسافة بالسرعة)');
keys.KeyW = 0;

/* ---------- قفل/فتح المظلة تاني ---------- */
ok(T.closeChute() === true, 'تقدر تقفل المظلة وتنزل تاني');
ok(T.state().phase === 'freefall', 'بعد القفل: سقوط حر');
T.openChute();

/* ---------- ضغطة المسافة = تصرف واحد (مش فتح/قفل كل فريم) ---------- */
{
  T.reset(); clearKeys();
  T.start({ seed: 31 }); T.jumpOut(false);
  T.S.pos.y = 200; T.S.vel.vy = -30;
  keys.Space = 1;
  tick(1);
  const ph1 = T.state().phase;
  tick(20);
  const ph2 = T.state().phase;
  ok(ph1 === 'chute' && ph2 === 'chute', 'المسافة المضغوطة بتفتح المظلة مرة واحدة (' + ph1 + ' → ' + ph2 + ')');
  clearKeys(); tick(2);
}

/* ---------- فتح بدري = أبعد · فتح متأخر = أقرب (أرقام) ---------- */
function landFrom(openAlt) {
  T.reset(); clearKeys();
  globalThis.__FLOORS = [];
  ctx.boxes = [{ x: 0, z: 0, w: 4000, d: 4000, r: 0, h: 4, k: 'concrete' }];
  T.start({ seed: 9 });
  T.jumpOut(false);
  T.S.bound = 2000;
  T.S.pos.x = 0; T.S.pos.z = 0; T.S.pos.y = openAlt;
  T.S.vel = { x: 0, z: 0, vy: -30 };
  const okOpen = T.openChute();
  let guard = 0;
  while (T.state().phase === 'chute' && guard++ < 4000) update(1 / 30, performance.now() + guard * 33);
  const st = T.state();
  return { dist: Math.hypot(st.x, st.z), landed: st.phase === 'landed' || st.phase === 'idle', open: okOpen };
}
const early = landFrom(300);
const late = landFrom(60);
ok(early.landed && late.landed, 'النزول بينتهي بهبوط في الحالتين');
ok(early.dist > late.dist * 3, 'فتح بدري = نزول أبعد (' + early.dist.toFixed(0) + 'م) · فتح متأخر = أقرب (' + late.dist.toFixed(0) + 'م)');
ctx.boxes = [{ x: 0, z: 0, w: 250, d: 250, r: 0, h: 4, k: 'concrete' }];

/* ---------- الفتح الإجباري الأخير (مش ١١٠م) ---------- */
{
  T.reset(); clearKeys();
  globalThis.__FLOORS = [];
  T.start({ seed: 778 }); T.jumpOut(false);
  let opened = false, aglAt = 0;
  for (let i = 0; i < 2000 && !opened; i++) {
    update(1 / 30, performance.now() + i * 33);
    const st = T.state();
    if (st.phase === 'chute') { opened = true; aglAt = st.agl; }
  }
  ok(opened, 'المظلة بتتفتح لوحدها لو اللاعب مفتحش');
  ok(aglAt <= T.CHUTE_SAFE + 6, 'الفتح الإجباري عند ' + T.CHUTE_SAFE + 'م تقريبًا (agl=' + aglAt.toFixed(1) + ')');
  ok(T.state().forced === 1, 'الفتح الإجباري معلّم (forced=1)');
}

/* ---------- ٤ أشكال مظلة ---------- */
{
  ok(T.SHAPES.length === 4, 'فيه ٤ أشكال مظلة (' + T.SHAPES.map(x => x.name).join(' / ') + ')');
  const spans = [];
  for (let i = 0; i < 4; i++) {
    const g = T.canopyFor(i, 0xff7a1a);
    let meshCount = 0;
    g.traverse(o => { if (o.isMesh || o.isLine) meshCount++; });
    ok(!!g && meshCount >= 3, 'الشكل ' + (i + 1) + ' (' + T.SHAPES[i].name + ') مبني: ' + meshCount + ' جزء');
    const box = new THREE.Box3().setFromObject(g);
    const size = box.getSize(new THREE.Vector3());
    spans.push(size.x);
    ok(size.x > 4 && size.y > 0.3, 'الشكل ' + (i + 1) + ' ليه عرض وارتفاع (' + size.x.toFixed(1) + '×' + size.y.toFixed(1) + 'م)');
  }
  ok(spans.every(v => v > 4), 'كل الأشكال بعرض كانوبي حقيقي: ' + spans.map(v => v.toFixed(1)).join(' / '));
  // الاختيار بيتغيّر وبيتحفظ
  T.reset(); T.start({ seed: 44 });
  ok(T.setShape(2, true) === 'delta', 'setShape بيرجّع معرّف الشكل');
  ok(T.state().shapeIndex === 2 && T.state().shape === 'delta', 'الشكل المختار اتغيّر لـدلتا');
  T.jumpOut(false); T.openChute();
  const vis = Object.values(T.S.canopies).filter(g => g.visible);
  ok(vis.length === 1 && vis[0].userData.shape === 2, 'كانوبي واحد بس ظاهر وهو المختار (' + vis.length + ')');
  ok(localStorage.getItem('maydan_chute_shape_v1') === '2', 'الاختيار اتحفظ على الجهاز');
  T.setShape(0, true);
}

/* ---------- الطيارة بتكمل طيرانها بعد القفز ---------- */
{
  T.reset(); clearKeys();
  T.start({ seed: 4242 });
  const k0 = T.state().planeK;
  T.jumpOut(false);
  tick(30);
  const k1 = T.state().planeK;
  ok(k1 > k0, 'الطيارة بتفضل طايرة بعد القفز (' + k0 + ' → ' + k1 + ')');
  tick(600);
  ok(T.S.planeMesh && T.S.planeMesh.visible === false, 'الطيارة بتختفي لما تخرج من الخريطة');
}

/* ---------- الهبوط على سطح ---------- */
globalThis.__FLOORS = [{ x: 0, z: 0, w: 40, d: 40, r: 0, y: 3.4 }];
{
  T.reset(); T.start({ seed: 5 }); T.jumpOut(false); T.openChute();
  T.S.pos.x = 0; T.S.pos.z = 0; T.S.pos.y = 12; T.S.vel.vy = -6; T.S.vel.x = 0; T.S.vel.z = 0;
  for (let i = 0; i < 400 && T.state().phase !== 'landed'; i++) update(1 / 30, performance.now() + i * 33);
  ok(T.state().phase === 'landed', 'اللاعب هبط');
  ok(Math.abs(P.y - (3.4 + T.EYE)) < 0.05, 'الهبوط على السطح على ارتفاع 3.4م (' + P.y.toFixed(2) + ')');
}

/* ---------- قفل قصير بعد الهبوط ---------- */
{
  T.reset(); globalThis.__FLOORS = [{ x: 0, z: 0, w: 40, d: 40, r: 0, y: 3.4 }];
  T.start({ seed: 6 }); T.jumpOut(false); T.openChute();
  T.S.pos.x = 0; T.S.pos.z = 0; T.S.pos.y = 6.0; T.S.vel.vy = -6; T.S.vel.x = 0; T.S.vel.z = 0;
  for (let i = 0; i < 40 && T.state().phase !== 'landed'; i++) update(1 / 30, performance.now() + i * 33);
  ok(T.state().phase === 'landed', 'وصلنا مرحلة الهبوط');
  const px = P.x, pz = P.z;
  P.x = px + 5; P.z = pz + 5;
  update(1 / 30, performance.now());
  ok(Math.abs(P.x - px) < 0.01 && Math.abs(P.z - pz) < 0.01, 'مفيش جري في أول نص ثانية بعد الهبوط');
  tick(30);
  ok(T.state().phase === 'idle', 'بعد القفل الوحدة بترجع الحركة للمحرك');
}

/* ---------- الهبوط على الأرض ---------- */
{
  T.reset(); globalThis.__FLOORS = [];
  T.start({ seed: 999 }); T.jumpOut(false); T.openChute();
  T.S.pos.x = 12; T.S.pos.z = -8; T.S.pos.y = 6; T.S.vel.vy = -6;
  tick(90);
  const st = T.state();
  ok(st.phase === 'landed' || st.phase === 'idle', 'الهبوط على الأرض');
  ok(Math.abs(P.y - T.EYE) < 0.06, 'على الأرض P.y = ارتفاع العين (' + P.y.toFixed(2) + ')');
}

/* ---------- الطيارة بترميك لوحدها في آخر الخط ---------- */
{
  T.reset(); clearKeys();
  T.start({ seed: 4242 });
  tick(900);   // ٣٠ ثانية — المسار بيخلص
  const st = T.state();
  ok(st.phase !== 'plane', 'الطيارة رمت اللاعب لوحده آخر المسار (' + st.phase + ')');
  ok(st.log.some(l => l.indexOf('jump') === 0), 'القفز التلقائي اتسجّل');
}

/* ---------- بعد ما الوحدة تخلص، مفيش أي تدخل ---------- */
T.reset(); tick(60);
{
  const yAfter = P.y;
  tick(60);
  ok(Math.abs(P.y - yAfter) < 3, 'الوحدة مش بتتحكم في اللاعب بعد ما تخلص');
}

/* ---------- لون المظلة من الاقتصاد ---------- */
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

/* ---------- hold / cancel ---------- */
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


/* ---------- نزول واحد في الماتش ---------- */
{
  T.reset(); globalThis.__FLOORS = [];
  ok(T.start({ seed: 9090 }) === true, 'أول نزول في الماتش بيمشي');
  T.jumpOut(false); T.openChute();
  T.S.pos.x = 0; T.S.pos.z = 0; T.S.pos.y = 6; T.S.vel.vy = -6;
  tick(140);
  ok(T.state().dropped === true, 'بعد الهبوط اتسجل إننا نزلنا (' + T.state().phase + ')');
  ok(T.start({ seed: 9090 }) === false, 'نفس الماتش: نزول تاني مرفوض');
  ok(T.state().phase !== 'plane', 'مفيش طيارة تانية في نفس الماتش');
  ok(T.start({ seed: 9191 }) === true, 'ماتش جديد (seed مختلف) = نزول جديد مسموح');
  T.cancel();
}

console.log('');
console.log((fail === 0 ? 'ALL DESCENT TESTS PASSED (' + pass + ' passed)' : 'DESCENT TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)'));
if (fail) process.exitCode = 1;
