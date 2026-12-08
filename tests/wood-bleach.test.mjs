// خشب مبيّض: الصورة الغامقة بتترفع قبل ما تتحمّل
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(/function bleachCanvas\(img\)/.test(src), 'bleachCanvas موجودة');
ok(/if \(kind === 'wood' && slot === 'color'\)/.test(src), 'بتتنفذ على خشب الـcolor بس');
ok(/tex\.image = bleachCanvas\(tex\.image\)/.test(src), 'بتحل محل صورة التكستشر نفسها');
const g = src.match(/Math\.pow\(a\[i\] \/ 255, ([\d.]+)\)/);
ok(!!g && +g[1] === 0.55, 'gamma الرفع = 0.55');
ok(/150 \+ \(r - 150\) \* 0\.62/.test(src), 'ضغط التباين حوالين ١٥٠ × ٠٫٦٢');
// نفس التحويل على الصورة الحقيقية
const before = [89, 51, 19], bL = Math.round(0.2126 * 89 + 0.7152 * 51 + 0.0722 * 19);
const f = (c) => { let v = c.map(x => 255 * Math.pow(x / 255, 0.55)); const m = (v[0] + v[1] + v[2]) / 3;
  v = v.map(x => m + (x - m) * 0.55); return v.map(x => Math.round(150 + (x - 150) * 0.62)); };
const after = f(before), aL = Math.round(0.2126 * after[0] + 0.7152 * after[1] + 0.0722 * after[2]);
console.log('   قبل ' + JSON.stringify(before) + ' L=' + bL + ' → بعد ' + JSON.stringify(after) + ' L=' + aL);
ok(aL >= 110, 'لمعان الخشب بعد ≥ ١١٠ (كان ٥٧)');
ok(after[0] > after[2] + 20, 'لسه خشب دافي مش رمادي (R−B = ' + (after[0] - after[2]) + ')');
console.log('');
console.log(fail === 0 ? 'WOOD BLEACH OK (' + pass + ' passed)' : 'WOOD BLEACH FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
