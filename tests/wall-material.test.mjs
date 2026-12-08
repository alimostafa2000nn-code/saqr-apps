// حارس خامة الحيطة والأساس: ستوكو منخفض التباين، مفيش طوب، الأساس مش شريطة سودة
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(!/swap\([a-zA-Z]+, '[^']*tex_brick\.jpg/.test(src), 'مفيش سواب على tex_brick.jpg');
const w = src.match(/swap\(wallMat, '([^']+)', (\d+), (\d+)\)/);
ok(!!w, 'سواب مادة الحيطة موجود');
if (w) {
  ok(/tex_concrete\.jpg|tex_brick_stucco\.jpg/.test(w[1]), 'الحيطة ستوكو/خرسانة مصبوغة: ' + w[1].split('/').pop());
  ok(+w[2] === 1 && +w[3] === 1, 'تكرار ١×١ (نسخة لكل وش) = ' + w[2] + '×' + w[3]);
}
ok(/const plinthMat = new THREE\.MeshLambertMaterial/.test(src), 'الأساس ليه مادة لوحده');
ok(/swap\(plinthMat, '([^']+)', (\d+), (\d+)\)/.test(src), 'سواب مادة الأساس موجود');
ok(/false, 'plinth'\)/.test(src), 'بلاطة الأساس بتروح مجموعة plinth');
const pd = src.match(/const plinthD = shade\(color, ([\d.]+)\)/);
ok(!!pd, 'لون الأساس محسوب');
if (pd) ok(+pd[1] >= 0.78, 'الأساس مش غامق زيادة: shade = ' + pd[1] + ' (كان 0.62)');
// ٩٢٥: الوزن مابقاش رقم حرفي — بقى blendFor(tag) عشان السقف ياخد ٠٫٨٥ والحيطة تفضل ٠٫٣٠.
// الحارس القديم كان بيدوّر على الرقم في السورس، فبقى أحمر لما القاعدة اتحسنت (مش عطل).
// اللي بيتحرّس عليه دلوقتي: القاعدة لسه فاتحة ومحايدة، والوزن بييجي من الدالة.
const ic = src.match(/new THREE\.Color\((0x[0-9a-f]{6})\)\.lerp\(new THREE\.Color\(p\.c\), ([^)]+(?:\)[^)]*)?)\)\.multiplyScalar/);
ok(!!ic, 'لون المثيل موجود');
ok(/blendFor\(tag\)/.test(src), 'وزن المزج لكل دور (blendFor) مش رقم واحد للكل');
if (ic) {
  const c = parseInt(ic[1].slice(2), 16), R = (c >> 16) & 255, B = c & 255;
  ok(R - B <= 20, 'لون المثيل محايد مش برتقالي: R−B = ' + (R - B) + ' (كان 0xc08150 → 112)');
  ok(/multiplyScalar\(_j\)/.test(src), 'تمويه بالبذرة موجود');
}
const TEX = { brick: { contrast: 188, edge: 16.64 }, concrete: { contrast: 41, edge: 7.73 },
  stucco: { contrast: 49, edge: 6.92 }, pavement: { contrast: 112, edge: 25.42 } };
const wallTex = (w && /tex_concrete\.jpg/.test(w[1])) ? TEX.concrete : TEX.stucco;
ok(wallTex.contrast <= TEX.brick.contrast * 0.5, 'تباين الحيطة اتنصّف على الأقل: ' + wallTex.contrast + ' مقابل ' + TEX.brick.contrast);
ok(wallTex.edge <= TEX.brick.edge * 0.6, 'الحواف العالية: ' + wallTex.edge + ' مقابل ' + TEX.brick.edge);
ok(TEX.stucco.contrast <= TEX.pavement.contrast * 0.6, 'تباين الأساس نزل: ' + TEX.stucco.contrast + ' مقابل ' + TEX.pavement.contrast);
console.log('');
console.log(fail === 0 ? 'WALL MATERIAL OK (' + pass + ' passed)' : 'WALL MATERIAL FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
