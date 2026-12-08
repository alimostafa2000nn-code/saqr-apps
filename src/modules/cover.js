// cover.js — سواتر ونقاط ساخنة: حاويات، عربيات، أكياس رمل، حواجز، بلوكات خرسانة، حوائط قصيرة.
// وحدة مستقلة: register('cover',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, boxes, worldMeshes, loot, P
// اللي بتعمله: بتحط 3-4 سواتر حوالين 8 نقاط ساخنة، وبتسجّل كل ساتر في ctx.boxes
//   (عشان تصادم اللاعب/البوتات، خط النظر، وارتداد القنابل)، وكل الرسم في InstancedMesh واحد.
import * as THREE from 'three';
import { register } from '../shared.js';
import { crateGeometry, barrelGeometry, palletGeometry, sandbagGeometry, burlapCanvas, SANDBAG_VARIANTS } from './propgeo.js';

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
  // ٩٨٣: متراس أكياس رمل — ٧ صفوف متبادلة (٥+٤…) من كيس ٥٠×١٥×٢٥ سم ≈ ١٫٠٥ م، يغطي الواقف.
  // ٤ نماذج مختلفة (انتفاخ وتجاعيد وعقدة) فمفيش كيسين زي بعض.
  // الصف: [dx, dy, dz, w, h, d, لون, 'sandbagN', ميل X, ميل Z]
  sandbag: {
    w: 2.9, d: 0.6, h: 1.05, k: 'default',
    parts: [
      [-1.16, 0.075, -0.012, 0.5, 0.15, 0.25, 0xffffff, 'sandbag3', -0.06, -0.06], [-0.58, 0.075, 0.0, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag2', 0.03, -0.03], [0, 0.075, 0.012, 0.5, 0.15, 0.25, 0xf6ecd6, 'sandbag1', -0.03, 0.0], [0.58, 0.075, -0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag0', 0.06, 0.03], [1.16, 0.075, 0.0, 0.5, 0.15, 0.25, 0xeee2c8, 'sandbag3', 0.0, 0.06],
      [-0.87, 0.225, 0.0, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag3', -0.03, 0.0], [-0.29, 0.225, 0.012, 0.5, 0.15, 0.25, 0xf6ecd6, 'sandbag2', 0.06, 0.03], [0.29, 0.225, -0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag1', 0.0, 0.06], [0.87, 0.225, 0.0, 0.5, 0.15, 0.25, 0xeee2c8, 'sandbag0', -0.06, -0.06],
      [-1.16, 0.375, 0.012, 0.5, 0.15, 0.25, 0xf6ecd6, 'sandbag0', 0.0, 0.06], [-0.58, 0.375, -0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag3', -0.06, -0.06], [0, 0.375, 0.0, 0.5, 0.15, 0.25, 0xeee2c8, 'sandbag2', 0.03, -0.03], [0.58, 0.375, 0.012, 0.5, 0.15, 0.25, 0xffffff, 'sandbag1', -0.03, 0.0], [1.16, 0.375, -0.012, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag0', 0.06, 0.03],
      [-0.87, 0.525, -0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag0', 0.03, -0.03], [-0.29, 0.525, 0.0, 0.5, 0.15, 0.25, 0xeee2c8, 'sandbag3', -0.03, 0.0], [0.29, 0.525, 0.012, 0.5, 0.15, 0.25, 0xffffff, 'sandbag2', 0.06, 0.03], [0.87, 0.525, -0.012, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag1', 0.0, 0.06],
      [-1.16, 0.675, 0.0, 0.5, 0.15, 0.25, 0xeee2c8, 'sandbag1', 0.06, 0.03], [-0.58, 0.675, 0.012, 0.5, 0.15, 0.25, 0xffffff, 'sandbag0', 0.0, 0.06], [0, 0.675, -0.012, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag3', -0.06, -0.06], [0.58, 0.675, 0.0, 0.5, 0.15, 0.25, 0xf6ecd6, 'sandbag2', 0.03, -0.03], [1.16, 0.675, 0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag1', -0.03, 0.0],
      [-0.87, 0.825, 0.012, 0.5, 0.15, 0.25, 0xffffff, 'sandbag1', -0.06, -0.06], [-0.29, 0.825, -0.012, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag0', 0.03, -0.03], [0.29, 0.825, 0.0, 0.5, 0.15, 0.25, 0xf6ecd6, 'sandbag3', -0.03, 0.0], [0.87, 0.825, 0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag2', 0.06, 0.03],
      [-1.16, 0.975, -0.012, 0.5, 0.15, 0.25, 0xe8dcc4, 'sandbag2', -0.03, 0.0], [-0.58, 0.975, 0.0, 0.5, 0.15, 0.25, 0xf6ecd6, 'sandbag1', 0.06, 0.03], [0, 0.975, 0.012, 0.5, 0.15, 0.25, 0xdccfb4, 'sandbag0', 0.0, 0.06], [0.58, 0.975, -0.012, 0.5, 0.15, 0.25, 0xeee2c8, 'sandbag3', -0.06, -0.06], [1.16, 0.975, 0.0, 0.5, 0.15, 0.25, 0xffffff, 'sandbag2', 0.03, -0.03],
    ],
  },
  jersey: {
    w: 2.6, d: 0.7, h: 1.2, k: 'concrete',
    parts: [[0, 0.15, 0, 2.8, 0.3, 0.9, 0xb9b3a6], [0, 0.62, 0, 2.6, 0.65, 0.62, 0xc2bcae]],
  },
  block: {
    w: 1.8, d: 1.8, h: 1.75, k: 'concrete',
    parts: [[0, 0.875, 0, 1.8, 1.75, 1.8, 0xb5aea0], [0, 1.78, 0, 1.9, 0.1, 1.9, 0x9d968a]],
  },
  // ٧٤٣: حيطة طوب — جسم + كاب + عمودين (pilasters) بقواعدهم، عشان الكتلة متبقى مسطحة
  wall: {
    w: 5.0, d: 0.45, h: 1.9, k: 'mud_brick',
    parts: [
      [0, 0.95, 0, 5.0, 1.9, 0.45, 0xa98457],
      [0, 1.93, 0, 5.1, 0.12, 0.55, 0x93714a],
      [-2.3, 1.0, 0, 0.22, 2.0, 0.58, 0x9c7a4f],
      [2.3, 1.0, 0, 0.22, 2.0, 0.58, 0x9c7a4f],
      [-2.3, 2.06, 0, 0.3, 0.12, 0.66, 0x8a6a44],
      [2.3, 2.06, 0, 0.3, 0.12, 0.66, 0x8a6a44],
    ],
  },
  // ٩٨٣: كوم مستودع بنماذج 3D حقيقية (propgeo.js): طبلية + صندوقين متكدسين + ٢ برميل بضلوع وحلقتين.
  // الجزء الـ٨ في الصف = اسم النموذج ('pallet'|'crate'|'barrel')، وكل نوع InstancedMesh واحد.
  crates: {
    w: 2.4, d: 1.3, h: 1.0, k: 'wood',
    parts: [
      [-0.5, 0, 0, 1.2, 1, 1.0, 0xffffff, 'pallet'],
      [-0.75, 0.13 + 0.4, 0, 0.8, 0.8, 0.8, 0xffffff, 'crate'],
      [-0.1, 0.13 + 0.25, 0.1, 0.5, 0.5, 0.5, 0xe8d6b4, 'crate'],
      [0.8, 0.42, 0.25, 0.58, 0.85, 0.58, 0xb4674a, 'barrel'],
      [0.85, 0.42, -0.4, 0.58, 0.85, 0.58, 0x5b7d94, 'barrel'],
    ],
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

/* ---------- خامات مولّدة بالكانفس (مفيش ملفات ولا تحميل) ---------- */
function texOf(kind) {
  if (typeof document === 'undefined') return null;
  const S2 = 128, c = document.createElement('canvas'); c.width = c.height = S2;
  const g = c.getContext('2d'); if (!g) return null;
  const rnd = rng(kind.length * 977 + 13);
  if (kind === 'wood') {
    g.fillStyle = '#8a6a42'; g.fillRect(0, 0, S2, S2);
    for (let y = 0; y < S2; y += 16) {
      g.fillStyle = 'rgba(0,0,0,' + (0.05 + rnd() * 0.09).toFixed(3) + ')'; g.fillRect(0, y, S2, 15);
      g.fillStyle = 'rgba(255,235,190,0.10)'; g.fillRect(0, y, S2, 1);
      for (let i = 0; i < 26; i++) {
        g.fillStyle = 'rgba(60,40,20,' + (0.05 + rnd() * 0.12).toFixed(3) + ')';
        g.fillRect(rnd() * S2, y + rnd() * 14, 4 + rnd() * 26, 1);
      }
      g.fillStyle = 'rgba(30,22,14,0.55)';
      g.fillRect(5, y + 7, 2, 2); g.fillRect(S2 - 7, y + 7, 2, 2);
    }
  } else if (kind === 'mud_brick' || kind === 'brick') {
    g.fillStyle = '#9a8a6e'; g.fillRect(0, 0, S2, S2);
    const bh = 16, bw = 32;
    for (let row = 0, y = 0; y < S2; y += bh, row++) {
      const off = (row % 2) * bw / 2;
      for (let x = -bw; x < S2 + bw; x += bw) {
        const v = 0.82 + rnd() * 0.36;
        g.fillStyle = 'rgb(' + Math.round(150 * v) + ',' + Math.round(112 * v) + ',' + Math.round(74 * v) + ')';
        g.fillRect(x + off + 1, y + 1, bw - 2, bh - 2);
      }
    }
  } else if (kind === 'concrete') {
    g.fillStyle = '#b5aea0'; g.fillRect(0, 0, S2, S2);
    for (let i = 0; i < 900; i++) {
      const a = 0.03 + rnd() * 0.10;
      g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,' + a + ')' : 'rgba(40,36,30,' + a + ')';
      const r = 1 + rnd() * 4; g.fillRect(rnd() * S2, rnd() * S2, r, r);
    }
  } else if (kind === 'metal') {
    g.fillStyle = '#8a3b2a'; g.fillRect(0, 0, S2, S2);
    for (let x = 0; x < S2; x += 10) {
      g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x, 0, 4, S2);
      g.fillStyle = 'rgba(255,220,190,0.10)'; g.fillRect(x + 5, 0, 1, S2);
    }
    for (let i = 0; i < 60; i++) {
      g.fillStyle = 'rgba(70,35,18,' + (0.05 + rnd() * 0.15).toFixed(3) + ')';
      g.fillRect(rnd() * S2, rnd() * S2, 2 + rnd() * 7, 2 + rnd() * 5);
    }
  } else {
    return null;
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 2;
  t.repeat.set((kind === 'mud_brick' || kind === 'brick') ? 9 : 2, (kind === 'mud_brick' || kind === 'brick') ? 3 : 2);
  return t;
}
const MATS = {};
const MGEO = {};
function burlapTex() {
  if (typeof document === 'undefined') return null;
  const t = new THREE.CanvasTexture(burlapCanvas()); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; return t;
}
function modelGeo(n) {
  return MGEO[n] || (MGEO[n] = /^sandbag\d$/.test(n) ? sandbagGeometry(+n.slice(7)) : n === 'crate' ? crateGeometry() : n === 'barrel' ? barrelGeometry() : palletGeometry());
}
function matFor(kind) {
  if (MATS[kind]) return MATS[kind];
  const isModel = kind.startsWith('m_');
  const map = /^m_sandbag/.test(kind) ? burlapTex() : texOf(isModel ? (kind === 'm_barrel' ? 'metal' : 'wood') : kind);
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, map: map || null, vertexColors: isModel });
  if (/^m_sandbag/.test(kind) && map) { m.bumpMap = map; m.bumpScale = 1.4; }
  if (map) m.needsUpdate = true;
  MATS[kind] = m;
  return m;
}

function build(ctx) {
  const root = new THREE.Group();
  root.name = 'cover_root';
  ctx.scene.add(root);
  S.root = root;

  const boxes = [];
  const mats = [];
  const colors = [];
  const kinds = [];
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
        const qq = (p[8] || p[9]) ? q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(p[8] || 0, 0, p[9] || 0))) : q;
        /* ٩٨٥: كل كيس لوحده — إزاحة وميل وتدرّج لوني من hash للمكان، بدل ما المتراس كله seed واحد */
        const k = mats.length;
        let hs = (Math.imul(k + 1, 2654435761) ^ Math.imul(Math.round(x * 97), 40503)) >>> 0;
        const hr = () => { hs = (Math.imul(hs, 1664525) + 1013904223) >>> 0; return hs / 4294967296; };
        if (p[7] && p[7].startsWith('sandbag')) {
          pos.x += (hr() - 0.5) * 0.045; pos.z += (hr() - 0.5) * 0.045; pos.y += (hr() - 0.5) * 0.012;
          qq.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler((hr() - 0.5) * 0.10, (hr() - 0.5) * 0.12, (hr() - 0.5) * 0.10)));
        }
        const m = new THREE.Matrix4().compose(pos, qq, new THREE.Vector3(p[3], p[4], p[5]));
        mats.push(m);
        const col = new THREE.Color(p[6]);
        if (p[7] && p[7].startsWith('sandbag')) {
          const v = 0.80 + hr() * 0.24, warm = (hr() - 0.5) * 0.05;   // بعض الأكياس أغمق/أوسخ
          col.multiplyScalar(v); col.multiply(new THREE.Color(0.90, 0.84, 0.72));   // ٩٨٧: كاكي مش كريمي
          col.offsetHSL(warm * 0.05, (hr() - 0.5) * 0.10, 0);
        }
        colors.push(col);
        kinds.push(p[7] ? 'm_' + p[7] : C.k);
      }
      boxes.push({ x, z, w: C.w, d: C.d, r: rot, h: C.h, k: C.k });
      placed++; here++;
    }
    perHot.push({ id: h.id, n: here });
  }

  // كل السواتر في InstancedMesh واحد (draw call واحد) بألوان لكل جزء
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const groups = {};
  for (let i = 0; i < mats.length; i++) { const k = kinds[i] || 'default'; (groups[k] = groups[k] || []).push(i); }
  const ims = [];
  let im = null;
  for (const k of Object.keys(groups)) {
    const idx = groups[k];
    const g2 = new THREE.InstancedMesh(k.startsWith('m_') ? modelGeo(k.slice(2)) : geo, matFor(k), idx.length);
    g2.name = 'cover_inst_' + k;
    g2.castShadow = true; g2.receiveShadow = true;
    for (let j = 0; j < idx.length; j++) { g2.setMatrixAt(j, mats[idx[j]]); g2.setColorAt(j, colors[idx[j]]); }
    g2.instanceMatrix.needsUpdate = true;
    if (g2.instanceColor) g2.instanceColor.needsUpdate = true;
    ims.push(g2);
    if (!im) im = g2;
  }
  if (!im) im = new THREE.InstancedMesh(geo, matFor('default'), 0);
  /* كرة الـInstancedMesh بتتحسب من الجيومتري (حول الأصل) مش من مواقع النسخ —
     فلو النسخ بعيدة عن الأصل الميش كله بيتشال بالـfrustum وهو موجود. */
  for (const m of ims) {
    if (typeof m.computeBoundingSphere === 'function') { try { m.computeBoundingSphere(); } catch (e) { } }
    root.add(m);
  }

  // تسجيل التصادم + رصاص بيتوقف عليه
  for (const b of boxes) ctx.boxes.push(b);
  if (ctx.worldMeshes) for (const m of ims) ctx.worldMeshes.push(m);
  S.baseBoxes = ctx.boxes.length - boxes.length;

  S.info = {
    hotspots: HOT.length,
    covers: placed,
    skipped,
    parts: mats.length,
    boxes: boxes.length,
    perHot,
    drawCalls: ims.length,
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
