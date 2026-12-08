// ٩٠٢: تكملة دورة حياة الدفعات — الحالتين اللي البوّابة كشفتهم:
// (أ) reset كان بيفكّ الدفعة وما بيرجّعش الأصول المخفية. على مسار loadMap من غير clearMapGeometry
//     (الهارنس والنت-پلاي) الأصول بتفضل في worldMeshes، وbuild بيفلتر على visible — فبتختفي للأبد
//     والخريطة تطلع ناقصة وهي شبه سليمة. أسوأ كدبة لأنها شبه فريم عادي.
// (ب) ثابت «الدفعة النص-مبنية ما بتخفيش حاجة» كان صح جوه لوب المصفوفات بس. أي رمية بعد الإخفاء
//     (زي الـLOD) كانت بتسيب الأصول مخفية. الحل: الإخفاء آخر سطر، والـcatch كمان بيرجّع list.
globalThis.window = globalThis;
import * as THREE from 'three';
import { readFileSync } from 'node:fs';
const { get } = await import('../src/shared.js');
await import('../src/modules/perf.js');
const perf = get('perf');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const src = readFileSync(new URL('../src/modules/perf.js', import.meta.url), 'utf8');

const mkScene = () => new THREE.Scene();
function addBoxes(ctx, n, side, x0, z0) {
  const geo = new THREE.BoxGeometry(side, side, side), mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const out = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x0 + i * 5, 1.2, z0);
    m.updateMatrixWorld(true);
    ctx.scene.add(m); ctx.worldMeshes.push(m); out.push(m);
  }
  return out;
}
const rootOf = (sc) => sc.children.find(o => o.name === 'perf_root') || null;

/* ---- (أ) reset بيرجّع الأصول المخفية ---- */
const ctx = { scene: mkScene(), camera: new THREE.PerspectiveCamera(), worldMeshes: [], boxes: [], mapEpoch: 0 };
const A = addBoxes(ctx, 6, 2.5, 0, 0);          // ٢٫٥م = أكبر من عتبة الـLOD، مش مهم هنا
perf.init(ctx);
const hiddenAfterBuild = A.filter(m => m.visible === false).length;
console.log('   بعد البناء: ' + hiddenAfterBuild + ' من ٦ أصول مخفية');
ok(hiddenAfterBuild === 6, 'الدفعة خفت الستة: ' + hiddenAfterBuild);
ok(!!rootOf(ctx.scene), 'في جذر دفعات في المشهد');

// مسار loadMap من غير clear: الأصول اتشالت من worldMeshes بس لسه في المشهد (مفيش دفعة جديدة تتغطّيهم)
ctx.worldMeshes.length = 0;
ctx.mapEpoch++;
perf.update(0.016, 1000);
const stillHidden = A.filter(m => m.visible === false).length;
console.log('   بعد reset: ' + stillHidden + ' من ٦ لسه مخفيين');
ok(stillHidden === 0, 'reset رجّع كل الأصول المخفية — مفيش أصل مخفي بلا دفعة حيّة: ' + stillHidden);
ok(!rootOf(ctx.scene), 'جذر الدفعات القديم اتشال');

/* ---- (ب) رمية بعد الإخفاء ما تسيبش أصول مخفية ---- */
const ctx2 = { scene: mkScene(), camera: new THREE.PerspectiveCamera(), worldMeshes: [], boxes: [], mapEpoch: 0 };
const B = addBoxes(ctx2, 4, 1.2, 0, 0);         // ١٫٢م = جوه مسار الـLOD، يعني الرمية بتحصل بعد الإخفاء
const orig = THREE.Vector3.prototype.setFromMatrixPosition;
let threw = false;
THREE.Vector3.prototype.setFromMatrixPosition = function () { threw = true; throw new Error('boom-after-hide'); };
try { perf.init(ctx2); } catch (e) { /* build بيتشال في update */ }
THREE.Vector3.prototype.setFromMatrixPosition = orig;
const bHidden = B.filter(m => m.visible === false).length;
const bBatch = rootOf(ctx2.scene) ? rootOf(ctx2.scene).children.length : 0;
console.log('   رمية بعد الإخفاء: threw=' + threw + '، مخفيين ' + bHidden + ' من ٤، دفعات ' + bBatch);
ok(threw === true, 'الرمية حصلت فعلًا بعد مسار الإخفاء (التيست مش بيمرّ من غيرها)');
ok(bHidden === 0, 'رمية بعد الإخفاء ما سابتش ولا أصل مخفي: ' + bHidden);
ok(bBatch === 0, 'ومفيش دفعة نصف-مبنية فضلت في الجذر: ' + bBatch);

/* ---- (ج) الترتيب في الكود: الإخفاء آخر حاجة، والـcatch بيوصل list ---- */
const iLod = src.indexOf('S.lod.push({ im, mats');
const iHide = src.indexOf('m.visible = false; S.hidden.push(m);');
ok(iLod > 0 && iHide > iLod, 'الإخفاء بعد الـLOD في الملف (LOD@' + iLod + ' < hide@' + iHide + ')');
ok(/for \(const m of list\) \{ try \{ m\.visible = true; \} catch \(e0\) \{\} \}/.test(src), 'الـcatch بيرجّع list للأمان');
ok(/for \(const m of S\.hidden\) \{ try \{ m\.visible = true; \} catch \(e\) \{\} \}/.test(src), 'reset بيلفّ على S.hidden ويرجّعهم');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nPERF RESET RESTORE FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('\nPERF RESET RESTORE OK (' + pass + ' passed)'));
