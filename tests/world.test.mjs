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
ok(W.mapScaleFor(12) > W.mapScaleFor(4) && W.mapScaleFor(12) < W.mapScaleFor(20), '١٢ لاعب في النص: ' + W.mapScaleFor(12));
ok(W.mapScaleFor(4) < W.mapScaleFor(12) && W.mapScaleFor(12) < W.mapScaleFor(20), 'الحجم بيكبر مع عدد اللاعبين');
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
const setOf = k => String(W.PBR_FOR[k].set || '').replace(/_1K$/, '');
ok(setOf('concrete_floor') === 'Concrete034', 'concrete_floor → Concrete034');
ok(setOf('brick_wall') === 'Bricks113A', 'brick_wall → Bricks113A');
ok(setOf('metal') === 'Metal032' && setOf('container_blue') === 'Metal032', 'metal وcontainer_blue على Metal032');
ok(setOf('plaster_orange') === 'Plaster001', 'plaster_orange → Plaster001');
ok(setOf('wood') === 'Wood066', 'wood → Wood066');
ok(setOf('dirt') === 'Ground054' && setOf('sand') === 'Ground054', 'dirt وsand على Ground054');
ok(W.pbrEnabled() === false && W.pbrMaterial('brick_wall') === null, 'من غير manifest الماتيريال مابيتغيّرش');
ok(W.mcol('brick_wall') === W.MAT.brick_wall && W.mcol('nope') === W.MAT.default, 'mcol بيرجع لون المفتاح أو الافتراضي');

console.log('');
console.log(fail === 0 ? 'ALL WORLD TESTS PASSED (' + pass + ' passed)' : 'WORLD TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
