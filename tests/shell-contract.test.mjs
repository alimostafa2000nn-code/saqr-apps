// ٩١٣: العقد بين باني الهيكل (interiors) وباس الواجهة (worldart).
// الهيكل بيبني الشبابيك والباب وأعمدة الأركان والسقف (بلاطة مسطّحة + درابزين) بنفسه،
// فباس الواجهة مايعيدش ولا واحد منهم. مفيش حاجة متبقية لـworldart على بيت ليه هيكل.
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
const wSrc = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
// ownsOverride: بنمرّر قاعدة ملكية مفتوحة عشان نثبت إن الكود حيّ وإن اللي بيشيله هو العقد نفسه
const planOf = (b, owns) => (typeof A.facadePlanFor === 'function' ? A.facadePlanFor(b, owns) : []);
const OWN_NONE = () => false;

// ---- ١) العقد نفسه: مصدر واحد ----
ok(Array.isArray(W.SHELL_OWNS), 'SHELL_OWNS مصدّر من world.js (المكان اللي كل الباسّات بتقرا منه)');
ok(JSON.stringify(W.SHELL_OWNS) === JSON.stringify(['winFrame', 'doorWood', 'post', 'roofGable']),
  'العقد = شبابيك + باب + أعمدة أركان + السقف: ' + JSON.stringify(W.SHELL_OWNS));
ok((W.SHELL_OWNS || []).indexOf('roofGable') >= 0,
  'السقف ملك الهيكل: هو اللي بيبني البلاطة والدرابزين، فالجمالون سقف تاني لنفس البيت');

// ---- ٢) البيت اللي ليه هيكل: worldart مابتحطش ولا حاجة ----
// ٩١٥: العقد بقى مشروط بوجود الهيكل فعلاً — b.dressed. بيت مالوش هيكل بيرجع له كل حاجة،
// لأن حيطة من غير شباك وباب أسوأ من باب في المكان الغلط.
const house = { x: 0, z: 0, w: 9, d: 7, h: 4.2, r: 0, dressed: true };
const bare = { x: 0, z: 0, w: 9, d: 7, h: 4.2, r: 0 };
const plan = planOf(house);
const sets = plan.map(p => p.set);
ok(sets.indexOf('winFrame') < 0, 'مفيش winFrame على بيت ليه هيكل');
ok(sets.indexOf('doorWood') < 0, 'مفيش doorWood على بيت ليه هيكل');
ok(sets.indexOf('post') < 0, 'مفيش post على بيت ليه هيكل');
ok(sets.indexOf('roofGable') < 0, 'مفيش roofGable على بيت ليه هيكل');
ok(plan.length === 0, 'الخطة فاضية تماماً — مفيش حاجة لـworldart على بيت ليه هيكل: ' + plan.length);

// ---- ٢ب) بيت مالوش هيكل: كل حاجة بترجع — مفيش إزالة قبل ما البديل يبقى موجود ----
{
  const bp = planOf(bare);
  const bs = bp.map(p => p.set);
  ok(bs.filter(x => x === 'roofGable').length === 1, 'بيت بلا هيكل: الجمالون رجع (' + bs.filter(x => x === 'roofGable').length + ')');
  ok(bs.filter(x => x === 'post').length === 4, 'بيت بلا هيكل: ٤ أعمدة أركان');
  ok(bs.indexOf('winFrame') >= 0 && bs.indexOf('doorWood') >= 0, 'بيت بلا هيكل: شبابيك وباب رجعوا — باب في المكان الغلط أحسن من حيطة مقفولة');
  ok(bp.length > 6, 'بيت بلا هيكل: خطة كاملة مش فاضية: ' + bp.length);
}

// ---- ٣) القاعدة هي العقد مش حذف الكود: لو الملكية اتفتحت، الجمالون بيرجع بمقاساته ----
const raw = planOf(house, OWN_NONE);
const g = raw.filter(p => p.set === 'roofGable');
ok(g.length === 1, 'مع عقد مفتوح: جمالون واحد بيرجع (الكود حيّ، العقد هو اللي بيشيله): ' + g.length);
ok(g[0] && Math.abs(g[0].y - 4.2) < 1e-9, 'الجمالون على ارتفاع السقف b.h: ' + (g[0] && g[0].y));
ok(g[0] && g[0].sx > 9 && g[0].sz > 7, 'الجمالون أوسع من البيت بالبروز: ' + (g[0] && g[0].sx.toFixed(2)) + '×' + (g[0] && g[0].sz.toFixed(2)));
ok(raw.filter(p => p.set === 'post').length === 4, 'ومع العقد المفتوح: ٤ أعمدة أركان (زي ما كانوا)');
ok(raw.some(p => p.set === 'winFrame') && raw.some(p => p.set === 'doorWood'), 'ومع العقد المفتوح: شبابيك وباب برضه');

// ---- ٤) البيوت المسطحة زي ما كانت: مفيش ولا حاجة ----
ok(planOf({ x: 0, z: 0, w: 9, d: 7, h: 4.2, r: 0, flatRoof: true }).length === 0,
  'بيت مسطّح: خطة فاضية (السلوك القديم محفوظ)');

// ---- ٥) ٤٠ بيت بـ٤٠ مقاسة: صفر عنصر من worldart، وصفر جمالون ----
let bad = 0, gables = 0, bareGables = 0, bareEmpty = 0;
for (let i = 0; i < 40; i++) {
  const b = { x: i * 7.3 - 140, z: i * 3.1 - 60, w: 6 + (i % 7), d: 6 + ((i * 3) % 7), h: 3.4 + (i % 5) * 0.8, r: (i % 4) * 0.7 };
  const p = planOf({ ...b, dressed: true });
  if (p.length) bad++;
  gables += p.filter(q => q.set === 'roofGable').length;
  const bp = planOf(b);
  bareGables += bp.filter(q => q.set === 'roofGable').length;
  if (!bp.length) bareEmpty++;
}
ok(bad === 0, '٤٠ بيت ليهم هياكل: ولا واحد واخد أي عنصر من worldart');
ok(gables === 0, 'ولا واحد فيهم واخد جمالون: ' + gables + '/40');
ok(bareGables === 40, 'والـ٤٠ اللي بلا هيكل: كلهم واخدين جمالونهم: ' + bareGables + '/40');
ok(bareEmpty === 0, 'ولا واحد منهم رجع فاضي: ' + bareEmpty + '/40');

// ---- ٦) العقد مطابق للي الهيكل بيبنيه فعلاً (التأكيد جوّه جسم townShell) ----
const t0 = inSrc.indexOf('function townShell');
const t1 = inSrc.indexOf('\nfunction ', t0 + 10);
const shell = inSrc.slice(t0, t1 > 0 ? t1 : inSrc.length);
ok(/push\(a0 - fw \/ 2, cy, zo, fw, chh, fz, trim, 'metal'/.test(shell), 'الهيكل بيبني حلق الشباك (٤ قطع) — فـwinFrame مكرر');
ok(/S\.townDoorSpecs\.push\(\{ x: f\[0\], z: f\[1\]/.test(shell), 'الهيكل بيبني الباب — فـdoorWood مكرر');
ok(/push\(sx \* \(w \/ 2 - 0\.06\), h \/ 2, sz \* \(d \/ 2 - 0\.06\), 0\.34, h, 0\.34/.test(shell), 'الهيكل بيبني أعمدة الأركان ٠٫٣٤ — فـpost مكرر');
ok(/push\(\(x0 \+ x1\) \/ 2, h - 0\.15, \(z0 \+ z1\) \/ 2, x1 - x0, 0\.3, z1 - z0/.test(shell), 'الهيكل بيبني بلاطة السقف عند h-0.15');
ok(/h \+ 0\.86/.test(shell), 'والدرابزين على h+0.86 — فسقف البيت ليه مالك واحد');
ok(!/gable|roofGable/.test(shell), 'الهيكل مابيبنيش جمالون — لو الجمالون رجع، يرجع جوّه سقف الهيكل مش فوقه');

// ---- ٧) المظلات: مش من worldart، فالتخطي مايخسّرهاش ----
ok(!/awning/.test(artSrc), 'worldart مابيحطش مظلات أصلاً');
ok(/'awning_wood'/.test(wSrc), 'المظلة بتيجي من تفاصيل world.js نفسها (سطر ٢٠٥٥)');
ok(/w\.det && shellIds\.has\(w\.bid\)/.test(wSrc), 'world.js بيشيل تفاصيله هو من البيوت اللي ليها هيكل — فالمظلة اتشالت قبل كده');

// ---- ٨) الربط: الباس بيقرا العقد ومابيكتبش قاعدة تانية ----
ok(/SHELL_OWNS/.test(artSrc), 'worldart بيستورد SHELL_OWNS من world.js');
ok(/facadePlanFor/.test(artSrc), 'الباس بيستدعي facadePlanFor');
ok(/const owns = ownsFn \|\| \(\(set\) => !!\(b\.dressed && shellOwns\(set\)\)\)/.test(artSrc), 'قاعدة الملكية واحدة (shellOwns) مشروطة بالهيكل، والـoverride للتختبر بس');

console.log('');
console.log(fail === 0 ? 'SHELL CONTRACT OK (' + pass + ' passed)' : 'SHELL CONTRACT FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
