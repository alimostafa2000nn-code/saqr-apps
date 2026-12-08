// حارس الضباب: لونه = لون أفق السما، ومداه أطول من cam.far، والجبال بتاخد ضباب
import { readFileSync } from 'node:fs';
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(!/0x93A6B5/.test(L), 'لون الضباب الثابت #93A6B5 اتشال');
ok(/haze\.copy\(atmU\.uBase\.value\)/.test(L), 'لون الضباب = أفق السما (atmU.uBase)');
const d = L.match(/const FAR = (\d+), NEAR = (\d+)/);
ok(!!d, 'المدى معرّف');
if (d) {
  const far = +d[1], near = +d[2];
  ok(far < 600, 'far الضباب أقصر من cam.far=600 عشان حد القص يبقى مغطّى ١٠٠٪: ' + far);
  ok(far >= 480, 'far مش قصير لدرجة إن البلدة تختفي: ' + far);
  ok((600 - near) / (far - near) >= 1, 'التغطية عند ٦٠٠م = ' + Math.round((600 - near) / (far - near) * 100) + '٪');
  ok(near >= 40, 'near مش قريب زيادة: ' + near);
}
ok(/S\.scene\.fog\.near = NEAR; S\.scene\.fog\.far = FAR/.test(L), 'القيم بتتطبق على الضباب');
ok(/color: lay\.col, fog: true/.test(W), 'طبقات الجبال بقت بتاخد ضباب');
ok(!/color: lay\.col, fog: false/.test(W), 'fog:false اتشال من الجبال');
console.log('');
console.log(fail === 0 ? 'FOG DEPTH OK (' + pass + ' passed)' : 'FOG DEPTH FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
