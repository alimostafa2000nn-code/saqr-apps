// vehicles.js — عربيات ميدان صقر: تحميل، توزيع على الخريطة، ركوب/نزول، سواقة أركيد، كاميرا.
// وحدة مستقلة: register('vehicles',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, camera, boxes, worldMeshes, P, keys, bots
// اللي بتعمله:
//   - بتحمّل ٥ عربيات من assets/veh وبتوزّعهم في أماكن فاضية (فحص تصادم حقيقي ضد ctx.boxes).
//   - بتضيف صندوق تصادم لكل عربية في ctx.boxes (عربية = ساتر، والبوتات بتحترمها).
//   - زر واحد على الشاشة: اركب / انزل. السواقة بعصا التحكم الشمال (اللي بتكتب keys.KeyW/A/S/D).
//   - كاميرا: تالت شخص ورا العربية، وأول شخص من عين السواق — بتشتغل مع الاتنين.
//   - P.x/P.z/P.yaw متزامنين مع العربية وإنت سايق، فالخريطة المصغرة والـHUD والرمي شغالين.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register, clamp, AD, emit } from '../shared.js';
import { t } from '../strings.js';

const ASSET = 'assets/veh/';
const RAD = Math.PI / 180;

/* ---------- مواصفات كل عربية (من manifests: العجلات، عين السواق، الصندوق) ---------- */
const SPEC = {
  pickup: {
    file: 'pickup.glb', ar: 'بيك أب', paint: 0x6d7a49,
    max: 16, acc: 9.0, brake: 18, turn: 1.55, r: 1.15,
    eye: [-0.38, 1.45, -0.16], camD: 7.0, camH: 2.9, box: [2.25, 5.35], h: 1.82, wr: 0.385,
  },
  buggy: {
    file: 'buggy.glb', ar: 'باجي', paint: 0xb4622a,
    max: 18, acc: 10.5, brake: 18, turn: 2.00, r: 1.00,
    eye: [-0.36, 1.10, -0.10], camD: 6.2, camH: 2.5, box: [1.98, 3.37], h: 1.45, wr: 0.42,
  },
  lighttruck: {
    file: 'lighttruck.glb', ar: 'نقل', paint: 0x9fa4a6,
    max: 12, acc: 6.5, brake: 15, turn: 1.35, r: 1.25,
    eye: [-0.40, 1.75, -1.95], camD: 7.6, camH: 3.2, box: [2.40, 5.73], h: 2.53, wr: 0.42,
  },
  armored: {
    file: 'armored.glb', ar: 'مصفحة', paint: 0x3f4a3a,
    max: 13, acc: 7.0, brake: 16, turn: 1.45, r: 1.20,
    eye: [-0.38, 1.55, -0.60], camD: 7.2, camH: 3.0, box: [2.29, 5.19], h: 2.06, wr: 0.40,
  },
  motorcycle: {
    file: 'motorcycle.glb', ar: 'موتوسيكل', paint: 0x2b2f33,
    max: 20, acc: 12.0, brake: 20, turn: 2.60, r: 0.62,
    eye: [0.0, 1.28, 0.05], camD: 5.4, camH: 2.3, box: [0.71, 2.35], h: 1.17, wr: 0.34,
  },
};

/* ---------- أماكن مقترحة ----------
   yaw: 0 = واقفة على -Z. الكود بيتحقق من كل مكان ضد ctx.boxes، ولو مش فاضي
   بيدوّر على أقرب مكان فاضي حواليه — مش بيحط عربية جوّه مبنى ولا في نص طريق. */
const SPOTS = [
  { type: 'pickup', x: -94, z: -6, yaw: -90 * RAD },
  { type: 'buggy', x: -4, z: -6, yaw: 90 * RAD },
  { type: 'lighttruck', x: 56, z: 8, yaw: -90 * RAD },
  { type: 'armored', x: -58, z: -6, yaw: 90 * RAD },
  { type: 'motorcycle', x: -99, z: 8, yaw: -90 * RAD },
];

const V = {
  ctx: null, ready: false, loading: null, list: [], driving: null,
  ui: null, look: 0, placed: false, enabled: true, err: null, src: '', uiT: 0, hid: false,
  autoBots: 2,        // عدد العربيات اللي البوتات بتسوقها لوحدها (0 = مفيش)
  onCrash: null,      // fn(vehicle, speed, damage) — لو عايز ضرر على اللاعب
};

/* ---------- أدوات ---------- */
const l2w = (yaw, lx, lz) => {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return [lx * c + lz * s, -lx * s + lz * c];
};
const boxPad = (b, x, z, pad) => {
  const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
  const lx = dx * c - dz * s, lz = dx * s + dz * c;
  return Math.abs(lx) < (b.w || 1) / 2 + pad && Math.abs(lz) < (b.d || 1) / 2 + pad;
};
const VIEW = () => {
  try { const v = window.__VIEW && window.__VIEW.get && window.__VIEW.get(); return v === 'fps' ? 'fps' : 'tps'; }
  catch (e) { return 'tps'; }
};

/* ---------- دمج ميش النود في ميش واحد (draw calls) ----------
   كل GLB عنده ٩ خامات: البودي لوحده ٧ بريميتيفز وكل عجلة ٢.
   بعد الدمج: بودي واحد + زجاج واحد + ميش واحد لكل عجلة، بنفس ألوان الخامات في vertex colors. */
function bakeList(ref, meshes) {
  if (!meshes.length) return null;
  const inv = new THREE.Matrix4().copy(ref.matrixWorld).invert();
  const tmp = new THREE.Matrix4();
  const pos = [], nor = [], col = [];
  const c = new THREE.Color();
  let vc = 0;
  for (const m of meshes) {
    const g0 = m.geometry;
    if (!g0 || !g0.attributes || !g0.attributes.position) continue;
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    tmp.multiplyMatrices(inv, m.matrixWorld);
    g.applyMatrix4(tmp);
    const p = g.attributes.position, n = g.attributes.normal;
    const mat = m.material || {};
    if (mat.color) c.copy(mat.color); else c.setRGB(0.5, 0.5, 0.5);
    if (mat.emissive) { c.r = Math.min(1, c.r + mat.emissive.r * 0.9); c.g = Math.min(1, c.g + mat.emissive.g * 0.9); c.b = Math.min(1, c.b + mat.emissive.b * 0.9); }
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      if (n) nor.push(n.getX(i), n.getY(i), n.getZ(i)); else nor.push(0, 1, 0);
      col.push(c.r, c.g, c.b);
    }
    vc += p.count;
    g.dispose();
  }
  if (!vc) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeBoundingSphere();
  return geo;
}

const WHEEL_NAMES = ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr', 'wheel_front', 'wheel_rear'];

function buildModel(src, spec) {
  src.updateMatrixWorld(true);
  const wheels = [];
  for (const n of WHEEL_NAMES) { const w = src.getObjectByName(n); if (w) wheels.push(w); }
  const wheelMeshes = new Set();
  for (const w of wheels) w.traverse((o) => { if (o.isMesh) wheelMeshes.add(o); });
  const bodyMeshes = [], glassMeshes = [];
  src.traverse((o) => {
    if (!o.isMesh || wheelMeshes.has(o)) return;
    if (o.material && o.material.transparent) glassMeshes.push(o); else bodyMeshes.push(o);
  });
  const gBody = bakeList(src, bodyMeshes);
  const gGlass = bakeList(src, glassMeshes);
  const kill = bodyMeshes.concat(glassMeshes);
  for (const m of kill) { if (m.parent) m.parent.remove(m); try { m.geometry.dispose(); } catch (e) {} }
  if (gBody) {
    const m = new THREE.Mesh(gBody, new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.castShadow = true; m.receiveShadow = true; m.name = 'veh_body';
    src.add(m);
  }
  if (gGlass) {
    const m = new THREE.Mesh(gGlass, new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false }));
    m.renderOrder = 2; m.name = 'veh_glass'; m.castShadow = false;
    src.add(m);
  }
  // العجلات: ميش واحد لكل عجلة (كاوتش + جنط)
  for (const w of wheels) {
    const kids = [];
    w.traverse((o) => { if (o !== w && o.isMesh) kids.push(o); });
    const g = bakeList(w, kids);
    for (const k of kids) { if (k.parent) k.parent.remove(k); try { k.geometry.dispose(); } catch (e) {} }
    if (g) {
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
      m.castShadow = false; m.receiveShadow = false; w.add(m);
    }
    w.userData.spin = 0;
  }
  // لون العربية: البودي في الملف رمادي فاتح (0.62) — بنستبدله بلون العربية، والباقي زي ما هو
  const paint = new THREE.Color(spec.paint);
  src.traverse((o) => {
    if (!o.isMesh || !o.geometry || !o.geometry.attributes.color) return;
    const col = o.geometry.attributes.color;
    for (let i = 0; i < col.count; i++) {
      const r = col.getX(i), g = col.getY(i), b = col.getZ(i);
      if (Math.abs(r - g) < 0.05 && Math.abs(g - b) < 0.05 && r > 0.4 && r < 0.78) col.setXYZ(i, paint.r, paint.g, paint.b);
    }
    col.needsUpdate = true;
  });
  src.traverse((o) => { if (o.isMesh) { o.frustumCulled = true; } });
  return { root: src, wheels };
}

/* ---------- واجهة الشاشة ---------- */
function buildUI() {
  const root = document.createElement('div');
  root.id = 'vehud';
  root.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:7;font-family:Cairo,sans-serif;direction:rtl';
  const btn = document.createElement('div');
  btn.id = 'vehbtn';
  btn.style.cssText = 'position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);display:none;' +
    'min-width:24vmin;padding:2vmin 4.5vmin;border-radius:3vmin;text-align:center;color:#fff;' +
    'font:700 4.4vmin Cairo,sans-serif;background:#d8b45ae0;border:2px solid #fff8;text-shadow:0 1px 3px #0008;' +
    'pointer-events:auto;user-select:none;-webkit-user-select:none';
  const spd = document.createElement('div');
  spd.id = 'vehspd';
  spd.style.cssText = 'position:absolute;left:14px;top:46px;display:none;color:#fff;font:700 20px Cairo,sans-serif;' +
    'text-shadow:0 1px 3px #000;direction:rtl';
  root.appendChild(btn); root.appendChild(spd);
  document.body.appendChild(root);
  V.ui = { root, btn, spd };
  const tap = (e) => { e.preventDefault(); e.stopPropagation(); toggle(); };
  btn.addEventListener('touchstart', tap, { passive: false });
  btn.addEventListener('mousedown', tap);
}

function uiText() {
  if (!V.ui) return;
  const b = V.ui.btn, s = V.ui.spd;
  if (V.driving) {
    b.style.display = 'block';
    b.textContent = t('hud_vehicle_exit');
    b.style.background = '#000000a8'; b.style.borderColor = '#ffffff77';
    s.style.display = 'block';
    s.textContent = AD(Math.round(Math.abs(V.driving.speed) * 3.6)) + ' كم/س';
  } else {
    const near = nearest();
    if (near) {
      b.style.display = 'block';
      b.textContent = t('hud_vehicle_enter');
      b.style.background = '#d8b45ae0'; b.style.borderColor = '#ffffff88';
    } else b.style.display = 'none';
    s.style.display = 'none';
  }
}

/* ---------- التوزيع ---------- */
function freeAt(x, z, rad, self) {
  const ctx = V.ctx;
  if (!ctx) return false;
  if (Math.abs(x) > 116 || Math.abs(z) > 116) return false;
  for (const b of ctx.boxes) {
    if (b === (self && self.box)) continue;
    if (boxPad(b, x, z, rad)) return false;
  }
  for (const v of V.list) {
    if (v === self) continue;
    if (Math.hypot(v.x - x, v.z - z) < (v.spec.r + rad + 0.8)) return false;
  }
  const P = ctx.P;
  if (P && Math.hypot(P.x - x, P.z - z) < 5.0) return false;
  return true;
}

function settle(v, x, z) {
  v.x = x; v.z = z;
  v.mesh.position.set(v.x, 0, v.z);
  v.mesh.rotation.set(0, v.yaw, 0);
  v.box.x = v.x; v.box.z = v.z; v.box.r = v.yaw;
}

function placeOne(v) {
  const rad = v.spec.r + 1.0;
  if (freeAt(v.want.x, v.want.z, rad, v)) { v.moved = false; return settle(v, v.want.x, v.want.z); }
  for (let ring = 1; ring <= 8; ring++) {
    const R = ring * 3.5;
    for (let a = 0; a < 8; a++) {
      const ang = a * Math.PI / 4;
      const x = v.want.x + Math.cos(ang) * R, z = v.want.z + Math.sin(ang) * R;
      if (freeAt(x, z, rad, v)) { v.moved = true; return settle(v, x, z); }
    }
  }
  v.moved = true;
  return settle(v, v.want.x, v.want.z);
}

function placeAll() {
  const ctx = V.ctx;
  if (!ctx || !V.list.length) return 0;
  for (const v of V.list) {
    const i = ctx.boxes.indexOf(v.box);
    if (i >= 0) ctx.boxes.splice(i, 1);
  }
  for (const v of V.list) { placeOne(v); ctx.boxes.push(v.box); }
  V.placed = true;
  V.src = V.list.map((v) => v.spec.ar + '@' + v.x.toFixed(0) + ',' + v.z.toFixed(0)).join(' | ');
  return V.list.length;
}

/* ---------- أرقام السواقة (فيزيكس العجلة) ----------
  wb = قاعدة العجل (م), smax = أقصى زاوية دريكسيون (راديان), srate = سرعة لف الدريكسيون,
  glat = أقصى تسارع جانبي (م/ث²) — بيمنع إن العربية تلف زي الفُلّة وهي على سرعة عالية. */
const DRIVE = {
  pickup:      { wb: 3.085, smax: 0.52, srate: 2.8, glat: 7.5 },
  buggy:       { wb: 2.35,  smax: 0.62, srate: 3.4, glat: 9.0 },
  lighttruck:  { wb: 3.20,  smax: 0.46, srate: 2.2, glat: 6.0 },
  armored:     { wb: 3.00,  smax: 0.48, srate: 2.4, glat: 6.5 },
  motorcycle:  { wb: 1.55,  smax: 0.55, srate: 4.2, glat: 11.0 },
};

/* المانيفست بيصحّح الأرقام اللي في SPEC (عين السواق، الكرسي، الصندوق، نصف قطر العجلة) */
function applyManifest(spec, man) {
  try {
    if (man.driver && man.driver.eye) spec.eye = man.driver.eye.slice();
    if (man.seats && man.seats.length) {
      const st = man.seats[0].position;
      spec.seat = [st[0], st[1], st[2]];
    }
    if (man.bounding_box && man.bounding_box.size) {
      spec.box = [man.bounding_box.size[0], man.bounding_box.size[2]];
      spec.h = man.bounding_box.size[1];
    }
    if (man.dimensions && man.dimensions.wheelbase) spec.wb = man.dimensions.wheelbase;
    const w = man.wheels || {};
    for (const k in w) { if (w[k] && w[k].radius) { spec.wr = w[k].radius; break; } }
  } catch (e) { }
}

/* عربية واحدة في اللستة + صندوق تصادم بتاعها في ctx.boxes */
function addVehicle(spec, s, root, built) {
  const v = {
    spec, mesh: root, wheels: built ? built.wheels : [],
    x: s.x, z: s.z, yaw: s.yaw, speed: 0, steer: 0, moved: false, lastYaw: s.yaw,
    want: { x: s.x, z: s.z, yaw: s.yaw },
    box: { x: s.x, z: s.z, w: spec.box[0] + 0.25, d: spec.box[1] + 0.25, r: s.yaw, h: spec.h, k: 'metal' },
    driver: null, bot: null, wp: null, stuck: 0, revUntil: 0, rideT: 0,
    halfLen: (spec.box[1] || 4) / 2, halfWid: (spec.box[0] || 2) / 2,
  };
  V.list.push(v);
  return v;
}

/* ---------- التحميل ---------- */
function loadAll() {
  if (V.loading) return V.loading;
  V.loading = (async () => {
    const gl = new GLTFLoader();
    const one = (f) => new Promise((r) => gl.load(ASSET + f, (g) => r(g.scene), undefined, () => r(null)));
    for (const s of SPOTS) {
      const spec = SPEC[s.type];
      if (!spec) continue;
      Object.assign(spec, DRIVE[s.type] || {});
      try {
        const man = await fetch(ASSET + 'manifests/' + s.type + '.manifest.json').then((r) => (r.ok ? r.json() : null));
        if (man) applyManifest(spec, man);
      } catch (e) { }
      let src = null;
      try { src = await one(spec.file); } catch (e) { src = null; }
      if (!src) { V.err = (V.err ? V.err + '; ' : '') + 'no ' + spec.file; continue; }
      let built = null;
      try { built = buildModel(src, spec); } catch (e) { built = null; V.err = (V.err ? V.err + '; ' : '') + 'merge ' + spec.file; }
      const root = built ? built.root : src;
      if (!built) src.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      root.name = 'veh_' + s.type;
      V.ctx.scene.add(root);
      addVehicle(spec, s, root, built);
    }
    V.ready = V.list.length > 0;
    return V.list.length;
  })();
  return V.loading;
}

/* ---------- الركوب والنزول ---------- */
function nearest() {
  const P = V.ctx && V.ctx.P;
  if (!P || !V.list.length) return null;
  let best = null, bd = 1e9;
  for (const v of V.list) {
    if (v.driver) continue;
    const d = Math.hypot(v.x - P.x, v.z - P.z);
    const reach = 2.6 + v.spec.r;
    if (d < reach && d < bd) { bd = d; best = v; }
  }
  return best;
}

function enter(v) {
  if (!v || V.driving) return false;
  V.driving = v;
  v.driver = 'player';
  V.look = 0;
  v.speed = 0; v.steer = 0; v.lastYaw = v.yaw;
  const P = V.ctx.P;
  P.ads = 0; P.crouch = 0;
  P.yaw = v.yaw;
  try { const k = V.ctx.keys; k.KeyW = k.KeyA = k.KeyS = k.KeyD = 0; } catch (e) {}
  uiText();
  return true;
}

function exitVehicle() {
  const v = V.driving;
  if (!v) return false;
  const P = V.ctx.P;
  const tries = [[v.spec.r + 1.4, 0], [-(v.spec.r + 1.4), 0], [0, v.spec.r + 1.8], [0, -(v.spec.r + 1.8)]];
  let spot = null;
  for (const [lx, lz] of tries) {
    const [wx, wz] = l2w(v.yaw, lx, lz);
    const x = v.x + wx, z = v.z + wz;
    let ok = Math.abs(x) < 116 && Math.abs(z) < 116;
    if (ok) for (const b of V.ctx.boxes) { if (b === v.box) continue; if (boxPad(b, x, z, 0.45)) { ok = false; break; } }
    if (ok) { spot = [x, z]; break; }
  }
  if (!spot) { const [wx, wz] = l2w(v.yaw, v.spec.r + 1.8, 0); spot = [v.x + wx, v.z + wz]; }
  P.x = spot[0]; P.z = spot[1]; P.y = 1.7; P.grounded = 1; P.vy = 0; P.yaw = v.yaw;
  v.speed = 0; v.steer = 0;
  v.driver = null;
  V.driving = null;
  uiText();
  return true;
}

function toggle() {
  if (V.driving) return exitVehicle();
  const v = nearest();
  if (v) return enter(v);
  return false;
}

/* ---------- السواقة ---------- */
/* تصادم: كبسولة من ٣ دواير على طول العربية بدل دايرة واحدة.
   دايرة واحدة على عربية طولها ٥.٣ متر كانت بتخلي المقدمة والمؤخرة يدخلوا في الحيطة. */
function collide(v) {
  const ctx = V.ctx;
  const LIM = 116;
  const halfLen = v.halfLen || (v.spec.box[1] || 4) / 2;
  const rad = Math.max(0.45, (v.halfWid || 1) * 0.92);
  const offs = [-halfLen * 0.62, 0, halfLen * 0.62];
  const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
  let pushX = 0, pushZ = 0, hit = false;

  if (Math.abs(v.x) > LIM) { v.x = clamp(v.x, -LIM, LIM); hit = true; }
  if (Math.abs(v.z) > LIM) { v.z = clamp(v.z, -LIM, LIM); hit = true; }

  for (const off of offs) {
    const px = v.x + fx * off, pz = v.z + fz * off;
    for (const b of ctx.boxes) {
      if (b === v.box) continue;
      if (b.h !== undefined && b.h < 0.45) continue;   // حواجز قصيرة: العربية بتعديها
      const c = Math.cos(b.r || 0), sn = Math.sin(b.r || 0);
      const dx = px - b.x, dz = pz - b.z;
      const lx = dx * c - dz * sn, lz = dx * sn + dz * c;
      const hw = (b.w || 1) / 2 + rad, hd = (b.d || 1) / 2 + rad;
      if (Math.abs(lx) >= hw || Math.abs(lz) >= hd) continue;
      const ox = hw - Math.abs(lx), oz = hd - Math.abs(lz);
      let nx = 0, nz = 0;
      if (ox < oz) nx = (lx < 0 ? -1 : 1) * ox; else nz = (lz < 0 ? -1 : 1) * oz;
      pushX += nx * c + nz * sn;
      pushZ += -nx * sn + nz * c;
      hit = true;
    }
  }
  if (hit) { v.x += pushX; v.z += pushZ; }

  for (const o of V.list) {
    if (o === v) continue;
    const d = Math.hypot(o.x - v.x, o.z - v.z), min = (o.spec.r || 1) + (v.spec.r || 1) + 0.3;
    if (d > 0.001 && d < min) {
      v.x = o.x + (v.x - o.x) / d * min;
      v.z = o.z + (v.z - o.z) / d * min;
      hit = true;
    }
  }

  if (hit) {
    const sp = Math.abs(v.speed);
    if (sp > 1.2) {
      v.speed = -Math.sign(v.speed) * Math.min(2.2, sp * 0.2);
      const dmg = clamp(sp * 1.6, 0, 45);
      emit('vehicle_crash', { vehicle: v, speed: sp, damage: dmg, x: v.x, z: v.z });
      if (V.onCrash) { try { V.onCrash(v, sp, dmg); } catch (e) { } }
    } else v.speed = 0;
  }
  return hit;
}

/* فيزيكس العربية الواحدة — بيستخدمها اللاعب والبوت */
function driveVehicle(v, dt, th, st) {
  const spec = v.spec;
  if (th > 0) v.speed += spec.acc * dt;
  else if (th < 0) v.speed -= (v.speed > 0.4 ? spec.brake : spec.acc * 0.55) * dt;
  else {
    const drag = 3.2 * dt + Math.abs(v.speed) * 0.35 * dt;
    v.speed -= Math.sign(v.speed) * Math.min(Math.abs(v.speed), drag);
  }
  v.speed = clamp(v.speed, -6, spec.max);

  // دريكسيون + دوران بموديل العجلة (bicycle) مع حد تسارع جانبي
  const smax = spec.smax || 0.55;
  v.steer += (clamp(st, -1, 1) * smax - v.steer) * Math.min(1, dt * (spec.srate || 3));
  const raw = (v.speed / Math.max(0.8, spec.wb || 2.4)) * Math.tan(v.steer);
  const cap = Math.abs(v.speed) > 0.5 ? (spec.glat || 8) / Math.abs(v.speed) : 2.6;
  const yawRate = clamp(raw, -Math.min(2.6, cap), Math.min(2.6, cap));
  v.yaw += yawRate * dt;

  v.x += -Math.sin(v.yaw) * v.speed * dt;
  v.z += -Math.cos(v.yaw) * v.speed * dt;
  collide(v);

  const spdK = clamp(Math.abs(v.speed) / 3.0, 0, 1);
  const dir = Math.sign(v.speed) || 1;
  v.mesh.position.set(v.x, 0, v.z);
  v.mesh.rotation.set(0, v.yaw, -v.steer * 0.06 * spdK * dir);

  for (const w of v.wheels) {
    const front = /fl|fr|front/.test(w.name || '');
    w.userData.spin = (w.userData.spin || 0) + (v.speed * dt) / (v.spec.wr || 0.4);
    w.rotation.set(w.userData.spin, front ? v.steer * 0.9 : 0, 0, 'YXZ');
  }

  // صندوق التصادم بتاع العربية لازم يمشي معاها (كان بيفضل مكان التوزيع الأول)
  if (v.box) { v.box.x = v.x; v.box.z = v.z; v.box.r = v.yaw; }
  return v;
}

function drive(dt) {
  const v = V.driving, P = V.ctx.P, keys = V.ctx.keys || {};
  if (!v) return;
  if (P.dead) { exitVehicle(); return; }
  P.ads = 0;
  const fwd = keys.KeyW || keys.ArrowUp ? 1 : 0;
  const back = keys.KeyS || keys.ArrowDown ? 1 : 0;
  const left = keys.KeyA || keys.ArrowLeft ? 1 : 0;
  const right = keys.KeyD || keys.ArrowRight ? 1 : 0;

  driveVehicle(v, dt, fwd - back, left - right);

  // اللاعب جوّه العربية
  P.x = v.x; P.z = v.z; P.y = 1.7; P.grounded = 1; P.vy = 0;
  const dYaw = P.yaw - v.lastYaw;
  V.look = clamp(V.look + dYaw, -1.1, 1.1);
  V.look *= Math.max(0, 1 - dt * 1.6);
  P.yaw = v.yaw + V.look;
  v.lastYaw = P.yaw;

  // نزق البوتات اللي العربية داخلة فيهم (من غير ضرر)
  const bots = V.ctx.bots || [];
  for (let i = 0; i < bots.length; i++) {
    const b = bots[i];
    if (!b.m || !b.m.visible || b.veh) continue;
    const bx = b.m.position.x, bz = b.m.position.z;
    const d = Math.hypot(bx - v.x, bz - v.z), min = v.spec.r + 0.55;
    if (d < min && d > 0.01) {
      const nx = v.x + (bx - v.x) / d * min, nz = v.z + (bz - v.z) / d * min;
      let ok = Math.abs(nx) < 118 && Math.abs(nz) < 118;
      if (ok) for (const bb of V.ctx.boxes) { if (bb === v.box) continue; if (boxPad(bb, nx, nz, 0.4)) { ok = false; break; } }
      if (ok) { b.m.position.x = nx; b.m.position.z = nz; }
    }
  }
}

/* ---------- البوتات بتسوق ----------
   مصدرين للركوب:
   ١) bots.js بيسيب b.veh على العربية (لو المهندس وصل vehApi) — بنتبنّاه.
   ٢) مفيش تبني: بنركّب بوتات لوحدنا (autoBots، الافتراضي ٢) ونحط b.veh عشان bots.js
      يعرف إنه راكب (وبيسيب العربية لو مات أو شاف عدو). */
function botWaypoint(v) {
  const LIM = 100;
  for (let i = 0; i < 20; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 12 + Math.random() * 70;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.abs(x) > LIM || Math.abs(z) > LIM) continue;
    if (Math.hypot(x - v.x, z - v.z) < 14) continue;
    let ok = true;
    for (const b of V.ctx.boxes) { if (b === v.box) continue; if (boxPad(b, x, z, 2.5)) { ok = false; break; } }
    if (ok) return { x, z };
  }
  return { x: 0, z: 0 };
}

function botStep(dt) {
  const ctx = V.ctx;
  const bots = (ctx && ctx.bots) || [];
  const now = performance.now();

  // ١) تنضيف اللي نزل أو مات
  for (const v of V.list) {
    if (v.driver === 'player') { if (v.bot) { v.bot = null; v.wp = null; } continue; }
    if (v.bot && (!v.bot.alive || v.bot.veh !== v)) { v.bot = null; v.driver = null; v.wp = null; }
    if (!v.bot && v.driver && v.driver !== 'player') v.driver = null;
    if (!v.bot) {
      const b = bots.find((o) => o && o.alive && o.m && o.m.visible && o.veh === v);
      if (b) { v.bot = b; v.driver = b; v.wp = null; v.rideT = now; }
    }
  }

  // ٢) توزيع تلقائي (محدود)
  let mounted = V.list.reduce((n, v) => n + (v.bot ? 1 : 0), 0);
  if (V.autoBots > 0) {
    for (const v of V.list) {
      if (mounted >= V.autoBots) break;
      if (v.bot || v.driver) continue;
      const b = bots.find((o) => o && o.alive && o.m && o.m.visible && !o.veh &&
        Math.hypot(o.m.position.x - v.x, o.m.position.z - v.z) < 45);
      if (!b) continue;
      v.bot = b; v.driver = b; b.veh = v; v.wp = null; v.rideT = now;
      mounted++;
    }
  }

  // ٣) سواقة + تثبيت البوت على الكرسي
  for (const v of V.list) {
    const b = v.bot;
    if (!b || v.driver !== b) continue;
    if (!v.wp || Math.hypot(v.wp.x - v.x, v.wp.z - v.z) < 6) v.wp = botWaypoint(v);
    const want = Math.atan2(-(v.wp.x - v.x), -(v.wp.z - v.z));
    let err = want - v.yaw;
    while (err > Math.PI) err -= Math.PI * 2;
    while (err < -Math.PI) err += Math.PI * 2;
    let steer = clamp(err * 1.4, -1, 1);
    let th = 1;
    if (now < (v.revUntil || 0)) { th = -1; steer = -steer; }
    else if (Math.abs(v.speed) < 0.5) {
      v.stuck = (v.stuck || 0) + dt;
      if (v.stuck > 1.1) { v.revUntil = now + 1100; v.stuck = 0; v.wp = null; }
    } else v.stuck = 0;
    if (Math.abs(err) > 1.1) th *= 0.4;
    driveVehicle(v, dt, th, steer);

    const seat = v.spec.seat || [0, 0.9, 0];
    const [sx, sz] = l2w(v.yaw, seat[0], seat[2]);
    if (b.m) {
      b.m.position.set(v.x + sx, (seat[1] || 0.9) - 0.35, v.z + sz);
      b.m.rotation.y = v.yaw + Math.PI;
    }
    b.x = v.x; b.z = v.z;
    if (now - (v.rideT || 0) > 14000) { b.veh = null; v.bot = null; v.driver = null; v.wp = null; }
  }
}

/* ---------- الكاميرا ---------- */
const _ray = new THREE.Raycaster();
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
function driveCam() {
  const v = V.driving, cam = V.ctx.camera;
  if (!v || !cam) return;
  const P = V.ctx.P;
  const yaw = v.yaw + V.look;
  if (VIEW() === 'fps') {
    const [ex, ez] = l2w(v.yaw, v.spec.eye[0], v.spec.eye[2]);
    cam.position.set(v.x + ex, v.spec.eye[1] - 0.05, v.z + ez);
    cam.rotation.set(clamp(P.pitch, -1.2, 1.2), yaw, 0, 'YXZ');
  } else {
    const dist = v.spec.camD;
    const cy0 = v.spec.camH + clamp(P.pitch, -1, 1) * 2.2;
    let cx = v.x + Math.sin(yaw) * dist;
    let cz = v.z + Math.cos(yaw) * dist;
    let cy = cy0;
    try {
      _ray.set(_a.set(v.x, 1.35, v.z), _b.set(cx - v.x, cy - 1.35, cz - v.z).normalize());
      const hit = _ray.intersectObjects(V.ctx.worldMeshes || [], false)[0];
      if (hit && hit.distance < dist + 0.5) {
        const k = Math.max(0.28, (hit.distance - 0.35) / (dist + 0.5));
        cx = v.x + (cx - v.x) * k; cy = 1.35 + (cy - 1.35) * k; cz = v.z + (cz - v.z) * k;
      }
    } catch (e) {}
    cam.position.set(cx, cy, cz);
    cam.lookAt(v.x, 1.25, v.z);
  }
}

/* ---------- إخفاء موديل اللاعب وإنت سايق ---------- */
function playerModel() {
  try { if (window.__PMV) return window.__PMV(); } catch (e) {}
  try {
    for (const o of V.ctx.scene.children) if (o.isGroup && o.userData && o.userData.rig) return o;
  } catch (e) {}
  return null;
}

/* ---------- الوحدة ---------- */
const MOD = {
  init(ctx) {
    V.ctx = ctx || {};
    buildUI();
    loadAll().catch((e) => { V.err = String((e && e.message) || e); });
    try {
      window.addEventListener('keydown', (e) => {
        if ((e.code === 'KeyF' || e.code === 'KeyE') && toggle()) e.preventDefault();
      });
    } catch (e) {}
    window.__VEH = {
      ready: () => V.ready,
      state: () => ({
        ready: V.ready, err: V.err, placed: V.placed, src: V.src,
        driving: V.driving ? V.driving.spec.ar : null,
        list: V.list.map((v) => ({
          ar: v.spec.ar, x: +v.x.toFixed(1), z: +v.z.toFixed(1), yaw: +v.yaw.toFixed(2),
          speed: +v.speed.toFixed(2), moved: v.moved,
          inBox: V.ctx.boxes.some((b) => b !== v.box && boxPad(b, v.x, v.z, 0.4)),
        })),
        P: { x: +V.ctx.P.x.toFixed(2), z: +V.ctx.P.z.toFixed(2), yaw: +V.ctx.P.yaw.toFixed(2) },
        btn: V.ui && V.ui.btn ? V.ui.btn.style.display + ':' + V.ui.btn.textContent : null,
        view: VIEW(),
        bots: V.list.filter((v) => v.bot).map((v) => ({ ar: v.spec.ar, bot: (v.bot && v.bot.name) || 'بوت' })),
        autoBots: V.autoBots,
      }),
      setAutoBots: (n) => { V.autoBots = n | 0; return V.autoBots; },
      crashHook: (fn) => { V.onCrash = fn || null; },
      enter: (i) => enter(V.list[i | 0]),
      exit: () => exitVehicle(),
      toggle: () => toggle(),
      near: () => { const n = nearest(); return n ? n.spec.ar : null; },
      teleport: (i, x, z, yaw) => {
        const v = V.list[i | 0]; if (!v) return false;
        v.x = x; v.z = z; if (yaw != null) v.yaw = yaw;
        v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.set(0, v.yaw, 0);
        v.box.x = v.x; v.box.z = v.z; v.box.r = v.yaw; return true;
      },
      place: () => placeAll(),
      visible: (b) => { V.enabled = !!b; for (const v of V.list) v.mesh.visible = !!b; },
      setView: (m) => { try { window.__VIEW && window.__VIEW.set(m); } catch (e) {} },
      tick: (n, dt) => {
        const t = window.__T;
        if (!t || !t.step) return false;
        for (let i = 0; i < (n | 0); i++) { t.step(dt || 0.016); MOD.update(dt || 0.016, performance.now()); }
        return true;
      },
      btnRect: () => { const r = V.ui.btn.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), w: Math.round(r.width), h: Math.round(r.height), shown: V.ui.btn.style.display }; },
    };
  },

  update(dt, now) {
    const ctx = V.ctx;
    if (!ctx || !ctx.scene) return;
    if (!V.ready) return;
    if (!V.placed) {
      if ((ctx.boxes && ctx.boxes.length) || now > 4000) placeAll(); else return;
    }
    if (V.list.length && ctx.boxes.indexOf(V.list[0].box) < 0) {
      if (V.driving) exitVehicle();
      placeAll();
    }
    if (!V.enabled) return;
    if (V.driving) drive(dt);
    botStep(dt);
    driveCam();
    if (V.driving) {
      const pm = playerModel();
      if (pm) pm.visible = false;
      try {
        const cam = ctx.camera;
        const gun = cam && cam.children.find((o) => o.isGroup);
        if (gun) gun.visible = VIEW() === 'fps';
      } catch (e) {}
      V.hid = true;
    } else if (V.hid) {
      // main.js بيرجّع visible بتاعه بنفسه كل فريم — مش محتاجين نعمل حاجة
      V.hid = false;
    }
    if (now > V.uiT) { V.uiT = now + 120; uiText(); }
  },
};
register('vehicles', MOD);

/* هوك اختبار (مش بيتنادى في اللعب): يخلي الفيزيكس والتصادم قابلين للاختبار من غير متصفح */
export const __test = { V, SPEC, addVehicle, buildModel, driveVehicle, collide, botStep, placeAll, applyManifest };

/* واجهة عربيات للوحدات التانية (bots.js بيدوّر على ctx.vehicles.nearest/exit) */
export const vehicleApi = {
  nearest(x, z, range) {
    let best = null, bd = (range || 30) * (range || 30);
    for (const v of V.list) {
      if (v.driver) continue;
      const d = (v.x - x) * (v.x - x) + (v.z - z) * (v.z - z);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  },
  exit(v) {
    if (!v) return false;
    v.driver = null; v.bot = null; v.wp = null; v.speed = 0;
    return true;
  },
  list: () => V.list,
  autoBots: (n) => { V.autoBots = n | 0; return V.autoBots; },
  crashHook: (fn) => { V.onCrash = fn || null; },
};
