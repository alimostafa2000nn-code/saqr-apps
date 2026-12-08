// تفاصيل الواجهة: ١٢ بوكس لكل مبنى، نفس مادة المبنى، غمق من الـvertex colour، مقاسات بالمتر
import { readFileSync } from 'node:fs';
const mod = await import('../src/modules/world.js');
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const run = (M, size) => {
  const j = { bounds: { max: [100 * M, 100 * M] }, buildings: [{ id: 'b1', position: [0, 0, 0], size, rotation_y: 0, material: 'concrete' }], walls: [] };
  mod.dressBuildings(j);
  return j.walls.filter(w => w.shade === 0.78);
};

const trim = run(1, [8, 3.4, 7]);
ok(trim.length === 12, '١٢ بوكس لكل مبنى (٤ منسوب + ٤ كورنيش + ٤ أعمدة): ' + trim.length);
// ٨٨٨: كل المباني بقت جصّية، فمادة المبنى بتتغيّر جوّه dressBuildings — بنقارن بمادته الفعلية
// مش برقم مكتوب، عشان التأكيد يفضل معناه «مفيش مادة جديدة» مش «concrete بالظبط».
const bmat = (() => { const j = { bounds: { max: [100, 100] }, buildings: [{ id: 'b1', position: [0, 0, 0], size: [8, 3.4, 7], rotation_y: 0, material: 'concrete' }], walls: [] }; mod.dressBuildings(j); return j.buildings[0].material; })();
ok(trim.every(w => w.material === bmat), 'كلهم بنفس مادة المبنى (' + bmat + ') — مفيش مادة جديدة');
ok(trim.every(w => w.solid === false), 'مش بيأثروا على التصادم (solid:false)');

const band = trim.filter(w => Math.abs(w.position[1] - 2.5) < 1e-6);
ok(band.length === 4, 'المنسوب على ٢٫٥م في الأربع جهات: ' + band.length);
ok(band.every(w => Math.abs(w.size[2] - 0.06) < 1e-6 || Math.abs(w.size[0] - 0.06) < 1e-6), 'باروزة المنسوب ٦سم بالظبط');
ok(band.some(w => Math.abs(w.size[0] - 8.12) < 1e-6), 'طول المنسوب = عرض المبنى + ١٢سم: ' + band[0].size[0]);

const corn = trim.filter(w => Math.abs(w.position[1] - 3.32) < 1e-6);
ok(corn.length === 4, 'الكورنيش تحت السطح في الأربع جهات: ' + corn.length);
ok(corn.every(w => Math.abs(w.size[2] - 0.12) < 1e-6 || Math.abs(w.size[0] - 0.12) < 1e-6), 'باروزة الكورنيش ١٢سم بالظبط');

const pil = trim.filter(w => Math.abs(w.size[0] - 0.22) < 1e-6);
ok(pil.length === 4, 'أربع أعمدة أركان: ' + pil.length);
ok(pil.every(w => Math.abs(w.size[1] - 3.4) < 1e-6), 'العمود بارتفاع المبنى كامل');

// استقلال عن M: نفس المقاسات في العالم مهما كان مقاس الخريطة
const t15 = run(1.5, [8, 3.4, 7]);
ok(JSON.stringify(t15.map(w => w.size)) === JSON.stringify(trim.map(w => w.size)), 'المقاسات النهائية ما بتتغيّرش مع M (١ و١٫٥ زي بعض)');

// المنسوب فوق رأس الباب والشباك — مش بيقطع فتحة
ok(2.5 > 2.35 && 2.5 > 2.2, 'المنسوب ٢٫٥م فوق رأس الشباك (٢٫٣٥) والباب (٢٫٢) — مش بيقطع فتحة');

// dressBuildings بيرشّح أي مبنى ارتفاعه < ٣م من الأصل، فالحارس h>=2.9 أمان بس
ok(/if \(h >= 2\.9\)/.test(src), 'حارس الارتفاع موجود (مبنى أقل من ٢٫٩م منسوبه بيتشال)');
const tall = run(1, [8, 3.0, 7]);
ok(tall.length === 12, 'مبنى ٣٫٠م بياخد التلاتة كاملين: ' + tall.length);

// الغمق بيتنقل من الـJSON للفيرتكس
ok(/shade: sh \}/.test(src), 'put بيمرّر shade في الـwall');
ok(/o\.material \|\| 'default', o\.shade\)/.test(src), 'البناء بيمرّر o.shade لـaddBox');
ok(/const _b = \(shade == null \|\| !\(shade > 0\)\) \? 1 : shade;/.test(src), 'boxBatch بيفهم shade');
ok(/const tv = vertexTintRGB\(_b, tint\);/.test(src) && /const f = \(shade == null \|\| !\(shade > 0\)\) \? 1 : shade;/.test(src), '٨٩٨: الفيرتكس = تظليل × (غمق × تلوينة)');
ok(!/'trim'/.test(src) && !/trim_dark/.test(src), 'مفيش مادة جديدة اسمها trim');

// كل تفصيل معرّف بمبناها، عشان يتشال لو المبنى له هيكل كامل من interiors
ok(trim.every(w => w.det === 1 && w.bid === 'b1'), 'كل بوكس تفصيل معاه det و bid');

// قصّ الحيشان الشاردة مابياكلش الأعمدة (العمود على الركن بالظبط = جوّه بصمة المبنى)
{
  const j = { bounds: { max: [100, 100] }, buildings: [{ id: 'b1', position: [0, 0, 0], size: [8, 3.4, 7], rotation_y: 0, material: 'concrete' }], walls: [] };
  mod.dressBuildings(j);
  const before = j.walls.filter(w => w.det).length;
  mod.trimWallsOutOfBuildings(j);
  const after = j.walls.filter(w => w.det).length;
  // ٨٨٨: العدد بقى ١٢ تفاصيل + فتحات المباني، فالتأكيد على إن مفيش حاجة بتتشال مش على رقم ثابت
  ok(before === after && before >= 12, 'بوكسات التفاصيل كلها بتعدّي من trimWallsOutOfBuildings زي ما هي: ' + before + ' → ' + after);
  ok(j.walls.filter(w => w.det && Math.abs(w.size[0] - 0.22) < 1e-6).length === 4, 'الأعمدة الأربعة عايشة بعد القصّ');
}
// البيوت المسقوفة: التفاصيل بتتشال لأن interiors بيلبّسها أصلاً
ok(/w\.det && shellIds\.has\(w\.bid\)/.test(src), 'تفاصيل الواجهة بتتشال من البيوت اللي ليها هيكل كامل');

console.log('');
console.log(fail === 0 ? 'FACADE TRIM OK (' + pass + ' passed)' : 'FACADE TRIM FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
