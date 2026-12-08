// اختبار جبال الأفق (٨١٥) — بيقرا المصدر نصًا عشان worldart محتاج DOM
import { readFileSync } from 'node:fs';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m); } };
const src = readFileSync('src/modules/worldart.js', 'utf8');
const m = src.match(/export const MTN_LAYERS = \[([\s\S]*?)\];/);
ok(!!m, 'MTN_LAYERS موجودة ومصدّرة');
const body = m ? m[1] : '';
const cols = [...body.matchAll(/col: (0x[0-9A-Fa-f]{6})/g)].map(x => x[1].toUpperCase());
ok(cols.length === 3, '٣ طبقات ألوان');
/* ٩٣٦: الألوان القديمة (0x5582A0/0x688DA6/0x7A9CB0) كانت أزرق والتكستشر... الجبال كانت بتقرا
   موف على الشاشة لأن الضباب أزرق. الحارس بقى على العائلة اللونية (رمل) مش على الرقم. */
const warm = cols.map(c => parseInt(c.slice(2), 16)).every(c => ((c >> 16) & 255) - (c & 255) >= 25);
ok(warm, 'ألوان الجبال دافية (رمل) مش أزرق: ' + cols.join(' / '));
const fars = [...body.matchAll(/farMul: ([\d.]+)/g)].map(x => +x[1]);
ok(fars.length === 3 && fars[0] < fars[1] && fars[1] < fars[2], 'المسافة بتزيد للبعيد');
ok(fars.every(f => f > 0.3 && f < 1), 'كل الطبقات جوه الـ far plane (٦٠٠م)');
ok(Math.round(600*fars[0]) === 280 && Math.round(600*fars[1]) === 310 && Math.round(600*fars[2]) === 340, 'المسافات ٢٨٠/٣١٠/٣٤٠م جوه مدى الضباب');
// 943: mountain opacity now comes from the layer (_ml.opacity), not a fixed 1.
// The guard measures transparency, not the number that used to be written.
ok(/transparent: true, opacity: [^,]+/.test(src), 'الماتيريال شفاف عشان يترسم بعد lighting_atmos');
ok(/wa_mountains/.test(src) && /wa_mtn/.test(src), 'الأسماء اتسجلت في المشهد');
ok(/color: lay\.col, fog: false/.test(src), 'الجبال مش بتاخد الضباب الأزرق (٩٣٦: الضباب #749bc6 كان بيحوّلها موف)');
console.log('');
console.log(fail === 0 ? 'ALL HORIZON TESTS PASSED (' + pass + ')' : 'HORIZON FAILED (' + pass + ' ok, ' + fail + ' fail)');
if (fail) process.exitCode = 1;
