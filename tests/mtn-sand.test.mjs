// ٩٣٦: جبال الأفق لازم تقرا صحراوي (رمل دافي) مش موف/بنفسجي.
// السبب اللي اتقاس: ألوان الطبقات كانت أزرق (0x5582A0/0x688DA6/0x7A9CB0) والضباب لونه #749bc6
// فالبعيد كان بيتحول موف. الاختبار ده بيقيس اللون نفسه (R−B) مش نص السورس.
import { readFileSync } from 'node:fs';
const P = process.env.WORLDART || new URL('../src/modules/worldart.js', import.meta.url);
const src = readFileSync(P, 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const m = src.match(/export const MTN_LAYERS = \[([\s\S]*?)\];/);
ok(!!m, 'MTN_LAYERS موجودة');
const body = m ? m[1] : '';
const cols = [...body.matchAll(/col: (0x[0-9A-Fa-f]{6})/g)].map(x => parseInt(x[1].slice(2), 16));
ok(cols.length === 3, '٣ طبقات: ' + cols.length);
const rgb = cols.map(c => [(c >> 16) & 255, (c >> 8) & 255, c & 255]);
rgb.forEach((c, i) => {
  const d = c[0] - c[2];
  ok(d >= 25, 'طبقة ' + i + ': دافية (R−B = ' + d + '، لازم ≥ ٢٥) — [' + c.join(',') + ']');
  ok(c[0] >= c[1] && c[1] >= c[2], 'طبقة ' + i + ': ترتيب رمل (R ≥ G ≥ B)');
});
const lum = rgb.map(c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
ok(lum[0] < lum[1] && lum[1] < lum[2], 'الهوا: القريب أغمق من البعيد (' + lum.map(v => v.toFixed(0)).join(' < ') + ')');
ok(lum[2] - lum[0] >= 20, 'فرق الإضاءة بين القريب والبعيد باين: ' + (lum[2] - lum[0]).toFixed(0));
// مادة الجبال لازم متبقاش مربوطة بالضباب الأزرق
ok(/new THREE\.MeshBasicMaterial\(\{ color: lay\.col, fog: false/.test(src), 'الجبال مش بتاخد الضباب الأزرق (fog: false) — الضباب #749bc6');
ok(!/fog: true, side: THREE\.DoubleSide, depthWrite: false, transparent: true, opacity: 1, vertexColors: true/.test(src), 'مفيش رجوع للضباب على الجبال');
console.log('');
console.log(fail ? 'MTN SAND FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'MTN SAND OK (' + pass + ')');
if (fail) process.exitCode = 1;
