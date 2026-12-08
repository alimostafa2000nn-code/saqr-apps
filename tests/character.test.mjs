// اختبارات character.js: قماش الجندي مطفي (مش كروم) — node tests/character.test.mjs
import * as THREE from 'three';
globalThis.window = globalThis;
// Node مفيش DOM — بنعمل ستَب بسيط لـ TextureLoader (الصور مش بتتحمل، بس المواد بتتبني)
const _el = () => ({ getContext: () => null, style: {}, setAttribute() {}, addEventListener() {}, removeEventListener() {}, width: 1, height: 1, src: '' });
globalThis.document = { createElementNS: _el, createElement: _el };
globalThis.HTMLImageElement = function () {};

const C = await import('../src/modules/character.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const root = new THREE.Group();
const mk = (name, rough, metal) => {
  const m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: metal });
  m.name = name;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m);
  root.add(mesh);
  return m;
};
mk('mil_body', 0.95, 0.02);
mk('mil_equip', 0.72, 0.12);
mk('mil_helmet', 0.45, 0.35);
C.upgradeBodyMaterials(root);
const get = (n) => { let r = null; root.traverse(o => { if (o.isMesh && o.material && o.material.name === n) r = o.material; }); return r; };
const body = get('mil_body'), eq = get('mil_equip'), hel = get('mil_helmet');
ok(body && body.metalness === 0, 'الجسم: metalness = 0 (مش معدن)');
ok(body && body.roughness >= 0.9, 'الجسم: roughness >= 0.9 (' + (body && body.roughness) + ')');
ok(body && body.envMapIntensity === 0, 'الجسم: مفيش انعكاس بيئة (envMapIntensity = 0)');
ok(eq && eq.metalness === 0 && eq.envMapIntensity === 0, 'العتاد/الأحزمة: مطفي زي القماش');
ok(hel && hel.metalness > 0 && hel.metalness <= 0.2, 'الهيلمت: لمعان خفيف بس (' + (hel && hel.metalness) + ')');
ok(hel && hel.envMapIntensity > 0 && hel.envMapIntensity <= 0.6, 'الهيلمت: انعكاس محدود (' + (hel && hel.envMapIntensity) + ')');
ok(hel && hel.roughness >= 0.55, 'الهيلمت: مش مصقول (' + (hel && hel.roughness) + ')');

console.log('');
console.log(fail === 0 ? 'ALL CHARACTER TESTS PASSED (' + pass + ' passed)' : 'CHARACTER TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
