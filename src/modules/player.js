// player.js — حالة اللاعب: الحركة والتلاصم مع المباني، الصحة، الموت والريسبون.
// مش عارف حاجة عن المشهد أو الكاميرا: main.js بيبعت له المفاتيح والصناديق والحدود.
import { register, EV, emit } from '../shared.js';
import { pointBoxes } from '../spatial.js';

export const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, fire: 0, firing: 0, hp: 100, dead: 0, respawnAt: 0,
  crouch: 0, vy: 0, grounded: 1, jumpLock: 0 };
const EYE_STAND = 1.7, EYE_CROUCH = 1.15, GRAV = 13.5;

export function toggleCrouch() { P.crouch = P.crouch ? 0 : 1; return P.crouch; }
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
  if (Math.abs(x) > BND - 1 || Math.abs(z) > BND - 1) return true;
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
export function move(dt, env) {
  env = env || {};
  const keys = env.keys || {}, boxes = env.boxes || [], BND = env.BND || 125;
  if (P.dead) return 0;
  const x0 = P.x, z0 = P.z;
  const sp = 4.5 * (P.ads ? .6 : 1) * (P.crouch ? .48 : 1);
  const f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
  const r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  if (f || r) {
    const nx = P.x + (Math.sin(P.yaw) * -f + Math.cos(P.yaw) * r) * sp * dt;
    const nz = P.z + (Math.cos(P.yaw) * -f - Math.sin(P.yaw) * r) * sp * dt;
    if (!blocked(boxes, BND, nx, P.z)) P.x = nx;
    if (!blocked(boxes, BND, P.x, nz)) P.z = nz;
  }
  // قفز وجاذبية: قفزة قصيرة، والطول بيتغيّر مع القعود
  const eye = P.crouch ? EYE_CROUCH : EYE_STAND;
  const feet = P.y - eye;
  const target = floorAt(P.x, P.z, feet) + eye;
  if (!P.grounded) {
    P.vy -= GRAV * dt;
    P.y += P.vy * dt;
    if (P.y <= target) { P.y = target; P.vy = 0; P.grounded = 1; }
  } else if (target < P.y - 0.08) {
    // الحرف: الأرض اختفت من تحتنا (نزلنا من السطح) — الجاذبية تشتغل
    P.grounded = 0; P.vy = 0;
  } else {
    P.y += (target - P.y) * Math.min(1, dt * 12);
    if (Math.abs(P.y - target) < .01) P.y = target;
  }
  return Math.hypot(P.x - x0, P.z - z0);
}

export function tickRespawn(now, spawn) {
  if (!P.dead || now <= P.respawnAt) return false;
  P.dead = 0; P.hp = 100;
  if (spawn) { P.x = spawn[0]; P.z = spawn[1]; }
  hud();
  emit(EV.MATCH_START, { respawn: true });
  return true;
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

register('player', { init() {}, update() {} });
