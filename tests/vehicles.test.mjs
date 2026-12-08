/* ملاحظة (٨ ديسمبر): التست ده متذبذب — فشل مرة واحدة في رن كامل (١٨٣ تست) وعدّى
   في الرن اللي بعده على نفس الكود بالحرف. السبب مش متحدد؛ مش توقيت/فريم مؤكد.
   لو فشل، أعد الرن قبل ما تدوّر على سبب. */
// اختبارات vehicles.js من غير متصفح: الموديلات الحقيقية + الفيزيكس + التصادم + البوتات.
// شغّله من جذر الريبو: node tests/vehicles.test.mjs
import * as THREE from 'three';
import fs from 'node:fs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const { registry, on } = await import('../src/shared.js');

/* ---------- شيم صغير للـDOM (الوحدة بتبني زر على الشاشة) ---------- */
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

const { __test: T, vehicleApi } = await import('../src/modules/vehicles.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const A = new URL('../www/assets/veh/', import.meta.url).pathname;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 600);
const boxes = [{ x: 0, z: -30, w: 40, d: 2, r: 0, h: 4, k: 'stone' }];
const bots = [{ name: 'بوت', alive: true, hp: 100, m: new THREE.Object3D(), visible: true }];
bots[0].m.position.set(6, 1, 6);
const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, dead: 0, ads: 0 };
const ctx = { scene, camera, boxes, bots, keys: {}, P, worldMeshes: [], W: { mag: 30 } };

const mod = registry.get('vehicles');
ok(!!mod, 'vehicles module registered');
mod.init(ctx);
const VH = globalThis.__VEH;
ok(!!VH, '__VEH hook exists');
const crashes = [];
on('vehicle_crash', (d) => crashes.push(d));

/* ---------- الموديل الحقيقي ---------- */
const parse = (name) => new Promise((res, rej) => {
  const buf = fs.readFileSync(A + name + '.glb');
  new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', res, rej);
});
const man = JSON.parse(fs.readFileSync(A + 'manifests/pickup.manifest.json', 'utf8'));
T.applyManifest(T.SPEC.pickup, man);
const gltf = await parse('pickup');
const built = T.buildModel(gltf.scene, T.SPEC.pickup);
/* السيارات الإجرائية بتتحمّل من غير ملفات، فبتسبق اللي في الاختبار — بنعزل العربية بتاعتنا */
T.V.list.length = 0;
const v = T.addVehicle(T.SPEC.pickup, { x: 0, z: 0, yaw: 0 }, built.root, built);
scene.add(built.root);
ctx.boxes.push(v.box);
T.V.placed = true;

ok(Math.abs(v.halfLen - man.bounding_box.size[2] / 2) < 0.05, 'halfLen من المانيفست: ' + v.halfLen.toFixed(2));
ok(Math.abs(T.SPEC.pickup.wb - man.dimensions.wheelbase) < 0.01, 'قاعدة العجل من المانيفست: ' + T.SPEC.pickup.wb);
ok(!!T.SPEC.pickup.seat && Math.abs(T.SPEC.pickup.seat[1] - man.seats[0].position[1]) < 0.01, 'كرسي السواق من المانيفست');
ok(built.wheels.length === 4, 'العجل اتربط بالاسم: ' + built.wheels.length);
const bb = new THREE.Box3().setFromObject(built.root);
const sz = bb.getSize(new THREE.Vector3());
ok(Math.abs(sz.z - man.bounding_box.size[2]) < 0.2, 'طول الموديل زي المانيفست: ' + sz.z.toFixed(2) + ' م');

/* ---------- تصادم الكبسولة ---------- */
crashes.length = 0;
for (let i = 0; i < 200; i++) T.driveVehicle(v, 1 / 30, 1, 0);
ok(v.z > -29.6, 'البيك أب وقف قبل الحيطة (كبسولة): z=' + v.z.toFixed(2));
ok(crashes.length > 0, 'حدث vehicle_crash اتبعت: ' + crashes.length);
ok(Math.abs(v.box.z - v.z) < 0.01, 'صندوق التصادم بيتحرك مع العربية: ' + v.box.z.toFixed(2));

/* ---------- حد التسارع الجانبي ---------- */
v.x = 0; v.z = 60; v.yaw = 0; v.speed = T.SPEC.pickup.max;
const yaw0 = v.yaw;
for (let i = 0; i < 30; i++) T.driveVehicle(v, 1 / 30, 1, 1);
const turned = Math.abs(v.yaw - yaw0);
const maxAllowed = (T.SPEC.pickup.glat / T.SPEC.pickup.max) + 0.12;
ok(turned <= maxAllowed, 'الدوران محدود بالتسارع الجانبي: ' + turned.toFixed(3) + ' ≤ ' + maxAllowed.toFixed(3));

/* ---------- البوتات بتسوق ---------- */
T.V.autoBots = 1;
v.x = 0; v.z = 40; v.speed = 0; v.yaw = 0; v.driver = null; v.bot = null;
bots[0].m.position.set(5, 1, 40); bots[0].veh = null; bots[0].alive = true;
T.botStep(1 / 30);
ok(v.bot === bots[0], 'البوت اتركب العربية');
ok(bots[0].veh === v, 'b.veh اتظبط عشان bots.js يعرف إنه راكب');
const before = Math.hypot(v.x, v.z - 40);
for (let i = 0; i < 90; i++) T.botStep(1 / 30);
const after = Math.hypot(v.x, v.z - 40);
ok(after > before + 1.5, 'العربية اتحركت بالبوت: ' + after.toFixed(1) + ' م');
const seatD = Math.hypot(bots[0].m.position.x - v.x, bots[0].m.position.z - v.z);
ok(seatD < 2.5, 'البوت قاعد على العربية: ' + seatD.toFixed(2) + ' م');

/* ---------- واجهة للوحدات التانية ---------- */
ok(typeof vehicleApi.nearest === 'function' && typeof vehicleApi.exit === 'function', 'vehicleApi.nearest/exit موجودين');
const near = vehicleApi.nearest(v.x, v.z, 30);
ok(near === null, 'العربية المشغولة مش بتتعرض على bots.js');
bots[0].veh = null; v.bot = null; v.driver = null;
ok(vehicleApi.nearest(v.x, v.z, 30) === v, 'العربية الفاضية بتتعرض');

/* ---------- ركوب ونزول اللاعب ---------- */
P.x = v.x; P.z = v.z - 3;
ok(VH.enter(0), 'اللاعب ركب');
ok(VH.state().driving === T.SPEC.pickup.ar, 'الحالة: راكب ' + VH.state().driving);
const px = P.x, pz = P.z;
ok(VH.exit(), 'اللاعب نزل');
ok(Math.hypot(P.x - px, P.z - pz) > 0.5, 'اللاعب اتحط جنب العربية');

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL VEHICLE TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
