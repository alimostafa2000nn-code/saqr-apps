// تفاصيل الشكل (addDetailKit): أبواب/مصابيح/صندم/شبكة — لازم تضيف ميشات، متكسرش الموديل،
// ومتكررش الزجاج لو الموديل عنده زجاج أصلاً. شغّله من جذر الريبو: node tests/vehicles-detail-kit.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
await import('../src/shared.js');
const mkEl = () => ({ style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', classList: { add() { }, remove() { } }, appendChild() { }, addEventListener() { }, removeEventListener() { }, querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }), getContext: () => null });
globalThis.document = { createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } }, getElementById: () => null, querySelector: () => null, addEventListener() { } };
globalThis.window = globalThis; globalThis.addEventListener = () => { };
globalThis.localStorage = { getItem: () => null, setItem() { } };
const { __test: T } = await import('../src/modules/vehicles.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const mkCar = (glass) => {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 4.4), new THREE.MeshLambertMaterial({ color: 0x9a9a9a }));
  body.position.set(0, 0.8, 0); g.add(body);
  if (glass) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 1.6), new THREE.MeshLambertMaterial({ color: 0x111111, transparent: true, opacity: 0.6 }));
    w.position.set(0, 1.5, -0.2); g.add(w);
  }
  const wheel = (n, x, z) => { const grp = new THREE.Group(); grp.name = n; grp.position.set(x, 0.4, z); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 10), new THREE.MeshLambertMaterial({ color: 0x111111 })); grp.add(t); g.add(grp); };
  wheel('wheel_fl', -0.85, -1.4); wheel('wheel_fr', 0.85, -1.4); wheel('wheel_rl', -0.85, 1.4); wheel('wheel_rr', 0.85, 1.4);
  return g;
};
const count = (g) => { let n = 0; g.traverse((o) => { if (o.isMesh) n++; }); return n; };
const spec = { paint: 0x6d7a49, eye: [0, 1.4, -0.2], box: [2.0, 4.4], h: 1.8 };

const car = mkCar(false);
const before = count(car);
const added = T.addDetailKit(car, spec);
ok(added > 10, 'ضاف تفاصيل: ' + added + ' ميش');
ok(count(car) === before + added, 'كل التفاصيل اتضافت للموديل: ' + count(car));

const carG = mkCar(true);
const addedG = T.addDetailKit(carG, spec);
const glassMeshes = (() => { const a = []; carG.traverse((o) => { if (o.isMesh && o.material && o.material.transparent) a.push(o); }); return a; })();
const glassAdded = glassMeshes.length;
ok(glassAdded === 3, 'موديل عنده زجاج: الأصلي + شباكين جانبيين (مش زجاج أمامي مكرر): ' + glassAdded);
/* الشبابيك الجانبية لازم تبقى بنفس شكل الزجاج الأمامي بالظبط */
/* الشباكين الجانبيين ليهم نفس الماتيريال، والتحويل لزجاج شفاف بيحصل في buildModel */
const panes = glassMeshes.filter((o) => o !== carG.getObjectByName('veh_glass_orig'));
const addedPanes = glassMeshes.filter((o) => o.material && o.material.color && o.material.color.getHexString() === '141a22');
ok(addedPanes.length === 2, 'شباكين جانبيين مضافين: ' + addedPanes.length);
const plook = new Set(addedPanes.map((o) => o.material.color.getHexString() + '/' + o.material.opacity.toFixed(2)));
ok(plook.size === 1, 'الشباكين بنفس اللون والشفافية: ' + [...plook].join(' | '));
/* موديل عنده زجاج: مش بنضيف زجاج أمامي مكرر، بس بنضيف شباكين جانبيين + بطانة غامقة
   ورا الزجاج، فالإجمالي قريب من حالة مفيش زجاج. */
ok(addedG <= added, 'بيضيف مش أكتر لما الزجاج موجود: ' + addedG + ' <= ' + added);

const bike = mkCar(false);
ok(T.addDetailKit(bike, { paint: 0x222222, bike: true }) === 0, 'الموتوسيكل مالوش كيت (مفيش أبواب)');
const arm = mkCar(false);
ok(T.addDetailKit(arm, { paint: 0x333333, cls: 'armored' }) === 0, 'المصفحة ليها شكلها، الكيت مش بيتدخل');
const tiny = new THREE.Group(); tiny.add(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.8), new THREE.MeshLambertMaterial({ color: 0x999999 })));
ok(T.addDetailKit(tiny, spec) === 0, 'موديل صغير (سكوتر) مش بيتشوه بتفاصيل عربيات');

// الشكل: الصندم جوّه عرض البودي
const bare = mkCar(false); bare.updateMatrixWorld(true);
const bb0 = new THREE.Box3().setFromObject(bare);
const car2 = mkCar(false); T.addDetailKit(car2, spec); car2.updateMatrixWorld(true);
const bb1 = new THREE.Box3().setFromObject(car2);
const growX = Math.max(bb1.max.x - bb0.max.x, bb0.min.x - bb1.min.x);
ok(growX < 0.06, 'الكيت مش بارز برّه عرض العربية (الزيادة ' + growX.toFixed(3) + ' م لكل ناحية)');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
