// interiors.js — مجمعات سكنية اللاعب يقدر يدخلها ويمشي جواها ويطلع سطحها.
// وحدة مستقلة: register('interiors',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, boxes, worldMeshes, P
// اللي بتعمله:
//   • بتختار أماكن من مباني الخريطة نفسها (ديناميكي — مش إحداثيات ثابتة) وتوزّع
//     لحد ٦ مجمعات عليها، كل واحد جنب مبنى بلدي.
//   • كل مجمع: أرضية، حيطة قبلية فيها باب، حيطة خلفية فيها باب تاني (مدخلين)،
//     حياطين جانبية فيها شبابيك **فتحات حقيقية** (الرصاص بيعدّي منها)، قاطع جوّه
//     بيعمل غرفة ورا بمدخلين، سقف (سقف من جوه وسطح من فوق)، سور سطح، سلم داخلي
//     ١٠ درجات لفتحة في السقف، سلم حريق خارجي، وأثاث (طربيزة + صناديق) كغطاء واطي.
//   • الأبواب بتتفتح لما اللاعب يقرب، وبتتكسر بالرصاص. الصناديق والزجاج بيتكسروا
//     بالرصاص برضه (الزجاج بيمنع الرصاص لحد ما يتكسر).
//   • كل حيطة بتتسجّل في ctx.boxes بنفس شكل surfaceAt ({x,z,w,d,r,h,k}) عشان
//     البوتات واللاعب وخط النظر والقنابل. أسطح المشي بتتنشر في window.__FLOORS.
//   ملاحظة: فتحات الشبابيك بصرية/للرصاص بس — التصادم 2D فمفيش مشي من الشباك،
//   عشان اللاعب ما يعدّيش من حيطة كاملة.
// الرسم: InstancedMesh للحيطان + بلاطات + لمبات + زجاج + صناديق + أثاث، وميش
// لكل باب (١٢ باب) عشان الباب بيتحرك ويتكسر لوحده.
import * as THREE from 'three';
import { applyBoxUvScale, WALL_TILE_M } from './walluv.js';
import { clayRoof } from './roofclay.js';
import { blendFor } from './tintweights.js';
import { register, EV, on } from '../shared.js';

const S = { ctx: null, root: null, built: false, baseBoxes: 0, info: null, spots: [], doors: [], breaks: [], hit: 0 };

const W = 11.0, D = 8.0, H = 3.2, T = 0.35;   // العرض، العمق، ارتفاع الحيطة، سماكة الحيطة
const DOOR = 2.6;                              // فتحة الباب الأمامي
const BDOOR = 1.5;                             // فتحة الباب الخلفي (المدخل التاني)
const FLOOR_Y = 0.16;                          // سطح الأرضية من جوه
const ROOF_Y = 3.4;                            // سطح السطح من فوق
const STEPS = 10;                              // ٩٠٥: لسه مستخدمة في ثوابت الموديول بس، السلم بقى مشتق
const RISE = (ROOF_Y - FLOOR_Y) / STEPS;       // 0.324م — أقل من خطوة المحرك 0.45
const TREAD = 0.45;
/* ٩٠٥: خطوة المحرك — أقصى ارتفاع قايمة اللاعب بيطلعها. السلم الداخلي كان ١٠ درجات ثابتة،
   فالقايمة = (ارتفاع السقف − ٠٫١٦)/١٠: البيت ٠٫٣٢٤ لكن البرج ٠٫٦٦٤ — يعني سلم البرج
   (أطول مبنى في القرية، وله سلم فعلي) مستحيل يتطلع. العدد بقى مشتق من ارتفاع السقف
   زي سلم الحريق (n = max(15, ceil(ROOF_Y2/0.45))) بدل ما يكون ثابت. */
export const STEP_MAX = 0.45;
export function stairSpec(V) {
  const from = FLOOR_Y, to = V.h + 0.2;                    // ROOF_Y2 = H + 0.2
  const n = Math.max(2, Math.ceil((to - from) / STEP_MAX));
  const rise = (to - from) / n;
  const zTop = 3.0, zHole = -1.5;                          // حدود فتحة السلم في السقف (hz1..hz0)
  const tread = Math.min(TREAD, (zTop - zHole) / n);       // السلم لازم يخلص جوه الفتحة مش تحت السقف
  return { n, rise, tread, roofY: to };
}
const MAX_HOUSES = 22;
const MIN_SEP = 26;                            // أقل مسافة بين مجمعين

/* أنواع المباني — كل نوع له مقاسه وبابه وشبابيكه وتفاصيله.
   النوع الأول هو الأساس اللي الاختبارات بتفترضه. */
export const VARIANTS = [
  { id: 'house2', w: 11, d: 8, h: 3.2, door: 2.6, bdoor: 1.5, part: true, stair: true, fire: true, win: [-1.9, 1.9] },
  { id: 'house1', w: 13, d: 9, h: 3.6, door: 2.8, bdoor: 1.6, part: false, stair: false, fire: false, win: [-2.4, 0, 2.4] },
  { id: 'store', w: 17, d: 11, h: 5.2, door: 4.2, bdoor: 2.2, part: false, stair: false, fire: false, win: [-3.6, -1.2, 1.2, 3.6] },
  { id: 'tower', w: 8, d: 8, h: 6.6, door: 2.2, bdoor: 1.3, part: true, stair: true, fire: true, win: [-1.9, 1.9] },
];

// شبابيك: فتحة من 1.25م لـ2.35م — تصوّب منها واقف أو قاعد، ومش بتعدّي منها
const WIN_Z = [-1.9, 1.9], WIN_W = 1.9, WIN_SILL = 1.25, WIN_TOP = 2.35;
// القاطع الداخلي: بيقسم المكان لغرفتين، وبيسيب فتحة مرور
const PART_Z = -0.9, PART_T = 0.25, PART_DOOR = [1.2, 2.3];
// سلم الحريق الخارجي على الحيطة الشمال
const FS_W = 1.7, FS_LW = 1.9, FS_Z0 = 3.6, FS_LZ = -1.25, FS_LD = 1.3;   // عرض الدرج · عرض البسطة · بداية الدرج · مركز البسطة · عمق البسطة

const C = {
  wall: 1.0, wallTop: 0.82, floor: 0.62, ceil: 0.9, inner: 0.88, trim: 0.55, glass: 0.2
};

const DOOR_HP = 100, CRATE_HP = 55, PANE_HP = 25;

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
function tileCanvas() {
  const c = cv(128, 128), x = c.getContext('2d');
  x.fillStyle = '#cfc7b6'; x.fillRect(0, 0, 128, 128);
  const n = 4, s = 128 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 0.9 + Math.random() * 0.2;
    x.fillStyle = 'rgb(' + (198 * v | 0) + ',' + (190 * v | 0) + ',' + (176 * v | 0) + ')';
    x.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3);
    if (Math.random() < 0.25) {   // بلاطة مشروخة
      x.strokeStyle = 'rgba(110,100,84,.35)'; x.lineWidth = 1;
      x.beginPath(); x.moveTo(i * s + 4 + Math.random() * (s - 8), j * s + 3);
      let px = i * s + 4 + Math.random() * (s - 8), py = j * s + 3;
      while (py < j * s + s - 3) { px += Math.random() * 8 - 4; py += 5 + Math.random() * 8; x.lineTo(px, py); }
      x.stroke();
    }
  }
  x.strokeStyle = 'rgba(96,88,74,.55)'; x.lineWidth = 2;
  for (let i = 0; i <= n; i++) {
    x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, 128); x.stroke();
    x.beginPath(); x.moveTo(0, i * s); x.lineTo(128, i * s); x.stroke();
  }
  speckle(x, 300, .12);
  return c;
}
function shade(hex, f) { const c = new THREE.Color(hex); c.multiplyScalar(f); return c.getHex(); }

/* ---------- قطع المبنى ----------
   كل قطعة: {x,y,z,w,h,d,c,solid,mat,walk,noVisual}
   solid = بتتسجّل في ctx.boxes (حوائط/أثاث).
   walk = سطح مشي بيتنشر في window.__FLOORS (أرضية، درجة سلم، سطح).
   noVisual = تصادم بس من غير ميش (بيتقفل فتحة الشباك في التصادم). */
function parts(b, out) {
  const { x: cx, z: cz, ry, color } = b;
  const c = Math.cos(ry || 0), s = Math.sin(ry || 0);
  // أبعاد النوع — بتظلّل ثوابت الموديول جوه الدالة دي بس
  const V = b.v || VARIANTS[0];
  const W = V.w, D = V.d, H = V.h, DOOR = V.door, BDOOR = V.bdoor, WZ = V.win;
  const T2 = T;
  const push = (lx, ly, lz, w, h, d, col, solid, mat, walk, noVisual) => {
    out.push({ x: cx + lx * c + lz * s, y: ly, z: cz - lx * s + lz * c, w, h, d, r: ry || 0, c: col, solid: !!solid, mat: mat || 'wall', walk: walk, noVisual: !!noVisual });
  };
  const wc = shade(color, C.wall), fc = shade(color, C.floor);
  // السقف: المباني العالية (المستودع) سقفها فاتح — كان بني غامق فلات وبياكل النور
  const cc = H >= 5 ? 0xcfc7b6 : shade(color, C.ceil);
  const fc2 = shade(color, 0.5), bc = shade(color, 0.62);

  // الأرضية — سطح مشي على 0.16
  push(0, FLOOR_Y / 2, 0, W, FLOOR_Y, D, 0xe8e1d2, false, 'tile', FLOOR_Y);   // بلاط فاتح

  // السقف: فتحة سلم لو المبنى فيه سلم، وإلا سقف كامل
  const ROOF_Y2 = H + 0.2;
  if (V.stair) {
    const hx0 = -W / 2 + 0.6, hx1 = -W / 2 + 3.0, hz0 = -1.5, hz1 = 3.0;
    const ax0 = hx1, ax1 = W / 2 - T;
    if (ax1 > ax0) push((ax0 + ax1) / 2, H + 0.1, 0, ax1 - ax0, 0.2, D, cc, false, 'slab', ROOF_Y2);
    const bx0 = -W / 2 + T, bx1 = hx0;
    if (bx1 > bx0) push((bx0 + bx1) / 2, H + 0.1, 0, bx1 - bx0, 0.2, D, cc, false, 'slab', ROOF_Y2);
    const mz0 = -D / 2 + T, mz1 = D / 2 - T;
    if (hz0 > mz0) push((hx0 + hx1) / 2, H + 0.1, (mz0 + hz0) / 2, hx1 - hx0, 0.2, hz0 - mz0, cc, false, 'slab', ROOF_Y2);
    if (mz1 > hz1) push((hx0 + hx1) / 2, H + 0.1, (hz1 + mz1) / 2, hx1 - hx0, 0.2, mz1 - hz1, cc, false, 'slab', ROOF_Y2);
  } else {
    push(0, H + 0.1, 0, W - 2 * T, 0.2, D, cc, false, 'slab', ROOF_Y2);
  }

  // عوارض خشب تحت السقف في المباني العالية — بتقرا كسقف مستودع مش صندوق
  if (H >= 5) {
    const nb = Math.max(3, Math.round(W / 3.4));
    for (let i = 0; i < nb; i++) {
      const bx = -W / 2 + T + (i + 0.5) * (W - 2 * T) / nb;
      push(bx, H - 0.2, 0, 0.24, 0.34, D - 2 * T, 0x7a5a3a, false, 'wood');
    }
    // كمرة طولية
    push(0, H - 0.2, 0, W - 2 * T, 0.3, 0.26, 0x7a5a3a, false, 'wood');
  }
  // سور السطح (شكل — مش تصادم) — فيه فتحة عند نهاية سلم الحريق (x ناحية الشمال)
  push(0, H + 0.45, D / 2 - 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(0, H + 0.45, -D / 2 + 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(W / 2 - 0.15, H + 0.45, 0, 0.3, 0.5, D - 0.6, shade(color, C.wallTop), false, 'slab');
  // الحيطة الشمال: سور مقسوم ناحية فتحة سلم الحريق (z من -1.4 لـ0.4)
  push(-W / 2 + 0.15, H + 0.45, -2.85, 0.3, 0.5, 1.8, shade(color, C.wallTop), false, 'slab');
  push(-W / 2 + 0.15, H + 0.45, 2.2, 0.3, 0.5, 2.3, shade(color, C.wallTop), false, 'slab');

  // ---------------- الحيطة القبلية (الباب الأمامي) ----------------
  const segW = (W - DOOR) / 2;
  push(-(DOOR / 2 + segW / 2), H / 2, D / 2 - T / 2, segW, H, T, wc, true);
  push((DOOR / 2 + segW / 2), H / 2, D / 2 - T / 2, segW, H, T, wc, true);
  push(0, 2.6 + (H - 2.6) / 2, D / 2 - T / 2, DOOR, H - 2.6, T, wc, false, 'slab');

  // قاعدة غامقة حوالين المبنى
  push(-(DOOR / 2 + segW / 2), 0.22, D / 2 + 0.03, segW, 0.44, T + 0.08, bc, false, 'frame');
  push((DOOR / 2 + segW / 2), 0.22, D / 2 + 0.03, segW, 0.44, T + 0.08, bc, false, 'frame');
  push(0, 0.22, -D / 2 - 0.03, W + 0.1, 0.44, T + 0.08, bc, false, 'frame');
  push(W / 2 + 0.03, 0.22, 0, T + 0.08, 0.44, D + 0.1, bc, false, 'frame');
  push(-W / 2 - 0.03, 0.22, 0, T + 0.08, 0.44, D + 0.1, bc, false, 'frame');

  // إطار الباب الأمامي
  push(-(DOOR / 2 + 0.14), 1.4, D / 2 + 0.05, 0.28, 2.8, T + 0.26, fc2, false, 'frame');
  push((DOOR / 2 + 0.14), 1.4, D / 2 + 0.05, 0.28, 2.8, T + 0.26, fc2, false, 'frame');
  push(0, 2.86, D / 2 + 0.05, DOOR + 0.56, 0.28, T + 0.26, fc2, false, 'frame');

  // ---------------- الحيطة الخلفية (مدخل تاني، ناحية غرفة القاطع) ----------------
  // الباب الخلفي عند x = +2.8
  const bdx = 2.8, bh = 2.3;
  const backSegs = [[-W / 2, bdx - BDOOR / 2], [bdx + BDOOR / 2, W / 2]];
  for (const [a, bb] of backSegs) push((a + bb) / 2, H / 2, -D / 2 + T / 2, bb - a, H, T, wc, true);
  push(bdx, bh + (H - bh) / 2, -D / 2 + T / 2, BDOOR, H - bh, T, wc, false, 'slab');   // عتب فوق الباب الخلفي

  // ---------------- الحياطين الجانبية: شبابيك فتحات حقيقية ----------------
  // كل حيطة بتتقسم: قطع كاملة الارتفاع + عتب تحت الشباك + عتب فوقه.
  // التصادم: صندوق واحد للحيطة كلها (noVisual) عشان اللاعب ما يعدّيش من الشباك.
  const sideWall = (sx) => {
    const xw = sx * (W / 2 - T / 2);
    const z0 = -D / 2 + T, z1 = D / 2 - T;
    const holes = WZ.map(z => [z - WIN_W / 2, z + WIN_W / 2]).filter(h => h[0] > z0 && h[1] < z1);
    const spans = [];
    let cur = z0;
    for (const [a, bb] of holes) { if (a > cur) spans.push([cur, a]); cur = bb; }
    if (cur < z1) spans.push([cur, z1]);
    for (const [a, bb] of spans) push(xw, H / 2, (a + bb) / 2, T, H, bb - a, wc, true);
    for (const [a, bb] of holes) {
      push(xw, WIN_SILL / 2, (a + bb) / 2, T, WIN_SILL, bb - a, wc, false, 'wall');                    // عتب تحت
      push(xw, WIN_TOP + (H - WIN_TOP) / 2, (a + bb) / 2, T, H - WIN_TOP, bb - a, wc, false, 'slab');  // عتب فوق
      // حلق الشباك
      push(xw + sx * 0.01, WIN_SILL + 0.06, a - 0.04, T + 0.06, 0.12, 0.1, fc2, false, 'frame');
      push(xw + sx * 0.01, WIN_SILL + 0.06, bb + 0.04, T + 0.06, 0.12, 0.1, fc2, false, 'frame');
    }
    // تصادم الحيطة كلها (بيسد فتحات الشبابيك في المشي)
    push(xw, H / 2, (z0 + z1) / 2, T, H, z1 - z0, wc, true, 'wall', 0, true);
  };
  sideWall(1); sideWall(-1);

  // ---------------- القاطع الداخلي: غرفة ورا بمدخلين ----------------
  // قاطع على z = PART_Z من x=0.4 لحد الحيطة اليمين، وفتحة مرور 1.1م
  const px0 = 0.4, px1 = W / 2 - T;
  const pSegs = V.part ? [[px0, PART_DOOR[0]], [PART_DOOR[1], px1]] : [];
  for (const [a, bb] of pSegs) push((a + bb) / 2, H / 2, PART_Z, bb - a, H, PART_T, shade(color, C.inner), true, 'wall');
  if (V.part) push((PART_DOOR[0] + PART_DOOR[1]) / 2, 2.35 + (H - 2.35) / 2, PART_Z, PART_DOOR[1] - PART_DOOR[0], H - 2.35, PART_T, wc, false, 'slab');

  // ---------------- السلم الداخلي ----------------
  if (V.stair) {
    const ST = stairSpec(V);
    const rise = ST.rise, nSteps = ST.n, tread = ST.tread;
    const sx0 = -W / 2 + 1.2;
    for (let i = 0; i < nSteps; i++) {
      const top = FLOOR_Y + (i + 1) * rise;
      const z0 = 3.0 - i * tread;
      push(sx0, top / 2, z0 - tread / 2, 2.4, top, tread, shade(color, C.floor * 0.94), false, 'slab', top);
    }
    for (let i = 0; i < nSteps; i += 2) {
      const top = FLOOR_Y + (i + 1) * rise;
      const z0 = 3.0 - i * tread;
      push(sx0 + 1.18, top + 0.45, z0 - tread / 2, 0.08, 0.9, 0.08, fc2, false, 'frame');
    }
  }

  // ---------------- تفصيل معماري (برّه وجوّه) ----------------
  // كل اللي تحت ده شكل بس (solid=false) — مش بيأثر على التصادم ولا على أسطح المشي.
  const OUT = 0.08;
  const trimD = shade(color, 0.62), trimL = shade(color, 1.26), trimM = shade(color, 0.9);
  const WOOD = 0x6f4a2c;
  const band = (ly, h, out, col, mat) => {
    push(0, ly, D / 2 - out / 2, W + out, h, out, col, false, mat || 'trim');            // قبلي
    push(0, ly, -D / 2 + out / 2, W + out, h, out, col, false, mat || 'trim');           // خلفي
    push(W / 2 - out / 2, ly, 0, out, h, D + out, col, false, mat || 'trim');            // يمين
    push(-W / 2 + out / 2, ly, 0, out, h, D + out, col, false, mat || 'trim');           // شمال
  };
  // ١) بلاطة الأساس — ٠.٤٨م داكنة حوالين المبنى، مقطوعة عند البابين
  const plinthD = shade(color, 0.84);   // ٨٦٤: كان trimD = 0.62 → شريطة سودة
  const plinth = (a, bb, lz, d) => push((a + bb) / 2, 0.24, lz, bb - a, 0.48, d, plinthD, false, 'plinth');
  const segF = (W - DOOR) / 2;
  plinth(-W / 2 - OUT, -DOOR / 2, D / 2 + OUT / 2, T + OUT);
  plinth(DOOR / 2, W / 2 + OUT, D / 2 + OUT / 2, T + OUT);
  plinth(-W / 2 - OUT, W / 2 + OUT, -D / 2 - OUT / 2, T + OUT);
  plinth(-W / 2 - OUT, -W / 2, 0, D + OUT * 2);          // شمال (بيتقفل عليه سلم الحريق)
  plinth(W / 2, W / 2 + OUT, 0, D + OUT * 2);
  // ٢) كورس بين الدور الأرضي والأعلى — عند منسوب عتب الشبابيك
  band(WIN_TOP + 0.16, 0.12, 0.07, trimL);
  // ٣) إفريز تحت سور السطح — بيسيب ظل على الحيطة
  band(H - 0.06, 0.24, 0.15, trimL);
  // ٤) كتف/طبانة فوق سور السطح
  band(H + 0.74, 0.1, 0.16, trimM);
  // ٥) دعامات الأركان (quoins) — ٤ كتفات في كل ركن بالتبادل
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const y = 0.66 + i * 0.6;
      push(sx * (W / 2 - 0.02), y, sz * (D / 2 - 0.02), 0.42, 0.46, 0.42, i % 2 ? trimL : trimM, false, 'trim');
    }
  }
  // ٦) تفاصيل الشبابيك: عتبة بارزة + عتب فوق + ضلفتين خشب على الجناب
  for (const sx of [-1, 1]) for (const wz of WZ) {
    push(sx * (W / 2 - 0.02), WIN_SILL - 0.05, wz, T + 0.24, 0.1, WIN_W + 0.34, trimL, false, 'trim');   // عتبة
    push(sx * (W / 2 - 0.02), WIN_TOP + 0.08, wz, T + 0.18, 0.14, WIN_W + 0.3, trimL, false, 'trim');    // عتب فوق
    for (const sd of [-1, 1]) {
      push(sx * (W / 2 + 0.035), (WIN_SILL + WIN_TOP) / 2, wz + sd * (WIN_W / 2 + 0.16),
        0.07, WIN_TOP - WIN_SILL, 0.3, WOOD, false, 'wood');
    }
  }
  // ٧) جوّه: بقع الحيطان (skirting) + عوارض سقف خشب + كورس سقف داكن
  const sk = (a, bb, lx, lz, horiz) => {
    if (horiz) push(lx, 0.1, (a + bb) / 2, 0.06, 0.2, bb - a, trimD, false, 'trim');
    else push((a + bb) / 2, 0.1, lz, bb - a, 0.2, 0.06, trimD, false, 'trim');
  };
  const zIn = D / 2 - T - 0.03, xIn = W / 2 - T - 0.03;
  sk(-D / 2 + T, D / 2 - T, xIn, 0, true);                 // حيطة يمين
  sk(-D / 2 + T, D / 2 - T, -xIn, 0, true);                // حيطة شمال
  for (const [a, bb] of backSegs) sk(a, bb, 0, -zIn, false); // خلفي (مقطوع عند الباب)
  for (const [a, bb] of pSegs) sk(a, bb, 0, PART_Z + PART_T / 2 + 0.03, false); // القاطع
  for (const bz of [-2.5, 0.1, 2.7]) {
    push(0.4, H - 0.14, bz, W - 2 * T - 0.6, 0.16, 0.2, WOOD, false, 'wood');   // عوارض السقف
  }
  push(0, H - 0.08, zIn, W - 2 * T, 0.16, 0.07, trimD, false, 'trim');          // كورس سقف قبلي
  push(0, H - 0.08, -zIn, W - 2 * T, 0.16, 0.07, trimD, false, 'trim');         // كورس سقف خلفي

  // ---------------- سلم الحريق الخارجي (على الحيطة الشمال) ----------------
  /* ٨٨٩: كان عرضه 1.3م، الدرجة 0.42 عمق، والبسطة 1.3×1.2×0.12 على y 6.86 بسقف فلاتة من غير
     سور ولا سند، والدرج كان بيخلص على z -3.5 والبسطة على -1.6 → البسطة طبق أبيض طاير في الهوا.
     دلوقتي: عرض 1.7م، 16 درجة قايمة 0.425 (تحت حد المحرك 0.45) بتنزل على الحيطة وتقف على حد
     البسطة بالظبط، درابزين متصل على كل درجة + قايمة كل درجتين، والبسطة سقفها 0.20م بعارضتين
     تحتها وعمود نازل للأرض على حدها الخارجي وسور على الضلعين الغربي والشمالي. */
  if (V.fire) {
    const n = Math.max(15, Math.ceil(ROOF_Y2 / 0.45));
    const fr = ROOF_Y2 / n;
    const TR = (FS_Z0 - (FS_LZ + FS_LD / 2)) / n;
    const fx = -W / 2 - FS_W / 2 - 0.10;
    const xOut = -W / 2 - FS_W - 0.10;
    for (let i = 0; i < n; i++) {
      const top = (i + 1) * fr;
      const z = FS_Z0 - i * TR;
      push(fx, top / 2, z - TR / 2, FS_W, top, TR, shade(color, C.floor * 0.9), false, 'slab', top);
      push(xOut + 0.05, top + 0.95, z - TR / 2, 0.05, 0.05, TR + 0.02, fc2, false, 'frame');      // إيد السلم — خط واحد
      if (i === 0 || i === n - 1) push(xOut + 0.05, top + 0.48, z - TR / 2, 0.06, 0.96, 0.06, fc2, false, 'frame');
    }
    /* البسطة: سقف 0.20م + عارضتين + عمود للأرض + سور */
    const lx = -W / 2 - FS_LW / 2 - 0.10, lz = FS_LZ, lw = FS_LW, ld = FS_LD;
    /* ٨٩٠: البلاطة 0.12 مش 0.20 (كانت بتتقري صندوق ملزوق بالسطح)، والسور خط واحد فوق
       وقوايم أركان بس بدل إيد + وسط + ٣ قوايم اللي كانوا بيعملوا قفص. */
    const lTop = ROOF_Y2, lBot = lTop - 0.12;
    push(lx, lTop - 0.06, lz, lw, 0.12, ld, shade(color, C.floor), false, 'slab', lTop);
    push(lx - lw / 2 + 0.08, lBot - 0.08, lz, 0.09, 0.16, ld, shade(color, C.floor * 0.7), false, 'frame');
    push(lx + lw / 2 - 0.08, lBot - 0.08, lz, 0.09, 0.16, ld, shade(color, C.floor * 0.7), false, 'frame');
    push(lx - lw / 2 + 0.07, lBot / 2, lz, 0.12, lBot, 0.12, shade(color, C.floor * 0.7), true, 'frame');   // العمود
    push(lx - lw / 2 + 0.03, lTop + 0.95, lz, 0.05, 0.05, ld, fc2, false, 'frame');                 // إيد غربي
    push(lx, lTop + 0.95, lz - ld / 2 + 0.03, lw, 0.05, 0.05, fc2, false, 'frame');                 // إيد شمالي
    push(lx - lw / 2 + 0.03, lTop + 0.47, lz - ld / 2 + 0.03, 0.06, 0.95, 0.06, fc2, false, 'frame');
    push(lx - lw / 2 + 0.03, lTop + 0.47, lz + ld / 2 - 0.03, 0.06, 0.95, 0.06, fc2, false, 'frame');
    push(lx + lw / 2 - 0.03, lTop + 0.47, lz - ld / 2 + 0.03, 0.06, 0.95, 0.06, fc2, false, 'frame');
  }

  // ---------------- أثاث: طربيزة + صناديق (غطاء واطي) ----------------
  // الطربيزة في الأوضة القبلية
  push(-1.5, 0.42, 1.5, 1.7, 0.84, 0.95, shade(color, 0.72), true, 'furn');
  // صناديق في الأوضة اللي ورا — بتتكسر بالرصاص
  const c1x = W / 2 - T - 1.4, c1z = -D / 2 + T + 1.0;
  const c2x = W / 2 - T - 2.7, c2z = -D / 2 + T + 1.2;
  push(c1x, 0.45, c1z, 0.95, 0.9, 0.95, 0x9a6f43, true, 'crate', 0);
  push(c2x, 0.45, c2z, 0.95, 0.9, 0.95, 0x9a6f43, true, 'crate', 0);
  // صناديق بره عند الباب القبلي — بتشتغل كسلّم للبسطة/الشباك
  push(-(DOOR / 2 + 1.5), 0.28, D / 2 + 0.9, 1.0, 0.56, 1.0, 0x8a6a44, true, 'crate', 0.56);
  push(-(DOOR / 2 + 1.5), 0.84, D / 2 + 0.9, 1.0, 0.56, 1.0, 0x8a6a44, true, 'crate', 1.12);

  // لمبة السقف
  push(1.6, H - 0.06, 0.4, 1.1, 0.08, 1.1, 0xffe9b8, false, 'lamp');
}

function frontFree(ctx, x, z) {
  for (const b of ctx.boxes) {
    if (Math.abs(x - b.x) > (b.w || 1) / 2 + 2.6) continue;
    if (Math.abs(z - b.z) > (b.d || 1) / 2 + 2.6) continue;
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    const dx = x - b.x, dz = z - b.z;
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    if (lx < (b.w || 1) / 2 + 1.2 && lz < (b.d || 1) / 2 + 1.2) return false;
  }
  return true;
}

/* ---------- بيوت البلدة: هيكل كامل اللاعب يقدر يدخله ----------
   البصمة (x, z, w, d, h, rot) زي ما هي بالحرف.
   كل بيت فيه:
     • باب قدّام وباب خلفي بضلفتين بيتفتحوا لما تقرب (ميش لكل ضلفة) وبيتكسرّوا بالرصاص.
     • شبابيك **فتحات حقيقية** في الحياطين الجانبية والخلفي: الحيطة بتتقسم لقطع
       والعتب بيقعد فوق وتحت الفتحة، والرصاص بيعدّي من الفتحة، والزجاج بيتكسر.
       التصادم بيقفل الفتحة (صندوق حيطة كامل من غير ميش) فاللاعب ما يعدّيش من الشباك.
     • سلم داخلي بيطلع للسطح وفتحة في السقف فوق آخر درجة (اللاعب بيطلع ويقف فوق).
     • سور سطح + أثاث + لمبة.
   الأرضية والدرجات والسطح walk (مش solid) — مفيش تصادم زيادة بره البصمة. */
function townShell(ctx, out, b, idx) {
  idx = idx || 0;
  const w = b.w, d = b.d, h = b.h, ry = b.r || 0;
  const c = Math.cos(ry), s = Math.sin(ry);
  const T = 0.34;
  let DW = 1.7, DH = 2.35;                        // باب المخزن بيبقى أعرض وأعلى
  const BDW = 1.5, BDH = 2.2;                     // الباب الخلفي
  const WIN_Y0 = 1.15, WIN_Y1 = 2.35;             // منسوب فتحة الشباك
  /* 935: الدور بيتحدد وقت الرمي (role)، مش بالتُخن ولا بالارتفاع. السقف والأرضية والسلم
     والبلكونة والسور كلهم mat 'concrete'، وكانوا بيتجمعوا في ميش واحد بمادة السقف، فالطين
     كان بيصبغ الأرضيات والسلالم كمان. */
  const push = (lx, ly, lz, ww, hh, dd, col, mat, solid, walk, noVisual, role) => {
    const _wOrig = mat;
    // تكستشر حيطة من الماب: كل قطع 'wall' بتتحول لمفتاح نوعها (wall@wood_dark) — والساحة بس، لأن WK='wall' لو الماب ماحددش
    const _wMat = (mat === 'wall' && typeof WK === 'string' && WK !== 'wall') ? WK : mat;
    const p = {
      x: b.x + lx * c + lz * s, y: ly, z: b.z - lx * s + lz * c,
      w: ww, h: hh, d: dd, r: ry, c: col, solid: !!solid, mat: _wMat || 'trim', walk: walk || 0
    };
    if (role) p.role = role;
    if (noVisual) p.noVisual = true;
    if (_wOrig === 'wall') p.townWall = true;
    p.townProp = true;
    out.push(p);
  };
  // نختار الوش اللي قدامه أوسع مساحة (ممر واضح ٦م) — مش أول وش فاضي
  const faces = [
    ['+z', s, c, d / 2],
    ['-z', -s, -c, d / 2],
    ['+x', c, -s, w / 2],
    ['-x', -c, s, w / 2]
  ];
  let face = '+z', bestD = -1;
  for (const f of faces) {
    const x0 = b.x + f[1] * (f[3] + 0.6), z0 = b.z + f[2] * (f[3] + 0.6);
    let clear = 0;
    for (let t = 0; t <= 6; t += 0.5) {
      if (!frontFree(ctx, x0 + f[1] * t, z0 + f[2] * t)) break;
      clear = t;
    }
    if (clear > bestD) { bestD = clear; face = f[0]; }
  }
  b.face = face;
  // تنوّع الواجهات: كل بيت بلون حيطة مختلف من بالِت رملي (مش البلدة كلها لون واحد)
  // لون البيت من مادته: طوب أحمر / طوب رملي / أبيض مطلي / حجر رمادي / خرسانة
  // ٩٢٥: roof هنا مابقاش مستخدم — السقف بياخد من عيلة الطين في roofclay.js
  // (قرار المستخدم: البلدة كلها طين متفاوت، مش سقف بلون المادة)
  const MATPAL = {
    brick: { wall: 0x9c5b45, roof: 0x7d4636 },
    mud_brick: { wall: 0xc9a97e, roof: 0xa8825c },
    sand: { wall: 0xd8cbb0, roof: 0xc2b294 },
    white: { wall: 0xe6e2da, roof: 0xd2cec4 },
    stone: { wall: 0x9d9d96, roof: 0x82827c },
    rock: { wall: 0xa8a196, roof: 0x8e887e },
    concrete: { wall: 0xb9b3a6, roof: 0xa39d90 },
    metal: { wall: 0xa8adb2, roof: 0x8b9196 },
    wood: { wall: 0x8a6a48, roof: 0x6f4a2c },
    wood_dark: { wall: 0x6b4a2f, roof: 0x4a3320 },
    metal_blue: { wall: 0x3f5c73, roof: 0x2f4557 }
  };
  const PALKEYS = ['mud_brick', 'sand', 'white', 'stone', 'concrete', 'brick'];
  const pal = MATPAL[b.mat] || MATPAL[PALKEYS[idx % PALKEYS.length]];
  // ٨٥٦: تفاوت ±١٠٪ لكل مبنى — مبنى جنب مبنى مايبقوش نفس الدرجة بالظبط (كسر إحساس الكرتون)
  const bTint = 0.90 + 0.20 * (((Math.sin((b.x || 0) * 12.9898 + (b.z || 0) * 78.233) * 43758.5453) % 1) + 1) % 1;
  const _wt = (S.ctx && S.ctx.wallTex && S.ctx.wallTex[b.mat]) ? S.ctx.wallTex[b.mat] : null;   // تكستشر حيطة من الماب (tex_wood_dark / tex_corrugated)
  const WK = _wt ? ('wall@' + b.mat) : 'wall';
  const wallCol = shade(pal.wall, bTint), roofCol = clayRoof(b.x || 0, b.z || 0), trim = 0xb9a98f, trimL = 0xd8cbb0, wood = 0x6f4a2c, floorCol = 0x9c8f78;
  const sgn = (face === '+z' || face === '+x') ? 1 : -1;
  const along = (face === '+z' || face === '-z');   // وش الباب على z؟ (الحيطة بتتقاس على x)
  const halfD = along ? d / 2 : w / 2;              // نص العمق في اتجاه وش الباب
  const sideLen = along ? w : d;                    // طول حيطة الباب
  // الأدوار: ٣.٣م للدور — ١ أو ٢ أو ٣ أدوار. البلكونة على الحيطة الجانبية بالتبادل
  const FLOOR_H = 3.3;
  // ===== ٥ نماذج أساسية للبيت (بتتبدّل بالدور) =====
  const ARCHS = ['courtyard', 'balcony2', 'apartment', 'warehouse', 'corner'];
  let arch = ARCHS[idx % ARCHS.length];
  if (arch === 'courtyard' && h > 5.2) arch = 'balcony2';   // بيت عالي ما يبقاش دور واحد
  b.__arch = arch;
  let nUp = Math.max(0, Math.floor((h - 0.9) / FLOOR_H));       // أدوار فوق الأرضي
  if (arch === 'courtyard' || arch === 'warehouse') nUp = 0;
  else if (arch === 'balcony2') nUp = Math.min(1, nUp);
  else if (arch === 'apartment') nUp = Math.min(3, nUp);
  if (arch === 'warehouse') { DW = 2.6; DH = 2.8; }   // باب مخزن عريض (شيش)
  const faceLen = along ? w : d;
  // نموذج الركن: الباب مزحوق ناحية الركن مش في النص
  const doorX = (arch === 'corner') ? (faceLen / 2 - DW / 2 - 0.85) : 0;
  const levels = [];
  for (let k = 1; k <= nUp; k++) if (k * FLOOR_H < h - 1.0) levels.push(+(k * FLOOR_H).toFixed(2));
  const balconies = levels.map((y, k) => ({ y: y, side: (k % 2 === 0) ? 1 : -1, half: 1.7, depth: 1.5 }));
  // ضلفتين لكل بيت: الباب القبلي والباب الخلفي (الميش بيتعمل بعدين مع باقي الأبواب)
  if (!S.townDoorSpecs) S.townDoorSpecs = [];
  {
    const dOff = d / 2 - T / 2 + 0.05, wOff = w / 2 - T / 2 + 0.05;
    const loc = (lx, lz) => [b.x + lx * c + lz * s, b.z - lx * s + lz * c];
    const ryDoor = ry + (along ? 0 : Math.PI / 2);
    const f = along ? loc(doorX, sgn * dOff) : loc(sgn * wOff, doorX);
    const g = along ? loc(0, -sgn * dOff) : loc(-sgn * wOff, 0);
    S.townDoorSpecs.push({ x: f[0], z: f[1], ry: ryDoor, kind: 'front', w: DW, town: true, cx: b.x, cz: b.z });
    // باب واحد واضح لكل بيت — مفيش باب خلفي (علي: مش عايزين نخش من هنا ونطلع من هناك)
  }

  /* حيطة فيها فتحات: [a0,a1] على المحور المحلي. axis 'z' = الحيطة على z (بتمتد على x)
     و'x' = الحيطة على x (بتمتد على z). holes = فتحات شبابيك. doorHole = فتحة باب. */
  const wall = (axis, side, len, holes, doorHole, openings) => {
    const half = (axis === 'z' ? d : w) / 2 - T / 2;
    const put = (a0, a1, y0, y1, mat, solid) => {
      const cc = (a0 + a1) / 2, cw = a1 - a0, cy = (y0 + y1) / 2, chh = y1 - y0;
      if (cw < 0.03 || chh < 0.03) return;
      if (axis === 'z') push(cc, cy, side * half, cw, chh, T, wallCol, mat, solid, 0);
      else push(side * half, cy, cc, T, chh, cw, wallCol, mat, solid, 0);
    };
    const list = holes.map(q => [q[0], q[1], WIN_Y0, WIN_Y1]);
    if (doorHole) list.push([doorHole[0], doorHole[1], 0, DH]);
    if (openings) for (const op of openings) list.push([op[0], op[1], op[2], op[3]]);
    list.sort((p, q) => p[0] - q[0]);
    let cur = -len / 2 + T;
    const spans = [];
    for (const it of list) {
      if (it[0] - cur > 0.05) spans.push([cur, it[0]]);
      cur = it[1];
    }
    if (len / 2 - T - cur > 0.05) spans.push([cur, len / 2 - T]);
    for (const [a0, a1] of spans) put(a0, a1, 0, h, WK, true);          // قطع كاملة (تصادم)
    for (const [a0, a1, hy0, hy1] of list) {
      if (hy0 > 0.05) put(a0, a1, 0, hy0, WK, hy0 > 1.5);               // تحت الفتحة: صلد لو حيطة دور، مفتوح لو عتب شباك
      if (hy1 < h - 0.05) put(a0, a1, hy1, h, WK, false);               // عتب فوق
    }
    for (const [a0, a1, wy0, wy1] of list) {
      if (wy0 < 0.2) continue;                       // دي فتحة الباب — ليها حلق لوحده
      // حلق الشباك: ٤ قطع حوالين الفتحة، بارزة ٦سم بره الحيطة
      const fw = 0.09, fz = T + 0.12;
      const mid = (a0 + a1) / 2, span = (a1 - a0) + 2 * fw, cy = (wy0 + wy1) / 2, chh = wy1 - wy0;
      const zo = side * (half + 0.01);
      if (axis === 'z') {
        push(a0 - fw / 2, cy, zo, fw, chh, fz, trim, 'metal', false, 0);
        push(a1 + fw / 2, cy, zo, fw, chh, fz, trim, 'metal', false, 0);
        push(mid, wy0 - fw / 2, zo, span, fw, fz, trim, 'metal', false, 0);
        push(mid, wy1 + fw / 2, zo, span, fw, fz, trim, 'metal', false, 0);
      } else {
        push(zo, cy, a0 - fw / 2, fz, chh, fw, trim, 'metal', false, 0);
        push(zo, cy, a1 + fw / 2, fz, chh, fw, trim, 'metal', false, 0);
        push(zo, wy0 - fw / 2, mid, fz, fw, span, trim, 'metal', false, 0);
        push(zo, wy1 + fw / 2, mid, fz, fw, span, trim, 'metal', false, 0);
      }
    }
    return spans;
  };

  /* ---- الحيطة القبلية (باب) + شبابيك على الوش ---- */
  const doorA = DW / 2;
  // شبابيك الوش: مقاسين مختلفين حسب النموذج (بيت الفناء والمخزن من غير شبابيك وش)
  const frontHoles = [];
  if (arch !== 'courtyard' && arch !== 'warehouse') {
    const half2 = faceLen / 2 - T;
    if (half2 > 2.6) {
      const wide = arch === 'apartment' ? 1.5 : 1.1;
      const a0 = -half2 + 0.9, a1 = half2 - 0.9 - wide;
      if (doorX <= 0.01) frontHoles.push([a0, a0 + wide]);
      if (doorX >= -0.01) frontHoles.push([a1, a1 + wide]);
    }
  }
  // العمارة: صف شبابيك تاني فوق — بيبان دورين من بره
  const upRow = (arch === 'apartment' && h > 5.4) ? { y0: 3.6, y1: 4.8 } : null;
  const hiRow = ((arch === 'courtyard' || arch === 'warehouse') && h > 4.2) ? { y0: 2.75, y1: 3.65 } : null;
  const frontOps = [];
  const lim = faceLen / 2 - T - 0.2;
  if (upRow) {
    for (const fh of frontHoles) {
      const a0 = fh[0] + 0.75, a1 = fh[1] + 0.75;
      if (a1 < lim) frontOps.push([a0, a1, upRow.y0, upRow.y1]);
    }
  }
  if (hiRow) {
    const wx = 0.95;
    for (const cx2 of [doorX - (DW / 2 + 1.6), doorX + (DW / 2 + 1.6)]) {
      if (Math.abs(cx2) + wx < lim) frontOps.push([cx2 - wx, cx2 + wx, hiRow.y0, hiRow.y1]);
    }
  }
  if (along) {
    wall('z', sgn, w, frontHoles, [doorX - doorA, doorX + doorA], frontOps);
    push(doorX, 0.02, sgn * (d / 2 + 0.42), DW + 0.4, 0.06, 0.85, trimL, 'trim', false, 0);   // درجة الباب
  } else {
    wall('x', sgn, d, frontHoles, [doorX - doorA, doorX + doorA], frontOps);
    push(sgn * (w / 2 + 0.42), 0.02, doorX, 0.85, 0.06, DW + 0.4, trimL, 'trim', false, 0);
  }
  /* حلق الباب: قايمين + عتب، بارزين ٦سم بره الحيطة */
  {
    const dw2 = 0.11, jz = T + 0.14;
    if (along) {
      const zo = sgn * (d / 2 - T / 2 + 0.01);
      push(doorX - doorA - dw2 / 2, DH / 2, zo, dw2, DH, jz, trim, 'metal', false, 0);
      push(doorX + doorA + dw2 / 2, DH / 2, zo, dw2, DH, jz, trim, 'metal', false, 0);
      push(doorX, DH + dw2 / 2, zo, DW + 2 * dw2, dw2, jz, trim, 'metal', false, 0);
    } else {
      const zo = sgn * (w / 2 - T / 2 + 0.01);
      push(zo, DH / 2, doorX - doorA - dw2 / 2, jz, DH, dw2, trim, 'metal', false, 0);
      push(zo, DH / 2, doorX + doorA + dw2 / 2, jz, DH, dw2, trim, 'metal', false, 0);
      push(zo, DH + dw2 / 2, doorX, jz, dw2, DW + 2 * dw2, trim, 'metal', false, 0);
    }
  }
  /* ---- الحيطة الخلفية: باب خلفي + شباكين على الجناب ---- */
  const backSide = -sgn;
  const backLen = sideLen;
  const backHoles = [];
  {
    const span = backLen / 2 - T - 0.6;
    if (span > 1.6) {
      backHoles.push([-backLen / 2 + 1.1, -backLen / 2 + 1.1 + 1.3]);
      backHoles.push([backLen / 2 - 2.4, backLen / 2 - 1.1]);
    }
  }
  wall(along ? 'z' : 'x', backSide, backLen, backHoles, null);   // مفيش باب خلفي

  /* ---- الحياطين الجانبية: شبابيك فتحات حقيقية + تصادم كامل ---- */
  const sideAxis = along ? 'x' : 'z';         // الحيطة الجانبية عمودية على وش الباب
  const sideLen2 = along ? d : w;
  const holes = [];
  {
    const n = arch === 'apartment' ? (sideLen2 > 11 ? 4 : 3) : (sideLen2 > 11 ? 3 : 2);
    const step = sideLen2 / (n + 1);
    for (let i = 0; i < n; i++) {
      const mid = -sideLen2 / 2 + step * (i + 1);
      // عرض الشباك بيتغيّر: صغير / عادي / طولي
      const ww2 = arch === 'warehouse' ? 0.55 : (i % 3 === 0 ? 0.55 : (i % 3 === 1 ? 0.75 : 0.45));
      holes.push([mid - ww2, mid + ww2]);
    }
  }
  for (const side of [-1, 1]) {
    // فتحات الشبابيك سايبة مفتوحة في التصادم — اللاعب يقدر ينط منها ويبص ويضرب
    // + باب بلكونة لكل دور فوق الأرضي على الحيطة دي
    const ops = balconies.filter(bl => bl.side === side).map(bl => [-0.8, 0.8, bl.y, bl.y + 2.1]);
    wall(sideAxis, side, sideLen2, holes, null, ops);
  }
  // زجاج الفتحات (بيتكسر بالرصاص)
  const glassAt = (axis, side, list, y0, y1) => {
    const half = (axis === 'z' ? d : w) / 2 - T / 2 + 0.05;   // غاطس ١٢سم جوه الحيطة
    const gy0 = (y0 == null ? WIN_Y0 : y0), gy1 = (y1 == null ? WIN_Y1 : y1);
    for (const [a0, a1] of list) {
      const mid = (a0 + a1) / 2, gw = (a1 - a0) - 0.08;
      let lx, lz, sw, sd;
      if (axis === 'z') { lx = mid; lz = side * half; sw = gw; sd = 0.06; }
      else { lx = side * half; lz = mid; sw = 0.06; sd = gw; }
      push(lx, (gy0 + gy1) / 2, lz, sw, gy1 - gy0 - 0.04, sd, 0xffffff, 'gwin', false, 0);
      if (!S.townGlass) S.townGlass = [];
      S.townGlass.push({
        x: b.x + lx * c + lz * s, y: (gy0 + gy1) / 2, z: b.z - lx * s + lz * c,
        w: Math.max(sw, 0.05), h: gy1 - gy0 - 0.04, d: Math.max(sd, 0.05), r: ry
      });
    }
  };
  glassAt(sideAxis, -1, holes);
  glassAt(sideAxis, 1, holes);
  glassAt(along ? 'z' : 'x', backSide, backHoles);
  glassAt(along ? 'z' : 'x', sgn, frontHoles);
  for (const row of [upRow, hiRow]) {
    if (!row) continue;
    const gl = frontOps.filter(o => o[2] === row.y0).map(o => [o[0], o[1]]);
    glassAt(along ? 'z' : 'x', sgn, gl, row.y0, row.y1);
  }

  /* ---- كمرة الدور: شريط بارز حوالين البيت عند كل دور ---- */
  for (const y of levels) push(0, y - 0.09, 0, w + 0.16, 0.18, d + 0.16, trim, 'trim', false, 0);

  /* ---- نموذج الركن: ٤ أعمدة ركن بارزة ---- */
  if (arch === 'corner') {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      push(sx * (w / 2 - 0.06), h / 2, sz * (d / 2 - 0.06), 0.34, h, 0.34, trim, 'trim', false, 0);
    }
  }

  /* ---- بيت البلكونة: سور سطح على الوش القبلي ---- */
  if (arch === 'balcony2') {
    const rz = (along ? 1 : 0) === 1 ? 1 : 0;
    const nP = 6, railY = h + 0.42;
    for (let i = 0; i <= nP; i++) {
      const t = -faceLen / 2 + 0.3 + (faceLen - 0.6) * (i / nP);
      if (along) push(t, railY, sgn * (d / 2 - 0.18), 0.08, 0.84, 0.08, trimL, 'trim', false, 0);
      else push(sgn * (w / 2 - 0.18), railY, t, 0.08, 0.84, 0.08, trimL, 'trim', false, 0);
    }
    if (along) push(0, h + 0.86, sgn * (d / 2 - 0.18), faceLen - 0.5, 0.08, 0.1, trimL, 'trim', false, 0);
    else push(sgn * (w / 2 - 0.18), h + 0.86, 0, 0.1, 0.08, faceLen - 0.5, trimL, 'trim', false, 0);
  }

  /* ---- المخزن: مظلة معدنية مايلة فوق الباب العريض ----
     ٨٩٢: كانت لوح أفقي 1.35م عمق على قايمتين رفيعتين عند DH+0.42، وفوقيه كمرة الدور،
     فالاتنين مع بعض بيتقروا وحدة رفوف مخزن (شوف TRIM-zoom). بقت ٤ شرائح مايلة نازلة
     بره الحيطة 0.12 كل واحدة، من غير قوايم — نفس لغة مظلة dressBuildings. */
  if (arch === 'warehouse') {
    /* ٨٩٢: المظلة المدرّجة برضه بتتقري رفوف من قريب — اتشالت. فاضل حرف تصريف واحد
       0.30م بروز فوق الباب، بيلفّ الباب كله ويقفل وش الحيطة بدل ما يطلع منها. */
    if (along) push(doorX, DH + 0.42, sgn * (d / 2 + 0.15), DW + 1.0, 0.10, 0.30, 0x8b9196, 'trim', false, 0);
    else push(sgn * (w / 2 + 0.15), DH + 0.42, doorX, 0.30, 0.10, DW + 1.0, 0x8b9196, 'trim', false, 0);
  }

  /* ---- الأرضية ---- */
  push(0, 0.07, 0, w - 0.06, 0.14, d - 0.06, floorCol, 'concrete', false, 0.14, false, 'floor');

  /* ---- سور صغير حوالين البيت (شكل مختلف) ---- */
  if (b.yard) {
    const yd = 2.4, yh = 1.7, yt = 0.35;
    const hw = w / 2 + yd, hd = d / 2 + yd;
    push(0, yh / 2, -hd, hw * 2, yh, yt, wallCol, 'wall', true, 0);
    push(-hw, yh / 2, 0, yt, yh, hd * 2, wallCol, 'wall', true, 0);
    push(hw, yh / 2, 0, yt, yh, hd * 2, wallCol, 'wall', true, 0);
    const gate = 1.4, segW = hw - gate;
    if (along) {
      push(-(gate + segW / 2), yh / 2, sgn * hd, segW, yh, yt, wallCol, 'wall', true, 0);
      push((gate + segW / 2), yh / 2, sgn * hd, segW, yh, yt, wallCol, 'wall', true, 0);
    } else {
      push(sgn * hw, yh / 2, -(gate + segW / 2), yt, yh, segW, wallCol, 'wall', true, 0);
      push(sgn * hw, yh / 2, (gate + segW / 2), yt, yh, segW, wallCol, 'wall', true, 0);
    }
    S.townYards = (S.townYards || 0) + 1;
  }

  /* ---- السلم: سلم مستقيم لكل دور + فتحة في السقف ---- */
  const RISE_MAX = 0.42, RUN = 0.42;
  const stairRects = [];                           // بصمة السلالم — الأثاث بيتحط بعيد عنها
  const stairW = 1.2;
  let hatch = null, topY = h;
  const tops = levels.concat([h]);                 // منسوب وصول كل قلبة سلم
  const plate = (y, hole) => {                     // أرضية دور بفتحة سلم
    const xL = -w / 2 + 0.45, xR = w / 2 - 0.45, zB = -d / 2 + 0.45, zF = d / 2 - 0.45;
    const seg = (x0, x1, z0, z1) => {
      if (x1 - x0 > 0.2 && z1 - z0 > 0.2) push((x0 + x1) / 2, y - 0.09, (z0 + z1) / 2, x1 - x0, 0.18, z1 - z0, 0x9c8f78, 'concrete', false, y, false, 'floor');
    };
    seg(xL, xR, zB, hole.z0);
    seg(xL, xR, hole.z1, zF);
    seg(xL, hole.x0, hole.z0, hole.z1);
    seg(hole.x1, xR, hole.z0, hole.z1);
  };
  let yPrev = 0;
  for (let i = 0; i < tops.length; i++) {
    const yTop = tops[i];
    const isRoof = (i === tops.length - 1);
    const span = yTop - yPrev;
    const steps = Math.max(8, Math.ceil(span / RISE_MAX));
    const rise = span / steps;
    const side = (i % 2 === 0) ? -1 : 1;           // السلم يمين وشمال بالتبادل
    const sx2 = side * (w / 2 - 1.15);
    const z0 = d * 0.18;
    const zTop = z0 - RUN * (steps - 1);
    const stepList = [];
    for (let si = 0; si < steps; si++) {
      const yy = yPrev + rise * (si + 1);
      const lz = z0 - RUN * si;
      push(sx2, yy - rise / 2, lz, stairW, rise, RUN, 0x8d8375, 'concrete', false, yy, false, 'stair');
      stepList.push({ x: +(b.x + sx2 * c + lz * s).toFixed(2), z: +(b.z - sx2 * s + lz * c).toFixed(2), y: +yy.toFixed(2) });
    }
    (S.townStairSteps = S.townStairSteps || []).push({ cx: b.x, cz: b.z, h: h, steps: stepList });
    const hole = { x0: sx2 - stairW / 2 - 0.15, x1: sx2 + stairW / 2 + 0.15, z0: zTop - 0.45, z1: z0 + 0.55 };
    if (isRoof) hatch = hole; else plate(yTop, hole);
    stairRects.push([hole.x0, hole.x1, hole.z0, d / 2]);
    S.stairRises = S.stairRises || [];
    if (S.stairRises.length < 40) S.stairRises.push(+rise.toFixed(3));
    if (!S.stairYs) S.stairYs = [];
    if (S.stairYs.length < 12) S.stairYs.push(+yTop.toFixed(2));
    yPrev = yTop;
  }
  S.townStairs = (S.townStairs || 0) + 1;
  S.roofStairs = (S.roofStairs || 0) + 1;
  if (!S.roofStairTops) S.roofStairTops = [];
  if (S.roofStairTops.length < 12) S.roofStairTops.push(+h.toFixed(2));
  S.roofStairInfo = S.roofStairInfo || [];
  S.roofStairInfo.push({ x: b.x, z: b.z, top: +h.toFixed(2), roof: +h.toFixed(2), r: ry });

  /* ---- البلكونات: بلاطة طالعة من الحيطة + درابزين بفتحة في النص ---- */
  for (const bl of balconies) {
    const s2 = bl.side, y = bl.y;
    const rail = 0xbfb49b;
    if (sideAxis === 'x') {
      const face = s2 * (w / 2);
      push(face + s2 * bl.depth / 2, y - 0.09, 0, bl.depth, 0.18, bl.half * 2, 0x9c8f78, 'concrete', false, y, false, 'balcony');
      const rx = face + s2 * bl.depth;
      const segL = (bl.half - 0.5);
      push(rx, y + 0.45, -(0.5 + segL / 2), 0.1, 0.9, segL, rail, 'metal', true, 0);
      push(rx, y + 0.45, (0.5 + segL / 2), 0.1, 0.9, segL, rail, 'metal', true, 0);
      push(face + s2 * bl.depth / 2, y + 0.45, -bl.half, bl.depth, 0.9, 0.1, rail, 'metal', true, 0);
      push(face + s2 * bl.depth / 2, y + 0.45, bl.half, bl.depth, 0.9, 0.1, rail, 'metal', true, 0);
    } else {
      const face = s2 * (d / 2);
      push(0, y - 0.09, face + s2 * bl.depth / 2, bl.half * 2, 0.18, bl.depth, 0x9c8f78, 'concrete', false, y, false, 'balcony');
      const rz = face + s2 * bl.depth;
      const segL = (bl.half - 0.5);
      push(-(0.5 + segL / 2), y + 0.45, rz, segL, 0.9, 0.1, rail, 'metal', true, 0);
      push((0.5 + segL / 2), y + 0.45, rz, segL, 0.9, 0.1, rail, 'metal', true, 0);
      push(-bl.half, y + 0.45, face + s2 * bl.depth / 2, 0.1, 0.9, bl.depth, rail, 'metal', true, 0);
      push(bl.half, y + 0.45, face + s2 * bl.depth / 2, 0.1, 0.9, bl.depth, rail, 'metal', true, 0);
    }
    S.townBalconies = (S.townBalconies || 0) + 1;
  }

  /* ---- السقف: قطع حوالين فتحة السلم (الفتحة نفسها من غير سطح مشي) ---- */
  {
    const zB = -d / 2 - 0.06, zF = d / 2 + 0.06, xL = -w / 2 - 0.06, xR = w / 2 + 0.06;
    const piece = (x0, x1, z0, z1) => {
      if (x1 - x0 < 0.15 || z1 - z0 < 0.15) return;
      push((x0 + x1) / 2, h - 0.15, (z0 + z1) / 2, x1 - x0, 0.3, z1 - z0, roofCol, 'concrete', false, h, false, 'roof');
    };
    if (!hatch) piece(xL, xR, zB, zF);
    else {
      piece(xL, xR, zB, hatch.z0);
      piece(xL, xR, hatch.z1, zF);
      piece(xL, hatch.x0, hatch.z0, hatch.z1);
      piece(hatch.x1, xR, hatch.z0, hatch.z1);
      // إطار الفتحة (شكل) + درابزين
      push((hatch.x0 + hatch.x1) / 2, h - 0.16, hatch.z0, hatch.x1 - hatch.x0 + 0.24, 0.34, 0.12, trim, 'metal', false, 0);
      push((hatch.x0 + hatch.x1) / 2, h - 0.16, hatch.z1, hatch.x1 - hatch.x0 + 0.24, 0.34, 0.12, trim, 'metal', false, 0);
      push(hatch.x0, h - 0.16, (hatch.z0 + hatch.z1) / 2, 0.12, 0.34, hatch.z1 - hatch.z0, trim, 'metal', false, 0);
      push(hatch.x1, h - 0.16, (hatch.z0 + hatch.z1) / 2, 0.12, 0.34, hatch.z1 - hatch.z0, trim, 'metal', false, 0);
      push(hatch.x0, h + 0.55, (hatch.z0 + hatch.z1) / 2, 0.08, 0.9, hatch.z1 - hatch.z0, 0x7d7f7a, 'metal', false);
      push(hatch.x1, h + 0.55, (hatch.z0 + hatch.z1) / 2, 0.08, 0.9, hatch.z1 - hatch.z0, 0x7d7f7a, 'metal', false);
      push((hatch.x0 + hatch.x1) / 2, h + 0.55, hatch.z0, hatch.x1 - hatch.x0, 0.9, 0.08, 0x7d7f7a, 'metal', false);
    }
    // سور السطح
    push(0, h + 0.45, d / 2 - 0.15, w, 0.5, 0.3, shade(wallCol, 0.82), 'concrete', false, 0, false, 'parapet');
    push(0, h + 0.45, -d / 2 + 0.15, w, 0.5, 0.3, shade(wallCol, 0.82), 'concrete', false, 0, false, 'parapet');
    push(w / 2 - 0.15, h + 0.45, 0, 0.3, 0.5, d - 0.6, shade(wallCol, 0.82), 'concrete', false, 0, false, 'parapet');
    push(-w / 2 + 0.15, h + 0.45, 0, 0.3, 0.5, d - 0.6, shade(wallCol, 0.82), 'concrete', false, 0, false, 'parapet');
  }

  /* ---- تفاصيل الواجهة: مظلة + لوحة + إطار باب ---- */
  {
    const awn = [0x8a3f2e, 0x2f5a4a, 0x3a4a6a, 0x7a5a2a, 0x5a2f4a][idx % 5];
    if (along) {
      const lz2 = sgn * (d / 2 + 0.5);
      push(doorX, DH + 0.62, lz2, DW + 1.0, 0.1, 1.05, awn, 'trim', false, 0);
      push(doorX, DH + 0.28, lz2 - sgn * 0.48, DW + 1.0, 0.52, 0.07, awn, 'trim', false, 0);
      push(doorX, DH + 1.28, sgn * (d / 2 + 0.1), DW * 0.78, 0.5, 0.08, 0x2a2a28, 'trim', false, 0);
      push(doorX - (DW / 2 + 0.12), 1.2, sgn * (d / 2 + 0.04), 0.16, 2.5, 0.2, trim, 'metal', false, 0);
      push(doorX + (DW / 2 + 0.12), 1.2, sgn * (d / 2 + 0.04), 0.16, 2.5, 0.2, trim, 'metal', false, 0);
      push(doorX, DH + 0.08, sgn * (d / 2 + 0.04), DW + 0.4, 0.16, 0.2, trim, 'metal', false, 0);
    } else {
      const lx2 = sgn * (w / 2 + 0.5);
      push(lx2, DH + 0.62, doorX, 1.05, 0.1, DW + 1.0, awn, 'trim', false, 0);
      push(lx2 - sgn * 0.48, DH + 0.28, doorX, 0.07, 0.52, DW + 1.0, awn, 'trim', false, 0);
      push(sgn * (w / 2 + 0.1), DH + 1.28, doorX, 0.08, 0.5, DW * 0.78, 0x2a2a28, 'trim', false, 0);
      push(sgn * (w / 2 + 0.04), 1.2, doorX - (DW / 2 + 0.12), 0.2, 2.5, 0.16, trim, 'metal', false, 0);
      push(sgn * (w / 2 + 0.04), 1.2, doorX + (DW / 2 + 0.12), 0.2, 2.5, 0.16, trim, 'metal', false, 0);
      push(sgn * (w / 2 + 0.04), DH + 0.08, doorX, 0.2, 0.16, DW + 0.4, trim, 'metal', false, 0);
    }
  }
  /* ---- تفاصيل عامة: بلاطة أساس + كورس + أركان + بروز السطح ---- */
  push(0, 0.24, d / 2 + 0.05, w + 0.1, 0.48, 0.12, trim);
  push(0, 0.24, -d / 2 - 0.05, w + 0.1, 0.48, 0.12, trim);
  push(w / 2 + 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(-w / 2 - 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(0, h - 0.16, d / 2 + 0.1, w + 0.24, 0.26, 0.24, trimL);
  push(0, h - 0.16, -d / 2 - 0.1, w + 0.24, 0.26, 0.24, trimL);
  push(w / 2 + 0.1, h - 0.16, 0, 0.24, 0.26, d + 0.24, trimL);
  push(-w / 2 - 0.1, h - 0.16, 0, 0.24, 0.26, d + 0.24, trimL);
  for (const ax of [-1, 1]) for (const az of [-1, 1]) for (let i = 0; i < 3; i++) {
    const y = 0.6 + i * (h - 1.6) / 2.6;
    push(ax * (w / 2), y, az * (d / 2), 0.34, (h - 1.6) / 4, 0.34, i % 2 ? trimL : trim);
  }
  // شبابيك زجاج على الواجهة القبلية (شكل) — فتحاتها مش مفتوحة عشان الباب
  {
    const ly = h > 4.2 ? 2.6 : Math.min(1.9, Math.max(1.4, h * 0.55));
    const nWin = (frontHoles.length || frontOps.length) ? 0 : Math.max(1, Math.min(3, Math.floor(w / 4.5)));
    if (ly + 0.6 < h) for (let i = 0; i < nWin; i++) {
      const lx = -w / 2 + (w / (nWin + 1)) * (i + 1);
      if (Math.abs(lx - doorX) < DW / 2 + 0.9) continue;
      if (along) {
        push(lx, ly, sgn * (d / 2 + 0.03), 1.0, 1.0, 0.06, 0xffffff, 'gwin', false, 0);
        push(lx, ly - 0.56, sgn * (d / 2 + 0.05), 1.26, 0.1, 0.14, trimL);
        push(lx, ly + 0.56, sgn * (d / 2 + 0.05), 1.26, 0.12, 0.14, trimL);
      } else {
        push(sgn * (w / 2 + 0.03), ly, lx, 0.06, 1.0, 1.0, 0xffffff, 'gwin', false, 0);
        push(sgn * (w / 2 + 0.05), ly - 0.56, lx, 0.14, 0.1, 1.26, trimL);
        push(sgn * (w / 2 + 0.05), ly + 0.56, lx, 0.14, 0.12, 1.26, trimL);
      }
    }
  }
  /* ---- أثاث: بيتحط في الأركان البعيدة عن ممر الباب وعن السلالم ---- */
  {
    const busy = [[-1.75, 1.75, -d / 2, d / 2]].concat(stairRects);   // ممر الباب القبلي↔الخلفي
    const freeAt = (lx, lz, ww, dd) => {
      const x0 = lx - ww / 2, x1 = lx + ww / 2, z0 = lz - dd / 2, z1 = lz + dd / 2;
      if (x0 < -w / 2 + 0.45 || x1 > w / 2 - 0.45 || z0 < -d / 2 + 0.45 || z1 > d / 2 - 0.45) return false;
      for (const [a, b2, c2, d2] of busy) if (x0 < b2 && x1 > a && z0 < d2 && z1 > c2) return false;
      return true;
    };
    const putF = (ww, dd, fn) => {
      for (const [ax, az] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const lx = ax * (w / 2 - 1.5), lz = az * (d / 2 - 1.5);
        if (!freeAt(lx, lz, ww, dd)) continue;
        busy.push([lx - ww / 2, lx + ww / 2, lz - dd / 2, lz + dd / 2]);
        fn(lx, lz);
        return true;
      }
      return false;
    };
    putF(1.7, 0.95, (lx, lz) => {                                    // طربيزة
      push(lx, 0.42, lz, 1.7, 0.84, 0.95, shade(wallCol, 0.72), 'furn', true, 0);
      push(lx, 0.86, lz, 1.8, 0.07, 1.05, 0x8a6a44, 'trim', false, 0);
    });
    putF(0.72, 0.68, (lx, lz) => push(lx, 0.88, lz, 0.72, 1.72, 0.68, 0xd9d9d2, 'trim', true, 0));   // تلاجة
    putF(0.62, 0.56, (lx, lz) => push(lx, 0.4, lz, 0.62, 0.72, 0.56, 0x4a4f55, 'trim', true, 0));     // خزنة
    putF(2.0, 0.95, (lx, lz) => {                                    // سرير
      push(lx, 0.22, lz, 2.0, 0.44, 0.95, 0x6b4a30, 'wood', true, 0);
      push(lx, 0.55, lz, 1.9, 0.22, 0.86, 0xd8cfbc, 'trim', false, 0);
      push(lx - 0.75, 0.72, lz, 0.42, 0.16, 0.8, 0xe8e2d2, 'trim', false, 0);
    });
    putF(0.7, 0.7, (lx, lz) => push(lx, 0.3, lz, 0.7, 0.6, 0.7, 0x8a6b40, 'crate', true, 0));        // صندوق بيتكسر
    push(0, 0.02, 0.05, Math.min(2.4, w * 0.3), 0.03, Math.min(1.9, d * 0.3), 0x8a5a3a, 'trim', false, 0);  // سجادة
    push(0.6, h - 0.55, 0.4, 0.34, 0.18, 0.34, 0xffe0a0, 'lamp');    // لمبة
  }
  S.townProps = (S.townProps || 0) + 1;
  return 1;
}

/* ---------- واجهة على صناديق البلدة الباقية: كلها solid:false — صفر تصادم ---------- */
function dressFacade(ctx, out, b) {
  const w = b.w, d = b.d, h = b.h, ry = b.r || 0;
  const c = Math.cos(ry), s = Math.sin(ry);
  const push = (lx, ly, lz, ww, hh, dd, col, mat) => out.push({
    x: b.x + lx * c + lz * s, y: ly, z: b.z - lx * s + lz * c,
    w: ww, h: hh, d: dd, r: ry, c: col, solid: false, mat: mat || 'trim', walk: 0
  });
  const trim = 0xb9a98f, trimL = 0xd8cbb0, wood = 0x6f4a2c, dark = 0x2a2622;
  // بذرة ثابتة لكل مبنى: نفس البيت بيطلع بنفس الشكل في كل تحميل، بس مش زي جاره
  let sd = (Math.round(b.x * 31.7 + b.z * 57.3) & 0x7fffffff) || 12345;
  const rnd = () => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; };
  const style = Math.floor(rnd() * 3);            // ٠ مربع · ١ طويل بشيش · ٢ عريض
  const jitter = rnd() * 0.6 - 0.3;               // إزاحة بسيطة في منسوب الشبابيك

  /* ---- قاعدة وحواف ---- */
  push(0, 0.24, d / 2 + 0.05, w + 0.1, 0.48, 0.12, trim);
  push(0, 0.24, -d / 2 - 0.05, w + 0.1, 0.48, 0.12, trim);
  push(w / 2 + 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(-w / 2 - 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(0, h - 0.14, d / 2 + 0.09, w + 0.2, 0.24, 0.2, trimL);
  push(0, h - 0.14, -d / 2 - 0.09, w + 0.2, 0.24, 0.2, trimL);
  push(w / 2 + 0.09, h - 0.14, 0, 0.2, 0.24, d + 0.2, trimL);
  push(-w / 2 - 0.09, h - 0.14, 0, 0.2, 0.24, d + 0.2, trimL);
  // إفريز في النص — بيكسر استقامة الوش الواحد الطويل
  if (h > 4.0) {
    const my = +(h * 0.52).toFixed(2);
    push(0, my, d / 2 + 0.07, w + 0.16, 0.18, 0.14, trimL);
    push(0, my, -d / 2 - 0.07, w + 0.16, 0.18, 0.14, trimL);
    push(w / 2 + 0.07, my, 0, 0.14, 0.18, d + 0.16, trimL);
    push(-w / 2 - 0.07, my, 0, 0.14, 0.18, d + 0.16, trimL);
  }

  /* ---- شبابيك على الأربع وُشوش: زجاج غاطس + حلق بارز + حافة ---- */
  const ly0 = h > 4.2 ? 2.55 : Math.min(1.9, Math.max(1.3, h * 0.55));
  const ly = +(ly0 + jitter).toFixed(2);
  const winAt = (face, a, y) => {
    const along = face < 2;                       // ٠ +z · ١ -z · ٢ +x · ٣ -x
    const sgn = (face === 0 || face === 2) ? 1 : -1;
    const half = along ? d / 2 : w / 2;
    const box = (aa, yy, o, l1, hh, th, col, mat) => {
      const off = sgn * (half + o);
      if (along) push(aa, yy, off, l1, hh, th, col, mat);
      else push(off, yy, aa, th, hh, l1, col, mat);
    };
    if (style === 0) {                             // مربع
      box(a, y, 0.02, 1.0, 1.0, 0.04, 0xffffff, 'gwin');
      box(a, y + 0.56, 0.08, 1.34, 0.14, 0.18, trimL, 'trim');
      box(a, y - 0.58, 0.09, 1.34, 0.12, 0.20, trimL, 'trim');
      box(a - 0.63, y, 0.08, 0.12, 1.20, 0.18, trim, 'trim');
      box(a + 0.63, y, 0.08, 0.12, 1.20, 0.18, trim, 'trim');
    } else if (style === 1) {                      // طويل بشيش خشب
      box(a, y, 0.02, 0.9, 1.35, 0.04, 0xffffff, 'gwin');
      box(a, y + 0.74, 0.08, 1.24, 0.14, 0.18, trimL, 'trim');
      box(a, y - 0.75, 0.09, 1.24, 0.12, 0.20, trimL, 'trim');
      box(a - 0.64, y, 0.10, 0.42, 1.30, 0.07, wood, 'wood');
      box(a + 0.64, y, 0.10, 0.42, 1.30, 0.07, wood, 'wood');
      box(a, y - 0.05, 0.10, 0.10, 1.30, 0.07, wood, 'wood');
    } else {                                       // عريض بفاصل
      box(a, y, 0.02, 1.5, 0.9, 0.04, 0xffffff, 'gwin');
      box(a, y + 0.50, 0.08, 1.80, 0.14, 0.18, trimL, 'trim');
      box(a, y - 0.51, 0.09, 1.80, 0.12, 0.20, trimL, 'trim');
      box(a, y, 0.09, 0.09, 0.92, 0.14, trim, 'trim');
    }
  };
  for (let f = 0; f < 4; f++) {
    const len = f < 2 ? w : d;
    const n = Math.max(1, Math.min(4, Math.floor(len / 3.4)));
    const step = len / (n + 1);
    const skip = rnd() < 0.18;                     // بعض الوُشوش من غير شبابيك (حيطة مصمتة)
    for (let i = 0; i < n; i++) {
      if (skip && i === 0) continue;
      const a = -len / 2 + step * (i + 1);
      winAt(f, a, ly);
      if (h > 5.4) winAt(f, a, +(ly + 2.0).toFixed(2));   // دور تاني
    }
  }

  /* ---- بلكونة على وش واحد لبعض البيوت ---- */
  if (h > 3.6 && rnd() < 0.45) {
    const f = Math.floor(rnd() * 4), along = f < 2, sgn = (f === 0 || f === 2) ? 1 : -1;
    const len = along ? w : d, half = (along ? d : w) / 2;
    const by = +(ly + 1.05).toFixed(2), bw = Math.min(2.6, len * 0.55);
    const box = (aa, yy, o, l1, hh, th, col, mat) => {
      const off = sgn * (half + o);
      if (along) push(aa, yy, off, l1, hh, th, col, mat);
      else push(off, yy, aa, th, hh, l1, col, mat);
    };
    box(0, by, 0.45, bw, 0.14, 0.9, trimL, 'trim');                 // بلاطة
    box(0, by + 0.45, 0.88, bw, 0.08, 0.08, dark, 'trim');          // درابزين
    box(-bw / 2, by + 0.45, 0.88, 0.07, 0.9, 0.07, dark, 'trim');
    box(bw / 2, by + 0.45, 0.88, 0.07, 0.9, 0.07, dark, 'trim');
    box(0, by + 0.45, 0.45, bw, 0.5, 0.06, dark, 'trim');           // سدّة أسفل الدرابزين
  }

  /* ---- الباب على الوش اللي قدامه أوسع مساحة ---- */
  const faces = [['+z', s, c, d / 2], ['-z', -s, -c, d / 2], ['+x', c, -s, w / 2], ['-x', -c, s, w / 2]];
  let face = '+z', bestD = -1;
  for (const f of faces) {
    const x0 = b.x + f[1] * (f[3] + 0.6), z0 = b.z + f[2] * (f[3] + 0.6);
    let clear = 0;
    for (let t = 0; t <= 6; t += 0.5) { if (!frontFree(ctx, x0 + f[1] * t, z0 + f[2] * t)) break; clear = t; }
    if (clear > bestD) { bestD = clear; face = f[0]; }
  }
  const along = (face === '+z' || face === '-z');
  const half = along ? d / 2 : w / 2;
  const put = (a1, y, a2, d1, hh, d2, col, mat) => along
    ? push(a1, y, a2, d1, hh, d2, col, mat)
    : push(a2, y, a1, d2, hh, d1, col, mat);
  const off = (face === '+z' || face === '+x' ? 1 : -1) * (half + 0.05);
  put(0, 1.1, off, 1.1, 2.2, 0.08, wood, 'wood');
  put(-0.65, 1.2, off, 0.14, 2.4, 0.18, trim);
  put(0.65, 1.2, off, 0.14, 2.4, 0.18, trim);
  put(0, 2.42, off, 1.46, 0.16, 0.18, trim);
  put(0, 0.11, (face === '+z' || face === '+x' ? 1 : -1) * (half + 0.4), 1.9, 0.22, 0.8, trimL);
  // مظلة صغيرة فوق الباب
  put(0, 2.78, (face === '+z' || face === '+x' ? 1 : -1) * (half + 0.45), 2.0, 0.12, 1.0, trimL);

  /* ---- سطح: سور + خزان + تكييف + هوائي ---- */
  if (h >= 2.6) {
    const pt = 0.16, ph = 0.5, ix = w / 2 - pt / 2, iz = d / 2 - pt / 2;
    push(0, h + ph / 2, iz, w, ph, pt, trimL);
    push(0, h + ph / 2, -iz, w, ph, pt, trimL);
    push(ix, h + ph / 2, 0, pt, ph, d, trimL);
    push(-ix, h + ph / 2, 0, pt, ph, d, trimL);
    const k = 1 + Math.floor(rnd() * 2);
    for (let i = 0; i < k; i++) {
      const lx = (rnd() - 0.5) * (w * 0.55), lz = (rnd() - 0.5) * (d * 0.55), pick = rnd();
      if (pick < 0.42) { push(lx, h + 0.62, lz, 1.1, 1.05, 1.1, 0xd8d4c8, 'trim'); push(lx, h + 1.2, lz, 1.16, 0.12, 1.16, 0x9aa0a4, 'metal'); }
      else if (pick < 0.72) { push(lx, h + 0.32, lz, 0.95, 0.62, 0.66, 0xb6b6ae, 'metal'); }
      else { push(lx, h + 0.9, lz, 0.07, 1.6, 0.07, 0x6b6b66, 'metal'); push(lx, h + 1.5, lz, 0.5, 0.05, 0.05, 0x6b6b66, 'metal'); }
    }
  }
  return 1;
}

function dressTown(ctx, out) {
  /* ٩٣٠: سجل تشخيص — كل نداء تلبيس بيسجّل طول الليستة اللي اشتغل عليها. لزم لأن على
     variant 4 العدّاد قال ٣٩ متلبّس والهندسة فيها ٥ بيوت، فلازم نعرف أي pass اشتغل على
     ليستة فاضية وقع على fallback أقرب ٥ مبانٍ. */
  try { (S.dressLog = S.dressLog || []).push({ build: S.buildN || 0, list: (ctx.townHouses && ctx.townHouses.length) || 0, at: Math.round((typeof performance !== 'undefined' ? performance.now() : 0)) }); if (S.dressLog.length > 14) S.dressLog.shift(); } catch (e) {}
  /* 933: لو الـctx الحالي مامعاهوش ليستة بيوت البلدة، بنرجع لآخر ليستة شوفناها (S.townLast)
     قبل ما نقع على fallback أقرب 5 مبانٍ. الـfallback بيدّي 5 بيوت بهيكل و34 بيت من غير
     سقف، ولازم يبقى صوت عالي مش صامت. */
  const srcList = (ctx.townHouses && ctx.townHouses.length) ? ctx.townHouses
    : ((S.townLast && S.townLast.length) ? S.townLast : null);
  if (!srcList && (S.townWant || 0) > 0) {
    try { console.warn('[interiors] town list empty and ctx has no townHouses - fallback nearest 5 of ' + S.townWant); } catch (e) {}
  }
  const list = srcList
    ? srcList.slice()
    : (ctx.boxes || []).filter(b => (b.h || 0) >= 2.6 && (b.w || 0) >= 6 && (b.d || 0) >= 6)
        .sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z)).slice(0, 5);
  S.townSpots = list;
  // ٨٤٨: تشخيص التكدّس — كام بيت بيقع على مسافة أقل من نص عرضه من بيت تاني
  try {
    const dup = [];
    for (let i = 0; i < list.length; i++) for (let k = i + 1; k < list.length; k++) {
      const a = list[i], b = list[k];
      const d = Math.hypot(a.x - b.x, a.z - b.z);
      const lim = Math.min(Math.min(a.w || 6, a.d || 6), Math.min(b.w || 6, b.d || 6)) * 0.5;
      if (d < lim) dup.push({ d: +d.toFixed(2), lim: +lim.toFixed(2), at: [+a.x.toFixed(1), +a.z.toFixed(1)] });
    }
    S.townDup = dup;
    if (dup.length) console.log('[interiors] town houses stacked:', dup.length, 'worst', JSON.stringify(dup.slice(0, 3)));
  } catch (e) {}
  const done = new Set(list.map(b => b.x + '|' + b.z));
  let facades = 0;
  const targets = (ctx.townFacades && ctx.townFacades.length)
    ? ctx.townFacades
    : (ctx.boxes || []).filter(b => !done.has(b.x + '|' + b.z) && (b.w || 0) >= 4 && (b.d || 0) >= 4 && (b.h || 0) >= 2.2 && b.k !== 'wood' && !b.townWall);
  for (const b of targets) {
    if ((b.w || 0) < 4 || (b.d || 0) < 4 || (b.h || 0) < 2.2) continue;
    /* ٩٦٠: صخور المحيط بتعدّي الفلتر (w 20-36، h 9-16.87) فكانت بتاخد وش كامل:
       حرف فوق على h-0.14 وكرنيش على h×0.52، يعني ألواح ٢٩×١٠م طايرة على ١٦م
       من غير حاجة تحتها (الصخرة نفسها مجسم مش صندوق). مفيش وش على صخرة. */
    if (b.k === 'rock') continue;
    dressFacade(ctx, out, b);
    facades++;
  }
  S.facades = facades;
  let n = 0;
  for (let k = 0; k < list.length; k++) {
    const b = list[k];
    // نشيل صندوق المبنى القديم من التصادم (لو world.js ما شالوش) — الهيكل بيملا مكانه
    const i = ctx.boxes.findIndex(o => o.k !== 'townwall' && Math.abs(o.x - b.x) < 0.01 && Math.abs(o.z - b.z) < 0.01 && Math.abs(o.w - b.w) < 0.01);
    if (i >= 0) ctx.boxes.splice(i, 1);
    const mark0 = out.length;
    townShell(ctx, out, b, k);
    (S.townHousesParts = S.townHousesParts || []).push({ spot: b, parts: out.slice(mark0) });
    b.dressed = true;
    n++;
  }
  return n;
}

function spotFree(ctx, x, z, pad) {
  const hw = 8.5 + pad, hd = 5.5 + pad;   // أكبر نوع (store)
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
  const picked = [];
  if (cands.length) {
    let first = cands[0];
    for (const c of cands) if (Math.hypot(c.x, c.z) < Math.hypot(first.x, first.z)) first = c;
    picked.push(first);
    while (picked.length < MAX_HOUSES && picked.length < cands.length) {
      // قريب-الأول: القرية بتكبر من مركزها مش بتتفرّق على الخريطة
      let best = null, bestD = 1e9;
      for (const c of cands) {
        if (picked.indexOf(c) >= 0) continue;
        let dmin = 1e9;
        for (const p of picked) dmin = Math.min(dmin, Math.hypot(p.x - c.x, p.z - c.z));
        if (dmin < MIN_SEP) continue;
        if (dmin < bestD) { bestD = dmin; best = c; }
      }
      if (!best) break;
      picked.push(best);
    }
  }
  const out = [];
  for (const b of picked) {
    if (out.length >= MAX_HOUSES) break;
    // لحد ٣ مجمعات حوالين نفس مبنى الخريطة — عشان القرية تبقى قرية
    const rx = b.w / 2 + 10.5, rz = b.d / 2 + 10.5;
    const off = [[rx, 0], [0, rz], [-rx, 0], [0, -rz],
                 [rx, rz], [-rx, rz], [rx, -rz], [-rx, -rz]];
    let made = 0;
    for (const o of off) {
      if (made >= 3 || out.length >= MAX_HOUSES) break;
      const x = b.x + o[0], z = b.z + o[1];
      if (Math.abs(x) > lim || Math.abs(z) > lim) continue;
      if (!spotFree(ctx, x, z, 1.2)) continue;
      if (out.some(s => Math.hypot(s.x - x, s.z - z) < MIN_SEP)) continue;
      out.push({ id: 'cf_' + out.length, x, z, ry: Math.atan2(o[0], o[1]), color: out.length % 2 ? 0xb5aea0 : 0xa98457, near: b.k || 'town' });
      made++;
    }
  }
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

/* ---------- الأبواب: ميش لكل باب، بيفتح بالاقتراب وبيتكسر بالرصاص ---------- */
function buildDoors(ctx, spots, doorMat) {
  for (const sp of spots) {
    const V = sp.v || VARIANTS[0];
    const DOOR = V.door, BDOOR = V.bdoor, D = V.d;
    const geoF = new THREE.BoxGeometry(DOOR - 0.12, 2.52, 0.09);
    geoF.translate((DOOR - 0.12) / 2, 0, 0);          // المفصلة على الحرف
    const geoB = new THREE.BoxGeometry(BDOOR - 0.1, 2.24, 0.09);
    geoB.translate((BDOOR - 0.1) / 2, 0, 0);
    const c = Math.cos(sp.ry || 0), s = Math.sin(sp.ry || 0);
    const add = (geo, lx, lz, h, kind) => {
      const mesh = new THREE.Mesh(geo, doorMat);
      mesh.castShadow = false; mesh.receiveShadow = true;
      mesh.userData.kind = 'wood';
      const wx = sp.x + lx * c + lz * s, wz = sp.z - lx * s + lz * c;
      mesh.position.set(wx, h, wz);
      mesh.rotation.y = (sp.ry || 0) + (kind === 'front' ? Math.PI : 0);
      ctx.scene.add(mesh);
      if (ctx.worldMeshes) ctx.worldMeshes.push(mesh);
      const rec = { mesh, hp: DOOR_HP, broken: false, open: 0, baseRy: mesh.rotation.y, kind, cx: wx, cz: wz, compound: sp.id };
      S.doors.push(rec);
      return rec;
    };
    // الباب الأمامي: المفصلة على الحرف اليمين، فالضلفة تغطّي الفتحة (مش تطلع على الحيطة)
    add(geoF, DOOR / 2 - 0.06, D / 2 - T / 2, 1.28, 'front');
    // الباب الخلفي
    add(geoB, Math.min(2.8, V.w / 2 - 1.2) - BDOOR / 2 + 0.05, -D / 2 + T / 2, 1.12, 'back');
  }
}

function build(ctx) {
S.buildN = (S.buildN || 0) + 1;   // ٩٣٠: رقم البناء — بيربط سجل التلبيس بالبناء اللي عمله
  // ٩١٩: الباني بيمسح اللي بناه قبل كده بنفسه
  S.ctx = ctx;
  teardown();
  // مباني البلدة اللي بقيت هياكل مش صناديق: بنحسب مكان المجمعات وهي لسه صناديق
  // عشان توزيع المجمعات ما يتغيرش عن الأول بالحرف.
  const tmpTown = (ctx.townHouses || []).filter(t => !ctx.boxes.some(b => b.x === t.x && b.z === t.z));
  for (const t of tmpTown) ctx.boxes.push({ x: t.x, z: t.z, w: t.w, d: t.d, r: t.r, h: t.h, k: 'concrete' });
  const spots = pickSpots(ctx);
  for (const t of tmpTown) {
    const i = ctx.boxes.findIndex(b => b.x === t.x && b.z === t.z && b.w === t.w && b.k === 'concrete');
    if (i >= 0) ctx.boxes.splice(i, 1);
  }
  const all = [];
  const placed = [];
  for (let i = 0; i < spots.length; i++) spots[i].v = VARIANTS[i % VARIANTS.length];
  for (const sp of spots) {
    const list = [];
    parts(sp, list);
    for (const p of list) all.push(p);
    placed.push(sp);
  }
  const townDressed = dressTown(ctx, all);
  // ٩١٦: عدّاد الليستة اللي اتبنى عليها — update()/dressTownNow بيقارنوا بيه عشان يعرفوا
  // إن بيوت البلدة وصلت بعد البناء (وصلت متأخرة = الهيكل وقع على fallback الخمسة).
  // ٩١٨: العدّاد لوحده مش كفاية — ctx.townHouses مصفوفة جديدة في كل loadMap بنفس العدد،
  // فالعدّاد بيقول ٤٠=٤٠ والهيكل مش بيتبني تاني. الهُوية هي اللي بتتغيّر، فبنتابعها.
  S.townWant = (ctx.townHouses || []).length;
  S.townArr = ctx.townHouses || null;
  if (!all.length) { S.info = { buildings: 0, townDressed }; return; }

  const geo = new THREE.BoxGeometry(1, 1, 1);
  // ٨٥٦: تدرّج على الحيطة — الرأس تحت أغمق (تلامس) واللي فوق أفتح، عشان الوش مايبقاش لوح مسطح
  const wallGeo = geo.clone();
  {
    const pp = wallGeo.attributes.position, nv = pp.count, ca = [];
    for (let i = 0; i < nv; i++) { const v = 0.86 + (pp.getY(i) + 0.5) * 0.20; ca.push(v, v, v); }
    wallGeo.setAttribute('color', new THREE.Float32BufferAttribute(ca, 3));
  }
  /* ٩٢٨: السقف محتاج جيومتري خاص فيه color attribute بقيم ١٫٠. في three الـvColor بيتضرب
     في instanceColor، بس الفراجمنت بيقرا vColor تحت USE_COLOR اللي بيتفتح بـvertexColors.
     فـ«vertexColors مقفولة» = instanceColor مابيوصلش للفراجمنت (سطوح بيضا ٢٤٠/٢٢٤/٢٠٨)،
     و«vertexColors مفتوحة على جيومتري من غير color» = أسود. الاتنين مع بعض بس هما الصح:
     اللون = instanceColor × ١٫٠ × كانفس البلاطة. */
  const roofGeo = geo.clone();
  {
    const nvr = roofGeo.attributes.position.count, car = [];
    for (let i = 0; i < nvr; i++) car.push(1, 1, 1);
    roofGeo.setAttribute('color', new THREE.Float32BufferAttribute(car, 3));
  }
// ٨٥٣: ٦×٣ على حيطة ١٠م كان بيصغّر الحبيبات لحد ما الوش يبان مسطح — بقى ٢×١
  /* ٩٦٤: سقف وحيطة الداخل كانوا emissive=0، فجوه الورشة بيقرا أسود خالص (البكسل المقاس 5,4,2
     ومادته efece6). الساحة بس — البلدة ما تتلمسش. الإشارة: ماب الساحة وحده بيعرّف wall_tex. */
  /* ٩٨٢: البوابة كانت بتتشرط على ctx.wallTex اللي مش بيتحقق على الساحة أصلًا،
     فالإضاءة الذاتية كانت بتفضل صفر والحيطان الداخلية بتقرا سودا. الشرط بقى بيتحقق
     كمان من معرّف الماب، فالساحة بتاخد الإضاءة والخرايط التانية زي ما هي. */
  const _mid = String((S && S.mapId) || (S.ctx && (S.ctx.mapId || (S.ctx.json && S.ctx.json.meta && S.ctx.json.meta.map_id))) || '');
  const _sahaInt = !!((S.ctx && S.ctx.wallTex) || /saha/.test(_mid));
  const wallMat = new THREE.MeshLambertMaterial({ map: tex(wallCanvas(), 1, 1), emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: _sahaInt ? 1 : 0, vertexColors: true });
  // ٨٦٤: بلاطة الأساس كانت بتستخدم trimMat (tex_pavement، تباين ١١٢ وحواف ٢٥٫٤) بلون trimD=0.62
  // → ألابيدو ٠٫٣٣ بتباين عالي = الشريطة السودة اللي تحت كل حيطة. بقت مادة لوحدها بستوكو.
  const plinthMat = new THREE.MeshLambertMaterial({ map: tex(wallCanvas(), 1, 1), emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: _sahaInt ? 1 : 0, vertexColors: true });
  const slabMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 4, 4), emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: 1 });
  /* ٩٢٠: مادة السقف/الأرضية/السور — القطع دي كانت بتتولد بـmat 'concrete' ومفيش مصفوفة بتفلتره،
     فكانت بتترمي. بيت البلدة كان حيطة وشباك وباب بس: من فوق حيطة مفتوحة، ومن جوه من غير أرضية. */
  /* ٩٢٦: السقف كان بياخد wallGeo — نفس جيومتري الحيطة، ومعاها تدرّج ألوان الرؤوس بتاعها
     (٠٫٨٦ تحت → ١٫٠٦ فوق). فالسقف كان بيطلع = instanceColor × لون رأس الحيطة × مادة = تلات
     ضربات، والنتيجة على الشاشة ٢٠٨/١٩٢/١٧٦ بدل ١٥٣/١٠٨/٨٠ اللي الحساب وعد بيهم.
     دلوقتي السقف بياخد البوكس العريان (من غير color attribute) وvertexColors مقفولة،
     فلونه = instanceColor × كانفس البلاطة بس. */
  const roofMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 3, 3), emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: _sahaInt ? 1 : 0, vertexColors: true });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
  const doorMat = new THREE.MeshLambertMaterial({ color: 0x8a5f36, emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: 1 });
  const crateMat = new THREE.MeshLambertMaterial({ color: 0xa4783f, emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: 1 });
  // ٨٧٣: نفس زجاج worldart.js بالظبط (GLASS) — قبل كده كان 0xbfe2ee بـ٠٫٣٢ = بقعة أزرق مسطح
  const G = { base: 0x8FA9B8, opacity: 0.55, emissive: 0x22303A, emissiveI: 0.35 };
  const glassMat = new THREE.MeshLambertMaterial({ color: G.base, transparent: true, opacity: G.opacity,
    emissive: new THREE.Color(G.emissive), emissiveIntensity: G.emissiveI, side: THREE.DoubleSide, depthWrite: false });
  const trimMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 3, 3), emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: 1 });
  const tileMat = new THREE.MeshLambertMaterial({ map: tex(tileCanvas(), 6, 4), emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: 1 });
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x6f4a2c, emissive: _sahaInt ? 0x5f5749 : 0x000000, emissiveIntensity: 1 });
  const gwinMat = glassMat;   // ٨٧٣: كان 0x39434f معتم = تالت شكل للزجاج في نفس اللعبة
  const ld = new THREE.TextureLoader();
  const swap = (mat, url, rx, ry) => { try { ld.load(url, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; mat.map = t; mat.needsUpdate = true; }, undefined, () => { }); } catch (e) { } };
  // ٨٦٤: الحيطة كانت tex_brick.jpg — تباين ١٨٨ (المونة شبه سودة) وحواف عالية التردد ١٦٫٦،
  // وبـrepeat ٢×١ الطوب بيقرا صاج مموّج من مسافة اللاعب. tex_concrete: تباين ٤١، حواف ٧٫٧،
  // متوسط (194,195,193) محايد. repeat ١×١ = نسخة واحدة لكل وش حيطة → مفيش تكرار باين.
  swap(wallMat, 'assets/env/tex/tex_concrete.jpg', 1, 1);
  swap(plinthMat, 'assets/env/tex/tex_brick_stucco.jpg', 1, 1);
  /* ٩٣٦: التكرار ١×١ بيفضل زي ما هو (نسخة لكل وش) — اللي اتظبط هو مقياس الـUV نفسه:
     الـUV بيتضرب في مقاس الوش بالمتر ÷ WALL_TILE_M. حيطة ٣م = بلاطة واحدة، وحيطة ٣٠م
     = ١٠ بلاطات. من غير كده الحيطة الكبيرة كانت بلاطة واحدة ممدودة بلا تفاصيل. */
  applyBoxUvScale(wallMat);
  applyBoxUvScale(plinthMat);
  swap(slabMat, 'assets/env/tex/tex_concrete_worn.jpg', 6, 6);
  swap(trimMat, 'assets/env/tex/tex_pavement.jpg', 3, 3);
  swap(tileMat, 'assets/env/tex/tex_pavement.jpg', 6, 4);
  swap(woodMat, 'assets/env/tex/tex_wood_dark.jpg', 1, 1);

  const wallsArr = all.filter(p => (p.mat === 'wall' || p.mat === 'frame' || p.mat === 'furn') && !p.noVisual);
  const plinthArr = all.filter(p => p.mat === 'plinth' && !p.noVisual);
  const slabsArr = all.filter(p => p.mat === 'slab');
  /* 935: الخرسانة اتقسمت على الدور: السقف لوحده بمادة الطين، والأرضية والسلم والبلكونة
     بمادة البلاطة (ونوع concrete فباس الـPBR بيلبّسهم خرسانة)، والسور بمادة الحيطة عشان
     يفضل بلون الحيطة زي ما هو مطلوب. */
  const byRole = (r) => all.filter(p => p.mat === 'concrete' && !p.noVisual && p.role === r);
  const roofArr = byRole('roof');
  const floorArr = byRole('floor');
  const stairArr = byRole('stair');
  const balconyArr = byRole('balcony');
  const parapetArr = byRole('parapet');
  const concArr = all.filter(p => p.mat === 'concrete' && !p.noVisual && !p.role);   // احتياطي: أي قطعة من غير دور
  const trimArr = all.filter(p => p.mat === 'trim' && !p.noVisual);
  const tileArr = all.filter(p => p.mat === 'tile');
  const woodArr = all.filter(p => p.mat === 'wood' && !p.noVisual);
  const gwinArr = all.filter(p => p.mat === 'gwin');
  const lampsArr = all.filter(p => p.mat === 'lamp');
  const cratesArr = all.filter(p => p.mat === 'crate');
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  // ٨٤٨: كل ميش بقى له اسم — التشخيص بقى ثانية واحدة بدل لقطات
  const make = (arr, material, tag, g0, kind) => {
    if (!arr.length) return null;
    const im = new THREE.InstancedMesh(g0 || geo, material, arr.length);
    im.name = 'in_' + (tag || 'x');
    // ٧٦٢: الحيطة والفرايم والصناديق بتـcast ظل — كانت مقفولة فالظلال كانت ناقصة
    im.castShadow = (arr === wallsArr || arr === trimArr || arr === woodArr || arr === cratesArr);
    im.receiveShadow = true;
    /* ٩٠٧: النوع بقى بييجي من موقع النداء بدل ما يتختم 'concrete' على كل ميش. pass الـPBR في
       world.js بيستبدل مادة أي ميش نوعه في PBR_FOR — فالختم الأعمى كان بيلغي قرارات مكتوبة:
       اللمبة MeshBasicMaterial (إضاءة مش بتتأثر بنور) بقت خرسانة، وبلاطة الأساس خسرت ستوكو ٨٩٦،
       والإطار خسر تكستشر الرصيف، والبلاط خسر بلاطه. من غير نوع = الميش بيحتفظ بمادته. */
    if (kind) im.userData.kind = kind;
    // ٩٠٨: من غير نوع = مادته المكتوبة مقصودة، فلازم lighting.js (upgradeMesh) تسيبه.
    else im.userData.kindOwned = true;
    arr.forEach((p, i) => {
      q.setFromAxisAngle(up, p.r || 0);
      pos.set(p.x, p.y, p.z); sc.set(p.w, p.h, p.d);
      m.compose(pos, q, sc);
      im.setMatrixAt(i, m);
      // ٨٦٤: كان 0xc08150 (برتقالي دافي) — ده اللي كان بيصبغ الحيطة طوب. بقى محايد فاتح،
      // وتمويه ±٦٪ من موضع القطعة (نفس فكرة الماكرو في الرمل) عشان مفيش وشين متطابقين.
      if (im.setColorAt) {
        const _j = 0.94 + 0.12 * (Math.abs(Math.sin((p.x * 12.9898 + p.z * 78.233) + p.y * 3.7)) % 1);
        const _isWallTag = tag === 'wall' || String(tag).indexOf('wall_') === 0;   // wall وwall_<material> الاتنين حيطة
        const _tw = (_isWallTag && S.ctx && typeof S.ctx.tintWall === 'number') ? S.ctx.tintWall : blendFor(tag);   // وزن الحيطة: من الماب لو حطه، وإلا ٠٫٣٠ زي الأصل
        im.setColorAt(i, new THREE.Color(0xd6d0c4).lerp(new THREE.Color(p.c), _tw).multiplyScalar(_j));   // 924: weight per role - wall 0.30, roof 0.85
      }
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    /* الكرة من الجيومتري حول الأصل — تتحدث بعد ما المصفوفات تتكتب */
    if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
    return im;
  };
  const imW = make(wallsArr, wallMat, 'wall', wallGeo, 'concrete');
  const imWX = [];   // ميشات الحيطة بالتكستشر — لازم تتضاف لـroot مع الباقي (كانت بتتبني وتضيع)
  /* تكستشر حيطة لكل نوع مبنى من إعدادات الماب (meta.wall_tex) — الساحة بس.
     من غير kind = المادة دي مقصودة، فـPBR وlighting بيسيبوها. */
  {
    const keys = [...new Set(all.filter(p => typeof p.mat === 'string' && p.mat.indexOf('wall@') === 0).map(p => p.mat.slice(5)))];
    for (const k of keys) {
      const arr = all.filter(p => p.mat === 'wall@' + k && !p.noVisual);
      if (!arr.length) continue;
      const wm = wallMat.clone(); wm.map = null;
      swap(wm, 'assets/env/tex/' + ((S.ctx && S.ctx.wallTex && S.ctx.wallTex[k]) || 'tex_concrete.jpg'), 1, 1);
      imWX.push(make(arr, wm, 'wall_' + k, wallGeo, null));
    }
  }
  const imS = make(slabsArr, slabMat, 'slab', null, 'concrete');
  /* ٩٢٣: السقف كان بيتختم 'concrete'، وconcrete في PBR_FOR، فpass الـPBR في world.js كان
     بيستبدل roofMat (كانفس البلاطة + لون لكل نسخة) بخرسانة الحيطة الفاتحة — وده اللي خلّى
     السطوح تقرا ألواح بيضا مسطحة في كل فريم. القطع كلها موجودة ومظبوطة (٤٠ بيت، ١٥٦ قطعة،
     كل واحدة على spot.h - 0.15)؛ اللي كان غلط المادة. النوع بقى roof_clay: مسجّل في FLAT_KINDS
     ومش في PBR_FOR، فالـPBR وlighting بيسيبوا roofMat اللي بانيها كتبها، والاسم بيقول
     العيلة (roof_timber بعدين من غير إعادة تسمية). */
  const imRf = make(roofArr, roofMat, 'roof', roofGeo, 'roof_clay');   // ٩٢٨: جيومتري السقف مش جيومتري الحيطة (لون رؤوس ١٫٠)
  /* 935: الدور التاني — الأرضية والسلم والبلكونة كل واحد في ميشه بمادة البلاطة (slabMat)
     ومن غير kind، يعني مادته المكتوبة هي المقصودة والـPBR بيسيبها. السور بمادة الحيطة
     (wallMat) ونوعه concrete زي الحيطة نفسها، فيفضل بلون الحيطة. لو أي مجموعة فضلت
     فاضية make() بترجع null. */
  const imFl = make(floorArr, slabMat, 'floor', null);
  const imSt = make(stairArr, slabMat, 'stair', null);
  const imBa = make(balconyArr, slabMat, 'balcony', null);
  const imPa = make(parapetArr, wallMat, 'parapet', wallGeo, 'concrete');
  const imMs = make(concArr, slabMat, 'misc', null);   // احتياطي: قطعة concrete من غير دور
  const imL = make(lampsArr, lampMat, 'lamp');            // ٩٠٧: من غير نوع — MeshBasicMaterial بتاع إضاءة
  const imC = make(cratesArr, crateMat, 'crate', null, 'wood');
  const imT = make(trimArr, trimMat, 'trim');              // ٩٠٧: من غير نوع — تكستشر الرصيف
  // ٨٩٦: بلاطة الأساس كانت بتتبني على `geo` (بوكس من غير color attribute) و plinthMat
  // فيه vertexColors: true → الشيدر بيقري اللون صفر، فالألابيدو بيتضرب في صفر = شريطة سودة
  // حوالي متر حوالين كل مبنى. دلوقتي بتاخد wallGeo اللي شايل الـcolor attribute.
  const imPl = make(plinthArr, plinthMat, 'plinth', wallGeo);   // ٩٠٧: من غير نوع — ستوكو ٨٩٦
  // ٩٠٨: البلاط بيرجع لكانفسه — الكانفس فيه خطوط ترويبة وده الشكل المقصود، والفرق الوحيد
  // اللي كان concrete_floor بيضيفه هو repeat ١ بدل ٢. من غير نوع = مادته المكتوبة تفضل.
  const imTi = make(tileArr, tileMat, 'tile', null, null);
  const imWd = make(woodArr, woodMat, 'wood', null, 'wood');
  const imGw = make(gwinArr, gwinMat, 'gwin');

  // زجاج الشبابيك: ميش واحد لكل الشبابيك، بيتكسر بالرصاص
  const glassParts = [];
  for (const sp of placed) {
    const c = Math.cos(sp.ry || 0), s = Math.sin(sp.ry || 0);
    const V = sp.v || VARIANTS[0], VW = V.w;
    for (const sx of [-1, 1]) for (const wz of V.win) {
      glassParts.push({
        x: sp.x + (sx * (VW / 2 - T / 2)) * c + wz * s, y: (WIN_SILL + WIN_TOP) / 2, z: sp.z - (sx * (VW / 2 - T / 2)) * s + wz * c,
        w: 0.05, h: WIN_TOP - WIN_SILL - 0.02, d: WIN_W - 0.06, r: sp.ry || 0
      });
    }
  }
  // زجاج شبابيك بيوت البلدة (فتحات حقيقية) — نفس الميش، بيتكسر برضه
  if (S.townGlass && S.townGlass.length) for (const g of S.townGlass) glassParts.push(g);
  const imG = make(glassParts, glassMat, 'glass');
  if (imG) { imG.userData.kind = 'glass'; }

  const root = new THREE.Group();
  root.name = 'interiors';   // ٨٤٨: كان من غير اسم فمفيش حد عارف مين مالك الميشات
  for (const im of [imW, imS, imRf, imFl, imSt, imBa, imPa, imMs, imL, imC, imG, imT, imTi, imWd, imGw, ...imWX]) if (im) { root.add(im); if (ctx.worldMeshes) ctx.worldMeshes.push(im); }
  ctx.scene.add(root);
  S.root = root;

  // الحوائط والأثاث في ctx.boxes
  let boxes = 0;
  for (const p of all) {
    if (!p.solid) continue;
    p.bi = ctx.boxes.length;
    ctx.boxes.push({ x: p.x, z: p.z, w: p.w, d: p.d, r: p.r || 0, h: p.h, k: p.townWall ? 'townwall' : (p.mat === 'crate' ? 'wood' : 'concrete') });
    boxes++;
  }
  // أسطح المشي (window.__FLOORS) — الأرضية + درجات السلم + السطح + سلم الحريق + الصناديق
  const floors = [];
  for (const p of all) if (p.walk) floors.push({ x: p.x, z: p.z, w: p.w, d: p.d, r: p.r || 0, y: p.walk });
  // سقالة المستودع بتيجي من world.js قبلنا — بنضمها مش بنمسحها
  const extra = (typeof window !== 'undefined' && window.__CATWALK && window.__CATWALK.floors) || [];
  window.__FLOORS = floors.concat(extra);

  // الأبواب
  buildDoors(ctx, placed, doorMat);

  // أبواب بيوت البلدة (ضلفتين لكل بيت) — نفس ميش الباب، بتتفتح بالاقتراب وبتتكسر
  if (S.townDoorSpecs && S.townDoorSpecs.length) {
    for (const sp of S.townDoorSpecs) {
      const wid = sp.w - 0.1;
      const geoD = new THREE.BoxGeometry(wid, 2.3, 0.09);
      geoD.translate(wid / 2, 0, 0);
      const mesh = new THREE.Mesh(geoD, doorMat);
      mesh.castShadow = false; mesh.receiveShadow = true;
      mesh.userData.kind = 'wood';
      mesh.position.set(sp.x, sp.kind === 'front' ? 1.22 : 1.12, sp.z);
      mesh.rotation.y = sp.ry + (sp.kind === 'front' ? 0 : Math.PI);
      ctx.scene.add(mesh);
      if (ctx.worldMeshes) ctx.worldMeshes.push(mesh);
      S.doors.push({ mesh, hp: DOOR_HP, broken: false, open: 0, baseRy: mesh.rotation.y,
        kind: sp.kind, town: true, cx: sp.x, cz: sp.z, compound: 'town' });
    }
  }


  // العناصر اللي بتتكسر: صناديق + زجاج
  S.breaks.length = 0;
  if (imC) {
    cratesArr.forEach((p, i) => S.breaks.push({ im: imC, idx: i, hp: CRATE_HP, kind: 'crate', boxIndex: p.bi != null ? p.bi : -1, broken: false }));
  }
  if (imG) {
    glassParts.forEach((p, i) => S.breaks.push({ im: imG, idx: i, hp: PANE_HP, kind: 'glass', boxIndex: -1, broken: false }));
  }

  // أبواب المجمعات — البوتات بتستخدمها كنقطة مرور قبل ما تدخل
  window.__DOORS = placed.map(b => ({
    x: b.x + (D / 2) * Math.sin(b.ry || 0), z: b.z + (D / 2) * Math.cos(b.ry || 0),
    cx: b.x, cz: b.z, w: W + 1.0, d: D + 1.0, r: b.ry || 0
  }));
  // بيوت البلدة كمان: البوتات تعرف تعدّي من بابها
  for (const t of (S.townSpots || [])) {
    const f = (S.townDoorSpecs || []).find(dd => dd.town && dd.kind === 'front' && Math.abs(dd.cx - t.x) < 0.01 && Math.abs(dd.cz - t.z) < 0.01);
    if (f) window.__DOORS.push({ x: f.x, z: f.z, cx: t.x, cz: t.z, w: t.w + 1.0, d: t.d + 1.0, r: t.r || 0 });
  }

  S.baseBoxes = ctx.boxes.length - boxes;
  S.spots = placed;
  S.info = {
    buildings: placed.length, parts: all.length, boxes, floors: floors.length,
    doors: S.doors.filter(d => !d.town).length,
    townDoors: S.doors.filter(d => d.town).length,
    breakables: S.breaks.length, windows: glassParts.length,
    townDressed,
    scaffolds: S.scaffolds || 0,
    facades: S.facades || 0,
    townStairs: S.townStairs || 0,
    townFurnished: S.townProps || 0,
    stairYs: S.stairYs || [],
    townParts: all.filter(p => p.townWall || p.townProp).length,
    dressedSpots: (S.townSpots || []).map(b => ({ x: b.x, z: b.z, w: b.w, d: b.d, h: b.h, r: b.r || 0, face: b.face })),
    variants: placed.reduce((m, sp) => { const k = (sp.v || VARIANTS[0]).id; m[k] = (m[k] || 0) + 1; return m; }, {}),
    drawCalls: (imW ? 1 : 0) + (imS ? 1 : 0) + (imRf ? 1 : 0) + (imFl ? 1 : 0) + (imSt ? 1 : 0) + (imBa ? 1 : 0) + (imPa ? 1 : 0) + (imMs ? 1 : 0) + (imL ? 1 : 0) + (imC ? 1 : 0) + (imG ? 1 : 0),
    spots: placed.map(b => ({ id: b.id, x: +b.x.toFixed(1), z: +b.z.toFixed(1), near: b.near }))
  };
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.boxes && ctx.boxes.length > 8 && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

/* ٩١٩: مالك واحد — كل اللي البلدة بتبنيه بيتشال من مكان واحد. */
function clearTownRoots() {
  const sc = (S.ctx && S.ctx.scene) || (S.root && S.root.parent) || null;
  let n = 0;
  if (sc) {
    for (let i = sc.children.length - 1; i >= 0; i--) {
      const c = sc.children[i];
      if (c && c.name === 'interiors') { sc.remove(c); n++; }
    }
  }
  return n;
}

function teardown() {
  // ٩١٦: البناء بيعيد تسجيل ميشاته في worldMeshes، فلازم يشيل اللي بناه هو — وإلا القايمة
  // بتكبر كل rebuild وpass المواد بيمسك ميشات متشالة من المشهد.
  {
    const L = S.ctx && S.ctx.worldMeshes;
    if (L) {
      if (S.root) for (const ch of S.root.children) { const i = L.indexOf(ch); if (i >= 0) L.splice(i, 1); }
      for (const d of S.doors) if (d.mesh) { const i = L.indexOf(d.mesh); if (i >= 0) L.splice(i, 1); }
    }
  }
  clearTownRoots();
  for (const d of S.doors) { if (d.mesh && d.mesh.parent) d.mesh.parent.remove(d.mesh); }
  S.doors.length = 0; S.breaks.length = 0;
  S.townGlass = []; S.townDoorSpecs = []; S.roofStairInfo = [];
  // ٩١٦: الهياكل المبنيّة جزء من البناء ده — إعادة البناء بتبدأ من صفر مش بتضيف فوق القديم
  S.townHousesParts = []; S.townSpots = []; S.facades = 0;
  // ٩١٨: بعد التهديم مفيش هيكل مبني على أي ليستة، فالعدّاد والهوية يرجعوا صفر.
  S.townWant = 0; S.townArr = null;
  S.root = null; S.built = false; S.info = null; S.spots = [];
  window.__FLOORS = []; window.__DOORS = [];
}

/* ---------- الرصاص: تكسير الأبواب والصناديق والزجاج ---------- */
function hitObject(obj) {
  // الباب: ميش لوحده
  for (const d of S.doors) if (!d.broken && d.mesh === obj) return { kind: 'door', rec: d };
  // الصناديق/الزجاج: InstancedMesh + instanceId
  return null;
}

function damageBreak(kind, rec, dmg) {
  if (!rec || rec.broken) return;
  rec.hp -= dmg;
  if (rec.hp > 0) return;
  rec.broken = true;
  if (kind === 'door') {
    if (rec.mesh) { rec.mesh.visible = false; }
    if (rec.mesh && S.ctx && S.ctx.worldMeshes) {
      const i = S.ctx.worldMeshes.indexOf(rec.mesh);
      if (i >= 0) S.ctx.worldMeshes.splice(i, 1);
    }
    S.hit++;
    return;
  }
  // صندوق/زجاج: صفّر المصفوفة بتاعة النسخة (تختفي) وشيل تصادم الصندوق
  const zero = new THREE.Matrix4().makeScale(0.0001, 0.0001, 0.0001);
  try { rec.im.setMatrixAt(rec.idx, zero); rec.im.instanceMatrix.needsUpdate = true; } catch (e) { }
  if (rec.boxIndex >= 0 && S.ctx && S.ctx.boxes[rec.boxIndex]) {
    const b = S.ctx.boxes[rec.boxIndex];
    b.w = 0.001; b.d = 0.001; b.h = 0.001;
  }
  S.hit++;
}

function onShot(e) {
  const hit = e && e.hit;
  if (!hit || !hit.object) return;
  const obj = hit.object;
  const byDoor = hitObject(obj);
  if (byDoor) { damageBreak('door', byDoor.rec, 34); return; }
  const idx = hit.instanceId;
  if (idx == null) return;
  for (const b of S.breaks) {
    if (b.im === obj && b.idx === idx && !b.broken) { damageBreak(b.kind, b, b.kind === 'glass' ? 20 : 28); return; }
  }
}

/* ---------- تحديث: الأبواب بتتفتح ---------- */
function tickDoors(dt) {
  const ctx = S.ctx, P = ctx && ctx.P;
  for (const d of S.doors) {
    if (d.broken || !d.mesh) continue;
    let want = 0;
    if (P) {
      const dist = Math.hypot(P.x - d.cx, P.z - d.cz);
      // الأبواب البعيدة مش بتترسم (توفير draw calls) — البلدة فيها ٦٠ بيت = ١٢٠ ضلفة
      if (d.town) d.mesh.visible = dist < 85;
      if (dist < 3.2) want = 1;
    }
    d.open += (want - d.open) * Math.min(1, dt * 6);
    const ang = d.open * 1.55 * (d.kind === 'front' ? 1 : -1);
    d.mesh.rotation.y = d.baseRy + ang;
  }
}

register('interiors', {
  townParts: () => (S.townHousesParts || []).slice(),
  init(ctx) {
    S.ctx = ctx; S.built = false;
    try {
      on(EV.SHOT, onShot);
      if (!ready(ctx)) return;
      build(ctx);
      S.built = true;
    } catch (e) { console.warn('[interiors] build failed', e); }
  },
  /* ٩١٦: نقطة الدخول المتزامنة — world.js بينادي هنا بعد ما ctx.townHouses يتحدد، جوّه
     loadMapInto وقبل أي متابعة async. كده الهيكل بيبقى مبني قبل ما worldart (اللي بيبني على
     fetch) تشوف البيوت، ومفيش اعتماد على ترتيب فريمات. */
  dressTownNow(ctx) {
    if (!ctx) return 0;
    S.ctx = ctx;
    const want = (ctx.townHouses || []).length;
    // ٩١٨: المقارنة على هُوية المصفوفة مش على الطول. تحميل خريطة تانية = مصفوفة جديدة
    // (بيوت جديدة من غير dressed) حتى لو نفس العدد — ولازم الهيكل يتبني من أول وجديد،
    // وإلا ٩١٥ (b.dressed) بيسمح لـworldart يضيف شبابيك فوق الهيكل القديم.
    if (!want || ctx.townHouses === S.townArr || !ready(ctx)) return 0;
    S.townWant = want; S.townArr = ctx.townHouses; S.townLast = ctx.townHouses; S.townRecover = 0;
    try { teardown(); build(ctx); S.built = true; return want; }
    catch (e) { try { console.warn('[interiors] reddress failed', e); } catch (x) {} return 0; }
  },
  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx || !ctx.boxes) return;
    S.frames = (S.frames || 0) + 1;
    const empty = !S.info || !S.info.buildings;
    // ٩١٦: بيوت البلدة بتتحدد في world.js بعد ما إحنا بنينا (كانت بتوصل بعدنا فبنقع على
    // fallback أقرب ٥ مبانٍ، و٣٥ بيت يفضلوا صناديق فاضية). لو الليستة اتغيّرت نعيد التلبيس.
    const townNow = (ctx.townHouses || []).length;
    // ٩١٨: نفس القاعدة — الهُوية. الطول بيفضل ٤٠ عبر الخرايط فبيخفي التغيير.
    const townStale = townNow > 0 && ctx.townHouses !== S.townArr;
    if (!S.built || empty || townStale) {
      if (!ready(ctx)) return;
      if (townStale) { S.townWant = townNow; S.townArr = ctx.townHouses; }
      if (empty && !townStale && S.built && ctx.boxes.length === S.triedCount && (S.frames % 10)) return;
      S.triedCount = ctx.boxes.length;
      try { teardown(); build(ctx); S.built = true; } catch (e) { console.warn('[interiors] build failed', e); }
      return;
    }
    if (ctx.boxes.length < S.baseBoxes) teardown();
    /* 933: تعافي — لو الهياكل أقل من المطلوب بعد بناء، بنعيد التلبيس (بحد أقصى 3 محاولات). */
    if (S.built && (S.townWant || 0) > 0 && (S.townHousesParts || []).length < S.townWant) {
      const n = (S.townHousesParts || []).length;
      if ((S.townRecover || 0) < 3) {
        S.townRecover = (S.townRecover || 0) + 1;
        try { console.warn('[interiors] town shells ' + n + '/' + S.townWant + ' - redress ' + S.townRecover + '/3'); } catch (e) {}
        try { teardown(); build(ctx); S.built = true; } catch (e) {}
        return;
      }
    }
    tickDoors(dt || 0.016);
  },
});

// بوابة تشخيص للاختبار
window.__INTER = {
  dressLog: () => (S.dressLog || []).slice(),
  info: () => Object.assign({}, S.info, { buildN: S.buildN || 0, facades: S.facades, townSpots: (S.townSpots || []).length,
    townGroups: ((S.ctx && S.ctx.scene) ? S.ctx.scene.children.filter(c => c && c.name === 'interiors').length : 0) }),
  spots: () => S.spots.map(b => ({ id: b.id, x: b.x, z: b.z, ry: b.ry })),
  roofStairs: () => (S.roofStairTops || []).slice(),
  roofStairsInfo: () => (S.roofStairInfo || []).slice(),
  stairRises: () => (S.stairRises || []).slice(),
  townParts: () => (S.townHousesParts || []).slice(),
  stairPath: () => (S.townStairSteps || []).slice(),
  balconies: () => S.townBalconies || 0,
  doors: () => S.doors.map(d => ({ kind: d.kind, x: +d.cx.toFixed(2), z: +d.cz.toFixed(2), hp: d.hp, broken: d.broken, open: +d.open.toFixed(2) })),
  breaks: () => S.breaks.map(b => ({ kind: b.kind, hp: b.hp, broken: b.broken })),
  hit: () => S.hit,
  shootDoor: (i, n) => { const d = S.doors[i || 0]; if (!d) return null; for (let k = 0; k < (n || 1); k++) damageBreak('door', d, 34); return { hp: d.hp, broken: d.broken }; },
  shootBreak: (i, n) => { const b = S.breaks[i || 0]; if (!b) return null; for (let k = 0; k < (n || 1); k++) damageBreak(b.kind, b, b.kind === 'glass' ? 20 : 28); return { hp: b.hp, broken: b.broken }; },
  onShot: (obj, instanceId) => onShot({ hit: { object: obj, instanceId } }),
  floors: () => (window.__FLOORS || []).slice(),
  stairs: () => {
    const f = (window.__FLOORS || []).filter(x => x.y > FLOOR_Y + 0.01 && x.y < ROOF_Y - 0.01);
    return f.slice(0, STEPS).map(x => +x.y.toFixed(3));
  },
  fireEscape: () => (window.__FLOORS || []).filter(x => x.y > 0.01 && x.y <= ROOF_Y + 0.2 && x.x < -(W / 2)).map(x => +x.y.toFixed(2)),
  show: (v) => { if (S.root) S.root.visible = !!v; return !!(S.root && S.root.visible); },
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
};
