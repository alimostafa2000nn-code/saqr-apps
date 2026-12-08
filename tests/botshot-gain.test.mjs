// ٩٠٤: صوت نيران البوتات — الـgain كان بيتحسب في audiofx.js وبيترمي عند النداء.
//
// ٩٠٤ب (بوابة الدمج): النسخة الأولى من الاختبار ده كانت بتثبت الربط بـ/(o\.vol \|\| 1)/ على
// ملف audio.js كله. النمط ده موجود في audio.js، بس جوه step() (الخطوات) — مش جوه fire().
// يعني تأكيد صح عن الملف وغَلط عن الدالة، وده أسوأ من مفيش تأكيد لأنه بيمنح شهادة على إصلاح
// كان لسه ميت. (تالت مرة في الليلة دي يتلاقى فيها تأكيد ربط اتحلّ بدالة تانية: التلوينة،
// ثم متغير مظلَّل، ثم ده.) اللي بقى هنا: بنقطّع جسم fire() نفسه، وبنقيّم تعبير الـvol اللي
// جواه بأرقام — مش بنطابق نص.
//
// سؤال مفتوح، مش محلول: 0.0357 × 0.95 = ٣٫٤٪ من السوية الكاملة على ١٤٠م. على سبيكر موبايل
// ده ممكن يبقى سكوت مش بُعد. المنحنى: 1.0 عند ٥م · 0.25 عند ٢٠م · 0.111 عند ٤٥م · 0.0625 عند ٨٠م.
// هل نيران ٣٠-٦٠م لسه مسموعة؟ ده ودن على الجهاز — محدش هنا يقدر يقيسه.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/audiofx.js', import.meta.url), 'utf8');
const aud = readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* جسم دالة داخل كائن: من سطر الترويسة لحد أقرب سطر '  },' */
function methodBody(text, header) {
  const lines = text.split('\n');
  const i = lines.findIndex(l => l.includes(header));
  if (i < 0) return '';
  const out = [];
  for (let k = i + 1; k < lines.length; k++) { if (lines[k] === '  },') break; out.push(lines[k]); }
  return out.join('\n');
}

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

/* ---------- الربط الحقيقي: جوه fire() نفسها، بأرقام ---------- */
const fireBody = methodBody(aud, 'fire(id, suppressed, file, extra) {');
const stepBody = methodBody(aud, 'step(surface, running, extra) {');
const tailBody = methodBody(aud, 'crateTail(o = {}) {');
ok(fireBody.split('\n').length > 5, 'جسم fire() اتقطّع: ' + fireBody.split('\n').length + ' سطر');
ok(stepBody.split('\n').length > 2, 'جسم step() اتقطّع: ' + stepBody.split('\n').length + ' سطر');
ok(tailBody.split('\n').length > 2, 'جسم crateTail() اتقطّع: ' + tailBody.split('\n').length + ' سطر');

const volExprs = [...fireBody.matchAll(/vol:\s*([^,\n]+)/g)].map(m => m[1].trim());
console.log('   تعبيرات vol جوه fire: ' + JSON.stringify(volExprs));
ok(volExprs.length >= 2, 'نداءين صوت جوه fire (العادي + المكتّم)');
ok(volExprs.every(e => e.includes('o.vol')), 'كل تعبير vol جوه fire بيقرا o.vol');
ok(!/vol:\s*c === 'pistol' \? \.75 : \.95\s*,/.test(fireBody), 'مفيش vol صنف-سلاح لوحده (الترمي القديم)');

const val = (expr, o, c) => new Function('o', 'c', 'return (' + expr + ')')(o, c);
const rifleExpr = volExprs.find(e => e.includes('pistol')) || '';
ok(!!rifleExpr, 'تعبير فرع السلاح العادي اتلقى');
const vNoVol = val(rifleExpr, {}, 'rifle');                       // اللاعب: مفيش vol → زي الأول
const vNear = val(rifleExpr, { vol: near }, 'rifle');             // بوت على ٥م
const vFar = val(rifleExpr, { vol: far }, 'rifle');               // بوت على ١٤٠م
console.log('   الصوت الناتج: بدون vol=' + vNoVol.toFixed(4) + '  ٥م=' + vNear.toFixed(4) + '  ١٤٠م=' + vFar.toFixed(4));
ok(Math.abs(vNoVol - 0.95) < 1e-9, 'من غير vol (ضربة اللاعب) الصوت زي ما كان: ' + vNoVol.toFixed(4));
ok(Math.abs(vNear - 0.95) < 1e-9, 'على ٥م = ' + vNear.toFixed(4));
ok(Math.abs(vFar - 0.95 * far) < 1e-9, 'على ١٤٠م = 0.95 × 0.0357 = ' + vFar.toFixed(4));
ok(vNoVol / vFar > 27, 'فرق قريب/بعيد جوه fire نفسها = ' + (vNoVol / vFar).toFixed(1) + '×');
ok(val(volExprs[0], { vol: 0 }, 'rifle') === 0, 'vol = 0 بيخرّس الصوت فعلًا (مش بيتجاهله)');

/* النمط اللي كان بيخلي الاختبار القديم يعدّي: موجود في step() مش في fire() */
ok(stepBody.includes('o.vol') && !fireBody.includes('firePath(raw, file), { vol: c'),
  'o.vol في step() (الخطوات) — ده اللي كان بيشهد زورًا للـfire قبل كده');

/* ذيل سلاح الصندوق: كان بيتبني على صوت كامل مهما كانت المسافة */
ok(tailBody.includes('o.vol'), 'crateTail() بياخد o.vol');
ok(/synth\('crateTail',\s*\{[^}]*vol:\s*o\.vol/.test(fireBody), 'نداء crateTail جوه fire بيتمرّر له vol');

/* النداء نفسه في audiofx.js — مربوط بـbotShot، مش بأي مكان تاني */
const botShotBody = (src.match(/function botShot\([\s\S]*?\n}/) || [''])[0];
ok(/A\.sfx\.fire\([\s\S]{0,240}?vol:\s*gain/.test(botShotBody), 'جوه botShot: نداء sfx.fire بياخد vol: gain');
ok((src.match(/vol:\s*gain(?![A-Za-z])/g) || []).length === 1, 'نداء vol: gain واحد بس في audiofx.js (gainFor مش محسوب)');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nBOTSHOT GAIN FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('\nBOTSHOT GAIN OK (' + pass + ' passed)'));
