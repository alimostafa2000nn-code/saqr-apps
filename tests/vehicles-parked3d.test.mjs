// اختبار العربية المركونة (ميش الخرايط): عربية 3D حقيقية مش بلوكات مسطحة، وخفيفة.
// شغّله من جذر الريبو: node tests/vehicles-parked3d.test.mjs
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

const m = T.parkedCarMesh(5, 7, 1.2);
ok(!!m && m.isObject3D, 'parkedCarMesh بترجّع Object3D');
let meshes = 0; m.traverse((o) => { if (o.isMesh) meshes++; });
ok(meshes === 1, 'ميش واحد = draw call واحد: ' + meshes);

const g = m.geometry, pos = g.attributes.position;
const tris = Math.round((g.index ? g.index.count : pos.count) / 3);
ok(tris > 600, 'مش بلوكات مسطحة: مثلثات = ' + tris);
ok(tris < 3000, 'خفيفة على الموبايل: مثلثات = ' + tris + ' (< ٣٠٠٠)');

g.computeBoundingBox();
const b = g.boundingBox;
const L = b.max.z - b.min.z, W = b.max.x - b.min.x, H = b.max.y - b.min.y;
ok(L > 3.8 && L < 4.6, 'طول العربية معقول: ' + L.toFixed(2) + ' م');
ok(W > 1.7 && W < 2.1, 'عرض العربية معقول: ' + W.toFixed(2) + ' م');
ok(H > 1.3 && H < 1.8, 'ارتفاع العربية معقول (كابينة + عجل): ' + H.toFixed(2) + ' م');
ok(Math.abs(b.min.y) < 0.05, 'الكاوتش لامس الأرض: minY = ' + b.min.y.toFixed(3));
ok(!!g.attributes.color, 'فيه فيرتكس كولور (لون البودي من غير مواد زيادة)');

/* ألوان مختلفة مش أصفر واحد */
const cols = new Set();
for (let i = 0; i < 20; i++) cols.add(T.parkedCarMesh(i * 13, i * 7, 0).material.color.getHexString());
ok(cols.size >= 4, 'ألوان دهان متنوعة بدل الأصفر الواحد: ' + cols.size + ' ألوان');
const a = T.parkedCarMesh(5, 7, 1.2), a2 = T.parkedCarMesh(5, 7, 1.2);
ok(a2.material === a.material, 'نفس المكان = نفس المادة (باتشينج شغال)');

/* المسار الجماعي */
const im = T.parkedCarsMesh([{ x: 0, z: 0, ry: 0 }, { x: 10, z: 5, ry: 1 }, { x: -6, z: 8, ry: 2 }]);
ok(!!im && im.isInstancedMesh, 'parkedCarsMesh بترجّع InstancedMesh');
ok(im.count === 3, 'عدد النسخ صح: ' + im.count);
ok(im.frustumCulled === false, 'القص على الـfrustum مقفول (النسخ البعيدة متتشالش)');

console.log(fail ? '\n' + fail + ' FAILED (' + pass + ' passed)' : '\nALL PARKED-3D TESTS PASSED (' + pass + ' passed)');
process.exit(fail ? 1 : 0);
