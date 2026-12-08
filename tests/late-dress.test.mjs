// ٩١١: pass الـPBR شغال **مرة واحدة** جوه pbrProbe().then. أي ميش بيتدفع في worldMeshes بعد
// اللفّة دي (أبواب interiors بتبني على MAP_LOADED، العربيات، اللوت) ما بيتلبّسش أبداً — وده
// اللي ساب ٥٦ ميش خشب بلا map. الإصلاح: دالة تلبيس واحدة (dressMeshPBR) اللي بيستخدمها الـpass
// الأول **و** التلبيس المتأخر، ومُحَكَمة بـuserData.pbrDressed عشان ما تتلبّسش مرتين.
// التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const world = await import('../src/modules/world.js');
const THREE = await import('three');
const { readFileSync } = await import('node:fs');
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ١) الدوال موجودة ومصدّرة */
for (const fn of ['needsPbrDress', 'dressMeshPBR', 'dressLateMeshes']) {
  ok(typeof world[fn] === 'function', 'world.js بتصدّر ' + fn);
}

const mesh = (kind) => ({
  isMesh: true, name: '', userData: kind ? { kind } : {},
  geometry: new THREE.BoxGeometry(1, 2.3, 0.09),
  material: new THREE.MeshLambertMaterial({ color: 0x8a5f36 }),
});

if (typeof world.dressMeshPBR === 'function' && typeof world.needsPbrDress === 'function') {
  const door = mesh('wood');
  const list = [door];
  ok(world.needsPbrDress(door, list) === true, 'باب خشب جوه القايمة محتاج تلبيس');

  const nm = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const first = world.dressMeshPBR(door, list, nm);
  ok(first === true, 'التلبيس الأول نجح');
  ok(door.material !== null && door.material.type === 'MeshStandardMaterial', 'الباب بقى Standard (مش لون مسطّح)');
  ok(door.userData.pbrDressed === true, 'العلم pbrDressed اتكتب');
  const afterFirst = door.material;

  /* ٢) الشرط الأول: ما يتلبّسش مرتين */
  ok(world.needsPbrDress(door, list) === false, 'بعد التلبيس مش محتاج تلبيس تاني');
  const second = world.dressMeshPBR(door, list, new THREE.MeshStandardMaterial({ color: 0xff0000 }));
  ok(second === false, 'التلبيس التاني رجع false');
  ok(door.material === afterFirst, 'نفس كائن المادة — مفيش طبقة تانية فوقها');
  ok(door.material.color.getHex() !== 0xff0000, 'المادة التانية ما اتكتبتش (مفيش تلبيس مزدوج)');

  /* ٣) بره القايمة أو نوع مسطّح: ما يتلبّسش */
  const outside = mesh('wood');
  ok(world.dressMeshPBR(outside, [], nm) === false, 'ميش بره قايمة الـPBR ما بيتلبّسش');
  const flat = mesh('awning_wood');
  ok(world.dressMeshPBR(flat, [flat], nm) === false, 'نوع مسطّح مقصود ما بيتلبّسش');

  /* ٤) dressLateMeshes بيلفّ على القايمة ويعدّ اللي اتلبّس */
  const a = mesh('wood'), b = mesh('metal'), c = mesh('awning_wood');
  const n = world.dressLateMeshes([a, b, c]);
  ok(n === 0, 'من غير خامات PBR محمّلة dressLateMeshes بيرجع ٠ (مش بيكسر)');
}

/* ٥) الـpass الأول والتلبيس المتأخر بيستخدموا نفس الدالة — مفيش نسخة تانية من الجسم */
const i = src.indexOf('pbrProbe().then');
const block = src.slice(i, src.indexOf('}).catch(', i));
ok(/dressMeshPBR\(/.test(block), 'حلقة الـPBR الأولانية بتنادي dressMeshPBR (مش نسخة من الجسم)');
ok((src.match(/m\.material = bm/g) || []).length === 1, 'جسم التلبيس مكتوب مرة واحدة بس في الملف');
ok(/on\(EV\.MAP_LOADED/.test(src) && /dressLateMeshes\(/.test(src), 'فيه هوك MAP_LOADED بينادي dressLateMeshes (الميشات اللي بتوصل متأخر)');

console.log('\n' + pass + ' نجح، ' + fail + ' فشل');
if (fail) process.exit(1);
