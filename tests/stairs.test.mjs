// سلم: اللاعب لازم يوصل منسوب أعلى درجة، مش يفضل درجتين ورا.
// كان بيوصل ١.١٩م في سلم منسوبه ٣.٦م (فريق الخرايط قاسها بالفيزيكس الحقيقية).
globalThis.window = globalThis;
const { P, move } = await import('../src/modules/player.js');

let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (x === undefined ? '' : ' → ' + JSON.stringify(x))); } };
const EYE = 1.7;

// سلم: ١٣ درجة × ٠.٢٨ = ٣.٦٤م، كل درجة ٠.٥م عمق، بيتقدّم في اتجاه -z
function stairs(top) {
  const F = [];
  const RISE=0.4, DEPTH=0.35; const n = Math.round(top / RISE);
  for (let i = 0; i < n; i++) F.push({ x: 0, z: -i * DEPTH, y: RISE * (i + 1), w: 2, d: DEPTH, r: 0 });
  return F;
}

// ١) طلوع: يمشي ٦ ثواني لفوق ويوصل منسوب أعلى درجة
window.__FLOORS = stairs(4.0);
Object.assign(P, { x: 0, z: 2, y: EYE, yaw: 0, dead: 0, crouch: 0, prone: 0, vy: 0, grounded: 1, floorY: 0 });
let top = 0;
for (let i = 0; i < 90; i++) { move(1 / 20, { keys: { KeyW: 1 }, boxes: [], BND: 125 }); top = Math.max(top, P.y - EYE); }
ok('سلم: يوصل منسوب أعلى درجة (٣.٦م)', top > 3.5, { top: +top.toFixed(2), z: +P.z.toFixed(2) });

// ٢) نزول: يمشي لورا وينزل من غير ما يعلّق
for (let i = 0; i < 200; i++) move(1 / 60, { keys: { KeyS: 1 }, boxes: [], BND: 125 });
ok('سلم: ينزل تاني للأرض', P.y - EYE < 0.2, { y: +(P.y - EYE).toFixed(2) });

// ٣) سقوط حر: أرض اختفت من تحتنا → الجاذبية تشتغل
window.__FLOORS = [{ x: 0, z: 0, y: 5, w: 2, d: 2, r: 0 }];
Object.assign(P, { x: 0, z: 0, y: 5 + EYE, grounded: 1, vy: 0, floorY: 5 });
move(1 / 60, { keys: {}, boxes: [], BND: 125 });
P.x = 40; P.z = 40;                      // خرجنا من فوق السطح
for (let i = 0; i < 120; i++) move(1 / 60, { keys: {}, boxes: [], BND: 125 });
ok('سقوط حر: بيرجع للأرض', P.y - EYE < 0.2, { y: +(P.y - EYE).toFixed(2) });

// ٤) واقف على أرض مستوية: مفيش اهتزاز
window.__FLOORS = [];
Object.assign(P, { x: 0, z: 0, y: EYE, grounded: 1, vy: 0, floorY: 0 });
for (let i = 0; i < 60; i++) move(1 / 60, { keys: {}, boxes: [], BND: 125 });
ok('أرض مستوية: ثابت', Math.abs(P.y - EYE) < 0.01, { y: +P.y.toFixed(3) });

console.log((fail ? 'STAIRS TESTS FAILED' : 'stairs ok') + ' (' + pass + ' passed, ' + fail + ' failed)');
process.exit(fail ? 1 : 0);
