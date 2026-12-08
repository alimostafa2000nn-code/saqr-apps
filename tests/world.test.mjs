// اختبارات world.js: تصغير الخريطة على حسب عدد اللاعبين — node tests/world.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

globalThis.window = globalThis;

const W = await import('../src/modules/world.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- ٥٣٥: mapScaleFor ---------- */
ok(W.mapScaleFor(20) === +(200 / 900).toFixed(4), '٢٠ لاعب = ٢٠٠م (' + W.mapScaleFor(20) + ')');
ok(W.mapScaleFor(4) === +(65 / 900).toFixed(4), '٤ لاعبين = ٦٥م ميني (' + W.mapScaleFor(4) + ')');
/* ٨/١٢: الأرضية ٢٠٠م — فوق ٦ لاعبين الخريطة مابتتصغّرش خلاص (طلب المالك: ٩ لاعبين = ٠٫٢٢٢٢ مش ٠٫١٥) */
ok(W.mapScaleFor(12) === +(200 / 900).toFixed(4), '١٢ لاعب = ٢٠٠م (أرضية): ' + W.mapScaleFor(12));
ok(W.mapScaleFor(7) === W.mapScaleFor(20) && W.mapScaleFor(12) === W.mapScaleFor(20), 'فوق ٦ لاعبين المقاس ثابت ٢٠٠م');
ok(W.mapScaleFor(4) < W.mapScaleFor(7), 'الميني ٦٥م أصغر من الأرضية');
ok(W.mapScaleFor(2) === +(65 / 900).toFixed(4), 'أقل من ٤ لاعبين = ٦٥م ميني (مايقلّش عن كده)');
ok(W.mapScaleFor(40) === +(200 / 900).toFixed(4), 'أكتر من ٢٠ = ٢٠٠م (مايكبرش عن كده)');
ok(W.mapScaleFor(undefined) === 1 && W.mapScaleFor(null) === 1 && W.mapScaleFor('x') === 1, 'عدد مش معروف = 1 (الافتراضي ٢٠)');
ok(W.mapScaleFor('8') === W.mapScaleFor(8), 'بيقرا الرقم لو جاله نص');

/* ---------- scaleMapJson: البلدة ثابتة والصحرا بتتقلّص ---------- */
const mk = () => {
  const buildings = [];
  for (let i = 0; i < 21; i++) buildings.push({ position: [Math.cos(i) * 45, 3, Math.sin(i) * 45], size: [10, 6, 8], rotation_y: 0 });
  buildings.push({ position: [200, 3, -100], size: [10, 6, 8], rotation_y: 90 });   // بره البلدة
  return {
    bounds: { size_m: [900, 900], min: [-450, -450], max: [450, 450] },
    ground: [{ id: 'ground_main', position: [0, 0, 0], size: [900, 1, 900] }, { id: 'road', position: [0, 0, 250], size: [40, 1, 300] }],
    buildings,
    walls: [{ position: [0, 1.5, 440], size: [880, 3, 4] }],
    cover: [{ position: [100, 0.5, 100], size: [2, 1, 2] }],
    trees: [{ position: [80, 0, -160], size: [1, 5, 1] }],
    spawns: { team_a: [{ position: [-345.7, 0, -343.9] }], team_b: [{ position: [339.1, 0, 348.1] }] },
    loot_points: [{ position: [30, 0, 20], item: 'ak' }, { position: [240, 0, 0], item: 'med' }],
    zones: [{ position: [0, 0, 0], radius: 400 }],
  };
};
const R = W.townRadius(mk());
ok(R > 50 && R < 120, 'نصف قطر البلدة من الداتا: ' + R + 'م');

const j = W.scaleMapJson(mk(), 0.45);
const dist = o => Math.hypot(o.position[0], o.position[2]);
const expect = d => R + (d - R) * 0.45;

ok(dist(j.buildings[0]) > 44 && dist(j.buildings[0]) < 46, 'بيوت البلدة في مكانها بالحرف');
ok(j.buildings[0].size[0] === 10 && j.buildings[0].size[1] === 6, 'حجم بيوت البلدة زي ما هو');
ok(j.buildings.length === 21, 'المباني اللي بره البلدة اتشالت: ' + j.buildings.length + ' (كان ' + mk().buildings.length + ')');
ok(j.__droppedBuildings === 1, 'عدد المشال متسجّل: ' + j.__droppedBuildings);

ok(j.ground[0].size[0] === 900, 'أرض الصحرا الأساسية زي ما هي (مافيش حافة تبان): ' + j.ground[0].size[0]);
ok(j.ground[1].size[2] === 135, 'الطريق قصر كمان: ' + j.ground[1].size[2]);
ok(j.walls[0].size[0] === 396 && j.walls[0].size[2] === 4, 'سور الخريطة قصر وسمكه زي ما هو');

// السبانات بقت قدام وش مبنى على ٩–١١م (مش في الركن) — الشرط الجديد
const nearB = (sp) => { const px = sp.position ? sp.position[0] : sp[0], pz = sp.position ? sp.position[2] : sp[2]; let best = 1e9; for (const b of j.buildings) { const ex = Math.max(0, Math.abs(px - b.position[0]) - b.size[0] / 2), ez = Math.max(0, Math.abs(pz - b.position[2]) - b.size[2] / 2); best = Math.min(best, Math.hypot(ex, ez)); } return best; };
const spA = nearB(j.spawns.team_a[0]), spB = nearB(j.spawns.team_b[0]);
ok(spA >= 8 && spA <= 12, 'سبون فريق أ على ٩–١٢م من وش مبنى: ' + spA.toFixed(1) + 'م');
ok(spB >= 8 && spB <= 12, 'سبون فريق ب على ٩–١٢م من وش مبنى: ' + spB.toFixed(1) + 'م');
const townD = (sp) => { const px = sp.position ? sp.position[0] : sp[0], pz = sp.position ? sp.position[2] : sp[2]; let cx = 0, cz = 0; for (const b of j.buildings) { cx += b.position[0]; cz += b.position[2]; } cx /= j.buildings.length; cz /= j.buildings.length; return Math.hypot(px - cx, pz - cz); };
ok(townD(j.spawns.team_a[0]) < Math.abs(j.bounds.max[0]) * 0.45, 'سبون فريق أ قريب من مركز البلدة: ' + townD(j.spawns.team_a[0]).toFixed(1));

ok(j.loot_points[0].position[0] === 30 && j.loot_points[0].item === 'ak', 'لوت البلدة في مكانه');
ok(dist(j.loot_points[1]) < 240, 'لوت بره البلدة اتقرّب: ' + dist(j.loot_points[1]).toFixed(1));
ok(j.zones[0].radius === 180, 'الزون اتصغّر مع الصحرا: ' + j.zones[0].radius);
ok(Math.abs(j.bounds.max[0]) < 450 && Math.abs(j.bounds.max[0]) > R, 'حدود الخريطة اتقرّبت في الاتجاهين: ' + j.bounds.max[0] + ',' + j.bounds.max[1]);
ok(j.bounds.max[0] === j.bounds.max[1], 'الحد الاتنين (x وz) اتقرّبوا زي بعض — مش اتجاه واحد بس');

/* ---------- عدد البيوت جوه البلدة ما بينزلش ---------- */
const inside = a => a.filter(b => dist(b) <= R + 0.01).length;
ok(inside(j.buildings) === inside(mk().buildings), 'بيوت البلدة كلها لسه جواها: ' + inside(j.buildings));

/* ---------- حجم 1.0 مابيغيّرش حاجة ---------- */
const same = mk();
W.scaleMapJson(same, 1);
ok(same.buildings.length === 22 && same.ground[0].size[0] === 900, 'حجم 1.0 مابيغيّرش حاجة');

/* ---------- applyMapScale على ctx ---------- */
const ctx = { boxes: [], worldMeshes: [], scene: new THREE.Scene() };
ok(W.applyMapScale(ctx) === +(200 / 900).toFixed(4) && ctx.mapScale === +(200 / 900).toFixed(4) && ctx.maxPlayers === 20, 'ctx من غير maxPlayers = ٢٠ لاعب و٢٠٠م');
const ctx2 = { maxPlayers: 4 };
ok(W.applyMapScale(ctx2) === +(65 / 900).toFixed(4) && ctx2.mapScale === +(65 / 900).toFixed(4), 'ctx.maxPlayers = ٤ → ٦٥م ميني');
ok(typeof ctx2.mapScaleFor === 'function' && ctx2.mapScaleFor(20) === +(200 / 900).toFixed(4), 'ctx.mapScaleFor دالة شغالة');
const ctx3 = { maxPlayers: 8 };
W.applyMapScale(ctx3);
ok(ctx3.mapScale === W.mapScaleFor(8), 'ctx.mapScale مطابق للدالة');

/* ---------- مفاتيح خامات PBR المتفق عليها ---------- */
for (const k of ['concrete_floor','brick_wall','metal','container_blue','plaster_orange','wood','dirt','sand'])
  ok(typeof W.MAT[k] === 'number', 'MAT فيه مفتاح ' + k);
/* ٨١٣: الخامات بقت www/textures/pbr/<file>_color.jpg + tile بالمتر */
ok(W.pbrEnabled() === false && W.pbrMaterial('brick_wall') === null, 'من غير manifest الماتيريال مابيتغيّرش');
ok(W.mcol('brick_wall') === W.MAT.brick_wall && W.mcol('nope') === W.MAT.default, 'mcol بيرجع لون المفتاح أو الافتراضي');

/* ---------- خامات PBR: كل مفتاح ليه ملفات على القرص ---------- */
import { existsSync } from 'node:fs';
const KEYS12 = ['sand','concrete','metal','wood','tile_grey','rock','mud_brick','block_beige','dirt_road','paint_blue','paint_orange','foliage'];
for (const k of KEYS12) ok(!!W.PBR_FOR[k], 'PBR_FOR فيه ' + k);
for (const k of KEYS12) {
  const f = W.PBR_FOR[k].file;
  ok(existsSync('www/textures/pbr/' + f + '_color.jpg'), 'صورة اللون موجودة: ' + k);
  ok(existsSync('www/textures/pbr/' + f + '_normal.jpg'), 'النورمال موجود: ' + k);
  ok(existsSync('www/textures/pbr/' + f + '_rough.jpg'), 'الخشونة موجودة: ' + k);
  ok(W.PBR_FOR[k].tile > 0, 'حجم البلاطة بالمتر متسجل: ' + k);
}
ok(W.PBR_FOR.foliage.file === 'grass' && W.PBR_FOR.foliage.tile === 8, 'العشب: بلاطة ٨م');
ok(W.PBR_FOR.concrete.tile === 4, 'الخرسانة: بلاطة ٤م');
ok(W.PBR_FOR.wood.tile === 2, 'الخشب: بلاطة ٢م');
ok(W.PBR_FOR.metal.metalMap === true && W.PBR_FOR.metal.metal === 1, 'المعدن: metalnessMap + metalness ١');
ok(typeof W.MAT.brick_wall === 'number' && typeof W.MAT.tile_grey === 'number', 'MAT فيه مفاتيح الخرايط');
ok(W.pbrEnabled() === false, 'قبل الـprobe الخامات مش شغالة');
ok(W.pbrMaterial('concrete') === null, 'من غير probe مفيش ماتيريال');
ok(W.mcol('nope') === W.MAT.default, 'mcol بيرجع الافتراضي لمفتاح مش موجود');

/* ---------- ٨٥٠: مبنى متدفّن جوّه مبنى أطول ما بيتجهّزش (بارابيت عايم) ---------- */
{
  const j = {
    bounds: { min: [-100, -100], max: [100, 100] },
    walls: [], cover: [], catwalk: [],
    buildings: [
      { id: 'big', position: [0, 0, 0], size: [12, 7, 10], rotation_y: 0, material: 'concrete' },
      { id: 'inner', position: [0, 0, 0], size: [8, 3.4, 8.4], rotation_y: 0, material: 'concrete' },
      { id: 'alone', position: [40, 0, 40], size: [10, 5, 8], rotation_y: 0, material: 'concrete' }
    ]
  };
  W.dressBuildings(j);
  const near = (x, z) => j.walls.filter(w => Math.abs(w.position[0] - x) < 12 && Math.abs(w.position[2] - z) < 12);
  const base = (w) => w.position[1] - w.size[1] / 2;
  const at0 = near(0, 0);
  ok(!at0.some(w => Math.abs(base(w) - 3.4) < 0.05), 'المبنى المتدفّن (٣٫٤م) ماعملش بارابيت عايم');
  ok(at0.some(w => Math.abs(base(w) - 7) < 0.05), 'المبنى الأطول (٧م) ليه بارابيت على السطح');
  ok(near(40, 40).length > 0, 'المبنى المنفرد بيتجهّز عادي');
  // ٩١: الفلتر القديم (ارتفاع 0.85±0.05 وأرفع ضلع ≤ 0.3) بقى بيلقط ٣ قوايم درابزين بلكونة
  // من شغل الخرايط: 0.045×0.88×0.045 قاعدتها 2.92 (world.js:1843، البلكونة ٨٩١). دي مش حواجز سطح.
  // البارابيت سمكه 0.22 بالظبط، فالتطابق بقى أدق مش أوسع: ٠٫٠١ على الارتفاع و٠٫٠١ على السمك.
  const paras = at0.filter(w => Math.abs(w.size[1] - 0.85) < 0.01 && Math.abs(Math.min(w.size[0], w.size[2]) - 0.22) < 0.01);
  ok(paras.length === 4 && paras.every(w => Math.abs(base(w) - 7) < 0.05), '٤ حواجز سطح بالظبط، كلها قاعدة على ٧م');
}

console.log('');
console.log(fail === 0 ? 'ALL WORLD TESTS PASSED (' + pass + ' passed)' : 'WORLD TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
