// src/modules/impactfx.js — شرر وغبار لحظة اصطدام الرصاصة بالسطح.
//
// الفكرة: الأثر الثابت (الحفرة) بيتحط في decals.js، واللي ناقص هنا هو اللحظة:
// شرارة صغيرة بتطير من نقطة الاصطدام + سحابة غبار بلون السطح، بتختفي في نص ثانية.
//
// الأداء (موبايل أولاً):
//   - مفيش تخصيص وقت الطلق: بول (pool) ثابت من MAX جزيء بيتعمل مرة واحدة عند أول رصاصة.
//   - سقف ثابت MAX، وأقدم جزيء بيتكتب عليه (ring buffer) — مفيش تراكم مهما ضربت.
//   - التكستشر واحد بـcanvas مرة واحدة. مفيش مواد جديدة بعد أول استخدام.
//
// العقد: register('impactfx', { init(ctx), update(dt, now) })
// بيسمع EV.SHOT ({origin, dir, weapon, hit}) — نفس الحدث اللي decals.js بيستخدمه.
import * as THREE from 'three';
import { register, on, EV, game } from '../shared.js';

export const MAX = 64;                       // سقف الجزيئات كلها (غبار + شرر) — رقم علي طلبه
const DUST = 3, SPARK = 3;            // عدد الجزيئات لكل طلقة
const LIFE = { dust: 0.55, spark: 0.26 };

const COL = {                          // لون الغبار حسب السطح
  sand: 0xd8c79f, dirt_road: 0xc9b48c, wood: 0x9b7a52, metal: 0xb3b9c0,
  concrete: 0xbdbab2, stone: 0xb8b5ad, rock: 0xa9a49b, mud_brick: 0xb59a76,
  paving: 0xb6b2a8, glass: 0xdfe9f2,
};
export function surfaceColor(kind) {
  const k = String(kind || '').toLowerCase();
  return COL[k] || COL.concrete;
}

let scene = null, tex = null, ready = false, cursor = 0;
const pool = [];
export const stats = { hits: 0, spawns: 0, skipped: 0, live: 0 };

function makeTex() {
  const S = 64;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  if (!g) return null;
  const r = g.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  try { t.colorSpace = THREE.SRGBColorSpace; } catch (e) {}
  return t;
}

function ensure() {
  if (ready) return true;
  const sc = (game && game.scene) || scene;
  if (!sc) return false;
  scene = sc;
  tex = makeTex();
  for (let i = 0; i < MAX; i++) {
    const mat = new THREE.SpriteMaterial({
      map: tex, transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.frustumCulled = false;
    sp.renderOrder = 4;
    scene.add(sp);
    pool.push({ sp, on: false, t: 0, life: 0, vx: 0, vy: 0, vz: 0, s0: 0, s1: 0, a0: 1, spark: false });
  }
  ready = true;
  return true;
}

function take() {                       // ring buffer: أقدم واحد بيترجع تاني
  for (let i = 0; i < MAX; i++) {
    const k = (cursor + i) % MAX;
    if (!pool[k].on) { cursor = (k + 1) % MAX; return pool[k]; }
  }
  const p = pool[cursor];
  cursor = (cursor + 1) % MAX;
  return p;
}

function emitOne(p, x, y, z, color, spark) {
  p.on = true; p.t = 0;
  p.life = spark ? LIFE.spark : LIFE.dust;
  p.spark = spark;
  p.sp.visible = true;
  p.sp.position.set(x, y, z);
  p.sp.material.color.setHex(color);
  p.sp.material.blending = spark ? THREE.AdditiveBlending : THREE.NormalBlending;
  p.sp.material.needsUpdate = true;
  const sp = spark ? 1.9 : 0.75;                       // سرعة الطيران
  p.vx = (Math.random() - .5) * sp;
  p.vy = (Math.random() * 0.9 + 0.35) * (spark ? 1.6 : 0.9);
  p.vz = (Math.random() - .5) * sp;
  p.s0 = spark ? 0.035 : 0.10 + Math.random() * 0.06;
  p.s1 = spark ? 0.012 : 0.34 + Math.random() * 0.16;
  p.a0 = spark ? 0.95 : 0.55;
  p.sp.scale.setScalar(p.s0);
  p.sp.material.opacity = p.a0;
}

// نقطة اصطدام + اتجاه السطح (مش لازم متطبع) + نوع السطح
export function burst(point, normal, kind) {
  if (!point) return 0;
  if (!ensure()) return 0;
  stats.hits++;
  const n = normal && (normal.x || normal.y || normal.z) ? normal : { x: 0, y: 1, z: 0 };
  const L = Math.hypot(n.x, n.y, n.z) || 1;
  const nx = n.x / L, ny = n.y / L, nz = n.z / L;
  const col = surfaceColor(kind);
  let made = 0;
  for (let i = 0; i < DUST; i++) {
    const p = take();
    emitOne(p, point.x + nx * 0.04, point.y + ny * 0.04, point.z + nz * 0.04, col, false);
    made++;
  }
  for (let i = 0; i < SPARK; i++) {
    const p = take();
    emitOne(p, point.x + nx * 0.03, point.y + ny * 0.03, point.z + nz * 0.03, 0xffd07a, true);
    made++;
  }
  stats.spawns += made;
  return made;
}

export function clear() {
  for (const p of pool) { p.on = false; p.sp.visible = false; p.sp.material.opacity = 0; }
  stats.hits = 0; stats.spawns = 0; stats.skipped = 0; stats.live = 0;
  cursor = 0;
}
export function count() {
  let n = 0;
  for (const p of pool) if (p.on) n++;
  return n;
}

register('impactfx', {
  init(ctx) {
    scene = (ctx && ctx.scene) || (game && game.scene) || null;
    ready = false;
    on(EV.SHOT, d => {
      const h = d && d.hit;
      if (!h || !h.point) { stats.skipped++; return; }
      let nrm = null;
      try {
        if (h.face && h.face.normal) nrm = h.face.normal.clone().transformDirection(h.object.matrixWorld);
      } catch (e) { nrm = null; }
      if (!nrm && d.dir) nrm = new THREE.Vector3(-d.dir.x, -d.dir.y, -d.dir.z);
      const kind = (h.object && h.object.userData && h.object.userData.kind) || 'concrete';
      burst(h.point, nrm, kind);
    });
  },
  update(dt) {
    if (!ready) return;
    const d = Math.min(dt || 0.016, 0.1);
    let live = 0;
    for (const p of pool) {
      if (!p.on) continue;
      p.t += d;
      const k = p.t / p.life;
      if (k >= 1) { p.on = false; p.sp.visible = false; p.sp.material.opacity = 0; continue; }
      p.vy -= (p.spark ? 9.5 : 1.4) * d;
      p.sp.position.x += p.vx * d;
      p.sp.position.y += p.vy * d;
      p.sp.position.z += p.vz * d;
      p.sp.scale.setScalar(p.s0 + (p.s1 - p.s0) * Math.sqrt(k));
      p.sp.material.opacity = p.a0 * (1 - k) * (1 - k);
      live++;
    }
    stats.live = live;
  },
});

if (typeof window !== 'undefined') {
  window.__IMPACTFX = { count, clear, burst, stats, surfaceColor, MAX };
}

export default { burst, clear, count };
