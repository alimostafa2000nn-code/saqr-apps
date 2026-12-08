// grenades.js — الأدوات التكتيكية: قنبلة، دخان، فلاش، مولوتوف (+ عدّاد وسعة وطبخ).
//
// الاقتراحات اللي بيغطيها: ٦٣٢ (الطبخ) ٦٣٤ (الدخان) ٦٣٥ (الصوت) ٦٣٩ (السعة)
// ٦٤٠ (الارتداد) ٨٠٨ (قنبلة قبل الدخول) ٨٠٩ (الفلاش بياخد النظر) ٨٣٠/٨٩٢ (الدخان غطاء للطرفين)
// ٨٩٣ (قنبلة الصوت بتشيل السمع) ٥١٤ (البوت بيرمي على اللي متحصن) ٦٣٣ (المولوتوف).
//
// الفكرة: الشنطة فيها ٤ أنواع بعدّاد (٦٣٩)، والزرار بترمي النوع المختار. الضغط الطويل
// بيطبخ القنبلة (٦٣٢) — تسيبها بدري تنفجر في وش اللي بترمي عليه، تسيبها كتير تنفجر في إيدك.
// الدخان بيسجّل نفسه في window.__SMOKE_BLOCK، وبوتات القتال بتسأله في losClear (سطرين في bots.js).
import * as THREE from 'three';
import { register, EV, emit, on, get } from '../shared.js';
import { play, preload } from '../audio.js';
import * as IMPACT from './impactfx.js';

const GRAV = -24, SPEED = 17, UP = 5.2, REST = 0.34, EYE = 1.7;

// ضرر اللاعب: main.js مبيمرّرش hurt في ctx، بس بينشر window.__HURT (سطر ٩٦٩).
function hurtP(n) {
  const f = (S.ctx && S.ctx.hurt) || (typeof window !== 'undefined' && window.__HURT);
  if (f) { try { f(n); } catch (e) {} }
}

// الأنواع: n = السعة في الشنطة (٦٣٩)، fuse = الوقت بالملي، r = نصف القطر
export const TYPES = {
  frag:    { ar: 'قنبلة',   n: 18, fuse: 2100, r: 7,  dmg: [110, 22], cool: 1200 },
  smoke:   { ar: 'دخان',    n: 14, fuse: 1500, r: 6,  life: 20000, cool: 1500 },   // ٧٦٠: علي عايزها ٢٠ ثانية
  flash:   { ar: 'صوت',     n: 12, fuse: 1400, r: 9,  blind: 2600, cool: 1500 },
  molotov: { ar: 'مولوتوف', n: 16, fuse: 900,  r: 5,  life: 9000, dmg: [26, 8], cool: 1800 },
  // ٦٣٨: نوع خامس — بيتحط مش بيترمى (place: true)، فالشريط بيلف عليه عادي
  c4:      { ar: 'C4',      n: 2,  fuse: 16000, r: 15, dmg: [420, 60], cool: 2500, place: true },
};
export const ORDER = ['frag', 'smoke', 'flash', 'molotov', 'c4'];

const S = {
  ctx: null, list: [], fx: [], smoke: [], fire: [],
  count: { frag: 18, smoke: 14, flash: 12, molotov: 16 },
  type: 'frag', next: 0,
  cooking: 0, cookStart: 0, nextBot: 0,
  btn: null, chip: null, flashEl: null, flashUntil: 0,
  camp: { x: 0, z: 0, t: 0, next: 0 },
  info: { thrown: 0, boom: 0, hits: 0, kills: 0, blinded: 0, smoked: 0, burned: 0 },
};

const geoBall = new THREE.SphereGeometry(0.12, 10, 8);
const matBall = { frag: new THREE.MeshLambertMaterial({ color: 0x3f4a30 }),
  smoke: new THREE.MeshLambertMaterial({ color: 0x8a8f96 }),
  flash: new THREE.MeshLambertMaterial({ color: 0xd9d2b0 }),
  molotov: new THREE.MeshLambertMaterial({ color: 0x8c4a22 }) };

/* ---------- تكتشرات ---------- */
let SMOKE_TEX = null;
function smokeTex() {
  if (SMOKE_TEX) return SMOKE_TEX;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,255,255,.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  SMOKE_TEX = new THREE.CanvasTexture(c);
  return SMOKE_TEX;
}

// أوبجكت مش ٨ وسائط موضعية: بوليان في النص كان بيزحزح اللي بعده بصمت
// (نفس فئة باج الترابيزة اللي ظهر في السلم). أي وسيط جديد بيبقى بالاسم.
function fxSprite(pos, o) {
  if (!o || typeof o !== 'object') return;
  const s0 = o.s0, s1 = o.s1, color = o.color, life = o.life, opacity = o.opacity;
  const additive = !!o.additive, rise = o.rise || 0;
  const m = new THREE.Sprite(new THREE.SpriteMaterial({
    map: smokeTex(), color, transparent: true, opacity, depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  }));
  m.position.copy(pos); m.scale.setScalar(s0); m.renderOrder = 3;
  S.ctx.scene.add(m);
  S.fx.push({ m, t: 0, life, r0: s0, r1: s1, opacity, kind: 'sprite', rise });
}

/* ---------- الدخان (٦٣٤ / ٨٣٠ / ٨٩٢) ---------- */
// كل ستارة دخان: مركز + نصف قطر + وقت. البوتات بتسأل __SMOKE_BLOCK قبل ما تشوف.
function spawnSmoke(p) {
  const t = TYPES.smoke;
  const cloud = { x: p.x, z: p.z, r: t.r * 0.85, until: performance.now() + t.life };
  S.smoke.push(cloud);
  S.info.smoked++;
  for (let i = 0; i < 16; i++) {
    const q = p.clone().add(new THREE.Vector3((Math.random() - .5) * t.r * 1.1, 0.5 + Math.random() * 1.8, (Math.random() - .5) * t.r * 1.1));
    fxSprite(q, { s0: 1.4, s1: 4.6 + Math.random() * 2.4, color: 0xdadfe2, life: t.life * 0.9, opacity: 0.62, additive: false, rise: 0.25 });
  }
  return cloud;
}
// نقطة القطع بين شعاع ودايرة دخان (٢D) — بيرجّع true لو الشعاع بيعدي من الدخان
function segHitsSmoke(x0, z0, x1, z1, now) {
  for (let i = 0; i < S.smoke.length; i++) {
    const s = S.smoke[i];
    if (now > s.until) continue;
    const dx = x1 - x0, dz = z1 - z0;
    const L2 = dx * dx + dz * dz || 1e-6;
    let t = ((s.x - x0) * dx + (s.z - z0) * dz) / L2;
    t = Math.max(0, Math.min(1, t));
    const px = x0 + dx * t, pz = z0 + dz * t;
    if ((px - s.x) ** 2 + (pz - s.z) ** 2 < s.r * s.r) return true;
  }
  return false;
}

/* ---------- ضرر البوت من القنبلة ----------
   مهم: مش بنعمل قتل هنا. bots.js هو المالك الوحيد لانتقال الموت (alive=false، deadAt،
   الكيلفيد، إعادة التوليد) وبيعملها بنفسه أول فريم يشوف hp<=0.
   لو عملناها هنا كنا بنطلع سطرين في الكيلفيد ونحسب القتل مرتين. */
function hurtBotBy(b, dmg) {
  if (!b || typeof b.hp !== 'number') return false;
  // ٧٦٠ (علي ٤:٣٣): الانفجار والحرق كمان مابيأذوش الزميل — بنرجّع false عشان اللي بينادي مايحسبش إصابة
  try { const BM = get('bots'); if (BM && BM.sameTeam && BM.sameTeam({ team: 0 }, b)) return false; } catch (e) {}
  const was = b.hp;
  b.hp = was - dmg;
  if (was > 0 && b.hp <= 0) S.info.kills++;   // عدّاد محلي للعرض بس
}

/* ---------- المولوتوف (٦٣٣) ---------- */
function spawnFire(p) {
  const t = TYPES.molotov;
  S.fire.push({ x: p.x, z: p.z, r: t.r, until: performance.now() + t.life, tick: 0 });
  for (let i = 0; i < 10; i++) {
    const q = p.clone().add(new THREE.Vector3((Math.random() - .5) * t.r, 0.25, (Math.random() - .5) * t.r));
    fxSprite(q, { s0: 1.0, s1: 2.6, color: 0xff7a1f, life: t.life * 0.8, opacity: 0.8, additive: true, rise: 1.1 });
  }
}

/* ---------- الفلاش (٦٣٥ / ٨٠٩ / ٨٩٣) ---------- */
/* مفيش إصابة زميل (قرار علي ٤:٤٢): أي ضرر غير مباشر بيتحسب على فريق الرامي.
   rawTeam: رقم فريق البوت، أو 'player' للاعب نفسه. */
function teamFilter(rawTeam) {
  const self = rawTeam === 'player';
  const t = (rawTeam === null || rawTeam === undefined) ? null : (self ? 0 : (rawTeam | 0));
  return {
    self,
    sameTeam: (tm) => t !== null && ((tm | 0) === t),
    hitsPlayer: () => !(t === 0 && !self)   /* قنبلة الزميل مش بتأذي اللاعب، وقنبلة إيدك بتأذيك */
  };
}

function flashAt(p, team) {
  const t = TYPES.flash, now = performance.now();
  const TF = teamFilter(team === undefined ? null : team);
  fxSprite(p, { s0: 1.0, s1: 7.0, color: 0xffffff, life: 260, opacity: 1, additive: true, rise: 0 });
  fxSprite(p, { s0: 0.8, s1: 4.0, color: 0xfff2c0, life: 420, opacity: 0.85, additive: true, rise: 0 });
  const bots = (S.ctx && S.ctx.bots) || [];
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible) continue;
    if (TF.sameTeam(b.team)) continue;                 // زميل الرامي: مش بيتعمّى
    const d = b.m.position.distanceTo(p);
    if (d > t.r) continue;
    // البوتات بتقرأ nextShot/restUntil قبل ما تضرب → تعمية حقيقية من غير لمس bots.js
    const blind = t.blind * (1 - d / t.r) + 400;
    b.nextShot = Math.max(b.nextShot || 0, now + blind);
    b.restUntil = Math.max(b.restUntil || 0, now + blind);
    S.info.blinded++;
  }
  // اللاعب: شاشة بيضا لو الفلاش قدامه
  const P = S.ctx && S.ctx.P;
  if (P) {
    const d = Math.hypot(P.x - p.x, P.z - p.z);
    if (d <= t.r) {
      const k = 1 - d / t.r;
      showFlash(900 + 1200 * k);
    }
  }
}
function showFlash(ms) {
  if (!S.flashEl) {
    const d = document.createElement('div');
    d.id = 'wpn-flash';
    d.style.cssText = 'position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:80;transition:opacity .12s';
    document.body.appendChild(d);
    S.flashEl = d;
  }
  S.flashEl.style.opacity = 0.92;
  S.flashUntil = performance.now() + ms;
}

/* ---------- الانفجار (٦٧) ---------- */
function explodeAt(p, spec) {
  const ctx = S.ctx;
  if (!ctx) return;
  S.info.boom++;
  const t = spec || TYPES.frag;
  const TF = teamFilter((spec && spec.team !== undefined) ? spec.team : null);
  try { play('explosions/explosion_1.ogg', { vol: 1, rate: 0.94 + Math.random() * 0.12 }); } catch (e) {}
  try { IMPACT.playImpactAt(p, 1); } catch (e) {}   // ٩:٣٦ صوت الاصطدام بالسطح تحت الانفجار (غير صوت الانفجار فوق) — خامة الأرض من راي كاست لتحت، وإلا concrete
  fxSprite(p, { s0: 1.2, s1: 6.0, color: 0xffe08a, life: 240, opacity: 1.0, additive: true, rise: 0 });
  fxSprite(p, { s0: 0.9, s1: 5.0, color: 0xff7a1f, life: 480, opacity: 0.9, additive: true, rise: 0.5 });
  for (let i = 0; i < 6; i++) {
    const q = p.clone().add(new THREE.Vector3((Math.random() - .5) * 2.4, 0.4 + Math.random() * 1.2, (Math.random() - .5) * 2.4));
    fxSprite(q, { s0: 0.8, s1: 3.0 + Math.random() * 1.6, color: 0x8c8378, life: 900 + Math.random() * 500, opacity: 0.5, additive: false, rise: 0.8 });
  }
  const bots = ctx.bots || [];
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible) continue;
    if (TF.sameTeam(b.team)) continue;                 // زميل الرامي: مفيش ضرر
    const d = b.m.position.distanceTo(p);
    if (d > t.r) continue;
    const k = 1 - d / t.r;
    const dmg = Math.round(t.dmg[1] + (t.dmg[0] - t.dmg[1]) * k * k);
    if (hurtBotBy(b, dmg) === false) continue;
    S.info.hits++;
    // نفس عقد main.js: target نص، و by عشان السكوربورد يحسب الضرر للاعب
    try { emit(EV.HIT, { target: 'bot' + bots.indexOf(b), damage: dmg, by: 'player', point: b.m.position.clone(), head: false }); } catch (e) {}
  }
  // اللاعب كمان بياخد ضرر لو واقف في الانفجار
  const P = ctx.P;
  if (P && !P.dead && (ctx.hurt || window.__HURT) && TF.hitsPlayer()) {
    const d = Math.hypot(P.x - p.x, P.z - p.z);
    if (d < t.r) hurtP(Math.round((t.dmg[1] + (t.dmg[0] - t.dmg[1]) * (1 - d / t.r) ** 2) * 0.6));
  }
}

/* ---------- C4 (٦٢٦ · ٦٣٦ · ٦٣٧ · ٦٣٨ + API ٧٣٠) ---------- */
// C4 مش قنبلة بترميها: بتتحط في مكان، بتسلّح بعد لحظة، وبتفجّر بعد ١٦ ثانية أو بأمر من اللي حطها.
// نفس مسار انفجار القنبلة، بس بمدى وضرر أكبر.
const C4 = { fuse: 16000, arm: 800, r: 15, dmg: [420, 60], max: 4, list: [], seq: 0, geo: null, mat: null };

// ضرر الانفجار على مسافة معيّنة — صافية عشان تتست من غير مشهد
export function c4BlastDamage(d, r, dmg) {
  const rr = r || C4.r, dd = dmg || C4.dmg;
  if (!(d >= 0)) return 0;
  if (d > rr) return 0;
  const k = 1 - d / rr;
  return Math.round(dd[1] + (dd[0] - dd[1]) * k * k);
}
export function c4CanPlace(n) { return (n | 0) < C4.max; }
// عدّاد الشحنات: الاقتصاد هو مصدر الحقيقة لو صدّره (c4Charges() أو M.c4)،
// وإلا عدّاد الشريط المحلي. القرار (نسمح ولا لأ) بيفضل هنا في الشريط.
export function c4Charges() {
  try {
    const e = get('economy');
    if (e) {
      if (typeof e.c4Charges === 'function') { const v = e.c4Charges(); if (typeof v === 'number' && isFinite(v)) return Math.max(0, v); }
      if (e.M && typeof e.M.c4 === 'number' && isFinite(e.M.c4)) return Math.max(0, e.M.c4);
    }
  } catch (_) {}
  return Math.max(0, (S.count && S.count.c4) | 0);
}
// تحطيط بنتيجة مفهومة بدل بوليـان صامت
export function c4TryPlace(x, z, team) {
  const tm = team || 'player';
  if (tm === 'player' && c4Charges() <= 0) return { ok: false, why: 'no_charge' };
  if (!c4CanPlace(C4.list.length)) return { ok: false, why: 'max_charges' };
  const id = placeC4(x, z, tm);
  if (id == null) return { ok: false, why: 'no_scene' };
  return { ok: true, id };
}
export function c4List() {
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  return C4.list.map(c => ({ id: c.id, x: +c.x.toFixed(2), z: +c.z.toFixed(2), team: c.team, boomIn: Math.max(0, Math.round(c.boomAt - now)) }));
}

function c4Mesh() {
  if (!C4.geo) {
    C4.geo = new THREE.BoxGeometry(0.34, 0.12, 0.24);
    C4.mat = new THREE.MeshLambertMaterial({ color: 0x2b2b2b });
  }
  return new THREE.Mesh(C4.geo, C4.mat);
}

// ٧٣٠: نفس شكل throwAt — فريق القتال يحط شحنة في إحداثيات
export function placeC4(x, z, team) {
  const ctx = S.ctx;
  if (!ctx || !ctx.scene || !isFinite(x) || !isFinite(z)) return null;
  // اللاعب مش بيحط شحنة من غير عدّاد (فريق القتال بيمرّر team تانية فمش بيتأثر)
  if ((team || 'player') === 'player' && c4Charges() <= 0) return null;
  if (!c4CanPlace(C4.list.length)) return null;
  const y = (ctx.P && isFinite(ctx.P.y)) ? ctx.P.y - 1.25 : 0.4;
  const m = c4Mesh();
  m.position.set(x, y, z);
  ctx.scene.add(m);
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const c = { id: ++C4.seq, x, z, y, team: team || 'player', m, placedAt: now, armAt: now + C4.arm, boomAt: now + C4.fuse };
  C4.list.push(c);
  try { emit('c4_placed', { id: c.id, x, z, team: c.team }); } catch (e) {}
  return c.id;
}

export function detonateC4(id) {
  const i = C4.list.findIndex(c => c.id === id);
  if (i < 0) return false;
  const c = C4.list[i];
  C4.list.splice(i, 1);
  try { if (S.ctx && S.ctx.scene) S.ctx.scene.remove(c.m); } catch (e) {}
  explodeAt(new THREE.Vector3(c.x, c.y + 0.2, c.z), { ar: 'C4', r: C4.r, dmg: C4.dmg, team: c.team });
  try { emit('c4_boom', { id: c.id, x: c.x, z: c.z, team: c.team }); } catch (e) {}
  return true;
}

export function detonateTeam(team) {
  let n = 0;
  for (const c of C4.list.slice()) if (!team || c.team === team) n += detonateC4(c.id) ? 1 : 0;
  return n;
}

function c4Tick(now) {
  for (let i = C4.list.length - 1; i >= 0; i--) {
    if (now >= C4.list[i].boomAt) detonateC4(C4.list[i].id);
  }
}

/* ---------- الرمي ---------- */
function throwNow(type) {
  const ctx = S.ctx;
  if (!ctx || !ctx.camera) return false;
  const now = performance.now();
  const ty = TYPES[type] || TYPES[S.type];
  if (now < S.next) return false;
  if ((S.count[type] || 0) <= 0) return false;
  S.next = now + (ty.cool || 1000);
  S.count[type]--;
  S.info.thrown++;

  const cam = ctx.camera;
  const dir = new THREE.Vector3();
  cam.getWorldDirection(dir);
  const org = cam.position.clone().addScaledVector(dir, 0.55).add(new THREE.Vector3(0, -0.12, 0));
  const m = new THREE.Mesh(geoBall, matBall[type] || matBall.frag);
  m.castShadow = true;
  m.position.copy(org);
  ctx.scene.add(m);
  const fuse = (S.cooking > 0) ? Math.max(60, ty.fuse - S.cooking) : ty.fuse;
  S.list.push({
    m, type, fuse, team: 'player',
    v: new THREE.Vector3(dir.x * SPEED, dir.y * SPEED + UP, dir.z * SPEED),
    born: now,
  });
  S.cooking = 0;
  paintChip();
  return true;
}

/* ---------- طبخ القنبلة (٦٣٢) ---------- */
function startCook() {
  const now = performance.now();
  if (now < S.next || (S.count[S.type] || 0) <= 0) return false;
  S.cooking = 0; S.cookStart = now;
  return true;
}
function releaseCook() {
  if (!S.cookStart) return false;
  // C4 مش بترمى: بتنزل عند رجلين اللاعب في مكانه
  if ((TYPES[S.type] || {}).place) {
    S.cookStart = 0; S.cooking = 0;
    const P = S.ctx && S.ctx.P;
    if (!P) return false;
    const r = c4TryPlace(P.x, P.z, 'player');
    if (!r.ok) { S.lastC4Refuse = r.why; paintChip(); return false; }   // no_charge / max_charges
    S.lastC4Refuse = null;
    S.count.c4 = Math.max(0, (S.count.c4 || 0) - 1);
    S.next = performance.now() + 900;
    paintChip();
    return true;
  }
  const held = performance.now() - S.cookStart;
  S.cookStart = 0;
  const fuse = (TYPES[S.type] || TYPES.frag).fuse;
  if (held >= fuse) {           // فضلت في إيدك كتير: بتنفجر فيك
    S.count[S.type] = Math.max(0, (S.count[S.type] || 0) - 1);
    const P = S.ctx && S.ctx.P;
    const p = new THREE.Vector3(P ? P.x : 0, 0.9, P ? P.z : 0);
    explodeAt(p, Object.assign({}, TYPES.frag, { team: 'player' }));
    S.cooking = 0;
    paintChip();
    return true;
  }
  S.cooking = held;
  return throwNow(S.type);
}

/* ---------- فيزيا ---------- */
function stepOne(g, dt) {
  const ctx = S.ctx;
  g.t += dt;
  const v = g.v;
  v.y += GRAV * dt;
  const nx = g.m.position.x + v.x * dt;
  const nz = g.m.position.z + v.z * dt;
  let ny = g.m.position.y + v.y * dt;
  if (ny < 0.12) {
    ny = 0.12;
    if (Math.abs(v.y) > 1.2) { v.y = -v.y * REST; v.x *= 0.72; v.z *= 0.72; }
    else { v.y = 0; v.x *= 0.9; v.z *= 0.9; }
  }
  // ارتداد عن الحيطة (٦٤٠)
  const boxes = ctx.boxes || [];
  for (const b of boxes) {
    if (ny > (b.h || 3)) continue;
    const dx = nx - b.x, dz = nz - b.z;
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    const hw = (b.w || 1) / 2 + 0.12, hd = (b.d || 1) / 2 + 0.12;
    if (Math.abs(lx) < hw && Math.abs(lz) < hd) {
      const px = hw - Math.abs(lx), pz = hd - Math.abs(lz);
      if (px < pz) { const sx = (lx > 0 ? 1 : -1) * px; g.m.position.x += sx * c; g.m.position.z += -sx * s; v.x = -v.x * REST; v.z = -v.z * REST; }
      else { const sz = (lz > 0 ? 1 : -1) * pz; g.m.position.x += sz * s; g.m.position.z += sz * c; v.x = -v.x * REST; v.z = -v.z * REST; }
      return;
    }
  }
  g.m.position.set(nx, ny, nz);
  g.m.rotation.x += dt * 8;
  g.m.rotation.z += dt * 5;
}

/* ---------- ٥١٤: البوت بيرمي على اللي متحصن ---------- */
// لو اللاعب واقف في مكانه (مش بيتحرك) وبوت قريب منه ومش شايفه (متحصن)، البوت بيرمي قنبلة عليه.
function campTick(dt, now) {
  const ctx = S.ctx;
  if (!ctx || !ctx.P) return;
  const P = ctx.P;
  if (P.dead) { S.camp.t = 0; return; }
  const moved = Math.hypot(P.x - S.camp.x, P.z - S.camp.z);
  S.camp.x = P.x; S.camp.z = P.z;
  if (moved > 0.35) { S.camp.t = 0; return; }
  S.camp.t += dt;
  if (S.camp.t < 5 || now < S.camp.next) return;
  const bots = ctx.bots || [];
  let thrower = null;
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible || b.team === 0) continue;
    const d = Math.hypot(b.m.position.x - P.x, b.m.position.z - P.z);
    if (d < 6 || d > 26) continue;
    thrower = b; break;
  }
  if (!thrower) return;
  S.camp.next = now + 14000;
  S.camp.t = 0;
  // قنبلة بتيجي من ناحية البوت على مكان اللاعب
  spawnBotThrow(
    new THREE.Vector3(thrower.m.position.x, 1.4, thrower.m.position.z),
    new THREE.Vector3(P.x, 0.9, P.z), 'frag', now);
}

/* ---------- رمي البوت: من نقطة لنقطة ---------- */
// نفس مسار المقذوف اللي throwNow بتستخدمه (نفس S.list ونفس الفيزيا والانفجار)،
// بس البداية مكان الرامي والنهاية إحداثيات، مش اتجاه كاميرا.
function spawnBotThrow(from, to, type, now, team) {
  const ctx = S.ctx;
  if (!ctx || !ctx.scene) return false;
  const m = new THREE.Mesh(geoBall, matBall[type] || matBall.frag);
  m.castShadow = true;
  m.position.copy(from);
  ctx.scene.add(m);
  const dist = from.distanceTo(to);
  const tf = Math.max(0.55, dist / SPEED);
  S.list.push({
    m, type: type || 'frag', fuse: 1400 + tf * 1000,
    v: new THREE.Vector3((to.x - from.x) / tf, (to.y - from.y) / tf + 4.8, (to.z - from.z) / tf),
    born: now, fromBot: true, team: (team === undefined ? null : team),
  });
  S.info.thrown++;
  return true;
}

/**
 * يرمي قنبلة على إحداثيات معينة — للبوتات (٥١٤: قنبلة على اللاعب المتحصّن).
 * البداية = أقرب بوت حي من الفريق المطلوب (مش محتاج كاميرا ولا مؤشر).
 * @param {number} x @param {number} z نقطة الهدف على الأرض
 * @param {number} [team] فريق الرامي (٠ = اللاعب، ١ = العدو). لو مش متحدد: أي بوت حي.
 * @returns {boolean} true لو القنبلة اترمت
 */
export function throwAt(x, z, team) {
  const ctx = S.ctx;
  if (!ctx || !ctx.scene) return false;
  if (typeof x !== 'number' || typeof z !== 'number' || !isFinite(x) || !isFinite(z)) return false;
  const now = performance.now();
  if (now < S.nextBot) return false;
  const bots = ctx.bots || [];
  let best = null, bd = Infinity;
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible) continue;
    if (team !== undefined && team !== null && b.team !== team) continue;
    if (team === undefined && b.team === 0) continue;
    const d = Math.hypot(b.m.position.x - x, b.m.position.z - z);
    if (d < bd) { bd = d; best = b; }
  }
  if (!best || bd > 45) return false;
  S.nextBot = now + 1200;
  return spawnBotThrow(
    new THREE.Vector3(best.m.position.x, 1.4, best.m.position.z),
    new THREE.Vector3(x, 0.9, z), 'frag', now, best.team);
}

/* ---------- الزرار ---------- */
function paintChip() {
  if (!S.chip) return;
  const t = TYPES[S.type];
  S.chip.textContent = t.ar + ' · ' + AR(S.count[S.type] || 0);
  if (S.btn) S.btn.textContent = t.ar;
}
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

function makeUi() {
  if (S.btn) return;
  const touch = ('ontouchstart' in window) || /Android|iPhone/i.test(navigator.userAgent) || location.search.includes('touch');
  if (!touch) return;
  const b = document.createElement('div');
  b.id = 'gren_btn';
  // مكان الزرار: الشريط الفاضي بين عمود الحركة (فوق) وعدّاد الذخيرة (تحت).
  // vmin مش نسبة من الطول، عشان يفضل في نفس المكان في الوضعين الطولي والعرضي.
  b.style.cssText = 'position:fixed;right:calc(12.2vmin + env(safe-area-inset-right,0px));bottom:calc(50vmin + env(safe-area-inset-bottom,0px));width:12vmin;height:12vmin;border-radius:50%;' +
    'display:flex;align-items:center;justify-content:center;background:#2f3a2688;border:2px solid #c9d6a8;' +
    'color:#eef3e0;font:600 2.6vmin/1 system-ui,sans-serif;z-index:6;touch-action:none;user-select:none;-webkit-user-select:none';
  b.addEventListener('pointerdown', e => { e.preventDefault(); startCook(); });
  b.addEventListener('pointerup', e => { e.preventDefault(); releaseCook(); });
  b.addEventListener('pointercancel', () => { S.cookStart = 0; });
  document.body.appendChild(b);
  S.btn = b;
  const chip = document.createElement('div');
  chip.id = 'gren_chip';
  // الشرطة جنب الزرار على الشمال، مش فوقه — فوقه عمود الحركة
  chip.style.cssText = 'position:fixed;right:calc(12.2vmin + env(safe-area-inset-right,0px));bottom:calc(64vmin + env(safe-area-inset-bottom,0px));min-width:12vmin;text-align:center;padding:.6vmin 1vmin;' +
    'border-radius:10px;background:#00000066;border:1px solid #ffffff3a;color:#fff;font:700 1.8vmin/1 system-ui;z-index:6;touch-action:manipulation';
  chip.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    const i = ORDER.indexOf(S.type);
    S.type = ORDER[(i + 1) % ORDER.length];
    paintChip();
  });
  document.body.appendChild(chip);
  S.chip = chip;
  paintChip();
}

// للاختبارات: الوصول لحالة الشريط الداخلية من غير مشهد
export const __test = { S, C4 };

/* ---------- الهوكس ---------- */
function publishHooks() {
  if (typeof window === 'undefined') return;
  // بوتات القتال بتسأل الدالة دي في losClear (سطرين في bots.js) → الدخان بيحجب عن الطرفين (٨٩٢)
  window.__SMOKE_BLOCK = (x0, z0, x1, z1) => segHitsSmoke(x0, z0, x1, z1, performance.now());
  window.__GREN = {
    throw: (t) => throwNow(t || S.type), cook: () => startCook(), release: () => releaseCook(),
    boomAt: (x, z) => explodeAt(new THREE.Vector3(x, 0.6, z)),
    throwAt: (x, z, team) => throwAt(x, z, team),
    placeC4: (x, z, team) => placeC4(x, z, team),
    c4TryPlace: (x, z, team) => c4TryPlace(x, z, team),
    c4Charges: () => c4Charges(),
    detonateC4: (id) => detonateC4(id),
    detonateTeam: (team) => detonateTeam(team),
    c4: () => c4List(),
    smokeAt: (x, z) => spawnSmoke(new THREE.Vector3(x, 0.8, z)),
    fireAt: (x, z) => spawnFire(new THREE.Vector3(x, 0.6, z)),
    flashAt: (x, z) => flashAt(new THREE.Vector3(x, 1.2, z)),
    type: (t) => { if (t && TYPES[t]) { S.type = t; paintChip(); } return S.type; },
    count: (t) => S.count[t || S.type],
    blocked: (x0, z0, x1, z1) => segHitsSmoke(x0, z0, x1, z1, performance.now()),
    state: () => ({ type: S.type, count: { ...S.count }, thrown: S.info.thrown, boom: S.info.boom,
      hits: S.info.hits, kills: S.info.kills, blinded: S.info.blinded, smoked: S.info.smoked,
      burned: S.info.burned, live: S.list.length, smoke: S.smoke.length, fire: S.fire.length,
      fx: S.fx.length, next: Math.round(S.next), cooking: S.cooking, c4Charges: c4Charges(), c4Refuse: S.lastC4Refuse || null }),
    canThrow: () => performance.now() >= S.next,
  };
}

/* ---------- ماتش جديد: الشنطة بترجع مليانة واللي فاضل من الماتش القديم بيتشال ---------- */
function resetForMatch() {
  for (const g of S.list) { try { if (g.m && g.m.parent) g.m.parent.remove(g.m); } catch (e) {} }
  S.list.length = 0;
  for (const f of S.fx) {
    try { if (f.m && f.m.parent) f.m.parent.remove(f.m); } catch (e) {}
    try { if (f.m && f.m.material) f.m.material.dispose(); } catch (e) {}
  }
  S.fx.length = 0;
  S.smoke.length = 0; S.fire.length = 0;
  S.cooking = 0; S.cookStart = 0; S.next = 0; S.nextBot = 0;
  S.camp.x = 0; S.camp.z = 0; S.camp.t = 0; S.camp.next = 0;
  for (const k of ORDER) S.count[k] = TYPES[k].n;
  for (const k of Object.keys(S.info)) S.info[k] = 0;
  paintChip();
}

register('grenades', {
  init(ctx) {
    S.ctx = ctx;
    publishHooks();
    // تسخين أول استخدام: التكستشر والصوت بيتجهّزوا وقت بداية الماتش مش وقت أول انفجار
    try { smokeTex(); } catch (e) {}
    try { preload(['explosions/explosion_1.ogg']); } catch (e) {}
    // ماتش جديد (مش respawn): الشنطة ترجع مليانة والدخان/النار اللي فاضل من الماتش اللي فات يتشال
    on(EV.MATCH_START, d => { if (!d || !d.respawn) resetForMatch(); });
    if (S.uiBuilt) return;
    S.uiBuilt = 1;
    try {
      makeUi();
      addEventListener('keydown', e => {
        if (e.code === 'KeyG' && !e.repeat) throwNow(S.type);
        if (e.code === 'KeyH' && !e.repeat) { const i = ORDER.indexOf(S.type); S.type = ORDER[(i + 1) % ORDER.length]; paintChip(); }
      });
    } catch (e) { console.warn('[grenades] ui failed', e); }
  },

  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx || !ctx.scene) return;
    const d = Math.min(dt || 0.016, 0.2);
    const t = now || performance.now();

    c4Tick(t);
    for (let i = S.list.length - 1; i >= 0; i--) {
      const g = S.list[i];
      let rem = d;
      while (rem > 0.0001) { const st = Math.min(rem, 0.033); stepOne(g, st); rem -= st; }
      if (t - g.born >= g.fuse) {
        const p = g.m.position.clone();
        if (g.type === 'smoke') spawnSmoke(p);
        else if (g.type === 'flash') flashAt(p, g.team);
        else if (g.type === 'molotov') spawnFire(p);
        else explodeAt(p, Object.assign({}, TYPES[g.type] || TYPES.frag, { team: g.team }));
        ctx.scene.remove(g.m);
        S.list.splice(i, 1);
      }
    }

    // المولوتوف: ضرر على اللي واقف في النار
    for (let i = S.fire.length - 1; i >= 0; i--) {
      const f = S.fire[i];
      f.tick += d;
      if (f.tick >= 0.5) {
        f.tick = 0;
        for (const b of (ctx.bots || [])) {
          if (!b || !b.m || !b.m.visible) continue;
          if (Math.hypot(b.m.position.x - f.x, b.m.position.z - f.z) > f.r) continue;
          const dmg = TYPES.molotov.dmg[1];
          if (hurtBotBy(b, dmg) === false) continue;
          S.info.burned++;
          try { emit(EV.HIT, { target: 'bot' + (ctx.bots || []).indexOf(b), damage: dmg, by: 'player', point: b.m.position.clone(), head: false }); } catch (e) {}
        }
        const P = ctx.P;
        if (P && !P.dead && Math.hypot(P.x - f.x, P.z - f.z) <= f.r) hurtP(TYPES.molotov.dmg[1] * 0.5);
      }
      if (t > f.until) S.fire.splice(i, 1);
    }
    // تنضيف الدخان المنتهي
    for (let i = S.smoke.length - 1; i >= 0; i--) if (t > S.smoke[i].until) S.smoke.splice(i, 1);

    // ٥١٤: البوت بيرمي على اللي متحصن
    campTick(d, t);

    // الفلاش بيتطفي
    if (S.flashEl && S.flashUntil && t > S.flashUntil) { S.flashEl.style.opacity = 0; S.flashUntil = 0; }

    for (let i = S.fx.length - 1; i >= 0; i--) {
      const f = S.fx[i];
      f.t += d * 1000;
      const k = Math.min(1, f.t / f.life);
      const r = f.r0 + (f.r1 - f.r0) * Math.sqrt(k);
      f.m.scale.setScalar(r);
      f.m.material.opacity = f.opacity * Math.pow(1 - k, 1.4);
      if (f.rise) f.m.position.y += d * f.rise;
      if (k >= 1) {
        ctx.scene.remove(f.m);
        // مهم: كل الـSprites في three بيشاركوا نفس الـgeometry — مينفعش نعملها dispose هنا
        if (!f.m.isSprite && f.m.geometry) { try { f.m.geometry.dispose(); } catch (e) {} }
        try { f.m.material.dispose(); } catch (e) {}
        S.fx.splice(i, 1);
      }
    }
    if (S.btn) S.btn.style.opacity = (t >= S.next && (S.count[S.type] || 0) > 0) ? '1' : '0.45';
  },
  // main.js:1100 بينادي get('grenades').throwAt — كانت مش على الـMOD فقنابل البوتات كانت بتتشال بصمت
  throwAt: (x, z, team) => throwAt(x, z, team),
  state: () => ({ type: S.type, live: S.list.length, smoke: S.smoke.length, fire: S.fire.length }),
  type: t => { if (t && TYPES[t]) { S.type = t; paintChip(); } return S.type; },
});
