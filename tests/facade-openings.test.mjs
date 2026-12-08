// ٨٨٧: البوكس العادي بقى فيه فتحات — شبابيك وباب، كوادات مجمّعة بصفر draw call
import { readFileSync } from 'node:fs';
const mod = await import('../src/modules/world.js');
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const det = (size, M = 1) => {
  const j = { bounds: { max: [100 * M, 100 * M] }, buildings: [{ id: 'b1', position: [0, 0, 0], size, rotation_y: 0, material: 'concrete' }], walls: [] };
  mod.dressBuildings(j);
  return j.walls.filter(w => w.det);
};

const d = det([7.6, 3.4, 9.2]);
const win = d.filter(w => w.shade === 0.18), door = d.filter(w => w.shade === 0.10);
ok(win.length === 12, '١٢ شباك على 7.6×9.2 (٣ لكل وش): ' + win.length);
ok(door.length === 1, 'باب واحد: ' + door.length);
ok(win.every(w => Math.abs(w.size[1] - 0.95) < 1e-6) && win.every(w => Math.abs(w.size[0] - 0.85) < 1e-6 || Math.abs(w.size[2] - 0.85) < 1e-6), 'مقاس الشباك 0.85×0.95م');
ok(win.every(w => Math.abs(w.position[1] - 1.75) < 1e-6), 'صف الشبابيك على 1.75م');
ok(win.every(w => w.material === 'mud_brick'), 'كلهم بنفس مادة المبنى (887: كل المباني بقت جصّية) — مفيش مادة جديدة');
// الوش الخارجي للشباك ١سم برّه الحيطة بالظبط، مش رف
const proud = win.map(w => {
  const nearX = Math.abs(Math.abs(w.position[0]) - 7.6 / 2) < 0.3;
  const face = nearX ? Math.abs(w.position[0]) + w.size[0] / 2 : Math.abs(w.position[2]) + w.size[2] / 2;
  return face - (nearX ? 7.6 / 2 : 9.2 / 2);
});
ok(proud.every(v => v > 0 && v <= 0.0101), 'الشباك بايز ١سم برّه الحيطة — مش رف: ' + proud[0].toFixed(3) + 'م');
ok(Math.abs(door[0].size[0] - 0.95) < 1e-6 && Math.abs(door[0].size[1] - 2.05) < 1e-6, 'الباب 0.95×2.05م');
ok(Math.abs(door[0].position[1] - 1.03) < 1e-6, 'قاعدة الباب عند الأرض (مركزه 1.03م)');
ok(Math.abs(door[0].position[2] - 9.2 / 2) < 0.02 && Math.abs(door[0].position[0]) < 1e-6, 'الباب في نص الوش +z تحت المظلة');
// الدور التاني
const two = det([10, 6.8, 11]).filter(w => w.shade === 0.18);
ok([...new Set(two.map(w => w.position[1]))].length === 2, 'مبنى 6.8م بياخد صفين شبابيك: ' + [...new Set(two.map(w => w.position[1]))].join('/'));
// المنسوب والكورنيش اتشالوا
// ٨٨٨: التأكيد ده بتاع باتش خامة الحيطة (UV بالمتر / نورمال / كل المباني جصّية) — بيرجع معاه
ok(d.filter(w => Math.abs(w.size[0] - 0.22) < 1e-6).length === 4, 'أعمدة الأركان فضلت');
// مستقل عن مقاس الخريطة
const d15 = det([7.6, 3.4, 9.2], 1.5);
ok(JSON.stringify(d15.map(w => w.size)) === JSON.stringify(d.map(w => w.size)), 'نفس مقاسات الفتحات على M=1.5');
ok(/const wsh = 0\.18;/.test(src) && /put\(0, 1\.03, d \/ 2 - 0\.01/.test(src), 'الكود فيه الغمقين والباب');
// ٨٨٨: الـUV بالمتر — بلاطة كل ٢٫٨م على مقاس الوش نفسه، مش ضرب واحد لكل الأوشّة
ok(/const TILE = 2\.8;/.test(src), 'مقاس البلاطة 2.8م مكتوب في الكود');
ok(/const dims = \[\[D_, H_\], \[D_, H_\], \[W_, D_\], \[W_, D_\], \[W_, H_\], \[W_, H_\]\];/.test(src), 'كل وش بياخد مقاسه هو (مش max(w,d) للكل)');
ok(/map: mapFor\(kind, 1\)/.test(src), 'repeat الميش المدمج بقى 1 — الأرقام بالمتر');
ok(/bm\.normalScale\.set\(0\.45, 0\.45\)/.test(src), 'نورمال ماب الحيطة اتخفّف');
ok(/addBox\(ctx, batch, o, mcol\(o\.material\), o\.solid !== false, o\.material \|\| 'stone', o\.shade\)/.test(src), 'shade بيوصل للحيطان (كان بيتنسى)');

console.log('');
console.log(fail === 0 ? 'FACADE OPENINGS OK (' + pass + ' passed)' : 'FACADE OPENINGS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
