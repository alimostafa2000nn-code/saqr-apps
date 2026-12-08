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

/* كيس رمل «مليان»: ٥٠×١٥×٢٥ سم بالمتر جوه الدالة، وبعدين بيتحجّم لـ١×١×١ (instance scale = 0.5,0.15,0.25).
   مقطع مستطيل مدوّر (bevel ٣سم)، الطرفين ٨٧٪ من عرض النص (مش مدببين)، انتفاخ ٥٪، هبوط خفيف في الضهر،
   شق طولي على الضهر، ٣ تجاعيد عرضية غير منتظمة، وعقدة مفلطحة على طرف واحد. seed بيغيّر كل ده كيس لكيس.
   lo = نسخة أخف للكومات الصغيرة. */
export function sandbagGeometry(seed = 0, lo = false) {
  let st = (seed * 2654435761 + 12345) >>> 0;
  const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };
  const LX = 0.5, LY = 0.15, LZ = 0.25, R = 0.02;
  const plump = 0.03 + rnd() * 0.03, sag = 0.008 + rnd() * 0.006, ky = rnd() > 0.5 ? 1 : -1;
  const wf = [18 + rnd() * 10, 22 + rnd() * 10, 14 + rnd() * 8], wp = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
  const wa = lo ? 0.004 : 0.008;
  const g0 = new THREE.BoxGeometry(LX, LY, LZ, lo ? 4 : 6, 2, lo ? 3 : 4);
  const p = g0.attributes.position, v = new THREE.Vector3(), inner = new THREE.Vector3();
  const hx = LX / 2 - R, hy = LY / 2 - R, hz = LZ / 2 - R;
  for (let n = 0; n < p.count; n++) {
    v.fromBufferAttribute(p, n);
    // مقطع مستطيل مدوّر: الرؤوس بتتسحب لجوه وتتزاح بنصف قطر R
    inner.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z)));
    v.sub(inner); if (v.lengthSq() > 1e-12) v.normalize().multiplyScalar(R); v.add(inner);
    const t = Math.abs(v.x) / (LX / 2), mid = 1 - t * t;
    // الطرف وش مسطّح بعرض ~٨٧٪ + انتفاخ ٥٪ في النص
    v.z *= (1 + plump * mid) * (1 - 0.13 * t * t * t);
    v.y *= (1 + plump * mid) * (1 - 0.1 * t * t);
    if (v.y > 0) {
      v.y -= sag * mid * (1 - Math.pow(v.z / (LZ / 2), 2));                              // هبوط الضهر
      v.y -= 0.011 * mid * Math.max(0, 1 - Math.abs(v.z) / 0.03);                        // شق طولي على الضهر
    }
    // ٣ تجاعيد عرضية غير منتظمة على الضهر والجناب
    const w = Math.sin(v.x * wf[0] + wp[0] + v.z * 9) + 0.8 * Math.sin(v.x * wf[1] + wp[1] - v.z * 6) + 0.6 * Math.sin(v.x * wf[2] + wp[2]);
    if (v.y > 0) v.y += wa * w * mid;
    const side = Math.abs(v.z) / (LZ / 2); if (side > 0.85) v.z += Math.sign(v.z) * wa * 0.8 * w * mid;
    /* الشدّة اللي عند الطرف: الكيس بيتلم شوية قبل العقدة (بدل شريط خشب حوالين الطرف) */
    const pin = Math.max(0, 1 - Math.abs(v.x - ky * 0.19) / 0.05);
    v.z *= 1 - 0.13 * pin; v.y *= 1 - 0.11 * pin;
    p.setXYZ(n, v.x, v.y, v.z);
  }
  /* تطبيع: العرض ٢٥سم والارتفاع ١٥سم بالظبط (الانتفاخ والتجاعيد كانت بتزوّدهم ٩-١٢٪) */
  g0.computeBoundingBox();
  const bb = g0.boundingBox;
  const sy = LY / (bb.max.y - bb.min.y), sz = LZ / (bb.max.z - bb.min.z);
  g0.scale(1, sy, sz);
  g0.translate(0, -(bb.max.y + bb.min.y) / 2 * sy, -(bb.max.z + bb.min.z) / 2 * sz);
  /* قمم الأكياس وقاعها أغمق ٢٠٪ في الفيرتكس كولور — الشقوق بين الأكياس بتبان من غير تراي زيادة */
  const cA = g0.attributes.color, pA = g0.attributes.position;
  if (cA) for (let n = 0; n < pA.count; n++) {
    const yn = Math.min(1, Math.abs(pA.getY(n)) / (LY / 2));
    const k = 1 - 0.35 * Math.max(0, (yn - 0.32) / 0.68);
    cA.setXYZ(n, k, k * 0.985, k * 0.96);
  }
  const L = [finish(g0, 0, 0, 0, 0xffffff)];
  // عقدة مفلطحة على طرف واحد (الطرف بيتغيّر بالـseed) + ربطة تحتها
  const e = ky * LX / 2;
  /* العقدة: لخمة صغيرة مفلطحة في نص الوش (مش شريط خشب حوالين الطرف) — ١٢ تراي */
  L.push(bevBox(0.035, 0.06, 0.1, 0.008, e + ky * 0.008, 0.004, 0, 0xcbb894, (rnd() - 0.5) * 0.5));
  const m = merge(L);
  m.scale(1 / LX, 1 / LY, 1 / LZ);
  m.computeVertexNormals();
  return m;
}
export const SANDBAG_VARIANTS = 4;

/* نسيج خيش: خيوط أفقية ورأسية رفيعة + تلويش. بيتنادى في المتصفح بس (محتاج document). */
export function burlapCanvas() {
  /* ٩٨٧: خيش بيقرا على مسافة اللعب — الخيط ٥مم (مش ٨ عشان مايبقاش سلة)،
     والاتساخ بقع كبيرة ٥–٢٠سم بحدود ناعمة هي اللي بتقرا على ٤٨٠×٢٧٠.
     القاعدة بيج-رملي/كاكي مش كريمي. */
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d');
  let st = 987654321; const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };
  x.fillStyle = '#bda882'; x.fillRect(0, 0, S, S);
  /* خيوط: دورة ٥px = ≈٥مم على الكيس، سداة ولحمة نفس القوة وتباين واطي */
  for (let i = 0; i < S; i += 5) {
    const a = 0.030 + rnd() * 0.025, b = 0.020 + rnd() * 0.020;
    x.fillStyle = 'rgba(92,72,44,' + a.toFixed(3) + ')'; x.fillRect(0, i, S, 2);
    x.fillStyle = 'rgba(255,248,226,' + b.toFixed(3) + ')'; x.fillRect(0, i + 2, S, 3);
    const a2 = 0.030 + rnd() * 0.025, b2 = 0.020 + rnd() * 0.020;
    x.fillStyle = 'rgba(92,72,44,' + a2.toFixed(3) + ')'; x.fillRect(i, 0, 2, S);
    x.fillStyle = 'rgba(255,248,226,' + b2.toFixed(3) + ')'; x.fillRect(i + 2, 0, 3, S);
  }
  /* بقع اتساخ/رطوبة كبيرة — ٤٠–١١٠ texel ≈ ٤–٢٠سم على الكيس، حدود ناعمة */
  for (let i = 0; i < 10; i++) {
    const px = rnd() * S, py = rnd() * S, r = 40 + rnd() * 70;
    const g = x.createRadialGradient(px, py, r * 0.15, px, py, r);
    const dark = rnd() > 0.4;
    g.addColorStop(0, dark ? 'rgba(96,74,42,0.19)' : 'rgba(150,142,120,0.15)');
    g.addColorStop(0.65, dark ? 'rgba(96,74,42,0.09)' : 'rgba(150,142,120,0.07)');
    g.addColorStop(1, 'rgba(96,74,42,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill();
  }
  /* بقع طين صغيرة مركزة */
  for (let i = 0; i < 9; i++) {
    const px = rnd() * S, py = rnd() * S, r = 8 + rnd() * 22;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, 'rgba(84,62,34,0.21)'); g.addColorStop(1, 'rgba(84,62,34,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill();
  }
  for (let i = 0; i < 2200; i++) {
    x.fillStyle = rnd() > 0.5 ? 'rgba(92,74,44,0.06)' : 'rgba(255,250,232,0.05)';
    x.fillRect((rnd() * S) | 0, (rnd() * S) | 0, 1, 1);
  }
  return c;
}
