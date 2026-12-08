// ٨٩٥: حلقة الجبال بتدوب في السما على آخر ١٢٪ من ارتفاعها بدل ما تخلص في خط حاد
import { readFileSync } from 'node:fs';
import { mtnRing, MTN_FADE, MTN_BASE_Y } from '../src/modules/mtnring.js';
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const rngOf = (seed) => { let s = seed || 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

ok(MTN_FADE >= 0.10 && MTN_FADE <= 0.15, 'نسبة الذوبان في المدى المطلوب (١٠–١٥٪): ' + MTN_FADE);
ok(MTN_BASE_Y === -80, 'قاعدة الحلقة −٨٠م زي الأصل');

// نفس أرقام الطبقات الحقيقية
const LAYERS = [
  { key: 'near', r: 280, hMin: 55, hMax: 115, seg: 84, seed: 4411 },
  { key: 'mid', r: 310, hMin: 80, hMax: 150, seg: 64, seed: 8821 },
  { key: 'far', r: 340, hMin: 105, hMax: 190, seg: 48, seed: 1237 },
];
for (const lay of LAYERS) {
  const g = mtnRing(lay, rngOf(lay.seed));
  const P = g.attributes.position, C = g.attributes.color;
  ok(P.count === (lay.seg + 1) * 3, lay.key + ': ٣ صفوف × ' + (lay.seg + 1) + ' عمود = ' + P.count + ' رأس');
  ok(C.itemSize === 4, lay.key + ': لون الرأس ٤ مكوّنات (ألفا) — itemSize ' + C.itemSize);
  ok(g.index.count === lay.seg * 2 * 6, lay.key + ': عدد المثلثات ' + (g.index.count / 3));
  let bandMin = 9, bandMax = 0, alphaOk = true, monoOk = true;
  for (let i = 0; i <= lay.seg; i++) {
    const y0 = P.getY(i * 3), y1 = P.getY(i * 3 + 1), y2 = P.getY(i * 3 + 2);
    if (!(C.getW(i * 3) === 1 && C.getW(i * 3 + 1) === 1 && C.getW(i * 3 + 2) === 0)) alphaOk = false;
    if (!(y0 === MTN_BASE_Y && y1 < y2 && y1 > y0)) monoOk = false;
    const frac = (y2 - y1) / (y2 - y0);
    bandMin = Math.min(bandMin, frac); bandMax = Math.max(bandMax, frac);
  }
  ok(alphaOk, lay.key + ': ألفا ١ عند القاعدة والكتف و٠ عند القمة');
  ok(monoOk, lay.key + ': الصفوف مرتّبة رأسيًا والقاعدة على −٨٠م');
  ok(Math.abs(bandMin - MTN_FADE) < 1e-6 && Math.abs(bandMax - MTN_FADE) < 1e-6, lay.key + ': نسبة الشريط ' + bandMin.toFixed(4) + ' بالظبط على كل الأعمدة');
  const hTop = lay.hMax - MTN_FADE * (lay.hMax - MTN_BASE_Y);
  ok(hTop > lay.hMax - 40 && hTop < lay.hMax, lay.key + ': الشريط بيبدأ عند ' + hTop.toFixed(0) + 'م (تحت القمة ' + (lay.hMax - hTop).toFixed(0) + 'م)');
}

// التوصيل: الهندسة بقت من الموديول، والمادة بقت بتقرا الألفا
ok(/import \{ mtnRing \} from '\.\/mtnring\.js';/.test(W), 'worldart.js بيستورد mtnRing');
ok(/const g = mtnRing\(lay, rnd\);/.test(W), 'حلقة الجبال بتتبني من mtnRing');
ok(/transparent: true, opacity: 1, vertexColors: true \}\)/.test(W), 'مادة الجبال vertexColors: true — من غيرها الألفا مش هتشتغل');
ok(!/verts\[i \* 6 \+ 3\] = x;/.test(W), 'الكود القديم (صفين) اتشال');

console.log('');
console.log(fail ? ('MOUNTAIN FADE FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('MOUNTAIN FADE OK (' + pass + ' passed)'));
if (fail) process.exitCode = 1;
