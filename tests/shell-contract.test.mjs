// ٩١٢: العقد بين باني الهيكل (interiors) وباس الواجهة (worldart).
// الهيكل بيبني الشبابيك والباب وأعمدة الأركان بنفسه، فباس الواجهة مايعيدهمش.
// الجمالون مش من ضمنهم: سقف الهيكل مسطّح، فالجمالون حاجة worldart لوحدها.
import { readFileSync } from 'node:fs';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم DOM: worldart بيحمّل تكستشرات وقت الاستيراد ---------- */
const ctx2d = () => ({
  fillStyle: '', strokeStyle: '', lineWidth: 1, canvas: { width: 128, height: 128 },
  fillRect() { }, strokeRect() { }, clearRect() { }, beginPath() { }, moveTo() { }, lineTo() { },
  arc() { }, ellipse() { }, stroke() { }, fill() { }, setLineDash() { }, save() { }, restore() { }, translate() { }, rotate() { },
});
const mkEl = () => ({
  style: {}, width: 128, height: 128, children: [], textContent: '', innerHTML: '',
  appendChild() { }, addEventListener() { }, getContext: () => ctx2d(),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 128, height: 128 }), querySelector: () => mkEl(),
});
globalThis.document = {
  createElement: () => mkEl(), createElementNS: () => mkEl(),
  body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;

const W = await import('../src/modules/world.js');
const A = await import('../src/modules/worldart.js');
const inSrc = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
const artSrc = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// ---- ١) العقد نفسه: مصدر واحد ----
ok(Array.isArray(W.SHELL_OWNS), 'SHELL_OWNS مصدّر من world.js (المكان اللي كل الباسّات بتقرا منه)');
ok(JSON.stringify(W.SHELL_OWNS) === JSON.stringify(['winFrame', 'doorWood', 'post']),
  'العقد = شبابيك + باب + أعمدة أركان: ' + JSON.stringify(W.SHELL_OWNS));
ok((W.SHELL_OWNS||[]).indexOf('roofGable') < 0, 'الجمالون مش في العقد — الهيكل سقفه مسطّح');

// ---- ٢) البيت اللي ليه هيكل: التلاتة مايتحطوش، والجمالون يتحط ----
const house = { x: 0, z: 0, w: 9, d: 7, h: 4.2, r: 0 };
const planOf = b => (typeof A.facadePlanFor === 'function' ? A.facadePlanFor(b) : []);
const plan = planOf(house);
const sets = plan.map(p => p.set);
ok(sets.indexOf('winFrame') < 0, 'مفيش winFrame على بيت ليه هيكل');
ok(sets.indexOf('doorWood') < 0, 'مفيش doorWood على بيت ليه هيكل');
ok(sets.indexOf('post') < 0, 'مفيش post على بيت ليه هيكل');
ok(sets.filter(s => s === 'roofGable').length === 1, 'الجمالون لسه بيتحط — مرة واحدة: ' + sets.filter(s => s === 'roofGable').length);
// التأكيد اللي بيمنع «امسح الباس كله» من إنه يعدّي
ok(plan.length === 1, 'الخطة فيها عنصر واحد بالظبط (الجمالون) — مش فاضية: ' + plan.length);
const g = plan[0];
ok(g && Math.abs(g.y - 4.2) < 1e-9, 'الجمالون على ارتفاع السقف b.h: ' + (g && g.y));
ok(g && g.sx > 9 && g.sz > 7, 'الجمالون أوسع من البيت بالبروز: ' + (g && g.sx.toFixed(2)) + '×' + (g && g.sz.toFixed(2)));

// ---- ٣) البيوت المسطحة زي ما كانت: مفيش ولا حاجة ----
ok(planOf({ x: 0, z: 0, w: 9, d: 7, h: 4.2, r: 0, flatRoof: true }).length === 0,
  'بيت مسطّح: خطة فاضية (السلوك القديم محفوظ)');

// ---- ٤) البيوت مختلفة المقاسات كلها بتحترم العقد ----
let bad = 0, gables = 0;
for (let i = 0; i < 40; i++) {
  const b = { x: i * 7.3 - 140, z: i * 3.1 - 60, w: 6 + (i % 7), d: 6 + ((i * 3) % 7), h: 3.4 + (i % 5) * 0.8, r: (i % 4) * 0.7 };
  const p = planOf(b);
  if (p.some(q => (W.SHELL_OWNS||[]).indexOf(q.set) >= 0)) bad++;
  if (p.filter(q => q.set === 'roofGable').length === 1) gables++;
}
ok(bad === 0, '٤٠ بيت بـ٤٠ مقاسة مختلفة: صفر عنصر مملوك للهيكل');
ok(gables === 40, 'وكلهم واخدين جمالونهم: ' + gables + '/40');

// ---- ٥) العقد مطابق للي الهيكل بيبنيه فعلاً (التأكيد جوّه جسم townShell) ----
const t0 = inSrc.indexOf('function townShell');
const t1 = inSrc.indexOf('\nfunction ', t0 + 10);
const shell = inSrc.slice(t0, t1 > 0 ? t1 : inSrc.length);
ok(/push\(a0 - fw \/ 2, cy, zo, fw, chh, fz, trim, 'metal'/.test(shell), 'الهيكل بيبني حلق الشباك (٤ قطع) — فـwinFrame مكرر');
ok(/S\.townDoorSpecs\.push\(\{ x: f\[0\], z: f\[1\]/.test(shell), 'الهيكل بيبني الباب — فـdoorWood مكرر');
ok(/push\(sx \* \(w \/ 2 - 0\.06\), h \/ 2, sz \* \(d \/ 2 - 0\.06\), 0\.34, h, 0\.34/.test(shell), 'الهيكل بيبني أعمدة الأركان ٠٫٣٤ — فـpost مكرر');
ok(!/roofGable|gable/.test(shell), 'الهيكل مابيبنيش جمالون خالص — عشان كده بره العقد');

// ---- ٦) المظلات: مش من worldart، فالتخطي مايخسّرهاش ----
ok(!/awning/.test(artSrc), 'worldart مابيحطش مظلات أصلاً');
const wSrc = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
ok(/'awning_wood'/.test(wSrc), 'المظلة بتيجي من تفاصيل world.js نفسها');
ok(/w\.det && shellIds\.has\(w\.bid\)/.test(wSrc), 'world.js بيشيل تفاصيله هو من البيوت اللي ليها هيكل — فالمظلة اتشالت قبل كده');

// ---- ٧) الربط: الباس بيقرا العقد ومابيكتبش قاعدة تانية ----
ok(/SHELL_OWNS/.test(artSrc), 'worldart بيستورد SHELL_OWNS من world.js');
ok(/facadePlanFor/.test(artSrc), 'الباس بيستدعي facadePlanFor');

console.log('');
console.log(fail === 0 ? 'SHELL CONTRACT OK (' + pass + ' passed)' : 'SHELL CONTRACT FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
