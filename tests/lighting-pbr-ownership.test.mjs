// ٩٠٩: بعد ٩٠٨ فضلت أنواع بيتطالب بيها الاتنين: الـPBR pass في world.js بيدّيها تكستشر PBR
// حقيقي، وlighting.js بتستبدله بكانفس 256 بلا تفاصيل — لأن SURF عندها ٩ أنواع منهم concrete
// وwood وstone وmetal وmud_brick وsand وpaving وdirt_road. النتيجة على الفريم: حيطة كريمي
// مسطحة من غير حبيبات ولا تظليل («كرتون مرسوم»). القاعدة: النوع اللي في PBR_FOR ملك الـPBR،
// وlighting بتملك بس اللي الـPBR مش بيملكه. التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const { PBR_FOR, FLAT_KINDS } = await import('../src/modules/world.js');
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

ok(/import\s*\{[^}]*pbrOwnsMesh[^}]*\}\s*from\s*'\.\/world\.js'/.test(src), 'lighting.js بتستورد pbrOwnsMesh من world.js');
ok(!/const\s+PBR_FOR\s*=/.test(src), 'مفيش تعريف تاني لـPBR_FOR جوه lighting.js');
ok(!/PBR_FOR\[rawKind\]/.test(src), 'lighting.js مش بتسأل على النوع لوحده');

const upRaw = fnBody(src, 'upgradeMesh');
const up = upRaw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
const guard = up.search(/pbrOwnsMesh\(m,/);
ok(guard > 0, 'upgradeMesh بتحرس بـpbrOwnsMesh (النوع + العضوية في قايمة الـPBR)');
const normAt = up.search(/normKind\(/);
ok(normAt > 0 && guard < normAt, 'الحارس قبل normKind (normKind هي اللي كانت بتمحي التمييز)');
const firstWrite = up.search(/m\.material\s*=\s*(mat|fallbackMat)/);
ok(firstWrite > 0 && guard < firstWrite, 'الحارس قبل أول كتابة على m.material');
ok(/const rawKind = m\.userData && m\.userData\.kind/.test(up), 'rawKind من m.userData.kind مباشرة');

const pbrOwns = (k) => !!(PBR_FOR[k] && FLAT_KINDS[k] == null);
const lightOwns = (k) => !(PBR_FOR[k]) && !(FLAT_KINDS[k] != null);
const all = new Set([...Object.keys(PBR_FOR), ...Object.keys(FLAT_KINDS)]);
const both = [...all].filter(k => pbrOwns(k) && lightOwns(k));
ok(both.length === 0, 'مفيش نوع ملك الاتنين (الملك المشترك: ' + (both.join(',') || 'مفيش') + ')');
for (const k of ['concrete', 'wood', 'stone', 'metal', 'mud_brick', 'sand', 'dirt_road', 'default']) {
  ok(pbrOwns(k), k + ': ملك الـPBR بعد القاعدة');
}
/* paving في SURF ومش في PBR_FOR — فبيفضل ملك lighting. ده الفرق بين القايمتين. */
ok(!PBR_FOR.paving, 'paving مش في PBR_FOR خالص (فمش ملك مشترك)');
ok(/FLAT_KINDS\[rawKind\]\s*!=\s*null/.test(up), 'حارس FLAT_KINDS لسه موجود');
ok(/userData\.kindOwned\)\s*return/.test(up), 'حارس kindOwned لسه موجود');

console.log('\n' + pass + ' نجح، ' + fail + ' فشل');
if (fail) process.exit(1);
