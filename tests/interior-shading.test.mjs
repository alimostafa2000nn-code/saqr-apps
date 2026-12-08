// تظليل التلامس على البوكسات المجمّعة: تدرّج الحيطة محايد للمتوسط، والرقيق (أرضية/سقف) ما بيتلمسش
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const m = src.match(/_H >= 2\.1 \? ([\d.]+) : \(_H >= 0\.5 \? ([\d.]+) : ([\d.]+)\);\s*\n\s*const _fBot = _H >= 2\.1 \? ([\d.]+) : \(_H >= 0\.5 \? ([\d.]+) : ([\d.]+)\);/);
ok(!!m, 'معاملات التظليل موجودة في boxBatch.push');
if (m) {
  const top = +m[1], wallBot = +m[4], midTop = +m[2], midBot = +m[5], thin = +m[3];
  ok(Math.abs((top + wallBot) / 2 - 1) < 1e-9, 'الحيطة محايدة للمتوسط: (' + top + '+' + wallBot + ')/2 = ' + ((top + wallBot) / 2).toFixed(3));
  ok(wallBot < midTop && top > 1, 'الحيطة قاعدة أغمق (' + wallBot + ') وسقف أفتح (' + top + ')');
  ok(midBot < midTop && midTop <= 1, 'الصندوق المتوسط: قاعدة أغمق (' + midBot + ') وسقفه مش مفتّح (' + midTop + ')');
  ok(thin === 1 && +m[6] === 1, 'الرقيق (أرضية/سقف) معامله 1 — ما بيتلمسش');
  ok(midBot >= 0.7, 'ظل التلامس مش أسود: ' + midBot);
}
ok(/geo\.parameters && geo\.parameters\.height/.test(src), 'الارتفاع مقروء من BoxGeometry.parameters');
ok(/const tv = vertexTintRGB\(_b, tint\);/.test(src) && /col\[i \* 3\] = _f \* tv\[0\];/.test(src),
  '٨٩٨: الفيرتكس = تظليل × (غمق × تلوينة المبنى) — تلوينة واحدة، ولسه مش لون المادة');
ok(/shade == null \|\| !\(shade > 0\)\) \? 1 : shade/.test(src),
  'الغمق الاختياري (shade) بيتضرب في نفس المعامل، والافتراضي ١');
ok(!/col\[i \* 3\] = c\.r \* _f/.test(src), 'لون المادة مابقاش بيتضرب في الفيرتكس');
// ٩٠٢: كان بيفرض `= true` على العمى. النية صحيحة (المدمج لازم يفضل عنده تظليل تلامس)،
// بس الميش المفرد مالوش color attribute فالشيدر بيقري صفر → أسود. الشرط بقى وجود الأتربيوت.
ok(/const bm = nm\.clone\(\);\s*\n\s*bm\.vertexColors = geomHasColors\(m\.geometry\);/.test(src),
  'نسخة PBR للميش المدمج: vertexColors بشرط وجود color attribute (تظليل التلامس شغال، والساتر المفرد مش أسود)');
ok(/m\.material = bm/.test(src), 'الميش بياخد النسخة المفعّلة');
ok(!/new THREE\.BoxGeometry\(w, h, d,/.test(src), 'الهندسة ما اتغيرتش (نفس BoxGeometry من غير تقسيم)');
ok(/vertexColors: true/.test(src), 'الـvertexColors لسه مفعّل على المواد المجمّعة');
console.log('');
console.log(fail === 0 ? 'INTERIOR SHADING OK (' + pass + ' passed)' : 'INTERIOR SHADING FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
