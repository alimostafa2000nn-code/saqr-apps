// ٨٩٦: الشرايط السودة عند الأرض — بلاطة الأساس (interiors) + مظلة الباب (world) + لوح السور الوحيد (worldart)
import { readFileSync } from 'node:fs';
const I = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
const W = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
const A = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
const mod = await import('../src/modules/world.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---- ١) بلاطة الأساس: مادة فيها vertexColors على جيومتري من غير color attribute = ألابيدو × صفر ---- */
const vcMats = [...I.matchAll(/const (\w+) = new THREE\.MeshLambertMaterial\(\{([^}]*vertexColors: true[^}]*)\}/g)].map(m => m[1]);
ok(vcMats.length >= 1, 'فيه مواد بـvertexColors: ' + JSON.stringify(vcMats));
/* ٩٠٧: make() بقى بياخد وسيط خامس (النوع) — النمط القديم كان بيقف عند ٤ وسايب نداءات
   زي make(slabsArr, slabMat, 'slab', null, 'concrete') من غير ما يشوفها، فالعدد نزل لـ٥. */
const makeCalls = [...I.matchAll(/const (im\w+) = make\((\w+), (\w+), '(\w+)'(?:, (\w+|null))?(?:, '\w+')?\);/g)];
ok(makeCalls.length >= 8, 'عدد ميشات interiors المقروءة: ' + makeCalls.length);
const bad = makeCalls.filter(c => vcMats.includes(c[3]) && !c[5]);
ok(bad.length === 0, 'كل ميش مادته vertexColors ليه جيومتري بلون: ' + (bad.length ? JSON.stringify(bad.map(b => b[1])) : 'مفيش ولا واحد'));
ok(/const imPl = make\(plinthArr, plinthMat, 'plinth', wallGeo\)/.test(I), 'بلاطة الأساس بقت على wallGeo (شايل اللون)');
ok(/wallGeo\.setAttribute\('color', new THREE\.Float32BufferAttribute\(ca, 3\)\)/.test(I), 'wallGeo فعلاً فيه color attribute');
ok(!/const imPl = make\(plinthArr, plinthMat, 'plinth'\);/.test(I), 'الشكل القديم (بوكس من غير لون) اتشال');

/* ---- ٢) مظلة الباب: كانت خشب متوسطه (٨٩,٥١,١٩) فبتقرا سودة في ظلها ---- */
const lum = (c) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
const F = mod.FLAT_KINDS;
ok(F.awning_wood === 0x8A6A45, 'awning_wood = 0x8A6A45');
const aw = [0x8A, 0x6A, 0x45], oldWood = [89, 51, 19];
console.log('   المظلة: خشب ' + JSON.stringify(oldWood) + ' L=' + lum(oldWood) + ' → ' + JSON.stringify(aw) + ' L=' + lum(aw));
ok(lum(aw) > lum(oldWood) * 1.6, 'المظلة أفتح بأكتر من ١٫٦× (' + lum(oldWood) + ' → ' + lum(aw) + ')');
ok(/S\(0\.68\), 'awning_wood'\)/.test(W), 'المظلة بقت نوع awning_wood');

/* ---- ٣) لوح السور الوحيد: كان بيترمي على ٠٫٢٥–٠٫٥٥م فبيبان مايل على الهوا ---- */
ok(!/put\(S\.sets\.fence, x \+ Math\.cos\(ry2\) \* q \* 1\.6, rr\(\.25, \.55\)/.test(A), 'الرمي العشوائي على ارتفاع اتشال');
ok(/put\(S\.sets\.fence, runx, 0\.475 \* sy2 - 0\.05, runz, ry2 \+ rr\(-0\.08, 0\.08\), sx2, sy2, 1, 0xa89a86\)/.test(A), 'اللوح بيتحسب قاعدته على الأرض');
const PANEL_H = 0.95;
let worstBottom = -9, gapMax = 0;
for (const sy of [0.55, 0.75, 0.95]) {
  const cy = 0.475 * sy - 0.05, bottom = cy - (PANEL_H * sy) / 2;
  worstBottom = Math.max(worstBottom, bottom);
}
for (const sx of [0.85, 1.0]) gapMax = Math.max(gapMax, 2.2 * 0.96 * sx - 2.2 * sx);
ok(worstBottom <= 0 && worstBottom > -0.06, 'قاعدة اللوح مدفونة ٥سم في الأرض بالظبط (أسوأ حالة ' + worstBottom.toFixed(3) + 'م)');
ok(gapMax <= 0, 'الألواح متلاصقة أو متداخلة، مفيش فراغ (أسوأ فرق ' + gapMax.toFixed(2) + 'م)');

console.log('');
console.log(fail ? ('BASE BAND FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('BASE BAND OK (' + pass + ' passed)'));
if (fail) process.exitCode = 1;
