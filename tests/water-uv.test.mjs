// UV الميّة لكل صندوق: بلاطة مربعة على أي مقاس
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(/export function waterMat\(w, d\)/.test(src), 'waterMat بتاخد المقاس');
ok(/const rx = Math\.max\(1, Math\.round\(W \/ 3\.0\)\)/.test(src), 'التكرار الأفقي = العرض / ٣م');
ok(/ry = Math\.max\(1, Math\.round\(D \/ 3\.0\)\)/.test(src), 'التكرار الرأسي = العمق / ٣م');
ok(!/t\.repeat\.set\(67, 18\)/.test(src), 'الرقم الثابت ٦٧×١٨ اتشال');
ok(/waterMat\(g\.size && g\.size\[0\]/.test(src), 'مسار الأرض بيمرّر مقاس الصندوق');
ok(/const _want = waterMat\(w, d\)/.test(src), 'مسار المسح بيشتق المقاس من هندسة الميش');
ok(/for \(const _k in \(S\.waterMats/.test(src), 'كل مواد الميّة بتتحرك مش واحدة');
const cases = [[200,55],[120,40],[400,60],[60,60],[1000,40]];
let worst = 0;
for (const [W,D] of cases) {
  const rx = Math.max(1, Math.round(W/3)), ry = Math.max(1, Math.round(D/3));
  const tw = W/rx, td = D/ry, r = Math.max(tw/td, td/tw);
  worst = Math.max(worst, r);
  console.log('   ' + W + '×' + D + 'م → repeat ' + rx + '×' + ry + ' → بلاطة ' + tw.toFixed(2) + '×' + td.toFixed(2) + 'م (شد ' + r.toFixed(2) + ':١)');
}
ok(worst < 1.12, 'أسوأ شد على كل المقاسات = ' + worst.toFixed(2) + ':١ (كان ٢١:١ قبل ٨٦١، وبلا رقم ثابت بعدها)');
// قبل: نفس التكرار ٦٧×١٨ على المقاسات دي
const before = cases.map(([W,D]) => { const tw=W/67, td=D/18; return Math.max(tw/td, td/tw); });
console.log('   أسوأ شد قبل ٨٧١ (٦٧×١٨ ثابت) = ' + Math.max(...before).toFixed(2) + ':١');
ok(Math.max(...before) > 2, 'الوضع القديم كان بيشد لحد ' + Math.max(...before).toFixed(2) + ':١ على نفس المقاسات');
console.log('');
console.log(fail === 0 ? 'WATER UV OK (' + pass + ' passed)' : 'WATER UV FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
