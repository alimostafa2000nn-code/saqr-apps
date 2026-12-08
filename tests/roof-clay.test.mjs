// ٩٢٥: السقف لازم يبقى من عيلة الطين، مش من بالِت الحيطة.
// التيست مكتوب قبل التوصيل: الحراس اللي على interiors.js أحمر على الهيد الحالي.
// الفكرة اللي بيتحرّس عليها: البيت بياخد مادته round-robin من ٦ مواد، وواحد بس سقفه طوبي،
// فلو السقف قرا pal.roof يبقى ٥ بيوت من ٦ سقفهم فاتح — نفس المشكلة بالظبط بعد ما الوزن اتصلح.
import { readFileSync } from 'node:fs';
import { CLAY_ROOFS, clayPick, clayRoof, clayHash, blended, CLAY_TINT_MIN, CLAY_TINT_MAX } from '../src/modules/roofclay.js';
import { blendFor } from '../src/modules/tintweights.js';

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const src = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');

/* ---- ١) العيلة نفسها ---- */
ok(CLAY_ROOFS.length === 4, 'العيلة ٤ ألوان (' + CLAY_ROOFS.length + ')');
/* 934: العيلة اتفتّحت عشان الهدف المقاس على الشاشة (وسط السقف 153,108,80). الاختبار بقى
   بيقيس متوسط اللي اللاعب بيشوفه بدل ما يثبّت الستة عشرية — التثبيت بيكسر أي معايرة لون. */
const famAvg = [0, 1, 2].map(i => CLAY_ROOFS.reduce((s2, h) => s2 + (((h >> (16 - i * 8)) & 255)), 0) / CLAY_ROOFS.length);
const famShown = blended(famAvg.map(Math.round), 0.85);
/* 935: العيلة اتسحبت ٨٪ لتحت بأمر علي بعد بيكسل (187,136,82) اللي كان فوق السقف،
   فالهدف المعروض بقى ١٩٥,١٧٢,١٥٣ بدل ٢٠٩,١٨٤,١٦٣. الرقم مقاس من نفس الدالة، مش مثبت يدوي. */
const wantShown = [195, 172, 153];
const near = (a, b, tol) => Math.abs(a - b) <= tol;
ok(near(famShown[0], wantShown[0], 10) && near(famShown[1], wantShown[1], 10) && near(famShown[2], wantShown[2], 10),
  'متوسط العيلة المعروض قريب من الهدف ' + wantShown.join(',') + ': ' + famShown.join(','));
ok(new Set(CLAY_ROOFS).size === 4, 'الأربع درجات مختلفة عن بعض: ' + CLAY_ROOFS.map(hex).join(' '));

/* ---- ٢) حتمية: نفس البيت نفس اللون كل تحميل ---- */
const a1 = clayRoof(12.5, -40.25), a2 = clayRoof(12.5, -40.25);
ok(a1 === a2, 'نفس الإحداثيات = نفس اللون (' + hex(a1) + ')');
ok(clayPick(3, 7).idx === clayPick(3, 7).idx && clayPick(3, 7).tint === clayPick(3, 7).tint, 'الاختيار والدرجة حتميين');

/* ---- ٣) البلد مش لون واحد: ٤٠ بيت على شبكة واقعية ---- */
const houses = [];
for (let i = 0; i < 40; i++) {
  const x = -60 + ((i * 37) % 121) - 0.5;          // إحداثيات مش منظمة على شبكة، زي البلدة
  const z = -95 + ((i * 53) % 97) - 0.5;
  houses.push({ i, x, z, p: clayPick(x, z) });
}
const fam = new Set(houses.map(h => h.p.idx));
const share = [...fam].map(k => houses.filter(h => h.p.idx === k).length / houses.length);
ok(fam.size === 4, 'الأربع عائلات ظاهرة في ٤٠ بيت (' + fam.size + ')');
ok(Math.max(...share) < 0.55, 'مفيش عيلة واحدة بتاخد أكتر من ٥٥٪ من البيوت (أعلى ' + (Math.max(...share) * 100).toFixed(0) + '٪)');

const seen = new Set(houses.map(h => h.p.hex));
ok(seen.size >= 20, 'ألوان مميزة في ٤٠ بيت: ' + seen.size + ' (لو ٤ يبقى مفيش تفاوت)');

/* ---- ٤) التفاوت لازم يبان على ١٥٠ متر، مش في الداتا وبس ---- */
const w = blendFor('roof');
ok(w === 0.85, 'وزن السقف ٠٫٨٥ (نفس اللي في tintweights)');
const shown = houses.map(h => ({ h, rgb: blended(h.p.rgb, w) }));
const Ls = shown.map(s => lum(s.rgb));
const minL = Math.min(...Ls), maxL = Math.max(...Ls), spread = maxL - minL;
console.log('   اللمعان على الشاشة: أدنى ' + minL.toFixed(1) + ' أقصى ' + maxL.toFixed(1) + ' مدى ' + spread.toFixed(1));
const perFam = CLAY_ROOFS.map((_, k) => {
  const g = shown.filter(s => s.h.p.idx === k);
  return g.length ? { k, n: g.length, hex: hex(CLAY_ROOFS[k]), lo: Math.min(...g.map(s => lum(s.rgb))), hi: Math.max(...g.map(s => lum(s.rgb))) } : null;
}).filter(Boolean);
for (const f of perFam) console.log('   ' + f.hex + ' ×' + f.n + ' → لمعان ' + f.lo.toFixed(1) + '–' + f.hi.toFixed(1));
ok(spread >= 40, 'مدى اللمعان بين البيوت ≥ ٤٠ درجة (' + spread.toFixed(1) + ')');
ok(perFam.every(f => f.hi - f.lo >= 6), 'كل عائلة فيها تفاوت داخلي ≥ ٦ درجات (مش لون مسطح)');
/* 934: السقف اتفتّح لهدف مقاس (instance colour 0.64,0.46,0.35 خطي)، فالحد القديم 175 بقى
   أقل من الهدف نفسه. الحد الجديد 225 لسه ٣٠ درجة تحت الأبيض، وفوقه تكستشر البلاطة بيغمّق
   اللون على الشاشة — والبوابة الحقيقية هي البيكسل على الشاشة مش الرقم ده. */
ok(maxL <= 225, 'أفتح سقف لسه مش أبيض (' + maxL.toFixed(1) + ' ≤ 225)');
ok(minL >= 80, 'أغمق سقف مش أسود (' + minL.toFixed(1) + ')');
ok(CLAY_TINT_MIN < 1 && CLAY_TINT_MAX > 1, 'التفاوت حوالين الواحد مش كله غمق');

/* ---- ٥) التوصيل: السقف مايقراش بالِت الحيطة ---- */
ok(/clayRoof\(/.test(src), 'interiors.js بينادي clayRoof');
ok(/clayRoof\(b\.x/.test(src), 'الاختيار من إحداثيات البيت (b.x)');
ok(!/shade\(pal\.roof/.test(src), 'السقف مابقاش يقرا pal.roof (ده كان مصدر الخمس بيوت الفاتحة)');
ok(/roofCol = clayRoof\(/.test(src), 'roofCol نفسه هو لون الطين');
/* ٩٢٤ مع ٩٣٠: السقف نوعه roof_clay (قرار الوالد: الهوية باسم عيلة، roof_timber بعدين).
   اللي يهم مش وجود النوع ولا غيابه — اللي يهم إن الـPBR مش بيملكه، فمادة الباني تفضل.
   الاختبار ده كان بيتأكد من الشكل (من غير نوع) وبقى بيتأكد من الخاصية. */
const _W = await import('../src/modules/world.js');
const _k = (src.match(/make\(concArr, roofMat, 'roof', wallGeo(?:, '([a-z_]+)')?\)/) || [])[1] || null;
ok(_k === null || (_W.FLAT_KINDS[_k] != null && _W.PBR_FOR[_k] == null),
  'السقف مش مملوك للـPBR فمادته تفضل (' + (_k ? ('نوع ' + _k + ' في FLAT_KINDS ومش في PBR_FOR') : 'kindOwned') + ')');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nRED — ' + fail + ' فشل، ' + pass + ' نجح') : ('\nGREEN ' + pass + '/' + pass));
