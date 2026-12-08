// حارس تدرّج السما: أفق فاتح → أزرق غامق عند الزنيت، بغطا شبه كامل
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const a = src.match(/atmU\.uBaseA\.value = dayK \* ([\d.]+)/);
ok(!!a, 'ألفا التدرّج موجودة');
if (a) ok(+a[1] >= 0.85, 'ألفا التدرّج = ' + a[1] + ' (كانت ٠٫٥٥ → ٤٥٪ من الـHDRI بيبان)');
const ss = src.match(/mix\(uBase, uBaseZen, smoothstep\(0\.0, ([\d.]+), e\)\)/);
ok(!!ss, 'منحنى التدرّج موجود');
if (ss) ok(+ss[1] >= 0.9, 'التدرّج بيكمل للزنيت: smoothstep حتى ' + ss[1] + ' (كان ٠٫٥٢ = ٣١°)');
const H = [0xa6, 0xd6, 0xf6], Z = [0x0a, 0x3f, 0x8f];
const sstep = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const mix = (k) => H.map((h, i) => Math.round(h + (Z[i] - h) * sstep(k)));
const el = (deg) => Math.sin(deg * Math.PI / 180);
const top = +(ss ? ss[1] : 0.52);
const c0 = mix(el(0) / top), c30 = mix(el(30) / top), c70 = mix(el(70) / top);
const lum = (c) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
ok(lum(c0) > lum(c30) && lum(c30) > lum(c70),
  'التدرّج نازل: أفق L=' + lum(c0) + ' → ٣٠° L=' + lum(c30) + ' → ٧٠° L=' + lum(c70));
ok(lum(c0) - lum(c70) > 60, 'الفارق بين الأفق والزنيت = ' + (lum(c0) - lum(c70)) + ' (محتاج > ٦٠)');
console.log('   ألوان: 0°=#' + c0.map(v => v.toString(16).padStart(2, '0')).join('') +
  ' 30°=#' + c30.map(v => v.toString(16).padStart(2, '0')).join('') +
  ' 70°=#' + c70.map(v => v.toString(16).padStart(2, '0')).join(''));
console.log('');
console.log(fail === 0 ? 'SKY GRADIENT OK (' + pass + ' passed)' : 'SKY GRADIENT FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
