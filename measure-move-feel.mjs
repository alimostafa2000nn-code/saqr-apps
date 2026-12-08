// measure-move-feel.mjs — قياس إحساس الحركة على كود player.js نفسه (بدون متصفح).
// شغّله من جذر الريبو: node measure-move-feel.mjs [tag]
// بيطبع JSON + جدول قبل/بعد ويحفظ /tmp/move-measure-<tag>.json
// السبب: في المتصفح الوقت بيمشي بالـaccumulator (خطوات ثابتة 1/60)، فقياس المسافة/الزمن الحقيقي
// بيطلع أقل من الحقيقة على ريندرر بطيء. هنا بنشغّل نفس move(dt) بنفس الخطوة اللي اللعبة بتستخدمها.
globalThis.window = globalThis;
globalThis.__DEV__ = false;

const TAG = process.argv[2] || 'now';
const FIXED = 1 / 60;                      // نفس خطوة main.js
const { P, move, jump, toggleCrouch, toggleProne, slide, MOVE } = await import('./src/modules/player.js');

const env = (keys) => ({ keys: keys || {}, boxes: [], BND: 125 });
function reset(o) {
  Object.assign(P, { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, firing: 0, hp: 100, dead: 0,
    respawnAt: 0, crouch: 0, prone: 0, vy: 0, grounded: 1, jumpLock: 0, floorY: 0,
    speedMul: 1, downSpeed: 1, slideT: 0, slideCd: 0, moveMul: 1,
    v: 0, stick: 0, sprint: 0, autoRun: 0 });
  if (o) Object.assign(P, o);
}

// سرعة الحالة في ١.٥ ثانية بعد ما تستقر: مسافة / زمن محاكاة
function stateSpeed(keys, setup) {
  reset(); if (setup) setup();
  for (let i = 0; i < 30; i++) move(FIXED, env(keys));      // ٠.٥ ث استقرار
  const x0 = P.x, z0 = P.z, t0 = 0;
  const N = 60;                                              // ثانية محاكاة
  for (let i = 0; i < N; i++) move(FIXED, env(keys));
  return Math.hypot(P.x - x0, P.z - z0) / (N * FIXED);
}

// زمن التسارع: من السكون لحد ٩٥٪ من السرعة النهائية
function accel(keys) {
  reset();
  const vTop = stateSpeed(keys);
  reset();
  const out = []; let prev = { x: P.x, z: P.z };
  for (let i = 0; i < 120; i++) {
    move(FIXED, env(keys));
    const v = Math.hypot(P.x - prev.x, P.z - prev.z) / FIXED;
    out.push(v); prev = { x: P.x, z: P.z };
    if (v >= vTop * 0.95) return { ms: Math.round((i + 1) * FIXED * 1000), frames: i + 1, firstFrameV: out[0], vTop };
  }
  return { ms: null, frames: null, firstFrameV: out[0], vTop };
}
// زمن التوقف بعد رفع الإصبع
function decel(keys) {
  reset();
  for (let i = 0; i < 40; i++) move(FIXED, env(keys));
  const vTop = Math.hypot(P.x, P.z) > 0 ? null : null;
  let prev = { x: P.x, z: P.z };
  for (let i = 0; i < 120; i++) {
    move(FIXED, env({}));
    const v = Math.hypot(P.x - prev.x, P.z - prev.z) / FIXED;
    prev = { x: P.x, z: P.z };
    if (v <= 0.05) return { ms: Math.round((i + 1) * FIXED * 1000), frames: i + 1 };
  }
  return { ms: null, frames: null };
}
function jumpMeasure() {
  reset();
  jump();
  let apex = P.y, air = 0;
  for (let i = 1; i <= 240; i++) {
    move(FIXED, env({}));
    if (P.y > apex) apex = P.y;
    if (P.grounded && air === 0 && i > 2) { air = i * FIXED; break; }
  }
  return { rise: +(apex - 1.7).toFixed(3), airTime: +air.toFixed(3) };
}

const R = {
  tag: TAG,
  constants: { MOVE: JSON.parse(JSON.stringify(MOVE)), crouchMul: 0.48, proneMul: 0.32,
    eyeStand: 1.7, eyeCrouch: 1.15, eyeProne: 0.55, grav: 13.5, jumpVy: 4.2, fixedStep: FIXED },
  v: {
    stand: +stateSpeed({}).toFixed(2),
    run: +stateSpeed({ KeyW: 1 }).toFixed(2),
    runDiag: +stateSpeed({ KeyW: 1, KeyD: 1 }).toFixed(2),
    back: +stateSpeed({ KeyS: 1 }).toFixed(2),
    crouch: +stateSpeed({ KeyW: 1 }, () => toggleCrouch()).toFixed(2),
    prone: +stateSpeed({ KeyW: 1 }, () => toggleProne()).toFixed(2),
    ads: +stateSpeed({ KeyW: 1 }, () => { P.ads = 1; }).toFixed(2),
    adsCrouch: +stateSpeed({ KeyW: 1 }, () => { P.ads = 1; toggleCrouch(); }).toFixed(2),
  },
  accel: accel({ KeyW: 1 }),
  decel: decel({ KeyW: 1 }),
  jump: jumpMeasure(),
};
// الذروة في التزحلق
{
  reset(); slide();
  const x0 = P.x, z0 = P.z;
  let peak = 0, prev = { x: P.x, z: P.z };
  for (let i = 0; i < 60; i++) {
    move(FIXED, env({}));
    const v = Math.hypot(P.x - prev.x, P.z - prev.z) / FIXED;
    if (v > peak) peak = v;
    prev = { x: P.x, z: P.z };
  }
  R.slide = { peak: +peak.toFixed(2), dist: +Math.hypot(P.x - x0, P.z - z0).toFixed(2) };
}
// المقدار التناظري للعصا (moveMul) — موجود أصلاً في player.js؟ لو مش موجود ما بيفرقش
R.analog = { supported: 'moveMul' in P, sample: null };
{
  reset({ moveMul: 0.5 });
  const x0 = P.x, z0 = P.z;
  for (let i = 0; i < 60; i++) move(FIXED, env({ KeyW: 1 }));
  R.analog.sample = +(Math.hypot(P.x - x0, P.z - z0) / (60 * FIXED)).toFixed(2);
}

console.log(JSON.stringify(R, null, 1));
const pad = (s, n) => String(s).padEnd(n);
console.log('\n== ' + TAG + ' ==');
console.log(pad('state', 14) + pad('m/s', 8) + 'note');
console.log(pad('run', 14) + pad(R.v.run, 8) + 'KeyW');
console.log(pad('run diag', 14) + pad(R.v.runDiag, 8) + 'W+D (هل بيتطبع؟)');
console.log(pad('crouch', 14) + pad(R.v.crouch, 8));
console.log(pad('prone', 14) + pad(R.v.prone, 8));
console.log(pad('ads', 14) + pad(R.v.ads, 8));
console.log(pad('accel', 14) + pad(R.accel.ms + 'ms', 8) + 'to 95%');
console.log(pad('decel', 14) + pad(R.decel.ms + 'ms', 8) + 'to stop');
console.log(pad('jump', 14) + pad(R.jump.rise + 'm', 8) + R.jump.airTime + 's air');
import fs from 'fs';
fs.writeFileSync(`/tmp/move-measure-${TAG}.json`, JSON.stringify(R, null, 1));
