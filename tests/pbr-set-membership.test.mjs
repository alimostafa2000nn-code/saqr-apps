// ٩١٠: حارس ٩٠٩ كان بيسأل على النوع لوحده، فالـ١٢ ميش اللي نوعهم من أنواع الـPBR بس
// **مش في worldMeshes** (٣ default، ٤ metal، ٢ stone، ٣ foliage) وقعوا في الفراغ: الـPBR
// مش بيوصلهم (مش في قايمته) وlighting بقت بتسيبهم (النوع ملك الـPBR) — ففضلوا على مادة
// الباني المسطحة من غير تكستشر. القاعدة الصح: الملك بيتحدد بعضوية الميش في نفس القايمة اللي
// pass الـPBR بيلفّ عليها، مش بالنوع لوحده — والقاعدة نفسها تتستورد من مكان واحد.
// التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const world = await import('../src/modules/world.js');
const { readFileSync } = await import('node:fs');
const wsrc = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
const lsrc = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ١) القاعدة معرّفة في مكان واحد ومستوردة */
ok(typeof world.pbrOwnsKind === 'function', 'world.js بتصدّر pbrOwnsKind');
ok(typeof world.pbrOwnsMesh === 'function', 'world.js بتصدّر pbrOwnsMesh');
ok(/import\s*\{[^}]*pbrOwnsMesh[^}]*\}\s*from\s*'\.\/world\.js'/.test(lsrc), 'lighting.js بتستورد pbrOwnsMesh من world.js');
ok(!/PBR_FOR\[rawKind\]/.test(lsrc), 'lighting.js مبقيتش تسأل على النوع لوحده');

/* ٢) سلوك القاعدة: العضوية في القايمة هي الفاصل */
const mk = (kind) => ({ isMesh: true, userData: kind ? { kind } : {}, material: { color: {} } });
if (typeof world.pbrOwnsMesh === 'function') {
  const inside = mk('concrete'), outside = mk('concrete');
  ok(world.pbrOwnsMesh(inside, [inside]) === true, 'concrete جوه قايمة الـPBR → ملك الـPBR');
  ok(world.pbrOwnsMesh(outside, [inside]) === false, 'concrete بره القايمة → مش ملك الـPBR (lighting لازم تديله)');
  ok(world.pbrOwnsMesh(mk('awning_wood'), [mk('awning_wood')]) === false, 'awning_wood مسطّح مقصود → مش ملك الـPBR');
  ok(world.pbrOwnsMesh(mk(null), []) === false, 'ميش بلا نوع → مش ملك الـPBR');
  ok(world.pbrOwnsMesh(null, []) === false, 'null آمن');
} else {
  ok(false, 'pbrOwnsMesh مش موجودة — باقي الفحوص مستحيلة');
}
if (typeof world.pbrOwnsKind === 'function') {
  ok(world.pbrOwnsKind('concrete') === true, 'pbrOwnsKind(concrete) = true');
  ok(world.pbrOwnsKind('paving') === false, 'pbrOwnsKind(paving) = false (مش في PBR_FOR)');
  ok(world.pbrOwnsKind('awning_wood') === false, 'pbrOwnsKind(awning_wood) = false (FLAT_KINDS)');
} else {
  ok(false, 'pbrOwnsKind مش موجودة');
}

/* ٣) الـpass نفسه بيستخدم نفس القاعدة، مش نسخة منها */
/* ٩١١: الحلقة بقت بتنادي دالة التلبيس المشتركة، والقاعدة جواها (needsPbrDress → pbrOwnsMesh) */
const i = wsrc.indexOf('pbrProbe().then');
const loop = wsrc.slice(i, wsrc.indexOf('}).catch(', i));
ok(/dressMeshPBR\(m, ctx\.worldMeshes\)/.test(loop), 'حلقة الـPBR بتستخدم دالة التلبيس المشتركة dressMeshPBR');
ok(/return pbrOwnsMesh\(m, list\);/.test(wsrc), 'needsPbrDress بتحكم بـpbrOwnsMesh (قاعدة واحدة)');

console.log('\n' + pass + ' نجح، ' + fail + ' فشل');
if (fail) process.exit(1);
