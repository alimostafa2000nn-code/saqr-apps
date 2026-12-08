// propgeo.js — نماذج ثلاثية الأبعاد حقيقية للصناديق والبراميل والطبالي (جيومتري مدموج، مفيش box+texture).
// دوال صافية (من غير document) عشان تتختبر في node. كل نموذج جيومتري واحد مدموج بألوان رؤوس،
// فبيترسم InstancedMesh واحد = draw call واحد لكل نوع.
// الوحدات: crate = مكعب 1×1×1 متمركز، barrel = قطر 1 × ارتفاع 1 متمركز، pallet = بالمتر (1.2×0.15×1.0) والأصل على الأرض.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const _c = new THREE.Color();

/* صندوق بحواف مكسورة (bevel): BoxGeometry مقسّم ٢ والرؤوس بتتسحب لجوه وتتزاح بنصف قطر r */
function bevBox(w, h, d, r, x, y, z, color, rz, ry) {
  const bev = r >= 0.015;
  const g = bev ? new THREE.BoxGeometry(w, h, d, 2, 2, 2) : new THREE.BoxGeometry(w, h, d);
  if (!bev) return finish(g, x, y, z, color, rz, ry);
  const p = g.attributes.position;
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
  const v = new THREE.Vector3(), inner = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    inner.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z)));
    v.sub(inner);
    if (v.lengthSq() > 1e-12) v.normalize().multiplyScalar(r);
    p.setXYZ(i, inner.x + v.x, inner.y + v.y, inner.z + v.z);
  }
  return finish(g, x, y, z, color, rz, ry);
}
function finish(g0, x, y, z, color, rz, ry) {
  const g = g0.index ? g0.toNonIndexed() : g0;
  if (rz) g.rotateZ(rz);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  g.computeVertexNormals();
  const n = g.attributes.position.count, col = new Float32Array(n * 3);
  _c.set(color);
  for (let i = 0; i < n; i++) { col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return g;
}
function merge(list) {
  for (const g of list) { if (g.index) g.setIndex(null); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k); }
  const m = mergeGeometries(list, false);
  list.forEach(g => g.dispose());
  return m;
}

/* صندوق خشب: ٤ قوائم زوايا + إطار علوي/سفلي + ٣ ألواح على كل وش بفواصل + مسطرة قطرية + غطا بألواح + ٨ مسامير */
export function crateGeometry() {
  const L = [];
  const WOOD = 0xd9c3a0, DARK = 0x8f7550, PLANK = 0xf2e2c4, IRON = 0x5a5c5e;
  const P = 0.11;                       // عرض القايمة
  const o = 0.5 - P / 2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) L.push(bevBox(P, 1, P, 0.018, sx * o, 0, sz * o, DARK));
  // إطار علوي وسفلي (٤ قضبان لكل مستوى)
  for (const yy of [-0.5 + 0.05, 0.5 - 0.05]) {
    for (const s of [-1, 1]) {
      L.push(bevBox(1 - 2 * P + 0.02, 0.1, 0.07, 0.012, 0, yy, s * (0.5 - 0.035), DARK));
      L.push(bevBox(0.07, 0.1, 1 - 2 * P + 0.02, 0.012, s * (0.5 - 0.035), yy, 0, DARK));
    }
  }
  // ألواح الأوجه: ٣ ألواح بفواصل ٢سم، غاطسة شوية
  const ph = 0.24, gap = 0.035, span = 1 - 0.2;
  for (let i = 0; i < 3; i++) {
    const yy = -0.5 + 0.1 + ph / 2 + 0.01 + i * (ph + gap);
    for (const s of [-1, 1]) {
      L.push(bevBox(1 - 2 * P + 0.02, ph, 0.05, 0.01, 0, yy, s * 0.455, i === 1 ? PLANK : WOOD));
      L.push(bevBox(0.05, ph, 1 - 2 * P + 0.02, 0.01, s * 0.455, yy, 0, i === 1 ? WOOD : PLANK));
    }
  }
  // مسطرة قطرية على وشين متقابلين
  const dl = Math.hypot(span, 0.62), ang = Math.atan2(0.62, span);
  L.push(bevBox(dl, 0.08, 0.035, 0.008, 0, 0, 0.5, DARK, ang));
  L.push(bevBox(dl, 0.08, 0.035, 0.008, 0, 0, -0.5, DARK, -ang));
  // غطا: ٤ ألواح
  for (let i = 0; i < 4; i++) L.push(bevBox(1 - 0.02, 0.05, 0.22, 0.008, 0, 0.5 + 0.005, -0.375 + i * 0.25, i % 2 ? PLANK : WOOD));
  // مسامير/زوايا حديد على القمة
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) L.push(bevBox(0.09, 0.03, 0.09, 0.01, sx * o, 0.54, sz * o, IRON));
  return merge(L);
}

/* برميل معدني: قطر ١ وارتفاع ١. ضلعين بارزين (حلقتين) + ٤ ضلوع (rolling hoops) + حافة علوية وغطا غاطس */
export function barrelGeometry(seg = 10) {
  const pts = [];
  const R = 0.5;
  const prof = [
    [0.0, -0.5], [0.44, -0.5], [0.47, -0.47], [0.47, -0.43],
    [0.5, -0.4], [0.5, -0.33], [0.47, -0.3],      // حلقة سفلية
    [0.485, -0.2], [0.485, -0.12],
    [0.45, -0.09], [0.45, -0.05],                   // ضلع وسط (محفور)
    [0.485, -0.02], [0.485, 0.18],
    [0.47, 0.3], [0.5, 0.33], [0.5, 0.4],           // حلقة علوية
    [0.47, 0.43], [0.47, 0.47], [0.5, 0.49], [0.5, 0.5],  // شفة
    [0.42, 0.5], [0.42, 0.46], [0.0, 0.46],         // غطا غاطس
  ];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r * (R / 0.5), y));
  const g = new THREE.LatheGeometry(pts, seg);
  // لون الرؤوس: أبيض في الجسم، أغمق على الحلقات (y قريبة من ±0.36 أو الشفة)
  const gg = g.toNonIndexed();
  const p = gg.attributes.position, n = p.count, col = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const y = p.getY(i), r = Math.hypot(p.getX(i), p.getZ(i));
    const ring = (Math.abs(y) > 0.3 && Math.abs(y) < 0.41 && r > 0.46) || Math.abs(y) > 0.485 || (Math.abs(y + 0.07) < 0.04);
    const v = ring ? 0.62 : 1;
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = v;
    uv[i * 2] = Math.atan2(p.getZ(i), p.getX(i)) / (Math.PI * 2) + 0.5; uv[i * 2 + 1] = y + 0.5;
  }
  gg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  gg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  gg.computeVertexNormals();
  g.dispose();
  return gg;
}

/* طبلية خشب: ٣ عوارض + ٣ ألواح سفلية + ٥ ألواح علوية بفواصل متباعدة. ١.٢×٠.١٥×١.٠، الأصل على الأرض في المنتصف */
export function palletGeometry() {
  const L = [];
  const W = 1.2, D = 1.0, T = 0.022;
  const WOOD = 0xd9c3a0, DARK = 0x9c8057;
  const bh = 0.09;
  // عوارض (stringers) على طول X
  for (const z of [-D / 2 + 0.05, 0, D / 2 - 0.05]) L.push(bevBox(W, bh, 0.1, 0.008, 0, 0.002 + bh / 2 + T, z, DARK));
  // ألواح سفلية
  for (const x of [-W / 2 + 0.05, 0, W / 2 - 0.05]) L.push(bevBox(0.1, T, D, 0.005, x, T / 2, 0, WOOD));
  // ألواح علوية: ٥ بفواصل
  const n = 5, bw = 0.14, y = T + bh + T / 2 + 0.002;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + bw / 2 + (i * (W - bw)) / (n - 1);
    L.push(bevBox(bw, T, D, 0.005, x, y, 0, i % 2 ? WOOD : 0xe6d2b0));
  }
  return merge(L);
}

export function triCount(g) { return g.index ? g.index.count / 3 : g.attributes.position.count / 3; }

/* كيس رمل: مخدّة متدلية — ١×١×١ متمركز (بيتحجّم بـ٠٫٨٢×٠٫٢٦×٠٫٤٤). الأطراف مقروصة وفيها عقدة، وخط تماس على الضهر. */
export function sandbagGeometry() {
  const g0 = new THREE.SphereGeometry(0.5, 10, 6);
  const p = g0.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = Math.abs(x) / 0.5;
    p.setXYZ(i, x * 1.0, y * (1 - 0.45 * t * t) * 1.0, z * (1 - 0.4 * t * t * t));
  }
  const L = [finishSack(g0, 0xffffff)];
  for (const s of [-1, 1]) L.push(bevBox(0.1, 0.22, 0.2, 0.02, s * 0.5, -0.02, 0, 0xb0a58c));
  L.push(bevBox(0.7, 0.05, 0.05, 0.02, 0, 0.5 * 0.82, 0, 0xcfc4a8));
  return merge(L);
}
function finishSack(g0, color) { return finish(g0, 0, 0, 0, color); }
