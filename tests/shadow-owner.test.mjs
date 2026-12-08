// ٩١٩: للـshadow bias مالك واحد. كان في مالكين (main.js عند الإنشاء + lighting.applyQuality)
// فالقراءة بتاعة نفس الهيد بتطلع رقمين: -٠.٠٠٠٦/٠.٠٢ أو -٠.٠٠٠٣٥/٠.٠٣٥ حسب مين نفّذ آخر مرة.
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const light = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const code = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const mainCode = code(main), lightCode = code(light);
ok(!/shadow\.bias\s*=/.test(mainCode), 'main.js مابيكتبش shadow.bias');
ok(!/shadow\.normalBias\s*=/.test(mainCode), 'main.js مابيكتبش shadow.normalBias');
ok(/sun\.shadow\.bias = /.test(lightCode), 'lighting.js هو اللي بيكتب bias');
ok(/sun\.shadow\.normalBias = \+\(texel \* 1\.5\)\.toFixed\(3\)/.test(lightCode), 'normalBias مشتق من مقاس التكسيل');
// ٩٦٦: المقام بقى مقاس الماب الفعلي (sun.shadow.mapSize.x) — الماب كانت ١٠٢٤ والـbias على ٢٠٤٨
ok(/const texel = \(2 \* S\.shadowExt\) \/ _msz/.test(lightCode), 'texel = (2×المدى)/حجم الخريطة الفعلي');
ok(/S\.shadowExt = q === 'low' \? 60 : 90/.test(lightCode), 'المدى ±٩٠ على mid/high و±٦٠ على low');
// الحساب: ٢٠٤٨ على ±٩٠ = ٠.٠٨٨م/تكسيل، و١٠٢٤ على ±٦٠ = ٠.١١٧م/تكسيل
const t1 = (2 * 90) / 2048, t2 = (2 * 60) / 1024;
ok(Math.abs(t1 - 0.0879) < 0.001, 'mid/high: ' + t1.toFixed(3) + 'م/تكسيل');
ok(Math.abs(t2 - 0.1172) < 0.001, 'low: ' + t2.toFixed(3) + 'م/تكسيل (كان ٠.١٧٦)');
ok(t2 < 0.176, 'low اتحسّن من ٠.١٧٦ لـ' + t2.toFixed(3) + 'م/تكسيل');
console.log('');
console.log(fail === 0 ? 'SHADOW OWNER OK (' + pass + ' passed)' : 'SHADOW OWNER FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
