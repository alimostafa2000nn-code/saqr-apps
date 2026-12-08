// الجنوط: كل عجلة تفضل ميش واحد (مش ٦)، وفيه جنط + أذرع جوّه الكاوتش.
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

const mkCar = () => {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 4.4), new THREE.MeshLambertMaterial({ color: 0x9a9a9a }));
  body.position.set(0, 0.8, 0); g.add(body);
  for (const [n, x, z] of [['wheel_fl', -0.85, -1.4], ['wheel_fr', 0.85, -1.4], ['wheel_rl', -0.85, 1.4], ['wheel_rr', 0.85, 1.4]]) {
    const grp = new THREE.Group(); grp.name = n; grp.position.set(x, 0.4, z);
    const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 14), new THREE.MeshLambertMaterial({ color: 0x111111 }));
    tyre.rotation.z = Math.PI / 2; grp.add(tyre);
    g.add(grp);
  }
  return g;
};
const spec = { paint: 0x6d7a49, eye: [0, 1.4, -0.2], box: [2.0, 4.4], h: 1.8 };

const car = mkCar();
const built = T.buildModel(car, spec);
ok(!!built && !!built.root, 'buildModel اشتغلت');
let wheelMeshes = 0, wheelTris = 0;
for (const w of built.wheels) {
  let n = 0;
  w.traverse((o) => { if (o.isMesh) { n++; const g = o.geometry; const t = g.index ? g.index.count / 3 : g.attributes.position.count / 3; wheelTris += Math.round(t); } });
  wheelMeshes += n;
  ok(n === 1, 'عجلة ' + w.name + ' = ميش واحد (' + n + ')');
}
ok(wheelMeshes === 4, '٤ عجلات × ميش = ٤: ' + wheelMeshes);
const tyreOnly = Math.round(14 * 4 * 2);            /* خشن: الكاوتش لوحده */
ok(wheelTris > tyreOnly * 2, 'الجنط والأذرع زوّدوا جيومتري العجل: ' + wheelTris + ' تراي');
/* الزجاج كله (أمامي + جانبي) بنفس اللون والشفافية بعد buildModel */
const glasses = [];
built.root.traverse((o) => { if (o.isMesh && o.material && o.material.transparent) glasses.push(o); });
const glook = new Set(glasses.map((o) => o.material.color.getHexString() + '/' + o.material.opacity.toFixed(2)));
ok(glasses.length === 1, 'كل الزجاج (أمامي + جانبي) متدمج في ميش واحد: ' + glasses.length);
ok(glook.size === 1, 'الزجاج بلون وشفافية واحدة: ' + [...glook].join(' | '));
ok(glasses.every((o) => o.material.opacity <= 0.32), 'الزجاج شفاف (أوباسيتي <= 0.32)');
ok(glasses[0].name === 'veh_glass', 'اسم ميش الزجاج veh_glass');

const bodyMesh = car.getObjectByName('veh_body');
ok(!!bodyMesh, 'البودي ميش واحد');
const wm = built.wheels[0].children.find((o) => o.isMesh);
ok(!!wm.geometry.attributes.color, 'العجلة فيها فيرتكس كولور (الجنط فاتح والكاوتش غامق)');
const ca = wm.geometry.attributes.color;
const tones = new Set();
for (let i = 0; i < ca.count; i++) tones.add(ca.getX(i).toFixed(2) + ',' + ca.getY(i).toFixed(2));
ok(tones.size >= 3, 'العجلة فيها أكتر من لون (كاوتش/جنط/هب): ' + tones.size + ' درجة');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
