// حارس الضباب: لونه = لون أفق السما، ومداه أطول من cam.far، والجبال بتاخد ضباب
import { readFileSync } from 'node:fs';
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(!/0x93A6B5/.test(L), 'لون الضباب الثابت #93A6B5 اتشال');
ok(/haze\.copy\(atmU\.uBase\.value\)/.test(L), 'لون الضباب = أفق السما (atmU.uBase)');
const dm = L.match(/const FOG_D = ([\d.]+)/);
ok(!!dm, 'كثافة الضباب ثابت واحد');
if (dm) {
  const D = +dm[1];
  const f = (x) => Math.round((1 - Math.exp(-(D * x) * (D * x))) * 100);
  ok(!/new THREE\.Fog\(/.test(L), 'مفيش Fog خطي — نظام ضباب واحد بس');
  ok(/isFogExp2/.test(L), 'بيوحّد على FogExp2');
  ok(f(280) >= 45 && f(280) <= 65, 'الحلقة الداخلية ٢٨٠م: ضباب ' + f(280) + '٪');
  ok(f(340) >= 60 && f(340) <= 78, 'الحلقة الخارجية ٣٤٠م: ضباب ' + f(340) + '٪');
  ok(f(600) >= 95, 'حد القص ٦٠٠م: ضباب ' + f(600) + '٪');
}
ok(/S\.scene\.fog\.density = FOG_D/.test(L), 'الكثافة بتتطبق كل فريم');
/* 936: العقد اتغير بقرار علي: الضباب لونه أزرق فكان بيلوّن كل حاجة بعيدة؛
   الجبال بقت مستثناة من الضباب ولونها من باليتة الرمل. */
ok(/fog: false/.test(W), 'الجبال مستثناة من الضباب (fog:false) — العقد الجديد');
ok(!/fog: true/.test(W), 'مفيش طبقة جبال بتاخد ضباب');
console.log('');
console.log(fail === 0 ? 'FOG DEPTH OK (' + pass + ' passed)' : 'FOG DEPTH FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
