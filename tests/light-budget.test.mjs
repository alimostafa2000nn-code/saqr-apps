// ميزانية النور: مجموع المحيط مقابل المباشر، وسقف الـrim
import { readFileSync } from 'node:fs';
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
const M = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const fill = +(M.match(/FILL_AMBIENT=new THREE\.AmbientLight\(0x[0-9a-f]+,([\d.]+)\)/) || [])[1];
const rim = +(L.match(/rimI: ([\d.]+)/) || [])[1];
ok(fill === 0.08, 'FILL_AMBIENT = ' + fill + ' (مطلوب ٠٫٠٨ — سقب مش صفر)');
ok(fill > 0, 'FILL_AMBIENT مش صفر: مفيش حاجة تبقى أسود مطلق');
ok(rim === 0.35, 'rimI = ' + rim + ' (مطلوب ٠٫٣٥)');
ok(rim <= 0.4 && rim > 0.2, 'الـrim لسه بيفصل الشخصية عن الخلفية (' + rim + ')');
// أرقام مقاسة من التشخيص (vis-65): شمس ٣٫٢٧، amb ٠٫١٧٢، hemi ٠٫٢٣٠
const SUN = 3.27, AMB = 0.172, HEMI = 0.230;
const before = 0.32 + AMB + HEMI, after = fill + AMB + HEMI;
const r = (a) => Math.round(((SUN + a) / a) * 100) / 100;
console.log('   محيط: قبل ' + before.toFixed(3) + ' → بعد ' + after.toFixed(3) + ' | نسبة النور/الظل ' + r(before) + ':١ → ' + r(after) + ':١');
ok(Math.abs(after - 0.48) < 0.01, 'مجموع المحيط ≈ ٠٫٤٨');
ok(r(after) >= 7.5, 'نسبة النور للظل ≥ ٧٫٥:١');
// أسوأ حالة: وش مظلوم والـrim واقف قصاده
const wB = 0.32 + AMB + HEMI + 1.2, wA = after + rim;
console.log('   أسوأ حالة مع الـrim: ' + (Math.round(((SUN + wB) / wB) * 100) / 100) + ':١ → ' + (Math.round(((SUN + wA) / wA) * 100) / 100) + ':١');
ok((SUN + wA) / wA > 4.0, 'حتى مع الـrim قصاد الوش المظلوم النسبة > ٤:١');
console.log('');
console.log(fail === 0 ? 'LIGHT BUDGET OK (' + pass + ' passed)' : 'LIGHT BUDGET FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
