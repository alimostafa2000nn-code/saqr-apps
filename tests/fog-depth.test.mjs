// حارس الضباب: لونه = لون أفق السما، ومداه أطول من cam.far، والجبال بتاخد ضباب
import { readFileSync } from 'node:fs';
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(!/0x93A6B5/.test(L), 'لون الضباب الثابت #93A6B5 اتشال');
ok(/haze\.copy\(atmU\.uBase\.value\)/.test(L), 'لون الضباب = أفق السما (atmU.uBase)');
/* ٩٨٥: الضباب بقى خطّي — Fog(near ٦٠، far ٤٢٠). FogExp2 كان بيضبّب من الصفر فحافة
   الشريط الجبلي بتوصل حادة. النسب تحت محسوبة من المعادلة الخطية نفسها. */
const nm = L.match(/const FOG_NEAR = (\d+), FOG_FAR = (\d+);/);
ok(!!nm, 'أرقام الضباب الخطّي موجودة (FOG_NEAR/FOG_FAR)');
if (nm) {
  const NEAR = +nm[1], FAR = +nm[2];
  const f = (x) => Math.round(Math.max(0, Math.min(1, (x - NEAR) / (FAR - NEAR))) * 100);
  ok(NEAR >= 40 && NEAR <= 90, 'الضباب بيبدأ عند ' + NEAR + 'م (مش من الصفر)');
  ok(FAR > 340 && FAR < 600, 'بينتهي عند ' + FAR + 'م — قبل حد القص ٦٠٠م');
  ok(/new THREE\.Fog\(haze\.getHex\(\), FOG_NEAR, FOG_FAR\)/.test(L), 'Fog خطّي بلون الأفق');
  ok(!/new THREE\.FogExp2\(haze/.test(L), 'مفيش FogExp2 تاني على نفس اللون');
  ok(f(280) >= 50 && f(280) <= 70, 'الحلقة الداخلية ٢٨٠م: ضباب ' + f(280) + '٪');
  ok(f(340) >= 70 && f(340) <= 88, 'الحلقة الخارجية ٣٤٠م: ضباب ' + f(340) + '٪');
  ok(f(600) >= 95, 'حد القص ٦٠٠م: ضباب ' + f(600) + '٪');
}
ok(/S\.scene\.fog\.near = FOG_NEAR; S\.scene\.fog\.far = FOG_FAR;/.test(L), 'المدى بيتطبق كل فريم');

/* 936: العقد اتغير بقرار علي: الضباب لونه أزرق فكان بيلوّن كل حاجة بعيدة؛
   الجبال بقت مستثناة من الضباب ولونها من باليتة الرمل. */
ok(/fog: true/.test(W), '٩٨٥: الجبال بتاخد الضباب (fog:true) — قرار الوالد');
ok(!/color: lay\.col, fog: false/.test(W), 'مفيش طبقة جبال معفية من الضباب');
console.log('');
console.log(fail === 0 ? 'FOG DEPTH OK (' + pass + ' passed)' : 'FOG DEPTH FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
