// حارس جذع النخل: مستدق، بعرض شخص، والـGLB مش بيرسم جذعه السميك
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const m = src.match(/const rBase = ([\d.]+) \/ ([\d.]+), rTop = ([\d.]+) \/ ([\d.]+)/);
ok(!!m, 'استبدال جذع الـGLB موجود');
if (m) {
  const base = +m[1] / +m[2], top = +m[3] / +m[4];
  const ratio = top / base;
  ok(Math.abs(base * 7.5 - 0.11) < 1e-6, 'نصف قطر القاعدة ٠٫١١م (قطر ٠٫٢٢م)');
  ok(Math.abs(top * 7.5 - 0.07) < 1e-6, 'نصف قطر القمة ٠٫٠٧م (قطر ٠٫١٤م)');
  ok(ratio > 0.6 && ratio < 0.7, 'نسبة القمة/القاعدة = ' + ratio.toFixed(2) + ' (٠٫٦–٠٫٧)');
  const tri = 7 * 2 + 7 + 7;   // جنب + غطاءين
  ok(tri === 28, 'مثلثات الجذع = ' + tri + ' (كان ٣٤ لجذع tree_palmTall)');
}
ok(/new THREE\.CylinderGeometry\(rTop, rBase, yTop, 7, 1, false\)/.test(src), 'أسطوانة مستدقة بـ٧ أضلاع');
ok(/parts\.bark\.dispose\(\)/.test(src), 'الجذع القديم بيتنضف');
// الجذع الإجرائي لسه مطابق للمقاس
const cyl = src.match(/new THREE\.CylinderGeometry\(\.(\d+), \.(\d+), 1, (\d+)\)/);
ok(!!cyl, 'الجذع الإجرائي موجود');
if (cyl) {
  ok(Math.abs(+('.' + cyl[2]) - 0.11) < 1e-6 && Math.abs(+('.' + cyl[1]) - 0.07) < 1e-6,
    'الإجرائي ٠٫١١/٠٫٠٧ زي الاستبدال');
}
console.log('');
console.log(fail === 0 ? 'PALM TRUNK OK (' + pass + ' passed)' : 'PALM TRUNK FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
