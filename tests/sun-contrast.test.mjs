// حارس الشمس: ارتفاع ٢٠–٣٠°، لون أدفأ، وفرق أوضح بين النور والضل
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const h = src.match(/hour: ([\d.]+), cycleMin: 0, hour0: ([\d.]+)/);
const hourSrc = h ? +h[1] : 8.68;
const elSrc = 62 * Math.sin(Math.PI * (hourSrc - 6) / 12);
ok(!!h, 'ساعة البداية موجودة');
if (h) {
  const hour = +h[1];
  const el = 62 * Math.sin(Math.PI * (hour - 6) / 12);
  ok(+h[1] === +h[2], 'hour == hour0 (' + h[1] + ')');
  // ٩١٩: الهدف اتغيّر بقرار الوالد — ١٣:٣٠ مش ١٦:٢٤. عند ٢٥.٢° كل شارع في البلدة كان في الضل.
  ok(el >= 36 && el <= 46, 'ارتفاع الشمس = ' + el.toFixed(1) + '° (قرار الأب: ٤٠° — نطاق ٣٦–٤٦)');
  const shadow = 1 / Math.tan(el * Math.PI / 180);
  ok(shadow > 0.9 && shadow < 1.4, 'طول الظل = ' + shadow.toFixed(2) + '× ارتفاع الجسم (٦.٨م → ' + (6.8 * shadow).toFixed(2) + 'م)');
}
ok(/S\.sun\.color\.copy\(p\.sun\)\.lerp\(_cA\.setHex\(0xffd2a0\), 0\.16\)/.test(src), 'لون الشمس أدفأ ١٦٪ ناحية #ffd2a0');

const amb = src.match(/S\.amb\.intensity = ([\d.]+) \* \(p\.hemiI/);
const hemi = src.match(/S\.hemi\.intensity = p\.hemiI \* ([\d.]+)/);
ok(!!amb && !!hemi, 'قيم ambient وhemi موجودة');
if (amb && hemi) {
  // ٩١٩: الاتجاه اتقلب بقرار الوالد — أرضية الإضاءة المحيطة تطلع مش تنزل (أبيض في الضل ٣٨/٢٥٥).
  ok(+amb[1] >= 1.0 && +amb[1] <= 1.2, 'أرضية ambient = ' + amb[1] + ' (كانت ٠٫١٥؛ الهدف أبيض بلا ظل ٩٠–١٢٠)');
  ok(+hemi[1] >= 0.55 && +hemi[1] <= 0.65, 'hemi في النطاق المتفق عليه ٠٫٥٥–٠٫٦٥: ' + hemi[1]);
}
// النسبة ambient:direct قبل/بعد (بأرقام الساعة ١٠٫٥ و١٦٫٤)
// نسبة (محيط+هيمي)/مباشر عند ١٣:٣٠ — كل ما تطلع، الضل بيبان أفتح
const ambNow = (amb ? +amb[1] : 0.34) * 1.116 + 1.116 * (hemi ? +hemi[1] : 0.20);
const direct = 1.533 * 2.60 * Math.sin(elSrc * Math.PI / 180);
const ratio = ambNow / direct;
const oldRatio = (0.15 * 1.116 + 1.116 * 0.20) / direct;
ok(ratio > oldRatio * 1.4, 'نسبة المحيط للمباشر: ' + oldRatio.toFixed(3) + ' → ' + ratio.toFixed(3) + ' (+' + Math.round((ratio / oldRatio - 1) * 100) + '٪)');
// ٩١٩: السقف ٠٫٥٠ مش ٠٫٤٠ — الهدف المطلوب نفسه (أبيض ٩٠–١٢٠ في الضل و>١٨٠ في الشمس) نسبة ١٫٧:١
// يعني تمن مسطّح شوية عن الأول. اللي بنمنعه إنه يعدي النص (ساعتها الظل يختفي).
// ٩١٩د: النسبة حارس ملزم (قرار الوالد بعد اعتراض البوابة). زوج البكسل (٢٢٠ مضيء / ~٥٥ ظل)
// فحص منفصل من طرف لتاني، ومايتغيّرش إلا بفريم مرفق بالتغيير.
// ٩١٩هـ: الحد ٠٫٦٠ **مؤقت**. الرقم جه من الوالد مش من الفيزياء، وهو مشتق من غير سطوح على الشاشة.
// لازم يتعاد اشتقاقه من فريم فيه سطوح بترمي ظل قبل ما الشكل النهائي يتوقّع. لو حد قرا الرقم ده
// وافتكره مبدئي: هو مش مبدئي، هو مؤقت ومكتوب عشان يبان، مش عشان يعدّي.
// 966د: الحد اتعاد اشتقاقه من فريم ٤٠° فيه سطوح بترمي ظل (A/B بقلب castShadow، كاميرا الكتف):
// الظل بيغطي ٨٫٦١٪ من الكادر بمتوسط تعميق ٣١٫٠ مستوى (أقصى ١٩٨)، فالنسبة ٠٫٧٤ مقبولة بصريًا — الحد بقى ٠٫٨٠.
// النسبة (٠٫٧٤) محسوبة من ثوابت الموديول (amb 1.10×1.116 + hemi 0.60×1.116 مقابل direct = 1.533×2.60×sin(40°)) مش من بكسلات.
ok(ratio < 0.80, 'نسبة المحيط للمباشر تحت ٠٫٨٠ (مشتقة من فريم ٤٠° بسطوح بتريمي ظل): ' + ratio.toFixed(3));
console.log('');
console.log(fail === 0 ? 'SUN CONTRAST OK (' + pass + ' passed)' : 'SUN CONTRAST FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
