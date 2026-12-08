// تنويع لون الشباك: الجيران مش متطابقين + فريم فاتح
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(/function winTint\(seq\)/.test(src), 'winTint موجودة');
ok(/0\.6180339887/.test(src), 'تسلسل النسبة الذهبية');
ok(/put\(wSet, wx, 1\.55, wz, faceYaw, 1, 1, 1, winTint\(_winSeq\+\+\)\)/.test(src), 'كل شباك بياخد لون جديد');
ok(/newSet\('winFrame'[\s\S]{0,90}0xd8cfbc/.test(src), 'الفريم بقى 0xd8cfbc (كان 0x3a2a1c)');
const cl = (v) => Math.max(0, Math.min(1, v));
const tint = (seq) => { const u = ((seq * 0.6180339887) % 1) * 2 - 1;
  return [cl(0.88 + u * 0.12), cl(0.92 + u * 0.08), cl(0.96 - u * 0.10)]; };
const L = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
let minAdj = 9, mn = 9, mx = -9;
for (let i = 0; i < 60; i++) {
  const a = L(tint(i)), b = L(tint(i + 1));
  minAdj = Math.min(minAdj, Math.abs(a - b)); mn = Math.min(mn, a); mx = Math.max(mx, a);
}
console.log('   أقل فرق بين شباكين متتاليين = ' + minAdj.toFixed(3) + '  |  مدى اللمعان ' + mn.toFixed(2) + ' … ' + mx.toFixed(2));
ok(minAdj > 0.04, 'مفيش جارين متطابقين (أقل فرق ' + minAdj.toFixed(3) + ')');
ok(mn > 0.80, 'مفيش شباك بيغمّق (' + mn.toFixed(2) + ')');
ok(mx - mn > 0.10, 'التفاوت محسوس (' + ((mx - mn) * 100).toFixed(0) + ' نقطة)');
const lum = (h) => { const v = parseInt(h, 16); return Math.round(0.2126 * ((v >> 16) & 255) + 0.7152 * ((v >> 8) & 255) + 0.0722 * (v & 255)); };
console.log('   الفريم: 0x3a2a1c L=' + lum('3a2a1c') + ' → 0xd8cfbc L=' + lum('d8cfbc'));
ok(lum('d8cfbc') > lum('3a2a1c') * 3, 'الفريم أفتح بأكتر من ٣×');
console.log('');
console.log(fail === 0 ? 'WINDOW TINT OK (' + pass + ' passed)' : 'WINDOW TINT FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
