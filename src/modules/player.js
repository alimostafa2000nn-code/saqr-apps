// player.js — حالة اللاعب: الحركة والتلاصم مع المباني، الصحة، الموت والريسبون.
// مش عارف حاجة عن المشهد أو الكاميرا: main.js بيبعت له المفاتيح والصناديق والحدود.
import { register, EV, emit } from '../shared.js';

export const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, fire: 0, firing: 0, hp: 100, dead: 0, respawnAt: 0 };

let D = {};
export function setup(deps) { D = deps || {}; }
const hud = () => D.hud && D.hud();
const say = (m, ms) => D.toast && D.toast(m, ms);

function blocked(boxes, BND, x, z) {
  if (Math.abs(x) > BND - 1 || Math.abs(z) > BND - 1) return true;
  for (const b of boxes) {
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r), s = Math.sin(b.r);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + .35 && Math.abs(lz) < b.d / 2 + .35) return true;
  }
  return false;
}

// بترجّع المسافة اللي اتحركت فعلاً (عشان الخطوات)
export function move(dt, env) {
  env = env || {};
  const keys = env.keys || {}, boxes = env.boxes || [], BND = env.BND || 125;
  if (P.dead) return 0;
  const x0 = P.x, z0 = P.z;
  const sp = 4.5 * (P.ads ? .6 : 1);
  const f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
  const r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  if (f || r) {
    const nx = P.x + (Math.sin(P.yaw) * -f + Math.cos(P.yaw) * r) * sp * dt;
    const nz = P.z + (Math.cos(P.yaw) * -f - Math.sin(P.yaw) * r) * sp * dt;
    if (!blocked(boxes, BND, nx, P.z)) P.x = nx;
    if (!blocked(boxes, BND, P.x, nz)) P.z = nz;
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
