// ٨٩٤: وسخ عند قاعدة الحيطة — هوك shader على world-Y، مش تدرّج جوّه تكستشر بيتكرر كل ٢٫٨م
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
const mod = await import('../src/modules/world.js');
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const G = mod.GRIME;

// ١) الهوك بيلزق على الشيدر الحقيقي بتاع النسخة اللي عندنا (لو three غيّر أسماء الـincludes، هنا الأحمر)
const lam = mod.grimePatch(THREE.ShaderLib.lambert.vertexShader, THREE.ShaderLib.lambert.fragmentShader);
ok(!!lam, 'الشيدر Lambert اتلزق عليه الهوك');
ok(!!lam && lam.v.includes('vGrimeY = (modelMatrix * vec4(transformed, 1.0)).y'), 'الفيرتكس بيطلع world-Y الحقيقي');
ok(!!lam && /diffuseColor\.rgb \*=/.test(lam.f), 'الغمقان بيتضرب في الألبييدو قبل النور (مش بعد آخر اللون)');
const ph = mod.grimePatch(THREE.ShaderLib.physical.vertexShader, THREE.ShaderLib.physical.fragmentShader);
ok(!!ph, 'نفس الهوك بيلزق على شيدر physical (مسار PBR)');

// ٢) بيفشل مقفول: لو الأنكور مش موجود مفيش لزق صامت
ok(mod.grimePatch('', '') === null, 'شيدر فاضي بيرجّع null (مش بيلزق نص ناقص)');
ok(mod.grimePatch(THREE.ShaderLib.lambert.vertexShader, 'void main(){}') === null, 'شيدر من غير الأنكور بيرجّع null');

// ٣) الحساب: نفس معادلة الـGLSL بالظبط
const clamp01 = v => Math.min(1, Math.max(0, v));
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// قيمة المضاعف = mix(1, mix(dark, 1, gk), vf)
const mult = (y, nAbs) => { const gk = sstep(G.y0, G.y1, y); const vf = 1 - sstep(G.nLo, G.nHi, nAbs); const base = G.dark + (1 - G.dark) * gk; return 1 + (base - 1) * vf; };
ok(Math.abs(mult(0, 0) - 0.72) < 1e-9, 'عند الأرض على وش رأسي: ×٠٫٧٢ (مقيس ' + mult(0, 0).toFixed(4) + ')');
ok(Math.abs(mult(1.2, 0) - 1.0) < 1e-9, 'عند ١٫٢م: ×١٫٠ (مقيس ' + mult(1.2, 0).toFixed(4) + ')');
ok(Math.abs(mult(0.6, 0) - 0.86) < 1e-6, 'في نص الحزام ٠٫٦م: ×٠٫٨٦ — نص smoothstep بالظبط (مقيس ' + mult(0.6, 0).toFixed(4) + ')');
ok(mult(0.3, 0) > mult(0.0, 0) && mult(0.9, 0) > mult(0.3, 0), 'التدرّج طالع لفوق (أفتح كل ما تطلع)');
ok(Math.abs(mult(0, 1) - 1.0) < 1e-9, 'الوش الأفقي (سطح/أرضية) مش بياخد وسخ خالص: ×١٫٠');
ok(mult(2.5, 0) === 1, 'فوق ١٫٢م مفيش لمسة');

// ٤) الأرقام اللي في الـGLSL هي نفسها اللي في GRIME (مفيش رقم مكتوب بالإيد مرتين)
ok(!!lam && lam.f.includes('smoothstep(0.00, 1.20, vGrimeY)') && lam.f.includes('mix(0.72, 1.0, gk)'), 'الأرقام في الـGLSL مولّدة من GRIME');

// ٥) التوصيل: الميش المدمج (Lambert) ونسخة PBR الاتنين بيتنده عليهم، والأنواع محدودة
ok(/if \(GRIME_KINDS\[kind\]\) grimeHook\(lam\);/.test(src), 'ماتيريال الميش المدمج بياخد الهوك');
ok(/FLAT_KINDS\[kind\] != null\s*\n\s*\? new THREE\.MeshLambertMaterial/.test(src) && !/GRIME_KINDS\[kind\][^\n]*glass/.test(src), 'الفتحات (glass/door_wood) مش من GRIME_KINDS — الوسخ على الحيطة بس');
ok(/if \(GRIME_KINDS\[k\] && !\(m\.userData && m\.userData\.ground\)\) grimeHook\(bm\);/.test(src), 'نسخة PBR بتاخد الهوك، والأرض مستثناة');
ok(mod.GRIME_KINDS.mud_brick && mod.GRIME_KINDS.concrete && mod.GRIME_KINDS.stone && !mod.GRIME_KINDS.sand && !mod.GRIME_KINDS.paving, 'الأنواع: جص/خرسانة/حجر بس — مش رمل ولا بلاط');

// ٦) الهوك نفسه (مش الدالة بس): شيدر وهمي بيتغيّر فعلًا
const m = new THREE.MeshLambertMaterial({ vertexColors: true });
mod.grimeHook(m);
ok(m.userData.grime === true, 'userData.grime علامة إن الماتيريال متهوك');
const sh = { vertexShader: THREE.ShaderLib.lambert.vertexShader, fragmentShader: THREE.ShaderLib.lambert.fragmentShader };
m.onBeforeCompile(sh);
ok(sh.vertexShader.includes('vGrimeY =') && sh.fragmentShader.includes('diffuseColor.rgb *='), 'onBeforeCompile بيعدّل الشيدر الفعلي');

console.log(fail ? ('WALL GRIME FAILED ' + fail) : ('WALL GRIME OK (' + pass + ' passed)'));
process.exitCode = fail ? 1 : 0;
