// طبقة الأرض بتتبع مادة الخريطة: رمل→رمل، عشب→عشب
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
import { SAHA_OVERLAY } from '../src/modules/mapterrain.js';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
/* ٩٤١/٩٤٣: الحرّاس القدام كانوا بيثبتوا أرقام التنفيذ القديمة (0.56 / 0.96 / 0.50).
   دلوقتي الطبقة في الساحة بتاخد أرقامها من SAHA_OVERLAY، فالحرّاس بتتحقق من التفريع
   نفسه مش من رقم مدفون في السطر. */
ok(/const _green = _sahaOv \|\| \/grass\|foliage\|green\|moss\/i\.test\(_gk\)/.test(src), 'نوع الأرض بيتقرا من مادة الخريطة (والساحة بتتفرّع الأول)');
ok(/material \|\| 'sand';/.test(src) || /\.material \|\| 'sand'/.test(src), 'الافتراضي رمل مش عشب');
ok(/const _bc = _sahaOv \? SAHA_OVERLAY\.base : \(_green \? \[0\.56, 0\.78, 0\.38\] : \[0\.55, 0\.50, 0\.39\]\)/.test(src), 'لون الفيرتكس بيتغيّر مع نوع الأرض (وساحة = SAHA_OVERLAY.base)');
ok(/\(_green \? 'grass_' : 'ground_'\) \+ slot/.test(src), 'التكستشر grass_ للعشب وground_ للرمل');
ok(/opacity: _sahaOv \? SAHA_OVERLAY\.opacity : \(_green \? 0\.96 : 0\.50\)/.test(src), 'عتامة الساحة من SAHA_OVERLAY والباقي ٠٫٩٦ عشب / ٠٫٥٠ رمل');
ok(SAHA_OVERLAY.opacity >= 0.35 && SAHA_OVERLAY.opacity <= 0.45, 'عتامة طبقة الساحة في المدى اللي الوالد حدده: ' + SAHA_OVERLAY.opacity);
ok(/emissiveIntensity: _green \? 0\.45 : 0\.25/.test(src), 'رفعة الضوء الذاتي أقل للرمل');
ok(/kind: _gk/.test(src), 'نوع الأرض مسجّل على الميش');
// التركيب على نفس البقعة اللي قاسها وكيل الخرايط
const sand = [87, 79, 61];
const before = [69, 72, 53];
const ovBefore = before.map((v, i) => Math.round((v - sand[i] * 0.04) / 0.96));
// الفيرتكس بيتضرب في تكستشر الأرض (متوسط 172,151,107 مقاس) مش في ٢٥٥
const tex = [172, 151, 107];
const ovAfter = [0.55, 0.50, 0.39].map((k, i) => Math.round(k * tex[i]));
const after = sand.map((v, i) => Math.round(v * 0.5 + ovAfter[i] * 0.5));
console.log('   الأرض من غير الطبقة: ' + JSON.stringify(sand) + '  (G−R = ' + (sand[1] - sand[0]) + ')');
console.log('   قبل: ' + JSON.stringify(before) + '  G−R = +' + (before[1] - before[0]) + '  ← أخضر فوق الرمل');
console.log('   بعد (محسوب): ' + JSON.stringify(after) + '  R−G = +' + (after[0] - after[1]));
ok(before[1] > before[0], 'قبل: الأخضر فوق الأحمر (+' + (before[1] - before[0]) + ')');
ok(after[0] > after[1], 'بعد: الأحمر فوق الأخضر (+' + (after[0] - after[1]) + ')');
ok(after[0] >= sand[0] - 4 && after[0] <= sand[0] + 12, 'الرمل رجع (R ' + after[0] + ' قريب من ' + sand[0] + ')');
console.log('');
console.log(fail === 0 ? 'GROUND OVERLAY OK (' + pass + ' passed)' : 'GROUND OVERLAY FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
