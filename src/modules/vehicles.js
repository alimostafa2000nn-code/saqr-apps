// vehicles.js — عربيات حرب صقر: تحميل، توزيع على الخريطة، ركوب/نزول، سواقة أركيد، كاميرا.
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
import { register, clamp, AD, emit, on } from '../shared.js';
import { WEAPONS } from '../data.js';
import { t } from '../strings.js';
import { damage as hurtPlayer } from './player.js';
import VSTR from '../../www/assets/i18n/strings_vehicles.json' with { type: 'json' };

const ASSET = 'assets/veh/';
const RAD = Math.PI / 180;
/* نصوص الوحدة في ملفها (www/assets/i18n/strings_vehicles.json) — من غير ما نلمس strings_ar.json */
const tv = (k, d) => (VSTR && VSTR[k]) || (d || k);

/* ---------- مواصفات كل عربية (من manifests: العجلات، عين السواق، الصندوق) ---------- */
const SPEC = {
  pickup: {
    file: 'pickup.glb', ar: 'بيك أب', paint: 0x6d7a49,
    max: 16, acc: 9.0, brake: 18, turn: 1.55, r: 1.15,
    eye: [-0.38, 1.45, -0.16], camD: 7.0, camH: 2.9, box: [2.25, 5.35], h: 1.82, wr: 0.385,
    hp: 1820, cls: 'light', climb: 0.45, seats: 5,
  },
  buggy: {
    file: 'buggy.glb', ar: 'باجي', paint: 0xb4622a,
    max: 18, acc: 10.5, brake: 18, turn: 2.00, r: 1.00,
    eye: [-0.36, 1.10, -0.10], camD: 6.2, camH: 2.5, box: [1.98, 3.37], h: 1.45, wr: 0.42,
    hp: 1540, cls: 'light', climb: 0.55, seats: 2,
  },
  lighttruck: {
    file: 'lighttruck.glb', ar: 'نقل', paint: 0x9fa4a6,
    max: 12, acc: 6.5, brake: 15, turn: 1.35, r: 1.25,
    eye: [-0.40, 1.75, -1.95], camD: 7.6, camH: 3.2, box: [2.40, 5.73], h: 2.53, wr: 0.42,
    hp: 2200, cls: 'heavy', climb: 0.35, seats: 2,
  },
  armored: {
    file: 'armored.glb', ar: 'مصفحة', paint: 0x3f4a3a,
    max: 13, acc: 7.0, brake: 16, turn: 1.45, r: 1.20,
    eye: [-0.38, 1.55, -0.60], camD: 7.2, camH: 3.0, box: [2.29, 5.19], h: 2.06, wr: 0.40,
    hp: 2600, cls: 'armored', climb: 0.40, seats: 4, swim: true,
  },
  motorcycle: {
    file: 'motorcycle.glb', ar: 'موتوسيكل', paint: 0x2b2f33,
    max: 20, acc: 12.0, brake: 20, turn: 2.60, r: 0.62,
    eye: [0.0, 1.28, 0.05], camD: 5.4, camH: 2.3, box: [0.71, 2.35], h: 1.17, wr: 0.34,
    hp: 1025, cls: 'light', climb: 0.80, seats: 2, bike: true,
  },
  uaz_open: {
    proc: 'uaz_open', ar: 'يواز مفتوح', paint: 0x6b6f4a,
    max: 15, acc: 8.5, brake: 17, turn: 1.60, r: 1.10,
    eye: [-0.38, 1.45, -0.40], camD: 7.0, camH: 2.9, box: [2.0, 4.1], h: 1.90, wr: 0.42,
    hp: 1600, cls: 'light', climb: 0.50, seats: 6,
  },
  uaz_closed: {
    proc: 'uaz_closed', ar: 'يواز مقفول', paint: 0x707a55,
    max: 14, acc: 8.0, brake: 17, turn: 1.55, r: 1.12,
    eye: [-0.38, 1.55, -0.40], camD: 7.1, camH: 3.0, box: [2.0, 4.1], h: 2.20, wr: 0.42,
    hp: 1750, cls: 'light', climb: 0.48, seats: 6,
  },
  sidecar: {
    proc: 'sidecar', ar: 'موتوسيكل بالسايدكار', paint: 0x4a5a3a,
    max: 17, acc: 10.0, brake: 18, turn: 2.20, r: 0.80,
    eye: [0.0, 1.30, 0.05], camD: 5.8, camH: 2.4, box: [1.9, 2.4], h: 1.45, wr: 0.34,
    hp: 1150, cls: 'light', climb: 0.75, seats: 3, bike: true,
  },
  dacia: {
    proc: 'dacia', ar: 'داتشيا', paint: 0xb9b2a4,
    max: 19, acc: 10.5, brake: 19, turn: 1.85, r: 1.05,
    eye: [-0.36, 1.20, -0.20], camD: 6.4, camH: 2.6, box: [1.75, 4.20], h: 1.50, wr: 0.31,
    hp: 1250, cls: 'light', climb: 0.55, seats: 4,
  },
  mirado: {
    proc: 'mirado', ar: 'ميرادو', paint: 0x8e2f2a,
    max: 19, acc: 12.5, brake: 20, turn: 2.00, r: 1.10,
    eye: [-0.36, 1.05, -0.25], camD: 6.6, camH: 2.5, box: [1.90, 4.65], h: 1.25, wr: 0.33,
    hp: 1350, cls: 'light', climb: 0.50, seats: 4,
  },
  motorbike: {
    proc: 'motorbike', ar: 'موتوسيكل', paint: 0x2f3338,
    max: 20, acc: 12.0, brake: 20, turn: 2.60, r: 0.62,
    eye: [0.0, 1.28, 0.05], camD: 5.4, camH: 2.3, box: [0.75, 2.30], h: 1.22, wr: 0.34,
    hp: 1025, cls: 'light', climb: 0.80, seats: 2, bike: true,
  },
  van: {
    proc: 'van', ar: 'ڤان', paint: 0xa8a9a2,
    max: 13, acc: 7.0, brake: 16, turn: 1.40, r: 1.25,
    eye: [-0.40, 1.80, -1.60], camD: 7.4, camH: 3.1, box: [2.10, 5.20], h: 2.55, wr: 0.36,
    hp: 2000, cls: 'heavy', climb: 0.38, seats: 6,
  },
  tank: {
    proc: 'tank', ar: 'دبابة', paint: 0x5d6350,
    max: 8, acc: 3.4, brake: 10, turn: 1.05, r: 1.55,
    eye: [-0.30, 2.05, 0.30], camD: 9.2, camH: 4.0, box: [3.05, 6.40], h: 2.60, wr: 0.52,
    hp: 4200, cls: 'armored', climb: 0.55, seats: 3, swim: false,
  },
  apc: {
    proc: 'apc', ar: 'مدرعة', paint: 0x4f5a45,
    max: 14, acc: 6.2, brake: 15, turn: 1.40, r: 1.30,
    eye: [-0.36, 1.85, 0.10], camD: 8.2, camH: 3.4, box: [2.55, 5.60], h: 2.30, wr: 0.46,
    hp: 3200, cls: 'armored', climb: 0.45, seats: 6, swim: true,
  },
  cannon: {
    proc: 'cannon', ar: 'مدفع', paint: 0x5a5f4a,
    max: 5, acc: 2.0, brake: 8, turn: 0.9, r: 0.95,
    eye: [-0.30, 1.35, 0.60], camD: 6.8, camH: 2.8, box: [1.60, 3.20], h: 1.70, wr: 0.40,
    hp: 900, cls: 'heavy', climb: 0.35, seats: 2, swim: false,
  },
  scooter: {
    proc: 'scooter', ar: 'سكوتر', paint: 0xa8b0b8,
    max: 16, acc: 10.0, brake: 18, turn: 2.60, r: 0.62,
    eye: [0.0, 1.24, 0.02], camD: 5.0, camH: 2.2, box: [0.70, 1.85], h: 1.20, wr: 0.22,
    hp: 700, cls: 'light', climb: 0.80, seats: 2, bike: true,
  },
  rony: {
    proc: 'rony', ar: 'روني', paint: 0xc9a227,
    max: 12, acc: 6.5, brake: 15, turn: 1.60, r: 1.00,
    eye: [0.0, 1.55, -0.35], camD: 6.2, camH: 2.7, box: [1.35, 2.70], h: 2.00, wr: 0.28,
    hp: 900, cls: 'light', climb: 0.45, seats: 4,
  },
  tukshai: {
    proc: 'tukshai', ar: 'توكساي', paint: 0x3f7a4a,
    max: 12, acc: 6.8, brake: 15, turn: 1.65, r: 1.05,
    eye: [0.0, 1.50, -0.35], camD: 6.3, camH: 2.7, box: [1.40, 2.60], h: 1.80, wr: 0.30,
    hp: 950, cls: 'light', climb: 0.45, seats: 3,
  },
  snowmobile: {
    proc: 'snowmobile', ar: 'عربة تلج', paint: 0xb03a2e,
    max: 17, acc: 11.0, brake: 18, turn: 2.30, r: 0.90,
    eye: [0.0, 1.15, -0.35], camD: 5.6, camH: 2.4, box: [1.10, 3.00], h: 1.20, wr: 0.20,
    hp: 900, cls: 'light', climb: 0.70, seats: 2,
  },
  aquarail: {
    proc: 'aquarail', ar: 'أكواريل', paint: 0x2f6f9a,
    max: 19, acc: 11.0, brake: 16, turn: 2.20, r: 0.95,
    eye: [0.0, 1.15, 0.05], camD: 5.8, camH: 2.4, box: [1.15, 2.90], h: 1.00, wr: 0.12,
    hp: 800, cls: 'light', climb: 0.30, seats: 2, swim: true,
  },
  boat: {
    proc: 'boat', ar: 'قارب PG-117', paint: 0x6d7a49,
    max: 18, acc: 9.0, brake: 12, turn: 1.30, r: 1.40,
    eye: [0.0, 1.45, -0.60], camD: 7.4, camH: 3.0, box: [2.00, 6.00], h: 1.10, wr: 0.14,
    hp: 1400, cls: 'light', climb: 0.25, seats: 5, swim: true,
  },
  motorglider: {
    proc: 'motorglider', ar: 'طيارة شراعية', paint: 0xd8d4c8,
    max: 26, acc: 9.0, brake: 12, turn: 1.10, r: 1.60,
    eye: [0.0, 1.55, -2.60], camD: 8.5, camH: 3.4, box: [11.2, 6.20], h: 2.10, wr: 0.18,
    hp: 600, cls: 'light', climb: 0.95, seats: 2,
  },
  glider: {
    proc: 'glider', ar: 'طائرة شراعية', paint: 0xc8c4b8,
    max: 22, acc: 7.0, brake: 10, turn: 1.00, r: 1.50,
    eye: [0.0, 1.45, -2.20], camD: 8.0, camH: 3.2, box: [9.8, 5.40], h: 2.00, wr: 0.16,
    hp: 500, cls: 'light', climb: 0.95, seats: 1,
  },
  amphibious: {
    proc: 'amphibious', ar: 'برمائية', paint: 0x3f4a3a,
    max: 13, acc: 7.0, brake: 16, turn: 1.45, r: 1.20,
    eye: [-0.38, 1.70, -0.60], camD: 7.4, camH: 3.1, box: [2.40, 5.60], h: 2.30, wr: 0.40,
    hp: 2600, cls: 'armored', climb: 0.40, seats: 4, swim: true,
  },
};

/* ---------- أماكن مقترحة ----------
   yaw: 0 = واقفة على -Z. الكود بيتحقق من كل مكان ضد ctx.boxes، ولو مش فاضي
   بيدوّر على أقرب مكان فاضي حواليه — مش بيحط عربية جوّه مبنى ولا في نص طريق. */
/* القارب (675) والأكواريل (674) والطيارة الشراعية (676) والطائرة الشراعية (447)
   مش محطوطين في العالم: الخريطة صحراء ومفيش ميّة ولا فيزيك طيران. الموديلات
   موجودة في PROC وجاهزة — سطر واحد يرجعهم لما يبقى فيه ميّة/طيران. */
const SPOTS = [
  { type: 'pickup', x: -94, z: -6, yaw: -90 * RAD },
  { type: 'buggy', x: -4, z: -6, yaw: 90 * RAD },
  { type: 'lighttruck', x: 56, z: 8, yaw: -90 * RAD },
  { type: 'armored', x: -58, z: -6, yaw: 90 * RAD },
  { type: 'motorcycle', x: -99, z: 8, yaw: -90 * RAD },
  { type: 'uaz_open', x: -120, z: 22, yaw: 0 },
  { type: 'uaz_closed', x: -112, z: 30, yaw: 90 * RAD },
  { type: 'sidecar', x: -104, z: 40, yaw: 0 },
  { type: 'dacia', x: -96, z: 30, yaw: 90 * RAD },
  { type: 'mirado', x: -88, z: 22, yaw: 0 },
  { type: 'van', x: -80, z: 34, yaw: 90 * RAD },
  { type: 'motorbike', x: -72, z: 26, yaw: 0 },
  { type: 'scooter', x: -64, z: 20, yaw: 0 },
  { type: 'rony', x: -56, z: 28, yaw: 90 * RAD },
  { type: 'tukshai', x: -48, z: 20, yaw: 0 },
  { type: 'snowmobile', x: -40, z: 28, yaw: 90 * RAD },
  { type: 'amphibious', x: 40, z: 34, yaw: 90 * RAD },
];

const V = {
  ctx: null, ready: false, loading: null, list: [], driving: null,
  ui: null, look: 0, placed: false, enabled: true, err: null, src: '', uiT: 0, hid: false,
  autoBots: 2,        // عدد العربيات اللي البوتات بتسوقها لوحدها (0 = مفيش)
  onCrash: null,      // fn(vehicle, speed, damage) — لو عايز ضرر على اللاعب
  off: false,         // 538: الماتش مقفول فيه العربيات
  in: {},             // 96: أزرار السواقة اللي على الشاشة {gas,brake,left,right}
  cam: { x: 0, y: 0, z: 0, ok: false },   // 97: كاميرا بتلحق العربية بتأخير
  seat: 0,            // 449: كرسي اللاعب جوّه العربية
  smoke: null,        // بخار/دخان العربية
  track: null,        // 104: آثار الكفرات
  cans: [],           // 102: جرادل بنزين
  gkind: '',          // نوع الأرض (رمل/أسفلت) من ميش الأرض
  boomT: 0,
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
/* موديلات إجرائية عربية طريق: بتاخد كيت الوش الأمامي/الخلفي البارز.
   (البيك اب/النقل GLB وبياخدوا الكيت العام.) */
const CAR_PROC = { dacia: 1, mirado: 1, van: 1, uaz_open: 1, uaz_closed: 1, rony: 1, tukshai: 1, snowmobile: 1, amphibious: 1 };

/* ---------- تفاصيل الشكل (١١٣١) ----------
   الشكوى: العربية شكلها صندوق فلات بلون واحد. الكلام ده كان صح: البودي بيتعمل من مقطع
   واحد بلون الدهان، فمفيش أبواب ولا شبابيك ولا صندم ولا مصابيح على الموديلات الإجرائية.
   الكيت ده بيضيفهم لكل عربية قبل الدمج، فبيتشربوا في `veh_body`/`veh_glass` — يعني
   تفاصيل أكتر بـصفر draw calls زيادة.
   المكان مش تخمين: كرسي السواق (`spec.eye`) هو مرساة الكاب، وbbox الموديل هو الحدود. */
const DET = {
  trim: 0x1a1c1f, trim2: 0x3a3d42, head: 0xfff4cf, tail: 0xc0392b,
  glass: 0x141a22, chrome: 0x9aa0a6,
};
function addDetailKit(src, spec) {
  try {
    if (!spec || spec.noDetail) return 0;
    /* البرمائية كلاسها armored بس شكلها عربية طريق — بتاخد الكيت زي الباقي. */
    if (spec.bike || spec.cls === 'bike' || (spec.cls === 'armored' && spec.proc !== 'amphibious')) return 0;
    const bb = new THREE.Box3().setFromObject(src);
    if (!isFinite(bb.min.x) || !isFinite(bb.max.z)) return 0;
    const W = bb.max.x - bb.min.x, L = bb.max.z - bb.min.z;
    const y0 = bb.min.y, y1 = bb.max.y, H = Math.max(0.5, y1 - y0);
    if (W < 1.0 || L < 2.0) return 0;
    const cx = (bb.max.x + bb.min.x) / 2, cz = (bb.max.z + bb.min.z) / 2;
    const bw = W / 2 * 0.86;
    const paint = new THREE.Color(spec.paint == null ? 0x6d7a49 : spec.paint);
    const seam = paint.clone().multiplyScalar(0.45);
    const zf = bb.min.z, zr = bb.max.z;
    let gb = null;
    try {
      const gs = [];
      src.traverse((o) => { if (o.isMesh && o.material && o.material.transparent) gs.push(o); });
      if (gs.length) {
        gb = new THREE.Box3();
        for (const m of gs) gb.union(new THREE.Box3().setFromObject(m));
        if (!isFinite(gb.min.x)) gb = null;
      }
    } catch (e) { gb = null; }
    const hasGlass = !!gb;
    const eye = spec.eye || [0, y0 + H * 0.7, cz];
    const cabZ = gb ? (gb.min.z + gb.max.z) / 2
                    : Math.min(Math.max(eye[2], zf + L * 0.22), zr - L * 0.30);
    const cabBot = gb ? gb.min.y : y0 + H * 0.55;
    const box = (w, h, d, x, y, z, c, glass) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
        glass ? new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: 0.55 })
              : new THREE.MeshLambertMaterial({ color: c }));
      m.position.set(x, y, z);
      m.castShadow = false; m.receiveShadow = false;
      src.add(m);
      return m;
    };
    let n = 0;
    /* زجاج مدفون جوّه البودي (عربيات صغيرة): البودي بيبان من ورا الزجاج الشفاف
       فيقرا الزجاج أبيض. بنحط صندوق داخلي غامق جوّاه فيقرا زجاج حقيقي. */
    if (gb && (gb.max.x - gb.min.x) < W * 0.9) {
      const gw = (gb.max.x - gb.min.x) * 0.94, gh = (gb.max.y - gb.min.y) * 0.94, gd = (gb.max.z - gb.min.z) * 0.94;
      box(gw, gh, gd, (gb.max.x + gb.min.x) / 2, (gb.max.y + gb.min.y) / 2, (gb.max.z + gb.min.z) / 2, DET.trim);
      n++;
    }
    const bumpW = Math.min(W * 0.78, bw * 2 + 0.06);
    box(bumpW, 0.10, 0.085, cx, y0 + 0.36, zf + 0.11, DET.trim); n++;
    box(bumpW, 0.10, 0.085, cx, y0 + 0.36, zr - 0.11, DET.trim); n++;
    box(W * 0.40, 0.15, 0.045, cx, y0 + 0.60, zf + 0.02, DET.trim); n++;
    for (let i = 0; i < 3; i++) { box(W * 0.36, 0.016, 0.035, cx, y0 + 0.535 + i * 0.048, zf + 0.015, DET.trim2); n++; }
    const light = (w, h, d, x, y, z, c) => { const m = box(w, h, d, x, y, z, c); m.userData.light = 1; return m; };
    light(0.22, 0.10, 0.05, cx - W * 0.29, y0 + 0.60, zf + 0.03, DET.head); n++;
    light(0.22, 0.10, 0.05, cx + W * 0.29, y0 + 0.60, zf + 0.03, DET.head); n++;
    light(0.16, 0.09, 0.04, cx - W * 0.33, y0 + 0.62, zr - 0.03, DET.tail); n++;
    light(0.16, 0.09, 0.04, cx + W * 0.33, y0 + 0.62, zr - 0.03, DET.tail); n++;
    /* شريط أحمر عريض ورا (زي ببجي) */
    light(Math.min(W * 0.62, bw * 1.7), 0.075, 0.035, cx, y0 + 0.74, zr - 0.025, DET.tail); n++;
    /* ٧) أقواس عجل مستديرة (نص طارة) فوق فتحة العجل المربعة — بلون البودي وبسمك أكبر */
    const archCol = paint.clone().multiplyScalar(0.82).getHex();
    for (const wn of WHEEL_NAMES) {
      const w = src.getObjectByName(wn);
      if (!w) continue;
      const wr = Math.max(0.34, Math.min(0.68, (w.position.y || 0.42) * 1.30));
      for (const sgn of [-1, 1]) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(wr, 0.10, 8, 26, Math.PI),
          new THREE.MeshLambertMaterial({ color: archCol }));
        ring.position.set(cx + sgn * (bw + 0.012), y0 + (w.position.y || 0.42), cz + w.position.z);
        ring.rotation.y = Math.PI / 2;
        ring.castShadow = false; ring.receiveShadow = false;
        src.add(ring); n++;
      }
    }
    /* تفاصيل بودي للعربيات الصغيرة (روني/توكساي): حواف رفارف، فتحات هواء، خط كبوت، خط حزام.
       الأماكن كلها من bbox الموديل وbbox الزجاج — مفيش تقديرات طايرة في الهوا. */
    /* عربيات الطريق الإجرائية بس (مش قوارب/طيارات/مدفع) — دول ليهم شكلهم. */
    if (CAR_PROC[spec.proc]) {
      const flareCol = paint.clone().multiplyScalar(0.70).getHex();
      for (const wn of WHEEL_NAMES) {
        const w = src.getObjectByName(wn);
        if (!w) continue;
        const wr = Math.max(0.34, Math.min(0.68, (w.position.y || 0.42) * 1.30));
        for (const sgn of [-1, 1]) {
          const fl = new THREE.Mesh(
            new THREE.TorusGeometry(wr * 1.14, 0.055, 8, 26, Math.PI),
            new THREE.MeshLambertMaterial({ color: flareCol }));
          fl.position.set(cx + sgn * (bw + 0.022), y0 + (w.position.y || 0.42), cz + w.position.z);
          fl.rotation.y = Math.PI / 2;
          fl.castShadow = false; fl.receiveShadow = false;
          src.add(fl); n++;
        }
      }
      /* فتحات هواء على الرفارف الأمامية (٣ شقوق كل ناحية) */
      for (const sgn of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          box(0.020, 0.024, 0.11, cx + sgn * bw * 0.99, y0 + H * 0.50 + i * 0.055, zf + L * 0.15, DET.trim); n++;
        }
      }
      /* خط كبوت أفقي */
      box(W * 0.60, 0.014, 0.018, cx, y0 + H * 0.55, zf + L * 0.21, DET.trim2); n++;
      /* ===== الوش الأمامي ===== */
      /* ملاحظة: كيت الأساس بيحط الصندم/الشبكة على zf+0.11 — جوّه الهيكل المقفول،
         فمش بيبانوا على الموديلات الصغيرة. هنا بنحطهم بارزين برّه وش المقدمة. */
      const fz = zf - 0.012;
      const lightCol = 0xfff4cf, lensCol = 0x2a2f36;
      for (const sgn of [-1, 1]) {
        const hl = box(0.21, 0.13, 0.04, cx + sgn * W * 0.30, y0 + H * 0.52, fz, lightCol);
        hl.userData.light = 1; n++;
        box(0.11, 0.07, 0.02, cx + sgn * W * 0.30, y0 + H * 0.52, fz - 0.025, lensCol); n++;
      }
      /* شبكة في النص بين الفوانيس + ٣ شرايح */
      box(W * 0.34, 0.17, 0.035, cx, y0 + H * 0.48, fz, DET.trim); n++;
      for (let i = 0; i < 3; i++) box(W * 0.30, 0.018, 0.045, cx, y0 + H * 0.44 + i * 0.045, fz - 0.004, DET.trim2), n++;
      /* صدام أفتح من البودي وبارز */
      const bumpCol = paint.clone().lerp(new THREE.Color(0xffffff), 0.35).getHex();
      box(W * 0.88, 0.12, 0.07, cx, y0 + 0.30, fz - 0.02, bumpCol); n++;
      /* خطين كبوت طوليين من الزجاج للشبكة */
      const hoodZ0 = gb ? gb.min.z - 0.02 : cz - L * 0.10, hoodZ1 = zf + 0.10;
      const hoodL = Math.max(0.18, hoodZ0 - hoodZ1);
      for (const sgn of [-1, 1]) {
        box(0.020, 0.014, hoodL, cx + sgn * W * 0.17, y0 + H * 0.56, (hoodZ0 + hoodZ1) / 2, DET.trim2); n++;
      }
      /* لوحة أمامية صغيرة تحت الصدام */
      box(0.26, 0.09, 0.02, cx, y0 + 0.19, fz - 0.03, 0xd9d9cf); n++;
      /* ===== الوش الخلفي (اللاعب بيشوفه أكتر حاجة) ===== */
      const rz = zr - 0.005;
      /* ١) فوانيس خلفية مربعة بارزة */
      for (const sgn of [-1, 1]) {
        const tl = box(0.17, 0.13, 0.035, cx + sgn * W * 0.30, y0 + H * 0.60, rz, 0xd23b2f);
        tl.userData.light = 1; n++;
      }
      /* ٢) لوحة أرقام فاتحة في النص تحت */
      box(0.32, 0.11, 0.02, cx, y0 + H * 0.40, rz, 0xd9d9cf); n++;
      /* ٣) خط الشنطة */
      box(W * 0.72, 0.015, 0.016, cx, y0 + H * 0.50, rz, DET.trim2); n++;
      /* ٤) شبكة تهوية صغيرة تحت الزجاج الخلفي */
      for (let i = 0; i < 3; i++) {
        box(W * 0.34, 0.018, 0.02, cx, y0 + H * 0.68 + i * 0.035, rz, DET.trim); n++;
      }
      /* ٥) إطار الزجاج الخلفي: ٤ شرايح حوالين وش الزجاج */
      if (gb) {
        const gz = gb.max.z + 0.012, gcx = (gb.max.x + gb.min.x) / 2, gcy = (gb.max.y + gb.min.y) / 2;
        const gw2 = gb.max.x - gb.min.x, gh2 = gb.max.y - gb.min.y;
        box(gw2 * 1.04, 0.022, 0.02, gcx, gb.min.y, gz, DET.trim); n++;
        box(gw2 * 1.04, 0.022, 0.02, gcx, gb.max.y, gz, DET.trim); n++;
        for (const sgn of [-1, 1]) box(0.022, gh2, 0.02, gcx + sgn * gw2 / 2, gcy, gz, DET.trim), n++;
      }
      /* خط حزام تحت الزجاج على الجناب */
      if (gb) {
        const bl = Math.max(0.5, (gb.max.z - gb.min.z)) * 1.08;
        for (const sgn of [-1, 1]) {
          box(0.018, 0.022, bl, cx + sgn * bw * 0.99, gb.min.y - 0.025, (gb.min.z + gb.max.z) / 2, DET.trim2); n++;
        }
      }
    }
    const seamH = Math.max(0.16, (cabBot - y0) * 0.72);
    const seamY = cabBot - seamH * 0.5;
    const cabL = gb ? Math.max(0.6, gb.max.z - gb.min.z) : L * 0.30;
    for (const sgn of [-1, 1]) {
      for (const dz of [-cabL * 0.32, cabL * 0.18]) {
        box(0.02, seamH, 0.022, cx + sgn * bw, seamY, cabZ + dz, seam.getHex()); n++;
      }
      box(0.028, 0.032, 0.11, cx + sgn * (bw + 0.006), seamY + seamH * 0.30, cabZ + cabL * 0.02, DET.chrome); n++;
    }
    /* شبابيك جانبية: بتتضاف دايمًا — زجاج الموديل الجانبي بيطلع غامق جدًا،
       واللوح الفاتح ده فوقه بيخلي الجنب زي القدام بالظبط. */
    if (gb) {
      const gh = Math.max(0.22, (gb.max.y - gb.min.y) * 0.82);
      const gz = Math.max(0.30, (gb.max.z - gb.min.z) * 0.80);
      const gx = Math.max(Math.abs(gb.max.x), Math.abs(gb.min.x)) + 0.012;
      for (const sgn of [-1, 1]) {
        box(0.016, gh, gz, sgn * gx, (gb.min.y + gb.max.y) / 2, (gb.min.z + gb.max.z) / 2, DET.glass, true); n++;
      }
    } else {
      for (const sgn of [-1, 1]) {
        box(0.02, H * 0.16, L * 0.14, cx + sgn * (bw + 0.004), y0 + H * 0.72, cabZ - L * 0.04, DET.glass, true); n++;
      }
      box(W * 0.56, H * 0.18, 0.03, cx, y0 + H * 0.72, cabZ - L * 0.19, DET.glass, true); n++;
    }
    if (cabBot - y0 > 0.35) {
      for (const sgn of [-1, 1]) {
        box(0.016, 0.022, cabL * 0.92, cx + sgn * (bw + 0.004), cabBot - 0.03, cabZ, DET.chrome); n++;
      }
    }
    return n;
  } catch (e) { return 0; }
}

function buildModel(src, spec) {
  src.updateMatrixWorld(true);
  addDetailKit(src, spec);            /* ١١٣١: أبواب/شبابيك/مصابيح/صندم قبل الدمج */
  src.updateMatrixWorld(true);
  const wheels = [];
  for (const n of WHEEL_NAMES) { const w = src.getObjectByName(n); if (w) wheels.push(w); }
  const wheelMeshes = new Set();
  for (const w of wheels) w.traverse((o) => { if (o.isMesh) wheelMeshes.add(o); });
  const bodyMeshes = [], glassMeshes = [], lightMeshes = [];
  src.traverse((o) => {
    if (!o.isMesh || wheelMeshes.has(o)) return;
    if (o.userData && o.userData.light) lightMeshes.push(o);
    else if (o.material && o.material.transparent) glassMeshes.push(o); else bodyMeshes.push(o);
  });
  const gBody = bakeList(src, bodyMeshes);
  const gGlass = bakeList(src, glassMeshes);
  const gLights = bakeList(src, lightMeshes);
  const kill = bodyMeshes.concat(glassMeshes).concat(lightMeshes);
  for (const m of kill) { if (m.parent) m.parent.remove(m); try { m.geometry.dispose(); } catch (e) {} }
  if (gBody) {
    // ٨٦٢: نورمالز الجسم بعد الدمج مكسورة — قياس على المشهد: median 0° بس p90 ١٠٩°
    // و٦٪ من المثلثات فوق ٧٥° (زي مشكلة الشخصيات بالظبط). بنعيد حسابها من الهندسة.
    try { gBody.computeVertexNormals(); } catch (e) {}
    const m = new THREE.Mesh(gBody, new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.castShadow = true; m.receiveShadow = true; m.name = 'veh_body';
    src.add(m);
  }
  if (gGlass) {
    /* تلوين الزجاج: لون المادة الأصلي غامق جدًا (0.09) فبيبان شبكة سودا مهما كانت الشفافية.
       بنرفعه لرمادي مزرق فاتح — الشفافية واللمعة بعد كده بيبانوا. */
    try {
      const ca = gGlass.attributes.color;
      if (ca) { for (let i = 0; i < ca.count; i++) ca.setXYZ(i, 0.62, 0.71, 0.80); ca.needsUpdate = true; }
    } catch (e) { }
    /* ١١٣٢: الزجاج كان لمبرت معتم (opacity 0.5) فكان بيبان شبكة. بقى فونج شفاف
       بلمعة — بيدّي انعكاس، ومقدمة الزجاج ليه إطار غامق مكرر بحجم أكبر شوية. */
    const gm = new THREE.MeshPhongMaterial({
      vertexColors: true, transparent: true, opacity: 0.28,
      shininess: 110, specular: 0xbfd0e0, depthWrite: false, side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(gGlass, gm);
    m.renderOrder = 2; m.name = 'veh_glass'; m.castShadow = false;
    src.add(m);
    try {
      const fr = new THREE.Mesh(gGlass, new THREE.MeshLambertMaterial({ color: 0x0a0c10, side: THREE.BackSide, depthWrite: false }));
      fr.scale.set(1.03, 1.03, 1.02);
      fr.renderOrder = 1; fr.name = 'veh_glass_frame'; fr.castShadow = false; fr.receiveShadow = false;
      src.add(fr);
    } catch (e) { }
  }
  if (gLights) {
    /* مصابيح: مادة بلا إضاءة (basic) = دايمًا منوّرة، ميش واحد لكل عربية */
    const m = new THREE.Mesh(gLights, new THREE.MeshBasicMaterial({ vertexColors: true }));
    m.name = 'veh_lights'; m.castShadow = false; m.receiveShadow = false;
    src.add(m);
  }
  // العجلات: ميش واحد لكل عجلة (كاوتش + جنط)
  for (const w of wheels) {
    const kids = [];
    w.traverse((o) => { if (o !== w && o.isMesh) kids.push(o); });
    /* ١١٣٣: جنط فاتح معدني + ٥ أذرع جوّه الكاوتش. بيتضافوا جوّه مجموعة العجلة
       فبيتدمجوا في ميش العجلة نفسه — الشكل بيبان والـdraw calls زي ما هي. */
    try {
      const wb = new THREE.Box3().setFromObject(w);
      const wr = Math.max(0.18, Math.min(0.62, Math.max(wb.max.y - wb.min.y, wb.max.z - wb.min.z) / 2));
      const rimMat = new THREE.MeshLambertMaterial({ color: 0xc2c8cf });
      const spokeMat = new THREE.MeshLambertMaterial({ color: 0x9aa1a8 });
      const hubMat = new THREE.MeshLambertMaterial({ color: 0x6d747b });
      const hw = Math.max(0.06, (wb.max.x - wb.min.x) / 2);   /* نص عرض الكاوتش */
      for (const sgn of [-1, 1]) {
        const xo = sgn * (hw * 0.62);                          /* الجنط على وش الكاوتش */
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(wr * 0.60, wr * 0.60, 0.07, 14), rimMat);
        disc.rotation.z = Math.PI / 2; disc.position.x = xo;
        w.add(disc); kids.push(disc);
        for (let i = 0; i < 5; i++) {
          const sp = new THREE.Mesh(new THREE.BoxGeometry(0.045, wr * 1.04, 0.05), spokeMat);
          sp.rotation.x = i * (Math.PI * 2 / 5); sp.position.x = xo + sgn * 0.02;
          w.add(sp); kids.push(sp);
        }
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(wr * 0.16, wr * 0.16, 0.09, 10), hubMat);
        hub.rotation.z = Math.PI / 2; hub.position.x = xo + sgn * 0.03;
        w.add(hub); kids.push(hub);
      }
      w.updateMatrixWorld(true);
    } catch (e) { }
    const g = bakeList(w, kids);
    for (const k of kids) { if (k.parent) k.parent.remove(k); try { k.geometry.dispose(); } catch (e) {} }
    if (g) {
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
      m.castShadow = false; m.receiveShadow = false;
      m.name = 'wheel_' + w.name;          /* 677: عشان نعرف الكاوتش اللي اتضرب */
      w.add(m);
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

/* ---------- عربية واقفة للديكور (فريق الخرايط) ----------
   ميش واحد بفيرتكس كولور، ٤.٢ × ١.٦ × ١.٧ م، من غير فيزيكس ولا محرك.
   لما نجييب موديل CC0 حقيقي، نفس الدالة بترجّع الموديل الحقيقي بدل الإجرائي. */
/* جيومتري العربية المركونة مرة واحدة، بودي أبيض عشان لون كل عربية ييجي من instanceColor */
let PARKED_GEO = null;
/* ألوان دهانات واقعية بدل الأصفر الواحد (كان setHSL(0.03..0.13) = أصفر/برتقالي بس). */
const CAR_PAINT = [0xe6e7e9, 0x1b1d21, 0xa9aeb4, 0x23324a, 0x8e2b26, 0xb99a63, 0x2f4a38, 0x6d7278];
function carPaintIdx(rnd) { return Math.floor((rnd ? rnd(1) : Math.random()) * CAR_PAINT.length) % CAR_PAINT.length; }
function carPaint(rnd) { return new THREE.Color(CAR_PAINT[carPaintIdx(rnd)]); }
/* مادة واحدة لكل لون (٨ بالكتير) — مفيش مادة جديدة لكل عربية، فالباتشينج فاضل شغال. */
const PARKED_MATS = [];
function parkedMat(idx) {
  let m = PARKED_MATS[idx];
  if (!m) { m = new THREE.MeshLambertMaterial({ vertexColors: true, color: new THREE.Color(CAR_PAINT[idx]) }); PARKED_MATS[idx] = m; }
  return m;
}

/* هندسة العربية المركونة: بودي بمقاطع مستديرة (كبوت/قايمة/سقف/شنطة) + عجل حقيقي + دشم،
   مدمجة في ميش واحد بفيرتكس كولور. البودي أبيض عشان لون النسخة (instance color) يضرب فيه. */
function parkedGeo() {
  if (PARKED_GEO) return PARKED_GEO;
  const g = new THREE.Group();
  const M = (c) => new THREE.MeshLambertMaterial({ color: c });
  const glassM = M(0x1e242c), tyreM = M(0x181a1c), rimM = M(0x9aa0a6), trimM = M(0x2a2d31);
  const add = (m) => { g.add(m); return m; };
  const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return add(b); };

  /* البودي */
  add(hullBody([
    { z: -2.08, hw: 0.70, y0: 0.44, y1: 0.74, r: 0.06 },
    { z: -1.86, hw: 0.84, y0: 0.38, y1: 0.86, r: 0.08 },
    { z: -1.16, hw: 0.90, y0: 0.34, y1: 0.95, r: 0.10 },
    { z: -0.52, hw: 0.91, y0: 0.32, y1: 1.00, r: 0.10 },
    { z: 0.42, hw: 0.91, y0: 0.32, y1: 1.02, r: 0.10 },
    { z: 1.34, hw: 0.88, y0: 0.34, y1: 0.99, r: 0.10 },
    { z: 1.94, hw: 0.80, y0: 0.38, y1: 0.88, r: 0.08 },
    { z: 2.08, hw: 0.69, y0: 0.44, y1: 0.76, r: 0.06 },
  ], 0xffffff));
  /* الكابينة (زجاج غامق) + سقف بلون البودي فوقها */
  add(hullBody([
    { z: -0.50, hw: 0.79, y0: 0.96, y1: 1.12, r: 0.04 },
    { z: -0.12, hw: 0.82, y0: 0.98, y1: 1.48, r: 0.10 },
    { z: 0.76, hw: 0.82, y0: 0.98, y1: 1.50, r: 0.10 },
    { z: 1.26, hw: 0.77, y0: 0.98, y1: 1.26, r: 0.06 },
  ], 0x1e242c));
  add(hullBody([
    { z: -0.14, hw: 0.79, y0: 1.46, y1: 1.56, r: 0.05 },
    { z: 0.78, hw: 0.79, y0: 1.46, y1: 1.58, r: 0.05 },
  ], 0xffffff));
  /* دشم وأبواب: خطوط رفيعة غامقة على الجناب */
  for (const sx of [-1, 1]) {
    box(0.03, 0.62, 1.02, sx * 0.905, 0.66, 0.02, trimM);   // خط الباب
    box(0.10, 0.07, 0.34, sx * 0.93, 1.02, -0.42, trimM);   // مرايا
    box(0.06, 0.05, 1.10, sx * 0.90, 0.40, 0.00, trimM);    // عتبة
  }
  /* شبكة ودفايزر */
  box(1.10, 0.20, 0.06, 0, 0.66, -2.10, trimM);
  box(1.56, 0.16, 0.14, 0, 0.44, -2.06, trimM);
  box(1.56, 0.16, 0.14, 0, 0.46, 2.06, trimM);
  /* كشافات */
  for (const sx of [-1, 1]) {
    box(0.34, 0.15, 0.08, sx * 0.50, 0.80, -2.05, M(0xfff4d0));
    box(0.30, 0.13, 0.08, sx * 0.52, 0.82, 2.04, M(0xb0332b));
  }
  /* عجل: كاوتش + جنط */
  for (const [wx, wz] of [[-0.82, -1.32], [0.82, -1.32], [-0.82, 1.30], [0.82, 1.30]]) {
    const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 16), tyreM);
    t2.rotation.z = Math.PI / 2; t2.position.set(wx, 0.34, wz); add(t2);
    const r2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.26, 12), rimM);
    r2.rotation.z = Math.PI / 2; r2.position.set(wx, 0.34, wz); add(r2);
  }
  g.updateMatrixWorld(true);
  const parts = []; g.traverse((o) => { if (o.isMesh) parts.push(o); });
  PARKED_GEO = bakeList(g, parts) || new THREE.BoxGeometry(1.8, 1.6, 4.2);
  for (const m of parts) { try { m.geometry.dispose(); } catch (e) { } }
  return PARKED_GEO;
}

/* العقد الجماعي: مصفوفة [{x,z,ry}] -> InstancedMesh واحد (draw call واحد لكل العربيات).
   بيرجّع null لو القايمة فاضية أو حصل خطأ، وساعتها فريق الخرايط بيرجع للفردي. */
export function parkedCarsMesh(list) {
  try {
    const arr = (Array.isArray(list) ? list : []).filter((p) => p && isFinite(p.x) && isFinite(p.z));
    if (!arr.length) return null;
    const im = new THREE.InstancedMesh(parkedGeo(), new THREE.MeshLambertMaterial({ vertexColors: true }), arr.length);
    V.paxStat = V.paxStat || { calls: 0, inst: 0, single: 0 };
    V.paxStat.calls++; V.paxStat.inst += arr.length;
    V.paxStat.pts = (V.paxStat.pts || []).concat(arr.slice(0, 12)).slice(0, 24);
    const m4 = new THREE.Matrix4(); const q = new THREE.Quaternion();
    const v = new THREE.Vector3(); const sc = new THREE.Vector3(1, 1, 1);
    const axis = new THREE.Vector3(0, 1, 0); const col = new THREE.Color();
    arr.forEach((p, i) => {
      q.setFromAxisAngle(axis, p.ry || 0);
      v.set(p.x, 0, p.z);
      m4.compose(v, q, sc);
      im.setMatrixAt(i, m4);
      const seed = Math.abs(((p.x || 0) * 31 + (p.z || 0) * 17) | 0) || 1;
      const rnd = (n) => { const x = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
      col.copy(carPaint(rnd));
      im.setColorAt(i, col);
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    /* InstancedMesh بيتقصّ على الـfrustum بكرات الجيومتري الأصلية (حول الأصل) —
       فلو كل النسخ بعيدة عن الأصل، الميش كله بيتشال ومبيترسمش. الحل: نحسب الكرة أو نطفي القص. */
    im.frustumCulled = false;
    if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
    im.name = 'parked_cars';
    im.userData = { parked: true, count: arr.length, instanced: true };
    im.castShadow = true; im.receiveShadow = true;
    return im;
  } catch (e) { return null; }
}

/* عربية مركونة كاملة (بودي + عجلات + دشم) في ميش واحد مدمج = draw call واحد.
   العقد مع فريق الخرايط: parkedCarMesh(x, z, ry) -> Object3D جاهز، أو null لو فشلت. */
let PARKED_MAT = null;
export function parkedCarMesh(x, z, ry) {
  try {
    const seed = Math.abs(((x || 0) * 31 + (z || 0) * 17) | 0) || 1;
    const rnd = (n) => { const q = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453; return q - Math.floor(q); };
    const mesh = new THREE.Mesh(parkedGeo(), parkedMat(carPaintIdx(rnd)));
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.name = 'parked_car';
    mesh.position.set(x || 0, 0, z || 0);
    mesh.rotation.y = ry || 0;
    mesh.userData = { parked: true, size: [1.8, 1.6, 4.2] };
    V.paxStat = V.paxStat || { calls: 0, inst: 0, single: 0 };
    V.paxStat.single++;
    V.paxStat.pts = (V.paxStat.pts || []).concat([{ x: x || 0, z: z || 0, ry: ry || 0 }]).slice(0, 24);
    return mesh;
  } catch (e) { return null; }
}

/* ---------- واجهة الشاشة ---------- */
function mkBtn(root, id, text, css) {
  const b = document.createElement('div');
  b.id = id;
  b.style.cssText = 'position:absolute;display:none;border-radius:2.6vmin;text-align:center;color:#fff;' +
    'font:700 3.6vmin Cairo,sans-serif;background:#00000070;border:2px solid #ffffff66;text-shadow:0 1px 3px #0008;' +
    'pointer-events:auto;user-select:none;-webkit-user-select:none;' + (css || '');
  b.textContent = text;
  root.appendChild(b);
  return b;
}
function hold(el, onDown, onUp) {
  const d = (e) => { e.preventDefault(); e.stopPropagation(); onDown(); };
  const u = (e) => { try { e.preventDefault(); e.stopPropagation(); } catch (x) {} onUp(); };
  el.addEventListener('touchstart', d, { passive: false });
  el.addEventListener('touchend', u); el.addEventListener('touchcancel', u);
  el.addEventListener('mousedown', d); el.addEventListener('mouseup', u); el.addEventListener('mouseleave', u);
}

function buildUI() {
  const root = document.createElement('div');
  root.id = 'vehud';
  root.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:7;font-family:Cairo,sans-serif;direction:rtl';
  const btn = document.createElement('div');
  btn.id = 'vehbtn';
  btn.style.cssText = 'position:absolute;right:4vmin;top:50vmin;display:none;' +
    'min-width:24vmin;padding:2vmin 4.5vmin;border-radius:3vmin;text-align:center;color:#fff;' +
    'font:700 4.4vmin Cairo,sans-serif;background:#d8b45ae0;border:2px solid #fff8;text-shadow:0 1px 3px #0008;' +
    'pointer-events:auto;user-select:none;-webkit-user-select:none';
  const spd = document.createElement('div');
  spd.id = 'vehspd';
  spd.style.cssText = 'position:absolute;left:10px;top:186px;display:none;color:#f6e6b8;font:700 11px Cairo,sans-serif;' +
    'text-shadow:0 1px 3px #000;direction:rtl;text-align:right;line-height:1.6;padding:5px 6px;' +
    'border-radius:10px;background:#00000066;border:1px solid #d8b45a55;' +
    'width:186px;box-sizing:border-box;overflow:hidden';
  root.appendChild(btn); root.appendChild(spd);
  /* 96: أربع أزرار — شمال/يمين في النص تحت، بنزين/فرامل على اليمين */
  const gas = mkBtn(root, 'vehgas', '▲', 'right:6vmin;bottom:31vmin;width:15vmin;height:15vmin;line-height:15vmin;font-size:5vmin;background:#d8b45ad0;border-color:#fff8;color:#2b2100');
  const brk = mkBtn(root, 'vehbrk', '▼', 'right:6vmin;bottom:14vmin;width:15vmin;height:15vmin;line-height:15vmin;font-size:5vmin;background:#00000070;border-color:#d8b45a99;color:#f6e6b8');
  const lft = mkBtn(root, 'vehlft', '◀', 'left:36vmin;bottom:6vmin;width:13vmin;height:13vmin;line-height:13vmin;font-size:5vmin;background:#00000070;border-color:#d8b45a99;color:#f6e6b8');
  const rgt = mkBtn(root, 'vehrgt', '▶', 'left:21vmin;bottom:6vmin;width:13vmin;height:13vmin;line-height:13vmin;font-size:5vmin;background:#00000070;border-color:#d8b45a99;color:#f6e6b8');
  /* 449: تبديل الكرسي — 110: قلب العربية — يظهروا وقت الحاجة بس */
  const seatB = mkBtn(root, 'vehseat', tv('veh_seat', 'كرسي'), 'left:50%;bottom:3vmin;transform:translateX(-50%);padding:1.6vmin 3vmin;font-size:3.4vmin');
  const repB = mkBtn(root, 'vehrep', tv('veh_repair', 'إصلاح'), 'left:6vmin;bottom:40vmin;padding:1.6vmin 3vmin;font-size:3.4vmin;background:#000000a8;border-color:#d8b45a99;color:#f6e6b8');
  const flipB = mkBtn(root, 'vehflip', tv('veh_flip', 'اقلب'), 'left:50%;top:48%;transform:translate(-50%,-50%);padding:2vmin 4vmin;background:#c9a227e0;font-size:4.2vmin');
  document.body.appendChild(root);
  V.ui = { root, btn, spd, gas, brk, lft, rgt, seatB, flipB, repB };
  const tap = (e) => { e.preventDefault(); e.stopPropagation(); toggle(); };
  btn.addEventListener('touchstart', tap, { passive: false });
  btn.addEventListener('mousedown', tap);
  hold(repB, () => { repairVehicle(V.driving); }, () => { stopRepair(V.driving); });
  hold(gas, () => { V.in.gas = 1; }, () => { V.in.gas = 0; });
  hold(brk, () => { V.in.brake = 1; }, () => { V.in.brake = 0; });
  hold(lft, () => { V.in.left = 1; }, () => { V.in.left = 0; });
  hold(rgt, () => { V.in.right = 1; }, () => { V.in.right = 0; });
  const tapSeat = (e) => { e.preventDefault(); e.stopPropagation(); switchSeat(); };
  seatB.addEventListener('touchstart', tapSeat, { passive: false });
  seatB.addEventListener('mousedown', tapSeat);
  const tapFlip = (e) => { e.preventDefault(); e.stopPropagation(); rightSelf(); };
  flipB.addEventListener('touchstart', tapFlip, { passive: false });
  flipB.addEventListener('mousedown', tapFlip);
}

function uiText() {
  if (!V.ui) return;
  const b = V.ui.btn, s = V.ui.spd, u = V.ui;
  const show = (el, on) => { el.style.display = on ? 'block' : 'none'; };
  const v = V.driving;
  if (v && !v.dead) {
    b.style.display = 'block';
    b.textContent = tv('veh_exit', t('hud_vehicle_exit'));
    b.style.background = '#000000a8'; b.style.borderColor = '#ffffff77';
    s.style.display = 'block';
    const pct = Math.round(100 * clamp(v.fuel / (v.spec.fuelMax || 100), 0, 1));
    const hpPct = Math.round(100 * clamp(v.hp / v.hpMax, 0, 1));
    /* سطرين بس، وعرض ثابت، والنص مايطلعش بره الصندوق */
    const row = (txt, color) => '<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' +
      (color ? 'color:' + color : '') + '">' + txt + '</div>';
    /* سطرين بالظبط: السرعة والوقود فوق، وهيكل + حالة تحت (البديل بيحل محل اللي تحته) */
    const st = v.repairing ? tv('veh_repairing', 'جاري الإصلاح…')
      : (v.tyres && v.tyres.some((t2) => t2)) ? tv('veh_tyre', 'كاوتش ضرب')
      : (V.seat === 0 && !v.spec.bike) ? tv('veh_pistol_only', 'مسدس بس') : '';
    let html = row(AD(Math.round(Math.abs(v.speed) * 3.6)) + ' كم/س · ' + tv('veh_fuel', 'وقود') + ' ' + AD(pct) + '%');
    html += row(tv('veh_hp', 'هيكل') + ' ' + AD(hpPct) + '%' + (st ? ' · ' + st : ''),
      v.repairing ? '#8fd18f' : st ? '#d8b45a' : '');
    if (s.innerHTML !== html) s.innerHTML = html;
    show(u.gas, true); show(u.brk, true); show(u.lft, true); show(u.rgt, true);
    show(u.seatB, seats(v).length > 1);
    show(u.flipB, !!v.flipped);
    /* 649: زرار الإصلاح — وانت واقف تقريبًا وفيه طقم وفيه حاجة تتصلح */
    const canRep = V.seat === 0 && v.kits > 0 && v.hp < v.hpMax && Math.abs(v.speed) < 2;
    show(u.repB, canRep);
    if (canRep) u.repB.textContent = tv('veh_repair', 'إصلاح') + ' ' + AD(v.kits);
  } else {
    const near = V.off ? null : nearest();
    if (near) {
      b.style.display = 'block';
      b.textContent = tv('veh_enter', t('hud_vehicle_enter'));
      b.style.background = '#d8b45ae0'; b.style.borderColor = '#ffffff88';
    } else b.style.display = 'none';
    s.style.display = 'none';
    show(u.gas, false); show(u.brk, false); show(u.lft, false); show(u.rgt, false);
    show(u.seatB, false); show(u.flipB, false); show(u.repB, false);
  }
}

/* ---------- التوزيع ---------- */
function freeAt(x, z, rad, self) {
  const ctx = V.ctx;
  if (!ctx) return false;
  if (!inMap(x, z)) return false;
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


/* ---------- حدود الخريطة الحقيقية ----------
   كانت الأماكن مثبّتة على إحداثيات صغيرة حوالين (0,0) والحد ١١٦، والخريطة الحقيقية
   أكبر بكتير واللاعب بيبدأ بعيد — فالعربيات كانت بتتحط في ركن ما حد بيوصله. */
let MAPB = null;
/* حدود الخريطة الحقيقية.
   المشكلة: الأماكن كانت مثبّتة على إحداثيات ±116 واللاعب بيبدأ على (-400,-420) في خريطة
   حدها ٤٥٠ — فالعربيات كانت بتتحط في ركن ما حد بيوصله (أقرب عربية كانت ٥١٥ م).
   الترتيب: الأرض المعلّمة (userData.ground) → ميش الخريطة (ctx.worldMeshes) →
   صناديق التصادم → مكان اللاعب. ميش السما بتستبعد لأنها بتوسّع الحدود لـ±١٢٠٠. */
const SKYRE = /sky|cloud|fog|sun|moon|star|rain|snowfall/i;
function meshUnion(list, out) {
  let n = 0;
  for (const o of (list || [])) {
    if (!o || !o.isMesh || !o.geometry) continue;
    if ((o.userData && (o.userData.sky || o.userData.noBounds)) || SKYRE.test(o.name || '')) continue;
    let b = null;
    try { b = new THREE.Box3().setFromObject(o); } catch (e) { continue; }
    if (!b || !isFinite(b.min.x) || !isFinite(b.max.x) || !isFinite(b.min.z) || !isFinite(b.max.z)) continue;
    if (!(b.max.x - b.min.x > 0.5) || !(b.max.z - b.min.z > 0.5)) continue;
    out.minx = Math.min(out.minx, b.min.x); out.maxx = Math.max(out.maxx, b.max.x);
    out.minz = Math.min(out.minz, b.min.z); out.maxz = Math.max(out.maxz, b.max.z);
    n++;
  }
  return n;
}
function mapBounds() {
  if (MAPB) return MAPB;
  const ctx = V.ctx || {};
  let src = 'player', n = 0, box = null;
  const empty = () => ({ minx: 1e9, maxx: -1e9, minz: 1e9, maxz: -1e9 });
  /* ١) الأرض المعلّمة */
  try {
    const gl = [];
    if (ctx.scene) ctx.scene.traverse((o) => { if (o.isMesh && o.userData && o.userData.ground) gl.push(o); });
    if (gl.length) { const u = empty(); n = meshUnion(gl, u); if (n) { box = u; src = 'ground'; } }
  } catch (e) { }
  /* ٢) ميش الخريطة */
  if (!box) {
    const u = empty(); n = meshUnion(ctx.worldMeshes, u);
    if (n) { box = u; src = 'world'; }
  }
  /* ٣) صناديق التصادم (w/d نص العرض) */
  if (!box && ctx.boxes && ctx.boxes.length) {
    const u = empty();
    for (const b of ctx.boxes) {
      const hw = Math.abs(b.w || 0) / 2 + Math.abs(b.d || 0) / 2;
      u.minx = Math.min(u.minx, b.x - hw); u.maxx = Math.max(u.maxx, b.x + hw);
      u.minz = Math.min(u.minz, b.z - hw); u.maxz = Math.max(u.maxz, b.z + hw);
      n++;
    }
    if (n) { box = u; src = 'boxes'; }
  }
  let cx = 0, cz = 0, R = 116;
  if (box) {
    const w = box.maxx - box.minx, d = box.maxz - box.minz;
    if (w > 8 && d > 8) { cx = (box.minx + box.maxx) / 2; cz = (box.minz + box.maxz) / 2; R = Math.max(60, Math.max(w, d) / 2); }
  } else {
    const P = ctx.P;
    if (P && isFinite(P.x) && isFinite(P.z)) { cx = P.x; cz = P.z; }
  }
  MAPB = { cx, cz, R, src, n };
  return MAPB;
}
function mapLimit() { return mapBounds().R * 0.94; }
function inMap(x, z) { const b = mapBounds(), L = mapLimit(); return Math.abs(x - b.cx) <= L && Math.abs(z - b.cz) <= L; }
/* توزيع العربيات على الخريطة الحقيقية: حلقة عند ٥٥٪ من نصف القطر */
function buildSpots() {
  const b = mapBounds();
  const types = ['pickup', 'buggy', 'lighttruck', 'armored', 'motorcycle', 'uaz_open', 'uaz_closed', 'sidecar',
    'dacia', 'mirado', 'van', 'motorbike', 'scooter', 'rony', 'tukshai', 'snowmobile', 'tank', 'apc'];
  const out = [];
  const n = types.length;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = b.R * 0.55;
    out.push({ type: types[i], x: b.cx + Math.cos(a) * r, z: b.cz + Math.sin(a) * r, yaw: a + Math.PI / 2 });
  }
  return out;
}

/* ---------- عربيات جنب اللاعب ----------
   اللاعب بيبدأ على حرف الخريطة، فلازم عربية قريبة منه من أول ثانية
   بدل ما يمشي ٥٠٠ متر. بتتنفّذ مرة واحدة كل ماتش. */
function ensureNearPlayer() {
  const ctx = V.ctx, P = ctx && ctx.P;
  if (!P || V.nearDone || !V.placed || !V.autoN) return;
  if (!isFinite(P.x) || !isFinite(P.z)) return;
  if (!inMap(P.x, P.z)) return;
  V.nearDone = true;
  const near = V.list.filter((v) => v.auto).sort((a, c) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(c.x - P.x, c.z - P.z)).slice(0, 3);
  const offs = [[13, 4], [-14, 9], [5, -15]];
  near.forEach((v, i) => {
    const o = offs[i] || [12, 12];
    const tx = P.x + o[0], tz = P.z + o[1];
    if (!inMap(tx, tz)) return;
    v.want = { x: tx, z: tz, yaw: v.yaw };
    placeOne(v);
  });
  V.nearAt = near.map((v) => v.spec.ar + '@' + v.x.toFixed(0) + ',' + v.z.toFixed(0) + ':' + Math.hypot(v.x - P.x, v.z - P.z).toFixed(1));
}


/* الخريطة بتتحمّل على مراحل: أول ما تظهر كام صندوق بيبقى التوزيع على حدود صغيرة،
   وبعد ما الخريطة تكتمل الحدود بتكبر. بنعيد التوزيع لما الحدود تتغير بشكل واضح
   (مرة كل ثانيتين، ولو اللاعب مش سايق عشان ما نتحركش من تحت إيده). */
function recheckBounds(now) {
  if (!V.placed || V.driving) return false;
  if (now - (V.bcheck || 0) < 2000) return false;
  V.bcheck = now;
  const old = V.placedR || 0;
  MAPB = null;
  const b = mapBounds();
  if (!old) { V.placedR = b.R; return false; }
  if (Math.abs(b.R - old) / Math.max(1, old) < 0.2) return false;
  V.placedR = b.R;
  V.nearDone = false;
  placeAll();
  ensureNearPlayer();
  V.repl = (V.repl || 0) + 1;
  return true;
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
  MAPB = null;                       // الخريطة بتبنى من جديد، فحدودها تتقاس تاني
  V.placedR = mapBounds().R;
  const spots = buildSpots();        // أماكن على الخريطة الحقيقية مش حوالين (0,0)
  V.list.forEach((v, i) => {
    if (!v.auto) return;             // عربية عملها تيست/سباون يدوي — مكانها يفضل زي ما هو
    const s = spots[i % spots.length];
    if (!s) return;
    v.want = { x: s.x, z: s.z, yaw: s.yaw };
    v.yaw = s.yaw;
  });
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
      /* 98: كل الكراسي من المانيفست، مش كرسي السواق بس */
      spec.seatsList = man.seats.map((s2) => ({ name: s2.name || 'seat', pos: (s2.position || [0, 1, 0]).slice() }));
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

/* كراسي العربية: من المانيفست لو موجود، وإلا كرسي السواق + الباقي صف ورا */
function seats(v) {
  const sp = v.spec;
  if (sp._seats) return sp._seats;
  let out = (sp.seatsList && sp.seatsList.length) ? sp.seatsList.slice() : [];
  if (!out.length) {
    const e = sp.seat || [0, 1.05, 0];
    out = [{ name: 'seat_driver', pos: e.slice() }];
    const n = Math.max(0, (sp.seats || 1) - 1);
    for (let i = 0; i < n; i++) out.push({ name: 'seat_p' + (i + 1), pos: [e[0] + (i % 2 ? 0.55 : -0.55), e[1], e[2] + 0.7 + Math.floor(i / 2) * 0.7] });
  }
  sp._seats = out;
  return out;
}

/* عربية واحدة في اللستة + صندوق تصادم بتاعها في ctx.boxes */
/* دريكسون ظاهر: عجلة قيادة قدام عين السواق، بتلف مع الطارة */
function addSteeringWheel(root, spec) {
  if (!root || root.getObjectByName('steer_wheel')) return null;
  const eye = spec.eye || [-0.38, 1.45, -0.16];
  const g = new THREE.Group();
  g.name = 'steer_wheel';
  const dark = new THREE.MeshLambertMaterial({ color: 0x17181c });
  /* ١١٣٠: الطارة كانت ٥ ميش منفصلين لكل عربية (جنت + هب + ٣ أذرع) = ٥ draw calls
     × ١٨ عربية = ٩٠ call. بندمجهم في ميش واحد بفيرتكس كولور — الشكل نفسه بالظبط،
     والمجموعة `steer_wheel` تفضل زي ما هي عشان تلف مع الطارة. */
  const parts = [];
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.026, 8, 22), dark);
  parts.push(rim);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.055, 10), new THREE.MeshLambertMaterial({ color: 0x2f3036 }));
  hub.rotation.x = Math.PI / 2;
  parts.push(hub);
  for (let i = 0; i < 3; i++) {
    const a = i * (Math.PI * 2 / 3);
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.135, 0.022), dark);
    sp.position.set(Math.cos(a) * 0.075, Math.sin(a) * 0.075, 0);
    sp.rotation.z = a - Math.PI / 2;
    parts.push(sp);
  }
  for (const p of parts) g.add(p);
  g.updateMatrixWorld(true);
  const merged = bakeList(g, parts);
  for (const p of parts) { g.remove(p); try { p.geometry.dispose(); } catch (e) { } }
  if (merged) {
    const one = new THREE.Mesh(merged, new THREE.MeshLambertMaterial({ vertexColors: true }));
    one.name = 'steer_wheel_mesh';
    one.castShadow = false; one.receiveShadow = false;
    g.add(one);
  }
  g.position.set(eye[0], eye[1] - 0.30, eye[2] - 0.44);
  g.rotation.set(-0.32, 0, 0);
  root.add(g);
  return g;
}

function addVehicle(spec, s, root, built) {
  const v = {
    spec, mesh: root, wheels: built ? built.wheels : [],
    x: s.x, z: s.z, yaw: s.yaw, speed: 0, steer: 0, moved: false, lastYaw: s.yaw,
    want: { x: s.x, z: s.z, yaw: s.yaw },
    box: { x: s.x, z: s.z, w: spec.box[0] + 0.25, d: spec.box[1] + 0.25, r: s.yaw, h: spec.h, k: 'metal' },
    driver: null, bot: null, wp: null, stuck: 0, revUntil: 0, rideT: 0,
    halfLen: (spec.box[1] || 4) / 2, halfWid: (spec.box[0] || 2) / 2,
    /* جديدة */
    occ: [], y: 0, vy: 0, air: 0, roll: 0, flipped: false, dead: false,
    hp: spec.hp || 1500, hpMax: spec.hp || 1500,
    kits: spec.kits == null ? 2 : spec.kits,   /* 649: عتاد الميكانيكي — أطقم إصلاح */
    fuelMax: spec.fuelMax || 100, fuel: spec.fuelMax || 100,
    tyres: [false, false, false, false], bump: 0, surf: 1, surfT: 0,
    smokeT: 0, floor: null, trk: null, top: (spec.h || 1.6),
  };
  v.occ = seats(v).map(() => null);
  v.steerW = addSteeringWheel(root, spec);
  v.turret = root && root.getObjectByName ? root.getObjectByName('turret') : null;
  V.list.push(v);
  return v;
}

/* ---------- موديلات إجرائية (662 · 663 · 665 · 666 · 667 · 668) ----------
   نفس أسلوب الموديلات الخمسة: بودي + زجاج + عجل باسم wheel_*، فـbuildModel بيدمجهم
   بنفس الطريقة. المقاسات حقيقية بالسنتمتر (اللاعب ١.٨ م). مفيش مكتبات ولا نت. */
function pBox(g, w, h, d, x, y, z, color, glass) {
  const mat = glass
    ? new THREE.MeshLambertMaterial({ color, transparent: true, opacity: 0.5 })
    : new THREE.MeshLambertMaterial({ color });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  g.add(m);
  return m;
}
function pWheel(g, name, x, y, z, r, w) {
  const grp = new THREE.Group();
  grp.name = name;
  grp.position.set(x, y, z);
  const tyre = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 14), new THREE.MeshLambertMaterial({ color: 0x1b1b1b }));
  tyre.rotation.z = Math.PI / 2;
  grp.add(tyre);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, w + 0.02, 10), new THREE.MeshLambertMaterial({ color: 0x8d8d8d }));
  hub.rotation.z = Math.PI / 2;
  grp.add(hub);
  g.add(grp);
  return grp;
}
function pWheels4(g, halfW, frontZ, rearZ, r, w) {
  pWheel(g, 'wheel_fl', -halfW, r, frontZ, r, w);
  pWheel(g, 'wheel_fr', halfW, r, frontZ, r, w);
  pWheel(g, 'wheel_rl', -halfW, r, rearZ, r, w);
  pWheel(g, 'wheel_rr', halfW, r, rearZ, r, w);
}
function pLights(g, halfW, y, frontZ, rearZ) {
  pBox(g, 0.30, 0.14, 0.08, -halfW + 0.22, y, frontZ, 0xfff2c0);
  pBox(g, 0.30, 0.14, 0.08, halfW - 0.22, y, frontZ, 0xfff2c0);
  pBox(g, 0.26, 0.12, 0.08, -halfW + 0.22, y, rearZ, 0xc0392b);
  pBox(g, 0.26, 0.12, 0.08, halfW - 0.22, y, rearZ, 0xc0392b);
}

/* ---------- هيكل عربية حقيقي: مقاطع عرضية مستديرة بتتلحم على الطول ----------
   المكعبات القديمة اتشالت. كل عربية بتتبني من ٨-١٢ مقطع عرضي (z · نصف عرض · y سفلي ·
   y علوي · نصف قطر الزاوية)، فالبودي بياخد شكل كبوت مايل وقايمة زجاج مايلة وسقف ضيق.
   نفس الاصطلاحات: +X يمين · +Y فوق · -Z قدام · الأصل على الأرض. */
function ringPts(hw, y0, y1, rr) {
  const h = y1 - y0;
  rr = Math.max(0.01, Math.min(rr == null ? 0.1 : rr, hw * 0.9, h * 0.45));
  const cx0 = -hw + rr, cx1 = hw - rr, cy0 = y0 + rr, cy1 = y1 - rr;
  const cen = [[cx1, cy1, 0], [cx0, cy1, Math.PI / 2], [cx0, cy0, Math.PI], [cx1, cy0, Math.PI * 1.5]];
  const pts = [];
  const SEG = 2;
  for (const c of cen) {
    for (let k = 0; k < SEG; k++) {
      const a = c[2] + (k / SEG) * (Math.PI / 2);
      pts.push([c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr]);
    }
  }
  return pts;
}
function hullGeo(sections) {
  const rings = sections.map((s2) => ringPts(s2.hw, s2.y0, s2.y1, s2.r));
  const N = rings[0].length;
  const pos = [];
  const tri = (a, b, c) => { pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); };
  for (let i = 0; i < rings.length - 1; i++) {
    const A = rings[i], B = rings[i + 1], za = sections[i].z, zb = sections[i + 1].z;
    for (let k = 0; k < N; k++) {
      const k2 = (k + 1) % N;
      const a0 = [A[k][0], A[k][1], za], a1 = [A[k2][0], A[k2][1], za];
      const b0 = [B[k][0], B[k][1], zb], b1 = [B[k2][0], B[k2][1], zb];
      tri(a0, a1, b1); tri(a0, b1, b0);
    }
  }
  const cap = (ring, z, front) => {
    let cx = 0, cy = 0;
    for (const q of ring) { cx += q[0]; cy += q[1]; }
    cx /= ring.length; cy /= ring.length;
    const c = [cx, cy, z];
    for (let k = 0; k < N; k++) {
      const k2 = (k + 1) % N;
      const p1 = [ring[k][0], ring[k][1], z], p2 = [ring[k2][0], ring[k2][1], z];
      if (front) tri(c, p2, p1); else tri(c, p1, p2);
    }
  };
  cap(rings[0], sections[0].z, true);
  cap(rings[rings.length - 1], sections[sections.length - 1].z, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
/* بودي + زجاج من نفس المولّد. الزجاج غلاف أضيق جوّه منطقة القمرة. */
function hullBody(sections, color, glass) {
  /* البودي بيتضيق ١٠٪ عشان العجل يبان برّاه، والزجاج بيفضل بعرضه فيبان كشريط نوافذ */
  const sc = glass ? 1 : 0.9;
  const secs = sc === 1 ? sections : sections.map((q) => Object.assign({}, q, { hw: q.hw * sc }));
  const m = new THREE.Mesh(hullGeo(secs), new THREE.MeshLambertMaterial({ color }));
  if (glass) { m.material.transparent = true; m.material.opacity = 0.5; m.material.depthWrite = false; }
  m.castShadow = !glass;
  m.receiveShadow = !glass;
  return m;
}
const PROC = {
  /* 662 يواز مفتوح: ٤×٤ صندوقي بصندوق مفتوح */
  uaz_open(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.42;
    g.add(hullBody([
      { z: -1.95, hw: 0.84, y0: 0.52, y1: 0.94, r: 0.10 },
      { z: -1.62, hw: 0.92, y0: 0.44, y1: 1.02, r: 0.12 },
      { z: -0.95, hw: 0.93, y0: 0.42, y1: 1.08, r: 0.12 },
      { z: -0.60, hw: 0.91, y0: 0.42, y1: 1.12, r: 0.12 },
      { z: -0.52, hw: 0.90, y0: 0.42, y1: 1.44, r: 0.14 },
      { z: 0.05, hw: 0.89, y0: 0.42, y1: 1.40, r: 0.14 },
      { z: 1.20, hw: 0.90, y0: 0.44, y1: 1.30, r: 0.12 },
      { z: 1.90, hw: 0.86, y0: 0.50, y1: 1.26, r: 0.10 },
    ], P));
    g.add(hullBody([
      { z: -0.50, hw: 0.84, y0: 1.12, y1: 1.42, r: 0.06 },
      { z: 0.02, hw: 0.82, y0: 1.12, y1: 1.38, r: 0.06 },
    ], 0x223040, true));
    pLights(g, 0.86, 0.86, -1.94, 1.90);
    pWheels4(g, 0.84, -1.30, 1.28, r, 0.30);
    return g;
  },
  /* 663 يواز مقفول: نفس الجسم بس مسقّف بشبابيك */
  uaz_closed(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.42;
    g.add(hullBody([
      { z: -1.95, hw: 0.84, y0: 0.52, y1: 0.96, r: 0.10 },
      { z: -1.60, hw: 0.92, y0: 0.44, y1: 1.04, r: 0.12 },
      { z: -0.95, hw: 0.93, y0: 0.42, y1: 1.10, r: 0.12 },
      { z: -0.62, hw: 0.92, y0: 0.42, y1: 1.16, r: 0.12 },
      { z: -0.44, hw: 0.90, y0: 0.42, y1: 1.92, r: 0.14 },
      { z: 0.35, hw: 0.89, y0: 0.42, y1: 1.96, r: 0.14 },
      { z: 1.30, hw: 0.89, y0: 0.42, y1: 1.92, r: 0.12 },
      { z: 1.92, hw: 0.85, y0: 0.48, y1: 1.80, r: 0.10 },
    ], P));
    g.add(hullBody([
      { z: -0.42, hw: 0.84, y0: 1.24, y1: 1.86, r: 0.06 },
      { z: 0.35, hw: 0.83, y0: 1.24, y1: 1.90, r: 0.06 },
      { z: 1.26, hw: 0.83, y0: 1.24, y1: 1.86, r: 0.06 },
    ], 0x223040, true));
    pLights(g, 0.86, 0.88, -1.94, 1.90);
    pWheels4(g, 0.84, -1.30, 1.28, r, 0.30);
    return g;
  },
  /* 665 موتوسيكل بالسايدكار */
  sidecar(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.34;
    g.add(hullBody([
      { z: -1.05, hw: 0.14, y0: 0.30, y1: 0.66, r: 0.05 },
      { z: -0.70, hw: 0.20, y0: 0.26, y1: 0.80, r: 0.06 },
      { z: -0.25, hw: 0.24, y0: 0.26, y1: 0.92, r: 0.06 },
      { z: 0.20, hw: 0.26, y0: 0.26, y1: 0.94, r: 0.06 },
      { z: 0.70, hw: 0.22, y0: 0.28, y1: 0.86, r: 0.05 },
      { z: 1.05, hw: 0.16, y0: 0.32, y1: 0.74, r: 0.05 },
    ], P));
    pBox(g, 0.34, 0.22, 0.60, 0, 0.80, -0.10, P);
    pBox(g, 0.30, 0.12, 0.62, 0, 0.94, 0.48, 0x1a1a1e);
    pBox(g, 0.34, 0.06, 0.08, 0, 1.02, -0.72, 0x2b2b31);
    /* السايدكار على يمين السواق */
    g.add((() => {
      const sc = hullBody([
        { z: -0.75, hw: 0.34, y0: 0.36, y1: 0.72, r: 0.08 },
        { z: -0.55, hw: 0.40, y0: 0.30, y1: 0.86, r: 0.10 },
        { z: 0.45, hw: 0.40, y0: 0.30, y1: 0.88, r: 0.10 },
        { z: 0.75, hw: 0.34, y0: 0.34, y1: 0.80, r: 0.08 },
      ], P);
      sc.position.set(0.78, 0, 0.10);
      return sc;
    })());
    pWheel(g, 'wheel_front', 0, r, -0.92, r, 0.09);
    pWheel(g, 'wheel_rear', 0, r, 0.88, r, 0.11);
    pWheel(g, 'wheel_side', 0.78, r * 0.8, 0.55, r * 0.8, 0.09);
    return g;
  },
  dacia(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.31;
    g.add(hullBody([
      { z: -2.05, hw: 0.72, y0: 0.44, y1: 0.76, r: 0.10 },
      { z: -1.74, hw: 0.81, y0: 0.34, y1: 0.86, r: 0.12 },
      { z: -1.05, hw: 0.83, y0: 0.30, y1: 0.92, r: 0.12 },
      { z: -0.58, hw: 0.83, y0: 0.30, y1: 0.98, r: 0.12 },
      { z: -0.34, hw: 0.80, y0: 0.30, y1: 1.38, r: 0.14 },
      { z: 0.36, hw: 0.79, y0: 0.30, y1: 1.44, r: 0.14 },
      { z: 0.98, hw: 0.79, y0: 0.30, y1: 1.40, r: 0.14 },
      { z: 1.48, hw: 0.81, y0: 0.30, y1: 1.00, r: 0.12 },
      { z: 2.05, hw: 0.74, y0: 0.38, y1: 0.90, r: 0.10 },
    ], P));
    g.add(hullBody([
      { z: -0.32, hw: 0.76, y0: 1.00, y1: 1.36, r: 0.06 },
      { z: 0.36, hw: 0.75, y0: 1.00, y1: 1.42, r: 0.06 },
      { z: 0.95, hw: 0.75, y0: 1.00, y1: 1.38, r: 0.06 },
    ], 0x1d2530, true));
    pLights(g, 0.80, 0.74, -2.04, 2.04);
    pWheels4(g, 0.78, -1.32, 1.34, r, 0.22);
    return g;
  },
  /* 667 ميرادو: كوبيه منخفضة */
  mirado(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.33;
    g.add(hullBody([
      { z: -2.30, hw: 0.76, y0: 0.40, y1: 0.66, r: 0.09 },
      { z: -1.95, hw: 0.88, y0: 0.30, y1: 0.80, r: 0.12 },
      { z: -1.10, hw: 0.91, y0: 0.26, y1: 0.88, r: 0.12 },
      { z: -0.45, hw: 0.91, y0: 0.26, y1: 0.92, r: 0.12 },
      { z: -0.18, hw: 0.87, y0: 0.26, y1: 1.18, r: 0.14 },
      { z: 0.50, hw: 0.86, y0: 0.26, y1: 1.22, r: 0.14 },
      { z: 1.10, hw: 0.86, y0: 0.26, y1: 1.16, r: 0.14 },
      { z: 1.70, hw: 0.88, y0: 0.28, y1: 0.94, r: 0.12 },
      { z: 2.30, hw: 0.78, y0: 0.36, y1: 0.82, r: 0.09 },
    ], P));
    g.add(hullBody([
      { z: -0.16, hw: 0.80, y0: 0.94, y1: 1.16, r: 0.05 },
      { z: 0.50, hw: 0.79, y0: 0.94, y1: 1.20, r: 0.05 },
      { z: 1.08, hw: 0.79, y0: 0.94, y1: 1.14, r: 0.05 },
    ], 0x14181f, true));
    pLights(g, 0.86, 0.62, -2.28, 2.28);
    pWheels4(g, 0.86, -1.50, 1.52, r, 0.24);
    return g;
  },
  /* 671 موتوسيكل لوحده: من غير سايدكار */
  motorbike(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.34;
    g.add(hullBody([
      { z: -1.05, hw: 0.14, y0: 0.30, y1: 0.66, r: 0.05 },
      { z: -0.70, hw: 0.20, y0: 0.26, y1: 0.80, r: 0.06 },
      { z: -0.25, hw: 0.24, y0: 0.26, y1: 0.92, r: 0.06 },
      { z: 0.20, hw: 0.26, y0: 0.26, y1: 0.94, r: 0.06 },
      { z: 0.70, hw: 0.22, y0: 0.28, y1: 0.86, r: 0.05 },
      { z: 1.05, hw: 0.16, y0: 0.32, y1: 0.74, r: 0.05 },
    ], P));
    pBox(g, 0.34, 0.22, 0.60, 0, 0.80, -0.10, P);           /* التانك */
    pBox(g, 0.30, 0.12, 0.62, 0, 0.94, 0.48, 0x1a1a1e);     /* الكرسي */
    pBox(g, 0.34, 0.06, 0.08, 0, 1.02, -0.72, 0x2b2b31);    /* المقود */
    pBox(g, 0.18, 0.12, 0.08, 0, 0.76, -1.02, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -0.92, r, 0.09);
    pWheel(g, 'wheel_rear', 0, r, 0.88, r, 0.11);
    return g;
  },
  scooter(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.22;
    g.add(hullBody([
      { z: -0.85, hw: 0.16, y0: 0.34, y1: 0.62, r: 0.05 },
      { z: -0.55, hw: 0.20, y0: 0.28, y1: 0.76, r: 0.06 },
      { z: -0.10, hw: 0.20, y0: 0.26, y1: 0.80, r: 0.06 },
      { z: 0.35, hw: 0.22, y0: 0.26, y1: 0.78, r: 0.06 },
      { z: 0.80, hw: 0.20, y0: 0.30, y1: 0.70, r: 0.05 },
    ], P));
    pBox(g, 0.26, 0.10, 0.60, 0, 0.80, 0.20, 0x1a1a1e);
    pBox(g, 0.34, 0.06, 0.08, 0, 0.94, -0.62, 0x2b2b31);
    pBox(g, 0.18, 0.12, 0.08, 0, 0.74, -0.84, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -0.70, r, 0.08);
    pWheel(g, 'wheel_rear', 0, r, 0.68, r, 0.09);
    return g;
  },
  /* 670 روني: توك توك بثلاث عجل */
  rony(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.28;
    g.add(hullBody([
      { z: -1.32, hw: 0.52, y0: 0.40, y1: 0.72, r: 0.08 },
      { z: -1.05, hw: 0.60, y0: 0.34, y1: 0.82, r: 0.10 },
      { z: -0.35, hw: 0.62, y0: 0.32, y1: 0.88, r: 0.10 },
      { z: -0.15, hw: 0.58, y0: 0.32, y1: 1.72, r: 0.12 },
      { z: 0.55, hw: 0.58, y0: 0.32, y1: 1.78, r: 0.12 },
      { z: 1.10, hw: 0.60, y0: 0.34, y1: 1.20, r: 0.10 },
      { z: 1.32, hw: 0.52, y0: 0.40, y1: 1.00, r: 0.08 },
    ], P));
    g.add(hullBody([
      { z: -0.13, hw: 0.52, y0: 0.92, y1: 1.70, r: 0.05 },
      { z: 0.55, hw: 0.52, y0: 0.92, y1: 1.76, r: 0.05 },
    ], 0x223040, true));
    pBox(g, 0.30, 0.16, 0.08, -0.34, 0.66, -1.30, 0xfff2c0);
    pBox(g, 0.30, 0.16, 0.08, 0.34, 0.66, -1.30, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -1.02, r, 0.13);
    pWheel(g, 'wheel_rl', -0.52, r, 0.92, r, 0.14);
    pWheel(g, 'wheel_rr', 0.52, r, 0.92, r, 0.14);
    return g;
  },
  /* 672 توكساي: توك توك مفتوح الجوانب */
  tukshai(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.30;
    g.add(hullBody([
      { z: -1.45, hw: 0.46, y0: 0.42, y1: 0.74, r: 0.08 },
      { z: -1.15, hw: 0.54, y0: 0.34, y1: 0.88, r: 0.10 },
      { z: -0.60, hw: 0.56, y0: 0.32, y1: 0.94, r: 0.10 },
      { z: -0.42, hw: 0.54, y0: 0.32, y1: 1.58, r: 0.12 },
      { z: 0.75, hw: 0.60, y0: 0.32, y1: 1.62, r: 0.12 },
      { z: 1.35, hw: 0.56, y0: 0.34, y1: 1.20, r: 0.10 },
      { z: 1.50, hw: 0.46, y0: 0.42, y1: 1.00, r: 0.08 },
    ], P));
    g.add(hullBody([
      { z: -0.40, hw: 0.50, y0: 0.98, y1: 1.54, r: 0.05 },
      { z: 0.72, hw: 0.54, y0: 0.98, y1: 1.58, r: 0.05 },
    ], 0x1a1a1e, true));
    pBox(g, 0.26, 0.16, 0.08, 0, 0.70, -1.44, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -1.12, r, 0.13);
    pWheel(g, 'wheel_rl', -0.56, r, 0.95, r, 0.14);
    pWheel(g, 'wheel_rr', 0.56, r, 0.95, r, 0.14);
    return g;
  },
  /* دبابة: هيكل عريض + برج بيلف + مدفع */
  tank(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.52;
    g.add(hullBody([
      { z: -3.05, hw: 1.30, y0: 0.62, y1: 1.10, r: 0.10 },
      { z: -2.55, hw: 1.45, y0: 0.55, y1: 1.42, r: 0.12 },
      { z: -1.20, hw: 1.48, y0: 0.52, y1: 1.52, r: 0.12 },
      { z: 0.60, hw: 1.48, y0: 0.52, y1: 1.52, r: 0.12 },
      { z: 2.30, hw: 1.44, y0: 0.55, y1: 1.44, r: 0.12 },
      { z: 3.05, hw: 1.28, y0: 0.62, y1: 1.20, r: 0.10 },
    ], P));
    /* الجنازير */
    for (const sx of [-1, 1]) {
      pBox(g, 0.46, 0.86, 5.80, sx * 1.30, 0.46, 0, 0x24241f);
      for (let k = 0; k < 5; k++) pBox(g, 0.52, 0.30, 0.42, sx * 1.32, 0.34, -2.20 + k * 1.10, 0x3a3a33);
    }
    /* البرج بيلف */
    const tur = new THREE.Group();
    tur.name = 'turret';
    const tBody = hullBody([
      { z: -1.05, hw: 0.78, y0: 1.52, y1: 2.02, r: 0.10 },
      { z: -0.30, hw: 0.92, y0: 1.52, y1: 2.20, r: 0.12 },
      { z: 0.75, hw: 0.90, y0: 1.52, y1: 2.18, r: 0.12 },
      { z: 1.35, hw: 0.74, y0: 1.52, y1: 2.00, r: 0.10 },
    ], P);
    tur.add(tBody);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.12, 3.30, 12), new THREE.MeshLambertMaterial({ color: 0x2f3129 }));
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 1.95, -1.85);
    tur.add(barrel);
    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.34, 12), new THREE.MeshLambertMaterial({ color: 0x22241e }));
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, 1.95, -3.42);
    tur.add(muzzle);
    g.add(tur);
    pWheels4(g, 1.30, -2.20, 2.20, 0.34, 0.16);
    return g;
  },
  /* مدرعة APC: هيكل عالي + برج رشاش صغير */
  apc(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.46;
    g.add(hullBody([
      { z: -2.70, hw: 1.12, y0: 0.62, y1: 1.24, r: 0.10 },
      { z: -2.30, hw: 1.24, y0: 0.52, y1: 1.62, r: 0.12 },
      { z: -1.70, hw: 1.26, y0: 0.50, y1: 2.02, r: 0.14 },
      { z: 0.90, hw: 1.26, y0: 0.50, y1: 2.08, r: 0.14 },
      { z: 2.35, hw: 1.22, y0: 0.54, y1: 1.96, r: 0.12 },
      { z: 2.75, hw: 1.10, y0: 0.62, y1: 1.80, r: 0.10 },
    ], P));
    g.add(hullBody([
      { z: -2.28, hw: 1.02, y0: 1.30, y1: 1.58, r: 0.05 },
      { z: -1.78, hw: 1.02, y0: 1.30, y1: 1.94, r: 0.05 },
    ], 0x223040, true));
    const tur = new THREE.Group();
    tur.name = 'turret';
    tur.add(hullBody([
      { z: -0.55, hw: 0.52, y0: 2.06, y1: 2.34, r: 0.08 },
      { z: 0.10, hw: 0.58, y0: 2.06, y1: 2.44, r: 0.08 },
      { z: 0.70, hw: 0.52, y0: 2.06, y1: 2.32, r: 0.08 },
    ], P));
    const mg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 1.10, 8), new THREE.MeshLambertMaterial({ color: 0x2a2c26 }));
    mg.rotation.x = Math.PI / 2;
    mg.position.set(0, 2.28, -1.05);
    tur.add(mg);
    g.add(tur);
    pLights(g, 1.12, 1.06, -2.68, 2.73);
    pWheels4(g, 1.18, -1.85, 1.80, r, 0.32);
    return g;
  },
  /* مدفع مسحوب: قاعدة + عجل + سبطانة */
  cannon(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.40;
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.26, 2.30), new THREE.MeshLambertMaterial({ color: P }));
    bed.position.set(0, 0.62, 0.15);
    g.add(bed);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.80, 0.10), new THREE.MeshLambertMaterial({ color: P }));
    shield.position.set(0, 1.02, -0.62);
    shield.rotation.x = -0.18;
    g.add(shield);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.10, 2.60, 12), new THREE.MeshLambertMaterial({ color: 0x2b2d27 }));
    barrel.rotation.x = Math.PI / 2 - 0.12;
    barrel.position.set(0, 1.12, -1.55);
    g.add(barrel);
    for (const sx of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.14, 14), new THREE.MeshLambertMaterial({ color: 0x1b1b1b }));
      w.rotation.z = Math.PI / 2;
      w.position.set(sx * 0.78, r, 0.10);
      g.add(w);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.70), new THREE.MeshLambertMaterial({ color: P }));
      leg.position.set(sx * 0.42, 0.30, 1.05);
      leg.rotation.y = sx * 0.16;
      g.add(leg);
    }
    pWheel(g, 'wheel_rear', 0, r * 0.6, 1.10, r * 0.6, 0.10);
    return g;
  },
  /* 673 عربة تلج: جنازير ورا وتزحلق قدام */
  snowmobile(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.22;
    g.add(hullBody([
      { z: -1.45, hw: 0.40, y0: 0.34, y1: 0.62, r: 0.06 },
      { z: -1.10, hw: 0.50, y0: 0.28, y1: 0.76, r: 0.08 },
      { z: -0.45, hw: 0.55, y0: 0.26, y1: 0.82, r: 0.08 },
      { z: -0.15, hw: 0.50, y0: 0.26, y1: 1.04, r: 0.10 },
      { z: 0.60, hw: 0.50, y0: 0.26, y1: 1.00, r: 0.10 },
      { z: 1.25, hw: 0.48, y0: 0.28, y1: 0.72, r: 0.08 },
      { z: 1.45, hw: 0.40, y0: 0.34, y1: 0.64, r: 0.06 },
    ], P));
    g.add(hullBody([
      { z: -0.13, hw: 0.44, y0: 0.76, y1: 1.02, r: 0.04 },
      { z: 0.58, hw: 0.44, y0: 0.76, y1: 0.98, r: 0.04 },
    ], 0x223040, true));
    pBox(g, 1.02, 0.28, 1.45, 0, 0.22, 0.70, 0x141418);
    pBox(g, 0.26, 0.14, 0.08, 0, 0.64, -1.43, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -1.20, r, 0.07);
    pWheel(g, 'wheel_rear', 0, r * 0.8, 0.70, r * 0.8, 0.08);
    return g;
  },
  /* 674 أكواريل: جيت سكي */
  aquarail(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.12;
    pBox(g, 1.10, 0.40, 2.70, 0, 0.34, 0, P);
    pBox(g, 0.70, 0.16, 2.30, 0, 0.56, 0.10, P);
    pBox(g, 0.60, 0.16, 0.70, 0, 0.70, 0.45, 0x1a1a1e);
    pBox(g, 0.62, 0.30, 0.10, 0, 0.70, -0.95, 0x223040, true);
    pBox(g, 0.50, 0.04, 0.04, 0, 0.86, -1.00, 0x2b2b31);
    pBox(g, 0.18, 0.12, 0.08, 0, 0.72, -1.06, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -0.90, r, 0.05);
    pWheel(g, 'wheel_rear', 0, r, 0.85, r, 0.05);
    return g;
  },
  /* 675 قارب بي جي 117: بدن سريع */
  boat(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.14;
    pBox(g, 1.90, 0.46, 5.60, 0, 0.42, 0, P);
    pBox(g, 1.60, 0.30, 1.40, 0, 0.74, -0.60, P);
    pBox(g, 1.40, 0.26, 0.10, 0, 0.86, -1.28, 0x223040, true);
    pBox(g, 0.70, 0.26, 0.70, 0, 0.74, 1.70, 0x1a1a1e);
    pBox(g, 0.30, 0.30, 0.50, 0, 0.60, 2.70, 0x2b2b31);
    pBox(g, 1.94, 0.10, 5.20, 0, 0.20, 0, 0x1a1a1e);
    pBox(g, 0.24, 0.14, 0.08, -0.70, 0.66, -2.80, 0xfff2c0);
    pBox(g, 0.24, 0.14, 0.08, 0.70, 0.66, -2.80, 0xfff2c0);
    pWheel(g, 'wheel_front', 0, r, -2.20, r, 0.05);
    pWheel(g, 'wheel_rear', 0, r, 2.20, r, 0.05);
    return g;
  },
  /* 676 طيارة شراعية بمحرك */
  motorglider(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.18;
    pBox(g, 0.70, 0.66, 6.20, 0, 1.30, 0, P);
    pBox(g, 0.62, 0.42, 0.90, 0, 1.42, -2.95, 0x223040, true);
    pBox(g, 11.00, 0.10, 1.10, 0, 1.55, 0.30, P);
    pBox(g, 0.14, 0.10, 2.20, -5.40, 1.55, 0.30, P);
    pBox(g, 0.14, 0.10, 2.20, 5.40, 1.55, 0.30, P);
    pBox(g, 2.40, 0.08, 0.60, 0, 1.45, 3.00, P);
    pBox(g, 0.10, 0.90, 0.60, 0, 1.75, 3.05, P);
    pBox(g, 0.24, 0.24, 0.16, 0, 1.30, -3.30, 0x2b2b31);
    pBox(g, 0.10, 1.60, 0.10, 0, 1.30, -3.36, 0x1a1a1e);
    pBox(g, 0.10, 0.10, 0.50, 0, 0.62, -1.60, 0x9a9a9a);
    pBox(g, 0.10, 0.10, 0.50, 0, 0.62, 1.30, 0x9a9a9a);
    pWheel(g, 'wheel_front', 0, r, -1.60, r, 0.08);
    pWheel(g, 'wheel_rear', 0, r, 1.30, r, 0.08);
    return g;
  },
  /* 447 طائرة شراعية: من غير محرك */
  glider(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.16;
    pBox(g, 0.60, 0.56, 5.40, 0, 1.20, 0, P);
    pBox(g, 0.54, 0.36, 0.80, 0, 1.30, -2.55, 0x223040, true);
    pBox(g, 9.60, 0.08, 0.90, 0, 1.44, 0.20, P);
    pBox(g, 0.12, 0.08, 1.90, -4.70, 1.44, 0.20, P);
    pBox(g, 0.12, 0.08, 1.90, 4.70, 1.44, 0.20, P);
    pBox(g, 2.00, 0.07, 0.50, 0, 1.34, 2.60, P);
    pBox(g, 0.08, 0.80, 0.50, 0, 1.60, 2.65, P);
    pBox(g, 0.10, 0.10, 0.50, 0, 0.58, -1.40, 0x9a9a9a);
    pWheel(g, 'wheel_front', 0, r, -1.40, r, 0.07);
    pWheel(g, 'wheel_rear', 0, r, 1.20, r, 0.07);
    return g;
  },
  /* 450 مركبة برمائية مصفحة */
  amphibious(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.40;
    pBox(g, 2.30, 0.80, 5.40, 0, 0.92, 0, P);
    pBox(g, 2.10, 0.80, 2.60, 0, 1.62, -0.60, P);
    pBox(g, 1.90, 0.40, 0.12, 0, 1.70, -1.90, 0x223040, true);
    pBox(g, 2.10, 0.10, 2.40, 0, 2.06, -0.60, P);
    pBox(g, 0.60, 0.50, 0.80, 0, 2.20, 0.30, 0x2b2b31);
    pBox(g, 2.30, 0.16, 1.60, 0, 1.32, 1.80, P);
    pLights(g, 1.15, 1.00, -2.72, 2.72);
    pWheels4(g, 1.06, -1.70, 1.70, r, 0.30);
    return g;
  },
  /* 668 ڤان: صندوقي ٥.٢ م */
  van(spec) {
    const g = new THREE.Group(), P = spec.paint, r = 0.36;
    g.add(hullBody([
      { z: -2.60, hw: 0.94, y0: 0.55, y1: 1.10, r: 0.10 },
      { z: -2.30, hw: 1.03, y0: 0.42, y1: 1.30, r: 0.12 },
      { z: -1.85, hw: 1.05, y0: 0.40, y1: 2.10, r: 0.14 },
      { z: -1.40, hw: 1.05, y0: 0.40, y1: 2.22, r: 0.14 },
      { z: 1.60, hw: 1.05, y0: 0.40, y1: 2.24, r: 0.14 },
      { z: 2.45, hw: 1.02, y0: 0.44, y1: 2.16, r: 0.12 },
      { z: 2.60, hw: 0.96, y0: 0.52, y1: 2.00, r: 0.10 },
    ], P));
    g.add(hullBody([
      { z: -1.86, hw: 0.96, y0: 1.34, y1: 2.02, r: 0.06 },
      { z: -1.50, hw: 0.96, y0: 1.34, y1: 2.06, r: 0.06 },
    ], 0x223040, true));
    g.add(hullBody([
      { z: -1.30, hw: 0.99, y0: 1.42, y1: 2.10, r: 0.05 },
      { z: 1.55, hw: 0.99, y0: 1.42, y1: 2.12, r: 0.05 },
    ], 0x1b2530, true));
    pLights(g, 0.96, 0.98, -2.58, 2.58);
    pWheels4(g, 0.94, -1.75, 1.70, r, 0.28);
    return g;
  },
};

/* ---------- عربيات واقفة للديكور (parkedCarMesh) ----------
   بتتحط مرة واحدة بعد تحميل الخريطة، في أماكن فاضية بس (مش جوّه مبنى ولا في نص الطريق)،
   ومن غير فيزيكس ولا كراسي — دي ديكور بيخلي الخريطة حيّة. */
const PARKED = [
  [-88, 18, 0.4], [-84, 24, 2.1], [-70, -12, 1.2], [-52, 16, 3.0],
  [30, -20, 0.8], [46, -14, 2.6], [12, 40, 1.6], [-8, -46, 0.2],
  [62, 44, 2.9], [-120, -40, 1.1], [88, -52, 0.6], [-36, 62, 2.2],
];
function placeParked() {
  if (V.parked) return V.parked;
  let n = 0;
  for (const [x, z, rot] of PARKED) {
    try {
      if (V.ctx.boxes && V.ctx.boxes.some((b) => boxPad(b, x, z, 1.2))) continue;
      if (V.ctx.worldMeshes && V.ctx.worldMeshes.length) {
        const near = V.ctx.worldMeshes.some((m) => m.position && Math.hypot(m.position.x - x, m.position.z - z) < 3.2);
        if (near) continue;
      }
      const m = parkedCarMesh(x, z, rot);
      if (!m) continue;
      m.name = 'veh_parked_' + n;
      V.ctx.scene.add(m);
      if (V.ctx.worldMeshes) V.ctx.worldMeshes.push(m);
      n++;
    } catch (e) { }
  }
  V.parked = n;
  return n;
}
/* ---------- التحميل ---------- */
function loadAll() {
  if (V.loading) return V.loading;
  V.nearDone = false; V.nearAt = null; MAPB = null;
  V.loading = (async () => {
    const gl = new GLTFLoader();
    const one = (f) => new Promise((r) => gl.load(ASSET + f, (g) => r(g.scene), undefined, () => r(null)));
    for (const s of buildSpots()) {
      const spec = SPEC[s.type];
      if (!spec) continue;
      Object.assign(spec, DRIVE[s.type] || {});
      let src = null;
      if (spec.proc && PROC[spec.proc]) {
        try { src = PROC[spec.proc](spec); } catch (e) { src = null; V.err = (V.err ? V.err + '; ' : '') + 'proc ' + spec.proc; }
      } else {
        try {
          const man = await fetch(ASSET + 'manifests/' + s.type + '.manifest.json').then((r) => (r.ok ? r.json() : null));
          if (man) applyManifest(spec, man);
        } catch (e) { }
        try { src = await one(spec.file); } catch (e) { src = null; }
      }
      if (!src) { V.err = (V.err ? V.err + '; ' : '') + 'no ' + spec.file; continue; }
      let built = null;
      try { built = buildModel(src, spec); } catch (e) { built = null; V.err = (V.err ? V.err + '; ' : '') + 'merge ' + spec.file; }
      const root = built ? built.root : src;
      if (!built) src.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      root.name = 'veh_' + s.type;
      V.ctx.scene.add(root);
      const vv = addVehicle(spec, s, root, built);
      if (vv) { vv.auto = true; V.autoN = (V.autoN || 0) + 1; }
      registerHitMeshes(vv);
    }
    placeCans();
    try { placeParked(); } catch (e) { }
    V.ready = V.list.length > 0;
    return V.list.length;
  })();
  return V.loading;
}

/* ---------- الركوب والنزول ---------- */
/* 884: العربية مش ملكك — لو فيها كرسي فاضي تقدر تركبه، ولو سايقها بوت تقدر تتنقل له كراكب. */
function nearest() {
  const P = V.ctx && V.ctx.P;
  if (!P || !V.list.length) return null;
  let best = null, bd = 1e9;
  for (const v of V.list) {
    if (v.dead) continue;
    if (freeSeat(v) < 0) continue;
    const d = Math.hypot(v.x - P.x, v.z - P.z);
    const reach = 2.6 + v.spec.r;
    if (d < reach && d < bd) { bd = d; best = v; }
  }
  return best;
}

function freeSeat(v, from) {
  const n = v.occ ? v.occ.length : 1;
  for (let i = (from || 0); i < n; i++) if (!v.occ[i]) return i;
  return -1;
}

function seatWorld(v, i) {
  const st = seats(v)[i] || seats(v)[0];
  const [wx, wz] = l2w(v.yaw, st.pos[0], st.pos[2]);
  return [v.x + wx, v.y + st.pos[1], v.z + wz];
}

/* 552: سكن المركبة — لون عربية اللاعب بس.
   اللون بيتغيّر على الچيومتري بتاعت العربية دي لوحدها (كل عربية ليها buffer مستقل)،
   فمش بيلمس عربيات نفس النوع ولا عربيات البوتات. */
function paintOfPlayer() {
  try {
    const eco = window.__ECO;
    const c = eco && typeof eco.vehiclePaint === 'function' ? eco.vehiclePaint() : null;
    if (c == null) return null;
    if (typeof c === 'number') return c;
    if (typeof c === 'string') return new THREE.Color(c).getHex();
    if (c.isColor) return c.getHex();
    if (typeof c.hex === 'number') return c.hex;
  } catch (e) { }
  return null;
}
function repaintVehicle(v, hex) {
  if (!v || !v.mesh || hex == null) return false;
  let done = false;
  v.mesh.traverse((o) => {
    if (!o.isMesh || !o.geometry || !o.geometry.attributes || !o.geometry.attributes.color) return;
    if (o.name !== 'veh_body') return;
    const cur = v._paintHex == null ? v.spec.paint : v._paintHex;
    const from = new THREE.Color(cur), to = new THREE.Color(hex);
    const col = o.geometry.attributes.color;
    for (let i = 0; i < col.count; i++) {
      const r = col.getX(i), g = col.getY(i), b = col.getZ(i);
      if (Math.abs(r - from.r) < 0.02 && Math.abs(g - from.g) < 0.02 && Math.abs(b - from.b) < 0.02) col.setXYZ(i, to.r, to.g, to.b);
    }
    col.needsUpdate = true;
    done = true;
  });
  if (done) v._paintHex = hex;
  return done;
}
/* 99: الرمي من العربية — القاعدة بتتسأل من موديول الأسلحة قبل الطلقة.
   الراكب (مش السواق) بيضرب بأي سلاح. السواق مسدس بس، لأنه بيسوق بإيد واحدة. */
function fireRule(weaponId) {
  const v = V.driving;
  if (!v) return { ok: true, seat: -1, driver: false, pistolOnly: false };
  const driver = V.seat === 0;
  const pistol = /pistol|revolver|deagle|glock|m9|m1911|beretta|uzi_?pistol/i.test(String(weaponId || ''));
  return { ok: driver ? pistol : true, seat: V.seat, driver, pistolOnly: driver };
}
function enter(v, seatIdx) {
  if (!v || v.dead) return false;
  const i = (seatIdx == null) ? freeSeat(v) : (v.occ[seatIdx] ? -1 : seatIdx);
  if (i < 0) return false;
  const P = V.ctx.P;
  v.occ[i] = 'player';
  V.driving = v;
  V.seat = i;
  if (i === 0) {
    v.driver = 'player';
    /* 552: لون اللاعب على العربية اللي هو ساكنها بس */
    const ph = paintOfPlayer();
    if (ph != null) repaintVehicle(v, ph);
  }
  V.look = 0;
  v.steer = 0; v.lastYaw = v.yaw;
  P.ads = 0; P.crouch = 0;
  P.yaw = v.yaw;
  try { const k = V.ctx.keys; k.KeyW = k.KeyA = k.KeyS = k.KeyD = 0; } catch (e) {}
  V.in = {};
  uiText();
  return true;
}

function exitVehicle(force) {
  const v = V.driving;
  if (!v) return false;
  const P = V.ctx.P;
  const sp = Math.abs(v.speed);
  const tries = [[v.spec.r + 1.4, 0], [-(v.spec.r + 1.4), 0], [0, v.spec.r + 1.8], [0, -(v.spec.r + 1.8)]];
  let spot = null;
  for (const [lx, lz] of tries) {
    const [wx, wz] = l2w(v.yaw, lx, lz);
    const x = v.x + wx, z = v.z + wz;
    let ok = inMap(x, z);
    if (ok) for (const b of V.ctx.boxes) { if (b === v.box) continue; if (boxPad(b, x, z, 0.45)) { ok = false; break; } }
    if (ok) { spot = [x, z]; break; }
  }
  if (!spot) { const [wx, wz] = l2w(v.yaw, v.spec.r + 1.8, 0); spot = [v.x + wx, v.z + wz]; }
  P.x = spot[0]; P.z = spot[1]; P.y = 1.7; P.grounded = 1; P.vy = 0; P.yaw = v.yaw;
  /* 453/680: النزول من عربية ماشية بيوجع — وبيزيد مع السرعة */
  if (!force && sp > 3.2 && !P.dead) {
    const dmg = clamp((sp - 3.2) * 2.6, 0, 42);
    if (dmg > 0.5) { try { hurtPlayer(Math.round(dmg)); } catch (e) {} }
    P.vy = 1.6; P.grounded = 0;
    emit('vehicle_bail', { vehicle: v, speed: sp, damage: Math.round(dmg) });
  }
  if (v.occ) for (let i = 0; i < v.occ.length; i++) if (v.occ[i] === 'player') v.occ[i] = null;
  if (v.driver === 'player') v.driver = null;
  v.steer = 0;
  v.speed = 0;
  V.driving = null;
  V.seat = 0;
  V.in = {};
  uiText();
  return true;
}

/* 449: تنقل بين الكراسي وانت جوّه العربية (السواقة في الكرسي الأول بس) */
function switchSeat() {
  const v = V.driving;
  if (!v) return -1;
  const n = v.occ.length;
  if (n < 2) return V.seat;
  for (let k = 1; k <= n; k++) {
    const i = (V.seat + k) % n;
    if (!v.occ[i]) {
      v.occ[V.seat] = null;
      v.occ[i] = 'player';
      if (V.seat === 0) v.driver = null;
      if (i === 0) v.driver = 'player';
      V.seat = i;
      V.look = 0;
      uiText();
      emit('vehicle_seat', { vehicle: v, seat: i });
      return i;
    }
  }
  return V.seat;
}

function toggle() {
  if (V.driving) return exitVehicle();
  if (V.off) return false;
  const v = nearest();
  if (v) return enter(v);
  return false;
}

/* ---------- السواقة ---------- */
/* 112: نوع الأرض تحت العربية — رمل/صخر بتبطّأ، أسفلت/خرسانة كاملة السرعة. */
const SURF = { sand: 0.84, rock: 0.72, stone: 0.92, dirt_road: 1.0, asphalt: 1.0, metal: 1.0, wood: 0.95, concrete: 1.0 };
function groundKind() {
  if (V.gkind) return V.gkind;
  /* 112: الأرض الأساسية = أكبر سطح معلّم، مش أول ميش يقع في الطريق.
     الأول كان بياخد أول ميش فيه userData.ground — قطعة معدن صغيرة في الخريطة
     كانت بتخلي الأرض كلها 'metal' (سرعة كاملة) والرمل مبيبطّأش خالص. */
  let k = null, best = 0; const tally = {};
  try {
    V.ctx.scene.traverse((o) => {
      if (!o.isMesh || !o.userData || !o.userData.ground) return;
      const kind = o.userData.kind || 'sand';
      let area = 1;
      try {
        const g = o.geometry;
        if (g && !g.boundingSphere) g.computeBoundingSphere();
        if (g && g.boundingSphere) area = Math.max(1, g.boundingSphere.radius * g.boundingSphere.radius);
      } catch (e) { }
      tally[kind] = (tally[kind] || 0) + area;
      if (tally[kind] > best) { best = tally[kind]; k = kind; }
    });
  } catch (e) { }
  return V.gkind || (V.gkind = k || 'sand');
}
function surfAt(x, z) {
  for (const b of V.ctx.boxes) {
    if (b.h !== undefined && b.h < 0.3) continue;
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    if (Math.abs(dx * c - dz * s) < (b.w || 1) / 2 && Math.abs(dx * s + dz * c) < (b.d || 1) / 2) return b.k || 'stone';
  }
  return groundKind();
}

/* تصادم: كبسولة من ٣ دواير على طول العربية بدل دايرة واحدة.
   دايرة واحدة على عربية طولها ٥.٣ متر كانت بتخلي المقدمة والمؤخرة يدخلوا في الحيطة. */
function collide(v) {
  const ctx = V.ctx;
  const B0 = mapBounds(), LIM = mapLimit();
  const halfLen = v.halfLen || (v.spec.box[1] || 4) / 2;
  const rad = Math.max(0.45, (v.halfWid || 1) * 0.92);
  const offs = [-halfLen * 0.62, 0, halfLen * 0.62];
  const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
  let pushX = 0, pushZ = 0, hit = false, lowHit = 0;

  if (Math.abs(v.x - B0.cx) > LIM) { v.x = clamp(v.x, B0.cx - LIM, B0.cx + LIM); hit = true; }
  if (Math.abs(v.z - B0.cz) > LIM) { v.z = clamp(v.z, B0.cz - LIM, B0.cz + LIM); hit = true; }

  /* 452: الموتوسيكل بيطلع مطبات وحواف أعلى من أي عربية */
  const climb = v.spec.climb || 0.45;
  for (const off of offs) {
    const px = v.x + fx * off, pz = v.z + fz * off;
    for (const b of ctx.boxes) {
      if (b === v.box) continue;
      if (b.h !== undefined && b.h < climb) { lowHit = Math.max(lowHit, b.h); continue; }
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
    if (o === v || o.dead) continue;
    const d = Math.hypot(o.x - v.x, o.z - v.z), min = (o.spec.r || 1) + (v.spec.r || 1) + 0.3;
    if (d > 0.001 && d < min) {
      v.x = o.x + (v.x - o.x) / d * min;
      v.z = o.z + (v.z - o.z) / d * min;
      hit = true;
    }
  }

  /* 109: المطب بيطيّر العربية — حافة واطية بسرعة بتعمل قفزة صغيرة */
  if (lowHit && Math.abs(v.speed) > 5 && !v.air) {
    v.vy = Math.max(v.vy, Math.abs(v.speed) * 0.10 * (0.4 + lowHit));
    v.air = 1;
    v.roll += (Math.random() - 0.5) * 0.18;
  }

  if (hit) {
    const sp = Math.abs(v.speed);
    if (sp > 1.2) {
      v.speed = -Math.sign(v.speed) * Math.min(2.2, sp * 0.2);
      const dmg = clamp(sp * 1.6, 0, 45);
      v.roll += clamp(sp * 0.035, 0, 0.5) * (Math.random() < 0.5 ? -1 : 1);
      emit('vehicle_crash', { vehicle: v, speed: sp, damage: dmg, x: v.x, z: v.z });
      hurtVehicle(v, dmg, 'crash');
      if (V.onCrash) { try { V.onCrash(v, sp, dmg); } catch (e) { } }
    } else v.speed = 0;
  }
  return hit;
}

/* فيزيكس العربية الواحدة — بيستخدمها اللاعب والبوت */
function driveVehicle(v, dt, th, st) {
  const spec = v.spec;
  if (v.dead || v.flipped) { th = 0; st = 0; }
  /* 102: البنزين — لو خلص، مفيش بنزين تفتح */
  const hasFuel = v.fuel > 0.01;
  const thr = hasFuel ? th : Math.min(0, th);
  if (th > 0 && hasFuel) v.fuel = Math.max(0, v.fuel - (0.16 + 0.30 * Math.abs(v.speed) / Math.max(1, spec.max)) * dt);
  else v.fuel = Math.max(0, v.fuel - 0.01 * dt);
  if (!hasFuel && v.speed > 0) { /* العربية بتفصل: بتبطّأ لحد ما تقف */ }

  /* 649: الإصلاح بالتدريج — ٦٪ من الهيكل في الثانية، ولازم تفضل واقف */
  if (v.repairing) {
    if (Math.abs(v.speed) < 2 && v.hp < v.hpMax) {
      const heal = Math.min(v.repairing.left, v.hpMax * 0.06 * dt);
      v.hp = Math.min(v.hpMax, v.hp + heal);
      v.repairing.left -= heal;
      if (v.repairing.left <= 0.01 || v.hp >= v.hpMax) { v.repairing = null; try { emit('vehicle_repair', { vehicle: v, done: true, hp: v.hp }); } catch (e) { } }
    } else v.repairing = null;
  }

  /* 677: كاوتش ضارب — العربية بتسحب ناحية واحدة وبتفقد سرعة */
  const punct = v.tyres ? v.tyres.reduce((n, x) => n + (x ? 1 : 0), 0) : 0;
  const pull = v.tyres ? ((v.tyres[0] || v.tyres[2]) ? -1 : 0) + ((v.tyres[1] || v.tyres[3]) ? 1 : 0) : 0;

  /* 112: الأرض */
  if (!v.surfT || performance.now() > v.surfT) {
    v.surfT = performance.now() + 250;
    const k = surfAt(v.x, v.z);
    v.surf = SURF[k] != null ? SURF[k] : 0.9;
  }

  if (thr > 0) v.speed += spec.acc * v.surf * (punct ? 0.62 : 1) * dt;
  else if (thr < 0) v.speed -= (v.speed > 0.4 ? spec.brake : spec.acc * 0.55) * dt;
  else {
    const drag = 3.2 * dt + Math.abs(v.speed) * 0.35 * dt;
    v.speed -= Math.sign(v.speed) * Math.min(Math.abs(v.speed), drag);
  }
  const vmax = spec.max * v.surf * (punct ? 0.6 : 1);
  v.speed = clamp(v.speed, -6, vmax);

  // دريكسيون + دوران بموديل العجلة (bicycle) مع حد تسارع جانبي
  const smax = spec.smax || 0.55;
  v.steer += (clamp(st, -1, 1) * smax - v.steer) * Math.min(1, dt * (spec.srate || 3));
  if (v.steerW) v.steerW.rotation.z = -v.steer * 2.4;
  /* البرج بيلف مع تصويب اللاعب (نسبةً لهيكل العربية) */
  if (v.turret) {
    const P0 = V.ctx && V.ctx.P;
    let rel = P0 ? P0.yaw - v.yaw : -v.steer;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    v.turret.rotation.y = clamp(rel, -2.4, 2.4);
  }
  const grip = v.air ? 0.25 : 1;
  const raw = (v.speed / Math.max(0.8, spec.wb || 2.4)) * Math.tan(v.steer) * grip;
  const cap = Math.abs(v.speed) > 0.5 ? (spec.glat || 8) / Math.abs(v.speed) : 2.6;
  const yawRate = clamp(raw, -Math.min(2.6, cap), Math.min(2.6, cap));
  v.yaw += yawRate * dt;
  if (pull) v.yaw += pull * 0.30 * dt * clamp(Math.abs(v.speed) / 8, 0, 1);

  /* انزلاق جانبي: على الرمل القبضة الجانبية أقل، فالعربية بتزحلق لبرّه في المنحنى */
  const latNeed = Math.abs(yawRate * v.speed);
  const latMax = (spec.glat || 8) * (v.surf < 0.9 ? 0.55 : 1);
  if (latNeed > latMax && Math.abs(v.speed) > 3 && !v.air) {
    v.slip = (v.slip || 0) - Math.sign(yawRate) * (latNeed - latMax) * dt * 0.9;
  }
  v.slip = (v.slip || 0) * Math.max(0, 1 - dt * (v.surf < 0.9 ? 1.6 : 3.0));
  v.slip = clamp(v.slip || 0, -6, 6);
  v.x += -Math.sin(v.yaw) * v.speed * dt - Math.cos(v.yaw) * v.slip * dt;
  v.z += -Math.cos(v.yaw) * v.speed * dt + Math.sin(v.yaw) * v.slip * dt;
  collide(v);

  /* 109: طيران بسيط — جاذبية وقفزة، وبتبطّأ شوية وانت في الهوا */
  if (v.air || v.y > 0.001) {
    v.vy -= 17 * dt;
    v.y += v.vy * dt;
    if (v.y <= 0) {
      const imp = Math.abs(v.vy);
      v.y = 0; v.vy = 0; v.air = 0;
      if (imp > 3.5) { hurtVehicle(v, clamp(imp * 1.4, 0, 30), 'land'); v.roll += (Math.random() - 0.5) * 0.2; }
    }
  }

  /* 110: ميل الجسم + القلبة */
  const latA = yawRate * v.speed;
  const rollTarget = clamp(-latA * 0.022, -0.30, 0.30);
  v.roll += (rollTarget - v.roll) * Math.min(1, dt * 2.2);
  if (Math.abs(v.roll) > 1.05 && !v.flipped) { v.flipped = true; v.speed *= 0.35; emit('vehicle_flipped', { vehicle: v }); }

  const spdK = clamp(Math.abs(v.speed) / 3.0, 0, 1);
  const dir = Math.sign(v.speed) || 1;
  v.mesh.position.set(v.x, v.y, v.z);
  v.mesh.rotation.set(0, v.yaw, v.flipped ? Math.sign(v.roll) * 1.45 : -v.steer * 0.06 * spdK * dir + v.roll);

  /* wheelspin: على الرمل وانت بتعجّل، العجل بيلف أسرع من العربية */
  const spinK = (thr > 0 && v.surf < 0.9 && !v.air)
    ? 1 + 1.5 * clamp((spec.max * 0.6 - Math.abs(v.speed)) / Math.max(1, spec.max * 0.6), 0, 1)
    : 1;
  for (const w of v.wheels) {
    const front = /fl|fr|front/.test(w.name || '');
    w.userData.spin = (w.userData.spin || 0) + (v.speed * spinK * dt) / (v.spec.wr || 0.4);
    w.rotation.set(w.userData.spin, front ? v.steer * 0.9 : 0, 0, 'YXZ');
  }

  // صندوق التصادم بتاع العربية لازم يمشي معاها (كان بيفضل مكان التوزيع الأول)
  if (v.box) { v.box.x = v.x; v.box.z = v.z; v.box.r = v.yaw; }
  return v;
}

function drive(dt) {
  const v = V.driving, P = V.ctx.P, keys = V.ctx.keys || {};
  if (!v) return;
  if (P.dead) { exitVehicle(true); return; }
  P.ads = 0;
  /* 449: السواقة في الكرسي الأول بس — في أي كرسي تاني بتضرب عادي */
  const isDriver = V.seat === 0 && !v.flipped;
  const inB = V.in || {};
  const fwd = isDriver ? ((keys.KeyW || keys.ArrowUp || inB.gas) ? 1 : 0) : 0;
  const back = isDriver ? ((keys.KeyS || keys.ArrowDown || inB.brake) ? 1 : 0) : 0;
  const left = isDriver ? ((keys.KeyA || keys.ArrowLeft || inB.left) ? 1 : 0) : 0;
  const right = isDriver ? ((keys.KeyD || keys.ArrowRight || inB.right) ? 1 : 0) : 0;

  driveVehicle(v, dt, fwd - back, left - right);

  /* 98/449: اللاعب قاعد على الكرسي — مكانه بيتبع الكرسي مش مركز العربية */
  const [sx, sy, sz] = seatWorld(v, V.seat);
  P.x = sx; P.z = sz; P.y = sy + 0.62; P.grounded = 1; P.vy = 0;
  const dYaw = P.yaw - v.lastYaw;
  V.look = clamp(V.look + dYaw, -1.1, 1.1);
  V.look *= Math.max(0, 1 - dt * 1.6);
  P.yaw = v.yaw + V.look;
  v.lastYaw = P.yaw;

  /* 105: العربية بتموّت اللي في طريقها — بسرعة كافية وبضلفة محسوبة */
  const bots = V.ctx.bots || [];
  const sp = Math.abs(v.speed);
  for (let i = 0; i < bots.length; i++) {
    const b = bots[i];
    if (!b || !b.m || !b.m.visible || b.alive === false) continue;
    const bx = b.m.position.x, bz = b.m.position.z;
    const d = Math.hypot(bx - v.x, bz - v.z), min = v.spec.r + 0.55;
    if (d < min && d > 0.01) {
      const nx = v.x + (bx - v.x) / d * min, nz = v.z + (bz - v.z) / d * min;
      let ok = Math.abs(nx) < 118 && Math.abs(nz) < 118;
      if (ok) for (const bb of V.ctx.boxes) { if (bb === v.box) continue; if (boxPad(bb, nx, nz, 0.4)) { ok = false; break; } }
      if (ok) { b.m.position.x = nx; b.m.position.z = nz; }
      if (sp > 4.5 && !b.veh) {
        const dmg = clamp(sp * 9, 0, 120);
        b.hp -= dmg;
        emit('vehicle_hit_bot', { bot: b, damage: dmg, speed: sp });
        try { emit('hit', { target: b, damage: dmg, point: b.m.position.clone(), head: false }); } catch (e) {}
        if (b.hp <= 0) { b.hp = 0; b.alive = false; b.m.visible = false; emit('vehicle_kill', { bot: b, vehicle: v }); }
        v.speed *= 0.72;
      }
    }
  }
}

/* ================= الضرر والانفجار (100 · 101 · 679 · 826) ================= */
/* ضرر الرصاص على العربية. الأرقام القديمة كانت بأسماء أسلحة مش موجودة في data.js
   (kar98 · akm · beryl · scar · ump · s12k)، فكانت بترجع للافتراضي ١٠ — القناصة كانت
   بتضرب العربية ٥.٥ بس بدل ٢٤.٧. دلوقتي بنشتقها من جدول الأسلحة الحقيقي. */
const SHOT_DMG = { awm: 60, m24: 40, sks: 22, mini14: 20, m416: 14, dp28: 15, m249: 15, s686: 8, vector: 9, tommy: 10 };
function shotDmgToCar(id) {
  const t = SHOT_DMG[id];
  if (t) return t;
  const w = WEAPONS && WEAPONS[id];
  if (w && w.dmg) return Math.max(6, Math.round(w.dmg * 0.45));
  return 10;
}

/* 649: عتاد الميكانيكي — طقم إصلاح بيرجّع ربع الهيكل، والعربية معاها عدد محدود */
function repairVehicle(v) {
  if (!v || v.dead || v.hp >= v.hpMax) return false;
  if (!(v.kits > 0)) return false;
  if (Math.abs(v.speed) >= 2) return false;          /* لازم تكون واقف تقريبًا */
  if (v.repairing) return true;                      /* جلسة شغالة خلاص */
  v.kits--;
  v.repairing = { left: v.hpMax * 0.4 };             /* الطقم بيرجّع ٤٠٪ كحد أقصى، بالتدريج */
  try { emit('vehicle_repair', { vehicle: v, start: true, kits: v.kits }); } catch (e) { }
  uiText();
  return true;
}
function stopRepair(v) { if (v && v.repairing) { v.repairing = null; uiText(); } }
function hurtVehicle(v, dmg, why) {
  if (!v || v.dead || dmg <= 0) return;
  v.hp = Math.max(0, v.hp - dmg);
  if (v.hp <= 0) explodeVehicle(v);
  else emit('vehicle_damage', { vehicle: v, damage: dmg, hp: v.hp, why: why || '' });
}

function explodeVehicle(v) {
  if (v.dead) return;
  v.dead = true;
  v.speed = 0; v.flipped = false; v.roll = 0; v.y = 0;
  if (v.occ) for (let i = 0; i < v.occ.length; i++) {
    const o = v.occ[i];
    if (o && o !== 'player' && o.m) { o.hp = 0; o.alive = false; o.m.visible = false; }
  }
  if (V.driving === v) { try { hurtPlayer(55); } catch (e) { } exitVehicle(true); }
  if (v.bot) { v.bot.veh = null; v.bot = null; }
  v.driver = null; v.bot = null;
  /* 826: بعد الانفجار مفيش ساتر — الصندوق بيتشال من ctx.boxes */
  const bi = V.ctx.boxes.indexOf(v.box);
  if (bi >= 0) V.ctx.boxes.splice(bi, 1);
  /* العربية بتبقى حطام محروق */
  try {
    v.mesh.traverse((o) => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.25); } });
  } catch (e) { }
  for (let i = 0; i < 14; i++) puff(v.x + (Math.random() - .5) * 2.6, 0.6 + Math.random() * 1.4, v.z + (Math.random() - .5) * 2.6, i < 4 ? 'fire' : 'smoke');
  emit('vehicle_explode', { vehicle: v, x: v.x, z: v.z, r: 6.5, damage: 80 });
  boomAt(v.x, v.z, 6.5, 80);
  uiText();
}

/* انفجار عند نقطة — بيأذي اللاعب والبوتات (678 كمان: بيرجّع العربية المقلوبة) */
function boomAt(x, z, r, dmg) {
  const P = V.ctx && V.ctx.P;
  const R = r || 5, D = dmg || 70;
  if (P && !P.dead) {
    const d = Math.hypot(P.x - x, P.z - z);
    if (d < R) { const k = 1 - d / R; try { hurtPlayer(Math.round(D * 0.35 + D * 0.65 * k * k)); } catch (e) { } }
  }
  const bots = (V.ctx && V.ctx.bots) || [];
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible || b.alive === false) continue;
    const d = Math.hypot(b.m.position.x - x, b.m.position.z - z);
    if (d > R) continue;
    const k = 1 - d / R;
    b.hp -= D * k * k;
    if (b.hp <= 0) { b.hp = 0; b.alive = false; b.m.visible = false; }
  }
  for (const v of V.list) {
    if (v.dead) continue;
    const d = Math.hypot(v.x - x, v.z - z);
    if (d > R + 2) continue;
    /* 678: قنبلة تحت العربية المقلوبة بترجعها على عجلها */
    if (v.flipped) { v.flipped = false; v.roll = 0; v.y = 0.2; emit('vehicle_righted', { vehicle: v, by: 'boom' }); }
    if (d < R) hurtVehicle(v, D * (1 - d / R) * 0.8, 'boom');
  }
}

/* 110: زرار قلب العربية */
function rightSelf() {
  const v = V.driving;
  if (!v || !v.flipped) return false;
  v.flipped = false; v.roll = 0; v.y = 0.2; v.speed = 0;
  emit('vehicle_righted', { vehicle: v, by: 'button' });
  uiText();
  return true;
}

/* ---------- دخان وأسود ونار (100) ---------- */
let SMOKE_TEX = null;
function smokeTex() {
  if (SMOKE_TEX) return SMOKE_TEX;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext && c.getContext('2d');
  if (g) {
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  }
  SMOKE_TEX = new THREE.CanvasTexture(c);
  SMOKE_TEX.needsUpdate = true;
  try { SMOKE_TEX.colorSpace = THREE.SRGBColorSpace; } catch (e) { }
  return SMOKE_TEX;
}

function puff(x, y, z, kind) {
  const ctx = V.ctx;
  if (!ctx || !ctx.scene) return null;
  if (!V.smoke) V.smoke = [];
  if (V.smoke.length > 44) return null;
  const fire = kind === 'fire';
  const m = new THREE.SpriteMaterial({ map: smokeTex(), color: fire ? 0xff8a3a : 0x6a6258, transparent: true, opacity: fire ? 0.75 : 0.34, depthWrite: false });
  const sp = new THREE.Sprite(m);
  sp.position.set(x, y, z);
  const s0 = fire ? 0.28 : 0.34;
  sp.scale.set(s0, s0, s0);
  ctx.scene.add(sp);
  V.smoke.push({ sp, t: 0, life: fire ? 0.7 : 2.2 + Math.random() * 1.2, s0, fire });
  return sp;
}

function stepSmoke(dt) {
  const arr = V.smoke;
  if (!arr || !arr.length) return;
  for (let i = arr.length - 1; i >= 0; i--) {
    const p = arr[i];
    p.t += dt;
    const k = p.t / p.life;
    if (k >= 1) { try { V.ctx.scene.remove(p.sp); p.sp.material.dispose(); } catch (e) { } arr.splice(i, 1); continue; }
    p.sp.position.y += dt * (p.fire ? 1.6 : 1.1);
    const s = p.s0 * (1 + k * (p.fire ? 1.4 : 2.6));
    p.sp.scale.set(s, s, s);
    p.sp.material.opacity = (p.fire ? 0.75 : 0.34) * (1 - k);
  }
}

function vehicleFx(v, dt) {
  if (v.dead) return;
  const k = v.hp / v.hpMax;
  if (k > 0.42) return;
  v.smokeT -= dt;
  if (v.smokeT > 0) return;
  v.smokeT = k < 0.2 ? 0.10 : 0.22;
  const ox = (Math.random() - .5) * 1.2, oz = (Math.random() - .5) * 1.2;
  const [wx, wz] = l2w(v.yaw, ox, oz);
  puff(v.x + wx, v.y + v.top * 0.55, v.z + wz, k < 0.2 ? 'fire' : 'smoke');
  if (k < 0.2) puff(v.x + wx, v.y + v.top * 0.8, v.z + wz, 'smoke');
}

/* ================= 104: آثار الكفرات ================= */
const TRK_SEG = 64;
function tracks(v) {
  if (v.trk) return v.trk;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(TRK_SEG * 6 * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setDrawRange(0, 0);
  const mat = new THREE.MeshBasicMaterial({ color: 0x8a7346, transparent: true, opacity: 0.30, depthWrite: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  mesh.visible = false;
  mesh.name = 'veh_tracks';
  /* ٩٧٦: آثار الكفرات ديكال مسطّح شفاف على الأرض — مش بتـرمي ظل. نصف قطره ٢٧م، يعني تحت
     عتبة قاعدة shouldCast (٢×مدى الظل = ٩٠م)، فمحتاج فلاج صريح. ظلها كان بيرسم خطوط داكنة. */
  mesh.userData = { noShadow: true }; mesh.castShadow = false;
  /* كل النقط على (0,0,0) لحد أول مقطع — مستحيل يترسم مثلث كبير */
  geo.setDrawRange(0, 0);
  V.ctx.scene.add(mesh);
  v.trk = { geo, mesh, pos, head: 0, n: 0, last: null };
  return v.trk;
}

function stepTracks(v) {
  const sp = Math.abs(v.speed);
  const tr = v.trk || (sp > 0.8 ? tracks(v) : null);
  if (!tr) return;
  if (sp < 0.4 || v.air || v.y > 0.15) return;
  const rear = -(v.halfLen * 0.55);
  const halfW = (v.halfWid || 1) * 0.78;
  const pts = [l2w(v.yaw, -halfW, rear), l2w(v.yaw, halfW, rear)].map((p) => [v.x + p[0], v.z + p[1]]);
  const last = tr.last;
  if (!last) { tr.last = pts; return; }
  const d = Math.hypot(pts[0][0] - last[0][0], pts[0][1] - last[0][1]);
  if (d < 0.35) return;
  const i = tr.head;
  const P0 = tr.pos;
  for (let s2 = 0; s2 < 2; s2++) {
    const ax = last[s2][0], az = last[s2][1], bx = pts[s2][0], bz = pts[s2][1];
    const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz) || 1;
    const nx = -dz / l * 0.14, nz = dx / l * 0.14;
    const o = (i * 2 + s2) * 18;
    P0[o] = ax + nx; P0[o + 1] = 0.03; P0[o + 2] = az + nz;
    P0[o + 3] = ax - nx; P0[o + 4] = 0.03; P0[o + 5] = az - nz;
    P0[o + 6] = bx + nx; P0[o + 7] = 0.03; P0[o + 8] = bz + nz;
    P0[o + 9] = ax - nx; P0[o + 10] = 0.03; P0[o + 11] = az - nz;
    P0[o + 12] = bx + nx; P0[o + 13] = 0.03; P0[o + 14] = bz + nz;
    P0[o + 15] = bx - nx; P0[o + 16] = 0.03; P0[o + 17] = bz - nz;
  }
  tr.head = (i + 1) % (TRK_SEG / 2);
  tr.n = Math.min(TRK_SEG / 2, tr.n + 1);
  tr.last = pts;
  tr.geo.attributes.position.needsUpdate = true;
  tr.geo.setDrawRange(0, tr.n * 12);
  tr.mesh.visible = tr.n > 0;
}

/* ================= 102: بنزين وجرادل ================= */
function placeCans() {
  const ctx = V.ctx;
  if (!ctx || !ctx.scene || V.cans.length) return;
  const geo = new THREE.BoxGeometry(0.34, 0.46, 0.22);
  const mat = new THREE.MeshLambertMaterial({ color: 0xc9a227 });
  for (const v of V.list) {
    for (let k = 0; k < 2; k++) {
      const [wx, wz] = l2w(v.yaw, 1.6 + k * 0.6, -1.4);
      const m = new THREE.Mesh(geo, mat);
      m.position.set(v.x + wx, 0.24, v.z + wz);
      m.castShadow = true;
      ctx.scene.add(m);
      V.cans.push({ m, x: m.position.x, z: m.position.z, used: false });
    }
  }
}

function stepCans() {
  const P = V.ctx && V.ctx.P;
  if (!P || P.dead || V.driving) return;
  for (const c of V.cans) {
    if (c.used) continue;
    if (Math.hypot(P.x - c.x, P.z - c.z) > 1.9) continue;
    let best = null, bd = 1e9;
    for (const v of V.list) { if (v.dead) continue; const d = Math.hypot(v.x - c.x, v.z - c.z); if (d < 18 && d < bd) { bd = d; best = v; } }
    if (!best || best.fuel >= best.fuelMax - 0.5) continue;
    best.fuel = best.fuelMax;
    c.used = true;
    try { V.ctx.scene.remove(c.m); } catch (e) { }
    emit('vehicle_refuel', { vehicle: best });
    toast(tv('veh_refuel', 'تموين كامل'));
  }
}

function toast(msg) {
  try { const h = V.ctx && V.ctx.toast; if (h) h(msg); } catch (e) { }
}

/* ================= 455 · 794 · 795: تنط على العربية وتقف على سطحها ================= */
function publishFloors() {
  const F = window.__FLOORS || (window.__FLOORS = []);
  for (const v of V.list) {
    if (!v.floor) v.floor = { x: v.x, z: v.z, w: v.box.w * 0.9, d: v.box.d * 0.9, r: v.yaw, y: v.top, veh: true };
    const f = v.floor;
    f.x = v.x; f.z = v.z; f.r = v.yaw; f.y = v.y + v.top;
    f.w = v.box.w * 0.9; f.d = v.box.d * 0.9;
    if (v.dead) { f.w = 0; f.d = 0; }
    if (F.indexOf(f) < 0) F.push(f);
  }
}

function playerOn(v, P) {
  if (!P || P.dead) return false;
  const feet = P.y - (P.crouch ? 1.15 : 1.7);
  return feet >= v.y + v.top - 0.35 && boxPad(v.box, P.x, P.z, 0.35);
}

/* الصندوق بيتشال وانت واقف على السطح، وإلا اللاعب بيتحبس جوّه العربية */
function stepBoxes() {
  const P = V.ctx && V.ctx.P;
  const boxes = V.ctx.boxes || [];
  for (const v of V.list) {
    if (v.dead) continue;
    const on = playerOn(v, P);
    const i = boxes.indexOf(v.box);
    if (on && i >= 0) boxes.splice(i, 1);
    else if (!on && i < 0 && !v.dead) boxes.push(v.box);
  }
}

function mantle(P) {
  if (!P || P.dead || P.grounded) return;
  for (const v of V.list) {
    if (v.dead) continue;
    const top = v.y + v.top;
    const feet = P.y - (P.crouch ? 1.15 : 1.7);
    if (feet < top - 1.25 || feet > top + 0.5) continue;
    if (!boxPad(v.box, P.x, P.z, 0.9)) continue;
    const dx = P.x - v.x, dz = P.z - v.z, c = Math.cos(v.yaw), s = Math.sin(v.yaw);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    const nx = clamp(lx, -v.halfWid * 0.7, v.halfWid * 0.7), nz = clamp(lz, -v.halfLen * 0.7, v.halfLen * 0.7);
    P.x = v.x + nx * c + nz * s;
    P.z = v.z + (-nx * s + nz * c);
    P.y = top + 1.7; P.vy = 0; P.grounded = 1;
    emit('vehicle_mantle', { vehicle: v });
    return;
  }
}

/* ================= 677: الكاوتش بيتضرب بالرصاص ================= */
function puncture(v, name) {
  const i = /fl/.test(name) ? 0 : /fr/.test(name) ? 1 : /rl/.test(name) ? 2 : /rr/.test(name) ? 3 : -1;
  if (i < 0 || v.tyres[i]) return;
  v.tyres[i] = true;
  emit('vehicle_tyre', { vehicle: v, tyre: i });
  toast(tv('veh_tyre', 'كاوتش ضرب'));
}

function registerHitMeshes(v) {
  const arr = V.ctx && V.ctx.worldMeshes;
  if (!arr) return;
  v.hitMeshes = [];
  try {
    v.mesh.traverse((o) => {
      if (!o.isMesh) return;
      o.userData.veh = v;
      v.hitMeshes.push(o);
      arr.push(o);
    });
  } catch (e) { }
}

/* ================= مفاتيح الماتش (538) ================= */
function readPrefs() {
  try {
    const raw = localStorage.getItem('maydan_vehicles_v1');
    const o = raw ? JSON.parse(raw) : {};
    if (o && o.noVehicles) V.off = true;
    if (o && o.autoBots != null) V.autoBots = clamp(o.autoBots | 0, 0, 5);
  } catch (e) { }
  try { if (window.__VEH_OFF) V.off = true; } catch (e) { }
}

function applyOff() {
  for (const v of V.list) {
    v.mesh.visible = !V.off && V.enabled;
    const i = V.ctx.boxes.indexOf(v.box);
    if (V.off && i >= 0) V.ctx.boxes.splice(i, 1);
    if (!V.off && i < 0 && !v.dead) V.ctx.boxes.push(v.box);
  }
  if (V.off && V.driving) exitVehicle(true);
}

/* ---------- البوتات بتسوق ----------
   مصدرين للركوب:
   ١) bots.js بيسيب b.veh على العربية (لو المهندس وصل vehApi) — بنتبنّاه.
   ٢) مفيش تبني: بنركّب بوتات لوحدنا (autoBots، الافتراضي ٢) ونحط b.veh عشان bots.js
      يعرف إنه راكب (وبيسيب العربية لو مات أو شاف عدو). */
function botWaypoint(v) {
  const LIM = mapLimit() * 0.85;
  for (let i = 0; i < 20; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 12 + Math.random() * 70;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!inMap(x, z) || Math.abs(x) > LIM || Math.abs(z) > LIM) continue;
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

  /* 98: راكبين — الباقي بيتقعد في الكراسي الفاضية (حتى لو اللاعب هو السواق) */
  for (const v of V.list) {
    if (v.dead) continue;
    if (!v.occ) v.occ = seats(v).map(() => null);
    /* كرسي السواق بيتزامن مع اللي بيسوق فعلاً (بوت أو اللاعب) */
    if (v.bot) v.occ[0] = v.bot;
    else if (v.occ[0] && v.occ[0] !== 'player') v.occ[0] = null;
    for (let i = 0; i < v.occ.length; i++) {
      const o = v.occ[i];
      if (o && o !== 'player' && (!o.alive || !o.m || (o.m.visible === false && !(o.m.userData && o.m.userData.paxHidden)))) {
        if (o && o.m) { o.m.visible = true; if (o.m.userData) o.m.userData.paxHidden = false; }
        v.occ[i] = null; if (o) o.veh = null;
      }
    }
    const want = Math.min(v.occ.length - 1, v.paxMax != null ? v.paxMax : 3);
    for (let i = 1; i <= want; i++) {
      if (v.occ[i]) continue;
      if (Math.random() > 0.02) continue;
      const b2 = bots.find((o) => o && o.alive && o.m && o.m.visible && !o.veh &&
        Math.hypot(o.m.position.x - v.x, o.m.position.z - v.z) < 9);
      if (!b2) continue;
      v.occ[i] = b2; b2.veh = v; b2.vehSeat = i;
      emit('vehicle_board', { vehicle: v, bot: b2, seat: i });
    }
    /* الراكب بيبان على القريب بس (٤٠ متر) — الراكب البعيد تكلفة على الفاضي */
    const pl = V.ctx.P || { x: 0, z: 0 };
    const far = Math.hypot(v.x - pl.x, v.z - pl.z) > 40;
    for (let i = 1; i < v.occ.length; i++) {
      const b3 = v.occ[i];
      if (!b3 || b3 === 'player' || !b3.m) continue;
      b3.m.userData = b3.m.userData || {};
      if (far) {
        if (b3.m.visible) { b3.m.visible = false; b3.m.userData.paxHidden = true; }
        continue;
      }
      if (b3.m.userData.paxHidden) { b3.m.visible = true; b3.m.userData.paxHidden = false; }
      if (!b3.m.position || typeof b3.m.position.set !== 'function') continue;
      const [px, py, pz] = seatWorld(v, i);
      b3.m.position.set(px, py - 0.42, pz);
      b3.m.rotation.y = v.yaw + Math.PI;
      b3.x = px; b3.z = pz;
    }
  }
}

/* ---------- الكاميرا ---------- */
/* دركسيون من جوه الكابينة (viewmodel): بيتعلّق في الكاميرا نفسها زي موديل السلاح،
   فبيتحرك معاها وبيبين بس لما تكون سايق وفي وضع FPS وجوّه عربية مش موتوسيكل. */
function ensureWheel(cam) {
  if (!V.wheelGrp) {
    const outer = new THREE.Group();
    outer.name = 'veh_wheel_vm';
    const inner = new THREE.Group();
    const dark = new THREE.MeshLambertMaterial({ color: 0x33333a, emissive: 0x121216 });
    inner.add(new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.024, 8, 20), dark));
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.05, 10), new THREE.MeshLambertMaterial({ color: 0x5a5a64, emissive: 0x141418 }));
    hub.rotation.x = Math.PI / 2;
    inner.add(hub);
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.026, 0.02), new THREE.MeshLambertMaterial({ color: 0x44444e, emissive: 0x111114 }));
      sp.rotation.z = (i * Math.PI) / 3;
      inner.add(sp);
    }
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.30, 8), new THREE.MeshLambertMaterial({ color: 0x3a3a44, emissive: 0x101014 }));
    col.rotation.x = Math.PI / 2;
    col.position.set(0, -0.01, -0.18);
    inner.add(col);
    outer.add(inner);
    outer.position.set(0, -0.20, -0.44);
    outer.rotation.x = -0.30;
    outer.visible = false;
    V.wheelGrp = outer;
    V.wheelSpin = inner;
  }
  if (V.wheelGrp.parent !== cam) cam.add(V.wheelGrp);
  return V.wheelGrp;
}
const _ray = new THREE.Raycaster();
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
function driveCam(dt) {
  const v = V.driving, cam = V.ctx.camera;
  if (!v || !cam) { if (V.wheelGrp) V.wheelGrp.visible = false; return; }
  const wm3d = ensureWheel(cam);
  wm3d.visible = false;
  const P = V.ctx.P;
  const yaw = v.yaw + V.look;
  const sd = seats(v)[V.seat] || null;
  if (VIEW() === 'fps') {
    /* الكاميرا من عين الكرسي اللي إنت قاعد عليه */
    const eye = (V.seat === 0 && v.spec.eye) ? v.spec.eye : [sd ? sd.pos[0] : 0, (sd ? sd.pos[1] : 1.1) + 0.72, sd ? sd.pos[2] : 0];
    const [ex, ez] = l2w(v.yaw, eye[0], eye[2]);
    cam.position.set(v.x + ex, v.y + eye[1] - 0.05, v.z + ez);
    cam.rotation.set(clamp(P.pitch, -1.2, 1.2), yaw, 0, 'YXZ');
    V.cam.ok = false;
    /* طارة الدركسيون قدام السواق في العربية بس، وبتلف مع الدريكسيون */
    if (V.seat === 0 && !v.spec.bike) {
      wm3d.visible = true;
      /* حجم الدركسيون ٣٥٪ من عرض الشاشة بالظبط — محسوب من مصفوفة الإسقاط نفسها
         (مش من aspect الشاشة)، فبيظبط على أي مقاس تليفون. */
      const D = 0.44, HALF = 0.18;
      const m0 = (cam.projectionMatrix && cam.projectionMatrix.elements[0]) || 1.4;
      const m5 = (cam.projectionMatrix && cam.projectionMatrix.elements[5]) || 1.4;
      const sc = clamp((0.35 * D) / (HALF * m0), 0.06, 2.2);
      wm3d.scale.setScalar(sc);
      /* مركزه بحيث قاعه يفضل فوق حرف الشاشة */
      const halfHNdc = 0.35 * (m5 / m0);
      const cy = Math.max(-0.45, -0.92 + halfHNdc);
      wm3d.position.set(0, (cy * D) / m5, -D);
      V.wheelSpin.rotation.z = -v.steer * 2.4;
    }
  } else {
    const dist = v.spec.camD;
    const cy0 = v.spec.camH + clamp(P.pitch, -1, 1) * 2.2;
    let cx = v.x + Math.sin(yaw) * dist;
    let cz = v.z + Math.cos(yaw) * dist;
    let cy = v.y + cy0;
    try {
      /* عربيتنا نفسها مش ساتر للكاميرا — ميشاتها بقت في worldMeshes عشان الرصاص */
      const wm = V.ctx.worldMeshes || [];
      const list = wm.filter((m) => !(m.userData && m.userData.veh === v));
      _ray.set(_a.set(v.x, v.y + 1.35, v.z), _b.set(cx - v.x, cy - (v.y + 1.35), cz - v.z).normalize());
      const hit = _ray.intersectObjects(list, false)[0];
      if (hit && hit.distance < dist + 0.5) {
        const k = Math.max(0.28, (hit.distance - 0.35) / (dist + 0.5));
        cx = v.x + (cx - v.x) * k; cy = (v.y + 1.35) + (cy - (v.y + 1.35)) * k; cz = v.z + (cz - v.z) * k;
      }
    } catch (e) {}
    /* 97: الكاميرا بتلحق بتأخير — إحساس بالوزن والتسارع مش كاميرا ملزوقة */
    const lag = Math.min(1, (dt || 0.016) * 6.5);
    if (!V.cam.ok) { V.cam.x = cx; V.cam.y = cy; V.cam.z = cz; V.cam.ok = true; }
    else {
      V.cam.x += (cx - V.cam.x) * lag;
      V.cam.y += (cy - V.cam.y) * lag;
      V.cam.z += (cz - V.cam.z) * lag;
    }
    cam.position.set(V.cam.x, V.cam.y, V.cam.z);
    cam.lookAt(v.x, v.y + 1.25, v.z);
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
  /* عقود فريق الخرايط: لازم يكونوا على الكائن المسجّل (registry.get('vehicles')), مش ESM export بس */
  parkedCarMesh: (x, z, ry) => parkedCarMesh(x, z, ry),
  parkedCarsMesh: (list) => parkedCarsMesh(list),
  init(ctx) {
    V.ctx = ctx || {};
    readPrefs();
    buildUI();
    loadAll().catch((e) => { V.err = String((e && e.message) || e); });
    try {
      window.addEventListener('keydown', (e) => {
        if ((e.code === 'KeyF' || e.code === 'KeyE') && toggle()) e.preventDefault();
        if (e.code === 'KeyC' && V.driving) { switchSeat(); e.preventDefault(); }
        if (e.code === 'KeyG' && V.driving && V.driving.flipped) { rightSelf(); e.preventDefault(); }
      });
    } catch (e) {}
    /* 883: الضرب من جوّه العربية بيأذي الركاب — من غير إحداثيات جديدة، بيسمع player_shot */
    on('player_shot', (d) => {
      try {
        const v = V.driving;
        if (!v || V.seat !== 0 || v.dead || v.spec.bike) return;
        let hurt = 0;
        for (let i = 0; i < v.occ.length; i++) {
          const o = v.occ[i];
          if (!o || o === 'player' || !o.hp || o.hp <= 0) continue;
          o.hp = Math.max(0, o.hp - 5);
          hurt++;
          if (o.hp === 0) { o.alive = false; if (o.m) o.m.visible = false; }
        }
        if (hurt) {
          v.bump = (v.bump || 0) + 1;
          emit('vehicle_damage', { vehicle: v, damage: 5 * hurt, hp: v.hp, why: 'muzzle' });
        }
      } catch (e) { }
    });
    /* 677/826: الرصاص بيوقف على العربية وبيأذيها، والكاوتش بيتضرب */
    on('shot', (d) => {
      try {
        const o = d && d.hit && d.hit.object;
        const v = o && o.userData && o.userData.veh;
        if (!v) return;
        const dmg = shotDmgToCar(d.weapon);
        hurtVehicle(v, dmg * 0.55, 'bullet');
        if (/^wheel_/.test(o.name || '')) puncture(v, o.name);
      } catch (e) {}
    });
    /* 678: انفجار قريب بيرجّع العربية المقلوبة (من أي وحدة بتضرب EV.HIT بضرر كبير) */
    on('hit', (d) => {
      try {
        if (!d || !d.point || d.damage < 28) return;
        boomAt(d.point.x, d.point.z, 5.5, 0);
      } catch (e) {}
    });
    window.__VEH = {
      ready: () => V.ready,
      /* 99: موديول الأسلحة يسأل قبل ما يضرب — راجع fireRule */
      fireRule: (weaponId) => fireRule(weaponId),
      /* تشخيص: ضبط البنزين مباشرة عشان نفصل الفيزيكس عن توصيل الإدخال */
      gas: (on) => { V.in.gas = on ? 1 : 0; return V.in.gas; },
      /* تشخيص: صناديق التصادم اللي الموديول شايفها (للتصادم/التخطي) */
      /* تشخيص: حدود الخريطة اللي الموديول شايفها ومن فين اتقاست */
      bounds: () => { MAPB = null; const b = mapBounds(); return { cx: +b.cx.toFixed(0), cz: +b.cz.toFixed(0), R: +b.R.toFixed(1), src: b.src, n: b.n, lim: +mapLimit().toFixed(0) }; },
      boxes: () => (V.ctx.boxes || []).map((b) => ({ x: b.x, z: b.z, w: b.w, d: b.d, r: b.r || 0 })),
      /* كم مرة فريق الخرايط نادى عقود المركونة (إثبات التوصيل) */
      parkedStats: () => Object.assign({ calls: 0, inst: 0, single: 0, pts: [] }, V.paxStat || {}),
      /* تشخيص: حط عربية مركونة في مكان محدد قدام اللاعب (للفحص البصري) */
      spawnParkedAt: (x, z, ry) => {
        try {
          const m = parkedCarsMesh([{ x, z, ry: ry || 0 }]);
          if (!m) return { ok: false, why: 'null' };
          V.ctx.scene.add(m);
          const col = m.geometry && m.geometry.attributes && m.geometry.attributes.color;
          return {
            ok: true, parent: !!m.parent, inScene: V.ctx.scene.children.indexOf(m) >= 0,
            visible: m.visible, count: m.count, frustumCulled: m.frustumCulled,
            verts: m.geometry && m.geometry.attributes.position ? m.geometry.attributes.position.count : 0,
            hasColor: !!col, matVC: !!(m.material && m.material.vertexColors),
            instColor: !!m.instanceColor, y: m.position.y, sceneKids: V.ctx.scene.children.length,
            matrix: (() => { try { const mm = new THREE.Matrix4(); m.getMatrixAt(0, mm); return mm.elements.map((n) => +n.toFixed(2)); } catch (e) { return String(e.message); } })(),
            bbox: (() => { try { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z].map((n) => +n.toFixed(2)); } catch (e) { return String(e.message); } })(),
            nan: (() => { try { const a = m.geometry.attributes.position.array; for (let i = 0; i < a.length; i++) if (!isFinite(a[i])) return true; return false; } catch (e) { return 'err'; } })(),
          };
        } catch (e) { return { ok: false, why: String(e && e.message) }; }
      },
      state: () => ({
        ready: V.ready, err: V.err, placed: V.placed, src: V.src, off: V.off,
        bounds: mapBounds(), nearAt: V.nearAt || null,
        driving: V.driving ? V.driving.spec.ar : null,
        seat: V.seat, seats: V.driving ? seats(V.driving).length : 0,
        cam: { x: +V.cam.x.toFixed(2), y: +V.cam.y.toFixed(2), z: +V.cam.z.toFixed(2) },
        list: V.list.map((v) => ({
          ar: v.spec.ar, x: +v.x.toFixed(1), z: +v.z.toFixed(1), yaw: +v.yaw.toFixed(2),
          speed: +v.speed.toFixed(2), moved: v.moved,
          inBox: V.ctx.boxes.some((b) => b !== v.box && boxPad(b, v.x, v.z, 0.4)),
          hp: Math.round(v.hp), hpMax: v.hpMax, fuel: +v.fuel.toFixed(1),
          dead: !!v.dead, flipped: !!v.flipped, y: +v.y.toFixed(2), roll: +v.roll.toFixed(2),
          tyres: (v.tyres || []).map((x) => !!x), occ: (v.occ || []).map((o) => (o === 'player' ? 'player' : o ? (o.name || 'bot') : null)),
          surf: +v.surf.toFixed(2), boxIn: V.ctx.boxes.indexOf(v.box) >= 0,
        })),
        P: { x: +V.ctx.P.x.toFixed(2), z: +V.ctx.P.z.toFixed(2), y: +V.ctx.P.y.toFixed(2), yaw: +V.ctx.P.yaw.toFixed(2) },
        btn: V.ui && V.ui.btn ? V.ui.btn.style.display + ':' + V.ui.btn.textContent : null,
        view: VIEW(),
        bots: V.list.filter((v) => v.bot).map((v) => ({ ar: v.spec.ar, bot: (v.bot && v.bot.name) || 'بوت' })),
        autoBots: V.autoBots,
        cans: V.cans.filter((c) => !c.used).length,
        tracks: V.list.filter((v) => v.trk && v.trk.mesh.visible).length,
        smoke: (V.smoke || []).length,
      }),
      setAutoBots: (n) => { V.autoBots = n | 0; return V.autoBots; },
      crashHook: (fn) => { V.onCrash = fn || null; },
      enter: (i) => enter(V.list[i | 0]),
      exit: () => exitVehicle(),
      toggle: () => toggle(),
      near: () => { const n = nearest(); return n ? n.spec.ar : null; },
      seat: (i) => (V.driving ? enter(V.driving, i | 0) : false),
      switchSeat: () => switchSeat(),
      right: () => rightSelf(),
      hurt: (i, d) => { const v = V.list[i | 0]; if (!v) return false; hurtVehicle(v, d || 200, 'test'); return !!v.dead; },
      fuel: (i, f) => { const v = V.list[i | 0]; if (!v) return -1; v.fuel = f == null ? v.fuelMax : f; return v.fuel; },
      boom: (x, z, r, d) => { boomAt(x, z, r || 5, d == null ? 0 : d); return true; },
      setOff: (b) => { V.off = !!b; applyOff(); uiText(); return V.off; },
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
    ensureNearPlayer();
    recheckBounds(now || 0);
    if (!V.enabled || V.off) { if (V.driving) exitVehicle(true); return; }
    if (V.list.length && ctx.boxes.indexOf(V.list[0].box) < 0 && !playerOn(V.list[0], ctx.P)) {
      if (V.driving) exitVehicle(true);
      placeAll();
    }
    if (V.driving) drive(dt);
    botStep(dt);
    driveCam(dt);
    for (const v of V.list) { stepTracks(v); vehicleFx(v, dt); }
    stepSmoke(dt);
    publishFloors();
    stepBoxes();
    stepCans();
    if (ctx.P) mantle(ctx.P);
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
export const __test = { V, SPEC, PROC, buildSpots, mapBounds, mapLimit, inMap, ensureNearPlayer, recheckBounds, ensureWheel, driveCam, repaintVehicle, paintOfPlayer, fireRule, repairVehicle, stopRepair, placeParked, parkedCarMesh, parkedCarsMesh, addSteeringWheel, addDetailKit, addVehicle, buildModel, driveVehicle, collide, botStep, placeAll, applyManifest,
  seats, freeSeat, enter, exitVehicle, switchSeat, hurtVehicle, explodeVehicle, boomAt, rightSelf,
  shotDmgToCar, puncture, stepTracks, publishFloors, playerOn, stepBoxes, mantle, placeCans, stepCans, surfAt, seatWorld, nearest,
  parkedCarMesh };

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
