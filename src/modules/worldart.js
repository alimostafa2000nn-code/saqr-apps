// src/modules/worldart.js — تفاصيل البيئة: بنايات ليها أبواب وشبابيك وسلالم، سواتر، صناديق،
// براميل، عربيات محروقة، نخل وصخور وشجيرات، أعمدة كهربا وأسلاك، وطرق وحفر وبقع رمل،
// وكمان ٤ مناطق واضحة (بلدة / مزرعة / محطة / تلة).
//
// كله InstancedMesh: كل نوع بروب = draw call واحد. الميزانية: ≤ ٣٠ زيادة.
// مفيش أي تعديل على main.js/world.js/props.js — الوحدة بتضيف Group في المشهد بس،
// وبتبني تاني لو الخريطة اتغيّرت.
//
// اللي بيستخدمها من بره: window.__WORLDART.stats() / rebuild() / setEnabled(bool)
import * as THREE from 'three';
import { register } from '../shared.js';

const CFG = 'maydan_match_cfg_v1';
const S = {
  scene: null, ctx: null, group: null, json: null, mapId: null,
  built: false, enabled: true, lastWorldLen: -1, pending: 0,
  sets: {}, draws: 0, counts: {}, zones: [],
};

// ---------- أدوات ----------
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rngOf(seed) { let s = seed >>> 0 || 7; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }
const R = { r: null };
function rr(a, b) { return a + R.r() * (b - a); }

function mapIdNow() {
  try {
    const j = JSON.parse(localStorage.getItem(CFG) || '{}');
    if (typeof j.map === 'string' && /^map_/.test(j.map)) return j.map;
  } catch (e) {}
  return 'map_arena_yard';
}

// ---------- تعريف مجموعات البروبس ----------
function newSet(name, geo, color, opt) {
  const s = { name, geo, color, items: [], cast: true, recv: true };
  Object.assign(s, opt || {});
  S.sets[name] = s;
  return s;
}
function put(s, x, y, z, ry, sx, sy, sz, col, rx) {
  s.items.push({ x, y, z, ry: ry || 0, rx: rx || 0, sx: sx == null ? 1 : sx, sy: sy == null ? 1 : sy, sz: sz == null ? 1 : sz, col: col == null ? 0xffffff : col });
}

function buildSets() {
  S.sets = {};
  newSet('crate', new THREE.BoxGeometry(1, 1, 1), 0x9a7442, { kind: 'wood' });
  newSet('barrel', new THREE.CylinderGeometry(0.34, 0.34, 0.95, 8), 0x7a5c3a, { kind: 'metal' });
  newSet('sandbag', new THREE.BoxGeometry(1.0, 0.34, 0.5), 0xb8a074, { kind: 'default', cast: false });
  newSet('rock', new THREE.IcosahedronGeometry(1, 0), 0xa89880, { kind: 'stone' });
  newSet('bush', new THREE.IcosahedronGeometry(0.9, 0), 0x6d7f42, { kind: 'foliage' });
  newSet('palmTrunk', new THREE.CylinderGeometry(0.17, 0.26, 1, 6), 0x8a6844, { kind: 'wood' });
  newSet('palmFrond', new THREE.ConeGeometry(1.7, 0.95, 7), 0x5d7f3c, { kind: 'foliage' });
  newSet('pole', new THREE.CylinderGeometry(0.11, 0.16, 1, 6), 0x7d6a52, { kind: 'wood' });
    newSet('carBody', new THREE.BoxGeometry(1.95, 0.8, 4.3), 0x6d5a4a, { kind: 'metal' });
  newSet('carCabin', new THREE.BoxGeometry(1.75, 0.62, 2.0), 0x3a3632, { kind: 'metal' });
  newSet('door', new THREE.PlaneGeometry(1.05, 2.15), 0x5b4028, { kind: 'wood', cast: false });
  newSet('window', new THREE.PlaneGeometry(0.95, 1.0), 0x2a3038, { kind: 'metal', cast: false });
  newSet('stairs', new THREE.BoxGeometry(1.7, 0.2, 0.36), 0xa89880, { kind: 'stone', cast: false });
  newSet('patch', new THREE.PlaneGeometry(1, 1), 0xffffff, { kind: 'sand', cast: false });
  newSet('road', new THREE.PlaneGeometry(1, 1), 0xcdb488, { kind: 'dirt_road', cast: false });
  newSet('hole', new THREE.CircleGeometry(1, 9), 0x8a7350, { kind: 'dirt_road', cast: false });
  newSet('fence', new THREE.BoxGeometry(2.2, 0.95, 0.09), 0x8a6a44, { kind: 'wood', cast: false });
  newSet('silo', new THREE.CylinderGeometry(2.1, 2.1, 1, 10), 0x9aa0a4, { kind: 'metal' });
}

// ---------- منع التراكب مع مباني الخريطة ----------
function blocked(x, z, pad) {
  const boxes = (S.ctx && S.ctx.boxes) || [];
  for (const b of boxes) {
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r), s = Math.sin(b.r);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + pad && Math.abs(lz) < b.d / 2 + pad) return true;
  }
  return false;
}
function groundKindAt(x, z) {
  const j = S.json; if (!j || !j.ground) return 'sand';
  let k = 'sand';
  for (const g of j.ground) {
    const dx = x - g.position[0], dz = z - g.position[2];
    const a = (g.rotation_y || 0) * Math.PI / 180;
    const c = Math.cos(a), s = Math.sin(a);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < g.size[0] / 2 && Math.abs(lz) < g.size[2] / 2) k = g.material || k;
  }
  return k;
}

// ---------- المناطق ----------
function makeZones(B) {
  const h = B * 0.56;
  return [
    { id: 'town', x: -h, z: -h, r: B * 0.30 },
    { id: 'farm', x: h, z: h, r: B * 0.28 },
    { id: 'station', x: h * 0.95, z: -h * 0.95, r: B * 0.24 },
    { id: 'hill', x: -h * 0.95, z: h * 0.95, r: B * 0.26 },
  ];
}

// ---------- البناء ----------
function build() {
  const j = S.json; if (!j || !S.scene) return 0;
  R.r = rngOf(hash(S.mapId || 'map'));
  buildSets();
  if (S.group) { S.scene.remove(S.group); disposeGroup(S.group); }
  const group = new THREE.Group();
  group.name = 'worldart';
  S.group = group;

  const B = Math.max(60, (j.bounds && j.bounds.max && j.bounds.max[0]) || 125);
  S.zones = makeZones(B);
  const sp = (j.spawns && j.spawns.team_a && j.spawns.team_a[0]) ? j.spawns.team_a[0].position : [0, 0];
  const spawn = [sp[0] || 0, sp[2] || 0];

  // ===== ١) أبواب وشبابيك وسلالم على المباني الموجودة =====
  const dSet = S.sets.door, wSet = S.sets.window, stSet = S.sets.stairs;
  for (const b of (j.buildings || [])) {
    const w = b.size[0], hh = b.size[1], d = b.size[2];
    if (hh < 2.2 || Math.min(w, d) < 3.2) continue;
    const ry = (b.rotation_y || 0) * Math.PI / 180;
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const toC = Math.atan2(-b.position[0], -b.position[2]);
    const faces = [
      { nx: 0, nz: 1, len: w }, { nx: 0, nz: -1, len: w },
      { nx: 1, nz: 0, len: d }, { nx: -1, nz: 0, len: d },
    ];
    let best = faces[0], bestDot = -9;
    for (const f of faces) {
      const wx = f.nx * cs + f.nz * sn, wz = -f.nx * sn + f.nz * cs;
      const dot = Math.cos(toC) * wx + Math.sin(toC) * wz;
      if (dot > bestDot) { bestDot = dot; best = f; }
    }
    const fw = best.nx * cs + best.nz * sn, fz = -best.nx * sn + best.nz * cs;
    const halfW = best.len / 2;
    const off = (best.nx !== 0 ? w : d) / 2 + 0.04;
    const cx = b.position[0] + fw * off, cz = b.position[2] + fz * off;
    const faceYaw = Math.atan2(fw, fz);
    // الباب
    put(dSet, cx, 1.07, cz, faceYaw);
    // درجتين قدام الباب
    for (let s = 0; s < 2; s++) {
      put(stSet, cx + fw * (0.5 + s * 0.36), 0.1, cz + fz * (0.5 + s * 0.36), faceYaw);
    }
    // شبابيك على يمين وشمال الباب + دور تاني لو المبنى عالي
    const ax = -fz, az = fw;
    const n = Math.max(1, Math.floor(halfW / 2.2));
    for (let i = 1; i <= n; i++) {
      for (const sgn of [-1, 1]) {
        const ox = ax * sgn * i * 2.1, oz = az * sgn * i * 2.1;
        if (Math.abs(ox) > halfW - 0.8 || Math.abs(oz) > halfW - 0.8) continue;
        put(wSet, cx + ox, 1.55, cz + oz, faceYaw);
        if (hh > 3.6) put(wSet, cx + ox, 2.95, cz + oz, faceYaw, 1, 0.9, 1);
      }
    }
  }

  // ===== ٢) المناطق الأربعة =====
  for (const z of S.zones) {
    const n = Math.round(z.r * 1.1);
    for (let i = 0; i < n; i++) {
      const a = rr(0, Math.PI * 2), rad = Math.sqrt(R.r()) * z.r;
      const x = z.x + Math.cos(a) * rad, zz = z.z + Math.sin(a) * rad;
      if (Math.abs(x) > B * 0.94 || Math.abs(zz) > B * 0.94) continue;
      if (blocked(x, zz, 1.2)) continue;
      if (Math.hypot(x - spawn[0], zz - spawn[1]) < 6) continue;
      const roll = R.r();
      if (z.id === 'town') {
        if (roll < 0.26) put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.25), rr(.7, 1.1), rr(.8, 1.25));
        else if (roll < 0.44) put(S.sets.barrel, x, 0.48, zz, rr(0, 6.28));
        else if (roll < 0.62) { // ساتر أكياس رمل
          const ry = rr(0, 6.28), len = 3 + Math.floor(R.r() * 3);
          for (let k = 0; k < len; k++) {
            put(S.sets.sandbag, x + Math.cos(ry) * k * 1.0, 0.17, zz + Math.sin(ry) * k * 1.0, ry);
            if (k % 2 === 0) put(S.sets.sandbag, x + Math.cos(ry) * k * 1.0, 0.5, zz + Math.sin(ry) * k * 1.0, ry);
          }
        }
        else if (roll < 0.74) put(S.sets.rock, x, 0.2, zz, rr(0, 6.28), rr(.4, .9), rr(.35, .7), rr(.4, .9));
        else if (roll < 0.86) put(S.sets.bush, x, 0.35, zz, rr(0, 6.28), rr(.7, 1.2), rr(.5, .8), rr(.7, 1.2));
        else put(S.sets.fence, x, 0.48, zz, rr(0, 3.14));
      } else if (z.id === 'farm') {
        if (roll < 0.30) put(S.sets.fence, x, 0.48, zz, R.r() < 0.5 ? 0 : Math.PI / 2);
        else if (roll < 0.46) put(S.sets.barrel, x, 0.48, zz, rr(0, 6.28), 1.3, 1.3, 1.3, 0xd8c07a);
        else if (roll < 0.62) {
          const hgt = rr(4.2, 6.4);
          put(S.sets.palmTrunk, x, hgt / 2, zz, rr(0, 6.28), 1, hgt, 1);
          put(S.sets.palmFrond, x, hgt + 0.25, zz, rr(0, 6.28), rr(.85, 1.2), 1, rr(.85, 1.2));
        }
        else if (roll < 0.80) put(S.sets.bush, x, 0.35, zz, rr(0, 6.28), rr(.7, 1.3), rr(.5, .9), rr(.7, 1.3));
        else put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.1), rr(.7, 1), rr(.8, 1.1));
      } else if (z.id === 'station') {
        if (roll < 0.28) put(S.sets.barrel, x, 0.48, zz, rr(0, 6.28));
        else if (roll < 0.46) put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.2), rr(.7, 1.1), rr(.8, 1.2));
        else if (roll < 0.60) { // عربية محروقة
          const ry = rr(0, 6.28);
          put(S.sets.carBody, x, 0.5, zz, ry);
          put(S.sets.carCabin, x, 1.15, zz, ry);
        }
        else if (roll < 0.74) put(S.sets.rock, x, 0.2, zz, rr(0, 6.28), rr(.4, .8), rr(.3, .6), rr(.4, .8));
        else put(S.sets.sandbag, x, 0.17, zz, rr(0, 6.28));
      } else { // hill
        if (roll < 0.42) put(S.sets.rock, x, 0.25, zz, rr(0, 6.28), rr(.6, 1.8), rr(.5, 1.4), rr(.6, 1.8));
        else if (roll < 0.66) put(S.sets.bush, x, 0.35, zz, rr(0, 6.28), rr(.7, 1.3), rr(.5, .9), rr(.7, 1.3));
        else if (roll < 0.80) put(S.sets.sandbag, x, 0.17, zz, rr(0, 6.28));
        else put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.1), rr(.7, 1), rr(.8, 1.1));
      }
    }
  }

  // ===== ٣) أعمدة كهربا وأسلاك بين المحطة والبلدة =====
  const poleA = S.zones[2], poleB = S.zones[0];
  const nP = 7, pts = [];
  for (let i = 0; i < nP; i++) {
    const t = i / (nP - 1);
    const x = poleA.x + (poleB.x - poleA.x) * t + rr(-2, 2);
    const zz = poleA.z + (poleB.z - poleA.z) * t + rr(-2, 2);
    if (blocked(x, zz, 1.5)) { pts.push(null); continue; }
    put(S.sets.pole, x, 3.6, zz, 0, 1, 7.2, 1);
    pts.push([x, zz]);
  }
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    if (!a || !b) continue;
    const dx = b[0] - a[0], dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len > 45) continue;
  }
  // صومعتين في المزرعة
  const farm = S.zones[1];
  put(S.sets.silo, farm.x + 8, 4.5, farm.z - 6, 0, 1, 9, 1);
  put(S.sets.silo, farm.x + 13, 3.4, farm.z - 6, 0, 0.8, 6.8, 0.8);

  // ===== ٤) الأرض: طرق ترابية + بقع لون + حفر =====
  for (let i = 0; i < S.zones.length; i++) {
    const a = S.zones[i], b = S.zones[(i + 1) % S.zones.length];
    const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz);
    const steps = Math.max(2, Math.round(len / 9));
    for (let k = 0; k < steps; k++) {
      const t = (k + 0.5) / steps;
      const x = a.x + dx * t, zz = a.z + dz * t;
      if (Math.abs(x) > B * 0.96 || Math.abs(zz) > B * 0.96) continue;
      put(S.sets.road, x, 0.02, zz, Math.atan2(dx, dz), 7.5, 1, len / steps + 1.4, 0xffffff, -Math.PI / 2);
    }
  }
  for (let i = 0; i < 120; i++) {
    const x = rr(-B * 0.95, B * 0.95), zz = rr(-B * 0.95, B * 0.95);
    if (blocked(x, zz, 0.5)) continue;
    const gk = groundKindAt(x, zz);
    const tint = gk === 'paving' ? 0xe2d4b6 : gk === 'dirt_road' ? 0xd2bb92 : 0xdcc49c;
    const c = new THREE.Color(tint).offsetHSL(rr(-0.02, 0.02), rr(-0.05, 0.05), rr(-0.07, 0.05));
    put(S.sets.patch, x, 0.015, zz, rr(0, 6.28), rr(3, 8), 1, rr(3, 8), c.getHex(), -Math.PI / 2);
  }
  for (let i = 0; i < 55; i++) {
    const x = rr(-B * 0.9, B * 0.9), zz = rr(-B * 0.9, B * 0.9);
    if (blocked(x, zz, 1)) continue;
    put(S.sets.hole, x, 0.018, zz, rr(0, 6.28), rr(0.7, 2.0), 1, rr(0.7, 2.0), 0xffffff, -Math.PI / 2);
  }

  // ===== ٥) تحويل كل مجموعة لـInstancedMesh =====
  let draws = 0;
  const counts = {};
  for (const name in S.sets) {
    const s = S.sets[name];
    if (!s.items.length) continue;
    const flat = (s.name === 'door' || s.name === 'window' || s.name === 'patch' || s.name === 'road' || s.name === 'hole');
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, side: flat ? THREE.DoubleSide : THREE.FrontSide });
    const im = new THREE.InstancedMesh(s.geo, mat, s.items.length);
    im.name = 'wa_' + s.name;
    im.userData.kind = s.kind || 'default';
    im.castShadow = !!s.cast;
    im.receiveShadow = !!s.recv;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    const col = new THREE.Color(), tc = new THREE.Color(), base = new THREE.Color(s.color == null ? 0xffffff : s.color);
    for (let i = 0; i < s.items.length; i++) {
      const it = s.items[i];
      e.set(it.rx || 0, it.ry || 0, 0, 'YXZ');
      q.setFromEuler(e);
      p.set(it.x, it.y, it.z);
      sc.set(it.sx, it.sy, it.sz);
      m.compose(p, q, sc);
      im.setMatrixAt(i, m);
      col.copy(base).multiply(tc.setHex(it.col == null ? 0xffffff : it.col));
      im.setColorAt(i, col);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere();
    group.add(im);
    draws++;
    counts[name] = s.items.length;
  }
  S.scene.add(group);
  S.draws = draws;
  S.counts = counts;
  S.built = true;
  return draws;
}

function disposeGroup(g) {
  g.traverse(o => {
    if (o.isInstancedMesh) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); if (o.dispose) o.dispose(); }
  });
}

// ---------- التحميل ----------
async function loadAndBuild() {
  const id = mapIdNow();
  try {
    const r = await fetch('assets/maps/' + id + '.json', { cache: 'force-cache' });
    if (!r.ok) throw new Error('map ' + id);
    S.json = await r.json();
    S.mapId = id;
  } catch (e) {
    S.json = null; S.mapId = id;
    return 0;
  }
  return S.enabled ? build() : 0;
}

register('worldart', {
  init(ctx) {
    if (!ctx || !ctx.scene) return;
    S.ctx = ctx; S.scene = ctx.scene;
    loadAndBuild();
    if (typeof window !== 'undefined') {
      window.__WORLDART = {
        stats: () => ({ map: S.mapId, built: S.built, draws: S.draws, counts: S.counts, zones: S.zones.map(z => z.id) }),
        rebuild: () => loadAndBuild(),
        setEnabled: (v) => { S.enabled = !!v; if (!v && S.group) { S.scene.remove(S.group); S.built = false; } else loadAndBuild(); },
      };
    }
  },
  update() {
    // لو الخريطة اتغيّرت (world.js بيفضي worldMeshes وبيعيد البناء) نعيد بروبس الخريطة الجديدة
    const n = (S.ctx && S.ctx.worldMeshes) ? S.ctx.worldMeshes.length : -1;
    if (n !== S.lastWorldLen) {
      if (S.lastWorldLen >= 0 && (n === 0 || Math.abs(n - S.lastWorldLen) > 40)) {
        if (S.pending) clearTimeout(S.pending);
        S.pending = setTimeout(() => { S.pending = 0; loadAndBuild(); }, 900);
      }
      S.lastWorldLen = n;
    }
  },
});
