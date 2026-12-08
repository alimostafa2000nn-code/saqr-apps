// src/modules/chargear.js — عتاد الشخصية الإجرائي (هيدجير/لحية/حقايب/سترات)
// ---------------------------------------------------------------------------
// الميش الواحد للجندي (Rocketbox) فيه خوذة وقناع ونظارة وكيسة سكينة. العشرين شخصية
// كانت بتفرق في التكستشر بس، فكانت بتتقري كأربع أشكال. الموديول ده بيضيف قطع هندسية
// حقيقية فوق نفس الـrig (بنفس العظام، من غير أي إعادة تارجت):
//   راس: خوذة/كاب/برنيطة/بونيه/عمامة/شماغ/شماغ بلثام/بدون
//   دقن: نضيف/خفيف/شنب/لحية صغيرة/لحية كاملة
//   عتاد: جاكيت واقي/حمالة صدر/شنطة ضهر/شنطة جنب/حزام خرطوش/حزام
//   شريط الفريق على الكتف والدراع
//
// كل قطعة بتتبني في مساحة الموديل (نفس محاور الـbind pose، الطول ١.٨م) وبتتعلّق
// بعظمة واحدة بوزن ١.٠ — يعني حركة صلبة مع العظمة، والأنيميشن بيمشي زي ما هو.
// كل القطع بتتدمج في SkinnedMesh واحد (درا كول واحد للعتاد + واحد لقطع الفريق).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { on, emit } from '../shared.js';

// ---------- مساعدات بناء ----------
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();

// أرضية إضاءة لكل قطع العتاد: ألوان التنويعات فيها dark=#0a0d12 وleather=#14110f
// (إضاءة ٠٫٠٥) فبتترسم كمستطيلات سودة على الفخذ والصدر مش كعتاد (علي ٦:٠١).
// بنرفع أي لون تحت الأرضية مع الحفاظ على صبغته، فالقطعة تفضل غامقة بس مش خرم أسود.
const COLOR_FLOOR = 0.22;

function colored(geo, hex) {
  const c = new THREE.Color(hex);
  const lum = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  if (lum < COLOR_FLOOR) {
    const k = Math.min(COLOR_FLOOR / Math.max(lum, 0.004), 9);
    c.setRGB(Math.min(c.r * k, 1), Math.min(c.g * k, 1), Math.min(c.b * k, 1));
  }
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  // UV بالإسقاط من الموضع لكل قطع العتاد: القطع المبنية بإيدي (درع الصدر، الشرائط)
  // مكانش ليها UV خالص، فكانت بتسحب تكسل واحد من خريطة التفاصيل والنورمال ماب
  // فتطلع مستطيلات غامقة. الإسقاط ده بيدي نفس مقياس القماش على كل القطع.
  {
    const pos = geo.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      uv[i * 2] = (x + z * 0.6) * 4.0;
      uv[i * 2 + 1] = (y + z * 0.4) * 4.0;
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }
  return geo;
}

function shadeHex(hex, k) {
  const h = String(hex).replace('#', '');
  const r = Math.round(parseInt(h.slice(0, 2), 16) * k), g = Math.round(parseInt(h.slice(2, 4), 16) * k), b = Math.round(parseInt(h.slice(4, 6), 16) * k);
  const f = n => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return '#' + f(r) + f(g) + f(b);
}

function place(geo, x, y, z, rx, ry, rz, sx, sy, sz) {
  _e.set(rx || 0, ry || 0, rz || 0);
  _q.setFromEuler(_e);
  _m.compose(_v.set(x || 0, y || 0, z || 0), _q, new THREE.Vector3(sx === undefined ? 1 : sx, sy === undefined ? 1 : sy, sz === undefined ? 1 : sz));
  geo.applyMatrix4(_m);
  return geo;
}

function box(w, h, d, x, y, z, hex, rx, ry, rz) {
  return place(colored(new THREE.BoxGeometry(w, h, d, 1, 1, 1), hex), x, y, z, rx, ry, rz);
}

function cyl(rt, rb, h, x, y, z, hex, seg, rx, ry, rz, sx, sy, sz) {
  return place(colored(new THREE.CylinderGeometry(rt, rb, h, seg || 14, 1, false), hex), x, y, z, rx, ry, rz, sx, sy, sz);
}

function sph(r, x, y, z, hex, sx, sy, sz, ws, hs) {
  return place(colored(new THREE.SphereGeometry(r, ws || 16, hs || 12), hex), x, y, z, 0, 0, 0, sx, sy, sz);
}

// قوس أسطواني مفتوح: بلاطة بتلف حوالين الجسم بدل لوح مستوي.
// theta=0 عند +Z، وthetaLength بيتحكم في قد إيه بيلف.
function arc(r, h, thetaStart, thetaLength, x, y, z, hex, zScale, seg) {
  const g = new THREE.CylinderGeometry(r, r, h, seg || 18, 1, true, thetaStart, thetaLength);
  return place(colored(g, hex), x, y, z, 0, 0, 0, 1, 1, zScale === undefined ? 1 : zScale);
}

function ring(ri, ro, x, y, z, hex, seg) {
  const g = new THREE.RingGeometry(ri, ro, seg || 24, 1);
  g.rotateX(-Math.PI / 2);
  return place(colored(g, hex), x, y, z);
}

function torus(r, tube, x, y, z, hex, arc, seg, rx, rz) {
  const g = new THREE.TorusGeometry(r, tube, 8, seg || 20, arc === undefined ? Math.PI * 2 : arc);
  g.rotateX(-Math.PI / 2);
  return place(colored(g, hex), x, y, z, rx || 0, 0, rz || 0);
}

// قوس لحية: حلقة ناقصة من ناحية الرقبة
function beardArc(r, tube, y, hex, arc, ry, sx, sz) {
  const g = new THREE.TorusGeometry(r, tube, 7, 18, arc);
  g.rotateX(-Math.PI / 2);
  // فتحة القوس تبقى ورا (ناحية الرقبة)
  g.rotateY(Math.PI / 2 + (Math.PI - arc) / 2);
  return place(colored(g, hex), 0, y, 0.012, 0, ry || 0, 0, sx || 1, 1, sz || 1);
}

// ---------- الراس ----------
// مركز الراس عند y=1.615، صندوقه y 1.469..1.768، x ±0.108، z -0.10..0.155
const HEAD_Y = 1.615;
const LENS = '#0b0e12';   // عدسة غامقة لامعة
const DARK2 = '#22262b';  // قماش أغمق للفّات   // عدسة غامقة لامعة

function headgear(kind, p, out, covered) {
  const cloth = p.cloth, cloth2 = p.cloth2, dark = p.dark, metal = p.metal, team = p.team, dark2 = DARK2;
  switch (kind) {
    case 'cap': {
      out.rest.push(cyl(0.104, 0.112, 0.075, 0, HEAD_Y + 0.098, 0.004, cloth, 16));
      out.rest.push(sph(0.104, 0, HEAD_Y + 0.128, 0.004, cloth, 1, 0.55, 1, 16, 10));
      out.rest.push(box(0.175, 0.012, 0.085, 0, HEAD_Y + 0.066, 0.115, cloth2, -0.10));
      break;
    }
    case 'boonie': {
      out.rest.push(cyl(0.098, 0.115, 0.095, 0, HEAD_Y + 0.105, 0.004, cloth, 16));
      out.rest.push(sph(0.098, 0, HEAD_Y + 0.148, 0.004, cloth, 1, 0.5, 1, 16, 10));
      out.rest.push(ring(0.112, 0.196, 0, HEAD_Y + 0.062, 0.004, cloth2, 24));
      out.rest.push(box(0.10, 0.006, 0.10, 0, HEAD_Y + 0.062, 0.10, cloth2));
      break;
    }
    case 'beret': {
      out.rest.push(sph(0.118, 0.012, HEAD_Y + 0.112, 0.0, cloth, 1.18, 0.42, 1.16, 18, 12));
      out.rest.push(cyl(0.104, 0.108, 0.03, 0.006, HEAD_Y + 0.088, 0.004, cloth2, 16));
      out.rest.push(box(0.012, 0.012, 0.006, 0.055, HEAD_Y + 0.108, 0.106, metal));
      break;
    }
    case 'turban': {
      // قبة قماش + لفّات غير منتظمة (مش حلقات متساوية) + طرحة على الكتف
      out.rest.push(sph(0.117, 0, HEAD_Y + 0.098, -0.004, cloth, 1.03, 0.95, 1.02, 18, 12));
      out.rest.push(torus(0.114, 0.034, 0.007, HEAD_Y + 0.055, 0.004, cloth, Math.PI * 2, 20, 0.06, 0.03));
      out.rest.push(torus(0.109, 0.031, -0.007, HEAD_Y + 0.095, 0.002, cloth2, Math.PI * 2, 20, -0.05, 0.04));
      out.rest.push(torus(0.099, 0.026, 0.006, HEAD_Y + 0.132, 0.003, cloth, Math.PI * 2, 20, 0.03, -0.03));
      out.rest.push(box(0.155, 0.30, 0.016, 0.02, HEAD_Y - 0.15, -0.098, cloth, 0.12, 0, 0.05));
      break;
    }
    case 'shemagh': {
      // غطا راس + خدّين سايحين + طرحة ورا (+ لثام لو مطلوب)
      out.rest.push(sph(0.118, 0, HEAD_Y + 0.052, 0.0, cloth, 1.06, 0.86, 1.06, 18, 12));
      out.rest.push(sph(0.108, 0, HEAD_Y + 0.10, -0.01, cloth2, 1.02, 0.55, 1.0, 16, 10));
      if (!covered) {
        out.rest.push(box(0.095, 0.26, 0.022, 0.098, HEAD_Y - 0.09, 0.028, cloth, 0, 0.12, 0.10));
        out.rest.push(box(0.095, 0.26, 0.022, -0.098, HEAD_Y - 0.09, 0.028, cloth, 0, -0.12, -0.10));
      }
      out.rest.push(box(0.21, 0.28, 0.02, 0, HEAD_Y - 0.10, -0.088, cloth2, -0.06, 0, 0));
      out.rest.push(torus(0.112, 0.014, 0, HEAD_Y + 0.086, 0.004, dark, Math.PI * 2, 18));
      if (p.litham && !covered) {
        out.rest.push(box(0.175, 0.105, 0.022, 0, HEAD_Y - 0.048, 0.112, dark, 0.06));
        out.rest.push(box(0.185, 0.02, 0.024, 0, HEAD_Y + 0.006, 0.106, dark, 0.02));
      }
      break;
    }
    case 'helmet':
    default:
      break; // الخوذة نفسها من ميش الجسم — بنخفي/نوري البريميتيف بتاعها
  }
}

function eyes(p, out) {
  // عين ببياض + بؤبؤ + حاجب. البياض هو اللي بيخلي الوش يتقري عين من مسافة لعب —
  // من غير بياض العين كانت بتتقري شريط أسود والعين مش باينة خالص.
  for (const s of [1, -1]) {
    out.rest.push(box(0.030, 0.017, 0.007, s * 0.034, HEAD_Y + 0.020, 0.1475, '#e8e2d6', 0, 0, s * 0.05));
    out.rest.push(box(0.014, 0.013, 0.006, s * 0.032, HEAD_Y + 0.019, 0.1515, '#241a12', 0, 0, s * 0.05));
    out.rest.push(box(0.034, 0.007, 0.009, s * 0.034, HEAD_Y + 0.040, 0.1475, p.hair, 0, 0, s * 0.11));
  }
  // حافة أنف بسيطة بتدي ظل تحت العين
  out.rest.push(box(0.016, 0.030, 0.020, 0, HEAD_Y - 0.012, 0.152, p.skin || '#8d6a4f', 0, 0, 0));
}

const COVERED_HEAD = { balaclava: 1, halfmask: 1, visor: 1 };

function faceCover(kind, p, out) {
  // تغطية الوش: قشرة على ميش الراس (في character.js) + شريط عين + رقبة
  if (!kind || kind === 'none') return;
  const team = p.team;
  out.rest.push(cyl(0.086, 0.104, 0.070, 0, HEAD_Y - 0.163, 0.0, p.dark, 16));
  // شريط العين اتشال: كان بيغطي العينين بالظبط. القشرة في character.js بتغطي
  // الجزء اللي تحت خط العين، فالعين بتبان. اللي بيفضل هنا: الرقبة + سكة النظارة.
  if (kind === 'visor') {
    out.rest.push(box(0.150, 0.010, 0.012, 0, HEAD_Y + 0.048, 0.140, LENS, 0, 0, 0));
  }
}

function facehair(kind, p, out) {
  const hair = p.hair, skin = p.skin;
  if (!kind || kind === 'clean') return;
  if (kind === 'stubble') {
    out.rest.push(beardArc(0.101, 0.013, HEAD_Y - 0.048, hair, Math.PI * 1.05, 0, 1.02, 1.02));
    out.rest.push(box(0.052, 0.010, 0.012, 0, HEAD_Y - 0.006, 0.132, hair, 0.1));
    return;
  }
  if (kind === 'mustache') {
    out.rest.push(box(0.058, 0.013, 0.014, 0, HEAD_Y - 0.004, 0.133, hair, 0.06));
    out.rest.push(box(0.016, 0.026, 0.012, 0.030, HEAD_Y - 0.020, 0.128, hair, 0, 0, 0.2));
    out.rest.push(box(0.016, 0.026, 0.012, -0.030, HEAD_Y - 0.020, 0.128, hair, 0, 0, -0.2));
    return;
  }
  if (kind === 'goatee') {
    out.rest.push(box(0.058, 0.013, 0.014, 0, HEAD_Y - 0.004, 0.133, hair, 0.06));
    out.rest.push(sph(0.040, 0, HEAD_Y - 0.068, 0.104, hair, 1.0, 1.25, 0.55, 12, 10));
    return;
  }
  // beard كامل: قوسين + دقن + شنب
  out.rest.push(beardArc(0.104, 0.020, HEAD_Y - 0.040, hair, Math.PI * 1.12, 0, 1.03, 1.03));
  out.rest.push(beardArc(0.098, 0.020, HEAD_Y - 0.078, hair, Math.PI * 0.95, 0, 1.02, 1.0));
  out.rest.push(sph(0.046, 0, HEAD_Y - 0.086, 0.092, hair, 1.05, 1.5, 0.7, 12, 10));
  out.rest.push(box(0.060, 0.014, 0.015, 0, HEAD_Y - 0.004, 0.133, hair, 0.06));
  // جوانب على الخدّين
  out.rest.push(box(0.014, 0.075, 0.05, 0.093, HEAD_Y - 0.020, 0.070, hair, 0, 0, 0.08));
  out.rest.push(box(0.014, 0.075, 0.05, -0.093, HEAD_Y - 0.020, 0.070, hair, 0, 0, -0.08));
}

// ---------- الجسم ----------
// بلاطة منحنية من بانلات: كل بانل بوكس رفيع ملفوف حوالين محور الجسم، فبيدّي
// تقويسة حقيقية بحواف وعمق. القوس الأسطواني اللي كان قبلها كان بيتقري كلوح كرتون
// مسطح من قدام (علي ٨:٠٥: «صناديق بنية مركّبة على الجسم»).
// درع الصدر: سطح منحني واحد بزوايا مدورة (مش بلوكات). بيلف حوالين الضلوع
// ويضيق عند الأطراف، فبيتقري بلاطة درع حقيقية مش صناديق مركّبة (علي ٨:١٣).
function curvedShell(hx, hz, h, halfAngle, y, hex, segs, back) {
  const n = segs || 18, m = 7;
  const g = new THREE.BufferGeometry();
  const verts = [], cols = [], idx = [];
  const c = new THREE.Color(hex);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = -halfAngle + 2 * halfAngle * t;
    const e = Math.min(1, Math.min(t, 1 - t) / 0.16);        // ٠ عند الطرف
    const hh = h * (0.42 + 0.58 * Math.sqrt(Math.max(e, 0)));
    for (let j = 0; j <= m; j++) {
      const v = j / m - 0.5;
      const bulge = 1 + 0.055 * Math.cos(v * Math.PI);
      verts.push(Math.sin(a) * hx * bulge, y + hh * v * 2, (back ? -1 : 1) * Math.cos(a) * hz * bulge);
      cols.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const a0 = i * (m + 1) + j, b0 = a0 + 1, a1 = a0 + (m + 1), b1 = a1 + 1;
    if (back) idx.push(a0, a1, b0, b0, a1, b1);
    else idx.push(a0, b0, a1, b0, b1, a1);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function curvedPlate(hx, hz, h, halfAngle, y, thick, hex, segs, back) {
  const out = [];
  const n = segs || 6;
  const step = (2 * halfAngle) / n;
  for (let i = 0; i < n; i++) {
    const a = -halfAngle + step * (i + 0.5);
    const g = new THREE.BoxGeometry(Math.max(2 * hx * Math.sin(step / 2) * 1.08, 0.02), h, thick);
    if (back) { g.rotateY(Math.PI + a); g.translate(Math.sin(a) * hx, y, -Math.cos(a) * hz); }
    else { g.rotateY(a); g.translate(Math.sin(a) * hx, y, Math.cos(a) * hz); }
    colored(g, hex);
    out.push(g);
  }
  return out;
}

// جسم شنطة الضهر (الصندوق البني) متشال من مكانه في الكود — راجع bodyGear/case 'pack'
const PACK_BACK_OFF = true;
// لون الجزم: نفس SOLE_MAT في character.js (0x1d1f22) بالظبط
const BOOT_BLACK = '#1d1f22';
const CHEST_Y = 1.235;   // كان ١٫٣٠ — الدرع والحمالة كانوا طالعين على الرقبة (علي ٥:٣٠)
const HIP_Y = 1.03;

function bodyGear(kind, p, out) {
  const cloth = p.cloth, cloth2 = p.cloth2, web = p.web, leather = p.leather, metal = p.metal, team = p.team;
  // جاكيت/درع فوق الجسم: الميش الأصلي جواه جاكيت غامق مطبوع في التكستشر، وكان بيخلي
  // النص العلوي كتلة سودة من مسافة لعب. القشرة دي بتغطيه بلون الزي بتاع الشخصية.
  // درع صدر/ضهر (plate carrier): بلاطة قدّام وبلاطة ورا + حمالات + بوشات.
  // الجاكيت الأسطواني كان بيدفن الكامو ويبان كيس فاتح.
  const plate = shadeHex(cloth2, 0.62);
  const strap = shadeHex(web, 0.95);
  // بلاطة أضيق وبحواف مدورة: البلاطة العريضة كانت بتتقري كرتونة
  // بلاطة الصدر: كانت بوكس مستوي ٠٫٠٣٦ عمق فبتتقري كلوح كرتون ملزوق على الصدر
  // (علي). بقت قوس أسطواني بيلف حوالين الضلوع + قوس تاني جواه للتقفيلة.
  out.rest.push(curvedShell(0.200, 0.163, 0.118, 0.92, CHEST_Y + 0.050, plate, 20));
  out.rest.push(curvedShell(0.188, 0.152, 0.062, 0.80, CHEST_Y + 0.098, shadeHex(plate, 1.12), 16));
  // حمالات الكتف: بتمشي على الكتف نفسه من البلاطة القدّام للورا
  for (const sd of [1, -1]) out.rest.push(box(0.075, 0.030, 0.275, sd * 0.088, 1.443, -0.005, strap));
  out.rest.push(sph(0.118, 0, CHEST_Y + 0.062, 0.100, shadeHex(plate, 1.10), 0.96, 0.97, 0.34, 16, 12));
  out.rest.push(sph(0.108, 0, CHEST_Y + 0.008, 0.104, shadeHex(plate, 0.90), 0.94, 0.62, 0.30, 16, 10));
  out.rest.push(curvedShell(0.196, 0.158, 0.115, 0.88, CHEST_Y + 0.048, shadeHex(plate, 0.94), 20, true));
  out.rest.push(sph(0.120, 0, CHEST_Y + 0.055, -0.098, shadeHex(plate, 0.92), 0.94, 0.96, 0.36, 14, 10));
  for (const sd of [1, -1]) {
    // الحمالة الجانبية كانت بوكس ٢٧×٢٦ سم غامق -> بتتقري كلوح أسود بارز من الجناب
    out.rest.push(box(0.030, 0.19, 0.16, sd * 0.126, CHEST_Y + 0.02, 0.0, shadeHex(plate, 0.92)));
    out.rest.push(box(0.048, 0.17, 0.016, sd * 0.085, CHEST_Y + 0.095, 0.118, strap, 0, 0, sd * 0.10));
    out.rest.push(box(0.048, 0.17, 0.016, sd * 0.085, CHEST_Y + 0.095, -0.118, strap, 0, 0, -sd * 0.10));
  }
  for (let i = 0; i < 3; i++) out.rest.push(box(0.052, 0.056, 0.030, (i - 1) * 0.060, CHEST_Y - 0.015, 0.148, shadeHex(plate, 1.15)));
  out.rest.push(box(0.10, 0.05, 0.045, 0, CHEST_Y - 0.135, 0.150, shadeHex(plate, 1.10)));
  switch (kind) {
    case 'pack': {
      // شنطة ضهر كبيرة + حمالات رقيقة على الصدر
      // (علي ٨:٠٩ م) الصندوق البني اللي على الضهر = جسم الشنطة ده بالظبط: بوكس
      // ٢٩×٣٣×١٣ سم على z=−٠٫٢٤٥ بلون cloth2. اتشال من مكانه في الكود (مش
      // بحذف فيرتكسات): جسم الشنطة + الكرة + اللفافة + الجيب الجانبي. الحمالات
      // على الصدر فضلت، فالفريق الأخضر لسه مختلف في السيلويت.
      if (!PACK_BACK_OFF) {
        out.rest.push(box(0.29, 0.33, 0.13, 0, CHEST_Y + 0.02, -0.245, cloth2));
        out.rest.push(sph(0.145, 0, CHEST_Y + 0.10, -0.245, cloth2, 1.0, 0.85, 0.45, 14, 10));
        out.rest.push(box(0.25, 0.075, 0.09, 0, CHEST_Y + 0.20, -0.238, cloth));
        out.rest.push(cyl(0.052, 0.052, 0.25, 0, CHEST_Y + 0.275, -0.238, cloth, 10, 0, 0, Math.PI / 2));
        out.rest.push(box(0.09, 0.11, 0.055, 0.085, CHEST_Y - 0.11, -0.31, web));
      }
      out.rest.push(box(0.032, 0.23, 0.010, 0.108, CHEST_Y + 0.04, 0.140, web));
      out.rest.push(box(0.032, 0.23, 0.010, -0.108, CHEST_Y + 0.04, 0.140, web));
      out.rest.push(box(0.032, 0.045, 0.10, 0.108, CHEST_Y + 0.135, 0.105, web));
      out.rest.push(box(0.032, 0.045, 0.10, -0.108, CHEST_Y + 0.208, 0.105, web));
      out.rest.push(box(0.075, 0.028, 0.012, 0, CHEST_Y - 0.03, 0.157, metal));
      break;
    }
    case 'satchel': {
      out.rest.push(box(0.18, 0.14, 0.075, 0.185, HIP_Y + 0.02, 0.02, leather));
      out.rest.push(box(0.185, 0.045, 0.08, 0.185, HIP_Y + 0.085, 0.02, cloth2));
      out.rest.push(box(0.032, 0.055, 0.012, 0.185, HIP_Y + 0.02, 0.06, metal));
      out.rest.push(box(0.026, 0.52, 0.010, 0.01, CHEST_Y + 0.02, 0.150, web, 0, 0, 0.50));
      out.rest.push(box(0.026, 0.30, 0.010, 0.01, CHEST_Y + 0.02, -0.150, web, 0, 0, 0.50));
      break;
    }
    case 'belt': {
      out.rest.push(cyl(0.170, 0.174, 0.05, 0, HIP_Y, 0.0, leather, 18, 0, 0, 0, 1.0, 1.0, 0.86));
      out.rest.push(box(0.05, 0.042, 0.014, 0, HIP_Y, 0.148, metal));
      out.rest.push(box(0.075, 0.09, 0.045, 0.098, HIP_Y - 0.025, 0.135, cloth2, 0.08));
      out.rest.push(box(0.075, 0.09, 0.045, -0.098, HIP_Y - 0.025, 0.135, cloth2, 0.08));
      out.rest.push(box(0.055, 0.08, 0.04, 0.165, HIP_Y - 0.02, -0.03, leather, 0, 0.35, 0));
      break;
    }
    case 'chestrig': {
      out.rest.push(cyl(0.198, 0.205, 0.034, 0, CHEST_Y - 0.03, 0.0, web, 20, 0, 0, 0, 1.0, 1.0, 0.80));
      out.rest.push(cyl(0.202, 0.209, 0.034, 0, CHEST_Y + 0.075, 0.0, web, 20, 0, 0, 0, 1.0, 1.0, 0.80));
      out.rest.push(box(0.08, 0.095, 0.045, 0.072, CHEST_Y + 0.025, 0.152, cloth2));
      out.rest.push(box(0.08, 0.095, 0.045, -0.072, CHEST_Y + 0.025, 0.152, cloth2));
      out.team.push(box(0.045, 0.022, 0.010, 0.072, CHEST_Y + 0.09, 0.168, team));
      break;
    }
    case 'bandolier': {
      out.rest.push(box(0.026, 0.52, 0.010, 0.0, CHEST_Y + 0.0, 0.150, web, 0, 0, 0.60));
      out.rest.push(box(0.026, 0.52, 0.010, 0.0, CHEST_Y + 0.0, -0.150, web, 0, 0, 0.60));
      for (let i = 0; i < 4; i++) {
        const t = -0.15 + i * 0.10;
        out.rest.push(box(0.038, 0.052, 0.030, t * 0.85, CHEST_Y + 0.02 + t * 0.60, 0.156, cloth2, 0, 0, 0.60));
      }
      out.team.push(box(0.035, 0.075, 0.010, 0.10, CHEST_Y + 0.145, 0.095, team, 0, 0, 0.50));
      break;
    }
    case 'vest':
    case 'none':
    default:
      break; // الجاكيت الواقي موجود على ميش الجسم
  }
}

function buildShape(kind, p, out) {
  // شكل الجسم: بالطو / ضخم / نحيف — ده اللي بيتقري من ٥م، مش التفاصيل الصغيرة
  const cloth = p.cloth, cloth2 = p.cloth2, dark = p.dark || '#3a342b';
  if (kind === 'coat') {
    out.rest.push(box(0.34, 0.52, 0.05, 0, 0.80, 0.125, shadeHex(cloth, 0.94), 0.03));
    out.rest.push(box(0.34, 0.52, 0.05, 0, 0.80, -0.125, shadeHex(cloth, 0.88), -0.03));
    for (const sd of [1, -1]) out.rest.push(box(0.10, 0.50, 0.20, sd * 0.155, 0.82, 0.0, shadeHex(cloth, 0.90), 0, 0, sd * 0.06));
    out.rest.push(box(0.20, 0.10, 0.10, 0, 1.10, 0.10, cloth2));
  } else if (kind === 'bulky') {
    for (const sd of [1, -1]) out.rest.push(sph(0.105, sd * 0.175, 1.445, 0.0, dark, 1.25, 0.85, 1.15, 12, 9));
    out.rest.push(box(0.40, 0.12, 0.30, 0, 1.40, 0.0, shadeHex(dark, 1.05)));
  } else if (kind === 'slim') {
    out.rest.push(box(0.22, 0.26, 0.20, 0, 1.02, 0.0, shadeHex(cloth2, 0.9)));
  }
}

// اتجربت واتشالت: الأسطوانة على الفخذ والساق طلعت بره الرجل في وضعية idle.
function legShape(p, out) {
  // البنطلون في الميش كيس واسع مالوش شكل رجل. الأسطوانات المستدقة دي بتحدد
  // فخذ + سمانة + ركبة، فالرجل بتتقري رجل من ٥ متر.
  const cloth = shadeHex(p.cloth || '#6b7250', 0.60);
  for (const sd of [1, -1]) {
    const th = new THREE.CylinderGeometry(0.098, 0.112, 0.36, 12, 1, false);
    th.translate(sd * 0.100, 0.845, 0.006);
    out.rest.push(colored(th, cloth));
    const sh = new THREE.CylinderGeometry(0.070, 0.092, 0.40, 12, 1, false);
    sh.translate(sd * 0.100, 0.440, 0.010);
    out.rest.push(colored(sh, shadeHex(cloth, 1.05)));
    out.rest.push(sph(0.076, sd * 0.100, 0.648, 0.020, shadeHex(cloth, 0.92), 1.0, 0.9, 1.0, 12, 10));
  }
}

function legGear(p, out) {
  // واقي ركبة + بوت غامق: دول بيعملوا فرق في السيلويت من ٥م أكتر من أي تفصيلة صغيرة.
  // الألوان كانت بتطلع سودة تقريبًا فالبوت وواقي الركبة بيتقروا كمكعبات سودة
  // عايمة مش كعتاد (علي ٥:٢٢).
  // (علي ٨:١٣ م) بوكسات الجزم تتسوّد بنفس درجة نعل ميش الجسم (SOLE_MAT
  // 0x1d1f22) عشان الجزم تبقى قطعة واحدة بلون واحد مش لونين. واقي الركبة
  // فضل على لون الجلد — ده مش جزء من الجزم.
  const boot = BOOT_BLACK;
  const knee = shadeHex(p.leather || '#4a3c30', 0.86);
  // (علي ٨:٢٣ م) الرجل بقت أنحف بـ٠٫٧٢ فالجزم كانت أكبر منها — بنصغّرها ٠٫٩٤
  // في نفس العملية عشان تفضل متناسبة مع الرجل.
  const BS = 0.94;
  for (const sgn of [1, -1]) {
    out.rest.push(box(0.090 * BS, 0.135 * BS, 0.150 * BS, sgn * 0.095 * BS, 0.070, 0.010 * BS, boot));
    out.rest.push(box(0.100 * BS, 0.040 * BS, 0.195 * BS, sgn * 0.095 * BS, 0.024, 0.042 * BS, boot));
    // واقي الركبة كان بارز ٧٫٥ سم قدام الرجل — قربناه على المفصل وخليته أنحف
    out.rest.push(box(0.100, 0.110, 0.052, sgn * 0.098, 0.505, 0.048, knee));
  }
}

function neckGear(p, out) {
  // شال رقبة زي جندي ببجي: حلقة قماش حوالين الرقبة + طرف نازل على الصدر.
  // بيتعلّق على spine1 (مش الراس) عشان ما يلفّش مع نظرة الجندي.
  const c = shadeHex(p.cloth2 || p.cloth || '#5c6146', 0.86);
  const ring = new THREE.TorusGeometry(0.092, 0.030, 8, 20);
  ring.rotateX(Math.PI / 2);
  ring.scale(1.0, 1.15, 0.86);
  place(colored(ring, c), 0.0, 1.472, 0.010);
  ring.userData.__bone = 'spine1';
  out.rest.push(ring);
  const tail = box(0.075, 0.145, 0.030, 0.030, 1.395, 0.108, shadeHex(c, 0.92), 0.06, 0, 0.10);
  tail.userData.__bone = 'spine1';
  out.rest.push(tail);
}

function armBand(p, out) {
  // شريط الفريق على الدراعين — بيتقرا من بعيد
  for (const s of [1, -1]) {
    const g = new THREE.TorusGeometry(0.041, 0.0062, 6, 16);
    g.rotateY(Math.PI / 2);
    place(colored(g, p.team), s * 0.238, 1.4595, 0.0);
    out.team.push(g);
    // باتش كتف صغير على عضلة الكتف
    out.team.push(box(0.005, 0.034, 0.040, s * 0.214, 1.486, 0.026, p.team));
  }
}

// أطراف إجرائية: كبسولة لكل عظمة، متولدة من **مواضع العظام الحقيقية** (BONE_POS)
// مش من أرقام مكتوبة. الكبسولة بتتمدد من العظمة لعظمتها الابنة، فطولها واتجاهها
// مظبوطين مهما كانت النسب. الميش الأصلي للدراع/الرجل لوح مسطح، والكبسولة دي
// بتغطيه (نصف قطر أكبر من نصف سماكة اللوح) فالشكل النهائي أسطواني.
function capsuleBetween(a, b, r, hex) {
  const av = new THREE.Vector3(a[0], a[1], a[2]);
  const bv = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = bv.clone().sub(av);
  const len = dir.length();
  if (!(len > 0.02)) return null;
  const g = new THREE.CapsuleGeometry(r, Math.max(len - r * 1.2, 0.02), 6, 12);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  g.applyQuaternion(q);
  const mid = av.clone().add(bv).multiplyScalar(0.5);
  g.translate(mid.x, mid.y, mid.z);
  return colored(g, hex);
}

const LIMB_PAIRS = [
  // [عظمة, عظمة الابنة, نصف القطر]
  // نصف القطر أصغر من الكم، فالكبسولة بتفضل جواه. لونها غامق بنفس درجة الكم
  // عشان متبانش كسجق فاتح في وضع التصويب.
  ['upperarm_l', 'forearm_l', 0.042], ['upperarm_r', 'forearm_r', 0.042],
  ['forearm_l', 'hand_l', 0.030], ['forearm_r', 'hand_r', 0.030],
  ['thigh_l', 'shin_l', 0.055], ['thigh_r', 'shin_r', 0.055],
  ['shin_l', 'foot_l', 0.044], ['shin_r', 'foot_r', 0.044],
];

function limbs(p, out) {
  if (!BONE_POS) return;
  // نفس درجة القميص الغامق اللي على الميش (مش درجة الزي الفاتحة)
  // درجة الجاكيت الغامق اللي على الميش — لو أخدناها من لوحة التنويعة بتطلع
  // فاتحة أوي جنب القميص، فاللون ثابت غامق ومش بيتغيّر مع الزي.
  // لون الكم كما بيظهر في الرندر فعلاً. قراءة اللون من التكستشر بالـUV طلعت
  // بيج (منطقة الكامو الفاتح)، واللون الغامق جاي من مادة الجسم نفسها، فبناخد
  // اللون النهائي المقاس من اللوح الغامق مباشرة.
  const cloth = SLEEVE_COLOR || '#232830';   // لون الكم المقاس من مادته وتكستشره
  for (const [a, b, r] of LIMB_PAIRS) {
    const pa = BONE_POS[a], pb = BONE_POS[b];
    if (!pa || !pb) continue;
    // الكبسولة بتتقصّر جوه القطعة (٧٨٪ من طولها) عشان متطلعش من الكم عند المفصل:
    // الكم بيترندر من عظمتين والكبسولة من عظمة واحدة، فأي كبسولة بتوصل لآخر
    // العظمة بتخرق الكم في وضعية التصويب.
    const mid = [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2, (pa[2] + pb[2]) / 2];
    const SH = 0.78;
    const qa = [mid[0] + (pa[0] - mid[0]) * SH, mid[1] + (pa[1] - mid[1]) * SH, mid[2] + (pa[2] - mid[2]) * SH];
    const qb = [mid[0] + (pb[0] - mid[0]) * SH, mid[1] + (pb[1] - mid[1]) * SH, mid[2] + (pb[2] - mid[2]) * SH];
    const leg = /^(thigh|shin)/.test(a);
    const hex = leg ? (LEG_COLOR || shadeHex(cloth, 1.10)) : cloth;
    const g = capsuleBetween(qa, qb, r, hex);
    if (!g) continue;
    g.userData.__bone = a;          // ربط صريح بالعظمة، مش أقرب عظمة
    out.rest.push(g);
  }
}

// اتجربت واتشالت: الأسطوانة المربوطة بعظمة العضد بتلف مع العظمة صح، بس في وضعية
// idle (الدراع متقاطع قدام) بتطلع أفقية بره الجسم — أسوأ من اللوح المسطح.
function armSleeve(p, out) {
  // الدراع في الميش لوح مسطح (كم من كم بولي واحد)، فأول ما يتشاف من قريب
  // بيبان كرتونة. الكم الأسطواني ده بيدّي عضد + ساعد + كف بشكل دراع حقيقي،
  // ومربوط بعظمة العضد/الساعد فبيلف معاهم زي أي قطعة تانية.
  const cloth = shadeHex(p.cloth || '#6b7250', 0.52);   // نفس درجة الجاكيت الغامق
  for (const s of [1, -1]) {
    const up = new THREE.CylinderGeometry(0.062, 0.072, 0.20, 14, 1, false);
    up.rotateZ(Math.PI / 2); up.translate(s * 0.290, 1.356, -0.022);
    out.rest.push(colored(up, cloth));
    const fo = new THREE.CylinderGeometry(0.048, 0.060, 0.22, 14, 1, false);
    fo.rotateZ(Math.PI / 2); fo.translate(s * 0.510, 1.372, 0.004);
    out.rest.push(colored(fo, shadeHex(cloth, 1.07)));
    // كوع: كورة صغيرة بتقفل الفاصل بين العضد والساعد
    out.rest.push(sph(0.054, s * 0.398, 1.362, -0.010, shadeHex(cloth, 0.86), 1.0, 1.0, 1.0, 12, 10));
  }
}

function gloves(p, out) {
  // قفاز عسكري على الإيد — بيتحرك مع عظمة الكف
  for (const s of [1, -1]) {
    out.rest.push(box(0.070, 0.085, 0.062, s * 0.7735, 1.4560, 0.012, p.dark, 0, 0, 0));
    out.rest.push(box(0.074, 0.030, 0.066, s * 0.7735, 1.4970, 0.012, p.leather, 0, 0, 0));
  }
}

// ---------- لزق القطع على السطح الفعلي للجسم ----------
// الأرقام دي **مقاسة من ميش الجسم نفسه** (مقاطع كل ٤ سم في وضعية الرست)، مش
// مخمّنة. القطع كانت مكتوبة بأرقام على وضعية T قديمة: القفاز كان على y=1.456
// والكف الفعلي عند y=1.36 وz=+0.095 — فكان بيطير بره الإيد بـ١٠ سم.
const SURF = [
  // y,    نصف العرض,  سطح الصدر z,  سطح الضهر z
  [0.55, 0.14, 0.120, -0.090],
  [0.70, 0.21, 0.125, -0.090],
  [0.84, 0.21, 0.175, -0.135],
  [1.00, 0.20, 0.160, -0.115],
  [1.10, 0.19, 0.150, -0.150],
  [1.24, 0.19, 0.140, -0.160],
  [1.32, 0.21, 0.150, -0.200],
  [1.44, 0.16, 0.110, -0.170],
];
const ARM = [
  // |x|,  مركز y,  مركز z,  نصف القطر
  [0.22, 1.350, -0.020, 0.090],
  [0.34, 1.350, -0.020, 0.080],
  [0.45, 1.380, 0.000, 0.065],
  [0.60, 1.380, 0.010, 0.060],
  [0.72, 1.375, 0.060, 0.050],
  [0.80, 1.360, 0.095, 0.045],
  [0.90, 1.350, 0.100, 0.040],
];

function lerpTable(t, v, i0, i1) {
  if (v <= t[0][0]) return t[0];
  if (v >= t[t.length - 1][0]) return t[t.length - 1];
  for (let i = 0; i < t.length - 1; i++) {
    const a = t[i], b = t[i + 1];
    if (v >= a[0] && v <= b[0]) {
      const k = (v - a[0]) / Math.max(b[0] - a[0], 1e-6);
      return [v, a[i0] + (b[i0] - a[i0]) * k, a[i1] + (b[i1] - a[i1]) * k];
    }
  }
  return t[t.length - 1];
}
const surfAt = y => { const r = lerpTable(SURF, y, 2, 3); return { zf: r[1], zb: r[2] }; };
const armAt = x => { const r = lerpTable(ARM, x, 1, 2); return { yc: r[1], zc: r[2] }; };

// بتحرّك القطعة (مش بتغيّر حجمها) لحد ما تلمس السطح: قطعة على الصدر تترحّك
// لورا/لقدام لحد ما وشها يلمس الصدر، وقطعة على الدراع تتوسّط على محور الدراع.
function snapPiece(g) {
  g.computeBoundingBox();
  const bb = g.boundingBox;
  if (!bb) return;
  const cx = (bb.max.x + bb.min.x) / 2, cy = (bb.max.y + bb.min.y) / 2, cz = (bb.max.z + bb.min.z) / 2;
  const hy = (bb.max.y - bb.min.y) / 2, hz = (bb.max.z - bb.min.z) / 2;
  const ax = Math.abs(cx);
  if (ax > 0.22 && hy < 0.12 && hz < 0.12) {          // على الدراع: توسيط على محور العظمة
    const a = armAt(ax);
    g.translate(0, a.yc - cy, a.zc - cz);
    return;
  }
  // قطع الجسم (صدر/ضهر/رجل) بتتساب بأرقامها: جرّبت أزحها على السطح المقاس
  // فطلع الدرع لوح مسطح والشنطة سيلندر على الرقبة — الأرقام المكتوبة أدق من
  // زحزحة عامة. اللي بيتصلح هنا هو قطع الدراع بس، لأنها كانت أسوأ حاجة.
}

// ---------- التجميع ----------
function skinAttrs(geo, boneIndex) {
  const n = geo.attributes.position.count;
  const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { si[i * 4] = boneIndex; sw[i * 4] = 1; }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  return geo;
}

function tidy(geo) {
  // نوحّد السمات: كل القطع لازم يكون عندها نفس المجموعة بالظبط
  for (const k of Object.keys(geo.attributes)) {
    if (!['position', 'normal', 'uv', 'color', 'skinIndex', 'skinWeight'].includes(k)) geo.deleteAttribute(k);
  }
  if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2));
  if (!geo.index) return geo.toNonIndexed ? geo : geo;
  return geo;
}

export function paletteOf(spec, skin) {
  const s = (spec && spec.skins && spec.skins[skin]) || (spec && spec.skins && spec.skins.desert) || {};
  const c = s.colors || {};
  return {
    cloth: c.cloth || '#a99772',
    cloth2: c.cloth2 || '#8a7a5c',
    web: c.web || '#5d5647',
    leather: c.leather || '#4a3c30',
    metal: c.metal || '#8a8a86',
    skin: c.skin || '#8d6a4f',
    hair: c.hair || '#241d17',
    dark: c.dark || '#2b2822',
    team: (spec && spec.team_color) || '#1F6FE0',
  };
}

// يرجّع { rest:[geo], team:[geo] } في مساحة الموديل
function piecesFor(spec, skin) {
  const p = paletteOf(spec, skin);
  const out = { rest: [], team: [] };
  headgear(spec.head || 'helmet', p, out, !!(spec.cover && spec.cover !== 'none'));
  faceCover(spec.cover || 'none', p, out);
  if (!COVERED_HEAD[spec.head]) eyes(p, out);   // العيون جيومتري للوش المكشوف بس
  facehair(spec.face || 'clean', p, out);
  bodyGear(spec.gear || 'vest', p, out);
  limbs(p, out);
  armBand(p, out);
  gloves(p, out);
  legGear(p, out);
  buildShape(p.build, p, out);
  return out;
}

// بناء الجيومتري المدمج: مجموعتين (0 = عتاد، 1 = قطع الفريق)
const IDENTITY4 = new THREE.Matrix4();
const SPECS = new Map();     // id التنويعة -> spec (عشان تغيير السكن يلاقي التنويعة من الموديل)
// مادة العتاد: ألوان الفيرتكس (نفس اللي character.js بيستخدمها للعتاد)
// DoubleSide: بلاطة الدرع سطح منحني مفتوح من غير سماكة، فمحتاجة تتشاف من الوشين
const SKIN_GEAR_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, color: 0xffffff, side: THREE.DoubleSide });

// مواضع العظام في وضعية الرست (مساحة الموديل). لو موجودة، كل قطعة عتاد بتتربط
// بأقرب عظمة ليها فعلاً بدل تخمين بالارتفاع — التخمين كان بيربط قطع ببعيد عنها
// (باتش الكتف على عظمة اليد مثلًا) فبتطير أول ما العظمة تتحرك.
let BONE_POS = null;
// لون الكم اللي الكبسولة بتاخده — بيتحدد لكل موديل من character.js (لون المادة × التكستشر)
let SLEEVE_COLOR = null;
let LEG_COLOR = null;
export function setSleeveColor(hex, legHex) { SLEEVE_COLOR = hex || null; LEG_COLOR = legHex || hex || null; }
export function setBonePos(map) { BONE_POS = map || null; }

const BUCKET_OF = {
  head: 'head', neck: 'head',
  chest: 'spine', spine1: 'spine', spine: 'spine',
  hips: 'hips',
  shoulder_l: 'armL', upperarm_l: 'armL', forearm_l: 'foreL', hand_l: 'handL',
  shoulder_r: 'armR', upperarm_r: 'armR', forearm_r: 'foreR', hand_r: 'handR',
  thigh_l: 'thighL', shin_l: 'shinL', foot_l: 'footL', toe_l: 'footL',
  thigh_r: 'thighR', shin_r: 'shinR', foot_r: 'footR', toe_r: 'footR',
};

// أقرب عظمة لمركز القطعة (بمسافة على المحورين + وزن أقل للمحور Y عشان قطعة
// على الكتف تروح للدراع مش للرقبة)
// عظام الدراع/الإيد: القطع اللي على الصدر أو الجناب متتربطش بيها أبدًا.
// كانت أقرب عظمة لقطعة على جنب الصدر تطلع عظمة الدراع، فأول ما الدراع يتني
// في وضعية التصويب القطعة بتلف معاه وتطير بره الجسم (الصناديق العايمة).
const ARM_BUCKETS = { armL: 1, armR: 1, foreL: 1, foreR: 1, handL: 1, handR: 1 };

function nearestBone(cx, cy, cz, allowArms) {
  let best = null, bd = Infinity;
  for (const name in BONE_POS) {
    const bk = BUCKET_OF[name];
    if (!bk) continue;
    if (!allowArms && ARM_BUCKETS[bk]) continue;
    const p = BONE_POS[name];
    const dx = cx - p[0], dy = cy - p[1], dz = cz - p[2];
    const d = dx * dx + dy * dy + dz * dz;
    if (d < bd) { bd = d; best = name; }
  }
  return best;
}

export function build(spec, skin, boneIndex) {
  if (spec && spec.id) SPECS.set(spec.id, spec);
  const idx = boneIndex || {};
  const parts = piecesFor(spec, skin);
  const head = idx.head === undefined ? 7 : idx.head;
  const spine = idx.spine1 === undefined ? 3 : idx.spine1;
  const hips = idx.hips === undefined ? 2 : idx.hips;
  const armL = idx.upperarm_l === undefined ? 9 : idx.upperarm_l;
  const armR = idx.upperarm_r === undefined ? 17 : idx.upperarm_r;
  const handL = idx.hand_l === undefined ? armL : idx.hand_l;
  const handR = idx.hand_r === undefined ? armR : idx.hand_r;

  // توزيع القطع على العظام: الراس/الرقبة على head، الجسم على spine1، الحزام على hips
  const bucket = { head: [], spine: [], hips: [], armL: [], armR: [], foreL: [], foreR: [], handL: [], handR: [],
    thighL: [], thighR: [], shinL: [], shinR: [], footL: [], footR: [] };
  const splitY = (g, bone) => {
    const pos = g.attributes.position;
    let minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y < minY) minY = y; if (y > maxY) maxY = y; }
    if (bone === 'head') return maxY > 1.42;
    if (bone === 'hips') return maxY < 1.12 && minY < 1.12;
    return false;
  };
  const route = (list, isTeam) => {
    for (const g of list) {
      const pos = g.attributes.position;
      let cx = 0, cy = 0, cz = 0, maxY = -Infinity, minY = Infinity;
      for (let i = 0; i < pos.count; i++) {
        cx += pos.getX(i); cy += pos.getY(i); cz += pos.getZ(i);
        const y = pos.getY(i);
        if (y > maxY) maxY = y;
        if (y < minY) minY = y;
      }
      cx /= pos.count; cy /= pos.count; cz /= pos.count;
      if (g.userData && g.userData.__bone && BUCKET_OF[g.userData.__bone]) {
        g.userData.__team = isTeam;
        bucket[BUCKET_OF[g.userData.__bone]].push(g);
        continue;
      }
      if (BONE_POS) {
        // ٠٫٢٢ هو نص عرض الصدر تقريبًا: أقل من كده القطعة على الجسم، أكثر منه على الدراع
        const nb = nearestBone(cx, cy, cz, Math.abs(cx) > 0.22);
        if (nb && BUCKET_OF[nb]) {
          g.userData.__team = isTeam;
          bucket[BUCKET_OF[nb]].push(g);
          continue;
        }
      }
      let b = 'spine';
      // الأولوية للدراع: أي حاجة بعيدة عن محور الجسم بتروح على عظمة الدراع
      if (Math.abs(cx) > 0.62) b = cx > 0 ? 'handL' : 'handR';      // الكفوف على عظمة الكف
      else if (Math.abs(cx) > 0.205) b = cx > 0 ? 'armL' : 'armR';
      else if (maxY > 1.42) b = 'head';
      // +X = يسار الشخصية (thigh_l عند x=+0.102 في الـGLB)، فالاتجاهين دول كانوا
      // معكوسين: البوت وواقي الركبة كانوا بيتربطوا برجل الجسم التانية فبيطيروا
      // أول ما الرجل تتحرك (الصناديق السودة اللي علي شافها).
      else if (maxY < 0.16) b = cx > 0 ? 'footL' : 'footR';     // البوت
      else if (maxY < 0.66) b = cx > 0 ? 'shinL' : 'shinR';     // واقي الركبة
      else if (maxY < 1.12) b = 'hips';
      g.userData.__team = isTeam;
      bucket[b].push(g);
    }
  };
  route(parts.rest, false);
  route(parts.team, true);

  const pick = (n, fb) => (idx[n] === undefined ? fb : idx[n]);
  const boneOf = { head, spine, hips, armL, armR, handL, handR,
    foreL: pick('forearm_l', armL), foreR: pick('forearm_r', armR),
    thighL: pick('thigh_l', hips), thighR: pick('thigh_r', hips),
    shinL: pick('shin_l', hips), shinR: pick('shin_r', hips),
    footL: pick('foot_l', hips), footR: pick('foot_r', hips) };
  const geosRest = [], geosTeam = [];
  for (const name of Object.keys(bucket)) {
    for (const g of bucket[name]) {
      try { snapPiece(g); } catch (e) {}
      const t = tidy(g);
      skinAttrs(t, boneOf[name]);
      (g.userData.__team ? geosTeam : geosRest).push(t);
    }
  }
  const merge = list => (list.length ? mergeGeometries(list, false) : null);
  const a = merge(geosRest), b = merge(geosTeam);
  if (!a && !b) return null;
  if (!a) return { geometry: b, teamGroup: 0 };
  if (!b) return { geometry: a, teamGroup: -1 };
  const both = mergeGeometries([a, b], true);   // مجموعتين: 0 عتاد، 1 فريق
  return { geometry: both, teamGroup: 1 };
}


// ---------- تغيير اللبس على موديل قائم (المستهلك الحقيقي لـ character:skin) ----------
// ده الكود اللي بيغيّر شكل الموديل فعلاً: بيعيد بناء ميش العتاد بسكن تاني ويركّبه
// على نفس السكلتون، فالبوت/اللاعب بيلبس تاني من غير ما الموديل يتعمل من الأول.
export function applySkin(root, skin, spec) {
  _lastErr = null;
  if (!root) { _lastErr = 'no root'; return false; }
  const sp = spec || SPECS.get(root.userData && root.userData.variant) || null;
  if (!sp) { _lastErr = 'variant spec not found'; return false; }
  if (!sp.skins || !sp.skins[skin]) { _lastErr = 'skin "' + skin + '" not in variant ' + sp.id; return false; }
  let body = null;
  root.traverse(o => {
    if (!body && o.isSkinnedMesh && o.skeleton && o.geometry && o.geometry.attributes.skinWeight
        && !(o.userData && o.userData.gear)) body = o;
  });
  if (!body || !body.skeleton) { _lastErr = 'no skinned body found'; return false; }
  const idx = {};
  body.skeleton.bones.forEach((b, i) => { if (b && b.name) idx[b.name] = i; });
  const built = build(sp, skin, idx);
  if (!built || !built.geometry) { _lastErr = 'gear build returned nothing'; return false; }
  // العتاد القديم يتشال الأول
  const old = [];
  root.traverse(o => { if (o.isMesh && o.userData && o.userData.gear) old.push(o); });
  for (const m of old) { if (m.parent) m.parent.remove(m); if (m.geometry) m.geometry.dispose(); }
  // صفر أخضر (طلب علي): مجموعة العتاد اللي كانت بتاخد لون الفريق المسطّح
  // (شنطة/جوانتي/واقي ركبة) بقت بتاخد نفس مادة العتاد المنسوجة، زي attachGear
  // في character.js. تمييز الفريق من mil_team والعلامة فوق الراس بس.
  const material = SKIN_GEAR_MAT;
  const mesh = new THREE.SkinnedMesh(built.geometry, material);
  mesh.bindMode = body.bindMode || 'attached';
  try { mesh.bind(body.skeleton, IDENTITY4); } catch (e) { return false; }
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.gear = true;
  mesh.userData.gearTeam = built.teamGroup >= 0;
  // جوه ميش الجسم نفسه مش تحت أبوه — نفس سبب attachGear في character.js
  (body.parent || root).add(mesh);
  root.userData.skin = skin;
  return true;
}

// المستهلك: أي حد يبعت character:skin بيتغيّر اللبس على الموديل في مكانه
on('character:skin', d => {
  if (!d) return;
  // تلات أشكال مقبولة: {obj} أو {model} أو {id} — الـid بيتحل من سجل الموديلات
  let root = d.obj || d.model || null;
  if (!root && d.id) root = MODELS.get(d.id) || null;
  if (!root) {
    _lastErr = d.id ? ('no model with id ' + d.id + ' — known: ' + [...MODELS.keys()].join(',')) : 'no obj/model/id in payload';
    if (!_warnedMissing) {
      _warnedMissing = true;
      console.warn('[chargear] character:skin: ' + _lastErr);
    }
    return;
  }
  const skin = d.skin;
  const ok = applySkin(root, skin, d.spec);
  if (!ok) { console.warn('[chargear] applySkin failed: ' + _lastErr); return; }
  emit('character:built', { id: (root.userData && root.userData.modelId) || null, obj: root,
    variant: (root.userData && root.userData.variant) || null, skin, reskin: true, by: 'chargear' });
});

// قايمة الأسماء اللي الفرق تقدر تسمعها/تبعت عليها
export const EVENTS = { BUILT: 'character:built', SKIN: 'character:skin' };

// سجل الموديلات بالمعرّف: بنسمع character:built اللي character.js بيبعته لما يمرّب موديل،
// فنبني خريطة id -> موديل. كده أي فريق يقدر يبعت { id, skin } من غير ما يمسك الـObject3D.
const MODELS = new Map();
on('character:built', e => { if (e && e.id && e.obj) MODELS.set(e.id, e.obj); });
export function modelById(id) { return MODELS.get(id) || null; }
export function modelIds() { return [...MODELS.keys()]; }

let _warnedMissing = false;
export function lastSkinError() { return _lastErr; }
let _lastErr = null;
