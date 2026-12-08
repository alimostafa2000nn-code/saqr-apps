// ٩٠٤: صوت نيران البوتات — الـgain كان بيتحسب في audiofx.js:136 وبيترمي: نداء sfx.fire كان
// بياخد pan/lp/delay/echo/bus ومش بياخد vol، وfire بيستخدم (o.vol || 1) — يعني المسافة
// ما كانتش بتنقص الصوت خالص. نفس عيلة التلوينة اللي اتحسبت واترمت.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/audiofx.js', import.meta.url), 'utf8');
const aud = readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

globalThis.window = globalThis;
const { __test } = await import('../src/modules/audiofx.js');
const g = __test.gainFor;
const near = g(5, { ref: 5, max: 140 }), mid = g(45, { ref: 5, max: 140 }), far = g(140, { ref: 5, max: 140 }), beyond = g(200, { ref: 5, max: 140 });
console.log('   gain: 5م=' + near.toFixed(4) + '  45م=' + mid.toFixed(4) + '  140م=' + far.toFixed(4) + '  200م=' + beyond);
ok(Math.abs(near - 1) < 1e-9, 'على ٥م = ١٫٠ (مرجع): ' + near.toFixed(4));
ok(Math.abs(mid - 5 / 45) < 1e-9, 'على ٤٥م = ٥/٤٥ = 0.1111: ' + mid.toFixed(4));
ok(Math.abs(far - 5 / 140) < 1e-9, 'على ١٤٠م = ٥/١٤٠ = 0.0357: ' + far.toFixed(4));
ok(beyond === 0, 'بعد ١٤٠م = صفر (مش مسموع): ' + beyond);
ok(near / far > 27, 'النسبة قريب/بعيد = ' + (near / far).toFixed(1) + '× — يعني الفرق مش تفصيلة');

/* الربط: الـgain لازم يوصل فعلًا للنداء، ومش بس يتعرّف */
ok(/A\.sfx\.fire\([\s\S]{0,240}?vol:\s*gain/.test(src), 'نداء sfx.fire بياخد vol: gain');
ok(/\(o\.vol \|\| 1\)/.test(aud), 'fire في audio.js بيستخدم o.vol (فالتمرير مش ميت)');
// النداء الصح بالتحديد: جوه botShot نفسها
const botShotSrc = (src.match(/function botShot\([\s\S]*?\n}/) || [''])[0];
ok(/A\.sfx\.fire\([\s\S]{0,240}?vol:\s*gain/.test(botShotSrc), 'جوه botShot: نداء sfx.fire بياخد vol: gain');
console.log('   نداءات vol: gain في الملف كله: ' + (src.match(/vol:\s*gain/g) || []).length + ' (botShot واحدة منهم)');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nBOTSHOT GAIN FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('\nBOTSHOT GAIN OK (' + pass + ' passed)'));
