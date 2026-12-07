// cover.js — سواتر ونقاط ساخنة: حاويات، عربيات، أكياس رمل، حواجز، بلوكات خرسانة، حوائط قصيرة.
// وحدة مستقلة: register('cover',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, boxes, worldMeshes, loot, P
// اللي بتعمله: بتحط 3-4 سواتر حوالين 8 نقاط ساخنة، وبتسجّل كل ساتر في ctx.boxes
//   (عشان تصادم اللاعب/البوتات، خط النظر، وارتداد القنابل)، وكل الرسم في InstancedMesh واحد.
import * as THREE from 'three';
import { register } from '../shared.js';

const S = { ctx: null, root: null, built: false, baseBoxes: 0, info: null, sig: '' };

/* ---------- كتالوج السواتر: كل ساتر = كذا صندوق، والمقاس الكلي للتصادم ---------- */
// parts: [dx, dy, dz, w, h, d, color]  (dy = مركز الصندوق من الأرض)
const CAT = {
  container: {
    w: 6.0, d: 2.4, h: 2.55, k: 'metal',
    parts: [[0, 1.27, 0, 6.0, 2.54, 2.4, 0x8a3b2a], [0, 2.6, 0, 6.1, 0.12, 2.5, 0x6d2f22],
      [-2.88, 1.28, 0, 0.22, 2.44, 2.44, 0x5e2a1e], [2.88, 1.28, 0, 0.22, 2.44, 2.44, 0x5e2a1e],
      [0, 1.27, 1.21, 6.02, 2.5, 0.06, 0x7a3324]],
  },
  car: {
    w: 4.2, d: 1.85, h: 1.55, k: 'metal',
    parts: [[0, 0.55, 0, 4.2, 1.1, 1.85, 0x4a5560], [0.15, 1.35, 0, 2.3, 0.55, 1.7, 0x39424b],
      [-1.55, 0.35, 0, 0.9, 0.7, 1.75, 0x2f363d],
      [1.35, 0.34, 0.8, 0.62, 0.68, 0.32, 0x1d2126], [1.35, 0.34, -0.8, 0.62, 0.68, 0.32, 0x1d2126],
      [-1.35, 0.34, 0.8, 0.62, 0.68, 0.32, 0x1d2126], [-1.35, 0.34, -0.8, 0.62, 0.68, 0.32, 0x1d2126]],
  },
  sandbag: {
    w: 2.9, d: 1.0, h: 1.15, k: 'default',
    parts: [[0, 0.2, 0, 2.9, 0.4, 1.0, 0xa89372], [-0.1, 0.6, 0.03, 2.5, 0.4, 0.95, 0x9c8867],
      [0.15, 1.0, -0.02, 2.0, 0.36, 0.9, 0xb09b78]],
  },
  jersey: {
    w: 2.6, d: 0.7, h: 1.2, k: 'concrete',
    parts: [[0, 0.15, 0, 2.8, 0.3, 0.9, 0xb9b3a6], [0, 0.62, 0, 2.6, 0.65, 0.62, 0xc2bcae]],
  },
  block: {
    w: 1.8, d: 1.8, h: 1.75, k: 'concrete',
    parts: [[0, 0.875, 0, 1.8, 1.75, 1.8, 0xb5aea0], [0, 1.78, 0, 1.9, 0.1, 1.9, 0x9d968a]],
  },
  wall: {
    w: 5.0, d: 0.45, h: 1.9, k: 'mud_brick',
    parts: [[0, 0.95, 0, 5.0, 1.9, 0.45, 0xa98457], [0, 1.93, 0, 5.1, 0.12, 0.55, 0x93714a]],
  },
  crates: {
    w: 1.7, d: 1.5, h: 1.6, k: 'wood',
    parts: [[0, 0.55, 0, 1.7, 1.1, 1.5, 0x8a6a42], [0.1, 1.4, -0.05, 1.3, 0.6, 1.2, 0x7a5c39]],
  },
};

// النقاط الساخنة: النقط التلاتة + التقاطعات + الطرق
const HOT = [
  { id: 'flag_a', x: -100, z: 0, r: 13 },
  { id: 'flag_b', x: 0, z: 0, r: 14 },
  { id: 'flag_c', x: 100, z: 0, r: 13 },
  { id: 'street_w', x: -50, z: 0, r: 10 },
  { id: 'street_e', x: 50, z: 0, r: 10 },
  { id: 'road_n', x: 0, z: -105, r: 10 },
  { id: 'road_s', x: 0, z: 105, r: 10 },
  { id: 'gate_a', x: -158, z: 0, r: 11 },
  { id: 'gate_b', x: 158, z: 0, r: 11 },
];

const TYPES = ['container', 'car', 'sandbag', 'jersey', 'block', 'wall', 'crates'];

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
}

function insideBox(b, x, z, pad) {
  const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
  const dx = x - b.x, dz = z - b.z;
  const lx = dx * c - dz * s, lz = dx * s + dz * c;
  return Math.abs(lx) < (b.w || 1) / 2 + pad && Math.abs(lz) < (b.d || 1) / 2 + pad;
}

function free(ctx, x, z, w, d, pad) {
  const R = Math.max(w, d) / 2 + pad;
  for (const b of ctx.boxes) {
    if (Math.abs(x - b.x) > R + (b.w || 0) / 2 + 4) continue;
    if (Math.abs(z - b.z) > R + (b.d || 0) / 2 + 4) continue;
    // تقريب: دايرة حوالين الساتر الجديد
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    const dx = x - b.x, dz = z - b.z;
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < (b.w || 1) / 2 + R + 0.8 && Math.abs(lz) < (b.d || 1) / 2 + R + 0.8) return false;
  }
  for (const l of (ctx.loot || [])) {
    if (!l || !l.m) continue;
    if (Math.hypot(x - l.m.position.x, z - l.m.position.z) < R + 2.2) return false;
  }
  return true;
}

function build(ctx) {
  const root = new THREE.Group();
  root.name = 'cover_root';
  ctx.scene.add(root);
  S.root = root;

  const boxes = [];
  const mats = [];
  const colors = [];
  let placed = 0, skipped = 0;

  const perHot = [];
  for (let hi = 0; hi < HOT.length; hi++) {
    const h = HOT[hi];
    const rnd = rng(1000 + hi * 77);
    let here = 0, tries = 0;
    while (here < 4 && tries < 90) {
      tries++;
      const type = TYPES[Math.floor(rnd() * TYPES.length)];
      const C = CAT[type];
      const ang = rnd() * Math.PI * 2;
      const rad = 4.6 + rnd() * 7.4;
      const x = h.x + Math.cos(ang) * rad;
      const z = h.z + Math.sin(ang) * rad;
      if (Math.abs(x) > 203 || Math.abs(z) > 203) continue;
      if (Math.hypot(x - h.x, z - h.z) < 4.2) continue;
      if (!free(ctx, x, z, C.w, C.d, 1.0)) continue;

      const rot = rnd() * Math.PI;
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
      const base = new THREE.Vector3(x, 0, z);
      for (const p of C.parts) {
        const off = new THREE.Vector3(p[0], 0, p[2]).applyQuaternion(q);
        const pos = base.clone().add(off).setY(p[1]);
        const m = new THREE.Matrix4().compose(pos, q, new THREE.Vector3(p[3], p[4], p[5]));
        mats.push(m);
        colors.push(new THREE.Color(p[6]));
      }
      boxes.push({ x, z, w: C.w, d: C.d, r: rot, h: C.h, k: C.k });
      placed++; here++;
    }
    perHot.push({ id: h.id, n: here });
  }

  // كل السواتر في InstancedMesh واحد (draw call واحد) بألوان لكل جزء
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const im = new THREE.InstancedMesh(geo, mat, mats.length);
  im.name = 'cover_inst';
  im.castShadow = true;
  im.receiveShadow = true;
  for (let i = 0; i < mats.length; i++) {
    im.setMatrixAt(i, mats[i]);
    im.setColorAt(i, colors[i]);
  }
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  /* كرة الـInstancedMesh بتتحسب من الجيومتري (حول الأصل) مش من مواقع النسخ —
     فلو النسخ بعيدة عن الأصل الميش كله بيتشال بالـfrustum وهو موجود. */
  if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
  root.add(im);

  // تسجيل التصادم + رصاص بيتوقف عليه
  for (const b of boxes) ctx.boxes.push(b);
  if (ctx.worldMeshes) ctx.worldMeshes.push(im);
  S.baseBoxes = ctx.boxes.length - boxes.length;

  S.info = {
    hotspots: HOT.length,
    covers: placed,
    skipped,
    parts: mats.length,
    boxes: boxes.length,
    perHot,
    drawCalls: 1,
  };
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.boxes && ctx.boxes.length > 8 && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

register('cover', {
  init(ctx) {
    S.ctx = ctx;
    S.built = false;
    try {
      if (!ready(ctx)) return;
      build(ctx);
      S.built = true;
    } catch (e) { console.warn('[cover] build failed', e); }
  },
  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx || !ctx.boxes) return;
    if (!S.built) {
      if (!ready(ctx)) return;
      try { build(ctx); S.built = true; } catch (e) { console.warn('[cover] build failed', e); return; }
      return;
    }
    // خريطة جديدة اتحمّلت: عدد الصناديق الأساسي رجع أقل من اللي بنيناه عليه
    if (ctx.boxes.length < S.baseBoxes) {
      if (S.root && S.root.parent) S.root.parent.remove(S.root);
      S.root = null;
      S.built = false;
    }
  },
});

window.__COVER = {
  info: () => S.info,
  hotspots: () => HOT.map(h => ({ id: h.id, x: h.x, z: h.z })),
  list: () => S.ctx ? S.ctx.boxes.slice(S.baseBoxes).map(b => ({ x: b.x, z: b.z, w: b.w, d: b.d, h: b.h, r: b.r, k: b.k })) : [],
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
  rebuild: () => { if (S.root && S.root.parent) S.root.parent.remove(S.root); S.root = null; S.built = false; },
};
