// ٨٩٥: الشباك والباب ليهم ألابيدو محسوب، مش لون الحيطة × ٠٫١٨ (اللي كان بيطلع ثقب أسود)
import { readFileSync } from 'node:fs';
const mod = await import('../src/modules/world.js');
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const srgb = (l) => { l = Math.max(0, Math.min(1, l)); return Math.round(255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * Math.pow(l, 1 / 2.4) - 0.055)); };
const hex2rgb = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const albedo = (hex, f) => hex2rgb(hex).map(v => srgb(lin(v) * f));
const lum = (c) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);

const F = mod.FLAT_KINDS;
ok(!!F && F.glass === 0x6E7F92 && F.door_wood === 0xA78860, 'FLAT_KINDS فيه glass 0x6E7F92 و door_wood 0xA78860');

// الألابيدو اللي بيوصل للشيدر فعلاً (اللون × معامل الغمق اللي في الفيرتكس)
const gw = albedo(F.glass, 0.18), dw = albedo(F.door_wood, 0.10);
console.log('   الشباك: 0x' + F.glass.toString(16).toUpperCase() + ' × 0.18 → sRGB ' + JSON.stringify(gw) + '  L=' + lum(gw));
console.log('   الباب:  0x' + F.door_wood.toString(16).toUpperCase() + ' × 0.10 → sRGB ' + JSON.stringify(dw) + '  L=' + lum(dw));
ok(Math.abs(gw[0] - 48) <= 2 && Math.abs(gw[1] - 56) <= 2 && Math.abs(gw[2] - 64) <= 2, 'ألابيدو الشباك (٤٨,٥٦,٦٤) ±٢');
ok(gw[2] > gw[0] + 10, 'الشباك فيه أزرق أكتر من أحمر بفرق محسوس (+' + (gw[2] - gw[0]) + ')');
ok(Math.abs(dw[0] - 56) <= 2 && Math.abs(dw[1] - 42) <= 2 && Math.abs(dw[2] - 28) <= 2, 'ألابيدو الباب (٥٦,٤٢,٢٨) ±٢');
ok(dw[0] > dw[2] + 15, 'الباب دافي (أحمر > أزرق)');

// المقارنة باللي كان، بالأرقام المقيسة قبل التغيير (متوسط خامة الحجر 79 sRGB × tint 0xC9C4B6
// = ألابيدو حيطة (٦١,٥٧,٤٧)، × ٠٫١٨ = شباك (٢٢,٢١,١٦)). على الجص الفاتح كان (٦٩,٦٥,٥٩).
const OLD_STONE_WIN = [22, 21, 16], OLD_PLASTER_WIN = [69, 65, 59];
ok(lum(gw) > lum(OLD_STONE_WIN) * 2, 'أكتر من ضعف شباك الحجر القديم (' + lum(OLD_STONE_WIN) + ' → ' + lum(gw) + ')');
ok(Math.abs(lum(gw) - lum(OLD_PLASTER_WIN)) <= 14, 'وقريب من شباك الجص القديم فمش بقى فيه فرق فادح بين المباني (' + lum(OLD_PLASTER_WIN) + ' مقابل ' + lum(gw) + ')');

// مستقل عن نوع الحيطة: نفس اللون على جص وخرسانة وحجر
const kinds = ['mud_brick', 'concrete', 'stone'].map((m) => {
  const j = { bounds: { max: [100, 100] }, walls: [], buildings: [{ id: 'b', position: [0, 0, 0], size: [7.6, 3.4, 9.2], rotation_y: 0, material: m }] };
  mod.dressBuildings(j);
  const wins = j.walls.filter(w => w.det && w.shade === 0.18);
  const doors = j.walls.filter(w => w.det && w.shade === 0.10);
  return { m, winKinds: [...new Set(wins.map(w => w.material))], doorKinds: [...new Set(doors.map(w => w.material))], n: wins.length };
});
ok(kinds.every(k => k.winKinds.length === 1 && k.winKinds[0] === 'glass'), 'كل الشبابيك مادة glass على التلات أنواع: ' + JSON.stringify(kinds.map(k => k.winKinds)));
ok(kinds.every(k => k.doorKinds.length === 1 && k.doorKinds[0] === 'door_wood'), 'الباب مادة door_wood على التلات أنواع');
ok(kinds.every(k => k.n === 12), 'عدد الشبابيك ما اتغيّرش (١٢ لكل مبنى 7.6×9.2)');

// التوصيل في الكود
ok(/FLAT_KINDS\[kind\] != null\s*\n\s*\? new THREE\.MeshLambertMaterial\(\{ vertexColors: true, color: FLAT_KINDS\[kind\] \}\)/.test(src), 'مادة مسطّحة من غير تكستشر للفتحات');
/* ٩١٠: الشرط بقى دالة مشتركة (pbrOwnsKind) بدل حرف FLAT_KINDS — بنتحقق من السلوك نفسه */
const { FLAT_KINDS, pbrOwnsKind } = await import('../src/modules/world.js');
ok(/dressMeshPBR\(m, ctx\.worldMeshes\)/.test(src), 'مسار PBR بيتخطّى الفتحات عبر دالة التلبيس المشتركة (اللي بتحكم بـpbrOwnsKind)');
ok(Object.keys(FLAT_KINDS).every(k => pbrOwnsKind(k) === false), 'pbrOwnsKind بترجّع false لكل نوع مسطّح مقصود (' + Object.keys(FLAT_KINDS).join(',') + ')');
ok(/put\(xx, yy, d \/ 2 - 0\.01, W\(0\.85\), W\(0\.95\), W\(0\.04\), 'glass', wsh, 1\)/.test(src), 'الشباك بيتمرّر بـ glass');
ok(/put\(0, 1\.03, d \/ 2 - 0\.01, W\(0\.95\), W\(2\.05\), W\(0\.04\), 'door_wood', 0\.10, 1\)/.test(src), 'الباب بيتمرّر بـ door_wood');

console.log('');
console.log(fail ? ('OPENING ALBEDO FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('OPENING ALBEDO OK (' + pass + ' passed)'));
if (fail) process.exitCode = 1;
