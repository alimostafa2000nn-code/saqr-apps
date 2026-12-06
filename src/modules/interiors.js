// interiors.js — مجمعات سكنية اللاعب يقدر يدخلها ويمشي جواها ويطلع سطحها.
// وحدة مستقلة: register('interiors',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, boxes, worldMeshes
// اللي بتعمله:
//   • بتختار أماكن من مباني الخريطة نفسها (ديناميكي — مش إحداثيات ثابتة) وتوزّع
//     لحد ٦ مجمعات عليها، كل واحد جنب مبنى بلدي.
//   • كل مجمع: أرضية، حيطة قبلية فيها باب 2.6م، حياطين جانبية وخلفية، سقف (بيشتغل
//     كسقف من جوه وسطح من فوق)، سور سطح، شبابيك، سلم ١٠ درجات بيطلع للسطح من فتحة
//     في السقف، ولمبة سقف مضيئة.
//   • كل حيطة بتتسجّل في ctx.boxes بنفس شكل surfaceAt ({x,z,w,d,r,h,k}) عشان
//     البوتات واللاعب وخط النظر والقنابل. الأرضيات والسلم والسقف مش في boxes
//     (boxes تصادم أفقي 2D — أي أرضية جوّه هتقفل المكان)؛ أسطح المشي بتتنشر في
//     window.__FLOORS للمحرك يقراها.
// الرسم: ٣ InstancedMesh (حيطان + بلاطات + لمبات) = ٣ draw calls.
import * as THREE from 'three';
import { register } from '../shared.js';

const S = { ctx: null, root: null, built: false, baseBoxes: 0, info: null, spots: [] };

const W = 11.0, D = 8.0, H = 3.2, T = 0.35;   // العرض، العمق، ارتفاع الحيطة، سماكة الحيطة
const DOOR = 2.6;                              // فتحة الباب (واسعة كفاية للاعب والبوت)
const FLOOR_Y = 0.16;                          // سطح الأرضية من جوه
const ROOF_Y = 3.4;                            // سطح السطح من فوق
const STEPS = 10;
const RISE = (ROOF_Y - FLOOR_Y) / STEPS;       // 0.324م — أقل من خطوة المحرك 0.45
const TREAD = 0.45;
const MAX_HOUSES = 6;
const MIN_SEP = 70;                            // أقل مسافة بين مجمعين

const C = {
  wall: 1.0, wallTop: 0.82, floor: 0.62, ceil: 0.9, inner: 0.88, trim: 0.55, glass: 0.2
};

/* ---------- كانفس -> تكستشر ---------- */
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx, ry) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx || 1, ry || 1);
  t.anisotropy = 4;
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function speckle(x, n, a) {
  const Wd = x.canvas.width, Hd = x.canvas.height;
  for (let i = 0; i < n; i++) {
    const g = (Math.random() - .5) * 60;
    x.fillStyle = 'rgba(' + (g > 0 ? 255 : 0) + ',' + (g > 0 ? 255 : 0) + ',' + (g > 0 ? 255 : 0) + ',' + (Math.abs(g) / 255 * a) + ')';
    x.fillRect(Math.random() * Wd, Math.random() * Hd, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
}
function wallCanvas() {
  const c = cv(128, 128), x = c.getContext('2d');
  x.fillStyle = '#efdcb8'; x.fillRect(0, 0, 128, 128);
  const rows = 8, rh = 128 / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * 8;
    for (let i = -1; i < 4; i++) {
      const bw = 32, bx = i * bw + off;
      const v = .08 + Math.random() * .16;
      x.fillStyle = 'rgba(' + (196 + Math.random() * 40 | 0) + ',' + (166 + Math.random() * 34 | 0) + ',' + (126 + Math.random() * 30 | 0) + ',' + (.5 + v * .6) + ')';
      x.fillRect(bx + 1.2, r * rh + 1.2, bw - 2.4, rh - 2.4);
    }
  }
  x.strokeStyle = 'rgba(120,100,74,.28)'; x.lineWidth = 1;
  for (let r = 0; r <= rows; r++) { x.beginPath(); x.moveTo(0, r * rh); x.lineTo(128, r * rh); x.stroke(); }
  speckle(x, 700, .18);
  return c;
}
function slabCanvas() {
  const c = cv(128, 128), x = c.getContext('2d');
  x.fillStyle = '#cfc6b4'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 10; i++) {
    x.fillStyle = 'rgba(120,110,92,' + (.05 + Math.random() * .10) + ')';
    x.beginPath(); x.ellipse(Math.random() * 128, Math.random() * 128, 8 + Math.random() * 26, 6 + Math.random() * 18, Math.random() * 3, 0, 6.3); x.fill();
  }
  x.strokeStyle = 'rgba(120,108,90,.28)'; x.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    x.beginPath(); let px = Math.random() * 128, py = 0;
    x.moveTo(px, py);
    while (py < 128) { px += Math.random() * 14 - 7; py += 10 + Math.random() * 14; x.lineTo(px, py); }
    x.stroke();
  }
  speckle(x, 400, .14);
  return c;
}
function shade(hex, f) { const c = new THREE.Color(hex); c.multiplyScalar(f); return c.getHex(); }

/* ---------- قطع المبنى ----------
   كل قطعة: {x,y,z,w,h,d,c,solid,mat}
   solid = بتتسجّل في ctx.boxes (حوائط بس).
   walk = سطح مشي بيتنشر في window.__FLOORS (أرضية، درجة سلم، سطح). */
function parts(b, out) {
  const { x: cx, z: cz, ry, color } = b;
  const c = Math.cos(ry || 0), s = Math.sin(ry || 0);
  const push = (lx, ly, lz, w, h, d, col, solid, mat, walk) => {
    out.push({ x: cx + lx * c + lz * s, y: ly, z: cz - lx * s + lz * c, w, h, d, r: ry || 0, c: col, solid: !!solid, mat: mat || 'wall', walk: walk });
  };
  const wc = shade(color, C.wall), fc = shade(color, C.floor), cc = shade(color, C.ceil);

  // الأرضية — سطح مشي على 0.16
  push(0, FLOOR_Y / 2, 0, W, FLOOR_Y, D, fc, false, 'slab', FLOOR_Y);

  // السقف: قطعتين وبينهم فتحة السلم (الفتحة فوق السلم بالظبط)
  // A: باقي العرض    B: شريط السلم ناحية الحرف الخلفي بس
  push(1.2, H + 0.1, 0, 8.6, 0.2, D, cc, false, 'slab', ROOF_Y);          // x -3.1..5.5
  push(-4.3, H + 0.1, -2.75, 2.4, 0.2, 2.5, cc, false, 'slab', ROOF_Y);   // x -5.5..-3.1، z -4..-1.5

  // سور السطح (شكل — مش تصادم عشان اللاعب يقدر يمشي على الحرف)
  push(0, H + 0.45, D / 2 - 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(0, H + 0.45, -D / 2 + 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(W / 2 - 0.15, H + 0.45, 0, 0.3, 0.5, D - 0.6, shade(color, C.wallTop), false, 'slab');
  push(-W / 2 + 0.15, H + 0.45, 0, 0.3, 0.5, D - 0.6, shade(color, C.wallTop), false, 'slab');

  // الحيطة القبلية (فيها الباب)
  const segW = (W - DOOR) / 2;
  push(-(DOOR / 2 + segW / 2), H / 2, D / 2 - T / 2, segW, H, T, wc, true);
  push((DOOR / 2 + segW / 2), H / 2, D / 2 - T / 2, segW, H, T, wc, true);
  push(0, 2.6 + (H - 2.6) / 2, D / 2 - T / 2, DOOR, H - 2.6, T, wc, false, 'slab');   // عتب فوق الراس

  // قاعدة غامقة حوالين المبنى
  const bc = shade(color, 0.62);
  // البازة القبلية مقطوعة عند الباب — كانت بتعدّي قصاد الفتحة وتقفلها بصريًا
  push(-(DOOR / 2 + segW / 2), 0.22, D / 2 + 0.03, segW, 0.44, T + 0.08, bc, false, 'frame');
  push((DOOR / 2 + segW / 2), 0.22, D / 2 + 0.03, segW, 0.44, T + 0.08, bc, false, 'frame');
  push(0, 0.22, -D / 2 - 0.03, W + 0.1, 0.44, T + 0.08, bc, false, 'frame');
  push(W / 2 + 0.03, 0.22, 0, T + 0.08, 0.44, D + 0.1, bc, false, 'frame');
  push(-W / 2 - 0.03, 0.22, 0, T + 0.08, 0.44, D + 0.1, bc, false, 'frame');

  // إطار الباب
  const fc2 = shade(color, 0.5);
  push(-(DOOR / 2 + 0.14), 1.4, D / 2 + 0.05, 0.28, 2.8, T + 0.26, fc2, false, 'frame');
  push((DOOR / 2 + 0.14), 1.4, D / 2 + 0.05, 0.28, 2.8, T + 0.26, fc2, false, 'frame');
  push(0, 2.86, D / 2 + 0.05, DOOR + 0.56, 0.28, T + 0.26, fc2, false, 'frame');

  // الحيطة الخلفية والجوانب
  push(0, H / 2, -D / 2 + T / 2, W, H, T, wc, true);
  push(-W / 2 + T / 2, H / 2, 0, T, H, D - 2 * T, wc, true);
  push(W / 2 - T / 2, H / 2, 0, T, H, D - 2 * T, wc, true);

  // شبابيك غاطسة على الحيطة اليمين
  push(W / 2 - T / 2 + 0.02, 1.9, -1.6, T + 0.04, 1.0, 2.2, shade(color, C.glass), false);
  push(W / 2 - T / 2 + 0.02, 1.9, 1.6, T + 0.04, 1.0, 2.2, shade(color, C.glass), false);

  // السلم: ١٠ درجات على الحيطة الشمال، من ناحية الباب (z=+3) للخلف (z=-1.5)
  for (let i = 0; i < STEPS; i++) {
    const top = FLOOR_Y + (i + 1) * RISE;
    const z0 = 3.0 - i * TREAD;
    const cz2 = z0 - TREAD / 2;
    push(-4.3, top / 2, cz2, 2.4, top, TREAD, shade(color, C.floor * 0.94), false, 'slab', top);
  }
  // درابزين السلم (شكل بس)
  for (let i = 0; i < STEPS; i += 2) {
    const top = FLOOR_Y + (i + 1) * RISE;
    const z0 = 3.0 - i * TREAD;
    push(-3.12, top + 0.45, z0 - TREAD / 2, 0.08, 0.9, 0.08, fc2, false, 'frame');
  }

  // لمبة السقف: لوح مضيء تحت السقف
  push(1.6, H - 0.06, 0.4, 1.1, 0.08, 1.1, 0xffe9b8, false, 'lamp');
}

function spotFree(ctx, x, z, pad) {
  const hw = W / 2 + pad, hd = D / 2 + pad;
  for (const b of ctx.boxes) {
    if (Math.abs(x - b.x) > hw + (b.w || 0) / 2 + 2) continue;
    if (Math.abs(z - b.z) > hd + (b.d || 0) / 2 + 2) continue;
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    const dx = x - b.x, dz = z - b.z;
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    if (lx < (b.w || 1) / 2 + hw && lz < (b.d || 1) / 2 + hd) return false;
  }
  return true;
}

/* ---------- اختيار الأماكن: جنب مباني الخريطة نفسها، موزّعة ---------- */
function pickSpots(ctx) {
  const B = ctx.boxes || [];
  let bound = 0;
  for (const b of B) if ((b.h || 0) > 2) bound = Math.max(bound, Math.abs(b.x) + (b.w || 0) / 2, Math.abs(b.z) + (b.d || 0) / 2);
  const lim = bound * 0.82;
  const cands = B.filter(b => (b.h || 0) >= 2.8 && (b.w || 0) >= 7 && (b.d || 0) >= 7 && Math.abs(b.x) < lim && Math.abs(b.z) < lim);
  // اختيار متباعد: كل مرة ناخد المبنى الأبعد عن اللي اتاخد (farthest-point) — يوزّع المجمعات على الخريطة
  const picked = [];
  if (cands.length) {
    let first = cands[0];
    for (const c of cands) if (Math.hypot(c.x, c.z) < Math.hypot(first.x, first.z)) first = c;
    picked.push(first);
    while (picked.length < MAX_HOUSES && picked.length < cands.length) {
      let best = null, bestD = -1;
      for (const c of cands) {
        if (picked.indexOf(c) >= 0) continue;
        let dmin = 1e9;
        for (const p of picked) dmin = Math.min(dmin, Math.hypot(p.x - c.x, p.z - c.z));
        if (dmin > bestD) { bestD = dmin; best = c; }
      }
      if (!best) break;
      picked.push(best);
    }
  }
  const out = [];
  for (const b of picked) {
    if (out.length >= MAX_HOUSES) break;
    if (out.some(s => Math.hypot(s.x - b.x, s.z - b.z) < MIN_SEP)) continue;
    const off = [[b.w / 2 + 8.5, 0], [-(b.w / 2 + 8.5), 0], [0, b.d / 2 + 8.5], [0, -(b.d / 2 + 8.5)],
                 [b.w / 2 + 8.5, b.d / 2 + 8.5], [-(b.w / 2 + 8.5), -(b.d / 2 + 8.5)]];
    for (const o of off) {
      const x = b.x + o[0], z = b.z + o[1];
      if (Math.abs(x) > lim || Math.abs(z) > lim) continue;
      if (!spotFree(ctx, x, z, 1.4)) continue;
      out.push({ id: 'cf_' + out.length, x, z, ry: Math.atan2(o[0], o[1]), color: out.length % 2 ? 0xb5aea0 : 0xa98457, near: b.k || 'town' });
      break;
    }
  }
  // احتياطي: لو الخريطة مبانيها صغيرة، وزّع على مربع حوالين المركز
  if (out.length < 3 && bound > 60) {
    const R = bound * 0.45;
    const fb = [[-R, -R], [R, -R], [-R, R], [R, R], [0, -R], [0, R]];
    for (const f of fb) {
      if (out.length >= MAX_HOUSES) break;
      if (!spotFree(ctx, f[0], f[1], 1.4)) continue;
      if (out.some(s => Math.hypot(s.x - f[0], s.z - f[1]) < MIN_SEP * 0.7)) continue;
      out.push({ id: 'cf_f' + out.length, x: f[0], z: f[1], ry: Math.atan2(-f[0], -f[1]), color: 0xa98457, near: 'fallback' });
    }
  }
  return out;
}

function build(ctx) {
  const spots = pickSpots(ctx);
  const all = [];
  const placed = [];
  for (const sp of spots) {
    const list = [];
    parts(sp, list);
    for (const p of list) all.push(p);
    placed.push(sp);
  }
  if (!all.length) { S.info = { buildings: 0 }; return; }

  const geo = new THREE.BoxGeometry(1, 1, 1);
  const wallMat = new THREE.MeshLambertMaterial({ map: tex(wallCanvas(), 6, 3), emissive: 0x4a4036, emissiveIntensity: 1 });
  const slabMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 4, 4), emissive: 0x504a40, emissiveIntensity: 1 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
  const ld = new THREE.TextureLoader();
  const swap = (mat, url, rx, ry) => ld.load(url, t => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    mat.map = t; mat.needsUpdate = true;
  }, undefined, () => {});
  swap(wallMat, 'assets/env/tex/tex_brick.jpg', 6, 3);
  swap(slabMat, 'assets/env/tex/tex_concrete_worn.jpg', 6, 6);

  const wallsArr = all.filter(p => p.mat === 'wall' || p.mat === 'frame');
  const slabsArr = all.filter(p => p.mat === 'slab');
  const lampsArr = all.filter(p => p.mat === 'lamp');
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const make = (arr, material) => {
    if (!arr.length) return null;
    const im = new THREE.InstancedMesh(geo, material, arr.length);
    im.castShadow = false; im.receiveShadow = true;
    im.userData.kind = 'concrete';
    arr.forEach((p, i) => {
      q.setFromAxisAngle(up, p.r || 0);
      pos.set(p.x, p.y, p.z); sc.set(p.w, p.h, p.d);
      m.compose(pos, q, sc);
      im.setMatrixAt(i, m);
      im.setColorAt(i, new THREE.Color(0xc08150).lerp(new THREE.Color(p.c), 0.35));
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    return im;
  };
  const imW = make(wallsArr, wallMat);
  const imS = make(slabsArr, slabMat);
  const imL = make(lampsArr, lampMat);

  const root = new THREE.Group();
  for (const im of [imW, imS, imL]) if (im) { root.add(im); if (ctx.worldMeshes) ctx.worldMeshes.push(im); }
  ctx.scene.add(root);
  S.root = root;

  // الحوائط بس في ctx.boxes
  let boxes = 0;
  for (const p of all) {
    if (!p.solid) continue;
    ctx.boxes.push({ x: p.x, z: p.z, w: p.w, d: p.d, r: p.r || 0, h: p.h, k: 'concrete' });
    boxes++;
  }
  // أسطح المشي للمحرك (window.__FLOORS) — الأرضية + درجات السلم + السطح
  const floors = [];
  for (const p of all) if (p.walk) floors.push({ x: p.x, z: p.z, w: p.w, d: p.d, r: p.r || 0, y: p.walk });
  window.__FLOORS = floors;
  // أبواب المجمعات — البوتات بتستخدمها كنقطة مرور قبل ما تدخل
  window.__DOORS = placed.map(b => ({
    x: b.x + (D / 2) * Math.sin(b.ry || 0), z: b.z + (D / 2) * Math.cos(b.ry || 0),
    cx: b.x, cz: b.z, w: W + 1.0, d: D + 1.0, r: b.ry || 0
  }));

  S.baseBoxes = ctx.boxes.length - boxes;
  S.spots = placed;
  S.info = {
    buildings: placed.length, parts: all.length, boxes, floors: floors.length,
    drawCalls: (imW ? 1 : 0) + (imS ? 1 : 0) + (imL ? 1 : 0),
    spots: placed.map(b => ({ id: b.id, x: +b.x.toFixed(1), z: +b.z.toFixed(1), near: b.near }))
  };
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.boxes && ctx.boxes.length > 8 && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

function teardown() {
  if (S.root && S.root.parent) S.root.parent.remove(S.root);
  S.root = null; S.built = false; S.info = null; S.spots = [];
  window.__FLOORS = []; window.__DOORS = [];
}

register('interiors', {
  init(ctx) {
    S.ctx = ctx; S.built = false;
    try {
      if (!ready(ctx)) return;
      build(ctx);
      S.built = true;
    } catch (e) { console.warn('[interiors] build failed', e); }
  },
  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx || !ctx.boxes) return;
    S.frames = (S.frames || 0) + 1;
    const empty = !S.info || !S.info.buildings;
    if (!S.built || empty) {
      if (!ready(ctx)) return;
      if (empty && S.built && ctx.boxes.length === S.triedCount && (S.frames % 10)) return;
      S.triedCount = ctx.boxes.length;
      try { teardown(); build(ctx); S.built = true; } catch (e) { console.warn('[interiors] build failed', e); }
      return;
    }
    // خريطة جديدة = عدد الصناديق قلّ عن اللي إحنا ضفناه
    if (ctx.boxes.length < S.baseBoxes) teardown();
  },
});

// بوابة تشخيص للاختبار
window.__INTER = {
  info: () => S.info,
  spots: () => S.spots.map(b => ({ id: b.id, x: b.x, z: b.z, ry: b.ry })),
  doors: () => S.spots.map(b => {
    const c = Math.cos(b.ry || 0), s = Math.sin(b.ry || 0), lz = D / 2;
    return { id: b.id, x: b.x + lz * s, z: b.z + lz * c, ry: b.ry || 0 };
  }),
  floors: () => (window.__FLOORS || []).slice(),
  stairs: () => {
    // درجات السلم لأول مجمع: بترجّع الارتفاعات بالترتيب للتأكد إنها قابلة للطلوع
    const f = (window.__FLOORS || []).filter(x => x.y > FLOOR_Y + 0.01 && x.y < ROOF_Y - 0.01);
    return f.slice(0, STEPS).map(x => +x.y.toFixed(3));
  },
  show: (v) => { if (S.root) S.root.visible = !!v; return !!(S.root && S.root.visible); },
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
};
