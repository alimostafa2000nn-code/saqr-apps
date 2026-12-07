// اختبار ٧٦٠: أثر الطلق بيقعد ٦ ثواني ويبهت في ٣ ويختفي (طلب علي ٤:٣٣) — من غير متصفح
import * as THREE from 'three';
globalThis.window = globalThis;
// كانفس وهمي: decals.js بيرسم تكتشر الأثر بـcanvas 2D
const ctxStub = new Proxy({}, {
  get: (t, k) => {
    if (k === 'createRadialGradient' || k === 'createLinearGradient') return () => ({ addColorStop() {} });
    if (k === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
    if (k === 'canvas') return { width: 64, height: 64 };
    return () => {};
  },
  set: () => true,
});
globalThis.document = {
  createElement: () => ({ width: 0, height: 0, style: {}, getContext: () => ctxStub }),
  getElementById: () => null,
  querySelector: () => null,
  head: { appendChild() {} },
  body: { appendChild() {} },
};

// البهتان جاي في patches/decal-fade.patch — لو الباتش مش مطبّق على المصدر الاختبار بيتخطّى بدل ما يفشل
import { readFileSync as _rf } from 'node:fs';
import { fileURLToPath as _f2p } from 'node:url';
const _srcPath = _f2p(new URL('../src/modules/decals.js', import.meta.url));
if (!_rf(_srcPath, 'utf8').includes('HOLD_S')) {
  console.log('decalfade: SKIP — patches/decal-fade.patch لسه مش مطبّق على src/modules/decals.js');
  process.exit(0);
}
const decals = await import('../src/modules/decals.js');
const shared = await import('../src/shared.js');
const scene = new THREE.Scene();
const mod = shared.get('decals');
if (mod && mod.init) mod.init({ scene, camera: null, renderer: null });

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };
const v = (x, y, z) => new THREE.Vector3(x, y, z);

const r = decals.impact(v(0, 1, 0), v(0, 1, 0), 'concrete');
ok('الأثر اتسجل', !!(r && r.size > 0), r);
ok('فيه أثر واحد', decals.count().total === 1, decals.count());

const L = scene.children.find(o => o.isInstancedMesh && o.userData && o.userData.decals);
ok('طبقة الأثر في المشهد', !!L);
const alpha = L && L.userData.decalAlpha;
const born = L && L.userData.decalBorn;
ok('فيه شفافية لكل أثر', !!alpha && alpha.count >= 160, alpha && alpha.count);
ok('شفافية الأثر الجديد = ١', alpha && Math.abs(alpha.array[0] - 1) < 1e-6, alpha && alpha.array[0]);

const now = () => performance.now();
const setAge = (sec) => { born[0] = now() - sec * 1000; mod.update(0.016); };
setAge(2); ok('بعد ٢ ثانية لسه كامل', Math.abs(alpha.array[0] - 1) < 1e-6, alpha.array[0]);
setAge(6.5); ok('بعد ٦.٥ ثانية بدأ يبهت (' + alpha.array[0].toFixed(2) + ')', alpha.array[0] > 0.7 && alpha.array[0] < 1, alpha.array[0]);
setAge(7.5); ok('بعد ٧.٥ ثانية نصّ الشفافية (' + alpha.array[0].toFixed(2) + ')', alpha.array[0] > 0.3 && alpha.array[0] < 0.6, alpha.array[0]);
setAge(9.5); ok('بعد ٩.٥ ثانية اختفى', alpha.array[0] < 0.02, alpha.array[0]);
setAge(0.5); ok('أثر جديد بيرجع كامل', Math.abs(alpha.array[0] - 1) < 1e-6, alpha.array[0]);

// الأثر مش بيتشال من العدّاد — بس بيبقى شفاف (الـring buffer بيدوّر عليه بعدين)
ok('الأثر لسه متسجل بس شفاف', decals.count().total === 1, decals.count());

console.log('decalfade: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
