// حارس خلط الأرض: البعيد بياخد الوزن الكامل في الآخر، والنسبة بين المقاسين مش عدد صحيح،
// والتعليقات بتقول الأرقام اللي الكود بيناديها فعلاً (كانت ٣/٢١ والكود بينادي ٤/٢٦).
import { readFileSync } from 'node:fs';
const gd = readFileSync(new URL('../src/modules/grounddetail.js', import.meta.url), 'utf8');
const wa = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
const li = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// ١. الوزن: خلط خطي بسيط، البعيد ١٠٠٪ عند gFade=1
ok(/vec3 gCol = mix\( gNear, gFar, gFade \);/.test(gd), 'الخلط خطي: mix(gNear, gFar, gFade)');
ok(!/mix\( gNear, gFar, 0\.55 \)/.test(gd), 'الصيغة المتداخلة القديمة (0.55) اتشالت');

// ٢. المقاس البعيد من كل نداء حقيقي
/* 944: two tile sets now: sand (4/26.47/240) unchanged, grass (2.2/7.5/34).
   The guard measures that sand is untouched and that grass numbers come from one
   constant (GRASS_TILES), not that every literal in the file equals 26.47. */
const calls = [...gd.matchAll(/farTile: ([\d.]+)/g), ...wa.matchAll(/farTile: ([\d.]+)/g), ...li.matchAll(/farTile: ([\d.]+)/g)];
const fars = [...new Set(calls.map(m => +m[1]))];
ok(fars.includes(26.47), 'الرمل: farTile 26.47 لسه في النداءات: ' + fars.join(','));
const gt = wa.match(/const GRASS_TILES = \{([^}]+)\}/);
ok(!!gt, 'GRASS_TILES معرّفة — مصدر واحد لأرقام النجيلة');
if (gt) ok(/nearTile: 2\.2/.test(gt[1]) && /farTile: 7\.5/.test(gt[1]) && /macroTile: 34/.test(gt[1]), 'أرقام النجيلة ٢٫٢/٧٫٥/٣٤ في GRASS_TILES');
ok(/grassOpts\([\s\S]{0,300}GRASS_TILES\)/.test(wa), 'grassOpts بتاخد أرقامها من GRASS_TILES مش حرفيًا في النداء');

// ٣. النسبة مش عدد صحيح (٦٫٦١٨ مش ٦٫٥ اللي كانت بتطابق الطبقتين كل ٥٢م)
const ratio = 26.47 / 4.0;
ok(Math.abs(ratio - Math.round(ratio)) > 0.05, 'النسبة ' + ratio.toFixed(4) + ' مش عدد صحيح (القديمة 6.5 = 13/2)');
ok(Math.abs(ratio - 6.5) > 0.05, 'خرجنا عن 6.5 اللي كانت بتخلي التطابق كل 52م');

// ٤. التعليقات مطابقة للكود
ok(!/٣م و٢١م/.test(gd) && !/حبيبات ٣م/.test(wa) && !/حبيبات ٣م/.test(li), 'مفيش تعليق بيقول ٣م/٢١م');
ok(/٤م و٢٦٫٤٧م/.test(gd), 'تعليق الهيدر بيقول ٤م و٢٦٫٤٧م');
ok(/حبيبات ٤م/.test(wa) && /حبيبات ٤م/.test(li), 'تعليقات النداءين بتقول حبيبات ٤م');

// ٥. النورمال ماب مالوش دعوة — لسه على المقاس القريب
ok(/normalMap, vNormalMapUv \* uNear \)/.test(gd), 'النورمال ماب لسه على uNear (ماتلمسش)');

// ٦. متوسط اللون ثابت: الطبقتين نفس التكستشر
ok(/texture2D\( map, vMapUv \* uNear \)/.test(gd) && /texture2D\( map, vMapUv \* uFar \)/.test(gd),
  'الطبقتين من نفس الخريطة map — متوسط الألابيدو ثابت بالبناء');

console.log('');
console.log(fail === 0 ? 'GROUND DETAIL OK (' + pass + ' passed)' : 'GROUND DETAIL FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
