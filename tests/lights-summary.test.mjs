// ٩١٩و: ملخّص اللايتات بيجمع كل AmbientLight، مش آخر واحد. الرقم اللي طلع ٠.٠٨ بدل ١.٣١
// هو اللي كان هيخلي حد يرفع المحيط ويولّع البلدة.
const ctx = new Proxy({}, { get: () => () => ctx, set: () => true });
const cv = () => ({ width: 1, height: 1, style: {}, getContext: () => ctx, toDataURL: () => 'data:,', addEventListener() {}, removeEventListener() {}, dispatchEvent() {}, setAttribute() {}, complete: true, naturalWidth: 1, naturalHeight: 1 });
globalThis.document = { createElement: cv, createElementNS: cv, getElementById: () => null, querySelector: () => null,
  querySelectorAll: () => [], body: { appendChild() {}, style: {} }, documentElement: { style: {} }, addEventListener() {} };
globalThis.window = globalThis; globalThis.self = globalThis;
if (!globalThis.navigator) globalThis.navigator = { userAgent: 'node' };
globalThis.Image = cv;

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

let mod = null;
try { mod = await import('../src/modules/lighting.js'); }
catch (e) { console.log('IMPORT FAIL', String(e.message).slice(0, 240)); }

if (mod && mod.summarizeLights) {
  // مشهد مزيف: لايتين محيط (زي S.amb ١.٢٢٨ + FILL_AMBIENT ٠.٠٨) + هيمي + شمس + بيئة
  const amb1 = { isAmbientLight: true, intensity: 1.2279 };
  const amb2 = { isAmbientLight: true, intensity: 0.08 };
  const hemi = { isHemisphereLight: true, intensity: 0.6698 };
  const sun = { isDirectionalLight: true, castShadow: true, intensity: 5.2123 };
  const fake = { environmentIntensity: 0.55, traverse(cb) { [amb1, amb2, hemi, sun].forEach(cb); } };
  const s = mod.summarizeLights(fake);
  ok(s.ambTotal === 1.308, 'المحيط مجموع الاتنين: ' + s.ambTotal);
  ok(s.ambLights.length === 2, 'عدّ لايتات المحيط: ' + s.ambLights.length);
  ok(s.hemiTotal === 0.67, 'الهيمي: ' + s.hemiTotal);
  ok(s.sun === 5.212, 'الشمس: ' + s.sun);
  ok(s.env === 0.55, 'البيئة: ' + s.env);
  const empty = mod.summarizeLights({ traverse() {} });
  ok(empty.ambTotal === 0 && empty.sun === null, 'مشهد فاضي بيرجع أصفار مش NaN');
  ok(mod.summarizeLights(null).ambTotal === 0, 'null مابيكسرش');
} else {
  ok(false, 'summarizeLights مش متصدّر من lighting.js');
}
console.log((fail ? 'RED ' : 'GREEN ') + pass + '/' + (pass + fail));
process.exit(fail ? 1 : 0);
