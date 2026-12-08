// حارس تدرّج السما: أفق فاتح → أزرق غامق عند الزنيت، بغطا شبه كامل
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const a = src.match(/atmU\.uBaseA\.value = dayK \* ([\d.]+)/);
ok(!!a, 'ألفا التدرّج موجودة');
if (a) ok(+a[1] >= 0.85, 'ألفا التدرّج = ' + a[1] + ' (كانت ٠٫٥٥ → ٤٥٪ من الـHDRI بيبان)');
// ٨٩٧: طرف التدرّج عند الأفق بقى لون الضباب (uHor = uBase ← uBaseZen ٠٫٥٥) مش uBase الفاتح
const ss = src.match(/mix\(uHor, uBaseZen, smoothstep\(0\.0, ([\d.]+), e\)\)/);
ok(!!ss, 'منحنى التدرّج موجود (uHor ← uBaseZen)');
if (ss) ok(+ss[1] >= 0.9, 'التدرّج بيكمل للزنيت: smoothstep حتى ' + ss[1] + ' (كان ٠٫٥٢ = ٣١°)');
const fogMix = +(src.match(/atmU\.uHor\.value\.copy\(atmU\.uBase\.value\)\.lerp\(atmU\.uBaseZen\.value, ([\d.]+)\)/) || [])[1];
const _lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const _srgb = (l) => { l = Math.max(0, Math.min(1, l)); return Math.round(255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * Math.pow(l, 1 / 2.4) - 0.055)); };
const U = [0xa6, 0xd6, 0xf6], Z = [0x0a, 0x3f, 0x8f];
const H = U.map((v, i) => _srgb(_lin(v) + (_lin(Z[i]) - _lin(v)) * fogMix));
const sstep = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const mix = (k) => H.map((h, i) => Math.round(h + (Z[i] - h) * sstep(k)));
const el = (deg) => Math.sin(deg * Math.PI / 180);
const top = +(ss ? ss[1] : 0.52);
const c0 = mix(el(0) / top), c30 = mix(el(30) / top), c70 = mix(el(70) / top);
const lum = (c) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
ok(lum(c0) > lum(c30) && lum(c30) > lum(c70),
  'التدرّج نازل: أفق L=' + lum(c0) + ' → ٣٠° L=' + lum(c30) + ' → ٧٠° L=' + lum(c70));
ok(lum(c0) - lum(c70) > 60, 'الفارق بين الأفق والزنيت = ' + (lum(c0) - lum(c70)) + ' (محتاج > ٦٠)');
// ٨٩٧: وده اللي الفريم كان بيعاني منه — أفق ٢٠٦ كان أفتح من الجبال اللي قدامه
ok(lum(c0) < 170, 'أفق الدوم بقى لون الضباب مش الأزرق الفاتح: L=' + lum(c0) + ' (كان ٢٠٦)');
ok(c0[2] > c0[0] + 40, 'والأفق أزرق مش كريمي: B−R = ' + (c0[2] - c0[0]));
console.log('   ألوان: 0°=#' + c0.map(v => v.toString(16).padStart(2, '0')).join('') +
  ' 30°=#' + c30.map(v => v.toString(16).padStart(2, '0')).join('') +
  ' 70°=#' + c70.map(v => v.toString(16).padStart(2, '0')).join(''));
console.log('');
console.log(fail === 0 ? 'SKY GRADIENT OK (' + pass + ' passed)' : 'SKY GRADIENT FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
