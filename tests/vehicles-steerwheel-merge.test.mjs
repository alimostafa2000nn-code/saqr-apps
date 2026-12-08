// الطارة (steer_wheel) كانت ٥ ميش منفصلين لكل عربية = ٥ draw calls × ١٨ عربية = ٩٠ call.
// المطلوب: ميش واحد مدمج، نفس الشكل، والمجموعة تفضل موجودة عشان تلف مع الطارة.
// شغّله من جذر الريبو: node tests/vehicles-steerwheel-merge.test.mjs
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

const root = new THREE.Group();
const g = T.addSteeringWheel(root, { eye: [-0.38, 1.45, -0.16] });
ok(!!g && g.isObject3D, 'addSteeringWheel بترجّع المجموعة');
ok(g.name === 'steer_wheel', 'الاسم محفوظ عشان v.steerW تلف مع الطارة: ' + g.name);
ok(g.parent === root, 'المجموعة متعلقة بالعربية');

let meshes = 0;
g.traverse((o) => { if (o.isMesh) meshes++; });
ok(meshes === 1, 'ميش واحد بدل ٥ = draw call واحد لكل عربية: ' + meshes);

const one = g.children.find((o) => o.isMesh);
const geo = one.geometry, pos = geo.attributes.position;
const tris = Math.round((geo.index ? geo.index.count : pos.count) / 3);
ok(tris > 350 && tris < 500, 'عدد المثلثات زي الأول (٤٢٨ متوقع): ' + tris);
ok(!!geo.attributes.color, 'فيرتكس كولور موجود (الجنت غامق والهب أفتح)');
ok(!!geo.attributes.normal, 'نورمالز موجودة');
ok(one.material && one.material.vertexColors === true, 'المادة بتقرا الفيرتكس كولور');
ok(one.castShadow === false, 'الطارة مش بتعمل ظل (زي الأول)');

geo.computeBoundingBox();
const b = geo.boundingBox;
const R = Math.max(Math.abs(b.max.x), Math.abs(b.min.x));
ok(R > 0.15 && R < 0.22, 'قطر الجنت زي الأول: ' + R.toFixed(3) + ' م');

// الحامي: ميش تاني مش بيتضاف لو الطارة موجودة
const again = T.addSteeringWheel(root, { eye: [0, 1.45, 0] });
ok(again === null, 'مش بيضيف طارة تانية فوق الموجودة');

// كل عربية جديدة بتاخد ميشها الخاص (مش مشترك — عشان اللف مستقل)
const root2 = new THREE.Group();
const g2 = T.addSteeringWheel(root2, { eye: [0, 1.45, 0] });
let m2 = 0; g2.traverse((o) => { if (o.isMesh) m2++; });
ok(m2 === 1, 'عربية تانية = ميش واحد كمان: ' + m2);
ok(g2.children.find((o) => o.isMesh).geometry !== geo, 'كل عربية ليها جيومتري مستقلة');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
