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
ok(build('p90') !== build('p90'), 'كل نداء بيرجّع كائن مستقل (الأب واحد في three.js)');
ok(build('p90').children.length === build('p90').children.length, 'نفس عدد الأجزاء في النداءين');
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
// build() عمرها ما ترمي — البوت بيتولّد في أول الماتش
let threw = false;
try { build('__nope__'); build(null); build(undefined); build('p90', { cat: 'melee' }); build('x', { cat: '__bad__' }); }
catch (e) { threw = true; console.log('THROW', e && e.message); }
ok(!threw, 'build() مش بترمي مع أي مدخل');
ok(build('__nope__').userData.wpnmesh && build('__nope__').userData.wpnmesh.parts >= 1, 'المدخل الغلط بيرجّع شكل صالح');
ok(!M.glbLoaded('p90'), 'p90 إجرائي (مفيش GLB)');
ok(M.glbKeyFor('famas') === 'aug', 'alias famas→aug');
ok(M.glbKeyFor('p90') === null, 'p90 ممنوع عليه GLB');
ok(M.glbKeyFor('akm') === 'akm', 'akm عنده ميش خاص');

const { registry: _reg2 } = await import('../src/shared.js');
ok(typeof _reg2.get('wpnmesh').build === 'function', 'build على الـMOD (bots.js:326 بيناديها بـget)');

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL WPNMESH TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);

// ٨٩٨: تطبيع مقياس الـGLB — الطول النهائي يتبع SPEC.L مش وحدات الملف
const mkFake = (x, y, z) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(x, y, z))); return g; };
const fSmall = M.normFactor('k_small', mkFake(0.02, 0.03, 0.12), 0.9);
ok(fSmall > 6 && fSmall < 9, 'ميش ٠.١٢م بيتكبّر لـ٠.٩م: ' + fSmall.toFixed(2));
const fBig = M.normFactor('k_big', mkFake(0.05, 0.10, 0.60), 0.9);
ok(fBig > 1.2 && fBig < 1.8, 'ميش ٠.٦٠م بيتظبط لـ٠.٩م: ' + fBig.toFixed(2));
const fPistol = M.normFactor('k_pistol', mkFake(0.02, 0.12, 0.20), 0.22);
ok(fPistol > 0.9 && fPistol < 1.3, 'المسدس هدفه ٠.٢٢م: ' + fPistol.toFixed(2));
ok(M.normFactor('k_small', mkFake(0.02, 0.03, 0.12), 0.9) === fSmall, 'المعامل متخزّن ومش بيتحسب كل مرة');
