// اختبارات الأدوات التكتيكية — من غير متصفح. node tests/grenades.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
import * as THREE from 'three';

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '',
  classList: { add() {}, remove() {}, toggle() {} }, appendChild() {}, addEventListener() {},
  removeEventListener() {}, insertBefore() {}, querySelector: () => mkEl(), setAttribute() {},
  getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {}, fillStyle: '' }),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
});
globalThis.document = { createElement: mkEl, body: { appendChild() {} }, head: { appendChild() {} },
  getElementById: () => null, querySelector: () => null, addEventListener() {} };
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
globalThis.location = { search: '' };
const LS = new Map();
globalThis.localStorage = { getItem: k => (LS.has(k) ? LS.get(k) : null), setItem: (k, v) => LS.set(k, String(v)), removeItem: k => LS.delete(k) };

const { registry, emit, EV } = await import('../src/shared.js');
const G = await import('../src/modules/grenades.js');
const { TYPES } = G;

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 600);
camera.position.set(0, 1.7, 0); camera.rotation.set(0, 0, 0);
const P = { x: 0, z: 0, y: 1.7, dead: 0 };
const hurt = [];
const mkBot = (x, z) => { const m = new THREE.Object3D(); m.position.set(x, 1, z); m.visible = true; return { m, hp: 100, team: 1 }; };
const bots = [mkBot(4, 0)];
const ctx = { scene, camera, boxes: [], bots, P, hurt: n => hurt.push(n) };
const mod = registry.get('grenades');
ok(!!mod, 'وحدة القنابل مسجلة');
mod.init(ctx);

/* ---------- السعة (٦٣٩) ---------- */
ok(TYPES.frag.n === 18 && TYPES.smoke.n === 14 && TYPES.flash.n === 12 && TYPES.molotov.n === 16, 'السعة: ١٨/١٤/١٢/١٦');
ok(window.__GREN.count('frag') === 18, 'الشنطة بتبدأ بـ١٨ قنبلة');

/* ---------- الرمي ---------- */
window.__GREN.type('smoke');
ok(window.__GREN.throw() === true, 'رمي الدخان');
ok(window.__GREN.count('smoke') === 13, 'العدّاد نقص لـ١٣');
const st0 = window.__GREN.state();
ok(st0.live === 1, 'الدخان في الهوا');

/* ---------- الدخان بيحجب (٦٣٤ / ٨٩٢) ---------- */
window.__GREN.smokeAt(0, 0);
ok(window.__GREN.blocked(-6, 0, 6, 0) === true, 'الشعاع اللي بيعدي من الدخان محجوب');
ok(window.__GREN.blocked(-6, 40, 6, 40) === false, 'الشعاع البعيد مش محجوب');

/* ---------- الفلاش بيعمّي البوتات (٦٣٥/٨٠٩/٨٩٣) ---------- */
const before = bots[0].nextShot || 0;
window.__GREN.flashAt(4, 0);
ok((bots[0].nextShot || 0) > before, 'البوت القريب اتعمّى (nextShot اتأجل)');
ok((bots[0].restUntil || 0) > 0, 'البوت القريب وقف ضرب (restUntil)');

/* ---------- المولوتوف (٦٣٣) ---------- */
bots[0].hp = 100;
window.__GREN.fireAt(4, 0);
for (let i = 0; i < 40; i++) mod.update(0.1, performance.now());
ok(bots[0].hp < 100, 'النار بتضر اللي واقف فيها: ' + bots[0].hp);

/* ---------- الطبخ (٦٣٢) ---------- */
await new Promise(r => setTimeout(r, 1700));   // كولداون الرمي
window.__GREN.type('frag');
const c0 = window.__GREN.count('frag');
window.__GREN.cook();
ok(window.__GREN.release() === true, 'القنبلة اترمت بعد طبخ قصير');
ok(window.__GREN.count('frag') === c0 - 1, 'العدّاد نقص بعد الطبخ');

/* ---------- الارتداد عن الأرض (٦٤٠) ---------- */
const g = window.__GREN.state();
ok(g.thrown >= 2, 'عدد الرميات اتسجل: ' + g.thrown);

/* ---------- ٥١٤: البوت بيرمي على اللي متحصن ---------- */
const before2 = window.__GREN.state().thrown;
bots[0].m.position.set(15, 1, 0);   // بوت بعيد ١٥م ومش شايف اللاعب
P.x = 0; P.z = 0;
for (let i = 0; i < 80; i++) { P.x = 0; P.z = 0; mod.update(0.1, performance.now() + i * 100); }
ok(window.__GREN.state().thrown > before2, 'البوت رمى قنبلة على اللاعب الواقف: ' + (window.__GREN.state().thrown - before2));

/* ---------- السعة بتوقف الرمي ---------- */
window.__GREN.type('flash');
let n = 0;
for (let i = 0; i < 30; i++) { if (window.__GREN.throw()) n++; mod.update(0.1, performance.now()); await new Promise(r => setTimeout(r, 200)); }
ok(window.__GREN.count('flash') >= 0 && window.__GREN.count('flash') <= 12, 'عدّاد الفلاش في حدود السعة: ' + window.__GREN.count('flash'));


/* ---------- ٥١٤: throwAt للبوتات ---------- */
bots.length = 0;
const bt = mkBot(12, 0); bt.team = 1; bots.push(bt);
const th0 = window.__GREN.state().thrown;
ok(window.__GREN.throwAt(0, 0, 1) === true, 'throwAt بترمي على إحداثيات من غير كاميرا');
ok(window.__GREN.state().thrown === th0 + 1, 'throwAt زوّدت عدّاد الرمي');
ok(window.__GREN.throwAt(0, 0, 1) === false, 'كولداون: مش بترمي تاني فورًا');
ok(window.__GREN.throwAt(NaN, 0, 1) === false, 'إحداثيات غلط بترجّع false');
ok(window.__GREN.throwAt(0, 0, 7) === false, 'فريق مش موجود = false');
bots.length = 0;
ok(window.__GREN.throwAt(0, 0, 1) === false, 'مفيش بوت حي = false');

// القنبلة توصل وتضرّ اللي واقف على النقطة
bots.push(mkBot(12, 0)); bots[0].team = 1;
P.x = 0; P.z = 0; bots[0].m.position.set(12, 1, 0);
await new Promise(r => setTimeout(r, 1300));
const hurtBefore = hurt.length;
window.__GREN.throwAt(0, 0, 1);
const t0 = performance.now();
for (let i = 0; i < 60; i++) mod.update(0.05, t0 + i * 50);
ok(hurt.length > hurtBefore, 'قنبلة البوت وصلت وضرّت اللاعب الواقف: ' + hurt.length);

/* ---------- ٥١٤-ج: تنضيف الجزيئات مايلمسش الـgeometry المشترك بتاع الـSprite ---------- */
const sharedGeo = new THREE.Sprite().geometry;
let geoDisposed = 0;
sharedGeo.addEventListener('dispose', () => geoDisposed++);
const spriteBase = scene.children.filter(o => o.isSprite).length;
window.__GREN.smokeAt(0, 0);
const tSmoke = performance.now();
for (let i = 0; i < 120; i++) mod.update(0.2, tSmoke + i * 200);
ok(geoDisposed === 0, 'جزيئات الدخان ماعملتش dispose للـgeometry المشترك');
ok(scene.children.filter(o => o.isSprite).length <= spriteBase, 'جزيئات الدخان اتشالت من المشهد بعد ما خلصت');

/* ---------- ماتش جديد: الشنطة ترجع مليانة واللي فاضل من الماتش القديم بيتشال ---------- */
window.__GREN.smokeAt(0, 0);
ok(window.__GREN.blocked(-6, 0, 6, 0) === true, 'قبل الماتش الجديد: الدخان شغال');
emit(EV.MATCH_START, { respawn: false });
ok(window.__GREN.count('frag') === TYPES.frag.n, 'ماتش جديد بيرجّع سعة القنابل: ' + window.__GREN.count('frag'));
ok(window.__GREN.blocked(-6, 0, 6, 0) === false, 'دخان الماتش اللي فات اتشال');
ok(window.__GREN.state().live === 0, 'مفيش قنابل في الهوا من الماتش اللي فات');
window.__GREN.type('frag');
ok(window.__GREN.throw() === true, 'رمية بعد الماتش الجديد');
const afterThrow = window.__GREN.count('frag');
emit(EV.MATCH_START, { respawn: true });
ok(window.__GREN.count('frag') === afterThrow, 'الـrespawn مش بيرجّع القنابل (' + afterThrow + ')');

/* ---------- C4: ضرر بالمسافة، حد أقصى، وضع وتفجير (٦٣٦ · ٦٣٧ · ٧٣٠) ---------- */
{
  const M = await import('../src/modules/grenades.js');
  ok(M.c4BlastDamage(0, 15, [420, 60]) === 420, 'C4 في مركز الانفجار = 420');
  ok(M.c4BlastDamage(15, 15, [420, 60]) === 60, 'C4 على حرف المدى = 60');
  ok(M.c4BlastDamage(16, 15, [420, 60]) === 0, 'C4 بره المدى = 0');
  ok(M.c4BlastDamage(7.5, 15, [420, 60]) > 60 && M.c4BlastDamage(7.5, 15, [420, 60]) < 420, 'C4 بين النص والحرف = بين الرقمين');
  ok(M.c4CanPlace(3) === true && M.c4CanPlace(4) === false, 'حد أقصى ٤ شحنات');
  ok(typeof M.placeC4 === 'function', 'API placeC4(x,z,team) موجودة لفريق القتال');
  const before = M.c4List().length;
  const id = M.placeC4(12, -7, 'player');
  ok(id != null, 'الشحنة اتحطت ورجّعت id: ' + id);
  ok(M.c4List().length === before + 1, 'الشحنة ظاهرة في القايمة');
  ok(M.detonateC4(id) === true, 'الشحنة اتفجّرت بأمر');
  ok(M.c4List().length === before, 'بعد التفجير اتمسحت من القايمة');
  ok(M.detonateC4(999999) === false, 'تفجير شحنة مش موجودة بيرجع false');
}

/* ---------- عدّاد C4: صفر = مفيش تحطيط مجاني ---------- */
{
  const M = await import('../src/modules/grenades.js');
  const TS = M.__test.S;
  const had = TS.count.c4;
  TS.count.c4 = 0;
  const r0 = M.c4TryPlace(20, 20, 'player');
  ok(r0.ok === false && r0.why === 'no_charge', 'عدّاد صفر → تحطيط مرفوض (no_charge)');
  ok(M.placeC4(21, 21, 'player') === null, 'placeC4 نفسها بترفض لما العدّاد صفر');
  const rb = M.c4TryPlace(22, 22, 'bot2');
  ok(rb.ok === true, 'فريق تاني مش بيتأثر بعدّاد اللاعب');
  if (rb.ok) M.detonateC4(rb.id);
  TS.count.c4 = 1;
  const r1 = M.c4TryPlace(23, 23, 'player');
  ok(r1.ok === true && typeof r1.id === 'number', 'عدّاد ١ → تحطيط ناجح بيرجّع id');
  if (r1.ok) M.detonateC4(r1.id);
  ok(M.c4Charges() === 1, 'العدّاد زي ما هو من غير خصم (الخصم مسؤولية الشريط/الاقتصاد)');
  TS.count.c4 = had;
}

/* ---------- ٦٣٨: C4 نوع في الشريط بيتحط مش بيترمى ---------- */
{
  const M = await import('../src/modules/grenades.js');
  ok(M.ORDER.indexOf('c4') >= 0, 'C4 في الشريط: ' + M.ORDER.join(','));
  ok(M.TYPES.c4 && M.TYPES.c4.place === true, 'C4 معلّم إنه بيتحط مش بيترمى');
  ok(M.TYPES.c4.n === 2, 'اللاعب بيمسك شحنتين');
  ok(M.TYPES.c4.r > M.TYPES.frag.r, 'مدى C4 أكبر من القنبلة: ' + M.TYPES.c4.r + ' > ' + M.TYPES.frag.r);
}

ok(typeof registry.get('grenades').throwAt === 'function', 'throwAt على الـMOD (main.js:1100 بيناديها بـget)');


/* ---------- مفيش إصابة زميل (قرار علي ٤:٤٢): الانفجار مش بيأذي فريق الرامي ---------- */
{
  const bMate = mkBot(2, 2); bMate.team = 1; bMate.hp = 100;
  const bFoe = mkBot(-2, 2); bFoe.team = 0; bFoe.hp = 100;
  bots.push(bMate, bFoe);
  hurt.length = 0;
  const placed = G.placeC4(0, 0, 1);
  ok(!!placed, 'شحنة C4 اتحطت لفريق ١');
  const n = G.detonateTeam(1);
  ok(n === 1, 'الشحنة انفجرت');
  ok(bMate.hp === 100, 'الزميل (نفس فريق الرامي) مأخدش ولا ضرر: ' + bMate.hp);
  ok(bFoe.hp < 100, 'الفريق التاني أخد ضرر: ' + bFoe.hp);
  ok(hurt.length === 1, 'اللاعب أخد ضرر من قنبلة عدو: ' + hurt.join(','));
  bots.length -= 2;
}

/* ---------- قنبلة اللاعب مش بتأذي الزميل وبتأذي اللاعب نفسه ---------- */
{
  const bMate0 = mkBot(2, 3); bMate0.team = 0; bMate0.hp = 100;
  const bEnemy1 = mkBot(-2, 3); bEnemy1.team = 1; bEnemy1.hp = 100;
  bots.push(bMate0, bEnemy1);
  hurt.length = 0;
  G.placeC4(0, 0, 'player');
  G.detonateTeam('player');
  ok(bMate0.hp === 100, 'زميل اللاعب مأخدش ضرر من شحنته: ' + bMate0.hp);
  ok(bEnemy1.hp < 100, 'العدو أخد ضرر من شحنة اللاعب: ' + bEnemy1.hp);
  ok(hurt.length === 1, 'اللاعب بيأذي نفسه بشحنته: ' + hurt.join(','));
  bots.length -= 2;
}

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL GRENADE TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
