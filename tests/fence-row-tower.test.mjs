// ٨٩٩: صف سور قصير بدل اللوح الواحد + دعامات وقوائم درابزين لبرج المراقبة
import { readFileSync } from 'node:fs';
const A = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
const W = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---- ١) السور ---- */
ok(!/else put\(S\.sets\.fence, x, 0\.48, zz, rr\(0, 3\.14\)\);/.test(A), 'اللوح الواحد العشوائي (577) اتشال');
ok(!/if \(roll < 0\.30\) put\(S\.sets\.fence, x, 0\.48, zz/.test(A), 'نفس السطر في فرع المزرعة (579) اتغيّر');
const runs = [...A.matchAll(/fenceRun\(x, zz, [^,]+, ([^)]+)\)/g)];
ok(runs.length === 2, 'الاتنين بيستخدموا fenceRun: ' + runs.length);
const SPACING = 2.112, PANEL_W = 2.2, PANEL_H = 0.95, CY = 0.475 - 0.05;
ok(/k \* 2\.112/.test(A), 'التباعد ٢٫١١٢م = 2.2×0.96');
const gap = SPACING - PANEL_W, bottom = CY - PANEL_H / 2;
console.log('   الفرجة بين لوحين: ' + gap.toFixed(3) + 'م (تراكب ' + Math.abs(gap * 100).toFixed(1) + 'سم)، قاعدة اللوح: ' + bottom.toFixed(3) + 'م');
ok(Math.abs(gap) < 0.12, 'الألواح متلاصقة أو متراكبة شوية مش سايبة فرجة (' + gap.toFixed(3) + ')');
ok(bottom <= 0 && bottom > -0.08, 'القاعدة مدفونة في الأرض (أسوأ حالة ' + bottom.toFixed(3) + 'م)');
ok(/2 \+ Math\.floor\(R\.r\(\) \* 2\)/.test(A), 'طول الصف ٢–٣ ألواح');

/* ---- ٢) برج المراقبة: دعامات ---- */
const decks = [...W.matchAll(/deck\((-?[\d.]+), (-?[\d.]+), ([\d.]+), ([\d.]+), ([\d.]+), '(\w+)'\);/g)].map(m => ({ x: +m[1], z: +m[2], w: +m[3], d: +m[4], y: +m[5], mat: m[6] }));
const legs = [...W.matchAll(/deckLegs\((-?[\d.]+), (-?[\d.]+), ([\d.]+), ([\d.]+), ([\d.]+), '(\w+)'\);/g)].map(m => ({ x: +m[1], z: +m[2], w: +m[3], d: +m[4], y: +m[5] }));
ok(legs.length === 2 && decks.length >= 2, 'دعامات على البلاطتين المرتفعتين في خريطة الوادي: ' + legs.length + '/' + decks.length);
for (const L of legs) {
  const D = decks.find(d => d.x === L.x && d.z === L.z);
  ok(!!D, 'الدعامات على نفس بلاطة (' + L.x + ',' + L.z + ')');
  if (!D) continue;
  const h = L.y - 0.28;
  console.log('   بلاطة (' + L.x + ',' + L.z + ') على ' + L.y + 'م → الدعامة طولها ' + h.toFixed(2) + 'م، ٤ دعامات على inset ٠٫٤م');
  ok(Math.abs(h - (D.y - 0.28)) < 1e-9, 'طول الدعامة = ارتفاع البلاطة − سماكتها (' + h.toFixed(2) + 'م)');
  ok(h > 3 && h < 6.5, 'الطول معقول: ' + h.toFixed(2) + 'م');
}
ok(/for \(const sx of \[-1, 1\]\) for \(const sz of \[-1, 1\]\)/.test(W), '٤ دعامات (زاوية × زاوية)');
ok(/wall\(x \+ sx \* \(w \/ 2 - 0\.4\), z \+ sz \* \(d \/ 2 - 0\.4\), 0\.35, h, 0\.35, mat \|\| 'stone', 0, false\)/.test(W), 'الدعامة 0.35م على وش البلاطة و**مش solid** (اللاعب يمشي تحتها)');

/* ---- ٣) قوائم الدرابزين ---- */
const stairs = [...W.matchAll(/stair\((-?[\d.]+), (-?[\d.]+), (\d+), ([\d.]+), ([\d.]+), (-?\d+)\);/g)].map(m => ({ x: +m[1], z: +m[2], steps: +m[3], rise: +m[4], run: +m[5], dir: +m[6] }));
const rails = [...W.matchAll(/stairRail\((-?[\d.]+), (-?[\d.]+), (\d+), ([\d.]+), ([\d.]+), (-?\d+), ([\d.]+)\);/g)].map(m => ({ x: +m[1], z: +m[2], steps: +m[3], rise: +m[4], run: +m[5], dir: +m[6], hw: +m[7] }));
ok(stairs.length >= 3 && rails.length === stairs.length, 'كل سلم عليه قوائم (' + rails.length + '/' + stairs.length + ')');
for (const R of rails) {
  const S = stairs.find(s => s.x === R.x && s.z === R.z && s.steps === R.steps);
  ok(!!S, 'القوائم على نفس السلم (' + R.x + ',' + R.z + '، ' + R.steps + ' درجة)');
  if (!S) continue;
  const posts = Math.ceil(R.steps / 3) * 2;
  const topY = R.rise * (Math.floor((R.steps - 1) / 3) * 3 + 1) + 1.0;
  console.log('   سلم ' + R.steps + ' درجة → ' + posts + ' قائمة، أعلاها ' + topY.toFixed(2) + 'م فوق الأرض');
  ok(posts >= 4, 'قوائم كفاية: ' + posts);
  ok(topY > R.rise * R.steps * 0.6, 'أعلى قائمة أعلى من نص السلم (' + topY.toFixed(2) + 'م)');
}
ok(/wall\(x \+ sgn \* \(halfW \|\| 0\.8\), zz, 0\.09, y \+ 1\.0, 0\.09, 'wood', 0, false\)/.test(W), 'القائمة ٩سم خشب، ١م فوق الدرجة، ومش solid');

/* ---- ٤) سلم المنارة في خريطة الساحل (اللي اللاعب بيشغّلها) ---- */
const sl = [...W.matchAll(/stairLegs\((-?[\d.]+), (-?[\d.]+), (\d+), ([\d.]+), ([\d.]+), (-?\d+)\);/g)].map(m => ({ x: +m[1], z: +m[2], steps: +m[3], rise: +m[4], run: +m[5], dir: +m[6] }));
ok(sl.length === 1, 'سلم الساحل ليه كسوة حجرية: ' + sl.length);
for (const L of sl) {
  const top = L.rise * L.steps, segs = [];
  for (let i = 3; i < L.steps; i += 4) { const y = L.rise * (i + 1); if (y >= 0.4) segs.push(y); }
  console.log('   سلم الساحل: ' + L.steps + ' درجة × ' + L.rise + 'م = ' + top.toFixed(2) + 'م، ' + segs.length + ' كسوة، أعلاها ' + Math.max(...segs).toFixed(2) + 'م');
  ok(segs.length >= 4, 'كسوة كفاية تحت السلم: ' + segs.length);
  ok(Math.max(...segs) > top * 0.7, 'الكسوة بتوصل لأغلب ارتفاع السلم (' + Math.max(...segs).toFixed(2) + ' من ' + top.toFixed(2) + ')');
}

if (fail) process.exitCode = 1;
console.log(fail ? ('\n' + fail + ' FAIL') : '\nكل ' + pass + ' تأكيد عدّوا');
