// اختبارات شرر/غبار الاصطدام — من غير متصفح. node tests/impactfx.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
import * as THREE from 'three';

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '',
  classList: { add() {}, remove() {}, toggle() {} }, appendChild() {}, addEventListener() {},
  removeEventListener() {}, insertBefore() {}, querySelector: () => mkEl(), querySelectorAll: () => [],
  setAttribute() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
  getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {}, fillStyle: '' }),
});
globalThis.document = { createElement: mkEl, body: { appendChild() {} }, head: { appendChild() {} },
  getElementById: () => null, querySelector: () => null, addEventListener() {} };
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
const LS = new Map();
globalThis.localStorage = { getItem: k => (LS.has(k) ? LS.get(k) : null), setItem: (k, v) => LS.set(k, String(v)), removeItem: k => LS.delete(k) };

const { registry, emit, EV } = await import('../src/shared.js');
const F = await import('../src/modules/impactfx.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const scene = new THREE.Scene();
const mod = registry.get('impactfx');
ok(!!mod, 'وحدة الشرر مسجلة');
mod.init({ scene });

/* ---------- طلقة واحدة = ٦ جزيئات (٣ غبار + ٣ شرر) ---------- */
const made = F.burst({ x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }, 'concrete');
ok(made === 6, 'الطلقة بتعمل ٦ جزيئات: ' + made);
ok(F.count() === 6, 'عدد الجزيئات الحية ٦: ' + F.count());
ok(scene.children.filter(o => o.isSprite).length >= 6, 'الـsprites اتضافت للمشهد');

/* ---------- السقف: مهما ضربت مفيش تراكم ---------- */
for (let i = 0; i < 40; i++) F.burst({ x: i, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }, 'sand');
ok(F.count() <= F.MAX, 'العدد ماسك السقف بعد ٤١ طلقة: ' + F.count() + ' <= ' + F.MAX);
ok(F.MAX === 64, 'السقف ٦٤ زي ما علي طلب');

/* ---------- الجزيئات بتختفي بعد عمرها ---------- */
for (let i = 0; i < 60; i++) mod.update(0.05);
ok(F.count() === 0, 'بعد ثانية الجزيئات كلها اختفت: ' + F.count());

/* ---------- الحدث الحقيقي EV.SHOT ---------- */
const before = F.count();
const obj = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial());
obj.userData.kind = 'wood';
const dir = new THREE.Vector3(0, 0, -1);
const hit = { point: new THREE.Vector3(0, 1, -2), face: { normal: new THREE.Vector3(0, 0, 1) }, object: obj };
emit(EV.SHOT, { origin: new THREE.Vector3(0, 1, 0), dir, weapon: 'm416', hit });
ok(F.count() === before + 6, 'EV.SHOT بيعمل الغبار على الحيطة: ' + F.count());

/* ---------- طلقة في الهوا مابتكسرش حاجة ---------- */
emit(EV.SHOT, { origin: new THREE.Vector3(0, 1, 0), dir, weapon: 'm416', hit: null });
ok(F.stats.skipped > 0, 'الطلقة اللي ماضربتش حاجة بتتسجل skip');

/* ---------- لون الغبار حسب السطح ---------- */
ok(F.surfaceColor('sand') !== F.surfaceColor('metal'), 'لون الرمل مختلف عن المعدن');
ok(F.surfaceColor('unknown-kind') === F.surfaceColor('concrete'), 'السطح المجهول = خرسانة');

F.clear();
ok(F.count() === 0, 'clear بيفضّي كل حاجة');

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL IMPACTFX TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
