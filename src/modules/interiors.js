// interiors.js — مباني يدخلها اللاعب: باب حقيقي، حوائط داخلية، أرضية وسقف، وحوائط متسجّلة في ctx.boxes.
// وحدة مستقلة: register('interiors',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, boxes, worldMeshes
// اللي بتعمله: بتحط 4 مباني في أماكن فاضية، كل مبنى بيتسجّل فيه كل حيطة في ctx.boxes
//   بنفس شكل surfaceAt ({x,z,w,d,r,h,k}) عشان البوتات واللاعب وخط النظر والقنابل.
// الرسم كله في InstancedMesh واحد = draw call واحد.
import * as THREE from 'three';
import { register } from '../shared.js';

const S = { ctx: null, root: null, built: false, baseBoxes: 0, info: null, spots: [] };

// أماكن المباني (اتأكدت إنها فاضية على map_control_fort: مفيش مبنى/حيطة/ساتر جوّه 11×8م + هامش)
const SPOTS = [
  { id: 'house_w', x: -84.1, z: 1.6, ry: 0, color: 0xa98457, k: 'mud_brick' },   // جنب العلم الغربي
  { id: 'house_c', x: 0.0, z: -16.0, ry: 0, color: 0xb5aea0, k: 'concrete' },    // جنوب العلم الأوسط
  { id: 'house_e', x: 115.9, z: 1.6, ry: 0, color: 0xa98457, k: 'mud_brick' },   // جنب العلم الشرقي
  { id: 'house_n', x: 19.9, z: -107.0, ry: 0, color: 0xb5aea0, k: 'concrete' }   // على طريق الشمال
];

const W = 11.0, D = 8.0, H = 3.2, T = 0.35;   // العرض، العمق، ارتفاع الحيطة، سماكة الحيطة
const DOOR = 2.6;                              // فتحة الباب (2.6م — واسعة كفاية للاعب والبوت)

const C = {
  wall: 1.0, wallTop: 0.82, floor: 0.62, ceil: 0.9, inner: 0.88, trim: 0.55, glass: 0.2
};

/* ---------- كانفس -> تكستشر (زي أسلوب props.js) ---------- */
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
  const W = x.canvas.width, H = x.canvas.height;
  for (let i = 0; i < n; i++) {
    const g = (Math.random() - .5) * 60;
    x.fillStyle = 'rgba(' + (g > 0 ? 255 : 0) + ',' + (g > 0 ? 255 : 0) + ',' + (g > 0 ? 255 : 0) + ',' + (Math.abs(g) / 255 * a) + ')';
    x.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
}
// طوب طيني: صفوف طوب + مونة + بقع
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
// أرضية/سقف: بياض قديم متشقق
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

function shade(hex, f) {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return c.getHex();
}

/* ---------- قطع المبنى ----------
   كل قطعة: {x,y,z,w,h,d,c,solid}
   solid = بتتسجّل في ctx.boxes (حوائط بس — الأرضيات والسقف مش بتتحسب في تصادم 2D) */
function parts(b, out) {
  const { x: cx, z: cz, ry, color } = b;
  const c = Math.cos(ry || 0), s = Math.sin(ry || 0);
  const push = (lx, ly, lz, w, h, d, col, solid, mat) => {
    out.push({ x: cx + lx * c + lz * s, y: ly, z: cz - lx * s + lz * c, w, h, d, r: ry || 0, c: col, solid: !!solid, mat: mat || 'wall' });
  };
  const wc = shade(color, C.wall), fc = shade(color, C.floor), cc = shade(color, C.ceil), ic = shade(color, C.inner);

  // الأرضية (شكل بس — مفيش تصادم: boxes عمودي 2D فالأرضية هتقفل المكان)
  push(0, 0.08, 0, W, 0.16, D, fc, false, 'slab');

  // السقف: بلاطة واحدة مصمتة (السقّاية كانت بتطلع لطخة ضوء ممددة على الحيطة)
  push(0, H + 0.1, 0, W, 0.2, D, cc, false, 'slab');

  // سور السطح
  push(0, H + 0.45, D / 2 - 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(0, H + 0.45, -D / 2 + 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(W / 2 - 0.15, H + 0.45, 0, 0.3, 0.5, D - 0.6, shade(color, C.wallTop), false, 'slab');
  push(-W / 2 + 0.15, H + 0.45, 0, 0.3, 0.5, D - 0.6, shade(color, C.wallTop), false, 'slab');

  // الحيطة القبلية (فيها الباب): قطعتين + عتب فوق الباب
  const segW = (W - DOOR) / 2;
  push(-(DOOR / 2 + segW / 2), H / 2, D / 2 - T / 2, segW, H, T, wc, true);
  push((DOOR / 2 + segW / 2), H / 2, D / 2 - T / 2, segW, H, T, wc, true);
  push(0, 2.6 + (H - 2.6) / 2, D / 2 - T / 2, DOOR, H - 2.6, T, wc, false, 'slab');   // عتب — شكل بس (فوق الراس)
  // قاعدة غامقة حوالين المبنى — بتدي خط أفقي بيمنع الحيطة إنها تبان لوح مسطح من بعيد
  const bc = shade(color, 0.62);
  push(0, 0.22, D / 2 + 0.03, W + 0.1, 0.44, T + 0.08, bc, false, 'frame');
  push(0, 0.22, -D / 2 - 0.03, W + 0.1, 0.44, T + 0.08, bc, false, 'frame');
  push(W / 2 + 0.03, 0.22, 0, T + 0.08, 0.44, D + 0.1, bc, false, 'frame');
  push(-W / 2 - 0.03, 0.22, 0, T + 0.08, 0.44, D + 0.1, bc, false, 'frame');

  // إطار الباب: عضادتين + عتب بارز بلون متباين عشان الفتحة تبان من بعيد
  const fc2 = shade(color, 0.5);
  push(-(DOOR / 2 + 0.14), 1.4, D / 2 + 0.05, 0.28, 2.8, T + 0.26, fc2, false, 'frame');
  push((DOOR / 2 + 0.14), 1.4, D / 2 + 0.05, 0.28, 2.8, T + 0.26, fc2, false, 'frame');
  push(0, 2.86, D / 2 + 0.05, DOOR + 0.56, 0.28, T + 0.26, fc2, false, 'frame');

  // الحيطة الخلفية
  push(0, H / 2, -D / 2 + T / 2, W, H, T, wc, true);

  // الحيطة الشمال واليمين
  push(-W / 2 + T / 2, H / 2, 0, T, H, D - 2 * T, wc, true);
  push(W / 2 - T / 2, H / 2, 0, T, H, D - 2 * T, wc, true);

  // شبابيك (لوحات غاطسة — مش فتحات، عشان التصادم يفضل سليم)
  push(W / 2 - T / 2 + 0.02, 1.9, -1.6, T + 0.04, 1.0, 2.2, shade(color, C.glass), false);
  push(W / 2 - T / 2 + 0.02, 1.9, 1.6, T + 0.04, 1.0, 2.2, shade(color, C.glass), false);

  // حيطة داخلية بتقسم البيت لغرفتين، بفتحة 2.2م
  const iw = W / 2 - T;          // من الحيطة الشمال لحد نص البيت
  const gapA = -2.9, gapB = -0.7;
  push((-W / 2 + T + gapA) / 2, H / 2, 0.4, gapA - (-W / 2 + T), H, 0.3, ic, true);
  push((gapB + (W / 2 - T)) / 2, H / 2, 0.4, (W / 2 - T) - gapB, H, 0.3, ic, true);
  // رجوع الحيطة الداخلية ناحية الباب (يعمل زاوية للتمترس)
  push(1.6, H / 2, (0.4 + D / 2 - T) / 2, 0.3, H, (D / 2 - T) - 0.4, ic, true);
  void iw;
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

function build(ctx) {
  const all = [];
  const placed = [];
  for (const sp of SPOTS) {
    let b = null;
    for (const pad of [1.2, 0.6, 0]) {
      if (spotFree(ctx, sp.x, sp.z, pad)) { b = Object.assign({}, sp, { pad }); break; }
    }
    if (!b) continue;
    const list = [];
    parts(b, list);
    for (const p of list) all.push(p);
    placed.push(b);
  }
  if (!all.length) { S.info = { buildings: 0 }; return; }

  // ميشين: حوائط (طوب طيني) + بلاطات (أرضية/سقف/سور)
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const wallMat = new THREE.MeshLambertMaterial({ map: tex(wallCanvas(), 6, 3), emissive: 0x4a4036, emissiveIntensity: 1 });
  const slabMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 4, 4), emissive: 0x504a40, emissiveIntensity: 1 });
  // تكستشرات جاهزة من assets/env/tex — بتتحمّل بعدين وبتستبدل المولّدة (أوضح من قريب)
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
  const wallsArr = all.filter(p => p.mat !== 'slab');
  const slabsArr = all.filter(p => p.mat === 'slab');
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const white = new THREE.Color(0xffffff);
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
      // التكستشر هي اللون الأساسي — التنت بيغيّر الدرجة بين المباني بس
      im.setColorAt(i, new THREE.Color(0xc08150).lerp(new THREE.Color(p.c), 0.35));
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    return im;
  };
  const imW = make(wallsArr, wallMat);
  const imS = make(slabsArr, slabMat);
  let boxes = 0;

  const root = new THREE.Group();
  if (imW) { root.add(imW); if (ctx.worldMeshes) ctx.worldMeshes.push(imW); }
  if (imS) { root.add(imS); if (ctx.worldMeshes) ctx.worldMeshes.push(imS); }
  ctx.scene.add(root);
  S.root = root;

  // الحوائط بس في ctx.boxes — الأرضية والسقف لأ (boxes عمودي 2D)
  for (const p of all) {
    if (!p.solid) continue;
    ctx.boxes.push({ x: p.x, z: p.z, w: p.w, d: p.d, r: p.r || 0, h: p.h, k: 'concrete' });
    boxes++;
  }
  S.baseBoxes = ctx.boxes.length - boxes;
  S.spots = placed;
  S.info = { buildings: placed.length, parts: all.length, boxes, drawCalls: (imW?1:0)+(imS?1:0), spots: placed.map(b => ({ id: b.id, x: b.x, z: b.z, pad: b.pad })) };
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.boxes && ctx.boxes.length > 8 && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

register('interiors', {
  init(ctx) {
    S.ctx = ctx;
    S.built = false;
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
      // إعادة محاولة لما عدد الصناديق يتغيّر (خريطة جديدة) أو كل 10 فريم
      if (empty && S.built && ctx.boxes.length === S.triedCount && (S.frames % 10)) return;
      S.triedCount = ctx.boxes.length;
      try {
        if (S.root && S.root.parent) S.root.parent.remove(S.root);
        S.root = null;
        build(ctx);
        S.built = true;
      } catch (e) { console.warn('[interiors] build failed', e); }
      return;
    }
    if (ctx.boxes.length < S.baseBoxes) {
      if (S.root && S.root.parent) S.root.parent.remove(S.root);
      S.root = null; S.built = false; S.info = null;
    }
  },
});

// بوابة تشخيص للاختبار
window.__INTER = {
  info: () => S.info,
  spots: () => S.spots.map(b => ({ id: b.id, x: b.x, z: b.z })),
  doors: () => S.spots.map(b => {
    const c = Math.cos(b.ry || 0), s = Math.sin(b.ry || 0);
    const lz = D / 2;   // الباب في نص الحيطة القبلية
    return { id: b.id, x: b.x + lz * s, z: b.z + lz * c, ry: b.ry || 0 };
  }),
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
};
