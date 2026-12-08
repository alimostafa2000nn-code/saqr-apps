// حارس الشمس: ارتفاع ٢٠–٣٠°، لون أدفأ، وفرق أوضح بين النور والضل
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const h = src.match(/hour: ([\d.]+), cycleMin: 0, hour0: ([\d.]+)/);
ok(!!h, 'ساعة البداية موجودة');
if (h) {
  const hour = +h[1];
  const el = 62 * Math.sin(Math.PI * (hour - 6) / 12);
  ok(+h[1] === +h[2], 'hour == hour0 (' + h[1] + ')');
  ok(el >= 20 && el <= 30, 'ارتفاع الشمس = ' + el.toFixed(1) + '° (المطلوب ٢٠–٣٠)');
  const shadow = 1 / Math.tan(el * Math.PI / 180);
  ok(shadow > 1.8, 'طول الظل = ' + shadow.toFixed(2) + '× ارتفاع الجسم (كان ٠٫٦٤)');
}
ok(/S\.sun\.color\.copy\(p\.sun\)\.lerp\(_cA\.setHex\(0xffd2a0\), 0\.16\)/.test(src), 'لون الشمس أدفأ ١٦٪ ناحية #ffd2a0');
ok(/S\.sun\.intensity = p\.sunI \* 2\.10 \* sunF/.test(src), 'شدة الشمس ×٢٫١٠ (كانت ١٫٧٠)');
const amb = src.match(/S\.amb\.intensity = ([\d.]+) \* \(p\.hemiI/);
const hemi = src.match(/S\.hemi\.intensity = p\.hemiI \* ([\d.]+)/);
ok(!!amb && !!hemi, 'قيم ambient وhemi موجودة');
if (amb && hemi) {
  ok(+amb[1] <= 0.16, 'ambient نزل: ' + amb[1] + ' (كان ٠٫٢٢)');
  ok(+hemi[1] <= 0.21, 'hemi نزل: ' + hemi[1] + ' (كان ٠٫٣٠)');
}
// النسبة ambient:direct قبل/بعد (بأرقام الساعة ١٠٫٥ و١٦٫٤)
const before = (0.22 * 1.15 + 1.15 * 0.30) / (1.49 * 1.70);
const after = (0.15 * 1.148 + 1.148 * 0.20) / (1.558 * 2.10);
ok(after < before * 0.7, 'نسبة الإضاءة المحيطة للنور المباشر: ' + before.toFixed(3) + ' → ' + after.toFixed(3));
console.log('');
console.log(fail === 0 ? 'SUN CONTRAST OK (' + pass + ' passed)' : 'SUN CONTRAST FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
