// ٩٠٢: الأشرطة السودة اللي في مشهد السبان — ٢٣ صندوق ٢٤ رأس على ارتفاع ١٫١٢–١٫٢٨م،
// كل واحد بمادة MeshStandardMaterial خاصة بيه وvertexColors: true، ومفيش color attribute.
// السبب: pass الـPBR في world.js بيعمل clone للمادة ويحطّ vertexColors = true على العمى لكل ميش
// في worldMeshes — والميش المفرد (ساتر economy.deployCover: BoxGeometry ٢٫٢×١٫١×٠٫٥) مالوش ألوان.
// الشيدر بيقري الأتربيوت الغايب (٠٬٠٬٠) فالألابيدو = تكستشر × صفر = أسود.
// التيست بيقيس الفرق بالأرقام وبيمسك الرجوع: لو حد رجّع true على العمى بيبقى أحمر.
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import * as W from '../src/modules/world.js';

const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/* ---- ١) الجارد نفسه على جيومتري حقيقي ---- */
const bare = new THREE.BoxGeometry(2.2, 1.1, 0.5);      // نفس ساتر deployCover بالظبط
ok(bare.getAttribute('position').count === 24, 'الساتر ٢٤ رأس (نفس اللي المسح لقاه): ' + bare.getAttribute('position').count);
ok(bare.getAttribute('color') === undefined, 'الساتر مالوش color attribute');
ok(W.geomHasColors(bare) === false, 'geomHasColors(ساتر بلا ألوان) = false');

const painted = new THREE.BoxGeometry(2.2, 1.1, 0.5);
painted.setAttribute('color', new THREE.BufferAttribute(new Float32Array(24 * 3).fill(1), 3));
ok(W.geomHasColors(painted) === true, 'geomHasColors(نفس الصندوق + ألوان) = true');

ok(W.geomHasColors(null) === false, 'geomHasColors(null) = false — ما بترميش');
ok(W.geomHasColors({}) === false, 'geomHasColors({}) = false — ما بترميش');

/* ---- ٢) الميش المدمج من push: عنده ألوان (world.js:342) ---- */
const merged = new THREE.BoxGeometry(1, 1, 1);
merged.setAttribute('color', new THREE.BufferAttribute(new Float32Array(24 * 3).fill(1), 3));   // نفس اللي push بيعمله
ok(W.geomHasColors(merged) === true, 'الميش المدمج بعد push عندهلألوان → vertexColors بيفضل true (مفيش تراجع)');

/* ---- ٣) الفرق بالأرقام: الألابيدو قبل وبعد ---- */
// خامة الرمل في PBR_FOR: tint 0xffffff، يعني عامل ١٫٠ خطي. الألابيدو = متوسط التكستشر × التلوينة × عامل الرأس.
const sandTint = new THREE.Color(0xffffff);              // = (1,1,1) خطي
/* مقيس مش مفترض: www/textures/pbr/ground_color.jpg، ٥١٢×٥١٢، كل قناة بتتحوّل من sRGB لخطي
   (EOTF: c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4) وبعدين المتوسط على كل البيكسلات.
   المتوسط الخطي [0.3307, 0.2571, 0.1565]، واللومينانس الخطي 0.2655.
   (متوسط sRGB للعرض 0.6098/0.5435/0.4314 — لو حسبت بيه بتغلط ٢٫٣×، لأن الشيدر بيشتغل خطي.) */
const texMean = 0.2655;                                   // لومينانس خطي مقيس من الملف
// الشيدر: عامل الرأس = ٠ لو vertexColors مفعّلة والأتربيوت غايب (بيقري ٠٬٠٬٠)، وغير كده ١.
const vFactor = (vc) => (vc && !bare.getAttribute('color')) ? 0 : 1;
const factorOld = vFactor(true);                          // الكود القديم: true على العمى → ٠
const factorNew = vFactor(W.geomHasColors(bare));         // الكود الجديد: الجارد بيرجّع false → ١
ok(factorOld === 0 && factorNew === 1, 'عامل الرأس: قبل ' + factorOld + '، بعد ' + factorNew);
const albedoOld = [sandTint.r, sandTint.g, sandTint.b].map(v => v * texMean * factorOld);
const albedoNew = [sandTint.r, sandTint.g, sandTint.b].map(v => v * texMean * factorNew);
const LOld = lum(albedoOld), LNew = lum(albedoNew);
ok(LOld === 0, 'قبل: ألابيدو الساتر = ٠ بالظبط (أسود) — L = ' + LOld.toFixed(3));
ok(Math.abs(LNew - 0.2655) < 1e-4, 'بعد: ألابيدو الساتر = متوسط التكستشر المقيس (0.2655 خطي) — L = ' + LNew.toFixed(4));
ok(LNew / Math.max(LOld, 1e-6) > 100, 'الفرق مش نسبة صغيرة: من ٠ لـ' + LNew.toFixed(4) + ' (النسبة > ١٠٠×)');

/* ---- ٤) الربط في الكود: الجارد مستخدم، مش موجود كلام ---- */
ok(/bm\.vertexColors\s*=\s*geomHasColors\(m\.geometry\)/.test(src), 'السطر بقى bm.vertexColors = geomHasColors(m.geometry)');
/* ٩٠٢ب (البوّابة): الحارس على مقطع pass الـPBR مش على الملف كله — تعليق بيقتبس السطر القديم
   (`bm.vertexColors = true`) مكانش المفروض يفشّل الحارس. */
const passStart = src.indexOf('pbrProbe().then'), passEnd = src.indexOf('if (bm.normalScale)');
const passSrc = (passStart >= 0 && passEnd > passStart) ? src.slice(passStart, passEnd) : '';
ok(passSrc.length > 0, 'مقطع pass الـPBR اتقرأ (' + passSrc.length + ' حرف)');
ok(!/bm\.vertexColors\s*=\s*true/.test(passSrc), 'جوه pass الـPBR مفيش bm.vertexColors = true على العمى (المقطع مش الملف)');
ok((src.match(/geomHasColors/g) || []).length >= 2, 'geomHasColors معرّفة ومستخدمة في world.js');

/* ---- ٥) نفس الفئة: ميشات مفردة تانية بتتبعت لـworldMeshes بنوع PBR ---- */
// ميشات مفردة بتتبعت لـworldMeshes بنوع في PBR_FOR — البحث بالنص مش برقم سطر
// (رقم السطر بيتحرك مع أي تعديل فوقه، والتيست ما ينفعش يفشل عشان كده).
const singles = [
  ['src/modules/economy.js', /new THREE\.BoxGeometry\(2\.2, 1\.1, 0\.5\)[\s\S]{0,300}?userData\.kind = 'sand'/, 'deployCover: BoxGeometry(2.2, 1.1, 0.5) + kind sand'],
  ['src/modules/interiors.js', /new THREE\.BoxGeometry\(DOOR - 0\.12, 2\.52, 0\.09\)/, 'باب: BoxGeometry(DOOR-0.12, 2.52, 0.09)'],
];
for (const [f, re, label] of singles) {
  const txt = readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  ok(re.test(txt), label + ' — BoxGeometry مباشر بلا ألوان، الجارد بيغطّيه');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
if (fail) process.exitCode = 1;
