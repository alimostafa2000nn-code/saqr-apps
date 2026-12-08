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
import { mtnRing } from './mtnring.js';
import { groundLook, isSahaMap, isSahaExact, mtnLookFor, midDunesFor, mapIdFromGlobals, groundMeshMatches, SAHA_OVERLAY } from './mapterrain.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register, registry } from '../shared.js';
import { mapFor, SHELL_OWNS, shellOwns, dressLateMeshes } from './world.js';
import { sandGround } from './grounddetail.js';
import { crateGeometry, barrelGeometry } from './propgeo.js';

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

/* ٩٢٩: الخريطة اللي اتحمّلت فعلاً هي المصدر، مش اختيار المنيو في localStorage.
   world.js بيكتب __MAPLOADED جوه loadMapInto، قبل أي حاجة تانية. قبل كده كان بيقرا
   localStorage بس، وبعد ٩٢٧ بقى يرجع null لو مفيش اختيار محفوظ — والنتيجة إن loadAndBuild
   كان بيعمل fetch على assets/maps/null.json، ياخد ٤٠٤، يرجع ٠، وworldart مايتبنيش خالص
   (built false، لا بروبس ولا مناطق ولا POI) على أي جهاز مامعاهوش خريطة محفوظة. */
export function mapIdNow() {
  try {
    const m = (typeof window !== 'undefined') ? window.__MAPLOADED : null;
    if (m && typeof m.id === 'string' && /^map_/.test(m.id)) return m.id;
  } catch (e) {}
  try {
    const j = JSON.parse(localStorage.getItem(CFG) || '{}');
    if (typeof j.map === 'string' && /^map_/.test(j.map)) return j.map;
  } catch (e) {}
  /* ٩٢٧: كان بيرجع 'map_arena_yard' — اسم خريطة كـfallback بيقرا كأنه قياس. مفيش حاجة = null. */
  return null;
}

// ---------- تعريف مجموعات البروبس ----------
// ٨٧٣: زجاج واحد للاتنين. كان فيه نظامين اتعملوا في وقتين مختلفين:
// worldart شباك 0x2A3A4A معتم + ضوء ذاتي 0x39434F بكامل قوته (ولما الشمس وراه = خرم أسود)،
// وinteriors 0xbfe2ee بـ٣٢٪ شفافية (بقعة أزرق مسطح). فارق لمعان الأساس ٤٫٥×.
// الأرقام دي لازم تطابق GLASS في interiors.js — فيه تست بيحرس التطابق.
export const GLASS = { base: 0x8FA9B8, opacity: 0.55, emissive: 0x22303A, emissiveI: 0.35 };
function newSet(name, geo, color, opt) {
  const s = { name, geo, color, items: [], cast: true, recv: true };
  Object.assign(s, opt || {});
  S.sets[name] = s;
  return s;
}
// ٨٧٨: تنويع لون الشباك. كل الشبابيك كانت بنفس اللون بالظبط فبتقرا كألواح مسطحة.
// تسلسل النسبة الذهبية (٠٫٦١٨) مش هاش على الموضع: بيضمن إن **الجيران دايماً مختلفين**
// (الفرق بين أي شباكين متتاليين ≥ ٠٫٧ من المدى)، مش مجرد تفاوت عشوائي ممكن يجيب جارين متطابقين.
let _winSeq = 0;
function winTint(seq) {
  const u = ((seq * 0.6180339887) % 1) * 2 - 1;
  const c = new THREE.Color();
  const cl = (v) => Math.max(0, Math.min(1, v));
  c.setRGB(cl(0.88 + u * 0.12), cl(0.92 + u * 0.08), cl(0.96 - u * 0.10));
  return c;
}
/* ٨٩٩: لوح سور واحد بمحور عشوائي كان بيقف لوحده في نص الشارع. الصف القصير (٢–٣ ألواح) بيلزق
   على الأرض بنفس حساب ٨٩٦: قاعدة اللوح = 0.475×sy − 0.05، والتباعد 2.2×0.96 = 2.112م. */
function fenceRun(x, z, ry, n) {
  const len = n || 2;
  for (let k = 0; k < len; k++) {
    put(S.sets.fence, x + Math.cos(ry) * k * 2.112, 0.475 - 0.05, z + Math.sin(ry) * k * 2.112, ry);
  }
}
function put(s, x, y, z, ry, sx, sy, sz, col, rx) {
  /* ٩٤٤: خريطة تقدر تطلب استثناء نوع من النثر عبر meta.scatter_off (مثال: ["rock"]).
     المفتاح مش موجود = السلوك القديم بالحرف، فالبلدة والوادي ما اتغيروش. */
  if (S.off && s && s.name && S.off.has(s.name)) return;
  let ax = sx == null ? 1 : sx, ay = sy == null ? 1 : sy, az = sz == null ? 1 : sz;
  // ٧٥٣: تاج الشجر كان بيتسحق من الاستدعاء نفسه — sx ١.٨–٣.٢ وsy ٠.٧–١.١٥،
  // يعني ارتفاعه تلت عرضه. القاعدة: ارتفاع التاج ≥ عرضه. فبنصغّر العرض ونرفع الارتفاع.
  if (S.sets.acaciaCrown && s === S.sets.acaciaCrown) { ax *= 0.62; az *= 0.62; ay = Math.max(ay, ax * 1.05); }
  s.items.push({ x, y, z, ry: ry || 0, rx: rx || 0, sx: ax, sy: ay, sz: az, col: col == null ? 0xffffff : col });
}

// ٩٣٩: كل شجرة بلون وميل مختلفين — نفس الميل للجذع والتاج عشان ميبقوش مايلين في اتجاهين.
const TREE_COLS = [0x6f8f4a, 0x5d7c3e, 0x7d9a55, 0x4f6b36];
function treeLook(x, z) {
  // ٩٣٩: من موضع الشجرة مش من R المشترك — عشان ما نزحلقش سلسلة العشوائية بتاعة كل البروبس
  // (ده كان هيغيّر توزيع البلدة كلها).
  const h = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
  const h2 = Math.abs(Math.sin(x * 39.3467 + z * 11.135) * 24634.6345) % 1;
  return { col: TREE_COLS[(h * TREE_COLS.length) | 0], lean: (h2 - 0.5) * 0.14 };
}

/* ٩١٢: خطة واجهة البيت كدالة نقية — تتختبر من غير مشهد ولا كانفس.
   العناصر اللي في SHELL_OWNS (شبابيك، باب، أعمدة أركان، والسقف/الجمالون) interiors بيبنيها
   على نفس المستطيل وبنفس الارتفاع، فباس الواجهة مايعيدهاش. النتيجة على بيت بلدة: خطة فاضية.
   ترتيب نداءات R() متسلسل زي الأول بالحرف (الميل، البروز، اتجاه التاج الأول)، فالجمالون
   بيطلع بنفس الميل والبروز اللي كان بيطلع بيهم قبل التغيير — البصمة البصرية للبلدة ما اتغيرتش. */
export function facadePlanFor(b, ownsFn) {
  const out = [];
  if (!b || b.flatRoof) return out;
  // ٩١٣: قاعدة الملكية واحدة — shellOwns من world.js. الـownsFn للتختبر بس عشان يثبت
  // إن الكود حيّ وإن اللي بيشيل العنصر هو العقد مش حذف سطور.
  // ٩١٥: العقد مشروط بوجود الهيكل فعلاً. بيت interiors مابنتلوش هيكل (لسه، أو فشل) لازم
  // يرجع له شبابيكه وبابه — مفيش إزالة قبل ما البديل يبقى موجود.
  const owns = ownsFn || ((set) => !!(b.dressed && shellOwns(set)));
  const add = (set, x, y, z, ry, sx, sy, sz) => {
    if (owns(set)) return;
    out.push({ set, x, y, z, ry: ry || 0, sx, sy, sz });
  };
  const c = Math.cos(b.r || 0), sn = Math.sin(b.r || 0);
  const toW = (lx, lz) => [b.x + lx * c + lz * sn, b.z - lx * sn + lz * c];
  const along = Math.max(b.w, b.d), across = Math.min(b.w, b.d);
  const bs = ((typeof b.seed === 'number' ? b.seed : 0) ^ Math.round((b.x || 0) * 13.7)
    ^ Math.round((b.z || 0) * 7.3) ^ Math.round((b.w || 0) * 31) ^ Math.round((b.d || 0) * 17)) >>> 0;
  const R = rngOf(bs || 1);
  let rot = (b.r || 0) + (b.d > b.w ? Math.PI / 2 : 0);
  const pitch = 0.72 + 0.55 * R();       // ٠٫٧٢..١٫٢٧ من ارتفاع الجمالون الأصلي
  const over = 0.55 + 1.35 * R();        // بروز ٠٫٥٥..١٫٩م
  if (R() < 0.34) rot += Math.PI / 2;    // بعض البيوت تاجها بالاتجاه التاني
  add('roofGable', b.x, b.h, b.z, rot, along + over, (across * 0.55 + 0.9) * pitch, across + over);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const [px, pz] = toW(sx * (b.w / 2 + 0.18), sz * (b.d / 2 + 0.18));
    const ph = Math.max(0.5, b.h - 0.35);
    add('post', px, ph / 2, pz, 0, 0.24, ph, 0.24);
  }
  const sides = [[b.w / 2 + 0.06, 0], [-(b.w / 2 + 0.06), Math.PI], [0, b.d / 2 + 0.06], [0, -(b.d / 2 + 0.06)]];
  const dSide = Math.min(3, Math.floor(R() * 4));
  for (let si = 0; si < sides.length; si++) {
    const off = sides[si];
    const isLong = si < 2 ? b.d : b.w;
    let n = Math.max(1, Math.min(3, Math.round(isLong / 3.2)));
    if (isLong > 7 && R() < 0.5) n = Math.min(3, n + 1);
    const dIdx = (si === dSide) ? Math.floor(R() * n) : -1;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n - 0.5;
      const lx = si < 2 ? off[0] : t * b.w;
      const lz = si < 2 ? t * b.d : off[1];
      const [wx, wz] = toW(lx, lz);
      const yawW = (b.r || 0) + (si < 2 ? Math.PI / 2 : 0);
      if (i === dIdx) { add('doorWood', wx, 1.05, wz, yawW, 1.0, 2.1, 1); continue; }
      if (R() < 0.18) continue;
      const ws = 0.92 + 0.22 * R();
      add('winFrame', wx, b.h * (0.52 + 0.10 * R()), wz, yawW, 1.05 * ws, 1.15 * ws, 1);
    }
  }
  return out;
}

// ٧٥٢: mergeGeometries بيفشل لو خلطت indexed مع non-indexed (icosahedron مش مفهرس،
// الـcylinder مفهرس). فبنوحّد الكل على non-indexed الأول، وبنصوّت لو الدمج فشل.
function mergeParts(parts, tag) {
  const flat = parts.map(g => (g.index ? g.toNonIndexed() : g));
  const merged = mergeGeometries(flat, false);
  if (!merged) { console.warn('[worldart] merge failed: ' + tag); return parts[0]; }
  for (const g of flat) if (g !== merged && parts.indexOf(g) < 0) g.dispose();
  for (const g of parts) if (g !== merged && flat.indexOf(g) < 0) g.dispose();
  return merged;
}

// ٧٤٥: الشجر كان icosahedron واحد = كرة خضرا على عصاية. دلوقتي تاج متعدد الكتل + فروع
// في جيومتري واحد مدموج، فبيفضل InstancedMesh ونفس عدد الـdraw calls.
function blobGeo(r, dx, dy, dz, sq) {
  const g = new THREE.IcosahedronGeometry(r, 0);
  g.scale(1, sq == null ? 0.72 : sq, 1);
  g.translate(dx, dy, dz);
  return g;
}
function branchGeo(len, r0, r1, yaw, tilt) {
  const g = new THREE.CylinderGeometry(r0, r1, len, 5, 1, true);
  g.translate(0, len / 2, 0);
  g.rotateZ(tilt);
  g.rotateY(yaw);
  return g;
}
// ٨٠٣: التاج كان ٣ كتل icosahedron = «مكعبات». بقى ٤ مستويات متقاطعة بملمس ورق شجر شفاف
let LEAF_TEX = null;
function leafTexture() {
  if (LEAF_TEX) return LEAF_TEX;
  const N = 256;
  const cv = document.createElement('canvas'); cv.width = cv.height = N;
  const x = cv.getContext('2d');
  x.clearRect(0, 0, N, N);
  const rnd = rngOf(5521);
  const greens = ['#3f5a26', '#4c6b2c', '#5c7d36', '#2f4720', '#6b8f3f'];
  for (let i = 0; i < 150; i++) {
    const a = rnd() * 6.283, r = Math.pow(rnd(), 0.6) * N * 0.47;
    const px = N / 2 + Math.cos(a) * r, py = N / 2 + Math.sin(a) * r * 0.9;
    x.save(); x.translate(px, py); x.rotate(rnd() * 6.283);
    x.fillStyle = greens[(rnd() * greens.length) | 0];
    x.globalAlpha = 0.85 + rnd() * 0.15;
    x.beginPath(); x.ellipse(0, 0, 5 + rnd() * 9, 3 + rnd() * 5, 0, 0, 6.283); x.fill();
    x.restore();
  }
  const t = new THREE.CanvasTexture(cv);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  LEAF_TEX = t;
  return t;
}
function acaciaCrownGeo() {
  /* ٩٣٩: التاج كان ٤ مستويات PlaneGeometry(2,2) متقاطعة — في الفريم بتقرا كروت خضرا مسطحة.
     بقى ٦ كتل icosahedron متداخلة بأحجام وإزاحات غير متماثلة، بنفس ملمس الورق (leaf:true)
     فبيبان كثيف ومبقع ومتطبّق مش شريحة. التكلفة: ٦ × ٢٠ = ١٢٠ مثلث للشجرة (كان ٨). */
  const parts = [
    blobGeo(0.60, 0.00, 0.14, 0.00, 0.95),
    blobGeo(0.50, 0.34, 0.34, -0.14, 0.90),
    blobGeo(0.45, -0.30, 0.28, 0.18, 0.90),
    blobGeo(0.40, 0.06, 0.56, -0.30, 0.85),
    blobGeo(0.34, -0.16, 0.74, 0.22, 0.85),
    blobGeo(0.29, 0.30, 0.82, 0.10, 0.85),
  ];
  parts.forEach((g, i) => { g.rotateY(i * 0.7); g.rotateZ((i % 2 ? 1 : -1) * 0.05); });
  return mergeParts(parts, 'acaciaCrown');
}
function acaciaCrownGeoOld() {
  // ٧٤٧: ٣ كتل فوق بعض بمقاس متناقص — ارتفاع التاج ≥ عرضه، وممنوع scale.y < scale.x
  const parts = [
    blobGeo(0.86, 0.00, -0.10, 0.00, 1.00),
    blobGeo(0.64, 0.16, 0.72, -0.12, 1.00),
    blobGeo(0.44, -0.10, 1.34, 0.08, 1.00),
  ];
  // دوران عشوائي بسيط (٥–١٥°) لكل كتلة عشان تبان عضوية
  parts[0].rotateY(0.09);
  parts[1].rotateY(-0.14); parts[1].rotateX(0.07);
  parts[2].rotateY(0.20); parts[2].rotateZ(-0.10);
  const branches = [
    branchGeo(0.95, 0.06, 0.11, 0.6, 0.42),
    branchGeo(0.86, 0.05, 0.10, 2.7, 0.55),
    branchGeo(0.78, 0.05, 0.09, 4.6, 0.36),
  ];
  const all = parts.concat(branches);
  return mergeParts(all, 'acaciaCrown');
}
// ٨٠٥: سقف جمالون — منشور مثلث، الحرف على المحور X، قاعدة ١×١ وارتفاع ١
function gableGeo() {
  const P = [], U = [], I = [];
  const V = [
    [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5],
    [-0.5, 1, 0], [0.5, 1, 0],
  ];
  const quad = (a, b, c, d) => { const n = P.length / 3; [a, b, c, d].forEach(v => P.push(v[0], v[1], v[2])); U.push(0,0, 1,0, 1,1, 0,1); I.push(n, n+1, n+2, n, n+2, n+3); };
  const tri = (a, b, c) => { const n = P.length / 3; [a, b, c].forEach(v => P.push(v[0], v[1], v[2])); U.push(0,0, 1,0, 0.5,1); I.push(n, n+1, n+2); };
  quad(V[3], V[2], V[5], V[4]);
  quad(V[1], V[0], V[4], V[5]);
  tri(V[0], V[3], V[4]);
  tri(V[2], V[1], V[5]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I); g.computeVertexNormals();
  return g;
}
// ٨٠٨: normal map من كانفس (luminance → height → sobel)
function normalTexFrom(cv, strength) {
  const w = cv.width, h = cv.height;
  if (!w || !h || w * h > 1024 * 1024) return null;
  const src = cv.getContext('2d').getImageData(0, 0, w, h).data;
  const H = new Float32Array(w * h);
  for (let i = 0, j = 0; i < H.length; i++, j += 4) H[i] = (src[j] * 0.299 + src[j + 1] * 0.587 + src[j + 2] * 0.114) / 255;
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const ox = out.getContext('2d'); const img = ox.createImageData(w, h);
  const st = strength == null ? 2.2 : strength;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const xl = H[y * w + ((x - 1 + w) % w)], xr = H[y * w + ((x + 1) % w)];
      const yu = H[((y - 1 + h) % h) * w + x], yd = H[((y + 1) % h) * w + x];
      let nx = (xl - xr) * st, ny = (yu - yd) * st, nz = 1;
      const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
      const k = (y * w + x) * 4;
      img.data[k] = (nx * 0.5 + 0.5) * 255; img.data[k + 1] = (ny * 0.5 + 0.5) * 255;
      img.data[k + 2] = (nz * 0.5 + 0.5) * 255; img.data[k + 3] = 255;
    }
  }
  ox.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(out);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
let PLANK_TEX = null, PLANK_NRM = null;
function plankTexture() {
  if (PLANK_TEX) return PLANK_TEX;
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const x = cv.getContext('2d'); const rnd = rngOf(3311);
  x.fillStyle = '#a98457'; x.fillRect(0, 0, N, N);
  for (let row = 0; row < 8; row++) {
    const y0 = row * N / 8;
    x.fillStyle = ['#b08b5c', '#a17c50', '#b58f60', '#9a754a'][(rnd() * 4) | 0];
    x.fillRect(0, y0, N, N / 8 - 1);
    x.fillStyle = 'rgba(60,42,26,0.55)'; x.fillRect(0, y0 + N / 8 - 1.5, N, 1.5);
    for (let i = 0; i < 26; i++) {
      x.strokeStyle = 'rgba(70,50,30,' + (0.05 + rnd() * 0.12).toFixed(2) + ')';
      x.lineWidth = 1; x.beginPath();
      const yy = y0 + rnd() * (N / 8); x.moveTo(0, yy);
      for (let k = 1; k < 6; k++) x.lineTo(k * N / 5, yy + (rnd() - 0.5) * 3);
      x.stroke();
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4; PLANK_TEX = t;
  try { PLANK_NRM = normalTexFrom(cv, 2.6); } catch (e) { PLANK_NRM = null; }
  return t;
}
function plankNormal() { if (!PLANK_TEX) plankTexture(); return PLANK_NRM; }
function bushGeo() {
  const parts = [blobGeo(0.62, 0, 0, 0, 0.8), blobGeo(0.42, 0.55, 0.05, 0.2, 0.8), blobGeo(0.36, -0.45, -0.04, -0.3, 0.8)];
  return mergeParts(parts, 'bush');
}

// ٧٥٥: «سعف النخل» كان ConeGeometry(1.7, 0.95, 7) — مخروط عرضه ٣.٤ وارتفاعه ٠.٩٥،
// يعني قرص أخضر مسطح. ده اللي كان بيبان شمسية فوق عمود. دلوقتي ٩ ورقات حقيقية.
// ٧٩٧: النخل اتشال — علي: «نخل وحش أسوأ من مفيش نخل». الدوال باقية مستخدمة في الخرائط التانية
// ٧٩٧: النخل اتشال — علي: «نخل وحش أسوأ من مفيش نخل». الدوال باقية مستخدمة في الخرائط التانية
function palmFrondGeo() {
  // ٧٧٦: التاج كان شرايط مسطحة عريضة (عرض ٠٫٥م) فبيبان أوراق خضرا مش سعف نخل.
  // دلوقتي كل سعفة = عصا وسطى + وريقات مثلثة على الجانبين، وحلقتين (١٢ برّه + ٨ جوّه).
  const parts = [];
  const RINGS = [[12, 2.75, 0.34, 0.0, 0.95, 1.35], [8, 1.55, 0.26, 0.39, 1.15, 0.80]];
  for (const [N, RAD, WID, PH, LIFT, DROP] of RINGS) for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2 + PH;
    const SEG = 6, pts = [];
    for (let k = 0; k <= SEG; k++) {
      const u = k / SEG, r = u * RAD;
      const y = LIFT * u - DROP * u * u;
      pts.push([Math.cos(a) * r, y, Math.sin(a) * r, u]);
    }
    const pos = [], idx = [], uv = [];
    const v = (x, y, z, uu, vv) => { pos.push(x, y, z); uv.push(uu, vv); return pos.length / 3 - 1; };
    for (let k = 0; k < SEG; k++) {
      const p0 = pts[k], p1 = pts[k + 1];
      const w0 = 0.030 * (1 - p0[3] * 0.6), w1 = 0.030 * (1 - p1[3] * 0.6);
      const nx = -Math.sin(a), nz = Math.cos(a);
      const i0 = v(p0[0] - nx * w0, p0[1], p0[2] - nz * w0, p0[3], 0);
      const i1 = v(p0[0] + nx * w0, p0[1], p0[2] + nz * w0, p0[3], 1);
      const i2 = v(p1[0] - nx * w1, p1[1], p1[2] - nz * w1, p1[3], 0);
      const i3 = v(p1[0] + nx * w1, p1[1], p1[2] + nz * w1, p1[3], 1);
      idx.push(i0, i1, i2, i1, i3, i2);
      if (k === 0) continue;
      for (const sd of [-1, 1]) {
        const w = WID * (1 - p0[3] * 0.88);
        const ox = Math.cos(a + Math.PI / 2 * sd) * w, oz = Math.sin(a + Math.PI / 2 * sd) * w;
        const a0 = v(p0[0], p0[1], p0[2], p0[3], 0.5);
        const a1 = v(p1[0], p1[1], p1[2], p1[3], 0.5);
        const a2 = v(p1[0] + ox, p1[1] - 0.16, p1[2] + oz, p1[3], sd > 0 ? 1 : 0);
        idx.push(a0, a1, a2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    parts.push(g);
  }
  return mergeParts(parts, 'palmFrond');
}

// ٨٤٩: خصلة حشيش من ٣ مخاريط رفيعة بدل مخروط واحد سميك
function tuftGeo() {
  const parts = [];
  const spec = [[0, 0, 0.62, 0.16, 0], [-0.17, 0.10, 0.44, 0.12, 0.34], [0.16, -0.09, 0.36, 0.11, -0.40]];
  for (const [dx, dz, h, r, tilt] of spec) {
    const g = new THREE.ConeGeometry(r, h, 5);
    g.translate(dx, h / 2, dz);
    if (tilt) g.rotateZ(tilt);
    parts.push(g);
  }
  return mergeParts(parts, 'tuft');
}

/* ٩٩٠: عشب طويل اللاعب يخش فيه ويختفي — بلوكات (مش billboard مسطح): ٧ سيقان صندوقية
   بارتفاعات مختلفة، مجموعة واحدة مدموجة، فـInstancedMesh واحد = draw call واحد. */
/* ٩٩٤: نفس حساب حارة الأعمدة (سطور ~١٢٧٣) بس على مستوى الموديول، عشان العشب ما يقعش على الطريق. */
function laneHit(x, z, pad) {
  const zs = S.zones || [];
  for (let i = 0; i < zs.length; i++) {
    const a = zs[i], b = zs[(i + 1) % zs.length];
    const vx = b.x - a.x, vz = b.z - a.z, l2 = vx * vx + vz * vz || 1;
    let t = ((x - a.x) * vx + (z - a.z) * vz) / l2;
    t = Math.max(0, Math.min(1, t));
    if (Math.hypot(x - (a.x + vx * t), z - (a.z + vz * t)) < (pad == null ? 3.4 : pad)) return true;
  }
  return false;
}

/* ٩٩٣: يونيفورم وقت واحد لكل العشب + لوب rAF واحد (مش لوب لكل مجموعة). */
const _windU = { value: 0 };
let _windOn = false;
function startWind() {
  if (_windOn || typeof requestAnimationFrame !== 'function') return;
  _windOn = true;
  const tick = (t) => { _windU.value = (t || 0) / 1000; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}

function tallGrassGeo() {
  const parts = [];
  const rnd = rngOf(5150);
  for (let i = 0; i < 8; i++) {
    const h = 0.38 + rnd() * 0.22;                                   // ٩٩٤: ٠٫٣٨–٠٫٦٠م — تحت الركبة زي ببجي
    const g = new THREE.ConeGeometry(0.045 + rnd() * 0.028, h, 4, 1, true); // ٤ تراينجل/شفرة، بلا قاعدة
    g.translate((rnd() - 0.5) * 0.55, h / 2, (rnd() - 0.5) * 0.55);
    g.rotateZ((rnd() - 0.5) * 0.45);
    g.rotateY(rnd() * 3.14);
    parts.push(g);
  }
  return mergeParts(parts, 'tallgrass');
}

function buildSets() {
  S.sets = {};
  // مفردات البير (POI): حجر الطوق + خشب القوائم + سقف قماش
  newSet('wellStone', new THREE.BoxGeometry(0.55, 0.7, 0.36), 0x9a9284);
  newSet('wellBeam', new THREE.BoxGeometry(1, 1, 1), 0x7a5330);
  newSet('wellRoof', new THREE.BoxGeometry(1, 1, 1), 0x8a3f2e);
  /* ٩٨٨: كانوا مكعب فلات وأسطوانة ٨ أضلاع — بقوا نفس جيو propgeo اللي cover.js وprops.js بيستخدموه */
  newSet('crate', crateGeometry(), 0xa98457, { kind: 'wood', tex: 'wood' });
  newSet('barrel', barrelGeometry(), 0x7a5c3a, { kind: 'metal' });
  newSet('sandbag', new THREE.BoxGeometry(1.0, 0.34, 0.5), 0xb8a074, { kind: 'default', cast: false });
  newSet('rock', new THREE.IcosahedronGeometry(1, 0), 0x9c9184, { kind: 'stone' });
  newSet('bush', bushGeo(), 0x4A5A38, { kind: 'foliage' });
  newSet('tallGrass', tallGrassGeo(), 0x9fb356, { kind: 'foliage', cast: false });
  // ٩٩٣: قاعدة خضرا فلات تحت كل بقعة عشب — بتقفل الفراغ تحت الشفرات
  newSet('grassBase', new THREE.CircleGeometry(1, 10), 0x55632f, { kind: 'foliage', cast: false, flat: true });   // ٨٤٩: أخضر باهت غامق زي ببجي
  // ٨١٩: جذع نخلة حقيقي ٣٠–٤٠سم (كان ٣٤–٥٢سم وشكله ٢م في الكادر)
  newSet('palmTrunk', new THREE.CylinderGeometry(0.07, 0.11, 1, 12), 0x8a6844, { kind: 'wood' });
  newSet('palmFrond', palmFrondGeo(), 0x5d7f3c, { kind: 'foliage' });
  newSet('pole', new THREE.CylinderGeometry(0.11, 0.16, 1, 6), 0x7d6a52, { kind: 'wood' });
    newSet('carBody', new THREE.BoxGeometry(1.95, 0.8, 4.3), 0x6d5a4a, { kind: 'metal' });
  newSet('carCabin', new THREE.BoxGeometry(1.75, 0.62, 2.0), 0x3a3632, { kind: 'metal' });
  newSet('door', new THREE.PlaneGeometry(1.05, 2.15), 0x8b6b4a, { kind: 'wood', cast: false, tex: 'wood' });
  // ٨٧٣: اللون بقى محايد — GLASS.base في المادة (كان 0x2A3A4A غامق جداً)
  newSet('window', new THREE.PlaneGeometry(0.95, 1.0), 0xffffff, { kind: 'glass', cast: false });
  newSet('stairs', new THREE.BoxGeometry(1.7, 0.2, 0.36), 0xa89880, { kind: 'stone', cast: false });
  newSet('fence', new THREE.BoxGeometry(2.2, 0.95, 0.09), 0xa98457, { kind: 'wood', cast: false, tex: 'wood' });
  // ٨٨٩: الصيلو كان أسطوانة رمادية فاضية بقى قراها الخرايط «ماسورة مش صيلو». رمادي أدفأ + قبة
  // مخروطية + شريط سلم. القبة والسلم sets منفصلة لأن جسم الصيلو نفسه بيتمدّد في الارتفاع (sy)
  // والقبة لازم تفضل بنفس الشكل مهما كان طول الصيلو.
  newSet('silo', new THREE.CylinderGeometry(2.1, 2.1, 1, 10), 0xa39c92, { kind: 'metal' });
  newSet('siloCap', new THREE.ConeGeometry(2.25, 1.1, 10), 0x8d867c, { kind: 'metal' });
  newSet('siloLadder', new THREE.BoxGeometry(0.42, 1, 0.07), 0x6b6862, { kind: 'metal' });
  // كثافة بصرية: سنط (شجر صحراوي)، حشيش ناشف، شجيرة صغيرة، شجرة ميتة
  newSet('acaciaTrunk', new THREE.CylinderGeometry(0.17, 0.26, 1, 12), 0x6b4f33, { kind: 'wood' });
  newSet('acaciaCrown', acaciaCrownGeo(), 0xffffff, { kind: 'foliage', leaf: true });
  newSet('roofGable', gableGeo(), 0xa98457, { kind: 'wood', tex: 'wood' });
  // ٨٩٠: عمود الركن كان خشب بني غامق (0x8b6b4a + تكستشر خشب) بيجري من الأرض للسطح على كل
  // ركن، فبيقرا زاوية صاج صدئة مش معمار. بقى بلون الحيطة أغمق شوية ومن غير تكستشر خشب.
  newSet('post', new THREE.BoxGeometry(1, 1, 1), 0x9d9080, { kind: 'default' });
  // ٨٧٨: كان 0x3a2a1c بنّي غامق — فريم غامق حوالين زجاج شفاف = الشباك بيقرا كخرم. بقى جير أبيض.
  newSet('winFrame', new THREE.PlaneGeometry(1, 1), 0xd8cfbc, { kind: 'wood', flat: true });
  newSet('doorWood', new THREE.PlaneGeometry(1, 1), 0x5a3f28, { kind: 'wood', flat: true });
  newSet('trimMetal', new THREE.BoxGeometry(1, 0.16, 0.16), 0x5a6168, { kind: 'metal' });
  newSet('floorPatch', new THREE.PlaneGeometry(1, 1), 0x8b8683, { kind: 'concrete', flat: true });
  newSet('grassTuft', tuftGeo(), 0x5E6B42, { kind: 'foliage', cast: false });   // ٨٤٩: كان مخروط فسفوري
  newSet('dryShrub', new THREE.IcosahedronGeometry(0.7, 0), 0x8A7D52, { kind: 'foliage', cast: false });
  // حاجات السطوح — من فوق بيدّي شكل البلد الحقيقي
  newSet('waterTank', new THREE.CylinderGeometry(0.55, 0.55, 0.95, 8), 0xd9d5c8, { kind: 'metal' });
  newSet('roofAC', new THREE.BoxGeometry(0.95, 0.62, 0.62), 0xb6b6ae, { kind: 'metal' });
  newSet('dish', new THREE.ConeGeometry(0.4, 0.22, 8), 0xcfcfc6, { kind: 'metal', cast: false });
  newSet('solarPanel', new THREE.BoxGeometry(1.25, 0.06, 0.85), 0x2b3c58, { kind: 'metal', cast: false });
}


// ===== نقطة الوصل مع فريق العربيات =====
// vehicles.js فيها `parkedCarMesh` (دالة ميتة لحد دلوقتي، مفيش حد بيناديها).
// worldart بيناديها هنا لو بقت متصدّرة من موديول 'vehicles': بترجع Object3D بيتحط
// مكان عربية الصندوق. لو مش موجودة (زي دلوقتي) بيرجع null وبنسيب الصندوق القديم.
// مش بنعمل نسخة موازية من العربية — الموديل بتاع فريق العربيات.
// نسخة جماعية: مصفوفة [{x,z,ry}] → InstancedMesh واحد (draw call واحد لكل العربيات)
function parkedCarsMeshFor(list) {
  try {
    const v = registry.get('vehicles');
    const fn = v && (typeof v.parkedCarsMesh === 'function' ? v.parkedCarsMesh
      : (v.default && typeof v.default.parkedCarsMesh === 'function' ? v.default.parkedCarsMesh : null));
    if (typeof fn !== 'function') {
      // كان بيرجع null في صمت — الحكاية اللي فريق العربيات لقاها: export مش على MOD
      if (!S.warnedCars) { S.warnedCars = 1; console.warn('[worldart] vehicles.parkedCarsMesh مش موجود على registry — العربيات هتتولد فردية'); }
      return null;
    }
    const m = fn(list.map(c => ({ x: c.x, z: c.z, ry: c.ry })));
    return (m && m.isObject3D) ? m : null;
  } catch (e) { return null; }
}

function parkedCarMeshAt(x, z, ry) {
  try {
    const v = registry.get('vehicles');
    const fn = v && (typeof v.parkedCarMesh === 'function' ? v.parkedCarMesh
      : (v.default && typeof v.default.parkedCarMesh === 'function' ? v.default.parkedCarMesh : null));
    if (typeof fn !== 'function') return null;
    const m = fn(x, z, ry);
    return (m && m.isObject3D) ? m : null;
  } catch (e) { return null; }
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
  // الخريطة الصغيرة: ٥ تجمعات — الخضرة والبروبس حوالين التجمعات بس (الفراغ يفضل صحرا)
  const cl = (S.json && S.json.__clusters) || null;
  if (cl && cl.length) {
    return cl.map((c, i) => ({ id: i === cl.length - 1 ? 'town' : 'farm', x: c.x, z: c.z, r: 30 }));
  }
  const h = B * 0.56;
  // البلدة الحقيقية: مركزها من متوسط أقرب ٢١ مبنى لمركز الخريطة — مش ركن الصحرا.
  // (قبل كده كانت منطقة «town» في الركن، فالخضرة والبروبس كانت بتتحط في الرمل.)
  let tx = 0, tz = 0, tr = B * 0.16;
  {
    const bs = (S.json && S.json.buildings) || [];
    if (bs.length) {
      const near = bs.slice().sort((a, b) => Math.hypot(a.position[0], a.position[2]) - Math.hypot(b.position[0], b.position[2])).slice(0, 21);
      let sx = 0, sz = 0;
      for (const b of near) { sx += b.position[0]; sz += b.position[2]; }
      tx = sx / near.length; tz = sz / near.length;
      let r = 0;
      for (const b of near) r = Math.max(r, Math.hypot(b.position[0] - tx, b.position[2] - tz) + Math.max(b.size[0], b.size[2]) / 2);
      tr = Math.max(B * 0.14, Math.min(B * 0.34, r + 14));
    }
  }
  return [
    { id: 'town', x: tx, z: tz, r: tr },
    { id: 'farm', x: h, z: h, r: B * 0.28 },
    { id: 'station', x: h * 0.95, z: -h * 0.95, r: B * 0.24 },
    { id: 'hill', x: -h * 0.95, z: h * 0.95, r: B * 0.26 },
  ];
}

// ---------- البناء ----------
// POI: بير ماي قديم — علامة بتتعرف من بعيد (الوالد: العلامة بتحوّل الفراغ لمكان)
function buildPoiWell(B) {
  const st = S.sets.wellStone, bm = S.sets.wellBeam, rf = S.sets.wellRoof;
  if (!st || !bm || !rf) return null;
  const cx = B * 0.46, cz = -B * 0.34;
  const n = 14, R0 = 1.45;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    put(st, cx + Math.cos(a) * R0, 0.35, cz + Math.sin(a) * R0, -a, 1, 1 + (i % 3) * 0.07, 1);
  }
  for (const [dx, dz] of [[-1.55, -1.25], [1.55, -1.25], [-1.55, 1.25], [1.55, 1.25]])
    put(bm, cx + dx, 1.6, cz + dz, 0, 0.16, 3.2, 0.16);
  put(bm, cx, 3.26, cz - 1.25, 0, 3.4, 0.14, 0.14);
  put(bm, cx, 3.26, cz + 1.25, 0, 3.4, 0.14, 0.14);
  put(rf, cx, 3.42, cz, 0, 3.7, 0.1, 2.95);
  // عنصر رأسي: سارية 11م براية — ده اللي بيتقري من بعيد (الوالد: الأفقي مش بيتقري)
  // برج خشب 14م: 4 قوائم + تقاطع + راية 3.2م — الأفقي مش بيتقري من 150م، الرأسي العريض هو اللي بيتقري
  const mh = 14, mr = 0.95;
  for (const [dx, dz] of [[-mr, -mr], [mr, -mr], [-mr, mr], [mr, mr]]) put(bm, cx + dx, mh / 2, cz + dz, 0, 0.2, mh, 0.2);
  for (const yy of [4.6, 9.2]) {
    put(bm, cx, yy, cz - mr, 0, 2 * mr, 0.14, 0.14);
    put(bm, cx, yy, cz + mr, 0, 2 * mr, 0.14, 0.14);
    put(bm, cx - mr, yy, cz, 0, 0.14, 0.14, 2 * mr);
    put(bm, cx + mr, yy, cz, 0, 0.14, 0.14, 2 * mr);
  }
  put(bm, cx, mh + 0.35, cz, 0, 0.26, 0.7, 0.26);
  put(rf, cx + 1.7, mh - 0.7, cz, 0, 3.3, 0.08, 1.5, 0xc8342a);
  put(rf, cx + 1.0, mh - 2.3, cz, 0, 2.0, 0.07, 1.1, 0xe0a02a);
  put(S.sets.barrel, cx + 2.5, 0.48, cz + 1.6, 0.6);
  put(S.sets.crate, cx - 2.7, 0.5, cz + 2.0, 0.4, 1.0, 0.9, 1.0);
  S.pois = (S.pois || 0) + 1;
  S.poiAt = { x: +cx.toFixed(1), z: +cz.toFixed(1) };
  return { x: cx, z: cz };
}

/* ٩١٤: كل ميش worldart بيتسجّل في ctx.worldMeshes وقت بنائه.
   القايمة دي هي اللي نظام المواد كله متفق عليه: pass الـPBR بيلفّ عليها وrescan في lighting
   بياخد منها. أي ميش برّاها مش موجود بالنسبة للاتنين، مهما كانت قواعد الملكية صح — وده اللي
   خلّى ميشات worldart (بير، صومعة، برميل، صخر، نبات) تفضل بلا تكستشر.
   ليه تسجيل وقت البناء مش rescan بيلفّ الشجرة؟ لأن اللفّ الشامل بيلمّ اللاعب والديكالز والسما
   والجبال كمان — ٥١٤ ميش مسطّح بالقصد ومش المفروض يتلبّس. التسجيل عند البناء إعلان نيّة
   من اللي بيبني، مش تخمين من اللي بيلبّس. */
function registerWorldMesh(m) {
  const L = S.ctx && S.ctx.worldMeshes;
  if (!L || !m) return false;
  if (L.indexOf(m) < 0) L.push(m);
  return true;
}
/* إعادة البناء بتعمل dispose للجروب القديم، فميشاته بتبقى جثث — بنشيلها من القايمة قبل ما
   نمسكها من pass المواد. */
function unregisterWorldArtMeshes() {
  const L = S.ctx && S.ctx.worldMeshes;
  if (!L) return 0;
  let n = 0;
  for (let i = L.length - 1; i >= 0; i--) {
    const m = L[i];
    if (m && typeof m.name === 'string' && m.name.indexOf('wa_') === 0) { L.splice(i, 1); n++; }
  }
  return n;
}


/* ٩٧٤: كاش الدمج على مستوى الموديول + طابور دمج بياخد فريم بين كل أصل. */
const _envCache = new Map();
/* ٩٧٥: عدّاد الأصول الشغالة + وعد «البناء خلّص» اللي main.js بيستناه قبل بداية الماتش.
   الدمج كان بيكمّل بعد ما __START_MATCH بيرجع، فالـmain thread بيتقفل واللعبة بتجمّد. */
let _envPending = 0;
let _envResolvers = [];
function envPendingDone() {
  if (_envPending > 0) return;
  const r = _envResolvers; _envResolvers = [];
  for (const f of r) { try { f(); } catch (e) {} }
}
export function envReady(maxMs) {
  if (_envPending <= 0 && S.built) return Promise.resolve();
  return new Promise(res => {
    _envResolvers.push(res);
    if (typeof setTimeout === 'function') setTimeout(res, maxMs || 15000);   // شبكة أمان — مفيش انتظار للأبد
  });
}
const _envQueue = [];
let _envBusy = false;
function envPump() {
  if (_envBusy) return;
  _envBusy = true;
  const step = () => {
    const job = _envQueue.shift();
    if (!job) { _envBusy = false; return; }
    try { job(); } catch (e) {}
    if (typeof setTimeout === 'function') setTimeout(step, 0); else step();
  };
  if (typeof setTimeout === 'function') setTimeout(step, 0); else step();
}

/* ٩٨١: UV بالـbox projection — كل فيرتكس بياخد إحداثي من المستوى اللي نورمهال أكتر مايل عليه،
   بالمتر الحقيقي مقسوم على مقاس التكسيل. مفيش تشويه على الحيطان الرأسية ولا على الأسطح الأفقية،
   ومحتاجش TEXCOORD_0 من الـGLB. */
const ENV_UV_TILE = 1.6;
function _boxUV(g, tile) {
  const p = g.attributes.position, n = g.attributes.normal;
  const cnt = p.count, uv = new Float32Array(cnt * 2);
  for (let i = 0; i < cnt; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); }        // سقف/أرضية
    else if (ax >= az) { u = p.getZ(i); v = p.getY(i); }               // حيطة على المحور X
    else { u = p.getX(i); v = p.getY(i); }                             // حيطة على المحور Z
    uv[i * 2] = u / tile; uv[i * 2 + 1] = v / tile;
  }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
}
/* ٩٨٢: خامات المباني اللي ملهاش map خالص (زي `galvanized`: ١٢٥٬٧٦٦ تراينجل بلون فلات
   #c4c5c5) بتاخد سِت 1K حقيقي من assets/env/pbr — Color + Normal + Roughness.
   الـUV بقت box projection بالمتر (٩٨١)، فالتكسيل بيتحسب من مقاس الـENV_UV_TILE. */
const ENV_PBR_SETS = {
  metal: { dir: 'assets/env/pbr/Metal032/', base: 'Metal032_1K', rough: 0.62, metal: 0.85 },
};
const _envTex = {};
const _envMatWait = [];
let _envTexStarted = false;
const ENV_MAT_SET = (name) => (/^galv|^steel|^metal|^trim|^crane|^hazard|^shutter/i.test(String(name || '')) ? 'metal' : null);
function _envSetApply(mat, set) {
  const t = _envTex[set];
  if (!t || !t.ready || !mat || Array.isArray(mat)) return false;
  if (mat.userData && mat.userData._envPBR === set) return true;
  mat.map = t.map; mat.normalMap = t.normalMap; mat.roughnessMap = t.roughnessMap;
  if (t.defs.rough != null) mat.roughness = t.defs.rough;
  if (t.defs.metal != null) mat.metalness = t.defs.metal;
  mat.color.setHex(0xffffff);
  mat.needsUpdate = true;
  if (mat.userData) mat.userData._envPBR = set;
  return true;
}
function _envTexLoad() {
  if (_envTexStarted || typeof THREE === 'undefined') return;
  _envTexStarted = true;
  const L = new THREE.TextureLoader();
  for (const [set, def] of Object.entries(ENV_PBR_SETS)) {
    const rec = _envTex[set] = { ready: false, defs: def, n: 0 };
    const done = () => { if (++rec.n === 3) { rec.ready = true; for (const w of _envMatWait.splice(0)) _envSetApply(w.mat, w.set); } };
    const mk = (file, srgb) => L.load(def.dir + file, (tx) => {
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8;
      if (srgb && THREE.SRGBColorSpace) tx.colorSpace = THREE.SRGBColorSpace;
      done();
    });
    rec.map = mk(def.base + '_Color.jpg', true);
    rec.normalMap = mk(def.base + '_NormalGL.jpg', false);
    rec.roughnessMap = mk(def.base + '_Roughness.jpg', false);
  }
}
/* ٩٦٣: أصول البيئة (GLB) من meta.env_props — كل أصل بيتدمج في ميش واحد (draw call واحد)،
   قاعدته بتتحط على الأرض من الـbbox الحقيقي، وبيتسجّل صندوق تصادم في ctx.boxes. */
/* ٩٧٩: LOD للأصول الثقيلة — تجميع رؤوس على شبكة (vertex clustering)، بلا مكتبات وبتنفّذ
   مرة واحدة وقت التحميل. L0 كامل · L1 ~٣٠٪ من ٣٥م · L2 ~١٠٪ من ٨٠م · الظل في L0 بس. */
function triCountOf(g) {
  const n = g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0);
  return Math.floor(n / 3);
}
function clusterGeo(src, cell) {
  const pos = src.attributes.position, uv = src.attributes.uv, idx = src.index;
  if (!pos) return src;
  const inv = 1 / cell, map = new Map(), px = [], uvs = [], remap = new Int32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const gx = Math.round(pos.getX(i) * inv), gy = Math.round(pos.getY(i) * inv), gz = Math.round(pos.getZ(i) * inv);
    const k = gx + '|' + gy + '|' + gz;
    let j = map.get(k);
    if (j === undefined) {
      j = px.length / 3; map.set(k, j);
      px.push(gx / inv, gy / inv, gz / inv);
      if (uv) uvs.push(uv.getX(i), uv.getY(i));
    }
    remap[i] = j;
  }
  const out = [];
  const push = (a, b, c) => { if (a !== b && b !== c && a !== c) out.push(a, b, c); };
  if (idx) { for (let t = 0; t < idx.count; t += 3) push(remap[idx.getX(t)], remap[idx.getX(t + 1)], remap[idx.getX(t + 2)]); }
  else { for (let t = 0; t + 2 < pos.count; t += 3) push(remap[t], remap[t + 1], remap[t + 2]); }
  if (!out.length) return src;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(px, 3));
  if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(out); g.computeVertexNormals(); g.computeBoundingBox();
  return g;
}
/* ٩٧٩ب: بنظبط حجم الشبكة بالبحث لحد ما النسبة تقرب من الهدف — كل أصل بيتصرف لوحده. */
function clusterToRatio(src, target) {
  const t0 = triCountOf(src) || 1;
  let lo = 0.05, hi = 4.0, best = null, bestErr = 1;
  for (let k = 0; k < 7; k++) {
    const mid = Math.sqrt(lo * hi);
    const g = clusterGeo(src, mid);
    const r = triCountOf(g) / t0;
    const err = Math.abs(r - target);
    if (err < bestErr) { bestErr = err; best = g; }
    if (r > target) lo = mid; else hi = mid;
  }
  return best || src;
}


/* ٩٨٨: الكونتينرات — ٦ ستاكات من ملفين، وكلهم بيشتركوا في نفس المواد (كاش الملف)، فكانوا
   كلهم بنفس اللون وأملس من غير أي تفاصيل. الحل: كلون للمواد لكل ستاك (٦ كولات زيادة بس)،
   وتلوين من بالِت ببجي + تكستشر كانفاس للخطوط الرأسية والإطار والباب والمقبضين.
   التكستشر بيستخدم الـUV اللي الـGLB شايله أصلاً (أو box projection من ٩٨١) — صفر تراينجل زيادة. */
const CONT_COLORS = [0x8E3B2C, 0x9A7B2E, 0x4F5A34, 0x2F4A63, 0x6B4632, 0x77797A];
let _contTex = null, _contIdx = 0;
function containerTex() {
  if (_contTex) return _contTex;
  if (typeof document === 'undefined') return null;
  const S2 = 256, cv = document.createElement('canvas'); cv.width = cv.height = S2;
  const g = cv.getContext('2d');
  g.fillStyle = '#E8E8E8'; g.fillRect(0, 0, S2, S2);
  // خطوط رأسية (تمويج الصاج): ٨ أضلاع في التكسيل
  for (let i = 0; i < 8; i++) {
    const x = i * 32;
    const gr = g.createLinearGradient(x, 0, x + 32, 0);
    gr.addColorStop(0, '#9A9A9A'); gr.addColorStop(0.35, '#F4F4F4');
    gr.addColorStop(0.65, '#D2D2D2'); gr.addColorStop(1, '#8C8C8C');
    g.fillStyle = gr; g.fillRect(x + 2, 10, 28, S2 - 20);
  }
  // إطار علوي وسفلي + قوائم
  g.fillStyle = '#6E6E6E'; g.fillRect(0, 0, S2, 12); g.fillRect(0, S2 - 14, S2, 14);
  g.fillRect(0, 0, 10, S2); g.fillRect(S2 - 10, 0, 10, S2);
  // باب: لوح أوسط بخط لحام + مقبضين
  g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(96, 16, 64, S2 - 34);
  g.fillStyle = '#5A5A5A'; g.fillRect(126, 16, 4, S2 - 34);
  g.fillStyle = '#3C3C3C';
  g.fillRect(116, 96, 8, 26); g.fillRect(132, 96, 8, 26);
  // صدأ: بقع خفيفة
  for (let i = 0; i < 90; i++) {
    const x = (i * 97) % S2, y = (i * 53) % S2, r = 1 + ((i * 31) % 3);
    g.fillStyle = 'rgba(90,60,40,' + (0.05 + ((i % 5) * 0.02)).toFixed(2) + ')';
    g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
  _contTex = t;
  return t;
}
function containerMats(mats, w, d, h, seed) {
  const base = containerTex();
  /* ٩٨٨ب: اللون مربوط بمكان الستاك مش بترتيب التحميل — الأصول بتتحمّل async فالترتيب
     كان بيتغيّر من تشغيل لتشغيل، فنفس الكونتينر كان بيبقى أحمر مرة وزيتوني مرة. */
  const _h = ((Math.round(seed * 10) * 73856093) ^ (Math.round(seed * 7) * 19349663)) >>> 0;
  const col = CONT_COLORS[_h % CONT_COLORS.length];
  return mats.map((mm) => {
    const c = mm.clone();
    if (base) {
      const tex = base.clone(); tex.needsUpdate = true;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1, 1);   // الـUV نفسه بيتكرر كل ENV_UV_TILE (١٫٦م) — ٨ أضلاع = ضلع كل ٢٠سم
      c.map = tex;
    }
    c.color = new THREE.Color(col);
    c.roughness = 0.85; c.metalness = 0.15;
    c.needsUpdate = true;
    return c;
  });
}
function buildEnvProps(ctx, group) {
  const list = (S.meta && S.meta.env_props) || (S.json && S.json.meta && S.json.meta.env_props) || [];
  if (typeof window !== 'undefined') { window.__ENVN = list.length; window.__ENVDBG = { list: list.length, started: 0, merged: 0, cached: 0, mergeFail: [], loadFail: [], thrown: [] }; }
  if (!list.length) return 0;
  if (typeof GLTFLoader !== 'function') return 0;
  _envTexLoad();
  const loader = new GLTFLoader();
  let n = 0;
  const dbg = (typeof window !== 'undefined') ? window.__ENVDBG : null;
  /* ٩٧٤: كل أصل بيتحمّل ويتدمج **مرة واحدة في الصفحة**. build() بتتنادى ٣ مرات في
     التحميل الواحد (مراقب worldMeshes)، وقبل كده كل نداء كان بيعيد تحميل ودمج الـGLB
     من الأول — ٤٢ دمج لـ١٤ أصل، والـmain thread بيتقفل بعد بداية الماتش. */
  const place = (file, e, merged, mats) => {
    merged.computeBoundingBox();
    const bb = merged.boundingBox, sc = e.scale || 1;
    /* ٩٧٤ب: أبعاد الـbbox بتتحسب **قبل** أي استخدام — السطر القديم كان بيقرا h قبل
       تعريفه (TDZ) فكان بيرمي ReferenceError في كل أصل، والـcatch كان بيبلعه:
       ولا مبنى اتدمج ولا صندوق تصادم اتسجّل. */
    const w = (bb.max.x - bb.min.x) * sc, d = (bb.max.z - bb.min.z) * sc, h = (bb.max.y - bb.min.y) * sc;
    const t0 = triCountOf(merged);
    /* ٩٨٨: الكونتينر بياخد مواد مستنسخة (لكل ستاك) بلون وتكستشر — مش المواد المشتركة */
    const _mats = /container/i.test(file) ? containerMats(mats, w, d, h, (e.x || 0) * 11 + (e.z || 0) * 17) : mats;
    const m = new THREE.Mesh(merged, _mats);
    m.name = 'env_' + file;
    m.castShadow = true; m.receiveShadow = true;
    let node = m;
    if (e.lod !== false && t0 >= 3000) {
      const g1 = clusterToRatio(merged, 0.30), g2 = clusterToRatio(g1, 0.33);   // ~٣٠٪ ثم ~١٠٪ من L0
      const n1 = new THREE.Mesh(g1, _mats), n2 = new THREE.Mesh(g2, _mats);
      n1.name = m.name + '_l1'; n2.name = m.name + '_l2';
      n1.castShadow = false; n1.receiveShadow = true;
      n2.castShadow = false; n2.receiveShadow = true;
      const lod = new THREE.LOD();
      lod.name = 'env_lod_' + file;
      lod.addLevel(m, 0); lod.addLevel(n1, 35); lod.addLevel(n2, 80);
      node = lod;
      if (typeof window !== 'undefined') { (window.__LODDBG = window.__LODDBG || []).push({ f: file, l0: t0, l1: triCountOf(g1), l2: triCountOf(g2) }); }
    }
    node.scale.setScalar(sc);
    node.rotation.y = (e.ry || 0) * Math.PI / 180;
    const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
    node.position.set((e.x || 0) - cx * sc, (e.y || 0) - bb.min.y * sc, (e.z || 0) - cz * sc);
    group.add(node);
    const q = Math.abs(Math.round((e.ry || 0) / 90)) % 2;
    (ctx.boxes || (ctx.boxes = [])).push({ x: e.x || 0, z: e.z || 0, w: q ? d : w, d: q ? w : d, h, r: 0, k: 'building' });
    n++;
    if (typeof window !== 'undefined') { window.__ENV = (window.__ENV || 0) + 1; if (dbg) { dbg.merged++; (dbg.boxes = dbg.boxes || []).push({ f: file, w: +w.toFixed(2), d: +d.toFixed(2), h: +h.toFixed(2), minx: +bb.min.x.toFixed(2), maxx: +bb.max.x.toFixed(2), minz: +bb.min.z.toFixed(2), maxz: +bb.max.z.toFixed(2) }); } }
  };
  for (const e of list) {
    const file = String(e.file || '');
    if (!file) continue;
    const dir = String(e.dir || 'env');           // ٩٧٤ج: النباتات في models/plants والجبل في models/rocks
    const key = dir + '/' + file;
    if (dbg) dbg.started++;
    if (!_envCache.has(key)) _envPending++;

    const hit = _envCache.get(key);
    if (hit) { try { place(file, e, hit.geo, hit.mats); if (dbg) dbg.cached++; } catch (err) { if (dbg) dbg.thrown.push(file + ':cache:' + (err && err.message)); } continue; }
    loader.load('assets/models/' + dir + '/' + file + '.glb', (gltf) => {
      /* ٩٧٤د: الدمج واحد واحد بين الفريمات — مش ١٤ دمج ورا بعض على الـmain thread. */
      _envQueue.push(() => {
        try {
          const root = gltf.scene; root.updateMatrixWorld(true);
          const geoms = [], mats = [];
          root.traverse(o => {
            if (!o.isMesh || !o.geometry) return;
            const g = o.geometry.clone();
            g.applyMatrix4(o.matrixWorld);
            for (const k of Object.keys(g.attributes)) if (!/^(position|normal|uv)$/.test(k)) g.deleteAttribute(k);
            if (!g.attributes.normal) g.computeVertexNormals();
            /* ٩٨١: البديل القديم كان بيحطّ uv كله أصفار (texel واحد) — فكل prim من غير UV
               بيترسم بلون مسطّح واحد مهما كانت خامته: ده اللي كان بيخلّي المصنع والمخزن
               كتلة رمادية من غير أي تفاصيل سطح. بقى box projection من الموضع في العالم
               (الـgeometry متحوّلة بالـmatrixWorld قبل السطر ده) بمعدّل ENV_UV_TILE متر للتكسيل،
               فالتكسيل ثابت على أي سطح مهما كان مقاس المبنى. */
            const _noMap = !(o.material && o.material.map);
            if (!g.attributes.uv || _noMap) _boxUV(g, ENV_UV_TILE);
            geoms.push(g);
            const _mm = o.material;
            if (_mm && !Array.isArray(_mm) && _mm.map) {
              if (_mm.map.wrapS !== THREE.RepeatWrapping) { _mm.map.wrapS = _mm.map.wrapT = THREE.RepeatWrapping; _mm.map.needsUpdate = true; }
            }
            mats.push(o.material);
            const _set = ENV_MAT_SET(o.material && o.material.name);
            if (_set && o.material && !o.material.map) { if (!_envSetApply(o.material, _set)) _envMatWait.push({ mat: o.material, set: _set }); }
          });
          if (geoms.length > 1) {
            const anyIndexed = geoms.some(g => g.index);
            const allIndexed = geoms.every(g => g.index);
            if (anyIndexed && !allIndexed) {
              for (let i = 0; i < geoms.length; i++) if (geoms[i].index) geoms[i] = geoms[i].toNonIndexed();
            }
          }
          if (!geoms.length) { if (dbg) dbg.mergeFail.push(file + ':nogeo'); return; }
          const merged = mergeGeometries(geoms, true);
          if (!merged) { if (dbg) dbg.mergeFail.push(file); return; }
          for (const g of geoms) if (g !== merged && g.dispose) g.dispose();
          _envCache.set(key, { geo: merged, mats });
          place(file, e, merged, mats);
        } catch (err) { if (typeof window !== 'undefined') { (window.__ENVERR = window.__ENVERR || []).push(file + ':' + (err && err.message)); if (dbg) dbg.thrown.push(file + ':' + (err && err.message)); } }
        finally { _envPending = Math.max(0, _envPending - 1); envPendingDone(); }
      });
      envPump();
    }, undefined, (err) => { if (typeof window !== 'undefined') { (window.__ENVERR = window.__ENVERR || []).push('load ' + dir + '/' + file + ':' + (err && err.message)); if (dbg) dbg.loadFail.push(dir + '/' + file + ':' + (err && err.message || err)); } _envPending = Math.max(0, _envPending - 1); envPendingDone(); });
  }
  return n;
}
function build() {
  const j = S.json; if (!j || !S.scene) return 0;
  R.r = rngOf(hash(S.mapId || 'map'));
  buildSets();
  unregisterWorldArtMeshes();
  if (S.group) { S.scene.remove(S.group); disposeGroup(S.group); }
  const group = new THREE.Group();
  group.name = 'worldart';
  S.group = group;
  /* ٩٨٦: الجبال بتتبني من بناء الأرض وده بيحصل قبل تحميل خريطة الساحة، فكانت بتفضل بأرقام البلدة.
     build() بيتنادى بعد ما S.json اتحمّل، فنعيد البناء هنا لو المعرّف اتغيّر (horizonMountains بتقارن المعرّف). */
  try { if (S.mountains && S.scene) horizonMountains(0); } catch (e) {}

  const B = Math.max(60, (j.bounds && j.bounds.max && j.bounds.max[0]) || 125);
  S.zones = makeZones(B); S.bound = B;
  S.pois = 0; S.poiAt = null;
  buildPoiWell(B);
  const sp = (j.spawns && j.spawns.team_a && j.spawns.team_a[0]) ? j.spawns.team_a[0].position : [0, 0];
  const spawn = [sp[0] || 0, sp[2] || 0];
  // ٨٢١: منطقة الميلاد فاضية ١٤م من كل نقاط الميلاد (ببجي بتنزّلك في فضاء مفتوح)
  const SPAWN_CLEAR = 24;   // ٨٣٣: ١٦م كان قريب أوي — الجذع كان بيعدّي الكادر
  const spawnPts = [];
  for (const team of Object.values(j.spawns || {})) {
    for (const s2 of (team || [])) {
      const pp = s2 && (s2.position || s2);
      if (pp && pp.length >= 2) spawnPts.push([pp[0] || 0, pp[2] || 0]);
    }
  }
  if (!spawnPts.length) spawnPts.push(spawn);
  const inSpawnClear = (x, zz) => { for (const s3 of spawnPts) if (Math.hypot(x - s3[0], zz - s3[1]) < SPAWN_CLEAR) return true; return false; };
  const treePts = [];   // تباعد ٥م بين الجذوع
  const treeFar = (x, zz) => { for (const t of treePts) if (Math.hypot(x - t[0], zz - t[1]) < 5) return false; treePts.push([x, zz]); return true; };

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
    // ٧٩٦: شباك مايتحطّش غير لو فيه حيطة فعلية تحته — قبل كده ٢١٦ من ٢٢٦ شباك
    // كانوا معلّقين في الهوا
    const wallNear = (x, z) => {
      const bs = (S.ctx && S.ctx.boxes) || [];
      for (const b of bs) {
        const dx = Math.max(0, Math.abs(x - b.x) - b.w / 2), dz = Math.max(0, Math.abs(z - b.z) - b.d / 2);
        if (Math.hypot(dx, dz) < 0.9) return true;
      }
      return false;
    };
    const n = Math.max(1, Math.floor(halfW / 2.2));
    for (let i = 1; i <= n; i++) {
      for (const sgn of [-1, 1]) {
        const ox = ax * sgn * i * 2.1, oz = az * sgn * i * 2.1;
        if (Math.abs(ox) > halfW - 0.8 || Math.abs(oz) > halfW - 0.8) continue;
        const wx = cx + ox, wz = cz + oz;
        if (!wallNear(wx, wz)) continue;
        put(wSet, wx, 1.55, wz, faceYaw, 1, 1, 1, winTint(_winSeq++));                     // ٨٧٨
        if (hh > 3.6) put(wSet, wx, 2.95, wz, faceYaw, 1, 0.9, 1, winTint(_winSeq++));      // ٨٧٨
      }
    }
  }

  // ===== ٢) المناطق الأربعة =====
  for (const z of S.zones) {
    const n = Math.round(z.r * (z.id === 'town' ? 4.6 : 2.6) * (S.json && S.json.__clusters ? 0.5 : 1));
    for (let i = 0; i < n; i++) {
      const a = rr(0, Math.PI * 2), rad = Math.sqrt(R.r()) * z.r;
      const x = z.x + Math.cos(a) * rad, zz = z.z + Math.sin(a) * rad;
      if (Math.abs(x) > B * 0.94 || Math.abs(zz) > B * 0.94) continue;
      if (blocked(x, zz, 1.2)) continue;
      if (inSpawnClear(x, zz)) continue;
      const roll = R.r();
      if (z.id === 'town') {
        // البلدة: نخل وشجيرات وحشيش أكتر بكتير + بروبس — دي اللي بتعمل منظر ببجي
        if (roll < 0.16) {
          if (!treeFar(x, zz)) continue;
          const hgt = rr(4.0, 6.8), ry3 = rr(0, 6.28);
          const _tl = treeLook(x, zz);
          put(S.sets.acaciaTrunk, x, hgt / 2, zz, ry3, .95, hgt, .95, 0xffffff, _tl.lean);
          put(S.sets.acaciaCrown, x, hgt * 0.92, zz, ry3, rr(2.2, 3.2), rr(.8, 1.15), rr(2.2, 3.2), _tl.col, _tl.lean);
        } else if (roll < 0.30) put(S.sets.bush, x, 0.34, zz, rr(0, 6.28), rr(.7, 1.2), rr(.5, .9), rr(.7, 1.2));
        else if (roll < 0.40) put(S.sets.grassTuft, x, 0.3, zz, rr(0, 6.28), rr(.9, 1.6), rr(.8, 1.4), rr(.9, 1.6));
        else if (roll < 0.48) {
          if (!treeFar(x, zz)) continue;
          const hgt = rr(3.2, 4.8), ry2 = rr(0, 6.28);
          const _tl = treeLook(x, zz);
          put(S.sets.acaciaTrunk, x, hgt / 2, zz, ry2, .9, hgt, .9, 0xffffff, _tl.lean);
          put(S.sets.acaciaCrown, x, hgt * 0.92, zz, ry2, rr(1.8, 2.6), rr(.7, 1.0), rr(1.8, 2.6), _tl.col, _tl.lean);
        }
        else if (roll < 0.58) put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.25), rr(.7, 1.1), rr(.8, 1.25));
        else if (roll < 0.68) put(S.sets.barrel, x, 0.48, zz, rr(0, 6.28));
        else if (roll < 0.80) { // ساتر أكياس رمل
          const ry = rr(0, 6.28), len = 3 + Math.floor(R.r() * 3);
          for (let k = 0; k < len; k++) {
            put(S.sets.sandbag, x + Math.cos(ry) * k * 1.0, 0.17, zz + Math.sin(ry) * k * 1.0, ry);
            if (k % 2 === 0) put(S.sets.sandbag, x + Math.cos(ry) * k * 1.0, 0.5, zz + Math.sin(ry) * k * 1.0, ry);
          }
        }
        else if (roll < 0.88) put(S.sets.rock, x, 0.2, zz, rr(0, 6.28), rr(.4, .9), rr(.35, .7), rr(.4, .9));
        else fenceRun(x, zz, rr(0, 3.14), 2 + Math.floor(R.r() * 2));   // ٨٩٩: صف بدل لوح
      } else if (z.id === 'farm') {
        if (roll < 0.30) fenceRun(x, zz, R.r() < 0.5 ? 0 : Math.PI / 2, 2 + Math.floor(R.r() * 2));   // ٨٩٩: نفس السطر التاني
        else if (roll < 0.46) put(S.sets.barrel, x, 0.48, zz, rr(0, 6.28), 1.3, 1.3, 1.3, 0xd8c07a);
        else if (roll < 0.62) {
          const hgt = rr(4.2, 6.4);
        }
        else if (roll < 0.80) put(S.sets.bush, x, 0.35, zz, rr(0, 6.28), rr(.7, 1.3), rr(.5, .9), rr(.7, 1.3));
        else put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.1), rr(.7, 1), rr(.8, 1.1));
      } else if (z.id === 'station') {
        if (roll < 0.28) put(S.sets.barrel, x, 0.48, zz, rr(0, 6.28));
        else if (roll < 0.46) put(S.sets.crate, x, 0.5, zz, rr(0, 6.28), rr(.8, 1.2), rr(.7, 1.1), rr(.8, 1.2));
        else if (roll < 0.60) { // عربية: بنجمّع مكانها ونحلها بعدين (نداء واحد لكل العربيات)
          S.carSpots = S.carSpots || [];
          S.carSpots.push({ x, z: zz, ry: rr(0, 6.28) });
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

  // ===== ٣ج) خضرة ملتصقة بالمباني: نخل/شجيرات/حشيش على حواف كل بيت =====
  {
    const list = (S.ctx && S.ctx.townFacades) || [];
    const houses = (S.ctx && S.ctx.townHouses) || [];
    const all = houses.concat(list);
    for (const b of all) {
      const c = Math.cos(b.r || 0), sn = Math.sin(b.r || 0);
      const toW = (lx, lz) => [b.x + lx * c + lz * sn, b.z - lx * sn + lz * c];
      const k = 2 + Math.floor(R.r() * 3);          // ٢-٤ حاجة حوالين البيت
      for (let i = 0; i < k; i++) {
        const side = Math.floor(R.r() * 4);
        const off = 1.1 + R.r() * 1.6;              // ملتصق بالحيطة
        const along = rr(-0.42, 0.42);
        let lx, lz;
        if (side === 0) { lx = along * b.w; lz = b.d / 2 + off; }
        else if (side === 1) { lx = along * b.w; lz = -(b.d / 2 + off); }
        else if (side === 2) { lx = b.w / 2 + off; lz = along * b.d; }
        else { lx = -(b.w / 2 + off); lz = along * b.d; }
        const [x, zz] = toW(lx, lz);
        if (Math.abs(x) > B * 0.98 || Math.abs(zz) > B * 0.98) continue;
        const roll = R.r();
        if (roll < 0.30) {
          const hgt = rr(3.8, 6.6);
        } else if (roll < 0.60) put(S.sets.bush, x, 0.34, zz, rr(0, 6.28), rr(.7, 1.25), rr(.5, .95), rr(.7, 1.25));
        else if (roll < 0.82) put(S.sets.grassTuft, x, 0.3, zz, rr(0, 6.28), rr(.9, 1.7), rr(.8, 1.5), rr(.9, 1.7));
        else {
          const hgt = rr(3.0, 4.6), ry2 = rr(0, 6.28);
          const _tl = treeLook(x, zz);
          put(S.sets.acaciaTrunk, x, hgt / 2, zz, ry2, .85, hgt, .85, 0xffffff, _tl.lean);
          put(S.sets.acaciaCrown, x, hgt * 0.92, zz, ry2, rr(1.7, 2.5), rr(.7, 1.0), rr(1.7, 2.5), _tl.col, _tl.lean);
        }
      }
    }
  }

  // ===== ٣ب) حاجات على سطوح بيوت البلدة (خزانات مياه، تكييفات، دش، خلايا شمسية) =====
  {
    const th = (S.ctx && S.ctx.townHouses) || [];
    for (const b of th) {
      // ٨٦٣: البيوت المسطحة (خرسانة/محل) — interiors بتبني واجهتها كاملة: سقف مسطح + بروز
      // حيطة + بيت سلم + خزان مية. أي حاجة worldart بتضيفها فوقها (جمالون، أعمدة، شبابيك،
      // باب خشب) تكرار خالص — والفريم كان بيبان فيه سقف خشب طاير فوق بلوك خرسانة.
      if (b.flatRoof) continue;
      const c = Math.cos(b.r || 0), sn = Math.sin(b.r || 0);
      const toW = (lx, lz) => [b.x + lx * c + lz * sn, b.z - lx * sn + lz * c];
      const k = 2 + Math.floor(R.r() * 3);       // ٢-٤ حاجة على كل سطح
      for (let i = 0; i < k; i++) {
        const lx = rr(-b.w * 0.32, b.w * 0.32), lz = rr(-b.d * 0.32, b.d * 0.32);
        const [x, zz] = toW(lx, lz);
        const roll = R.r(), ry = rr(0, 6.28);
        if (roll < 0.34) put(S.sets.waterTank, x, b.h + 0.48, zz, ry);
        else if (roll < 0.62) put(S.sets.roofAC, x, b.h + 0.32, zz, ry);
        else if (roll < 0.82) put(S.sets.dish, x, b.h + 0.14, zz, ry, 1, 1, 1, 0xffffff, -0.5);
        else put(S.sets.solarPanel, x, b.h + 0.12, zz, ry, 1, 1, 1, 0xffffff, -0.35);
      }
    }
  }

  // ===== ٣ح) مستودعات: أعمدة + سقف جمالون عالي + حواف معدنية + أرضية =====
  try {
    const zt = (S.zones || []).find(z => z.id === 'town') || (S.zones || [])[0];
    if (zt) {
      const spots = [[-zt.r * 0.42, -zt.r * 0.30], [zt.r * 0.38, zt.r * 0.26]];
      for (const [ox, oz] of spots) {
        const x = zt.x + ox, zz = zt.z + oz;
        if (blocked(x, zz, 8)) continue;
        // ٨٣١: كان W=14,D=10,H=4.8 وسقف جمالون ٥.٤م + شرايطين معدنيين ١٦م طايرين
        // في الهوا (٤.٩م و١٠.٢م) وشعاع تاج — علي شافهم كأجسام طايرة/بلاطات رمادية.
        // بقوا مستودع صغير بحيطان صاج وسقف منخفض ملزوق على الحيطة، ومن غير شرايط.
        const W = 8, D = 6, H = 3.4, ry = rr(0, 3.14);
        const c = Math.cos(ry), sn = Math.sin(ry);
        const toW = (lx, lz) => [x + lx * c + lz * sn, zz - lx * sn + lz * c];
        put(S.sets.floorPatch, x, 0.04, zz, ry, W + 3, 1, D + 3, 0xffffff, -Math.PI / 2);
        for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) {
          const lx = -W / 2 + (i / 3) * W, lz = sd * (D / 2);
          const [px, pz] = toW(lx, lz);
          put(S.sets.post, px, H / 2, pz, ry, 0.26, H, 0.26);
        }
        // حيطان صاج على الأربع جهات — من غيرها السقف بيبان طاير في الهوا
        for (const sd of [-1, 1]) {
          const [fx, fz] = toW(0, sd * (D / 2));
          put(S.sets.trimMetal, fx, H / 2, fz, ry, W, H / 0.16, 1);
          const [qx, qz] = toW(sd * (W / 2), 0);
          put(S.sets.trimMetal, qx, H / 2, qz, ry + Math.PI / 2, D, H / 0.16, 1);
        }
        put(S.sets.roofGable, x, H + 0.04, zz, ry, W + 0.7, 1.5, D + 0.7);
      }
    }
  } catch (e) { try { console.warn('[worldart] warehouses:', e && e.message || e); } catch (x) {} }

  // ===== ٣ج) جمالون على بيوت البلدة =====
  // ٩١٢/٩١٣: الشبابيك والباب وأعمدة الأركان والجمالون اتشالوا من هنا — interiors بيبني الأربعة
  // على نفس المستطيل وبنفس الارتفاع، والسقف بلاطة + درابزين. كلهم في SHELL_OWNS.
  // العقد نفسه في SHELL_OWNS (world.js) — الباس ما بيكتبش قاعدة تانية من عنده.
  try {
    const th = (S.ctx && S.ctx.townHouses) || [];
    for (const b of th) {
      for (const p of facadePlanFor(b)) put(S.sets[p.set], p.x, p.y, p.z, p.ry, p.sx, p.sy, p.sz);
    }
  } catch (e) { try { console.warn('[worldart] roofs:', e && e.message || e); } catch (x) {} }

  // ===== ٤) نثر الصحرا: شجر سنط وحشيش وشجيرات وصخور على كل الخريطة =====
  // كله InstancedMesh (مجموعة واحدة لكل نوع) — يعني draw calls زيادة بالثلاثة بس.
  {
    const smallMap = !!(S.json && S.json.__clusters);
    const nD = Math.round(B * 1.95 * (smallMap ? 0.55 : 1));   // خريطة صغيرة: -٧٠٪ من النثر
    // على الخريطة الصغيرة: النثر مسموح حوالين التجمعات وعلى خطوط ما بينها بس — الباقي صحرا فاضية
    const segDist = (x, zz) => {
      let best = 1e9;
      for (let i = 0; i < S.zones.length; i++) {
        const a = S.zones[i];
        for (let k = 0; k < S.zones.length; k++) {
          if (k === i) continue;
          const b = S.zones[k];
          const dx = b.x - a.x, dz = b.z - a.z;
          const L = dx * dx + dz * dz || 1;
          let t = ((x - a.x) * dx + (zz - a.z) * dz) / L;
          t = Math.max(0, Math.min(1, t));
          const d = Math.hypot(x - (a.x + dx * t), zz - (a.z + dz * t));
          if (d < best) best = d;
        }
      }
      return best;
    };
    // ٨٠٦: الشجر مجموعات كثيفة في بقع وفاضي في غيرها — مش توزيع منتظم زي مشط
    const CL = [];
    for (let i = 0; i < 18; i++) {
      const a = R.r() * 6.283, rad = Math.sqrt(R.r()) * B * 0.86;
      CL.push({ x: Math.cos(a) * rad, z: Math.sin(a) * rad, r: rr(8, 18) });
    }
    const inCluster = (x, zz) => { for (const c of CL) if (Math.hypot(x - c.x, zz - c.z) < c.r) return true; return false; };
    for (let i = 0; i < nD; i++) {
      const x = rr(-B * 0.97, B * 0.97), zz = rr(-B * 0.97, B * 0.97);
      if (blocked(x, zz, 1.6)) continue;
      if (inSpawnClear(x, zz)) continue;
      let inZone = false;
      for (const z of S.zones) if (Math.hypot(x - z.x, zz - z.z) < z.r * 0.92) { inZone = true; break; }
      if (smallMap && !inZone && segDist(x, zz) > 14) continue;
      const roll = R.r();
      if (inZone) {
        // جوه المناطق: خضرة أكتر وشجيرات صغيرة
        if (roll < 0.42) put(S.sets.grassTuft, x, 0.3, zz, rr(0, 6.28), rr(.8, 1.5), rr(.7, 1.3), rr(.8, 1.5));
        else if (roll < 0.72) put(S.sets.bush, x, 0.34, zz, rr(0, 6.28), rr(.6, 1.1), rr(.45, .8), rr(.6, 1.1));
        else if (roll < 0.88) {
          const hgt = rr(3.4, 5.2), ry2 = rr(0, 6.28);
          const _tl = treeLook(x, zz);
          put(S.sets.acaciaTrunk, x, hgt / 2, zz, ry2, 1, hgt, 1, 0xffffff, _tl.lean);
          put(S.sets.acaciaCrown, x, hgt * 0.92, zz, ry2, rr(2.0, 2.9), rr(.75, 1.05), rr(2.0, 2.9), _tl.col, _tl.lean);
          put(S.sets.acaciaCrown, x + rr(-.3, .3), hgt * 1.12, zz + rr(-.3, .3), ry2 + 0.7, rr(1.1, 1.7), rr(.5, .8), rr(1.1, 1.7));
        } else put(S.sets.dryShrub, x, 0.3, zz, rr(0, 6.28), rr(.8, 1.3), rr(.6, 1), rr(.8, 1.3));
      } else if (roll < 0.30) {
        if (!inCluster(x, zz)) continue;
        put(S.sets.grassTuft, x, 0.3, zz, rr(0, 6.28), rr(.7, 1.6), rr(.6, 1.4), rr(.7, 1.6));
      } else if (roll < 0.50) {
        if (!inCluster(x, zz)) continue;
        put(S.sets.dryShrub, x, 0.3, zz, rr(0, 6.28), rr(.7, 1.4), rr(.5, 1.1), rr(.7, 1.4));
      } else if (roll < 0.68) {
        // كومة صخور: ٢-٤ حجر جنب بعض
        const k = 2 + Math.floor(R.r() * 3);
        for (let q = 0; q < k; q++) {
          put(S.sets.rock, x + rr(-1.2, 1.2), rr(.15, .35), zz + rr(-1.2, 1.2), rr(0, 6.28), rr(.4, 1.3), rr(.3, 1.0), rr(.4, 1.3));
        }
      } else if (roll < 0.84) {
        if (!inCluster(x, zz)) continue;
        const hgt = rr(3.6, 5.6), ry2 = rr(0, 6.28);
        put(S.sets.acaciaTrunk, x, hgt / 2, zz, ry2, 1.1, hgt, 1.1);
        put(S.sets.acaciaCrown, x, hgt * 0.92, zz, ry2, rr(2.2, 3.2), rr(.8, 1.15), rr(2.2, 3.2));
        put(S.sets.acaciaCrown, x + rr(-.35, .35), hgt * 1.15, zz + rr(-.35, .35), ry2 + 1.1, rr(1.2, 1.9), rr(.55, .85), rr(1.2, 1.9));
      } else if (roll < 0.94) {
        // مجموعة نخل: ٢-٣ نخلات جنب بعض (زي الواحات)
        const k = 2 + Math.floor(R.r() * 2);
        for (let q = 0; q < k; q++) {
          const hgt = rr(4.5, 7.2);
          const px = x + rr(-2.2, 2.2), pz = zz + rr(-2.2, 2.2);
        }
      } else if (roll < 0.97) {
        // ٨٩٦: حيطة مهدومة. قبل كده كانت بتترمي على ارتفاع عشوائي (٠٫٢٥–٠٫٥٥م) وبتباعد ١٫٦م
        // فكانت بتطلع ألواح مايلة على الهوا (واحد لوحده عند 5.52,0.39,8.22 في الحارة).
        // دلوقتي: متلاصقة (خطوة = عرض اللوح × المقاس) وقاعدة اللوح على الأرض بالظبط.
        const ry2 = rr(0, 6.28), k = 2 + Math.floor(R.r() * 2);
        let runx = x, runz = zz;
        for (let q = 0; q < k; q++) {
          const sx2 = rr(.85, 1.0), sy2 = rr(.55, .95);
          put(S.sets.fence, runx, 0.475 * sy2 - 0.05, runz, ry2 + rr(-0.08, 0.08), sx2, sy2, 1, 0xa89a86);
          runx += Math.cos(ry2) * 2.2 * sx2 * 0.96; runz += Math.sin(ry2) * 2.2 * sx2 * 0.96;
        }
      } else {
        // شجرة ميتة: جذع مايل + فرعين
        const hgt = rr(2.6, 4.2), ry = rr(0, 6.28);
        put(S.sets.acaciaTrunk, x, hgt / 2, zz, ry, .7, hgt, .7, 0x6a5a48, 0.22);
        put(S.sets.acaciaTrunk, x + Math.cos(ry) * .5, hgt * .8, zz + Math.sin(ry) * .5, ry + 1.1, .35, hgt * .45, .35, 0x6a5a48, 0.5);
      }
    }
  }

  // ===== ٣) أعمدة كهربا وأسلاك بين المحطة والبلدة =====
  // ٧٧٣: الخريطة الصغيرة عندها زون واحد بس — S.zones[2] كان undefined وbuild() بيموت من هنا
  const poleA = S.zones[2] || S.zones[0], poleB = S.zones[0];
  if (!poleA || !poleB) { /* مفيش زون = مفيش أعمدة */ } else {
  // ٨٩٣: خط الأعمدة كان بيمشي مستقيم بين مركز زونين، يعني في نص الحارة بالظبط (wa_pole وسط
  // الطريق في اللقطات). بنزيح الخط عمودي على الشارع لعرض الحارة/٢ + هامش، وبنشيّك مستطيل
  // الحارة نفسه كمان (لو الشارع ملتوي)، فالأعمدة تمشي على حرف الطريق.
  const _dxs = poleB.x - poleA.x, _dzs = poleB.z - poleA.z;
  const _L = Math.hypot(_dxs, _dzs) || 1;
  const _nx = -_dzs / _L, _nz = _dxs / _L;
  const _side = 4.6;
  const _zs = S.zones || [];
  const _segs = _zs.map((a, i) => { const b = _zs[(i + 1) % _zs.length]; return [a.x, a.z, b.x, b.z]; });
  const inLane = (x, z) => {
    for (let i = 0; i < _segs.length; i++) {
      const s2 = _segs[i], vx = s2[2] - s2[0], vz = s2[3] - s2[1];
      const l2 = vx * vx + vz * vz || 1;
      let tt = ((x - s2[0]) * vx + (z - s2[1]) * vz) / l2;
      tt = Math.max(0, Math.min(1, tt));
      if (Math.hypot(x - (s2[0] + vx * tt), z - (s2[1] + vz * tt)) < 3.4) return true;
    }
    return false;
  };
  const nP = 7, pts = [];
  for (let i = 0; i < nP; i++) {
    const t = i / (nP - 1);
    const x = poleA.x + _dxs * t + _nx * _side + rr(-1.2, 1.2);
    const zz = poleA.z + _dzs * t + _nz * _side + rr(-1.2, 1.2);
    if (blocked(x, zz, 1.5) || inLane(x, zz)) { pts.push(null); continue; }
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
  }
  // صومعتين في المزرعة
  const farm = S.zones.find(z => z && z.id === 'farm') || S.zones[1] || S.zones[0];
  if (farm && S.sets.silo) {
    put(S.sets.silo, farm.x + 8, 4.5, farm.z - 6, 0, 1, 9, 1);
    put(S.sets.siloCap, farm.x + 8, 9 + 0.55, farm.z - 6, 0, 1, 1, 1);
    put(S.sets.siloLadder, farm.x + 8, 4.5, farm.z - 6 + 2.14, 0, 1, 9, 1);
    put(S.sets.silo, farm.x + 13, 3.4, farm.z - 6, 0, 0.8, 6.8, 0.8);
    put(S.sets.siloCap, farm.x + 13, 6.8 + 0.44, farm.z - 6, 0, 0.8, 0.8, 0.8);
    put(S.sets.siloLadder, farm.x + 13, 3.4, farm.z - 6 + 1.72, 0, 0.8, 6.8, 1);
  }

  // ===== ٤ب) حل العربيات المركونة =====
  // الأولوية: نداء جماعي واحد (InstancedMesh من فريق العربيات) → بعدين فردي → بعدين صندوق
  {
    const spots = S.carSpots || [];
    if (spots.length) {
      const bulk = parkedCarsMeshFor(spots);
      if (bulk) {
        group.add(bulk);
        S.parkedCars = spots.length;
        S.parkedMode = 'instanced';
      } else {
        let made = 0;
        for (const c of spots) {
          const m = parkedCarMeshAt(c.x, c.z, c.ry);
          if (m) { m.position.set(c.x, 0, c.z); m.rotation.y = c.ry; group.add(m); made++; }
          else { put(S.sets.carBody, c.x, 0.5, c.z, c.ry); put(S.sets.carCabin, c.x, 1.15, c.z, c.ry); }
        }
        S.parkedCars = made || spots.length;
        S.parkedMode = made ? 'mesh' : 'box';
      }
    }
    S.carSpots = [];
  }

  // ٧٦٢: تفاصيل قريبة — حصى وحشيش صغير منتشر في الساحة كلها عشان الأرض ما تبقاش بلاطة
  /* ٨٨٠: كان ٤٢٠٠ عنصر و٥٥٪ منهم «grassTuft» — مخاريط خضرا واقفة في نص الشارع،
     والحجارة الصغيرة (dryShrub/rock) مبعوترة على الأرض كلها. العدد ١٠٠٠
     ونصيب الخضرة ٨٪ بس، والحصى الصغير هو اللي بيملا. */
  for (let i = 0; i < 1000; i++) {
    const x = rr(-B * 0.95, B * 0.95), zz = rr(-B * 0.95, B * 0.95);
    if (blocked(x, zz, 0.6)) continue;
    const roll = R.r();
    if (roll < 0.08) put(S.sets.grassTuft, x, 0.2, zz, rr(0, 6.28), rr(.5, .9), rr(.4, .7), rr(.5, .9));
    else if (roll < 0.40) put(S.sets.dryShrub, x, 0.14, zz, rr(0, 6.28), rr(.35, .6), rr(.3, .5), rr(.35, .6));
    else put(S.sets.rock, x, 0.05, zz, rr(0, 6.28), rr(.12, .30), rr(.10, .22), rr(.12, .30));
  }

  /* ٩٩٠: بقع عشب طويل — ١٦ بقعة × ~٢٥ خصلة، كلها في InstancedMesh واحد. */
  for (let p2 = -1; p2 < 40; p2++) {
    const _fixed = p2 < 0;
    /* ٩٩٤: البقع على حواف الشارع والحيشان والساحات — مش على الطريق. نجرب لحد ٢٤ موضع
       ونقبل أول واحد بعيد عن الطريق (٤٫٨م) وعن المباني (pad ٤٫٨). مفيش موضع = مفيش بقعة. */
    let cx = 0, cz = 0, ok = _fixed;
    if (!_fixed) {
      for (let k = 0; k < 24; k++) {
        cx = rr(-B * 0.85, B * 0.85); cz = rr(-B * 0.85, B * 0.85);
        if (!laneHit(cx, cz, 4.8) && !blocked(cx, cz, 4.8)) { ok = true; break; }
      }
    }
    if (!ok) continue;
    const _br = _fixed ? 3.6 : 4.6;
    if (!blocked(cx, cz, 1.0) && !laneHit(cx, cz, _br)) put(S.sets.grassBase, cx, 0.035, cz, 0, _br, _br, 1, null, -Math.PI / 2);
    const n = 80 + Math.floor(R.r() * 30);
    for (let i = 0; i < n; i++) {
      const x = cx + (R.r() - 0.5) * (_fixed ? 6.4 : 8.4), zz = cz + (R.r() - 0.5) * (_fixed ? 6.4 : 8.4);
      if (blocked(x, zz, 0.5) || laneHit(x, zz, 3.6)) continue;
      put(S.sets.tallGrass, x, 0, zz, rr(0, 6.28), rr(0.9, 1.3), rr(0.95, 1.2), rr(0.9, 1.3));
    }
  }

  try { if (typeof window !== 'undefined') window.__GRASSN = (S.sets.tallGrass && S.sets.tallGrass.items.length) || 0; } catch (e) {}
  // ===== ٥) تحويل كل مجموعة لـInstancedMesh =====
  let draws = 0;
  const counts = {};
  for (const name in S.sets) {
    const s = S.sets[name];
    if (!s.items.length) continue;
    const flat = (s.name === 'door' || s.name === 'window' || s.name === 'patch' || s.name === 'road' || s.name === 'hole');
    const leafy = !!s.leaf, texd = s.tex === 'wood';
    const twoSided = (flat || leafy || s.flat) ? THREE.DoubleSide : THREE.FrontSide;
    const mat = texd
      ? new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.02, side: twoSided })
      : new THREE.MeshLambertMaterial({ color: 0xffffff, side: twoSided });
    try {
      if (leafy) { mat.map = leafTexture(); mat.alphaTest = 0.45; mat.transparent = false; }
      if (texd) { mat.map = plankTexture(); const nm = plankNormal(); if (nm) { mat.normalMap = nm; mat.normalScale = new THREE.Vector2(0.85, 0.85); } }
    } catch (e) { try { console.warn('[worldart] tex:', name, e && e.message || e); } catch (x) {} }
    /* ٩٩٣: ريح على العشب الطويل. إزاحة في الـvertex قبل ما instanceMatrix تتطبّق:
       مربّع الارتفاع عشان القاعدة تثبت والطرف يتلوّح. مفيش تراينجل ولا draw call زيادة. */
    if (s.name === 'tallGrass') {
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = _windU;
        sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
  float _wy = max(transformed.y, 0.0);
  float _wox = instanceMatrix[3][0], _woz = instanceMatrix[3][2];
  float _ws = sin(uTime * 1.6 + _wox * 0.55 + _woz * 0.75) * 0.055 + sin(uTime * 2.9 + _wox * 1.7) * 0.02;
  transformed.x += _ws * _wy * _wy;
  transformed.z += _ws * 0.55 * _wy * _wy;
#endif`);
      };
      mat.customProgramCacheKey = () => 'tallgrass-wind';
      startWind();
    }
    // الشبابيك والأبواب المسطّحة: ضوء ذاتي بسيط عشان ما تطلعش بقع سودا لما الشمس تبقى في ضهرها
    if (s.name === 'window') {                                  // ٨٧٣: زجاج موحّد
      mat.color.setHex(GLASS.base); mat.emissive = new THREE.Color(GLASS.emissive);
      mat.emissiveIntensity = GLASS.emissiveI; mat.transparent = true;
      mat.opacity = GLASS.opacity; mat.depthWrite = false;
    } else if (s.name === 'door') { mat.emissive = new THREE.Color(0x3a2c1e); mat.emissiveIntensity = 1; }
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
    registerWorldMesh(im);
    draws++;
    counts[name] = s.items.length;
  }
  S.scene.add(group);
  // ٩١٤: لو pass الـPBR خلص قبل ما نخلص بناء (الترتيب مش مضمون: هو على بروميس تكستشرات،
  // وإحنا على fetch خريطة)، الميشات المسجّلة فوق عمرها ما هتتلبّس. نفس دالة التلبيس المتأخر
  // ونفس القاعدة — مش قاعدة تانية. لو التكستشرات لسه مش جاهزة بترجع ٠ بهدوء والـpass بيلحقها.
  try { dressLateMeshes(S.ctx && S.ctx.worldMeshes); } catch (e) {}
  // ===== ٦) الأرض: تكستشرات حقيقية + طبقة تدرّج + ديكالز =====
  try { applyGroundTextures(j); } catch (e) {}
  try { buildGroundOverlay(j, B); draws++; } catch (e) {}
  if (DECALS_ON) buildDecals(j, B).then(n => { if (n) { S.draws++; S.counts.decals = n; } }).catch(e => { try { console.warn('worldart decals failed:', e && e.message || e); } catch (x) {} });
  try { buildEnvProps(S.ctx || { scene: S.scene }, group); } catch (e) { try { console.warn('env props failed', e && e.message); } catch (x) {} }
  S.draws = draws;
  S.counts = counts;
  S.built = true;
  return draws;
}


// ===========================================================================
// الأرض والجو (بريف الديكور البصري: أولوية ١ و٤)
// ===========================================================================
const ASSET_SURF = 'assets/env/surf/';
const ASSET_DEC = 'assets/env/decals/';
const TL = new THREE.TextureLoader();
const TCACHE = {};
function tex(url, rep) {
  const k = url + '|' + rep;
  if (TCACHE[k]) return TCACHE[k];
  const t = TL.load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  TCACHE[k] = t;
  return t;
}
const SURF_FOR = {
  sand: 'surf_earth_dry.jpg',
  dirt_road: 'surf_earth_dry.jpg',
  paving: 'surf_gravel.jpg',
  stone: 'surf_stone_face.jpg',
  concrete: 'surf_plaster_gray.jpg',
  mud_brick: 'surf_plaster_brown.jpg',
  default: 'surf_earth_dry.jpg',
};

// ٧٧٤: الميه كانت بتترسم بلون الرمل (مفيش فرع ليها في applyGroundTextures) فمش باينة خالص.
// دلوقتي: كانفس موجات أزرق + شفافية + لمعة عالية، وبيتحرك في update().
// ٨٧١: الميّة كانت مادة واحدة بـrepeat ثابت (٦٧×١٨) — ده كان مضبوط على صندوق ٢٠٠×٥٥م بس.
// أي صندوق تاني كان بياخد نفس التكرار فبلاطته بتتمدّد: صندوق ١٢٠×٤٠ كان بيطلع ١٫٧٩×٢٫٢٢م
// (نسبة ٠٫٨١) وصندوق ٤٠٠×٦٠ كان ٥٫٩٧×٣٫٣٣م (نسبة ١٫٧٩). دلوقتي التكرار بيتحسب من مقاس
// الصندوق نفسه: بلاطة ٣م × ٣م على أي مقاس، ومادة لكل مقاس (الكاش بالمفتاح).
const _waterMats = {};
let _waterCv = null;
function waterCanvas() {
  if (_waterCv) return _waterCv;
  const N = 256, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const x = cv.getContext('2d');
  x.fillStyle = '#1b4a60'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 90; i++) {
    const y = Math.random() * N, a = 0.05 + Math.random() * 0.11;
    x.strokeStyle = 'rgba(196,228,242,' + a.toFixed(3) + ')';
    x.lineWidth = 0.6 + Math.random() * 1.8;
    x.beginPath(); x.moveTo(0, y);
    for (let px = 0; px <= N; px += 12) x.lineTo(px, y + Math.sin(px * 0.045 + i) * 2.4);
    x.stroke();
  }
  for (let i = 0; i < 40; i++) {                       // لمعات قصيرة
    const px = Math.random() * N, py = Math.random() * N;
    x.strokeStyle = 'rgba(235,248,255,' + (0.10 + Math.random() * 0.18).toFixed(3) + ')';
    x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 6 + Math.random() * 14, py); x.stroke();
  }
  _waterCv = cv;
  return cv;
}
export function waterMat(w, d) {
  const W = Math.max(1, +w || 200), D = Math.max(1, +d || 55);
  const rx = Math.max(1, Math.round(W / 3.0)), ry = Math.max(1, Math.round(D / 3.0));
  const key = rx + 'x' + ry;
  if (_waterMats[key]) return _waterMats[key];
  const t = new THREE.CanvasTexture(waterCanvas());
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  // ٨٦١: كان repeat(2,12) = شد ٢١:١. ٨٧١: بقى من مقاس الصندوق (بلاطة ٣م مربعة).
  t.repeat.set(rx, ry);
  t.userData = { tile: [Math.round(W / rx * 100) / 100, Math.round(D / ry * 100) / 100] };
  const m = new THREE.MeshStandardMaterial({
    map: t, color: 0xa8d4e8, transparent: true, opacity: 0.86,
    roughness: 0.06, metalness: 0.45, envMapIntensity: 1.7,
  });
  m.depthWrite = false;
  m.userData.water = { w: W, d: D, rx, ry };
  _waterMats[key] = m; S.waterMat = m; S.waterMats = _waterMats;
  return m;
}


// ٨٧٠: كسر تكرار البلاطة (٨م) في طبقة الأرض.
// قِسنا تكستشر العشب: الحرف مش متقطع (نسبة عدم الاتصال ١٫٠٤× زي أي عمودين جوه الصورة) —
// يعني «الخطوط» اللي بتشوفها مش درز في التكستشر، دي البلاطة نفسها بتعيد نمطها كل ٨م بالظبط
// فالعين بتقفل على الشبكة. الحل: تشويه UV بضوضاء بطيئة (خلية ~٤٨م) عشان بلاطتين متجاورتين
// عمرهم ما يتطابقوا، وتعديل لمعان على خلية ٦٠م عشان الجيران يختلفوا في السطوع كمان.
const BT_GLSL = `
varying vec2 vBTw;
uniform vec3 uBT;
float btH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float btN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(btH(i), btH(i + vec2(1.0, 0.0)), f.x), mix(btH(i + vec2(0.0, 1.0)), btH(i + vec2(1.0, 1.0)), f.x), f.y); }
float btF(vec2 p){ return btN(p) * 0.55 + btN(p * 2.03 + 7.1) * 0.30 + btN(p * 4.11 + 13.7) * 0.15; }
`;
function breakTiling(mat, o) {
  o = o || {};
  const warp = o.warp === undefined ? 0.18 : o.warp;      // بالبلاطة: ٠٫١٨ × ٨م ≈ ١٫٤م
  const lum = o.lum === undefined ? 0.16 : o.lum;         // ±١٦٪ على خلية ٦٠م
  const cell = o.cell === undefined ? 1 / 60 : o.cell;
  const seed = o.seed || 0;
  const uni = { uBT: { value: new THREE.Vector3(cell, warp, lum) }, uBTs: { value: seed } };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uBT = uni.uBT; sh.uniforms.uBTs = uni.uBTs;
    sh.vertexShader = 'varying vec2 vBTw;\n' + sh.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n\tvBTw = (modelMatrix * vec4(position, 1.0)).xz;');
    sh.fragmentShader = BT_GLSL + '\nuniform float uBTs;\n' + sh.fragmentShader
      .replace('#include <map_fragment>', `
#ifdef USE_MAP
  vec2 btw = vBTw * 0.021 + uBTs;                     // خلية ~٤٨م
  vec2 btuv = vMapUv + vec2(btF(btw), btF(btw + 19.3)) * uBT.y;
  vec4 sampledDiffuseColor = texture2D( map, btuv );
  diffuseColor *= sampledDiffuseColor;
#endif
  diffuseColor.rgb *= 1.0 + (btF(vBTw * uBT.x + uBTs * 3.7) - 0.5) * 2.0 * uBT.z;
`);
    mat.userData.btShader = sh;
  };
  mat.customProgramCacheKey = () => 'bt-v1-' + cell + '_' + warp + '_' + lum + '_' + seed;
  mat.needsUpdate = true;
  return mat;
}

// تكستشر الأرض: بدل تكرار noise ٨٣ مرة على الخريطة، بلاطة ~٧م + طبقة تانية بمقياس مختلف
/* ٩٠٨: الـpass ده بيكتب على المادة نفسها (color وmap). لو المادة مشتركة بين ميشين، الكتابة
   كانت بتروح على الاتنين مرة واحدة. قبل أي كتابة الميش بياخد نسخته، مرة واحدة بس لكل ميش. */
export function ownMaterial(m) {
  if (!m || !m.material) return m && m.material;
  if (m.userData && m.userData.matOwned) return m.material;
  const old = m.material;
  m.material = (old && typeof old.clone === 'function') ? old.clone() : old;
  m.userData = m.userData || {};
  m.userData.matOwned = true;
  return m.material;
}

/* ٩٤٤: النجيلة كانت «سجادة» أخضر مسطح: بلاطة حبيبات ٤م وطبقة ماكرو ٢٤٠م — يعني تكرار
   واحد على خريطة ٦٤م، فمفيش أي تفاوت في الكادر. أرقام النجيلة بقت: حبيبات ٢٫٢م (بتبان
   تحت رجل اللاعب)، بقع ٧٫٥م، ماكرو ٣٤م (دورتين على عرض الساحة)، وتدرّج ظل/نور أوسع
   (٠٫٧٢–١٫٢٤) عشان الـgL يحرّك تدرّج الأخضر. الرمل زي ما هو بالظبط. */
const GRASS_TILES = { nearTile: 2.2, farTile: 7.5, macroTile: 34.0, fade0: 18, fade1: 70, shadeLo: 0.72, shadeHi: 1.24 };
/* ٩٥٣: أرض حجر أحمر متشقق — PBR كامل (color + normal + rough) من باندل الأصول.
   لوك 'paving' في ميتا الماب بياخدها بدل الرمل الإجرائي. مادة واحدة متخزنة لكل مقاس. */
const ASSET_ENVTEX = 'assets/env/tex/';
const _pavCache = {};
function pavingGround(sizeM, repIn) {
  const key = Math.round(sizeM) + '@' + (repIn || 0);
  if (_pavCache[key]) return _pavCache[key];
  const rep = repIn || Math.max(4, Math.round(sizeM / 7));
  const L = new THREE.TextureLoader();
  const mk = (slot, srgb) => {
    const t = L.load(ASSET_ENVTEX + 'cracked_red_ground_' + slot + '.jpg');
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8;
    if (srgb && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const m = new THREE.MeshStandardMaterial({ map: mk('color', true), normalMap: mk('normal', false),
    roughnessMap: mk('rough', false), color: 0xffffff, roughness: 1.0, metalness: 0.0 });
  m.normalScale = new THREE.Vector2(1.0, 1.0);
  m.userData.pavKind = 'cracked_red';
  _pavCache[key] = m; return m;
}
function grassOpts(sizeM, sat, tint) {
  return Object.assign({ sizeM, normalScale: 1.0, roughness: 0.97, color: 0xffffff, sat, tint, grass: true }, GRASS_TILES);
}

function applyGroundTextures(j) {
  const ms = (S.ctx && S.ctx.worldMeshes) || [];
  const _gid = (j && (j.id || (j.meta && j.meta.map_id))) || S.mapId;
  let n = 0;
  for (const g of (j.ground || [])) {
    let m = null;
    for (const x of ms) {
      if (!x.material || !x.position) continue;
      /* ٩٤٣: المطابقة بقت في mapterrain (groundMeshMatches) عشان تتعامل مع PlaneGeometry
         كمان — بلاطة arena_floor بتتبني Plane ومكانش ليها depth، فكانت بتتفوّت. */
      if (groundMeshMatches(x.geometry && x.geometry.parameters, g, x.position)) { m = x; break; }
    }
    if (!m) {
      // ٧٧٧: الخريطة بتتغير بالحجم بعد التوليد فمطابقة المقاس بتفشل — للميه بنطابق بالمركز فقط
      if ((g.material || '') === 'water') {
        let best = null, bd = 1e9;
        for (const x of ms) {
          if (!x.material || !x.position) continue;
          const d = Math.hypot(x.position.x - g.position[0], x.position.z - g.position[2]);
          if (d < bd) { bd = d; best = x; }
        }
        if (best && bd < 6) { m = best; S.waterFuzzy = (S.waterFuzzy || 0) + 1; }
      }
    }
    if (!m) { if ((g.material || '') === 'water') S.waterMiss = (S.waterMiss || 0) + 1; continue; }
    const kind = g.material || 'sand';
    /* ٩٤٦: لو الميش متلبّس خلاص بنفس النوع وبنفس الخريطة، منعيدش نبني المادة.
       كل نداء كان بيعمل sandGround جديد (مادة + uni) ويرمي القديمة، والنداءات
       المتكررة كانت بتعمل churn على المادة كل فريم. العلامة على المادة نفسها مش
       على الميش: لو باس الإضاءة بدّل المادة، العلامة تروح ونعيد التلبيس (صح). */
    if (m.material && m.material.userData && m.material.userData.gdKind === kind
        && m.material.userData.gdMap === _gid) { n++; continue; }
    if (kind === 'water') S.waterHit = (S.waterHit || 0) + 1;
    const tile = g.id === 'ground_main' ? 14 : 9;
    const rep = Math.max(2, Math.round(Math.max(g.size[0], g.size[2]) / tile));
    ownMaterial(m);   // ٩٠٨: نسخة خاصة بالميش قبل أي كتابة على اللون أو الخريطة
    // الرمل والطريق: مادة تفاصيل من grounddetail (حبيبات ٤م + ماكرو ٢٤٠م + ريبل).
    // الكانفس الناعم القديم (smoothSand) كان بيطلع لون واحد من غير أي حبيبات — ده بديله.
    if (kind === 'sand' || kind === 'dirt_road' || kind === 'default') {
      const sizeM = Math.max(g.size[0], g.size[2]);
      /* ٩٣٧: الساحة بس بتاخد نجيلة — نفس مادة التفاصيل (حبيبات ٤م + ماكرو ٢٤٠م)
         بهدف أخضر بدل الرمل. البلدة (map_classic_falcon) أرضيتها وألوانها زي ما هي. */
      /* ٩٣٧: الخريطة بتتبني قبل ما S.mapId يتكتب، فبناخد الـid من JSON الخريطة نفسه
         (وإلا اللوك بيرجع رمل على كل الخرايط). */
      const _gl = groundLook(_gid, kind, g.id);
      /* ٩٥٥: لوحة `lighting_dunes` بتاعة lighting بتقعد على y=0، وأرضية الماب على y=-0.22،
         فكانت بتغطي الحجر الأحمر وتفضل هي اللي في الكادر. بننزّلها تحت الأرضية في ماب الرصف بس. */
      if (_gl.look === 'paving') { try { const _dn = S.scene && S.scene.getObjectByName('lighting_dunes'); if (_dn) _dn.position.y = -0.85; } catch (e) { } }
      /* ٩٥٧: ميش الأرضية بتاع الماب بيتبدّل عليه اللون/الخريطة بعدين (قاس 256×256 مش تكستشر
         الحجر 1024). فبدل ملاحقة الـUVs: بلين جديد ٦٤×٦٤ بـUV مظبوطة من three، بمادة الحجر
         بتكرار ١٦×١٦، والأرضية القديمة بتختفي. ماب الرصف بس. */
      if (_gl.look === 'paving') {
        try {
          if (!S.pavMesh) {
            const _g = new THREE.PlaneGeometry(sizeM, sizeM, 1, 1); _g.rotateX(-Math.PI / 2);
            const _mm = new THREE.Mesh(_g, pavingGround(sizeM, Math.round(sizeM / 4)));   // ٩٦٠: تكرار البلاطة من المقاس (٤م للبلاطة) بدل ١٦ الثابت — الأرض بقت ٩٦م
            _mm.position.set(g.position[0], 0.02, g.position[2]);
            _mm.receiveShadow = true; _mm.name = 'wa_paving_floor';
            _mm.material.userData.pavKind = 'cracked_red';
            S.scene.add(_mm); S.pavMesh = _mm;
            m.visible = false;
          } else if (m.visible) m.visible = false;
          if (S.pavMesh && m.visible) m.visible = false;
        } catch (e) { }
      }
      m.material = _gl.look === 'paving' ? pavingGround(sizeM) : _gl.look === 'grass' ? sandGround(grassOpts(sizeM, _gl.sat, _gl.tint)) : sandGround({
        sizeM: sizeM, nearTile: 4.0, farTile: 26.47, macroTile: 240.0,
        fade0: 45, fade1: 170, normalScale: 1.0, roughness: 0.97,
        // ٨٥٨: كان color دافي (0xc2a878) فوق صورة بنّية (متوسطها 172,151,107 = B−R −65) → تلوين
        // مرتين، والألابيدو الخطّي كان (0.223, 0.121, 0.027) أي R−B −0.196: بنّي غامق تقيل.
        // دلوقتي الخريطة بتتقري لومينانس وبتتلوّن بهدف الرمل الباهت (نفس أرقام lighting_desert_floor)،
        // والـcolor بقى محايد — الطريق الترابي أغمق شوية بمعامل رمادي بس مش برتقالي.
        color: kind === 'dirt_road' ? 0xd9d2c4 : 0xffffff,
        sat: _gl.sat, tint: _gl.tint, grass: _gl.look === 'grass',
      });
    } else if (kind === 'water') {
      m.material = waterMat(g.size && g.size[0], g.size && g.size[2]);   // ٨٧١: بمقاس الصندوق
      m.material.needsUpdate = true;
    } else if (kind === 'rock') {
      m.material.map = tex(ASSET_SURF + 'surf_stone_face.jpg', rep);
      m.material.color.setHex(0xbdb6a8);
      m.material.roughness = 0.92; m.material.metalness = 0.0;
      m.material.needsUpdate = true;
    } else if (kind === 'metal') {
      m.material.map = tex(ASSET_SURF + 'surf_metal_rust_tan.jpg', rep);
      m.material.color.setHex(0x9aa0a2);
      m.material.roughness = 0.55; m.material.metalness = 0.45;
      m.material.needsUpdate = true;
    } else if (kind === 'paving' || kind === 'concrete') {
      /* ٩٤٣: فرع البلاط كان بيكسّر أي أرضية نوعها concrete لـsmoothSand أبيض. بلاطة
         arena_floor في الساحة نوعها concrete ومقاسها ٦١×٦١م فوق ground_main — يعني كانت
         بتغطّي النجيلة بالكامل وده «السطح الأبيض» في الفريم. دلوقتي بيسأل groundLook الأول:
         لو اللوك نجيلة، بتاخد نفس مادة التفاصيل الخضرا؛ وباقي البلاط زي ما هو. */
      const _gc = groundLook(_gid, kind, g.id);
      if (_gc.look === 'grass') {
        m.material = sandGround(grassOpts(Math.max(g.size[0], g.size[2]), _gc.sat, _gc.tint));
      } else {
        m.material.map = smoothSand('#b6ada0', Math.max(6, Math.round(Math.max(g.size[0], g.size[2]) / 4)));
        m.material.color.setHex(0xffffff);
      }
    } else {
      m.material.map = tex(ASSET_SURF + (SURF_FOR[kind] || SURF_FOR.default), rep);
      m.material.color.setHex(0xfdf0d6);
    }
    m.material.needsUpdate = true;
    if (m.material.userData) { m.material.userData.gdKind = kind; m.material.userData.gdMap = _gid; }
    n++;
  }
  S.groundMeshes = n;
  S.groundDbg = (S.ctx.worldMeshes || []).filter(x => x.material && x.material.map).slice(0, 6)
    .map(x => (x.userData.kind || '?') + ':' + (x.material.map.image ? (x.material.map.image.src || 'canvas').toString().slice(-28) : 'nomap'));
  return n;
}

// رمل ناعم: تكستشر كانفس هادي (مفيش حصى) — بيتكرر على ~٩م
const SAND_CACHE = {};
function smoothSand(base, rep) {
  const k = base + '|' + rep;
  if (SAND_CACHE[k]) return SAND_CACHE[k];
  const S2 = 128;
  const cv = document.createElement('canvas'); cv.width = cv.height = S2;
  const x = cv.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, S2, S2);
  const rnd = rngOf(4242);
  for (let i = 0; i < 4200; i++) {
    const v = (rnd() - 0.5) * 16;
    const c = new THREE.Color(base);
    c.offsetHSL(0, 0, v / 255);
    x.fillStyle = '#' + c.getHexString();
    x.beginPath();
    x.arc(rnd() * S2, rnd() * S2, 1 + rnd() * 3.5, 0, 6.29);
    x.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 2;
  SAND_CACHE[k] = t;
  return t;
}

// ٨٠٢: عشب — الأرض خضرا مش رمل. تكستشر كانفس بيتكرر على ~٩م
const GRASS_CACHE = {};
const GRASS_NRM = {};
function smoothGrass(base, rep) {
  const k = base + '|' + rep;
  if (GRASS_CACHE[k]) return GRASS_CACHE[k];
  const N = 128;
  const cv = document.createElement('canvas'); cv.width = cv.height = N;
  const x = cv.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, N, N);
  const rnd = rngOf(9137);
  const cols = ['#4a5a28', '#5a6b33', '#647539', '#42521f', '#6b7d42'];
  const W9 = (px, py, fn) => { for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) fn(px + dx, py + dy); };
  for (let i = 0; i < 2600; i++) {
    x.fillStyle = cols[(rnd() * cols.length) | 0];
    x.globalAlpha = 0.35 + rnd() * 0.45;
    const px = rnd() * N, py = rnd() * N, rr2 = 1.5 + rnd() * 6;
    W9(px, py, (qx, qy) => { x.beginPath(); x.arc(qx, qy, rr2, 0, 6.29); x.fill(); });
  }
  x.globalAlpha = 1;
  for (let i = 0; i < 5200; i++) {
    const px = rnd() * N, py = rnd() * N, ln = 1.5 + rnd() * 4, a = (rnd() - 0.5) * 0.8 - Math.PI / 2;
    x.strokeStyle = rnd() > 0.5 ? '#7d9a4a' : '#3f5726';
    x.lineWidth = 0.8;
    W9(px, py, (qx, qy) => { x.beginPath(); x.moveTo(qx, qy); x.lineTo(qx + Math.cos(a) * ln, qy + Math.sin(a) * ln); x.stroke(); });
  }
  for (let i = 0; i < 90; i++) {
    x.fillStyle = 'rgba(120,96,62,' + (0.10 + rnd() * 0.18).toFixed(2) + ')';
    const px = rnd() * N, py = rnd() * N, rr3 = 2 + rnd() * 7;
    W9(px, py, (qx, qy) => { x.beginPath(); x.arc(qx, qy, rr3, 0, 6.29); x.fill(); });
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  try { GRASS_NRM[k] = normalTexFrom(cv, 1.8); } catch (e) { GRASS_NRM[k] = null; }
  GRASS_CACHE[k] = t;
  return t;
}

// طبقة تدرّج واحدة (draw call واحد) بvertex colors: طرق، زلط حوالين المباني، بقع أغمق
function buildGroundOverlay(j, B) {
  if (S.overlay) { S.scene.remove(S.overlay); S.overlay.geometry.dispose(); S.overlay.material.dispose(); S.overlay = null; }
  /* ٩٥٤: ماب طالب أرض حجر/رصف (meta.ground_look = paving) — الـoverlay الترابي بيتشال خالص.
     كان بيترسم فوق الحجر بطبقة رمل فاتحة ٤٠٪ عتامة، فالقياس طلع (233,209,165) بدل الحجر. */
  /* ٩٥٨: من غير نداء groundLook تالت — بنقرا المفتاح من ميتا الماب مباشرة (الحارسة بترفض
     أي نداء مكرر لنفس المفتاح). */
  if (j && j.meta && j.meta.ground_look === 'paving') return null;
  const size = B * 2.04;
  const seg = 72;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colArr = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const rnd = rngOf(hash((S.mapId || 'm') + 'ov'));
  const zones = S.zones || [];
  const roads = [];
  for (let i = 0; i < zones.length; i++) {
    const a = zones[i], b = zones[(i + 1) % zones.length];
    roads.push([a.x, a.z, b.x, b.z]);
  }
  const blds = (j.buildings || []).map(b => [b.position[0], b.position[2], Math.max(b.size[0], b.size[2]) / 2 + 2.5]);
  const noise = (x, z) => Math.sin(x * 0.07 + 1.3) * Math.cos(z * 0.055 - 0.7) * 0.5 + Math.sin((x + z) * 0.021) * 0.5;
  // ٨٧٥: الطبقة دي كانت عشب أخضر مثبّت على كل خريطة. على خريطة رمل بتبقى أكبر سطح في الكادر
  // وبتدهن الصحرا أخضر بـ٩٦٪ عتامة (المقاس على نفس البقعة: ٨٧,٧٩,٦١ من غيرها → ٦٩,٧٢,٥٣ معاها،
  // يعني G بقى فوق R). دلوقتي بتيجي من مادة الأرض بتاعة الخريطة نفسها: رمل→رمل، عشب→عشب.
  const _gk = ((j.ground || []).find(x => x.id === 'ground_main') || (j.ground || [])[0] || {}).material || 'sand';
  /* ٩٤١: في الساحة الأرضية نفسها تراب (dirt_road) فـ_green كان بيطلع false والـoverlay
     كان بيترسم رمل فاتح فوق كل حاجة. قرار الوالد (ج): في الساحة الـoverlay يفضل، بلون
     مايل للأخضر وبقع ترابية أغمق، وشفافية ٠٫٤٠. البلدة زي ما هي. */
  const _sahaOv = isSahaMap((j && (j.id || (j.meta && j.meta.map_id))) || S.mapId);
  const _green = _sahaOv || /grass|foliage|green|moss/i.test(_gk);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    let lum = 1.00 + noise(x, z) * 0.16 + (rnd() - 0.5) * 0.05;   // ٨٧٠: ٠٫١٠ ← ٠٫١٦ (تفاوت أكبر بين البلاطات)
    const _bc = _sahaOv ? SAHA_OVERLAY.base : (_green ? [0.56, 0.78, 0.38] : [0.55, 0.50, 0.39]);
    let r = _bc[0], g = _bc[1], bl = _bc[2];   // ٨٧٥: ٠٨٠٢ عشب · رمل للخرايط الرملية · ٩٤١ ساحة
    const dn = noise(x * 0.22 + 3, z * 0.22 - 9);
    if (dn > 0.42) {                                        // بقع ترابية جوه العشب
      const k2 = Math.min(1, (dn - 0.42) * 2.4);
      const pc = _sahaOv ? SAHA_OVERLAY.patch : [0.90, 0.70, 0.42];
      r = r * (1 - k2) + pc[0] * k2; g = g * (1 - k2) + pc[1] * k2; bl = bl * (1 - k2) + pc[2] * k2;
    }
    const big = noise(x * 0.075 + 21, z * 0.075 - 13);      // ٨٠٤: بقع كبيرة تكسر التكرار
    lum *= 1 + big * 0.34;                                   // ٨١٥: تباين على مقياس ٢–٥م (مرجع علي)
    const patch = noise(x * 0.045 - 31, z * 0.045 + 17);     // بقع ترابية كبيرة #8A7A55
    if (patch > 0.30) {
      const k3 = Math.min(1, (patch - 0.30) * 1.8) * 0.85;
      r = r * (1 - k3) + 0.541 * k3; g = g * (1 - k3) + 0.478 * k3; bl = bl * (1 - k3) + 0.333 * k3;
    }
    // طرق ترابية: أفتح وأدفى مع حواف مهترية
    for (const rd of roads) {
      const dx = rd[2] - rd[0], dz = rd[3] - rd[1];
      const L = Math.hypot(dx, dz) || 1;
      const t = Math.max(0, Math.min(1, ((x - rd[0]) * dx + (z - rd[1]) * dz) / (L * L)));
      const px = rd[0] + dx * t, pz = rd[1] + dz * t;
      const d = Math.hypot(x - px, z - pz) + (rnd() - 0.5) * 0.8;
      if (d < 5.0) { const k = 1 - d / 5.0; lum += 0.05 * k; r = r * (1 - k) + 0.545 * k; g = g * (1 - k) + 0.451 * k; bl = bl * (1 - k) + 0.333 * k; }
    }
    // زلط/غبار حوالين المباني
    for (const b of blds) {
      const d = Math.hypot(x - b[0], z - b[1]) - b[2];
      if (d < 3.5) { const k = 1 - Math.max(0, d) / 3.5; lum += 0.06 * k; r -= 0.04 * k; g -= 0.03 * k; bl -= 0.05 * k; }
    }
    // بقع رمل أغمق (رطوبة/منخفضات)
    if (noise(x * 0.4 + 11, z * 0.4 - 5) < -0.55) lum -= 0.07;
    lum = Math.max(0.55, Math.min(1.25, lum));
    // ٨٤٩: العشب كان أخضر مشبع غامق (61,73,30) — بنسحب اللون ناحية الزيتوني ونرفع الإضاءة
    // ٨٥٠: كان (113,115,72) والهدف (105,100,85) — قلّلنا الأخضر ورفعنا الأزرق
    { const m = (r + g + bl) / 3; r = m * 1.04 + (r - m) * 0.32; g = m * 0.97 + (g - m) * 0.24; bl = m * 1.02 + (bl - m) * 0.34; }
    c.setRGB(r * lum, g * lum, bl * lum);
    colArr[i * 3] = c.r; colArr[i * 3 + 1] = c.g; colArr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  // ٨١٣: عشب PBR حقيقي (ambientCG CC0) — بلاطة ٨م زي ما علي طلب
  const _grep = Math.max(4, Math.round(size / 8));
  const _L = new THREE.TextureLoader();
  const _pbr = (slot, srgb) => {
    const t = _L.load('textures/pbr/' + (_green ? 'grass_' : 'ground_') + slot + '.jpg');   // ٨٧٥
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(_grep, _grep);
    if (srgb && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    try { t.anisotropy = S.renderer ? S.renderer.capabilities.getMaxAnisotropy() : 8; } catch (e) {}
    return t;
  };
  const _gc = _pbr('color', true);
  const mat = new THREE.MeshStandardMaterial({
    map: _gc, normalMap: _pbr('normal', false),
    normalScale: new THREE.Vector2(0.7, 0.7),
    // ٨١٤: من غير roughnessMap — خريطة الخشونة بتاعة العشب بتعمل لمعة بيضا قوية
    // على زاوية النظر القريبة (٤٤٪ من بكسلات الكادر تحت كانت أبيض ٢٤٦+)
    roughness: 0.97, metalness: 0.0,
    // ٨٤٩: رفعة زيتونية بسيطة عشان العشب ما يفضلش غامق (الـmap بيضرب في اللون فمش ينفع نفتّح بالـcolor)
    emissive: new THREE.Color(_green ? 0x64665E : 0x6a6154), emissiveIntensity: _green ? 0.45 : 0.25,   // ٨٧٥
    vertexColors: true, transparent: true, opacity: _sahaOv ? SAHA_OVERLAY.opacity : (_green ? 0.96 : 0.50), color: 0xffffff,   // ٨٧٥: الرمل ٠٫٥٠ · ٩٤١ الساحة ٠٫٤٠
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });
  breakTiling(mat, { seed: 3 });   // ٨٧٠: البلاطة ٨م مش هتبان كشبكة
  ov_userData = { pbr: _green ? 'grass' : 'ground', rep: _grep, bt: true, kind: _gk };
  const ov = new THREE.Mesh(geo, mat);
  ov.userData = Object.assign({}, ov_userData);
  ov.position.y = 0.035;
  ov.receiveShadow = true;
  ov.renderOrder = 1;
  ov.name = 'wa_ground_overlay';
  ov.userData.kind = 'foliage';
  S.scene.add(ov);
  S.overlay = ov;
  // ٨١٥: ممرات ترابية بتكستشر ground_ وحواف ناعمة (alpha في vertex colors)
  // ٨١٦: dirtPaths اتشالت — vertex alpha مش مدعوم على الماتيريال ده فكانت بتغطي العشب كله بالتراب
  // ٨١٥: جبال الأفق — ٣ طبقات silhouette
  try { const _m = horizonMountains(size); if (typeof window !== 'undefined') window.__MTN = { ok: true, kids: _m.children.length, r: _m.children.map(c => Math.round(c.geometry.boundingSphere ? 0 : 0)) }; }
  catch (e) { console.log('[worldart] mountains FAILED', String(e)); if (typeof window !== 'undefined') window.__MTN = { ok: false, err: String(e).slice(0, 120) }; }
  return ov;
}

// ممرات ترابية: نفس شبكة الأرض، alpha متدرّج حوالين الطرق، تكستشر ground_
function dirtPaths(size, geo, roads) {
  if (S.dirtPaths) { S.scene.remove(S.dirtPaths); S.dirtPaths.geometry = null; S.dirtPaths = null; }
  if (!roads || !roads.length) return null;
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 4);
  let any = false;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    let d = 1e9;
    for (const rd of roads) {
      const dx = rd[2] - rd[0], dz = rd[3] - rd[1];
      const L = Math.hypot(dx, dz) || 1;
      const t = Math.max(0, Math.min(1, ((x - rd[0]) * dx + (z - rd[1]) * dz) / (L * L)));
      d = Math.min(d, Math.hypot(x - (rd[0] + dx * t), z - (rd[1] + dz * t)));
    }
    let a = (5.4 - d) / 3.2; a = Math.max(0, Math.min(1, a)); a = a * a * (3 - 2 * a);
    col[i * 4] = 1; col[i * 4 + 1] = 1; col[i * 4 + 2] = 1; col[i * 4 + 3] = a * 0.94;
    if (a > 0.05) any = true;
  }
  if (!any) return null;
  const g2 = new THREE.BufferGeometry();
  g2.setAttribute('position', pos);
  if (geo.attributes.normal) g2.setAttribute('normal', geo.attributes.normal);
  if (geo.attributes.uv) g2.setAttribute('uv', geo.attributes.uv);
  if (geo.index) g2.setIndex(geo.index);
  g2.setAttribute('color', new THREE.BufferAttribute(col, 4));
  const L2 = new THREE.TextureLoader();
  const rep = Math.max(4, Math.round(size / 6));
  const mk = (slot, srgb) => {
    const t = L2.load('textures/pbr/ground_' + slot + '.jpg');
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
    if (srgb && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    try { t.anisotropy = S.renderer ? S.renderer.capabilities.getMaxAnisotropy() : 8; } catch (e) {}
    return t;
  };
  const m2 = new THREE.MeshStandardMaterial({
    map: mk('color', true), normalMap: mk('normal', false), normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.97, metalness: 0.0, vertexColors: true, transparent: true,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const pv = new THREE.Mesh(g2, m2);
  pv.position.y = 0.05; pv.receiveShadow = true; pv.renderOrder = 2; pv.name = 'wa_dirt_paths';
  S.scene.add(pv); S.dirtPaths = pv;
  return pv;
}

// ٨١٥: جبال الأفق — ٣ طبقات (ألوان علي: #7E93A6 / #93A6B5 / #A8B8C4)
// ٨٣٢: ألوان الجبال كانت (126,147,166)/(147,166,181)/(168,184,196) — يعني نفس لون
// السما بالظبط، فكانت موجودة ومرسومة وبرضه مش باينة في أي لقطة. غمّقناها ٣ درجات
// تحت السما الحالية (160,169,171) والهدف الجديد (110,150,175) عشان تبان silhouette.
// ٨٤٩: أرقام علي من فريم ببجي — الجبال البعيدة أفتح وأزرق (هوا)، والقريبة أغمق
export const MTN_LAYERS = [
  // ٩٣٦: الجبال كانت أزرق (0x5582A0 / 0x688DA6 / 0x7A9CB0) + الضباب لونه أزرق (#749bc6)
  // فالبعيد كان بيقرا موف/بنفسجي على الشاشة، مش صحراوي زي ببجي. بقوا رمل دافي بترتيب
  // الهوا: القريب أغمق وأدفأ، والبعيد أفتح وأبهت. R−B = +٥٢ / +٥١ / +٥٢.
  // ٩٨٣: الألوان دي للبلد زي ما هي. الساحة بتغمّق ٢٢٪ في horizonMountains (SAHA_MTN_DARK)
  // عشان الجبل يبقى أغمق من السما — قرار الوالد: البلد ما اتلمسش.
  { key: 'near', rMul: 0.92, farMul: 0.4667, col: 0x9E8A6A, hMin: 55,  hMax: 115, seg: 84, seed: 4411 },
  { key: 'mid',  rMul: 1.02, farMul: 0.5167, col: 0xB4A181, hMin: 80,  hMax: 150, seg: 64, seed: 8821 },
  { key: 'far',  rMul: 1.14, farMul: 0.5667, col: 0xC9B695, hMin: 105, hMax: 150, seg: 48, seed: 1237 },
];
// جبال الأفق: ٣ طبقات silhouette باهتة (مرجع علي) — من غير ضباب عشان تفضل واضحة
function horizonMountains(size) {
  /* ٩٤٣: كانت بتتبني مرة واحدة وتتخزن، فأول خريطة وقت البوت (map_classic_falcon) هي اللي
     كانت بتحدد أرقام الحلقة لكل الخرايط — يعني الساحة كانت بتاخد حلقة البلدة. دلوقتي لو
     الـid اتغير بتبني تاني. */
  /* ٩٨٣ب: الترتيب كان معكوس — `mapIdFromGlobals` بيرجّع آيدي البلدة القديم بعد ما الماتش
     يبدأ على الساحة، فالحلقة كانت بتتبني بأرقام البلدة (hMul ١، عتامة ١، ألوان فاتحة)
     ومحدش بيلاحظ لأن الشكل قريب. دلوقتي `S.mapId` (الخريطة الشغالة) هو الأول. */
  /* ٩٨٦: `S.mapId` لسه ما اتحدّثش وقت بناء الأرض (بيتحدّث بعد الـfetch)، فالحلقة كانت
     بتتبني بمعرّف البلدة. المصدر الأول بقى معرّف الخريطة المحمّلة نفسها. */
  const _mid = (S.json && (S.json.id || (S.json.meta && S.json.meta.map_id))) || S.mapId || mapIdFromGlobals(window) || '';
  if (S.mountains && (_mid ? S.mtnMapId === _mid : true)) return S.mountains;
  if (S.mountains) {
    try {
      S.scene.remove(S.mountains);
      S.mountains.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    } catch (e) {}
    S.mountains = null;
  }
  S.mtnMapId = _mid;
  const far = (S.camera && S.camera.far) || 600;
  // ٨١٦: مسافات ثابتة جوه الـfar plane (٦٠٠) — مش مربوطة بحجم الخريطة
  /* ٩٤٣: الساحة بتاخد جبال أفق أوطى وأبهت (mtnLookFor) — الوالد: جبال بعيدة باهتة، مش
     كتلة بيج واقفة ورا السور. البلدة (×١ عتامة ١) ما اتلمستش. */
  const _ml = mtnLookFor(_mid);
  /* ٩٨٣: الساحة بس — الجبل أغمق من السما بـ٢٢٪ وحافة أوسع تدوب (fade ٠٫٢٢ بدل ٠٫١٥).
     البلد بتفضل بألوانها وتدويبها الأصلي. */
  const _sahaMtn = isSahaExact(_mid);
  const SAHA_MTN_DARK = 0.62, SAHA_MTN_FADE = 0.22;
  const L = MTN_LAYERS.map(l => ({ r: Math.round(far * l.farMul), col: new THREE.Color(l.col).multiplyScalar(_ml.colMul * (_sahaMtn ? SAHA_MTN_DARK : 1)).getHex(), hMin: l.hMin * _ml.hMul, hMax: l.hMax * _ml.hMul, seg: l.seg, seed: l.seed, floor01: _ml.floor01, fade: _sahaMtn ? SAHA_MTN_FADE : undefined }));
  const grp = new THREE.Group(); grp.name = 'wa_mountains';
  for (const lay of L) {
    const rnd = rngOf(lay.seed);
    // ٨٩٥: الهندسة بقت في mtnring.js — ٣ صفوف، الصف العلوي ألفاه صفر فالحدّ بيدوب في السما
    const g = mtnRing(lay, rnd);
    // ٨١٧: renderOrder ٦ = بعد lighting_atmos (٥) وقبل مفيش — depthTest شغال عشان المباني تغطّيها
    // ٨١٨: transparent=true عشان تدخل pass الشفاف وتترسم بعد lighting_atmos (٥) — الأوبيك بيتحسب قبل الشفاف دايمًا
    // ٨٦٦: fog:false كانت بتخلي الجبال شريحة حادة ملزوقة في السما — مفيش أي perspective جوي
    // بين البلد والجبل. مع الضباب بلون الأفق، الطبقات البعيدة بتدوب في السما وبتدي عمق.
    // ٨٩٥: vertexColors عشان ألفا الصف العلوي (itemSize ٤) تشتغل — USE_COLOR_ALPHA
    // ٩٣٦: fog:false رجع تاني — مش عشان ٨٦٦ غلط، عشان الضباب نفسه لونه أزرق (#749bc6)
    // فكل حاجة بعيدة بتتحوّل موف. الضباب الجوي اتحط في ألوان الطبقات نفسها (رمل دافي
    // بيفتح للبعيد)، والسما بتدوب فيها بالـalpha بتاعة الصف العلوي (MTN_FADE).
    /* ٩٨٥: fog true بقرار الوالد — الجبال كانت شريحة حادة فوق خط الأفق، والضباب هو اللي
       بيذوّبها. الضباب لونه لون أفق السما (lighting.js) مش الأزرق القديم #749bc6
       اللي كان بيحوّلها موف. */
    const m = new THREE.MeshBasicMaterial({ color: lay.col, fog: true, side: THREE.DoubleSide, depthWrite: false, transparent: true, opacity: _ml.opacity, vertexColors: true });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false; mesh.renderOrder = 6; mesh.name = 'wa_mtn';
    grp.add(mesh);
  }
  /* ٩٤٥: كثبان النص (الساحة بس): حلقتين منخفضتين عريضتين بين السور والجبال عشان السهل
     ما يوصلش للجبال على طول. التكلفة: ٢×٧٢×٢×٢ = ٥٧٦ مثلث ودراو كول واحد لكل حلقة. */
  const _dunes = midDunesFor(_mid);
  for (const d of _dunes) {
    const dg = mtnRing(Object.assign({ floor01: 0.45 }, d), rngOf(d.seed));
    const dm = new THREE.MeshBasicMaterial({ color: d.col, fog: false, side: THREE.DoubleSide, depthWrite: false, transparent: true, opacity: 1, vertexColors: true });
    const dmesh = new THREE.Mesh(dg, dm);
    dmesh.frustumCulled = false; dmesh.renderOrder = 6; dmesh.name = 'wa_middunes';
    grp.add(dmesh);
  }
  grp.renderOrder = 6;
  S.scene.add(grp); S.mountains = grp;
  try { console.log('[worldart] mountains built', grp.children.length, 'map=' + _mid, 'hMul=' + _ml.hMul, 'op=' + _ml.opacity, L.map(l => l.r).join('/'), 'sceneKids', S.scene.children.length); } catch (e) {}
  return grp;
}

// أطلس ديكالز واحد (tyre / oil / crack / bullet / gravel) = draw call واحد
function loadImg(url) {
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
}
// ٧٩٩: أطلس الديكالز (كاوتش/زيت/شقوق/ثقوب رصاص) كان بيتحط كله على الأرض المستوية
// (كل الـquads على y=0.045) — على الرمل بيبان كشبكة سودا مش ببجي. اتقفل.
const DECALS_ON = false;
async function buildDecals(j, B) {
  if (!DECALS_ON) return 0;
  if (S.decals) { S.scene.remove(S.decals); S.decals.geometry.dispose(); S.decals.material.dispose(); S.decals = null; }
  const files = ['decal_tyre_tracks_01.png', 'decal_oil_stain_01.png', 'decal_crack_01.png', 'decal_bullet_hole.png'];
  const imgs = await Promise.all(files.map(f => loadImg(ASSET_DEC + f).catch(() => null)));
  let gravel = null;
  try { gravel = await loadImg(ASSET_SURF + 'surf_gravel.jpg'); } catch (e) {}
  const cell = 512, cols = 3, rows = 2;
  const cv = document.createElement('canvas');
  cv.width = cell * cols; cv.height = cell * rows;
  const x = cv.getContext('2d');
  const cells = [];
  for (let i = 0; i < imgs.length; i++) {
    const cx = (i % cols) * cell, cy = Math.floor(i / cols) * cell;
    if (imgs[i]) x.drawImage(imgs[i], cx, cy, cell, cell);
    else {
      // بديل مرسوم: البيلد بيفضل شغال لو مجلد الديكالز مش موجود
      x.save(); x.translate(cx, cy);
      if (i === 0) {           // آثار كاوتش
        x.fillStyle = 'rgba(40,32,24,0.55)';
        x.fillRect(cell * 0.22, 0, cell * 0.13, cell); x.fillRect(cell * 0.62, 0, cell * 0.13, cell);
      } else if (i === 1) {    // بقعة زيت
        const gr = x.createRadialGradient(cell / 2, cell / 2, 4, cell / 2, cell / 2, cell * 0.42);
        gr.addColorStop(0, 'rgba(20,18,16,0.75)'); gr.addColorStop(1, 'rgba(20,18,16,0)');
        x.fillStyle = gr; x.fillRect(0, 0, cell, cell);
      } else if (i === 2) {    // شقوق
        x.strokeStyle = 'rgba(38,30,22,0.7)'; x.lineWidth = 4;
        x.beginPath(); x.moveTo(cell * 0.1, cell * 0.3);
        for (let k = 1; k < 7; k++) x.lineTo(cell * (0.1 + k * 0.12), cell * (0.3 + Math.sin(k * 2.1) * 0.22));
        x.stroke();
      } else {                 // ثقب رصاص
        x.fillStyle = 'rgba(28,24,20,0.8)'; x.beginPath(); x.arc(cell / 2, cell / 2, cell * 0.09, 0, 6.29); x.fill();
        x.strokeStyle = 'rgba(60,52,44,0.5)'; x.lineWidth = 5; x.beginPath(); x.arc(cell / 2, cell / 2, cell * 0.16, 0, 6.29); x.stroke();
      }
      x.restore();
    }
    cells.push({ i, u0: cx / cv.width, v0: 1 - (cy + cell) / cv.height, u1: (cx + cell) / cv.width, v1: 1 - cy / cv.height });
  }
  if (gravel) {
    const cx = (4 % cols) * cell, cy = Math.floor(4 / cols) * cell;
    x.drawImage(gravel, cx, cy, cell, cell);
    // ٧٨٣: الزلط كان مربع كامل بلون مختلف = استيكر ملزوق على الرمل. بنقنّع الخلية بقناع دائري متلاشي.
    x.save();
    const rg = x.createRadialGradient(cx + cell / 2, cy + cell / 2, cell * 0.08, cx + cell / 2, cy + cell / 2, cell * 0.47);
    rg.addColorStop(0, 'rgba(0,0,0,1)');
    rg.addColorStop(0.55, 'rgba(0,0,0,0.82)');
    rg.addColorStop(0.85, 'rgba(0,0,0,0.25)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalCompositeOperation = 'destination-in';
    x.fillStyle = rg; x.fillRect(cx, cy, cell, cell);
    x.globalCompositeOperation = 'source-over';
    x.restore();
    cells.push({ i: 4, u0: cx / cv.width, v0: 1 - (cy + cell) / cv.height, u1: (cx + cell) / cv.width, v1: 1 - cy / cv.height });
  }
  if (!cells.length) return 0;
  const cellOf = id => cells.find(c => c.i === id) || cells[0];
  const atlas = new THREE.CanvasTexture(cv);
  if (THREE.SRGBColorSpace) atlas.colorSpace = THREE.SRGBColorSpace;

  const quads = [];
  const push = (id, px, pz, w, h, ry, lum) => {
    const c = cellOf(id);
    if (c) quads.push({ c, px, pz, w, h, ry, lum: lum == null ? 1 : lum });
  };
  const rnd = rngOf(hash((S.mapId || 'm') + 'dec'));
  // آثار كاوتش على الطرق
  const zs = S.zones || [];
  for (let i = 0; i < zs.length; i++) {
    const a = zs[i], b = zs[(i + 1) % zs.length];
    const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz);
    const steps = Math.round(L / 6.5);
    const yaw = Math.atan2(dx, dz);
    for (let k = 0; k < steps; k++) {
      const t = (k + 0.5) / steps;
      const cx = a.x + dx * t, cz = a.z + dz * t;
      if (Math.abs(cx) > B * 0.95 || Math.abs(cz) > B * 0.95) continue;
      for (const off of [-0.75, 0.75]) {
        push(0, cx + Math.cos(yaw) * off, cz + Math.sin(yaw) * off, 1.2, 2.2, yaw + (rnd() - 0.5) * 0.06, 0.42);
      }
    }
  }
  // بقع زيت حوالين المحطة + حفر وشقوق
  for (let i = 0; i < 16; i++) {
    const z = zs[2] || { x: 0, z: 0 };
    const a = rnd() * 6.28, r = Math.sqrt(rnd()) * (z.r || 30);
    push(1, z.x + Math.cos(a) * r, z.z + Math.sin(a) * r, 1.6 + rnd() * 0.9, 1.6 + rnd() * 0.9, rnd() * 6.28, 0.5);
  }
  for (let i = 0; i < 70; i++) {
    const px = (rnd() * 2 - 1) * B * 0.9, pz = (rnd() * 2 - 1) * B * 0.9;
    if (blocked(px, pz, 0.3)) continue;
    push(2, px, pz, 0.8 + rnd() * 0.5, 0.8 + rnd() * 0.5, rnd() * 6.28, 0.55);
  }
  // زلط حوالين المباني
  for (const b of (j.buildings || [])) {
    const n = 1 + Math.floor(rnd() * 2);
    for (let i = 0; i < n; i++) {
      const a = rnd() * 6.28, r = Math.max(b.size[0], b.size[2]) * 0.6 + rnd() * 3;
      const px = b.position[0] + Math.cos(a) * r, pz = b.position[2] + Math.sin(a) * r;
      if (blocked(px, pz, 0.2)) continue;
      push(4, px, pz, 2.5 + rnd() * 2.5, 2.5 + rnd() * 2.5, rnd() * 6.28, 0.62);
    }
  }
  // ثقوب رصاص حوالين السواتر
  for (let i = 0; i < 60; i++) {
    const b = (j.cover || [])[Math.floor(rnd() * (j.cover || []).length)];
    if (!b) break;
    push(3, b.position[0] + (rnd() - 0.5) * b.size[0] * 1.4, b.position[2] + (rnd() - 0.5) * b.size[2] * 1.4,
      0.5 + rnd() * 0.4, 0.5 + rnd() * 0.4, rnd() * 6.28, 0.9);
  }
  if (!quads.length) return 0;

  const P = [], N = [], U = [], C = [], I = [];
  const col = new THREE.Color();
  for (let i = 0; i < quads.length; i++) {
    const q = quads[i];
    const cs = Math.cos(q.ry), sn = Math.sin(q.ry);
    const hw = q.w / 2, hh = q.h / 2;
    const corners = [[-hw, -hh, q.c.u0, q.c.v0], [hw, -hh, q.c.u1, q.c.v0], [hw, hh, q.c.u1, q.c.v1], [-hw, hh, q.c.u0, q.c.v1]];
    const base = P.length / 3;
    col.setRGB(q.lum, q.lum, q.lum);
    for (const cn of corners) {
      const lx = cn[0], lz = cn[1];
      P.push(q.px + lx * cs - lz * sn, 0.045, q.pz + lx * sn + lz * cs);
      N.push(0, 1, 0);
      U.push(cn[2], cn[3]);
      C.push(col.r, col.g, col.b);
    }
    I.push(base, base + 2, base + 1, base, base + 3, base + 2);
  }
  const g2 = new THREE.BufferGeometry();
  g2.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g2.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g2.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g2.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g2.setIndex(I);
  const mat = new THREE.MeshLambertMaterial({
    map: atlas, transparent: true, vertexColors: true,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const mesh = new THREE.Mesh(g2, mat);
  mesh.name = 'wa_decals';
  mesh.renderOrder = 2;
  mesh.receiveShadow = false;
  S.scene.add(mesh);
  S.decals = mesh;
  return quads.length;
}

// الجو كله (ساعة اليوم، الضباب، الإضاءة) ملك lighting.js. هنا ممنوع أي قيمة ثابتة:
// كان فيه هنا setTimeOfDay(10.5) وكثافة ضباب ٠.٠٠٨٦ بيتنفّذوا بعد التحميل، فكانوا بيلغوا
// بريست الجو كل مرة — الضباب كان ٩٥٪ على ٢٠٠م والساعة متثبّتة مهما حد ضبطها.
// بنقرا الساعة الحالية للتشخيص بس، من غير ما نكتب فيها.
function atmosphere() {
  try { const L = window.__LIGHT; if (L && typeof L.hour === 'number') S.tod = L.hour; } catch (e) {}
}

function disposeGroup(g) {
  g.traverse(o => {
    if (o.isInstancedMesh) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); if (o.dispose) o.dispose(); }
  });
}

// ---------- التحميل ----------
export async function loadAndBuild() {
  S.lastLoadAt = Date.now();
  const id = mapIdNow();
  /* ٩٢٩: مفيش خريطة = مفيش بناء. مايصحّش نطلب 'null.json' وناخد ٤٠٤ ونعتبرها فشل صامت. */
  if (!id) { S.json = null; S.mapId = null; return 0; }
  try {
    const r = await fetch('assets/maps/' + id + '.json', { cache: 'force-cache' });
    if (!r.ok) throw new Error('map ' + id);
    // world.js بينشر نسخة الخريطة بعد المقياس (__clusters + المقاسات) — نستخدمها لو موجودة
    const shared = (typeof window !== 'undefined' && window.__SCALED_MAP && window.__SCALED_MAP.__clusters) ? window.__SCALED_MAP : null;
    const raw = await r.json();                       // ٩٦٠: نص الخريطة الأصلي — __SCALED_MAP مش نسخة كاملة (مفيهوش meta)
    S.json = shared || raw;
    S.offRaw = (raw && raw.meta && raw.meta.scatter_off) || (shared && shared.meta && shared.meta.scatter_off) || null;
    S.meta = (raw && raw.meta) || (shared && shared.meta) || {};   /* ٩٦٣: __SCALED_MAP مش فيه meta */
    S.mapId = id;
  } catch (e) {
    S.json = null; S.mapId = id;
    return 0;
  }
  /* ٩٤٤: قائمة الأنواع المستثناة من النثر لهذه الخريطة (meta.scatter_off) */
  { const off = S.offRaw || (S.json && S.json.meta && S.json.meta.scatter_off) || [];
    S.off = (Array.isArray(off) && off.length) ? new Set(off.map(String)) : null; }
  const r2 = S.enabled ? build() : 0;
  /* ٩٤٦: الأرض كانت بتترسم رمل لحد ما تايمر ١٨٠٠مّ يشتغل — الجيتكيبر قاسها:
     +١٢٫٥ث بعد __START_MATCH رمل، +١٥٫٥ث نجيلة. السبب إن applyGroundTextures
     بترجع ٠ بهدوء لو الميشات لسه مش مسجّلة في worldMeshes، والتايمر هو اللي
     كان بيلحقها. دلوقتي بنحاول كل فريم من أول فريم بعد البناء (التلبيس بقى
     idempotent فمفيش churn)، والتايمرات فاضلة كشبكة أمان. */
  let _kicks = 0;
  const kick = () => {
    if (!S.json || !S.enabled) return;
    let dn = 0;
    try { dn = applyGroundTextures(S.json); } catch (e) {}
    _kicks++;
    if (_kicks < 6 || (dn === 0 && _kicks < 40)) requestAnimationFrame(kick);
  };
  /* ٩٤٦ب (بوابة الدمج): requestAnimationFrame مش موجودة في بيئة التست (Node)،
     وكانت بترمي ReferenceError وتوقّف loadAndBuild. الحراسة زي مراقب الخريطة تحت. */
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(kick);
  // الإضاءة بترتّب تكستشرات البيئة بعدنا، فبنعيد تثبيت تكستشر الأرض بعد ما تخلص
  setTimeout(() => { try { if (S.json && S.enabled) applyGroundTextures(S.json); } catch (e) {} }, 1800);
  setTimeout(() => { try { if (S.json && S.enabled) applyGroundTextures(S.json); } catch (e) {} }, 5000);
  setTimeout(atmosphere, 1200);
  return r2;
}


// ===========================================================================
// نقطة تركيب العلامة الأرضية (موديلات جاهزة من عميل تاني)
// ===========================================================================
function landmarkSlots() {
  const B = S.bound || 125;
  const z = S.zones || [];
  const t = (i, d) => (z[i] ? { x: +(z[i].x + d.x).toFixed(1), z: +(z[i].z + d.z).toFixed(1) } : { x: 0, z: 0 });
  const out = [
    { id: 'north-ridge', x: 0, z: +(-B * 1.18).toFixed(1), rotY: 0, scale: 1.6, note: 'على خط الأفق شمال' },
    { id: 'town-watertower', ...t(0, { x: 14, z: -10 }), rotY: 0, scale: 1, note: 'جوه البلدة، جنب المباني' },
    { id: 'station-mast', ...t(2, { x: -16, z: 12 }), rotY: 0, scale: 1.1, note: 'عند المحطة' },
    { id: 'east-ridge', x: +(B * 1.05).toFixed(1), z: 0, rotY: -Math.PI / 2, scale: 1.4, note: 'شرق، بعيد' },
  ];
  return out.map(o => Object.assign({}, o, { distFromCenter: +Math.hypot(o.x, o.z).toFixed(1) }));
}
function setLandmark(obj, opts) {
  if (!obj || !S.scene) return null;
  opts = opts || {};
  let x = opts.x, z = opts.z, rotY = opts.rotY || 0, sc = opts.scale == null ? 1 : opts.scale;
  if (opts.slot != null) {
    const slots = landmarkSlots();
    const s = typeof opts.slot === 'number' ? slots[opts.slot] : slots.find(v => v.id === opts.slot);
    if (!s) return null;
    if (x == null) { x = s.x; z = s.z; }
    if (!opts.rotY) rotY = s.rotY || 0;
    if (opts.scale == null) sc = s.scale || 1;
  }
  if (S.landmark && S.landmark !== obj) { try { S.scene.remove(S.landmark); } catch (e) {} }
  obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  obj.position.set(x || 0, opts.y == null ? 0 : opts.y, z || 0);
  obj.rotation.y = rotY;
  obj.scale.setScalar(sc);
  obj.name = obj.name || 'landmark';
  S.scene.add(obj);
  S.landmark = obj;
  S.landmarkPos = { x: x || 0, z: z || 0, rotY, scale: sc };
  return S.landmarkPos;
}

register('worldart', {
  init(ctx) {
    try { window.__WA = { waterMat: waterMat, dbg: () => ({ hit: S.waterHit || 0, miss: S.waterMiss || 0, fuzzy: S.waterFuzzy || 0, ground: S.groundMeshes || 0, meshes: S.waterMeshes || 0 }) }; } catch (e) {}
    if (!ctx || !ctx.scene) return;
    S.ctx = ctx; S.scene = ctx.scene;
    atmosphere();
    setTimeout(atmosphere, 1500); setTimeout(atmosphere, 4000);
    loadAndBuild();
    /* ٩٤٦: مراقب تبديل الخريطة. أول ما __MAPLOADED.id يتغيّر، world.js بيكون عمل
       ميشات الأرض الجديدة بمادة الرمل بتاعته، وإحنا لسه في debounce ٩٠٠مّ + fetch +
       بناء — فالأرض بتترسم رمل لثواني (الجيتكيبر: +١٢٫٥ث رمل، +١٥٫٥ث نجيلة).
       هنا بنلبّس الأرض فورًا من الخريطة المنشورة (__SCALED_MAP) من غير ما نستنى البناء. */
    if (typeof requestAnimationFrame === 'function') {
      let _lastMap = null;
      const watchMap = () => {
        let id = null; try { id = mapIdNow(); } catch (e) {}
        if (id && id !== _lastMap) {
          _lastMap = id;
          const j = (typeof window !== 'undefined' && window.__SCALED_MAP) || null;
          if (j && j.ground) {
            try { applyGroundTextures(j); } catch (e) {}
            requestAnimationFrame(() => { try { applyGroundTextures(j); } catch (e) {} });
          }
        }
        requestAnimationFrame(watchMap);
      };
      requestAnimationFrame(watchMap);
    }
    if (typeof window !== 'undefined') {
      window.__ENVART = { setLandmark, landmarkSlots, stats: () => window.__WORLDART && window.__WORLDART.stats() };
      window.__WORLDART = {
        stats: () => ({ map: S.mapId, built: S.built, draws: S.draws, pois: S.pois || 0, poiAt: S.poiAt || null, counts: S.counts, zones: S.zones.map(z => z.id), ground: S.groundMeshes || 0, groundDbg: S.groundDbg || [], decals: S.counts.decals || 0, tod: S.tod || null }),
        ready: envReady,
        rebuild: () => loadAndBuild(),
        mapId: () => mapIdNow(),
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
        S.pending = setTimeout(() => {
          S.pending = 0;
          /* ٩٧٤هـ: البناء بيكلّف كتير — مش بنعيده لو لسه بنينا من أقل من ٢٫٥ث. */
          if (Date.now() - (S.lastLoadAt || 0) < 2500) return;
          loadAndBuild();
        }, 900);
      }
      S.lastWorldLen = n;
    }
    // ٧٧٨: ميش الميه جاي من world.js بماتيريال الرمل. applyGroundTextures بيفشل في مطابقته
    // (المقاس بيتغير بعد التوليد)، فبندوّر عليه بالـuserData.kind ونركّب عليه خامة الميه.
    const _now = (typeof performance !== 'undefined' ? performance.now() : 0);
    if (!S.waterScan || _now - S.waterScan > 1200) {
      S.waterScan = _now;
      const _wm = (S.ctx && S.ctx.worldMeshes) || [];
      let _n = 0;
      for (const _m of _wm) {
        if (_m && _m.userData && _m.userData.kind === 'water') {
          _n++;
          let w = 200, d = 55;
          try {
            const gm = _m.geometry;
            if (gm) { if (!gm.boundingBox) gm.computeBoundingBox(); const bb = gm.boundingBox;
              if (bb) { w = (bb.max.x - bb.min.x) * Math.abs(_m.scale.x || 1); d = (bb.max.z - bb.min.z) * Math.abs(_m.scale.z || 1); } }
          } catch (e) {}
          const _want = waterMat(w, d);   // ٨٧١: المقاس من هندسة الميش نفسه
          if (_m.material !== _want) { _m.material = _want; _want.needsUpdate = true; }
        }
      }
      S.waterMeshes = _n;
    }
    // ٧٧٤: حركة سطح الميه — إزاحة بطيئة على المحورين
    for (const _k in (S.waterMats || {})) {           // ٨٧١: كل مقاسات الميّة بتتحرك
      const _mm = S.waterMats[_k];
      if (!_mm || !_mm.map) continue;
      const t = _mm.map;
      t.offset.y = (t.offset.y + 0.0016) % 1;
      t.offset.x = (t.offset.x + 0.0004) % 1;
    }
  },
});
