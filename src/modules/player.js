// player.js — حالة اللاعب: الحركة والتلاصم مع المباني، الصحة، الموت والريسبون.
// مش عارف حاجة عن المشهد أو الكاميرا: main.js بيبعت له المفاتيح والصناديق والحدود.
import { register, EV, emit, get } from '../shared.js';
import { pointBoxes } from '../spatial.js';

export const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, fire: 0, firing: 0, hp: 100, dead: 0, respawnAt: 0,
  crouch: 0, prone: 0, vy: 0, grounded: 1, jumpLock: 0, floorY: 0 };
const EYE_STAND = 1.7, EYE_CROUCH = 1.15, EYE_PRONE = 0.55, GRAV = 13.5;
// 889/882: أرقام الحركة في مكان واحد — التصويب بيبطّأ (889)، والتلقيم بيوقف الجري (882)
export const MOVE = { base: 5.2, ads: 0.6, reload: 0.72 };   // علي ٥:٤٩: «خليها تجري شوية» — ٤.٥ ← ٥.٢ (+١٥٪)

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
  if (P.prone) { P.prone = 0; P.crouch = 0; return 0; }   // من الانبطاح: يقف على طول
  P.crouch = P.crouch ? 0 : 1;
  return P.crouch;
}
// 886: الانبطاح — أبطأ وأثبت. combat.js بيقلل بيه الارتداد والانتشار.
export function toggleProne() {
  if (P.dead || !P.grounded) return P.prone;
  P.prone = P.prone ? 0 : 1;
  if (P.prone) P.crouch = 1;      // الموديل بيستخدم وضع القعدة (مفيش كليب انبطاح)
  return P.prone;
}
// ٧٦٠ (طلب علي ٣:٣١): التزحلق — نزلة على الركبة ومسافة قصيرة، مش قعود
export function slide() {
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (P.dead || !P.grounded) return 0;
  if (P.slideT > 0 || (P.slideCd || 0) > now) return 0;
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
const SLIDE = { ms: 600, cd: 900, mul: 2.4, min: 0.3 };
export function move(dt, env) {
  env = env || {};
  const keys = env.keys || {}, boxes = env.boxes || [], BND = env.BND || 125;
  if (P.dead) return 0;
  // 759: طول ما انت بتعمل حاجة بالضغط المستمر (إنعاش/شيل) مابتتحركش خالص
  if (reviveHeld()) return 0;
  // حاجز dt: أول فريم أو لما التبويب يتجمّد dt بيبقى ٠ أو NaN، وساعتها السرعة تبقى صفر
  // واللاعب يقف. بنحصر dt بين ١ مللي و٥٠ مللي (نفس سقف main.js) وبنطرد NaN.
  if (!isFinite(dt) || dt <= 0) dt = DT_MIN;
  else if (dt > DT_MAX) dt = DT_MAX;
  const x0 = P.x, z0 = P.z;
  // وزن السلاح (speedMul) + الزحف لما تكون مصاب (downSpeed)
  if (P.prone) P.crouch = 1;
  const sp = MOVE.base * (P.ads ? MOVE.ads : 1) * (P.crouch ? .48 : 1) * (P.prone ? .32 : 1)
    * (P.speedMul || 1) * (P.downSpeed || 1) * (reloading() ? MOVE.reload : 1);
  // التزحلق: بيتحرك في اتجاه النظر بسرعة أعلى، والزخم بيقلّ لحد ما يخلص
  if (P.slideT > 0) {
    P.slideT = Math.max(0, P.slideT - dt * 1000);
    P.crouch = 1;
    const k = Math.max(SLIDE.min, P.slideT / SLIDE.ms);
    const sv = MOVE.base * SLIDE.mul * k * (P.speedMul || 1) * (P.downSpeed || 1);
    const sx = P.x - Math.sin(P.yaw) * sv * dt;
    const sz = P.z - Math.cos(P.yaw) * sv * dt;
    if (isFinite(sx) && !blocked(boxes, BND, sx, P.z)) P.x = sx;
    if (isFinite(sz) && !blocked(boxes, BND, P.x, sz)) P.z = sz;
    return Math.hypot(P.x - x0, P.z - z0);
  }
  const f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
  const r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  if (f || r) {
    const nx = P.x + (Math.sin(P.yaw) * -f + Math.cos(P.yaw) * r) * sp * dt;
    const nz = P.z + (Math.cos(P.yaw) * -f - Math.sin(P.yaw) * r) * sp * dt;
    // فحص isFinite: أي NaN في المتجه بيوقف اللاعب تمامًا من غير أي error
    if (isFinite(nx) && !blocked(boxes, BND, nx, P.z)) P.x = nx;
    if (isFinite(nz) && !blocked(boxes, BND, P.x, nz)) P.z = nz;
  }
  // قفز وجاذبية: قفزة قصيرة، والطول بيتغيّر مع القعود
  const eye = P.prone ? EYE_PRONE : P.crouch ? EYE_CROUCH : EYE_STAND;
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
    P.y += (target - P.y) * Math.min(1, dt * 12);
    if (Math.abs(P.y - target) < .01) P.y = target;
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
  heal, isDead, toggleProne, slide,
});

// للاختبارات من غير متصفح (tests/player.test.mjs)
export const __test = { guardDead, revive, heal, isDead, move };
