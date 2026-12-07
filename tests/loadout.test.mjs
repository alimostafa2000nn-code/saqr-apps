// اختبارات شاشة الأسلحة — من غير متصفح. node tests/loadout.test.mjs
// اللي بيتغطى هنا: تنضيف موديل المعاينة (geometry + الماتيريال + تكستشرات الـGLB).
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
import * as THREE from 'three';

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '', className: '',
  classList: { add() {}, remove() {}, toggle() {} }, appendChild() {}, addEventListener() {},
  removeEventListener() {}, insertBefore() {}, querySelector: () => mkEl(), querySelectorAll: () => [],
  setAttribute() {}, getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {} }),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }), clientWidth: 200, clientHeight: 120,
});
globalThis.document = { createElement: mkEl, body: { appendChild() {} }, head: { appendChild() {} },
  getElementById: () => null, querySelector: () => null, addEventListener() {} };
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
const LS = new Map();
globalThis.localStorage = { getItem: k => (LS.has(k) ? LS.get(k) : null), setItem: (k, v) => LS.set(k, String(v)), removeItem: k => LS.delete(k) };

const { ownTextures, disposeAll } = await import('../src/modules/loadout.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- ownTextures: بيلم كل الخرايط اللي في الماتيريال ---------- */
const tx1 = new THREE.Texture(), tx2 = new THREE.Texture();
const mat = new THREE.MeshStandardMaterial({ map: tx1, normalMap: tx2 });
const out = ownTextures(mat, []);
ok(out.length === 2 && out.includes(tx1) && out.includes(tx2), 'بيجمع map وnormalMap (' + out.length + ')');
ok(ownTextures(new THREE.MeshPhongMaterial(), []).length === 0, 'ماتيريال من غير خرائط = صفر');
ok(ownTextures(null, []) !== undefined, 'ماتيريال فاضي مش بيكسر');

/* ---------- disposeAll: بينضّف التلاتة ويفضّي الليستة ---------- */
const g = new THREE.BufferGeometry(), m = new THREE.MeshPhongMaterial(), tx = new THREE.Texture();
let gd = 0, md = 0, td = 0;
g.addEventListener('dispose', () => gd++);
m.addEventListener('dispose', () => md++);
tx.addEventListener('dispose', () => td++);
const list = [g, m, tx, null, {}];
const n = disposeAll(list);
ok(gd === 1 && md === 1 && td === 1, 'geometry + material + texture اتنضّفوا');
ok(list.length === 0, 'الليستة اتفضّت');
ok(n === 3, 'بيرجّع عدد اللي اتنضّف: ' + n);
ok(disposeAll([]) === 0, 'ليستة فاضية = صفر');

const { registry: _reg } = await import('../src/shared.js');
ok(typeof _reg.get('loadout').weapon === 'function', 'weapon على الـMOD (main.js:1328 بيناديها بـget)');

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL LOADOUT TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
