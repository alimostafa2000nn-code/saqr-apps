// اختبار توزيع العربيات على الخريطة الحقيقية: مكانها جوّه الحدود وقريبة من اللاعب.
// شغّله من جذر الريبو: node tests/vehicles-mapfit.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const { registry } = await import('../src/shared.js');

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '',
  classList: { add() { }, remove() { } },
  appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
  getContext: () => null,
});
globalThis.document = {
  createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
globalThis.localStorage = { getItem: () => null, setItem() { } };

const { __test: T } = await import('../src/modules/vehicles.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// خريطة ٨٠٠×٨٠٠ (نصف قطر ٤٠٠) — أكبر بكتير من الـ١١٦ القديمة
const scene = new THREE.Scene();
const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshBasicMaterial());
ground.rotation.x = -Math.PI / 2;
ground.userData.ground = 'sand';
scene.add(ground);
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 600);
const boxes = [];
const P = { x: 350, z: 350, y: 1.7, yaw: 0, pitch: 0, dead: 0, ads: 0, crouch: 0, grounded: 1, vy: 0 };
const ctx = { scene, camera, boxes, bots: [], keys: {}, P, worldMeshes: [], W: { mag: 30 }, toast() { } };
const mod = registry.get('vehicles');
mod.init(ctx);
const V = T.V;
V.ready = true;

const b = T.mapBounds();
ok(Math.abs(b.R - 400) < 1, 'نصف قطر الخريطة اتقاس من الأرض: ' + b.R.toFixed(1));

const mk = (type, x, z, auto) => {
  const spec = Object.assign({}, T.SPEC[type]);
  const v = T.addVehicle(spec, { x, z, yaw: 0 }, new THREE.Object3D(), { wheels: [] });
  scene.add(v.mesh); boxes.push(v.box);
  if (auto) { v.auto = true; V.autoN = (V.autoN || 0) + 1; }
  return v;
};
const fleet = ['pickup', 'dacia', 'van', 'mirado', 'motorcycle', 'uaz_open'].map((t) => mk(t, 0, 0, true));
const manual = mk('buggy', -200, -200, false);
V.list.length = fleet.length + 1;
V.placed = false;

T.placeAll();             // توزيع على الخريطة (من غير placeNear عشان نقيس الفرق)

const outside = fleet.filter((v) => !T.inMap(v.x, v.z));
ok(outside.length === 0, 'كل العربيات جوّه حدود الخريطة (٤٠٠ م): ' + fleet.map((v) => v.x.toFixed(0) + ',' + v.z.toFixed(0)).join(' '));
const spread = Math.max(...fleet.map((v) => Math.hypot(v.x, v.z)));
ok(spread > 150, 'العربيات متفرقة على الخريطة مش متركزة في الركن: أقصى بعد ' + spread.toFixed(0) + ' م');
ok(manual.x === -200 && manual.z === -200, 'العربية اليدوية مكانها ما اتغيّرش: ' + manual.x + ',' + manual.z);

// اللاعب بيبدأ على حرف الخريطة (٣٥٠,٣٥٠) — لازم عربية قريبة منه
const dBefore = Math.min(...fleet.map((v) => Math.hypot(v.x - P.x, v.z - P.z)));
ok(dBefore > 25, 'قبل placeNear مفيش عربية قريبة من اللاعب: أقرب ' + dBefore.toFixed(1) + ' م');
V.nearDone = false;
T.ensureNearPlayer();
const dAfter = Math.min(...fleet.map((v) => Math.hypot(v.x - P.x, v.z - P.z)));
ok(dAfter < 25, 'فيه عربية جنب اللاعب بعد placeNear: أقرب ' + dAfter.toFixed(1) + ' م (قبل: ' + dBefore.toFixed(1) + ')');
ok(dAfter < dBefore, 'المسافة للاعب اتقرّبت: ' + dBefore.toFixed(1) + ' → ' + dAfter.toFixed(1) + ' م');
const nearCount = fleet.filter((v) => Math.hypot(v.x - P.x, v.z - P.z) < 30).length;
ok(nearCount >= 2, 'عدد العربيات جوّه ٣٠ م من اللاعب: ' + nearCount);
ok(fleet.every((v) => T.inMap(v.x, v.z)), 'العربيات القريبة برضه جوّه الخريطة');

// مرة واحدة بس — مش بتتنقل كل فريم
const before = fleet.map((v) => v.x + ',' + v.z).join('|');
T.ensureNearPlayer();
ok(before === fleet.map((v) => v.x + ',' + v.z).join('|'), 'ensureNearPlayer مش بتعيد الترتيب كل فريم');


/* ---------- الخريطة بتكبر بعدين: إعادة التوزيع ---------- */
// شيل علامة الأرض ونشيل ميش الخريطة → الحدود هتتقاس من صناديق التصادم بس
delete ground.userData.ground;
ctx.worldMeshes.length = 0;
boxes.length = 0;
boxes.push({ x: 0, z: 0, w: 40, d: 40, r: 0 });
V.placed = false; T.V.placedR = 0;
T.placeAll();
const small = Math.max(...fleet.map((v) => Math.hypot(v.x, v.z)));
ok(small < 120, 'توزيع على خريطة صغيرة: أقصى بعد ' + small.toFixed(0) + ' م');
for (const [bx, bz] of [[300, 300], [-300, 300], [300, -300], [-300, -300]]) boxes.push({ x: bx, z: bz, w: 40, d: 40, r: 0 });
V.bcheck = 0;
const did = T.recheckBounds(5000);
const big = Math.max(...fleet.map((v) => Math.hypot(v.x, v.z)));
ok(did === true, 'الحدود اتغيرت → إعادة توزيع اشتغلت');
ok(big > small * 1.5, 'العربيات اتفرقت على الخريطة الكبيرة: ' + small.toFixed(0) + ' → ' + big.toFixed(0) + ' م');
ok(!T.recheckBounds(5100), 'مش بيعيد التوزيع كل فريم (نفس اللحظة)');
ok(fleet.every((v) => T.inMap(v.x, v.z)), 'بعد إعادة التوزيع الكل جوّه الحدود');

console.log(fail ? '\n' + fail + ' FAILED (' + pass + ' passed)' : '\nALL MAP-FIT TESTS PASSED (' + pass + ' passed)');
process.exit(fail ? 1 : 0);
