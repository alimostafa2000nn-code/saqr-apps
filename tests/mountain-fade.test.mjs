// ٨٩٥: حلقة الجبال بتدوب في السما على آخر ١٢٪ من ارتفاعها بدل ما تخلص في خط حاد
import { readFileSync } from 'node:fs';
import { mtnRing, MTN_FADE, MTN_BASE_Y } from '../src/modules/mtnring.js';
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const rngOf = (seed) => { let s = seed || 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

ok(MTN_FADE >= 0.15 && MTN_FADE <= 0.45, 'نسبة الذوبان في المدى المطلوب (١٥–٤٥٪): ' + MTN_FADE);
ok(MTN_BASE_Y === -80, 'قاعدة الحلقة −٨٠م زي الأصل');

// نفس أرقام الطبقات الحقيقية
/* ٩٣٧: الأرقام كانت مكتوبة هنا وبقت قديمة لما الارتفاعات اتظبطت في worldart.js.
   بقيت بتتقري من السورس نفسه عشان الحارس ميبقاش بيحرس رقم قديم. */
const LAYERS = [...W.matchAll(/\{ key: '(\w+)',\s*rMul: ([\d.]+),\s*farMul: ([\d.]+),\s*col: (0x[0-9A-Fa-f]{6}),\s*hMin: (\d+),\s*hMax: (\d+),\s*seg: (\d+),\s*seed: (\d+)\s*\}/g)]
  .map(m => ({ key: m[1], r: Math.round(600 * +m[3]), hMin: +m[5], hMax: +m[6], seg: +m[7], seed: +m[8] }));
ok(LAYERS.length === 3, 'الطبقات الثلاثة اتقرت من worldart.js: ' + LAYERS.map(l => l.key + ' ' + l.hMin + '-' + l.hMax + 'm').join(' / '));
for (const lay of LAYERS) {
  const g = mtnRing(lay, rngOf(lay.seed));
  const P = g.attributes.position, C = g.attributes.color;
  const ROWS = 5;   // ٩٨٤: ٣ ← ٥
  ok(P.count === (lay.seg + 1) * ROWS, lay.key + ': ' + ROWS + ' صفوف × ' + (lay.seg + 1) + ' عمود = ' + P.count + ' رأس');
  ok(C.itemSize === 4, lay.key + ': لون الرأس ٤ مكوّنات (ألفا) — itemSize ' + C.itemSize);
  ok(g.index.count === lay.seg * (ROWS - 1) * 6, lay.key + ': عدد المثلثات ' + (g.index.count / 3));
  let alphaOk = true, monoOk = true, monoAlpha = true;
  for (let i = 0; i <= lay.seg; i++) {
    const ys = [], as = [];
    for (let r = 0; r < ROWS; r++) { ys.push(P.getY(i * ROWS + r)); as.push(C.getW(i * ROWS + r)); }
    if (ys[0] !== MTN_BASE_Y) monoOk = false;
    for (let r = 1; r < ROWS; r++) if (!(ys[r] > ys[r - 1])) monoOk = false;
    if (as[0] !== 1 || as[ROWS - 1] !== 0) alphaOk = false;
    for (let r = 1; r < ROWS; r++) if (as[r] > as[r - 1] + 1e-6) monoAlpha = false;
  }
  ok(alphaOk, lay.key + ': ألفا الصف السفلي ١ وألفا القمة ٠');
  ok(monoOk, lay.key + ': الصفوف مرتّبة رأسيًا والقاعدة على −٨٠م');
  ok(monoAlpha, lay.key + ': الألفا بتنزل بالتدريج من القاعدة للقمة (مفيش رجوع لفوق)');
  // الشريط: أول صف ألفاه أقل من ١ لازم يكون عند ١ − MTN_FADE من الارتفاع
  const y0 = P.getY(0), yTop = P.getY(ROWS - 1);
  let firstFade = 1;
  for (let r = 1; r < ROWS; r++) if (C.getW(r) < 1 - 1e-6) { firstFade = r / (ROWS - 1); break; }
  ok(firstFade >= 1 - MTN_FADE - 0.26 && firstFade <= 1 - MTN_FADE + 0.26,
    lay.key + ': التدويب بيبدأ عند ' + (firstFade * 100).toFixed(0) + '٪ من الارتفاع (المطلوب ~' + ((1 - MTN_FADE) * 100).toFixed(0) + '٪)');
  ok(yTop > y0, lay.key + ': القمة فوق القاعدة بـ' + (yTop - y0).toFixed(0) + 'م');
}

/* ٩٨٣: التدويب بقى لكل خريطة — الساحة ٠٫٢٢ والبلد ٠٫١٥، والبلد ما اتلمسش. */
{
  const lay0 = Object.assign({}, LAYERS[0]);
  const gTown = mtnRing(lay0, rngOf(11));
  const gWide = mtnRing(Object.assign({}, LAYERS[0], { fade: 0.60 }), rngOf(11));
  const C1 = gTown.attributes.color, C2 = gWide.attributes.color;
  ok(Math.abs(C1.getW(3) - 1) < 1e-6, 'البلد: الصف الأول فوق القاعدة ألفاه ١ (تدويب ٠٫١٥ زي الأصل)');
  ok(C2.getW(2) < 0.99, 'lay.fade بيشتغل: تدويب ٠٫٦٠ بينزّل ألفا الصف الأوسط لـ' + C2.getW(2 * 5).toFixed(2) + ' (البلد ١٫٠)');
  ok(Math.abs(C2.getW(4) - 0) < 1e-6, 'والصف الأعلى ألفاه صفر في الحالتين');
}
ok(/const _sahaMtn = isSahaExact\(_mid\);/.test(W), 'التغميق والتدويب محصورين على الساحة (isSahaExact)');
ok(/SAHA_MTN_DARK = 0\.62/.test(W), 'الساحة بتغمّق الجبال ٠٫٦٢ من ألوانها');

// التوصيل: الهندسة بقت من الموديول، والمادة بقت بتقرا الألفا
ok(/import \{ mtnRing \} from '\.\/mtnring\.js';/.test(W), 'worldart.js بيستورد mtnRing');
ok(/const g = mtnRing\(lay, rnd\);/.test(W), 'حلقة الجبال بتتبني من mtnRing');
// 943: opacity is _ml.opacity (per layer) instead of 1.
ok(/transparent: true, opacity: [^,]+, vertexColors: true \}\)/.test(W), 'مادة الجبال vertexColors: true — من غيرها الألفا مش هتشتغل');
ok(!/verts\[i \* 6 \+ 3\] = x;/.test(W), 'الكود القديم (صفين) اتشال');

console.log('');
console.log(fail ? ('MOUNTAIN FADE FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('MOUNTAIN FADE OK (' + pass + ' passed)'));
if (fail) process.exitCode = 1;
