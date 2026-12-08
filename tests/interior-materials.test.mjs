// ٩٠٧: كل ميشات interiors كانت بتتلبّس نوع 'concrete' (interiors.js:1265) من غير ما حد يختار،
// وpass الـPBR في world.js بيلقط أي ميش نوعه في PBR_FOR ويستبدل مادته. النتيجة: لمبة الإضاءة
// (MeshBasicMaterial مش بتتأثر بنور) بقت خرسانة Standard، وبلاطة الأساس خسرت ستوكو ٨٩٦،
// والإطار خسر تكستشر الرصيف، والبلاط خسر بلاطه. التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const { PBR_FOR } = await import('../src/modules/world.js');
const { readFileSync } = await import('node:fs');
const src = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* نفس شرط pass الـPBR بالظبط: نوع في PBR_FOR → المادة بتتستبدل. غير كده → الميش بيحتفظ بمادته. */
const replaced = (k) => !!(k && PBR_FOR[k]);

/* النوع اللي كل موقع لازم يطلبه — كله من PBR_FOR نفسه، مفيش اسم مخترع */
const EXPECT = {
  wall: 'concrete',        // حيطة داخلية — خرسانة
  slab: 'concrete',        // بلاطة سقف — خرسانة
  tile: null,              // ٩٠٨: البلاط بيرجع لكانفسه — الترويبة هي الشكل المقصود
  wood: 'wood',            // خشب
  crate: 'wood',
  lamp: null,              // MeshBasicMaterial بتاع إضاءة — مادته المكتوبة، ممنوع تتستبدل
  plinth: null,            // ستوكو ٨٩٦ — لازم يفضل
  trim: null,              // تكستشر رصيف
  gwin: null,
  glass: null,
};

/* استخراج نداءات make() من المصدر: make(arr, material, 'tag', [geo], [kind]) */
const sites = {};
for (const m of src.matchAll(/const (im\w+) = make\((.*?)\);/g)) {
  const args = m[2].split(',').map(a => a.trim());
  const tag = (args[2] || '').replace(/['"]/g, '');
  const raw = args[4];
  const kind = (!raw || raw === 'null') ? null : raw.replace(/['"]/g, '');
  sites[tag] = { varName: m[1], kind, raw: m[0] };
}

console.log('الموقع    النوع المطلوب     النوع المطلوب في الكود   مادته بتتستبدل؟');
for (const [tag, want] of Object.entries(EXPECT)) {
  const s = sites[tag];
  if (!s) { ok(false, 'الموقع ' + tag + ' مش موجود في المصدر'); continue; }
  console.log(tag.padEnd(9) + String(want).padEnd(18) + String(s.kind).padEnd(24) + (replaced(s.kind) ? 'أيوة' : 'لأ'));
  ok(s.kind === want, tag + ': نوعه ' + (s.kind === null ? 'من غير نوع (بمادته)' : "'" + s.kind + "'") + ' — المطلوب ' + (want === null ? 'من غير نوع' : "'" + want + "'"));
}

/* أي نوع مستخدم لازم يكون موجود فعلًا في PBR_FOR — ممنوع اختراع اسم */
for (const [tag, want] of Object.entries(EXPECT)) {
  if (want === null) continue;
  ok(!!PBR_FOR[want], tag + ": النوع '" + want + "' موجود في PBR_FOR (" + Object.keys(PBR_FOR).length + ' نوع)');
}

/* اللمبة والبلاطة والإطار: مادتهم المكتوبة لازم تفضل */
for (const tag of ['lamp', 'plinth', 'trim', 'tile']) {
  const k = sites[tag] && sites[tag].kind;
  ok(!replaced(k), tag + ': pass الـPBR مش هيستبدل مادته (' + (k === null ? 'من غير نوع' : k) + ')');
}

/* الباج نفسه: الختم الأعمى */
ok(!/im\.userData\.kind = 'concrete';/.test(src), 'مفيش ختم concrete أعمى على كل ميش في make()');

/* in_slab: الرقمين اللي بيتأكدوا من إصلاح الكورنيش (vis-902) */
const slabKind = sites.slab && sites.slab.kind;
ok(replaced(slabKind), 'in_slab نوعه concrete → pass الـPBR بيستبدل مادته (Standard + تكستشر)');
ok(/const geo = new THREE\.BoxGeometry\(1, 1, 1\);/.test(src), 'جيومتري البلاطة بوكس عادي من غير color attribute → الجارد بيحطلها vertexColors false');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nINTERIOR MATERIALS FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('\nINTERIOR MATERIALS OK (' + pass + ' passed)'));
