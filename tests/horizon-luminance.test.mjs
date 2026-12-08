// ٨٩٧: لون أفق قبة السما عند الظهر — رقم واحد صريح: أقل من ١٥٠، وقريب من الحلقة المضبّبة (L≈130).
// التست بيحسب السلسلة الحقيقية (ACES filmic + sRGB + grade بتاع main.js) من أرقام lighting.js نفسها.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---- ١) الأرقام من الملف نفسه ---- */
const hexOf = (name) => {
  // ٩٧٥: الرقم بقى فرعين (ساحة/غير ساحة). التست ده بيقيس مسار البلد، فبياخد فرع else.
  const t = src.match(new RegExp('atmU\\.' + name + '\\.value\\.setHex\\(_skySaha \\? (0x[0-9A-Fa-f]+) : (0x[0-9A-Fa-f]+)\\)'));
  if (t) return parseInt(t[2], 16);
  const m = src.match(new RegExp('atmU\\.' + name + '\\.value\\.setHex\\((0x[0-9A-Fa-f]+)\\)'));
  return m ? parseInt(m[1], 16) : null;
};
const uBase = hexOf('uBase'), uBaseZen = hexOf('uBaseZen');
ok(uBase === 0xA6D6F6, 'uBase = 0xA6D6F6 (مقروء من الملف: ' + (uBase === null ? 'مش موجود' : '0x' + uBase.toString(16).toUpperCase()) + ')');
ok(uBaseZen === 0x0A3F8F, 'uBaseZen = 0x0A3F8F');
const fogMix = +(src.match(/atmU\.uHor\.value\.copy\(atmU\.uBase\.value\)\.lerp\(atmU\.uBaseZen\.value, ([\d.]+)\)/) || [])[1];
ok(fogMix === 0.55, 'خلطة الأفق/الضباب ٠٫٥٥ (مقروءة: ' + fogMix + ')');
ok(/S\.scene\.fog\.color\.copy\(atmU\.uBase\.value\)\.lerp\(atmU\.uBaseZen\.value, 0\.55\)/.test(src), 'الضباب بيستخدم نفس الخلطة — رقم واحد مش اتنين');
/* ٩٥٥: الدفء بقى فرعين — الساحة وغيرها. الحارسة دي بتحسب المسار المشترك (غير الساحة)،
   وفرع الساحة ليه تأكيد لوحده تحتها. لو الشكل اتغيّر تاني، الاتنين بيقعوا. */
const warmBoth = src.match(/const warmW = _skySaha \? \(([\d.]+) \+ ([\d.]+) \* warmK\) : \(([\d.]+) \+ ([\d.]+) \* warmK\);/);
const warm = warmBoth ? [null, warmBoth[3], warmBoth[4]]
  : (src.match(/const warmW = ([\d.]+) \+ ([\d.]+) \* warmK;/) || []);
ok(warm.length === 3, 'الدفء معادلة مش رقم: warmW = ' + warm[1] + ' + ' + warm[2] + ' × k');
ok(!!warmBoth && +warmBoth[1] === 0.30 && +warmBoth[2] === 0.30, 'فرع الساحة: ٠٫٣٠ + ٠٫٣٠ × k (مقروء: ' + (warmBoth ? warmBoth[1] + ' + ' + warmBoth[2] : 'مفيش فرع') + ')');
const presetExp = +(src.match(/high: \{[^}]*exposure: ([\d.]+)/) || [])[1];
const midExp = +(src.match(/\{ h: 12\.0,[^}]*exp: ([\d.]+) \}/) || [])[1];
const EXPO_K = +(src.match(/const EXPO_K = ([\d.]+);/) || [])[1];
ok(presetExp > 0 && midExp > 0 && EXPO_K > 0, 'تعريض الظهر = preset ' + presetExp + ' × tod ' + midExp + ' × EXPO_K ' + EXPO_K);

/* ---- ٢) سلسلة العرض: ACES filmic (three) + sRGB + grade (main.js:150-162) ---- */
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const srgb = (l) => { l = Math.max(0, Math.min(1, l)); return 255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * Math.pow(l, 1 / 2.4) - 0.055); };
const rgbOf = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const linOf = (h) => rgbOf(h).map(lin);
const mixv = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const IN = [[0.59719, 0.35458, 0.04823], [0.07600, 0.90834, 0.01566], [0.02840, 0.13383, 0.83777]];
const OUT = [[1.60475, -0.53108, -0.07367], [-0.10208, 1.10813, -0.00605], [-0.00327, -0.07276, 1.07602]];
const mv = (m, v) => m.map(row => row.reduce((s, k, i) => s + k * v[i], 0));
const aces = (c, exp) => {
  let v = c.map(x => x * exp); v = mv(IN, v);
  v = v.map(x => (x * (x + 0.0245786) - 0.000090537) / (x * (0.983729 * x + 0.432951) + 0.238081));
  v = mv(OUT, v); return v.map(x => Math.max(0, Math.min(1, x)));
};
const grade = (c) => {   // main.js: gradeLook — بتشتغل في فضاء sRGB
  const l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  let d = c.map(x => Math.max(0, Math.min(1, (x - 0.5) * 1.06 + 0.5)));
  d = d.map((x, i) => x * [0.94, 1.00, 1.06][i]);   // ٩٨٦: توازن أبيض بارد (main.js)
  const t = Math.max(0, Math.min(1, (l - 0.10) / 0.75)), ts = t * t * (3 - 2 * t);
  d = d.map((x, i) => x * [0.955 + 0.09 * ts, 0.985 + 0.02 * ts, 1.045 - 0.08 * ts][i]);
  const s0 = 1 - Math.max(0, Math.min(1, l / 0.32)), ss = s0 * s0 * (3 - 2 * s0);
  d = d.map((x, i) => x + [0.020, 0.015, 0.008][i] * ss);
  const m = Math.max(0, Math.min(1, 1 - Math.abs(l - 0.5) * 2)), k = 1 + 0.10 * m;
  return d.map(x => Math.max(0, Math.min(1, l + (x - l) * k * 0.66)));   // ٩٨٦: تشبّع ×٠٫٦٦ (main.js)
};
const chain = (cLin, exp) => { const t = aces(cLin, exp); return grade(t.map(x => srgb(x) / 255)).map(x => Math.round(x * 255)); };
const lum = (c) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);

/* ---- ٣) أفق الظهر: base = uHor عند e=0، و hz = uHor.lerp(دفء) ---- */
const uHor = mixv(linOf(uBase), linOf(uBaseZen), fogMix);
const horizon = (sd, dayK, warmW) => {
  const hz = mixv(uHor, linOf(0xf0a050), warmW);
  const ab = 0.92 * dayK * (1 - 0.5 * sd);
  return uHor.map((v, i) => v * ab + hz[i] * (1 - ab));
};
// ٩٠٠: التعريض الحقيقي مش الـpreset العالي. الافتراضي المخزّن mid (1.05) — والمقاس على
// الصفحة الحقيقية 0.997، يعني mid × tod 0.95 × EXPO_K 1.00 من غير HDRI (__EXPO_K).
const midPresetExp = +(src.match(/mid:  \{[^}]*exposure: ([\d.]+)/) || [])[1];
const expReal = midPresetExp * midExp * EXPO_K;
const expDay = expReal;
const warmMid = +warm[1] + +warm[2] * Math.max(0, Math.min(1, 1 - 0.90 * 2.6));   // k عند sd=0.90 = 0
const mid = chain(horizon(0.90, 1.0, warmMid), expDay);
const midHigh = chain(horizon(0.90, 1.0, warmMid), presetExp * midExp * EXPO_K);
const fogCol = rgbOf(uBase).map((v, i) => Math.round(srgb(uHor[i])));
const ring = [94, 136, 174];   // الحلقة البعيدة بعد ضباب ٦٩٪ + ACES + grade (محسوبة في vis-895)
console.log('   الضباب: ' + JSON.stringify(fogCol) + ' L=' + lum(fogCol));
console.log('   التعريض الحقيقي: mid ' + midPresetExp + ' × tod ' + midExp + ' × ' + EXPO_K + ' = ' + expReal.toFixed(3));
console.log('   أفق الظهر على التعريض الحقيقي: ' + JSON.stringify(mid) + ' L=' + lum(mid) + '  (كان 182)');
console.log('   ونفس الأفق على preset عالي (' + (presetExp * midExp * EXPO_K).toFixed(3) + '): ' + JSON.stringify(midHigh) + ' L=' + lum(midHigh));
// الصفحة الحقيقية قاست 0.997؛ الجدول عند h=12.0 بالظبط بيدّي 1.05×0.94 = 0.987، والفرق ١٪
// هو تداخل tod عند ساعة الشمس الفعلية مش قيمة في الجدول. الهامش ٢٪.
ok(Math.abs(expReal - 0.997) < 0.02, 'التعريض المحسوب قريب من 0.997 المقاس على الصفحة: ' + expReal.toFixed(3));
console.log('   الحلقة المضبّبة: ' + JSON.stringify(ring) + ' L=' + lum(ring));
ok(lum(mid) < 150, 'أفق الظهر أقل من ١٥٠ على التعريض الحقيقي: L=' + lum(mid));
ok(lum(midHigh) < 150, 'وكمان على preset عالي: L=' + lum(midHigh));
ok(Math.abs(lum(mid) - lum(ring)) <= 15, 'وقريب من الحلقة اللي قدامه (±١٥): فرق ' + Math.abs(lum(mid) - lum(ring)));
ok(mid[2] > mid[0], 'الأفق أزرق مش كريمي (B ' + mid[2] + ' > R ' + mid[0] + ')');

/* ---- ٤) الغروب لازم يفضل دافي (المنحنى بيتحرك مع k) ---- */
const warmSet = +warm[1] + +warm[2] * 1;
const sunset = chain(horizon(0.10, 0.0, warmSet), 1.0);
console.log('   أفق الغروب: ' + JSON.stringify(sunset) + ' L=' + lum(sunset) + '  (دفء ' + warmSet.toFixed(2) + ')');
/* ٩٨٦: التوازن الأبيض البارد (×٠٫٩٤ R، ×١٫٠٦ B) بياكل ~٣ درجات من دفء الغروب — الحدّ بقى ٢٠ */
ok(sunset[0] > sunset[2] + 20, 'الغروب دافي: R−B = ' + (sunset[0] - sunset[2]));
ok(lum(sunset) > 110, 'والغروب مش باهت: L=' + lum(sunset));

/* ---- ٥) الكود نفسه ---- */
ok(/vec3 base = mix\(uHor, uBaseZen, smoothstep\(0\.0, 0\.95, e\)\)/.test(src), 'الأفق بياخد لون الضباب (uHor) مش uBase الفاتح');
ok(!/vec3 base = mix\(uBase, uBaseZen, smoothstep/.test(src), 'الشكل القديم (uBase) اتشال');
ok(!/uHaze\.value\.copy\(p\.hor\)\.lerp\(_cOr\.setHex\(0xf0a050\), 0\.55\)/.test(src), 'الدفء الثابت ٠٫٥٥ في نص النهار اتشال');
ok(/const warmK = clamp\(1 - sd\.y \* 2\.6, 0, 1\);/.test(src), 'الدفء بيتحرّك مع منسوب الشمس بنفس منحنى الجدول');

console.log('');
console.log(fail ? ('HORIZON LUMINANCE FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('HORIZON LUMINANCE OK (' + pass + ' passed)'));
if (fail) process.exitCode = 1;
