// ٩٠٨: buildMat في lighting.js كان بيعمل color: 0xffffff + map وبيسيب vertexColors
// من غير ما يلمسها (false). الـbatcher بيحطّ تظليل التلامس في الفيرتكس، فكل ميش بيدخل
// lighting كان بيخسر تظليله → ألابيدو مسطّح = «شكل ورقي». وكمان المفتاح ما كانش فيه العلم،
// فميشين من نفس النوع وجيومتري مختلف بيتشاركوا مادة واحدة واللي يوصل الأول يكسب.
// التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const { geomHasColors } = await import('../src/modules/world.js');
const THREE = await import('three');
const { readFileSync } = await import('node:fs');
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

function fnBody(s, name) {
  const i = s.indexOf('function ' + name + '(');
  if (i < 0) return '';
  const j = s.indexOf('{', i);
  let d = 0;
  for (let k = j; k < s.length; k++) {
    if (s[k] === '{') d++;
    else if (s[k] === '}') { d--; if (!d) return s.slice(j, k + 1); }
  }
  return s.slice(j);
}

const bm = fnBody(src, 'buildMat'), mk = fnBody(src, 'matKeyOf'), mf = fnBody(src, 'matFor'), up = fnBody(src, 'upgradeMesh');

/* ١) نفس الدالة، مش تعريف تاني */
ok(/import\s*\{[^}]*geomHasColors[^}]*\}\s*from\s*'\.\/world\.js'/.test(src), 'lighting.js بتستورد geomHasColors من world.js');
ok(!/function\s+geomHasColors/.test(src), 'مفيش نسخة تانية من geomHasColors جوه lighting.js');

/* ٢) buildMat بتقرا العلم من متغير، مش true ولا false ثابتين */
ok(/mat\.vertexColors\s*=\s*!!vc/.test(bm), 'buildMat بتحطّ vertexColors من العلم (!!vc)');
ok(!/vertexColors\s*:\s*(true|false)/.test(bm), 'مفيش vertexColors ثابتة جوه buildMat');

/* ٣) العلم جزء من مفتاح الكاش */
ok(/function matKeyOf\([^)]*vc[^)]*\)/.test(src), 'matKeyOf بتاخد العلم كوسيط');
ok(/vc\s*\?\s*1\s*:\s*0/.test(mk), 'المفتاح فيه العلم (vc ? 1 : 0)');
ok(/matKeyOf\(kind, rep, tint, vc\)/.test(mf), 'matFor بتمرّر العلم لـmatKeyOf');
ok(/buildMat\([^)]*vc\)/.test(mf), 'matFor بتمرّر العلم لـbuildMat');

/* ٤) upgradeMesh بتقرا العلم من الجيومتري وتمرّره */
ok(/const vc = geomHasColors\(m\.geometry\)/.test(up), 'upgradeMesh بتحسب vc من m.geometry');
ok(/matFor\(kind, rep, surf, tint, vc\)/.test(up), 'upgradeMesh بتمرّر vc لـmatFor');
ok(/matKeyOf\(kind, rep, tint, vc\)/.test(up), 'upgradeMesh بتستخدم نفس المفتاح في فحص الكاش');

/* ٥) سلوك الدالة الحقيقية على جيومتري حقيقي */
const plain = new THREE.BoxGeometry(1, 1, 1);
const withCol = new THREE.BoxGeometry(1, 1, 1);
withCol.setAttribute('color', new THREE.Float32BufferAttribute([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 3));
ok(geomHasColors(plain) === false, 'جيومتري من غير ألوان → false');
ok(geomHasColors(withCol) === true, 'جيومتري فيه color attribute → true');

console.log('\n' + pass + ' نجح، ' + fail + ' فشل');
if (fail) process.exit(1);
