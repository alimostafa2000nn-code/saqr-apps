// ٩٠٨: pass الـPBR في world.js بيعتبر أنواع FLAT_KINDS مسطّحة مقصودة وبيتخطاها (world.js:2743).
// lighting.js ما كانتش عارفة القاعدة دي: rescan() بيدفع كل ctx.worldMeshes، وupgradeMesh
// بيحوّل أي نوع مش في SURF لـ'default' ويحطّ matFor('default') — مادة واحدة مشتركة، لون أبيض
// على كانفس حجري باهت. النتيجة: المظلة (awning_wood، بنّي 0x8A6A45) والزجاج وباب الخشب
// كانوا بيطلعوا كريمي. التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const { FLAT_KINDS } = await import('../src/modules/world.js');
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

/* ١) الثابت نفسه: المظلة بنّي مسطّح، والزجاج وباب الخشب كمان */
ok(FLAT_KINDS.awning_wood === 0x8A6A45, 'FLAT_KINDS.awning_wood = 0x8A6A45 (بنّي المظلة)');
ok(FLAT_KINDS.glass != null && FLAT_KINDS.door_wood != null, 'الزجاج وباب الخشب في FLAT_KINDS');

/* ٢) lighting بتستورد نفس التعريف — مش نسخة تانية من الفكرة */
ok(/import\s*\{[^}]*FLAT_KINDS[^}]*\}\s*from\s*'\.\/world\.js'/.test(src), 'lighting.js بتستورد FLAT_KINDS من world.js');
ok(!/const\s+FLAT_KINDS\s*=/.test(src), 'مفيش تعريف تاني لـFLAT_KINDS جوه lighting.js');

/* ٣) upgradeMesh بتحترم القاعدة، والقرار قبل أي كتابة على المادة */
const upRaw = fnBody(src, 'upgradeMesh');
const up = upRaw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');   // من غير تعليقات
ok(!!up, 'upgradeMesh موجودة');
const guard = up.search(/rawKind\s*&&\s*FLAT_KINDS\[rawKind\]\s*!=\s*null/);
ok(guard > 0, 'upgradeMesh فيها حارس FLAT_KINDS على النوع الخام (قبل normKind)');
const firstWrite = up.search(/m\.material\s*=\s*(mat|fallbackMat)/);
ok(firstWrite > 0 && guard < firstWrite, 'الحارس قبل أول كتابة على m.material');

/* ٤) والخروج الصريح للمادة المكتوبة */
ok(/userData\.kindOwned\)\s*return/.test(up), 'upgradeMesh بتحترم kindOwned (مادة مكتوبة من موقع النداء)');
ok(!/userData\.batched/.test(up), 'مفيش استثناء batched — القاعدة على النوع مش على إنه مدمج');

/* ٥) الحارس بيغطي كل نوع في FLAT_KINDS: مفيش اسم متحايل عليه */
for (const k of Object.keys(FLAT_KINDS)) {
  ok(up.includes('FLAT_KINDS[rawKind] != null'), 'النوع ' + k + ' بيعدّي على نفس الحارس (مش اسم مخصوص)');
}

console.log('\n' + pass + ' نجح، ' + fail + ' فشل');
if (fail) process.exit(1);
