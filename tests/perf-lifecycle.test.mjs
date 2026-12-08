// ٩٠٠: دورة حياة دفعات perf — كانت بتتبني مرة واحدة على خريطة الإقلاع وبيفضل في المشهد بعد
// clearMapGeometry، فبتفضل لوحات 2.5×2.5م عايمة على 1.3م فوق البلدة الجديدة.
globalThis.window = globalThis;
import * as THREE from 'three';
import { readFileSync } from 'node:fs';
const { get } = await import('../src/shared.js');
await import('../src/modules/perf.js');
const perf = get('perf');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const PANEL = () => new THREE.BoxGeometry(2.5, 2.5, 0.09);
const mkScene = () => new THREE.Scene();
function addPanels(ctx, n, x0, z0) {
  const geo = PANEL(), mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const out = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x0 + i * 5, 1.3, z0);
    m.updateMatrixWorld(true);
    ctx.scene.add(m); ctx.worldMeshes.push(m); out.push(m);
  }
  return out;
}
const rootOf = (sc) => sc.children.find(o => o.name === 'perf_root') || null;
const instsOf = (sc) => { const r = rootOf(sc); return r ? r.children.filter(o => o.isInstancedMesh) : []; };
const matsOf = (im) => { const a = []; const m4 = new THREE.Matrix4(); for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, m4); a.push(new THREE.Vector3().setFromMatrixPosition(m4).toArray().map(v => +v.toFixed(1))); } return a; };

/* ---- خريطة ١ (الإقلاع) ---- */
const ctx = { scene: mkScene(), camera: new THREE.PerspectiveCamera(), worldMeshes: [], boxes: [], mapEpoch: 0 };
const A = addPanels(ctx, 6, 0, 0);
perf.init(ctx);
let ims = instsOf(ctx.scene);
ok(ims.length === 1, 'دفعة واحدة اتعملت من ٦ ألواح: ' + ims.length);
ok(A.every(m => m.visible === false), 'الـ٦ أصول اتخفوا بعد ما الدفعة اتعملت');
const posA = ims.length ? matsOf(ims[0]) : [];
console.log('   خريطة ١: ' + ims.length + ' دفعة، ' + (ims[0] ? ims[0].count : 0) + ' نسخة على y=' + (posA[0] ? posA[0][1] : '?'));
ok(ims.length && ims[0].count === 6, 'الدفعة شايلة ٦ نسخ');
ok(ims.length && ims[0].geometry !== A[0].geometry, 'الدفعة شايلة نسخة من الجيومتري مش الأصل');
ok(ims.length && ims[0].geometry.userData.perfClone === true, 'النسخة معلّمة perfClone عشان تتشال مع الدفعة');

/* ---- إعادة بناء الخريطة (زي __START_MATCH) ---- */
const geoA = A[0].geometry;
for (const m of ctx.worldMeshes) ctx.scene.remove(m);
geoA.dispose();
ctx.worldMeshes.length = 0;
ctx.mapEpoch++;
const oldRoot = rootOf(ctx.scene);
const B = addPanels(ctx, 4, 100, -50);
perf.update(0.016, 1000);     // نفس الفريم: بيفكّي القديم ويبني الجديد (مفيش فريم بجذر بايت)
ok(!ctx.scene.children.includes(oldRoot), 'جذر الدفعات القديم اتشال من المشهد');
ok(oldRoot && oldRoot.children.length === 0, 'ومفيش دفعة قديمة معلّقة جواه: ' + (oldRoot ? oldRoot.children.length : '?'));
ims = instsOf(ctx.scene);
ok(ims.length === 1, 'دفعة واحدة اتبنت للخريطة الجديدة في نفس الفريم: ' + ims.length);
const posB = ims.length ? matsOf(ims[0]) : [];
const fromA = posB.filter(p => p[0] < 50).length;
console.log('   خريطة ٢: ' + (ims[0] ? ims[0].count : 0) + ' نسخة، مواقع ' + JSON.stringify(posB));
ok(posB.length === 4, '٤ نسخ = ألواح الخريطة الجديدة: ' + posB.length);
ok(ims.length && ims[0].geometry !== geoA, 'جيومتري الدفعة الجديدة مش الميت بتاع الخريطة القديمة');
ok(fromA === 0, 'مفيش ولا نسخة واحدة من الخريطة القديمة: ' + fromA);
ok(B.every(m => m.visible === false), 'ألواح الخريطة الجديدة اتخفوا بعد التدفيع');

/* ---- نصف-بناء: دفعة بترمي ما تخفيش أصولها ---- */
const ctx2 = { scene: mkScene(), camera: new THREE.PerspectiveCamera(), worldMeshes: [], boxes: [], mapEpoch: 0 };
const C = addPanels(ctx2, 4, 0, 0);
C[2].updateWorldMatrix = () => {};
C[2].matrixWorld = null;
perf.init(ctx2);
const badHidden = C.filter(m => m.visible === false).length;
console.log('   دفعة بترمي: ' + badHidden + ' من ٤ أصول اتخفوا');
ok(badHidden === 0, 'دفعة رمت ما خفتش ولا أصل');

/* ---- ٩٠٠ب (البوّابة): الرقم لازم يوصل للكائن اللي perf شايفه فعلاً ----
   clearMapGeometry بتزوّد mapEpoch على MAPCTX، وperf بيقرا S.ctx.mapEpoch وS.ctx هو game.
   الكائنين مختلفين، فمن غير الوصلة دي الدفعات القديمة عمرها ما بتتفكّ على الصفحة الحقيقية. */
const MAIN = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const bumps = (MAIN.match(/game\.mapEpoch = \(game\.mapEpoch \|\| 0\) \+ 1;/g) || []).length;
console.log('   main.js: ' + bumps + ' وصلة لرقم الخريطة');
ok(bumps === 2, 'main.js بيوصّل رقم الخريطة لـgame في المكانين (بناء خريطة + إعادة مقاس): ' + bumps);
ok(/if \(\(ctx\.mapEpoch \|\| 0\) !== S\.epoch\) reset\('map rebuild'\);/.test(readFileSync(new URL('../src/modules/perf.js', import.meta.url), 'utf8')), 'perf بيفكّ الدفعات أول ما الرقم يتغيّر');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nPERF LIFECYCLE FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('\nPERF LIFECYCLE OK (' + pass + ' passed)'));
