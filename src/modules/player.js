// player.js — حالة اللاعب: الحركة والتلاصم مع المباني، الصحة، الموت والريسبون.
// مش عارف حاجة عن المشهد أو الكاميرا: main.js بيبعت له المفاتيح والصناديق والحدود.
import { register, EV, emit, get } from '../shared.js';
import { pointBoxes } from '../spatial.js';

export const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, fire: 0, firing: 0, hp: 100, dead: 0, respawnAt: 0,
  crouch: 0, prone: 0, vy: 0, grounded: 1, jumpLock: 0, floorY: 0,
  // إحساس الحركة (٨ ديسمبر): السرعة الحالية، مقدار العصا 0..1، قفل الجري، ووضع الجري التلقائي
  v: 0, stick: 0, sprint: 0, autoRun: 0, dx: 0, dz: 0 };
const EYE_STAND = 1.7, EYE_CROUCH = 1.15, EYE_PRONE = 0.55, GRAV = 13.5;
/* ارتفاع العين حسب الوضعية — مصدر واحد للأرقام دي. main.js بيستوردها لوضع جذر الموديل
   وحساب قدم اللاعب للكاميرا، عشان ما يبقاش فيه 1.7 مكتوب هناك وبيفضل قديم لو الرقم اتغيّر هنا. */
export function eyeHeight() { return P.prone ? EYE_PRONE : P.crouch ? EYE_CROUCH : EYE_STAND; }
/* ٨ ديسمبر — إحساس الحركة زي ببجي موبايل، بأرقام مقيسة مش بتقدير:
   مصدر أرقام ببجي (r/PUBGMobile, قياس ٢٠٠م في ساحة التدريب، النسخة العالمية 0.7):
   جري بالبندقية 6.0 م/ث · مشي 4.8 · قعود 3.4 · انبطاح (زحف) 1.2 · تصويب أثناء الحركة 1.75.
   الأرقام القديمة كانت سرعة واحدة 5.2 مضروبة في معامل لكل حالة (قعود 0.48 = 2.50، انبطاح 0.32×0.48 = 0.80)،
   يعني القعود والانبطاح كانوا أبطأ من ببجي، والتصويب أسرع منها بمرتين. كل رقم هنا مقيس بـ measure-move-feel.mjs. */
export const MOVE = {
  run: 6.0,        // جري كامل (عصا لآخرها أو W)
  jog: 4.8,        // هرولة (Shift مع W، أو عصا في النص)
  crouch: 3.4,     // سقف القعود
  prone: 1.2,      // سقف الانبطاح
  ads: 1.75,       // سقف التصويب
  reload: 0.72,    // التلقيم بيبطّأ (882)
  accel: 8,        // م/ث² — من السكون للجري الكامل في ٠.٧٥ ث (كان ٢٦ = ٠.٢٣ ث، وقبله فوري في فريم واحد)
  decel: 10,       // م/ث² — من الجري للوقوف في ٠.٦٠ ث وزحلقة ١.٧٥ م (كان ٣٢ = ٠.٢٠ ث)
  stickDead: 0.12, // منطقة ميتة للعصا = ١٢٪ من نصف القطر (كانت ٣٣٪: ١٥px من ٤٥px)
  stickSprint: 0.88, // فوق ٨٨٪ من نصف القطر = جري كامل (زي «حساسية الجري» في ببجي)
};
/* touch.js بيقرا نفس الأرقام من هنا — مصدر واحد للمنطقة الميتة وعتبة الجري.
   وبيتضاف عليهم autoRun و stance كـgetters حيّة عشان زرار الواجهة يعرف حالته من غير ما يخزّن نسخة. */
if (typeof window !== 'undefined') {
  window.__MOVE = MOVE;
  Object.defineProperty(window.__MOVE, 'autoRun', { get: () => P.autoRun, configurable: true, enumerable: true });
  Object.defineProperty(window.__MOVE, 'stance', { get: () => stance(), configurable: true, enumerable: true });
  window.__MOVESTATE = () => ({ stance: stance(), autoRun: P.autoRun, sprint: P.sprint, v: +(+P.v).toFixed(2), stick: +(+P.stick).toFixed(2) });
}

// 882: وحدة الأسلحة مابتـexportش W، فبنقرا التلقيم من غير ربط جامد (نفس طريقة bots.js)
export function reloading() {
  try {
    const T = (typeof window !== 'undefined') ? window.__T : null;
    return !!(T && T.W && T.W.reloading);
  } catch (e) { return false; }
}

// 759: الإنعاش (وأي حاجة بالضغط المستمر) بتوقف الحركة. main.js/الوحدة اللي بتمسك الزرار بتناديها.
export let actionHold = '';
export function holdAction(kind, on) {
  if (on) actionHold = kind || 'hold';
  else if (!kind || actionHold === kind) actionHold = '';
  return actionHold;
}
// 759: الفريق بيقول انك بتحيي حد دلوقتي
function squadReviving() {
  try {
    const sq = get('squad');
    const st = sq && sq.state ? sq.state() : null;
    return !!(st && st.revivingWho);
  } catch (e) { return false; }
}
// 759: الإنعاش بيمنع الحركة، بس القفل بيفضل لازق لو الإنعاش خلص ومحدش بعت «إلغاء»
// (squad.js:645/660 بيصفّر revivingWho من غير ما يبعت squad_revive_cancel) — واللاعب
// بعدها مش بيتحرك خالص. بنفكّه من هنا أول ما الفريق يقول إنه مش بيتنعش حد.
let sawRevive = false;
function holdActive() {
  const rv = squadReviving();
  if (rv) sawRevive = true;
  // شفنا الإنعاش شغال وبعدها وقف والزر لسه ماسك؟ يبقى خلص ومحدش بعت إلغاء → نفكّ
  else if (actionHold === 'revive' && sawRevive) { actionHold = ''; sawRevive = false; }
  return !!actionHold;
}
export function isHolding() { return holdActive(); }

// 759: نفس القفل لكن من حالة الفريق — squad.state().revivingWho بيقول انك بتحيي حد
function reviveHeld() { return holdActive() || squadReviving(); }

export function toggleCrouch() {
  P.autoRun = 0;                                          // القعود بيلغي الجري التلقائي
  if (P.prone) { P.prone = 0; P.crouch = 0; return 0; }   // من الانبطاح: يقف على طول
  /* ٩:٢٠ (طلب علي: «وانت بتجري وتقعد، خلي البتاع يتزحلق في الأرض»):
     الزرار وانت بتجري = زحلقة، مش قعود. لازم سرعة جري فعلية مش شرط sprint flag. */
  if (!P.crouch && P.grounded && !P.dead && (P.sprint || P.v >= MOVE.run * 0.85)) {
    if (slide()) return 1;
  }
  P.crouch = P.crouch ? 0 : 1;
  return P.crouch;
}
/* ٨ ديسمبر — واجهة الوضعية للأزرار (علي عايز كل حاجة بزر مش إيماءة):
   setStance('stand'|'crouch'|'prone') بتضبط الحالة مرة واحدة وترجّع الاسم،
   وstance() بترجّع الحالة الحالية. الواجهة ما بتكتبش في P.prone/P.crouch على طول. */
export function stance() {
  if (P.dead) return 'dead';
  return P.prone ? 'prone' : P.crouch ? 'crouch' : 'stand';
}
export function setStance(s) {
  const w = String(s || '').toLowerCase();
  P.autoRun = 0;
  if (P.dead) return stance();
  if (w === 'prone') {
    if (!P.grounded) return stance();   // الانبطاح في الهوا ممنوع (نفس شرط toggleProne)
    P.prone = 1; P.crouch = 1;
  } else if (w === 'crouch') {
    P.prone = 0; P.crouch = 1;
  } else {
    P.prone = 0; P.crouch = 0;
  }
  return stance();
}
/* ٨ ديسمبر: الجري التلقائي (زرار الجري المقفول في ببجي) — بتقفله أي لمسة عصا أو قعود/انبطاح/موت. */
export function toggleAutoRun() {
  if (P.dead) { P.autoRun = 0; return 0; }
  P.autoRun = P.autoRun ? 0 : 1;
  return P.autoRun;
}
// 886: الانبطاح — أبطأ وأثبت. combat.js بيقلل بيه الارتداد والانتشار.
export function toggleProne() {
  if (P.dead || !P.grounded) return P.prone;
  P.autoRun = 0;
  P.prone = P.prone ? 0 : 1;
  if (P.prone) P.crouch = 1;      // الموديل بيستخدم وضع القعدة (مفيش كليب انبطاح)
  return P.prone;
}
// ٧٦٠ (طلب علي ٣:٣١): التزحلق — نزلة على الركبة ومسافة قصيرة، مش قعود
export function slide() {
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (P.dead || !P.grounded) return 0;
  if (P.slideT > 0 || (P.slideCd || 0) > now) return 0;
  P.slideCrouch0 = P.crouch ? 1 : 0;   // عشان نرجّع الوضع اللي كان عليه بعد الزحلقة
  P.snapY = 1;                          // الجذر ينزل لارتفاع القعود في نفس الفريم (مش يعدّي 0.1s طاير)
  P.prone = 0; P.crouch = 1;
  P.slideT = SLIDE.ms; P.slideCd = now + SLIDE.cd;
  return 1;
}
export function slideState() { return { t: P.slideT || 0, cd: Math.max(0, (P.slideCd || 0) - (typeof performance !== 'undefined' ? performance.now() : Date.now())) }; }

export function jump() {
  if (!P.grounded || P.dead) return false;
  P.vy = 4.2; P.grounded = 0; P.jumpLock = performance.now() + 250;
  return true;
}

let D = {};
export function setup(deps) { D = deps || {}; }
const hud = () => D.hud && D.hud();
const say = (m, ms) => D.toast && D.toast(m, ms);

function blocked(boxes, BND, x, z) {
  // قص بمحورين: الخرايط مش مربّعة (الساحة ٤٥×٧٨). world.js بينشر __MAP_BOUNDS عند بناء الخريطة،
  // ولو مش موجود بنرجع للمربّع القديم زي ما كان.
  const MB = (typeof window !== 'undefined' && window.__MAP_BOUNDS) || null;
  const hx = (MB && MB.hx > 0) ? MB.hx : BND, hz = (MB && MB.hz > 0) ? MB.hz : BND;
  if (Math.abs(x) > hx - 1 || Math.abs(z) > hz - 1) return true;
  const cand = pointBoxes(boxes, x, z);
  for (let i = 0; i < cand.length; i++) {
    const b = cand[i];
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r), s = Math.sin(b.r);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + .35 && Math.abs(lz) < b.d / 2 + .35) return true;
  }
  return false;
}

// أعلى سطح مشي تحت اللاعب. الموديولات (interiors) بتنشر أسطحها في window.__FLOORS
// بالشكل {x,z,w,d,r,y}. لو مفيش، بترجّع 0 = الأرض زي الأول بالظبط.
const STEP_UP = 0.45;
function floorAt(x, z, feet) {
  const F = window.__FLOORS;
  if (!F || !F.length) return 0;
  let best = 0;
  for (let i = 0; i < F.length; i++) {
    const f = F[i];
    if (f.y > feet + STEP_UP) continue;
    const dx = x - f.x, dz = z - f.z, c = Math.cos(f.r || 0), s = Math.sin(f.r || 0);
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    if (lx <= (f.w || 1) / 2 + 0.25 && lz <= (f.d || 1) / 2 + 0.25 && f.y > best) best = f.y;
  }
  return best;
}

// بترجّع المسافة اللي اتحركت فعلاً (عشان الخطوات)
const DT_MIN = 0.001, DT_MAX = 0.05;
const SLIDE = { ms: 900, cd: 1100, mul: 2.4, min: 0.3 };   // ٠٫٩ث (قرار ٩:٤٩)
/* ٩:١٠ — الميل من ورا الغطا (peek). الواجهة بتكتب window.__PEEK = 'l' | 'r' | null.
   PEEK.off = إزاحة الكاميرا والجسم بالمتر · PEEK.roll = لف الموديل بالراديان ·
   PEEK.rate = سرعة الدخول/الرجوع (١/ث) — الرجوع ناعم مش فجأة. */
export const PEEK = { off: 0.55, roll: 0.34, camRoll: 0.14, rate: 11 };
export function peekTarget() {
  const v = (typeof window !== 'undefined') ? window.__PEEK : null;
  if (v === 'l') return -1;
  if (v === 'r') return 1;
  return 0;
}
export function move(dt, env) {
  env = env || {};
  const keys = env.keys || {}, boxes = env.boxes || [], BND = env.BND || 125;
  if (P.dead) return 0;
  if (P.firing) P.autoRun = 0;   // الضرب بيلغي الجري التلقائي (زي ببجي)
  // 759: طول ما انت بتعمل حاجة بالضغط المستمر (إنعاش/شيل) مابتتحركش خالص
  if (reviveHeld()) return 0;
  // حاجز dt: أول فريم أو لما التبويب يتجمّد dt بيبقى ٠ أو NaN، وساعتها السرعة تبقى صفر
  // واللاعب يقف. بنحصر dt بين ١ مللي و٥٠ مللي (نفس سقف main.js) وبنطرد NaN.
  if (!isFinite(dt) || dt <= 0) dt = DT_MIN;
  else if (dt > DT_MAX) dt = DT_MAX;
  const x0 = P.x, z0 = P.z;
  /* الميل: مسموح واقف أو قاعد، ممنوع منبطح أو في الهوا أو ميت. */
  {
    let pk = peekTarget();
    if (P.prone || !P.grounded || P.dead) pk = 0;
    const k = P.peekK || 0;
    const nk = k + (pk - k) * Math.min(1, dt * PEEK.rate);
    P.peekK = (Math.abs(nk) < 0.002 && pk === 0) ? 0 : nk;
  }
  // وزن السلاح (speedMul) + الزحف لما تكون مصاب (downSpeed)
  if (P.prone) P.crouch = 1;
  /* السرعة المستهدفة: مشي/هرولة/جري حسب مقدار العصا، وبعدها سقف الحالة (قعود/انبطاح/تصويب).
     كل السقوف مطلقة (م/ث) من MOVE، مش معاملات متراكبة — التراكب القديم كان بيطلع ٠.٨٠ في الانبطاح. */
  const stick = isFinite(P.stick) ? Math.max(0, Math.min(1, P.stick)) : 0;
  /* ٩:٣٠ (باج مقيس من وكيل الواجهة): زرار الجري التلقائي كان بيخزّن P.autoRun=1
     بس want بيفضل ٠ لأن moving مكانش بيشوفه ⇒ v=0 واللاعب واقف. بيتقرأ هنا كل فريم،
     وبيتلغي بأي عصا أو أي زر اتجاه. */
  if (P.autoRun && (stick > 0 || keys.KeyA || keys.KeyD || keys.KeyS)) P.autoRun = 0;
  const moving = stick > 0 || !!(keys.KeyW || keys.KeyA || keys.KeyS || keys.KeyD) || (P.autoRun && !P.dead);
  let want = 0;
  if (moving) {
    // العصا: من ٠ لسقف الهرولة، وفوق عتبة الجري تبقى جري كامل. الكيبورد: W = جري، Shift+W = هرولة.
    const kbWalk = !!(keys.ShiftLeft || keys.ShiftRight);
    const sprintOn = P.autoRun ? 1 : (stick ? (stick >= MOVE.stickSprint ? 1 : 0) : (kbWalk ? 0 : 1));
    want = sprintOn ? MOVE.run : MOVE.jog * (stick ? Math.min(1, stick / MOVE.stickSprint) : 1);
    if (P.crouch) want = Math.min(want, MOVE.crouch);
    if (P.prone) want = Math.min(want, MOVE.prone);
    if (P.ads) want = Math.min(want, MOVE.ads);
    want *= (P.speedMul || 1) * (P.downSpeed || 1) * (reloading() ? MOVE.reload : 1);
  }
  P.sprint = (want >= MOVE.run * 0.95) ? 1 : 0;
  // تسارع/تباطؤ حقيقي: السرعة الحالية بتقرب من المستهدفة بمعدل م/ث² بدل ما تقفز في فريم واحد
  const rate = (want > P.v ? MOVE.accel : MOVE.decel) * dt;
  P.v = want > P.v ? Math.min(want, P.v + rate) : Math.max(want, P.v - rate);
  const sp = P.v;
  // التزحلق: بيتحرك في اتجاه النظر بسرعة أعلى، والزخم بيقلّ لحد ما يخلص
  if (P.slideT > 0) {
    P.slideT = Math.max(0, P.slideT - dt * 1000);
    P.crouch = 1;
    /* الزحلقة بترجع قبل بلوك الجاذبية، فـP.y مكانش بينزل خالص ⇒ الجسم بيلفّ
       في الهوا نص متر طول النافذة. ننزّله هنا مرة واحدة على ارتفاع القعود. */
    if (P.snapY) { P.y = (typeof P.floorY === 'number' ? P.floorY : 0) + eyeHeight(); P.snapY = 0; }
    const k = Math.max(SLIDE.min, P.slideT / SLIDE.ms);
    const sv = MOVE.run * SLIDE.mul * k * (P.speedMul || 1) * (P.downSpeed || 1);
    P.v = sv;
    const sx = P.x - Math.sin(P.yaw) * sv * dt;
    const sz = P.z - Math.cos(P.yaw) * sv * dt;
    if (isFinite(sx) && !blocked(boxes, BND, sx, P.z)) P.x = sx;
    if (isFinite(sz) && !blocked(boxes, BND, P.x, sz)) P.z = sz;
    // خلصت الزحلقة: يرجّع الوضع اللي كان عليه قبلها (تست ٧٦٠)
    if (P.slideT <= 0) P.crouch = P.slideCrouch0 ? 1 : 0;
    return Math.hypot(P.x - x0, P.z - z0);
  }
  let f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
  let r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  // العصا التناظرية: الاتجاه ٣٦٠° من touch.js (P.sx/P.sz)، والمقدار في P.stick
  if (stick > 0 && (P.sx || P.sz)) { f = -P.sz; r = P.sx; }
  // الجري التلقائي بيمشي لوحده للأمام لحد ما اللاعب يلمس العصا أو يضرب
  if (!f && !r && P.autoRun && !P.dead) f = 1;
  let dx = 0, dz = 0;
  if (f || r) {
    /* تطبيع الاتجاه: قبل كده W+D كانت بتطلع ٧.٣٥ م/ث بدل ٥.٢ لأن الاتجاه مكانش متطبع (√٢ زيادة). */
    const L = Math.hypot(f, r); f /= L; r /= L;
    dx = Math.sin(P.yaw) * -f + Math.cos(P.yaw) * r;
    dz = Math.cos(P.yaw) * -f - Math.sin(P.yaw) * r;
    P.dx = dx; P.dz = dz;
  } else if (P.v > 0.02 && (P.dx || P.dz)) {
    // زحلقة التوقف: الزخم بيمشي في آخر اتجاه لحد ما السرعة تقرب من الصفر (كان بيقف في فريم واحد)
    dx = P.dx; dz = P.dz;
  }
  if (dx || dz) {
    const nx = P.x + dx * sp * dt;
    const nz = P.z + dz * sp * dt;
    // فحص isFinite: أي NaN في المتجه بيوقف اللاعب تمامًا من غير أي error
    let _moved = 0;
    if (isFinite(nx) && !blocked(boxes, BND, nx, P.z)) { P.x = nx; _moved = 1; }
    if (isFinite(nz) && !blocked(boxes, BND, P.x, nz)) { P.z = nz; _moved = 1; }
    if (!_moved && P.autoRun) P.autoRun = 0;   // اتصدم بحاجة ⇒ الجري التلقائي يتلغي
  }
  // قفز وجاذبية: قفزة قصيرة، والطول بيتغيّر مع القعود
  const eye = eyeHeight();
  const feet = P.y - eye;
  const floorY = floorAt(P.x, P.z, feet);
  const target = floorY + eye;
  // «الأرض اختفت من تحتنا» بتتقارن بالأرض نفسها مش بالعين: تغيير الوضع (قعود/انبطاح)
  // بيغيّر ارتفاع العين، وكان بيخلّي اللاعب يقع كل مرة يقعد.
  const prevFloor = (typeof P.floorY === 'number') ? P.floorY : floorY;
  if (!P.grounded) {
    P.vy -= GRAV * dt;
    P.y += P.vy * dt;
    if (P.y <= target) { P.y = target; P.vy = 0; P.grounded = 1; }
  } else if (floorY < prevFloor - 0.35) {
    // الحرف: الأرض اختفت من تحتنا (نزلنا من السطح) — الجاذبية تشتغل
    P.grounded = 0; P.vy = 0;
  } else if (target > P.y + 0.001) {
    // طلوع درجة/سلم: صعود فوري. كان بياخد ١٩٪ من الفرق كل فريم، فاللاعب بيفضل
    // درجتين ورا (١.١٩م في سلم منسوبه ٣.٦م) لأن الهدف بيطلع أسرع من اللحاق.
    P.y = target;
  } else {
    /* ٨ ديسمبر: كان dt*12 ⇒ تغيير الوضعية (قعود/انبطاح) بياخد ~0.5 ثانية
       الجسم فيها بيتحرك لتحت والركبة اتنت بالفعل ⇒ إحساس «بيتزحلق في الأرض».
       dt*30 بيخلص الفرق في ~0.1 ثانية ولسه ناعم. */
    if (P.snapY) { P.y = target; P.snapY = 0; }   // الزحلقة: نزول فوري عشان الجسم ميلفّش في الهوا
    else {
      P.y += (target - P.y) * Math.min(1, dt * 30);
      if (Math.abs(P.y - target) < .01) P.y = target;
    }
  }
  P.floorY = floorY;
  return Math.hypot(P.x - x0, P.z - z0);
}

let lastSpawn = null;

export function tickRespawn(now, spawn) {
  if (!P.dead || now <= P.respawnAt) return false;
  if (spawn) lastSpawn = spawn;
  revive(now, spawn);
  return true;
}

// إحياء كامل: الصحة والفلاج مع بعض. ممنوع أي مسار يرجّع واحدة منهم بس.
function revive(now, spawn) {
  P.dead = 0; P.hp = 100; P.vy = 0; P.grounded = 1; P.respawnAt = 0; P.prone = 0; P.crouch = 0;
  P.v = 0; P.stick = 0; P.autoRun = 0; P.sprint = 0; P.dx = 0; P.dz = 0;
  const sp = spawn || lastSpawn;
  if (sp) { P.x = sp[0]; P.z = sp[1]; }
  hud();
  emit(EV.MATCH_START, { respawn: true });
}

// ---------------------------------------------------------------------------
// الصحة: الباب الوحيد اللي أي حد (شنطة، درع، طقم إسعاف، أي موديول) بيرجّع منه صحة.
// كان ممكن hp يرجع فوق صفر و dead يفضل ١ — وساعتها move() بترفض الحركة للأبد
// والسلاح بيقف، وده بالظبط «مش هقدر أتحرك خالص». لو اللاعب ميّت، الطلب بيترفض.
// ---------------------------------------------------------------------------
export function heal(n) {
  if (P.dead) return 0;
  const amt = Number(n);
  if (!isFinite(amt) || amt <= 0) return 0;
  const before = P.hp;
  P.hp = Math.min(100, P.hp + amt);
  const got = P.hp - before;
  if (got) hud();
  return got;
}

export function isDead() { return !!P.dead; }

// حارس الموت: بيتنادى كل فريم من updateAll.
//  ١) لو الفلاج والصحة اختلفوا، الصحة هي اللي بتتصحّح (الفلاج هو المصدر).
//  ٢) مفيش قفل دائم: في وضع مفيش فيه إحياء (كلاسيك) اللاعب بيرجع بعد DEATH_HOLD_MS
//     بدل ما يفضل ميّت واللعبة شغالة حواليه للأبد.
const DEATH_HOLD_MS = 5000;      // أقصر مدة مسموح تفضل ميّت فيها في وضع بلا إحياء
const SAFETY_REVIVE_MS = 4000;   // شبكة أمان لو الأوضاع/الرئيسي ما حيّوش اللاعب
function guardDead(now) {
  if (!P.dead) return;
  if (P.hp > 0) P.hp = 0;                       // ممنوع الحالة المختلطة
  let st = null;
  try { const md = get('modes'); st = md && md.state ? md.state() : null; } catch (e) { st = null; }
  const phase = st && st.phase;
  if (phase && phase !== 'live') return;        // لسه بيعدّ أو الماتش خلص: modes بيتصرف
  const policy = st && st.cfg && st.cfg.respawn;
  const wait = (policy === 'none' || !policy) ? DEATH_HOLD_MS : SAFETY_REVIVE_MS;
  if (!P.respawnAt) P.respawnAt = now + 3000;
  if (now - P.respawnAt >= wait) revive(now);
}

export function damage(n) {
  if (P.dead) return;
  P.hp -= n;
  emit(EV.PLAYER_HIT, { damage: n, hp: P.hp });
  if (P.hp <= 0) {
    P.hp = 0; P.dead = 1; P.respawnAt = performance.now() + 3000;
    say(D.deathMsg || '', 3000);
    emit(EV.PLAYER_DEATH, {});
  }
  hud();
}

/* ٧٦٠ (طلب علي ٣:٣١): زرار التزحلق في صندوق aux بتاع hud.js
   (registerAction المصدَّر بيضيّع where، فبنستخدم نسخة الـDOM اللي فيها الوسيط الرابع) */
const ICON_SLIDE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4.5a1.6 1.6 0 1 0 0-.001"/><path d="M11 9l3.5 1.6 2.5 3.4"/><path d="M11 9 8 12l3 1.6 1.5 3"/><path d="M3 20h12"/><path d="M15 20h6"/></svg>';
// ٧٦٠: hud.js بيعمل #ph-aux عند الطلب بس، وregisterAction المصدَّر بيرمي where —
// فبنعمل الصندوق بنفسنا (نفس مقاسات hud.js:55) وننقل الزرار جواه، زي lootinv.placeAux
function auxBox() {
  if (typeof document === 'undefined') return null;
  let box = document.querySelector('#ph-aux');
  if (box) return box;
  const ph = document.querySelector('#ph');
  if (!ph) return null;
  box = document.querySelector('#pl-aux');
  if (!box) {
    box = document.createElement('div');
    box.id = 'pl-aux';
    box.style.cssText = 'position:absolute;right:37.1vmin;top:61.2vmin;display:flex;flex-direction:column;gap:2.4vmin;align-items:flex-end;pointer-events:auto';
    if (!document.getElementById('pl-aux-css')) {
      const st = document.createElement('style');
      st.id = 'pl-aux-css';
      st.textContent = '#pl-aux .ab.ab-reg{position:relative;right:auto;top:auto;width:11.6vmin;height:11.6vmin;font-size:0}';
      document.head.appendChild(st);
    }
    ph.appendChild(box);
  }
  return box;
}
export function placeSlideButton(btn) {
  const b = btn || slideBtn;
  if (!b) return false;
  try { const box = auxBox(); if (!box) return false; if (b.parentElement !== box) box.appendChild(b); return true; } catch (e) { return false; }
}
export function hookSlideButton(hud) {
  if (!hud || typeof hud.registerAction !== 'function') return false;
  if (slideBtn && slideBtn.parentNode) { placeSlideButton(slideBtn); return true; }
  try { slideBtn = hud.registerAction('slide', ICON_SLIDE, () => { slide(); }, 'aux'); } catch (e) { slideBtn = null; }
  placeSlideButton(slideBtn);
  return !!slideBtn;
}
let slideBtn = null;

register('player', {
  init() {
    try { import('../ui/hud.js').then((m) => hookSlideButton(m)).catch(() => {}); } catch (e) {}
  },
  update() { guardDead(performance.now()); },
  heal, isDead, toggleProne, slide, toggleAutoRun, setStance, stance,
});

// للاختبارات من غير متصفح (tests/player.test.mjs)
export const __test = { guardDead, revive, heal, isDead, move };
