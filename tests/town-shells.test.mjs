// ٩١٦: الهيكل لازم يلبّس كل بيوت البلدة، مش خمسة.
// الترتيب: interiors بيبني قبل ما world.js يحط ctx.townHouses، فبيروح للـfallback (أقرب ٥
// مبانٍ). وworld.js بيشيل تفاصيل الواجهة من الأربعين كلهم. يعني ٣٥ بيت خسروا شبابيكهم
// وأبوابهم وحيطانهم ومالهمش بديل.
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

const ctx2d = () => ({
  fillStyle: '', strokeStyle: '', lineWidth: 1, canvas: { width: 128, height: 128 },
  fillRect() { }, strokeRect() { }, clearRect() { }, beginPath() { }, moveTo() { }, lineTo() { },
  arc() { }, ellipse() { }, stroke() { }, fill() { }, setLineDash() { }, save() { }, restore() { }, translate() { }, rotate() { },
  createLinearGradient: () => ({ addColorStop() { } }), createRadialGradient: () => ({ addColorStop() { } }),
  getImageData: () => ({ data: new Uint8ClampedArray(4) }), putImageData() { }, drawImage() { }, closePath() { },
  bezierCurveTo() { }, quadraticCurveTo() { }, rect() { }, clip() { }, scale() { },
  measureText: () => ({ width: 10 }), fillText() { }, strokeText() { }, createPattern: () => null,
});
const mkEl = () => ({
  style: {}, width: 128, height: 128, children: [], textContent: '', innerHTML: '',
  appendChild() { }, addEventListener() { }, getContext: () => ctx2d(),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 128, height: 128 }), querySelector: () => mkEl(),
});
globalThis.document = {
  createElement: () => mkEl(), createElementNS: () => mkEl(),
  body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };

const { registry } = await import('../src/shared.js');
await import('../src/modules/interiors.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const scene = new THREE.Scene();
const boxes = [];
for (let i = 0; i < 12; i++) boxes.push({ x: (i % 4) * 60 - 90, z: Math.floor(i / 4) * 60 - 60, w: 12, d: 12, r: 0, h: 4, k: 'concrete' });
const worldMeshes = [];
for (let i = 0; i < 4; i++) { const mm = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2)); worldMeshes.push(mm); scene.add(mm); }
const ctx = { scene, boxes, worldMeshes, P: { x: 0, z: 0, y: 1.7, yaw: 0 }, camera: new THREE.PerspectiveCamera(70, 1, .1, 500), renderer: null };

const mod = registry.get('interiors');
/* 933: world.js counts built shells from get('interiors').townParts(), which was undefined. */
ok(typeof mod.townParts === 'function', 'interiors module exposes townParts()');
ok(Array.isArray(mod.townParts()), 'townParts() returns an array');
mod.init(ctx);
const I = globalThis.__INTER;

const before = I.info().townDressed;
ok(before === 5, 'قبل: الهيكل لبّس ٥ بس (الـfallback) — ده عرض العطل: ' + before);

ctx.townHouses = [];
for (let i = 0; i < 40; i++) {
  ctx.townHouses.push({
    id: 'h' + i, x: (i % 8) * 18 - 63, z: Math.floor(i / 8) * 18 - 36,
    w: 7 + (i % 4), d: 6 + (i % 3), h: 3.6 + (i % 4) * 0.7, r: 0, mat: 'concrete',
  });
}
mod.update(0.016, 16);
mod.update(0.016, 32);
mod.update(0.016, 48);
const after = I.info().townDressed;
ok(after === 40, 'بعد ما townHouses وصلت: الأربعين اتلبّسوا (كان ' + before + '): ' + after);
ok(ctx.townHouses.every(t => t.dressed === true), 'كل بيت في الأربعين اتعلّم dressed: ' +
  ctx.townHouses.filter(t => t.dressed).length + '/40');
ok(I.townParts().length === 40, '٤٠ هيكل مبني مش ٥: ' + I.townParts().length);

ok(new Set(worldMeshes).size === worldMeshes.length, 'مفيش ميش مسجّل مرتين: ' +
  (worldMeshes.length - new Set(worldMeshes).size) + ' مكرر');

const wmAfter = worldMeshes.length;
mod.update(0.016, 64);
ok(worldMeshes.length === wmAfter, 'نداء تالي ما بيعيدش البناء: ' + worldMeshes.length + ' = ' + wmAfter);

console.log('');
console.log(fail === 0 ? 'TOWN SHELLS OK (' + pass + ' passed)' : 'TOWN SHELLS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;

// ---- ٩١٨: تحميل تاني للخريطة = مصفوفة جديدة بنفس العدد ----
// العطل: S.townWant عدّاد. ctx.townHouses بيتبني من الأول في كل loadMap، فبيوت جديدة كلها
// من غير dressed، والعدّاد بيقول ٤٠ = ٤٠ فـdressTownNow بيرجع صفر. الهياكل اللي في المشهد
// تفضل بتاعة أول بناء (بمواقع خريطة البوت)، و٩١٥ (b.dressed && shellOwns) بيسمح لـworldart
// يحط شبابيك وأبواب فوق الهيكل القديم = فتحات مكرّرة على كل بيت.
const art = await import('../src/modules/worldart.js');
const fresh = [];
for (let i = 0; i < 40; i++) fresh.push({ id: 'r' + i, x: (i % 8) * 18 - 63, z: Math.floor(i / 8) * 18 - 36, w: 7, d: 6, h: 4, r: 0, mat: 'concrete' });
ctx.townHouses = fresh;
ok(fresh.every(t => !t.dressed), 'التحميل التاني: البيوت الجديدة مش متلبّسة (زي اللعبة بالظبط)');
const n2 = mod.dressTownNow(ctx);
ok(n2 === 40, 'تحميل تاني: dressTownNow بيعيد بناء ٤٠ هيكل (العطل: بيرجع ٠ لأن العدّاد ٤٠=٤٠): ' + n2);
ok(fresh.every(t => t.dressed), 'كل بيوت التحميل التاني اتلبّست: ' + fresh.filter(t => t.dressed).length + '/40');
ok(I.info().townSpots === 40, 'نقاط التحميل التاني ٤٠ مش ٥: ' + I.info().townSpots);
ok(art.facadePlanFor(fresh[0]).length === 0, '٩١٥: باس الواجهة شاف البيت متلبّس فما حطّش شبابيك مكرّرة (خطة فاضية): ' + art.facadePlanFor(fresh[0]).length);
const again = mod.dressTownNow(ctx);
ok(again === 0, 'نفس المصفوفة تاني: مفيش إعادة بناء (٠): ' + again);
// ---- ٩١٩: مالك واحد — كل اللي البلدة بتبنيه لازم يتشال مع بعضه ----
// العطل: init() بينادي build() من غير teardown، فكل init (rescale عند تغيّر عدد اللاعبين)
// بيسيب مجموعة 'interiors' في المشهد. المشهد بيتراكم: تلات مجموعات، وحدة منهم بحجم بلدة
// كاملة والتانيتين نسخة من بعض. worldMeshes مش بيمسكها كلها فمش بيبان فيها.
const townGroups = () => scene.children.filter(c => c && c.name === 'interiors').length;
const g0 = townGroups();
mod.init(ctx);
mod.init(ctx);
const g1 = townGroups();
ok(g1 === 1, 'بعد init مرتين: مجموعة interiors واحدة بس (كان ' + g0 + ' → ' + g1 + ')');
ok(I.info().townGroups === 1, 'العدّاد بيقول واحدة: ' + I.info().townGroups);
// ---- ٩٢٠: السقف والأرضية والسور جزء من الهيكل، ولازم يتعرضوا ----
// العطل: townShell بيرمي السقف والأرضية والدور والدرج والبلكونات بـmat 'concrete'،
// ومفيش أي مصفوفة بتفلتر 'concrete' — القطع بتتولد وتتسجّل في townParts وتتجاهل عند الرسم.
// فبيت البلدة كان حيطة وشباك وباب بس: من فوق حيطة مفتوحة، ومن جوه أوضة من غير أرضية ولا سقف.
const concParts = I.townParts().reduce((n, t) => n + t.parts.filter(p => p.mat === 'concrete' && !p.noVisual).length, 0);
/* ٩٣٥: القطع الخرسانية اتقسمت على الدور اللي بتترمي بيه (role)، مش بالتخن ولا بالارتفاع:
   السقف لوحده بمادة الطين، والأرضية والسلم والبلكونة كل واحد بميشه ومادة البلاطة، والسور
   بمادة الحيطة. قبل كده كانوا كلهم ميش واحد بمادة السقف، فالطين كان بيصبغ الأرضيات والسلالم. */
const partsOfRole = (r) => I.townParts().reduce((n, t) => n + t.parts.filter(p => p.mat === 'concrete' && !p.noVisual && p.role === r).length, 0);
const roleCount = { roof: partsOfRole('roof'), floor: partsOfRole('floor'), stair: partsOfRole('stair'), balcony: partsOfRole('balcony'), parapet: partsOfRole('parapet') };
const meshOf = (n) => { let m = null; scene.traverse(o => { if (o.isMesh && o.name === n) m = o; }); return m; };
let roofMesh = meshOf('in_roof');
const floorMesh = meshOf('in_floor'), stairMesh = meshOf('in_stair'), balMesh = meshOf('in_balcony'), paraMesh = meshOf('in_parapet');
ok(concParts > 0, 'الهيكل بيرمي قطع concrete (سقف/أرضية/سور): ' + concParts);
ok(roleCount.roof > 0 && roleCount.floor > 0 && roleCount.stair > 0, 'القطع بقتلها دور وقت الرمي: ' + JSON.stringify(roleCount));
ok(!!roofMesh, 'في ميش مرسوم للقطع دي (in_roof)');
ok(!!roofMesh && roofMesh.count === roleCount.roof, 'in_roof فيه قطع السقف بس: ' + (roofMesh ? roofMesh.count : 'مفيش') + ' من ' + roleCount.roof + ' (كل concrete ' + concParts + ')');
const drawn = [roofMesh, floorMesh, stairMesh, balMesh, paraMesh].reduce((n, m) => n + (m ? m.count : 0), 0);
ok(drawn === concParts, 'كل قطع concrete مرسومة على ميشات الأدوار: ' + drawn + ' من ' + concParts);
ok(!!floorMesh && floorMesh.count === roleCount.floor, 'الأرضية على ميشها: ' + (floorMesh ? floorMesh.count : 'مفيش') + ' من ' + roleCount.floor);
ok(!!stairMesh && stairMesh.count === roleCount.stair, 'السلم على ميشه: ' + (stairMesh ? stairMesh.count : 'مفيش') + ' من ' + roleCount.stair);
ok(!!floorMesh && !!roofMesh && floorMesh.material !== roofMesh.material, 'الأرضية مادتها مش مادة السقف');
ok(!!stairMesh && !!roofMesh && stairMesh.material !== roofMesh.material, 'السلم مادته مش مادة السقف');
ok(!floorMesh || floorMesh.userData.kind !== 'roof_clay', 'الأرضية مش متختمة roof_clay');
ok(!stairMesh || stairMesh.userData.kind !== 'roof_clay', 'السلم مش متختم roof_clay');
/* ٩٢٤: السقف نوعه roof_clay — مسجّل في FLAT_KINDS ومش في PBR_FOR، وإلا roofMat بتتبدل
   بخرسانة الحيطة والسقف يقرا لوح أبيض مسطح (ده كان عطل الصبح كله). */
const W = await import('../src/modules/world.js');
ok(!!roofMesh && roofMesh.userData.kind === 'roof_clay', 'نوع ميش السقف roof_clay: ' + (roofMesh ? String(roofMesh.userData.kind) : 'مفيش'));
ok(W.FLAT_KINDS.roof_clay != null && W.PBR_FOR.roof_clay == null,
  'roof_clay في FLAT_KINDS ومش في PBR_FOR: flat=' + (W.FLAT_KINDS.roof_clay != null) + ' pbr=' + (W.PBR_FOR.roof_clay != null));

/* ٩٢٦: السقف مايشاركش جيومتري الحيطة — وإلا تدرّج ألوان رؤوس الحيطة بيتضرب في لون السقف */
/* ٩٢٨: السقف محتاج الاتنين مع بعض — color attribute بقيم ١٫٠ وvertexColors مفتوحة —
   وإلا instanceColor مابيوصلش للفراجمنت (أبيض) أو الجيومتري بيقرا أسود. الاختبار بيقيس
   اللي الجيومتري والمادة بيرجعوه، مش نص السورس. */
const _rc = roofMesh && roofMesh.geometry && roofMesh.geometry.attributes ? roofMesh.geometry.attributes.color : null;
ok(!!_rc, 'جيومتري السقف فيه color attribute');
if (_rc) {
  let _bad = 0;
  for (let i = 0; i < _rc.count; i++) { if (Math.abs(_rc.getX(i) - 1) > 1e-6 || Math.abs(_rc.getY(i) - 1) > 1e-6 || Math.abs(_rc.getZ(i) - 1) > 1e-6) _bad++; }
  ok(_bad === 0, 'كل قيم color في جيومتري السقف = ١٫٠ (مفيش تدرّج حيطة ولا صفر أسود): ' + _bad + ' رأس غلط من ' + _rc.count);
}
ok(!!roofMesh && !!roofMesh.material && roofMesh.material.vertexColors === true, 'مادة السقف vertexColors مفتوحة (USE_COLOR)');
ok(!!roofMesh && !!roofMesh.instanceColor, 'السقف محتفظ بلون لكل بيت (instanceColor)');// ---- ٩٢١: السبان بيتختبر مش بيتفتكر ----
const { snapSpawnsToOpen } = await import('../src/modules/world.js');
const room = (cx, cz, half) => ([
  { x: cx, z: cz - half, w: 2 * half + 0.8, d: 0.4, r: 0, h: 3 },
  { x: cx, z: cz + half, w: 2 * half + 0.8, d: 0.4, r: 0, h: 3 },
  { x: cx - half, z: cz, w: 0.4, d: 2 * half, r: 0, h: 3 },
  { x: cx + half, z: cz, w: 0.4, d: 2 * half, r: 0, h: 3 },
]);
const sp2 = { team_a: [{ position: [0, 0, 0] }, { position: [40, 0, 40] }], team_b: [{ position: [0, 0, 0] }] };
const c2 = { boxes: room(0, 0, 6), spawns: sp2 };
const r1 = snapSpawnsToOpen(c2, sp2);
ok(r1.moved.length === 2, 'سبانين اتنقلوا من أوضة مقفولة: ' + r1.moved.length);
ok(Math.hypot(sp2.team_a[0].position[0], sp2.team_a[0].position[2]) > 6.5, 'السبان خرج برّه الحوائط: ' +
  Math.hypot(sp2.team_a[0].position[0], sp2.team_a[0].position[2]).toFixed(2) + 'م');
ok(sp2.team_a[1].position[0] === 40 && sp2.team_a[1].position[2] === 40, 'السبان المفتوح مااتحركش');
const p1 = [sp2.team_a[0].position[0], sp2.team_a[0].position[2]];
const r2 = snapSpawnsToOpen(c2, sp2);
ok(r2.moved.length === 0, 'idempotent: نداء تاني ما نقلش حاجة: ' + r2.moved.length);
ok(sp2.team_a[0].position[0] === p1[0] && sp2.team_a[0].position[2] === p1[1], 'ونفس الإحداثيات بالحرف');
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
