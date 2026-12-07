// اختبارات ميش السلاح الإجرائي — node tests/wpnmesh.test.mjs
import * as THREE from 'three';
const M = await import('../src/modules/wpnmesh.js');
const { build, meshIdFor, SPEC } = M;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const size = g => { const b = new THREE.Box3().setFromObject(g); return b.getSize(new THREE.Vector3()); };

const p90 = build('p90'), mosin = build('mosin'), p92 = build('p92');
ok(p90.children.length >= 6, 'P90 ميش متعدد الأجزاء: ' + p90.children.length);
ok(size(p90).z > 0.35 && size(p90).z < 0.75, 'طول P90 في المدى: ' + size(p90).z.toFixed(2));
ok(size(mosin).z > 1.0, 'الموسين أطول من المتر: ' + size(mosin).z.toFixed(2));
ok(size(p92).z < 0.35, 'المسدس قصير: ' + size(p92).z.toFixed(2));
ok(size(mosin).z - size(p90).z > 0.5, 'فرق واضح بين السنايبر والـSMG');
ok(build('p90') === p90, 'الكاش بيرجّع نفس الكائن');
ok(build('p90', { clone: true }) !== p90, 'clone بيرجّع كائن جديد');
ok(meshIdFor('xyz123', 'lmg') === 'm249', 'سلاح مش معروف بياخد شكل فئته');
let bad = 0, tiny = 0;
for (const id of Object.keys(SPEC)) {
  const g = build(id);
  const s = size(g);
  if (!isFinite(s.x) || !isFinite(s.y) || !isFinite(s.z)) bad++;
  if (g.children.length < 4) tiny++;
  g.children.forEach(c => { if (!isFinite(c.position.x + c.position.y + c.position.z)) bad++; });
}
ok(bad === 0, 'كل الأشكال أرقامها سليمة (' + Object.keys(SPEC).length + ' شكل)');
ok(tiny === 0, 'كل شكل فيه ٤ أجزاء على الأقل');
ok(p90.userData.muzzle && p90.userData.muzzle.z < 0, 'نقطة الفوّهة قدام على -Z');
console.log(fail ? '\n' + fail + ' FAILED' : '\nALL WPNMESH TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
