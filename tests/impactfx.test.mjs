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

/* ---------- طلقة واحدة على الخرسانة = ٣ غبار + ٤ شرر ---------- */
const made = F.burst({ x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }, 'concrete');
ok(made === 6, 'الطلقة على الخرسانة = ٣ شرر (قلب + هالة) ومفيش غبار = ٦: ' + made);
ok(F.count() === 6, 'عدد الجزيئات الحية ٦: ' + F.count());
ok(scene.children.filter(o => o.isSprite).length >= 6, 'الـsprites اتضافت للمشهد');

/* ---------- بروفايل كل سطح (طلب علي ١٠:٢٣) ---------- */
const P = F.profileOf;
ok(P('concrete').dust === 0, 'خرسانة: مفيش غبار خالص (زي الفيديو)');
ok(P('concrete').spark >= 3, 'خرسانة: ٣ شرر على الأقل');
ok(P('concrete').sparkCol === 0xffffff, 'خرسانة: قلب الشرارة أبيض #FFFFFF');
ok(!!P('concrete').haloCol, 'خرسانة: للشرارة هالة مزرقة');
ok(P('metal').dust === 0, 'معدن: مفيش غبار خالص');
ok(P('metal').spark >= 3 && P('metal').spark <= 5, 'معدن: ٣–٥ شرر (' + P('metal').spark + ')');
ok(P('metal').sparkCol === 0xfff6c8, 'معدن: شرر أبيض-أصفر');
ok(P('wood').splinter >= 3, 'خشب: شظايا خشب (' + P('wood').splinter + ')');
ok(P('wood').dust === 0, 'خشب: مفيش سحابة غبار (زي الفيديو)');

ok(P('sand').dust === 0, 'رمل: مفيش غبار خالص (زي الفيديو)');
ok(P('sand').spark >= 3, 'رمل: شرارة بيضا');
ok(P('sand').sparkCol === 0xffffff, 'رمل: الشرارة بيضا');
ok(P('unknown').spark === 3 && P('unknown').dust === 0, 'سطح مجهول = بروفايل الخرسانة');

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
ok(F.count() === before + F.particleCount('wood'), 'EV.SHOT بيعمل الجزيئات على حيطة خشب: ' + F.count() + ' (+' + F.particleCount('wood') + ')');
ok(F.particleCount('wood') === 3 + 3 * 2, 'خشب = ٣ شظايا + ٣ شرر (قلب+هالة): ' + F.particleCount('wood'));

/* ---------- طلقة في الهوا مابتكسرش حاجة ---------- */
emit(EV.SHOT, { origin: new THREE.Vector3(0, 1, 0), dir, weapon: 'm416', hit: null });
ok(F.stats.skipped > 0, 'الطلقة اللي ماضربتش حاجة بتتسجل skip');

/* ---------- لون الغبار حسب السطح ---------- */
ok(F.surfaceColor('sand') !== F.surfaceColor('metal'), 'لون الرمل مختلف عن المعدن');
ok(F.surfaceColor('unknown-kind') === F.surfaceColor('concrete'), 'السطح المجهول = خرسانة');

/* ---------- مقاس الشرارة حسب البُعد (٢٢–٤٠px) ---------- */
F.clear();
F.burst({ x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }, 'concrete', 2);
const near = scene.children.filter(o => o.isSprite && o.visible).map(o => +o.scale.x.toFixed(3)).sort((a, b) => b - a)[0];
F.clear();
F.burst({ x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }, 'concrete', 12);
const far = scene.children.filter(o => o.isSprite && o.visible).map(o => +o.scale.x.toFixed(3)).sort((a, b) => b - a)[0];
ok(far > near * 3, 'الشرارة بتكبر مع البُعد (٢م: ' + near + ' → ١٢م: ' + far + ')');

/* ---------- سحابة الدم على الجسم ---------- */
F.clear();
const cloud = F.bloodCloud({ x: 0, y: 1.2, z: 0 }, { dist: 5 });
ok(cloud === 3, 'سحابة الدم = ٣ جزيئات كبيرة: ' + cloud);
const big = scene.children.filter(o => o.isSprite && o.visible).map(o => +o.scale.x.toFixed(3)).sort((a, b) => b - a)[0];
ok(big >= 0.2, 'حجم سحابة الدم كبير (' + big + ' م)');
F.clear();
ok(F.count() === 0, 'clear بيفضّي كل حاجة');

/* ---- طلب علي ١٥:٤١: صوت الاصطدام بالسطح مختلف عن صوت الجسم ---- */
{
  ok(F.impactSoundFile('metal') === 'impacts/bullet_metal.ogg', 'معدن → bullet_metal');
  ok(F.impactSoundFile('sand') === 'impacts/bullet_sand.ogg', 'رمل → bullet_sand');
  ok(F.impactSoundFile('wood') === 'impacts/bullet_wood.ogg', 'خشب → bullet_wood');
  ok(F.impactSoundFile('concrete') === 'impacts/bullet_concrete.ogg', 'خرسانة → bullet_concrete');
  ok(F.impactSoundFile('glass') === 'impacts/impact_glass.ogg', 'زجاج → impact_glass');
  ok(F.impactSoundFile('حاجة-غريبة') === 'impacts/bullet_concrete.ogg', 'سطح مش معروف → خرسانة (مش صامت)');
  const all = ['metal', 'sand', 'wood', 'concrete', 'glass'].map(k => F.impactSoundFile(k));
  ok(new Set(all).size === all.length, 'كل سطح ليه ملفه الخاص');
}

/* ---- ٩:٣٥: وصلة audio.playImpact(material, {at}) ---- */
{
  const M = F.materialOf;
  ok(M('metal') === 'metal' && M('wood') === 'wood' && M('glass') === 'glass' && M('sand') === 'sand' && M('water') === 'water', 'خامات مباشرة');
  ok(M('dirt_road') === 'dirt' && M('stone') === 'stone' && M('rock') === 'stone', 'dirt_road → dirt، rock → stone');
  ok(M('concrete') === 'concrete' && M('paving') === 'concrete' && M('mud_brick') === 'concrete', 'خرسانة وأخواتها');
  ok(M('مش-معروف') === 'concrete' && M(undefined) === 'concrete', 'غير معروف → concrete (مش صامت)');
  const okSet = new Set(['metal', 'wood', 'concrete', 'stone', 'sand', 'dirt', 'glass', 'water']);
  ok(['metal', 'glass', 'wood', 'sand', 'dirt_road', 'concrete', 'stone', 'rock', 'paving', 'mud_brick'].every(k => okSet.has(M(k))), 'كل خامة بتطلع من الـ٨ المسموحة');
  ok(typeof F.hasPlayImpact === 'function', 'hasPlayImpact موجودة (الوصلة بتتفعّل لو audio.js فيه playImpact)');
  const src = (await import('node:fs')).readFileSync(new URL('../src/modules/impactfx.js', import.meta.url), 'utf8');
  ok(/AUDIO\.playImpact\(materialOf\(kind\), \{ at,/.test(src) && /playImpactSound\(kind, dist, h\.point\)/.test(src), 'نقطة الاصطدام بتتبعت في at');
}

/* ---- ٩:٣٦: صوت اصطدام الانفجار (playImpactAt / surfaceKindAt) ---- */
{
  const fs = await import('node:fs');
  const g = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial());
  g.rotation.x = -Math.PI / 2; g.position.set(0, 0, 0); g.userData.kind = 'sand';
  scene.add(g); g.updateMatrixWorld(true);
  ok(F.surfaceKindAt({ x: 0, y: 1.4, z: 0 }) === 'sand', 'الراي كاست لتحت لقى الأرض رمل');
  ok(F.materialAt({ x: 0, y: 1.4, z: 0 }) === 'sand', 'materialAt → sand');
  ok(F.surfaceKindAt({ x: 500, y: 1.4, z: 500 }) === 'concrete', 'بره الأرض → concrete (مش بيكراش)');
  ok(F.surfaceKindAt(null) === 'concrete' && F.materialAt(undefined) === 'concrete', 'من غير نقطة → concrete');
  const r1 = F.playImpactAt({ x: 0, y: 1.4, z: 0 }, 1);
  ok(r1 === 'legacy' || r1 === 'playImpact', 'playImpactAt بتحاول تشغّل الصوت: ' + r1);
  ok(F.playImpactAt(null, 1) !== 'none', 'من غير نقطة برضه بتحاول (concrete)');
  const src = fs.readFileSync(new URL('../src/modules/impactfx.js', import.meta.url), 'utf8');
  ok(/export function playImpactAt/.test(src) && /export function materialAt/.test(src) && /export function surfaceKindAt/.test(src), 'الدوال التلاتة متصدّرة');
  ok(/AUDIO\.playImpact\(materialOf\(kind\), \{ at, vol: v \}\)/.test(src), 'vol بينفع يوصل ١ للانفجار (مش مقيّد بـ٠٫٦)');
  scene.remove(g);
}

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL IMPACTFX TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
