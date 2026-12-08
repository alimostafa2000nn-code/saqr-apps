// ٩٣٦: تكستشر الحيطة ممدود على المباني الكبيرة. البوكس وحدة والـUV ٠..١ والتكرار ١×١،
// فحيطة ٣٠م بتاخد بلاطة واحدة. الاختبار بيقيس مقياس الـUV اللي بيتحسب من مقاس الوش.
import { readFileSync } from 'node:fs';
import { boxUvSpan, WALL_TILE_M, BOX_UV_GLSL, applyBoxUvScale } from '../src/modules/walluv.js';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// وش أمامي (±z) على حيطة ٣٠×٦ → ١٠ بلاطات عرضًا و٢ طولًا
const front = boxUvSpan(30, 6, 0.4, 0, 0, 1, 3);
ok(Math.abs(front[0] - 10) < 1e-9 && Math.abs(front[1] - 2) < 1e-9, 'حيطة ٣٠×٦: ' + front[0].toFixed(2) + '×' + front[1].toFixed(2) + ' بلاطة');
// وش جانبي (±x) بيمد u على العمق
const side = boxUvSpan(30, 6, 0.4, 1, 0, 0, 3);
ok(side[0] < 0.2 && Math.abs(side[1] - 2) < 1e-9, 'الوش الجانبي بيمد u على العمق: ' + side[0].toFixed(3));
// حيطة صغيرة ٣×٣ = بلاطة واحدة (نفس كثافة البيت الصغير)
const small = boxUvSpan(3, 3, 0.3, 0, 0, 1, 3);
ok(Math.abs(small[0] - 1) < 1e-9 && Math.abs(small[1] - 1) < 1e-9, 'حيطة ٣م = بلاطة واحدة');
// الكثافة ثابتة: نفس المساحة = نفس عدد البلاطات مهما كان حجم المبنى
const a = boxUvSpan(30, 6, 0.4, 0, 0, 1, 3), b = boxUvSpan(6, 6, 0.4, 0, 0, 1, 3);
ok(Math.abs((a[0] / a[1]) / (30 / 6) - 1) < 1e-9, 'نسبة البلاطات = نسبة أبعاد الوش');
ok(WALL_TILE_M >= 2 && WALL_TILE_M <= 4, 'متر لكل بلاطة في المدى المعقول: ' + WALL_TILE_M);

// الشيدر: نفس قاعدة boxUvSpan
ok(/_wn\.x > 0\.5 \? _ws\.z : _ws\.x/.test(BOX_UV_GLSL), 'GLSL: الوش ±x بيمد u على z');
ok(/_wn\.y > 0\.5 \? _ws\.z : _ws\.y/.test(BOX_UV_GLSL), 'GLSL: الوش ±y بيمد u على z');
ok(/length\(instanceMatrix\[0\]\.xyz\)/.test(BOX_UV_GLSL), 'GLSL بيقرا مقياس المثيل');
// الدالة بتحقن الشيدر فعلاً (سلوك مش نص)
const mat = { onBeforeCompile: null };
applyBoxUvScale(mat, 3);
const fake = { uniforms: {}, vertexShader: '#include <common>\n#include <uv_vertex>' };
mat.onBeforeCompile(fake);
ok(fake.uniforms.uWallTile && fake.uniforms.uWallTile.value === 3, 'uniform uWallTile اتظبط على ٣');
ok(fake.vertexShader.includes('uWallTile') && fake.vertexShader.includes('instanceMatrix'), 'الشيدر اتعدّل: فيه uWallTile ومقياس المثيل');
ok(fake.vertexShader.indexOf('vUv = uv') > fake.vertexShader.indexOf('#include <uv_vertex>'), 'التحجيم بعد uv_vertex');

// التوصيل في interiors.js
const I = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
ok(/applyBoxUvScale\(wallMat\)/.test(I), 'interiors.js بيطبّق المقياس على مادة الحيطة');
ok(/applyBoxUvScale\(plinthMat\)/.test(I), 'وعلى مادة الأساس');
console.log('');
console.log(fail ? 'WALL UV FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'WALL UV OK (' + pass + ')');
if (fail) process.exitCode = 1;
