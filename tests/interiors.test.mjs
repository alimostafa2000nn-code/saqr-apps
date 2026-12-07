// اختبارات interiors.js من غير متصفح: node tests/interiors.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم DOM: كانفس 2D وهمي (الوحدة بترسم تكستشرات إجرائية) ---------- */
const ctx2d = () => ({
  fillStyle: '', strokeStyle: '', lineWidth: 1, canvas: { width: 128, height: 128 },
  fillRect() { }, strokeRect() { }, clearRect() { }, beginPath() { }, moveTo() { }, lineTo() { },
  arc() { }, ellipse() { }, stroke() { }, fill() { }, setLineDash() { }, save() { }, restore() { }, translate() { }, rotate() { },
});
const mkEl = () => ({
  style: {}, width: 128, height: 128, children: [], textContent: '', innerHTML: '',
  appendChild() { }, addEventListener() { }, getContext: () => ctx2d(),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 128, height: 128 }), querySelector: () => mkEl(),
});
globalThis.document = {
  createElement: () => mkEl(), createElementNS: () => mkEl(),
  body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };

const { registry, emit, EV } = await import('../src/shared.js');
await import('../src/modules/interiors.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- خريطة وهمية: ١٢ مبنى كبير زي مباني الخريطة ---------- */
const scene = new THREE.Scene();
const boxes = [];
for (let i = 0; i < 12; i++) boxes.push({ x: (i % 4) * 60 - 90, z: Math.floor(i / 4) * 60 - 60, w: 12, d: 12, r: 0, h: i === 5 ? 7.2 : 4, k: 'concrete' });
const worldMeshes = [];
// مشهد فيه ميشات جاهزة (زي اللعبة) عشان الوحدة تبدأ تبني
for (let i = 0; i < 4; i++) { const mm = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2)); worldMeshes.push(mm); scene.add(mm); }
const P = { x: 0, z: 0, y: 1.7, yaw: 0 };
const ctx = { scene, boxes, worldMeshes, P, camera: new THREE.PerspectiveCamera(70, 1, .1, 500), renderer: null };

const mod = registry.get('interiors');
ok(!!mod, 'interiors module registered');
mod.init(ctx);
const I = globalThis.__INTER;
ok(!!I, '__INTER hook exists');
let info = I.info();
ok(info && info.buildings >= 3, 'اتبنى مجمعات: ' + (info && info.buildings));
ok(info.windows >= info.buildings * 4, 'شبابيك فتحات: ' + info.windows + ' زجاج على ' + info.buildings + ' مبنى');
ok(!info.dressedSpots.some(b => b.h >= 5.2) || info.townStairs >= 1, 'بيوت عالية ليها سلم ودور تاني: ' + info.townStairs);
ok(info.townDressed === 5, 'اتلبّس ٥ مباني من البلدة بواجهة: ' + info.townDressed);
// الدخول: فتحة الباب مفتوحة فعلًا (مفيش صندوق صلب قصاد الباب ولا جوّه البيت)
{
  const sp = info.dressedSpots[0];
  const face = sp.face || '+z', r = sp.r || 0, cr = Math.cos(r), sr = Math.sin(r);
  const ld = face === '+z' ? [0, 1] : face === '-z' ? [0, -1] : face === '+x' ? [1, 0] : [-1, 0];
  const dir = [ld[0] * cr + ld[1] * sr, -ld[0] * sr + ld[1] * cr];
  const solidAt = (x, z) => ctx.boxes.some(b => {
    const c = Math.cos(b.r || 0), s2 = Math.sin(b.r || 0);
    const dx = x - b.x, dz = z - b.z;
    const lx = Math.abs(dx * c - dz * s2), lz = Math.abs(dx * s2 + dz * c);
    return lx < (b.w || 1) / 2 && lz < (b.d || 1) / 2;
  });
  const half = (face === '+z' || face === '-z') ? sp.d / 2 : sp.w / 2;
  let blocked = 0;
  for (let t = half + 2; t >= 0.7; t -= 0.15) if (solidAt(sp.x + dir[0] * t, sp.z + dir[1] * t)) blocked++;
  ok(blocked === 0, 'مسار الدخول من بره الباب لحد جوّه البيت مفتوح (مقطوع ' + blocked + ' نقطة)');
  ok(!solidAt(sp.x + dir[0] * 1.1, sp.z + dir[1] * 1.1), 'نقطة جوّه البيت مش جوّه حيطة');
}
ok(info.variants && Object.keys(info.variants).length >= 3, 'أنواع مباني مختلفة: ' + JSON.stringify(info.variants));
ok(info.doors === info.buildings * 2, 'بابين لكل مبنى (أمامي + خلفي): ' + info.doors);
ok(info.breakables >= info.windows, 'عناصر بتتكسر: ' + info.breakables);

/* ---------- الأسطح: أرضية + درجات + سطح + سلم حريق ---------- */
const floors = I.floors();
ok(floors.length > 60, 'أسطح مشي: ' + floors.length);
ok(floors.some(f => Math.abs(f.y - 3.4) < 0.001), 'السطح على 3.4م متنشر');
const st = I.stairs();
ok(st.length >= 5 && st[1] > st[0], 'السلم الداخلي بيطلع (' + st.slice(0, 4).join(' → ') + ')');
ok(st[1] - st[0] < 0.45, 'فرق الدرجة أقل من خطوة المحرك (0.45م)');
const fe = I.fireEscape();
ok(fe.length >= 8, 'سلم الحريق الخارجي: ' + fe.length + ' درجة');
ok(fe.some(y => y > 3.2), 'سلم الحريق بيوصل للسطح');

/* ---------- سلم السطح: من الدور التاني للسطح + السطح بيتنمشى عليه ---------- */
{
  const rs = I.roofStairs ? I.roofStairs() : [];
  const tall = (info.dressedSpots || []).filter(b => b.h >= 5.2).length;
  ok(tall >= 1, 'الفيكستشر فيه بيت عالي (5.2+): ' + tall);
  ok(rs.length > 0, 'فيه سلم بيطلع للسطح: ' + rs.length + ' بيت');
  const heights = [...new Set(floors.map(f => +f.y.toFixed(2)))].sort((a, b) => a - b);
  const roofYs = heights.filter(y => y > 5);
  ok(roofYs.length > 0, 'السطح سطح مشي على ' + roofYs.join(',') + 'م');
  // بقى كل بيت فيه سلم للسطح (مش البيوت العالية بس) — فالمقارنة بقت لكل بيت مع سطحه هو
  const rsd = I.roofStairsInfo ? I.roofStairsInfo() : [];
  ok(rsd.length > 0 && rsd.every(t => Math.abs(t.roof - t.top) < 0.6), 'أعلى درجة سلم السطح قريبة من منسوب سطح بيتها: ' + rsd.slice(0, 3).map(t => t.top + '/' + t.roof).join(','));
  ok(rsd.filter(t => t.roof >= 5.2).every(t => roofYs.some(y => Math.abs(y - t.top) < 0.6)), 'سلم سطح البيوت العالية (5.2+) على منسوب السطح: ' + rsd.filter(t => t.roof >= 5.2).length);
  const rises = I.stairRises ? I.stairRises() : [];
  ok(rises.length > 0 && rises.every(r => r <= 0.42), 'كل درجة سلم ≤ 0.42م (سقف خطوة اللاعب 0.45): ' + [...new Set(rises)].join(','));
  const roofFloors = floors.filter(f => f.y > 5);
  ok(roofFloors.length >= rs.length * 2, 'السطح متقسم حوالين فتحة السلم (' + roofFloors.length + ' قطعة سطح)');
}

/* ---------- 76/816: الرصاص بيعدّي من الشباك بعد كسر الزجاج ---------- */
const spot = I.spots()[0];
const ray = new THREE.Raycaster();
const cr = Math.cos(spot.ry || 0), sr = Math.sin(spot.ry || 0);
const castX = () => {
  // اتجاه الحيطة الجانبية في محاور المبنى (local +x) بعد الدوران
  // نقطة البداية: جوّه المبنى قصاد أول شباك (local z = -1.9)
  const lz = -1.9;
  ray.set(new THREE.Vector3(spot.x + lz * sr, 1.8, spot.z + lz * cr), new THREE.Vector3(cr, 0, -sr).normalize());
  ray.far = 9;
  const h = ray.intersectObjects(worldMeshes, false)[0];
  return h ? { d: +h.distance.toFixed(2), kind: (h.object.userData && h.object.userData.kind) || '' } : null;
};
const before = castX();
ok(before && before.kind === 'glass', 'قبل الكسر: الزجاج بيوقف الرصاص (' + (before && before.kind) + ')');
// نكسر كل الزجاج
let glassIdx = [];
I.breaks().forEach((b, i) => { if (b.kind === 'glass') glassIdx.push(i); });
for (const i of glassIdx) I.shootBreak(i, 2);
const after = castX();
ok(!after, 'بعد كسر الزجاج: الشعاع بيعدّي من فتحة الشباك (' + (after ? 'اتوقف عند ' + after.d + ' ' + after.kind : 'مفيش اصطدام') + ')');

/* ---------- 801: الباب المقفول بيبان في الفتحة (مش فتحة فاضية) ---------- */
const dRay = new THREE.Raycaster();
const doorHit = () => {
  const s0 = I.spots()[0], c0 = Math.cos(s0.ry || 0), n0 = Math.sin(s0.ry || 0);
  const lz = 8.0;                       // ٤ متر برّه الحيطة الأمامية
  scene.updateMatrixWorld(true);
  ray.set(new THREE.Vector3(s0.x + lz * n0, 1.2, s0.z + lz * c0), new THREE.Vector3(-n0, 0, -c0).normalize());
  ray.far = 6;
  const h = ray.intersectObjects(worldMeshes, false)[0];
  return h ? { d: +h.distance.toFixed(2), kind: (h.object.userData && h.object.userData.kind) || '' } : null;
};
P.x = 400; P.z = 400;
for (let i = 0; i < 40; i++) mod.update(1 / 30, performance.now());
const shut = doorHit();
ok(shut && shut.kind === 'wood', 'الباب المقفول بيسدّ الفتحة (' + (shut ? shut.d + 'م ' + shut.kind : 'مفيش حاجة في الفتحة') + ')');

/* ---------- 75/801: الباب بيتفتح بالاقتراب ---------- */
const doors = I.doors();
ok(doors.length >= 2, 'أبواب موجودة: ' + doors.length);
const front = doors.find(d => d.kind === 'front');
P.x = front.x; P.z = front.z + 1.2;
for (let i = 0; i < 30; i++) mod.update(1 / 30, performance.now());
ok(I.doors().find(d => d.kind === 'front').open > 0.8, 'الباب اتفتح لما اللاعب قرب (' + I.doors().find(d => d.kind === 'front').open + ')');
P.x = front.x + 40; P.z = front.z + 40;
for (let i = 0; i < 40; i++) mod.update(1 / 30, performance.now());
ok(I.doors().find(d => d.kind === 'front').open < 0.2, 'الباب بيتقفل لما اللاعب يبعد');

/* ---------- 801: الباب بيتكسر بالرصاص ---------- */
const before1 = worldMeshes.length;
const shot = I.shootDoor(0, 4);
ok(shot.broken === true, 'الباب اتكسر بعد ٤ طلقات');
ok(worldMeshes.length === before1 - 1, 'الباب المكسور اتشال من المشهد (' + before1 + ' → ' + worldMeshes.length + ')');
const gone = doorHit();
ok(!gone || gone.kind !== 'wood', 'بعد كسر الباب الفتحة بقت مفتوحة (' + (gone ? gone.kind : 'مفيش اصطدام') + ')');

/* ---------- 774/805: الصناديق بتتكسر وبتسيب مكانها ---------- */
const crates = I.breaks();
let ci = -1; crates.forEach((b, i) => { if (b.kind === 'crate' && ci < 0) ci = i; });
ok(ci >= 0, 'فيه صناديق قابلة للكسر');
const crateShot = I.shootBreak(ci, 3);
ok(crateShot.broken === true, 'الصندوق اتكسر');
ok(boxes.some(b => b.w <= 0.01), 'تصادم الصندوق اتشال بعد الكسر');

/* ---------- الأثاث والمداخل: عدّ الصناديق اللي اتضافت ---------- */
ok(info.boxes > info.buildings * 10, 'تصادم الحياطين والأثاث: ' + info.boxes + ' صندوق');

/* ---------- خريطة جديدة = إعادة بناء ---------- */
const oldBuildings = I.info().buildings;
boxes.length = 0;
for (let i = 0; i < 12; i++) boxes.push({ x: (i % 4) * 50 - 75, z: Math.floor(i / 4) * 50 - 50, w: 12, d: 12, r: 0, h: 4, k: 'concrete' });
for (let i = 0; i < 5; i++) mod.update(1 / 30, performance.now());
ok(I.info() && I.info().buildings > 0, 'بعد تغيير الخريطة الوحدة بنت من جديد (' + (I.info() && I.info().buildings) + ' مجمع)');

console.log('');
console.log(fail === 0 ? 'ALL INTERIORS TESTS PASSED (' + pass + ' passed)' : 'INTERIORS TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
