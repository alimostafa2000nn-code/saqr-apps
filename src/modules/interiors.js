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
import { register, EV, on } from '../shared.js';

const S = { ctx: null, root: null, built: false, baseBoxes: 0, info: null, spots: [], doors: [], breaks: [], hit: 0 };

const W = 11.0, D = 8.0, H = 3.2, T = 0.35;   // العرض، العمق، ارتفاع الحيطة، سماكة الحيطة
const DOOR = 2.6;                              // فتحة الباب الأمامي
const BDOOR = 1.5;                             // فتحة الباب الخلفي (المدخل التاني)
const FLOOR_Y = 0.16;                          // سطح الأرضية من جوه
const ROOF_Y = 3.4;                            // سطح السطح من فوق
const STEPS = 10;
const RISE = (ROOF_Y - FLOOR_Y) / STEPS;       // 0.324م — أقل من خطوة المحرك 0.45
const TREAD = 0.45;
const MAX_HOUSES = 22;
const MIN_SEP = 26;                            // أقل مسافة بين مجمعين

/* أنواع المباني — كل نوع له مقاسه وبابه وشبابيكه وتفاصيله.
   النوع الأول هو الأساس اللي الاختبارات بتفترضه. */
const VARIANTS = [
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
const FS_STEPS = 11, FS_RISE = ROOF_Y / FS_STEPS, FS_TREAD = 0.42;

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
  const wc = shade(color, C.wall), fc = shade(color, C.floor), cc = shade(color, C.ceil);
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

  // سور السطح (شكل — مش تصادم) — فيه فتحة عند نهاية سلم الحريق (x ناحية الشمال)
  push(0, H + 0.45, D / 2 - 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(0, H + 0.45, -D / 2 + 0.15, W, 0.5, 0.3, shade(color, C.wallTop), false, 'slab');
  push(W / 2 - 0.15, H + 0.45, 0, 0.3, 0.5, D - 0.6, shade(color, C.wallTop), false, 'slab');
  // الحيطة الشمال: سور مقسوم ناحية فتحة سلم الحريق (z من -1.4 لـ0.4)
  push(-W / 2 + 0.15, H + 0.45, -2.6, 0.3, 0.5, 2.3, shade(color, C.wallTop), false, 'slab');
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
    const rise = (ROOF_Y2 - FLOOR_Y) / STEPS;
    const sx0 = -W / 2 + 1.2;
    for (let i = 0; i < STEPS; i++) {
      const top = FLOOR_Y + (i + 1) * rise;
      const z0 = 3.0 - i * TREAD;
      push(sx0, top / 2, z0 - TREAD / 2, 2.4, top, TREAD, shade(color, C.floor * 0.94), false, 'slab', top);
    }
    for (let i = 0; i < STEPS; i += 2) {
      const top = FLOOR_Y + (i + 1) * rise;
      const z0 = 3.0 - i * TREAD;
      push(sx0 + 1.18, top + 0.45, z0 - TREAD / 2, 0.08, 0.9, 0.08, fc2, false, 'frame');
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
  const plinth = (a, bb, lz, d) => push((a + bb) / 2, 0.24, lz, bb - a, 0.48, d, trimD, false, 'trim');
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
  // ١١ درجة بره المبنى، من الأرض للسطح، مع بسطة فوق.
  if (V.fire) {
    const n = Math.max(8, Math.ceil(ROOF_Y2 / 0.40));
    const fr = ROOF_Y2 / n;
    for (let i = 0; i < n; i++) {
      const top = (i + 1) * fr;
      const z = 3.2 - i * FS_TREAD;
      push(-W / 2 - 0.75, top / 2, z - FS_TREAD / 2, 1.3, top, FS_TREAD, shade(color, C.floor * 0.9), false, 'slab', top);
      if (i % 2 === 0) push(-W / 2 - 1.38, top + 0.42, z - FS_TREAD / 2, 0.06, 0.84, 0.06, fc2, false, 'frame');
    }
    push(-W / 2 - 0.75, ROOF_Y2 + 0.06, -1.6, 1.3, 0.12, 1.2, shade(color, C.floor), false, 'slab', ROOF_Y2 + 0.12);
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
   البصمة (x, z, w, d, h, rot) زي ما هي بالحرف. الحوائط بتتقسم حوالين فتحة باب،
   والأرضية والسقف walk (مش solid) — يعني مفيش تصادم زيادة بره البصمة القديمة. */
function townShell(ctx, out, b, idx) {
  idx = idx || 0;
  const w = b.w, d = b.d, h = b.h, ry = b.r || 0;
  const c = Math.cos(ry), s = Math.sin(ry);
  const T = 0.34, DW = 1.7, DH = 2.35;
  const push = (lx, ly, lz, ww, hh, dd, col, mat, solid, walk) => {
    const p = {
      x: b.x + lx * c + lz * s, y: ly, z: b.z - lx * s + lz * c,
      w: ww, h: hh, d: dd, r: ry, c: col, solid: !!solid, mat: mat || 'trim', walk: walk || 0
    };
    if (p.mat === 'wall') p.townWall = true;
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
  const PAL = [0xcfc2a6, 0xd8cbb0, 0xc9b79a, 0xd6c3a3, 0xc2ab8e, 0xded2bb, 0xcbb9a0, 0xd2c2a0];
  const wallCol = PAL[idx % PAL.length], trim = 0xb9a98f, trimL = 0xd8cbb0, wood = 0x6f4a2c, floorCol = 0x9c8f78;
  const sgn = (face === '+z' || face === '+x') ? 1 : -1;

  if (face === '+z' || face === '-z') {
    const lz = sgn * (d / 2 - T / 2), seg = (w - DW) / 2;
    push(-(DW / 2 + seg / 2), h / 2, lz, seg, h, T, wallCol, 'wall', true, 0);
    push((DW / 2 + seg / 2), h / 2, lz, seg, h, T, wallCol, 'wall', true, 0);
    push(0, DH + (h - DH) / 2, lz, DW, Math.max(0.2, h - DH), T, wallCol, 'wall', false, 0);
    push(0, h / 2, -sgn * (d / 2 - T / 2), w, h, T, wallCol, 'wall', true, 0);
    push(-(w / 2 - T / 2), h / 2, 0, T, h, d - 2 * T, wallCol, 'wall', true, 0);
    push((w / 2 - T / 2), h / 2, 0, T, h, d - 2 * T, wallCol, 'wall', true, 0);
  } else {
    const lx = sgn * (w / 2 - T / 2), seg = (d - DW) / 2;
    push(lx, h / 2, -(DW / 2 + seg / 2), T, h, seg, wallCol, 'wall', true, 0);
    push(lx, h / 2, (DW / 2 + seg / 2), T, h, seg, wallCol, 'wall', true, 0);
    push(lx, DH + (h - DH) / 2, 0, T, Math.max(0.2, h - DH), DW, wallCol, 'wall', false, 0);
    push(-sgn * (w / 2 - T / 2), h / 2, 0, T, h, d, wallCol, 'wall', true, 0);
    push(0, h / 2, -(d / 2 - T / 2), w - 2 * T, h, T, wallCol, 'wall', true, 0);
    push(0, h / 2, (d / 2 - T / 2), w - 2 * T, h, T, wallCol, 'wall', true, 0);
  }
  // مظلة قماش فوق الباب + لوحة محل — شكل السوق
  {
    const awn = [0x8a3f2e, 0x2f5a4a, 0x3a4a6a, 0x7a5a2a, 0x5a2f4a][idx % 5];
    if (face === '+z' || face === '-z') {
      const lz2 = sgn * (d / 2 + 0.5);
      push(0, DH + 0.62, lz2, DW + 1.0, 0.1, 1.05, awn, 'trim', false, 0);
      push(0, DH + 0.28, lz2 - sgn * 0.48, DW + 1.0, 0.52, 0.07, awn, 'trim', false, 0);
      push(0, DH + 1.28, sgn * (d / 2 + 0.1), DW * 0.78, 0.5, 0.08, 0x2a2a28, 'trim', false, 0);
    } else {
      const lx2 = sgn * (w / 2 + 0.5);
      push(lx2, DH + 0.62, 0, 1.05, 0.1, DW + 1.0, awn, 'trim', false, 0);
      push(lx2 - sgn * 0.48, DH + 0.28, 0, 0.07, 0.52, DW + 1.0, awn, 'trim', false, 0);
      push(sgn * (w / 2 + 0.1), DH + 1.28, 0, 0.08, 0.5, DW * 0.78, 0x2a2a28, 'trim', false, 0);
    }
  }
  push(0, 0.07, 0, w - 0.06, 0.14, d - 0.06, floorCol, 'slab', false, 0.14);
  if (!(h >= 5.2)) push(0, h - 0.15, 0, w + 0.12, 0.3, d + 0.12, 0xbfb49b, 'slab', false, h);   // البيوت العالية: السقف بيتقسم تحت

  push(0, 0.24, d / 2 + 0.05, w + 0.1, 0.48, 0.12, trim);
  push(0, 0.24, -d / 2 - 0.05, w + 0.1, 0.48, 0.12, trim);
  push(w / 2 + 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(-w / 2 - 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(0, h - 0.16, d / 2 + 0.1, w + 0.24, 0.26, 0.24, trimL);
  push(0, h - 0.16, -d / 2 - 0.1, w + 0.24, 0.26, 0.24, trimL);
  push(w / 2 + 0.1, h - 0.16, 0, 0.24, 0.26, d + 0.24, trimL);
  push(-w / 2 - 0.1, h - 0.16, 0, 0.24, 0.26, d + 0.24, trimL);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < 3; i++) {
    const y = 0.6 + i * (h - 1.6) / 2.6;
    push(sx * (w / 2), y, sz * (d / 2), 0.34, (h - 1.6) / 4, 0.34, i % 2 ? trimL : trim);
  }
  const rows = [h > 4.2 ? 2.6 : Math.min(1.9, Math.max(1.4, h * 0.55))];
  if (h >= 5.2) rows.push(h - 1.5);
  const nWin = Math.max(1, Math.min(3, Math.floor(w / 4.5)));
  const nWinX = Math.max(1, Math.min(2, Math.floor(d / 5)));
  for (const wy of rows) {
    for (let i = 0; i < nWin; i++) {
      const lx = -w / 2 + (w / (nWin + 1)) * (i + 1);
      for (const sz of [1, -1]) {
        const isDoorWall = (face === '+z' && sz === 1) || (face === '-z' && sz === -1);
        if (isDoorWall && Math.abs(lx) < 1.35) continue;      // مفيش شباك فوق الباب
        push(lx, wy, sz * (d / 2 + 0.03), 1.0, 1.0, 0.06, 0xffffff, 'gwin');
        push(lx, wy - 0.56, sz * (d / 2 + 0.05), 1.26, 0.1, 0.14, trimL);
        push(lx, wy + 0.56, sz * (d / 2 + 0.05), 1.26, 0.12, 0.14, trimL);
        push(lx - 0.56, wy, sz * (d / 2 + 0.05), 0.12, 1.12, 0.14, trim);
        push(lx + 0.56, wy, sz * (d / 2 + 0.05), 0.12, 1.12, 0.14, trim);
      }
    }
    for (let i = 0; i < nWinX; i++) {
      const lz = -d / 2 + (d / (nWinX + 1)) * (i + 1);
      for (const sx of [1, -1]) {
        const isDoorWall = (face === '+x' && sx === 1) || (face === '-x' && sx === -1);
        if (isDoorWall && Math.abs(lz) < 1.35) continue;
        push(sx * (w / 2 + 0.03), wy, lz, 0.06, 1.0, 1.0, 0xffffff, 'gwin');
        push(sx * (w / 2 + 0.05), wy - 0.56, lz, 0.14, 0.1, 1.26, trimL);
        push(sx * (w / 2 + 0.05), wy + 0.56, lz, 0.14, 0.12, 1.26, trimL);
        push(sx * (w / 2 + 0.05), wy, lz - 0.56, 0.14, 1.12, 0.12, trim);
        push(sx * (w / 2 + 0.05), wy, lz + 0.56, 0.14, 1.12, 0.12, trim);
      }
    }
  }
  const along = (face === '+z' || face === '-z');
  const half = along ? d / 2 : w / 2;
  const put = (a1, y, a2, d1, hh, d2, col, mat, solid) => along
    ? push(a1, y, a2, d1, hh, d2, col, mat, solid)
    : push(a2, y, a1, d2, hh, d1, col, mat, solid);
  const off = sgn * (half + 0.06);
  put(-0.92, 1.2, off, 0.16, 2.5, 0.2, trim);
  put(0.92, 1.2, off, 0.16, 2.5, 0.2, trim);
  put(0, 2.5, off, 2.0, 0.18, 0.2, trim);
  put(-0.9, 1.15, sgn * (half - 0.86), 0.09, 2.3, DW - 0.2, wood, 'wood');
  put(0, 0.1, sgn * (half + 0.4), 1.9, 0.2, 0.8, trimL);
  put(0, 2.7, sgn * (half + 0.32), 1.9, 0.12, 0.6, trimL);
  push(0, h + 0.2, d / 2, w, 0.4, 0.22, trimL);
  push(0, h + 0.2, -d / 2, w, 0.4, 0.22, trimL);
  push(w / 2, h + 0.2, 0, 0.22, 0.4, d, trimL);
  push(-w / 2, h + 0.2, 0, 0.22, 0.4, d, trimL);
  push(w * 0.24, h + 0.6, -d * 0.22, 1.3, 1.2, 1.3, 0x8d8f88, 'trim');
  push(-w * 0.26, h + 0.9, d * 0.18, 2.0, 1.8, 2.2, b.c || 0xcfc2a6, 'trim');
  push(0, 0.78, 0, 1.5, 0.1, 0.9, wood, false, 'wood', 0);   // غير صلب: التصادم 2D فالترابيزة كانت بتمنع المشي في الدور التاني
  push(0, 0.39, 0, 0.14, 0.78, 0.14, wood, 'wood');
  push(-1.15, 0.24, 0, 0.5, 0.48, 0.5, wood, 'wood');
  push(1.15, 0.24, 0, 0.5, 0.48, 0.5, wood, 'wood');
  push(w * 0.3, 0.3, -d * 0.3, 0.7, 0.6, 0.7, 0x8a6b40, 'crate', true, 0);
  push(0, h - 0.55, 0, 0.34, 0.18, 0.34, 0xffe0a0, 'lamp');
  // ---- 776: تلاجة وخزنة ----
  push(-(w / 2 - 0.75), 0.88, -(d / 2 - 0.65), 0.72, 1.72, 0.68, 0xd9d9d2, 'trim', true, 0);
  push(-(w / 2 - 0.75), 1.15, -(d / 2 - 0.29), 0.66, 0.06, 0.04, 0x9a9a92);
  push((w / 2 - 0.8), 0.4, -(d / 2 - 0.62), 0.62, 0.72, 0.56, 0x4a4f55, 'trim', true, 0);
  push((w / 2 - 0.8), 0.55, -(d / 2 - 0.33), 0.1, 0.1, 0.05, 0xc9b26a);
  // ---- 775: حاجات معلقة على الحيطة ----
  const wy2 = 1.55;
  push(-(w / 2 - T - 0.06), wy2, d * 0.28, 0.12, 0.42, 0.3, 0x8a8f96);          // عدّاد كهربا
  push(-(w / 2 - T - 0.03), wy2 + 0.42, -d * 0.1, 0.05, 0.05, d * 0.62, 0x2c2c2c); // سلك ممدود
  push(w / 2 + 0.28, 2.3, -d * 0.2, 0.5, 0.4, 0.9, 0xdedcd4);                    // تكييف من بره
  push(w / 2 + 0.05, 2.3, -d * 0.2, 0.06, 0.34, 0.8, 0x9aa0a6);
  // حبل غسيل بين عمودين على السطح
  push(-w * 0.34, h + 0.9, -d * 0.34, 0.08, 1.4, 0.08, 0x7d7f7a);
  push(w * 0.06, h + 0.9, -d * 0.34, 0.08, 1.4, 0.08, 0x7d7f7a);
  push(-w * 0.14, h + 1.55, -d * 0.34, w * 0.4, 0.03, 0.03, 0xe8e4d8);
  // ---- الأوضة تبان مسكونة: سرير + دولاب + سجادة + كرتونة ----
  {
    const bx = -w * 0.28, bz = -d * 0.28;
    push(bx, 0.22, bz, 2.0, 0.44, 0.95, 0x6b4a30, 'wood', true, 0);          // سرير
    push(bx, 0.55, bz, 1.9, 0.22, 0.86, 0xd8cfbc, 'trim', false, 0);        // مرتبة
    push(bx - 0.75, 0.72, bz, 0.42, 0.16, 0.8, 0xe8e2d2, 'trim', false, 0); // مخدة
    push(bx + 1.02, 0.5, bz, 0.1, 0.9, 0.95, 0x6b4a30, 'wood', false, 0);   // ظهر السرير
    push(-(w / 2 - 0.45), 1.05, d * 0.12, 0.55, 2.1, 1.3, 0x7a5330, 'wood', true, 0); // دولاب
    push(-(w / 2 - 0.45), 1.05, d * 0.12 + 0.66, 0.06, 1.9, 0.06, 0xc9b26a);
    push(w * 0.1, 0.02, -d * 0.05, 2.6, 0.03, 2.0, 0x8a5a3a, 'trim', false, 0); // سجادة
    push(w * 0.32, 0.22, -d * 0.34, 0.62, 0.44, 0.62, 0x8a6b40, 'crate', true, 0); // كرتونة
    S.townProps = (S.townProps || 0) + 1;
  }
  // ---- 481: بيت بدورين بسلم واحد (للمباني العالية) ----
  if (h >= 5.2) {
    const midY = Math.round((h * 0.5) * 10) / 10;
    // عدد الدرج بيتحسب من أقصى ارتفاع خطوة اللاعب (STEP_UP = 0.45 في player.js) — 0.42 أمان
    const steps = Math.max(8, Math.ceil((midY - 0.16) / 0.42)), rise = (midY - 0.16) / steps, run = 0.42;
    const x0 = w / 2 - 1.15, z0 = d * 0.18;
    // بلاطة الدور التاني **بفتحة فوق السلم** (تلات قطع) — كان السلم بيخبط في السقف
    const zTop = z0 - run * (steps - 1);              // أعلى درجة
    const zBack = -d * 0.48, zFront = d / 2 - 0.45;
    const hx0 = x0 - 0.75, hx1 = w / 2 - 0.45;        // الفتحة لازق في الحيط
    const hz0 = Math.max(zBack + 0.4, zTop - 0.35);   // حد الفتحة من ناحية الظهر (مخرج السلم)
    const hz1 = z0 + 0.4;                             // حد الفتحة من ناحية القدام
    push(0, midY - 0.09, (zBack + hz0) / 2, w - 0.9, 0.18, Math.max(0.2, hz0 - zBack), 0x9c8f78, 'slab', false, midY);   // خلف السلم
    if (zFront - hz1 > 0.2) push(0, midY - 0.09, (hz1 + zFront) / 2, w - 0.9, 0.18, zFront - hz1, 0x9c8f78, 'slab', false, midY); // قدام السلم
    const bxA = -(w / 2 - 0.45), bxB = hx0;          // شريط جنب السلم
    if (bxB - bxA > 0.2) push((bxA + bxB) / 2, midY - 0.09, (hz0 + hz1) / 2, bxB - bxA, 0.18, hz1 - hz0, 0x9c8f78, 'slab', false, midY);
    for (let i = 0; i < steps; i++) {
      const yy = 0.16 + rise * (i + 1);
      push(x0, yy - rise / 2, z0 - run * i, 1.2, rise, run, 0x8d8375, 'slab', false, yy);
    }
    // درابزين حوالين الفتحة (٣ جوانب — الرابع الحيط). التصادم 2D فلو خليناه صلب
    // هيبقى حيطة غير مرئية في الدور الأرضي؛ فبيبقى شكله بس + حافة منخفضة.
    push(hx0, midY + 0.5, (hz0 + hz1) / 2, 0.09, 0.95, hz1 - hz0, 0x7d7f7a, false);
    push((hx0 + hx1) / 2, midY + 0.5, hz1, hx1 - hx0, 0.95, 0.09, 0x7d7f7a, false);
    push(hx0, midY + 0.06, (hz0 + hz1) / 2, 0.14, 0.12, hz1 - hz0, 0x9c8f78, false);
    push((hx0 + hx1) / 2, midY + 0.06, hz1, hx1 - hx0, 0.12, 0.14, 0x9c8f78, false);
    push(hx0, midY + 1.0, hz1, 0.09, 0.09, 0.09, 0x7d7f7a, false);
    push((hx0 + hx1) / 2, midY + 1.0, hz1, 0.09, 0.09, 0.09, 0x7d7f7a, false);
    S.townStairs = (S.townStairs || 0) + 1;
    if (!S.stairYs) S.stairYs = [];
    if (S.stairYs.length < 10) S.stairYs.push(+midY.toFixed(2));

    // ---- سلم تاني من الدور التاني للسطح + فتحة في السقف فوقه ----
    // (علي عايز «نطلع فيها خالص» — من جوّه لبره على السطح)
    {
      const rx = -(w / 2 - 1.15);                 // ناحية الحيطة التانية
      const rz0 = -d * 0.18, rSteps = Math.max(8, Math.ceil((h - 0.35 - midY) / 0.42));
      const rise2 = (h - 0.35 - midY) / rSteps, run2 = 0.40;
      const rzTop = rz0 - run2 * (rSteps - 1);
      for (let i = 0; i < rSteps; i++) {
        const yy = midY + 0.12 + rise2 * (i + 1);
        push(rx, yy - rise2 / 2, rz0 - run2 * i, 1.2, rise2, run2, 0x8d8375, 'slab', false, yy);
      }
      // فتحة في السقف فوق السلم (عرض ١.٥م) + قطع السقف حواليها
      const hxo0 = rx - 0.75, hxo1 = rx + 0.75;
      const hzo0 = rzTop - 0.35, hzo1 = rz0 + 0.4;
      const zB = -d / 2 - 0.06, zF = d / 2 + 0.06;
      const xL = -w / 2 - 0.06, xR = w / 2 + 0.06;
      if (hzo0 - zB > 0.2) push(0, h - 0.15, (zB + hzo0) / 2, w + 0.12, 0.3, hzo0 - zB, 0xbfb49b, 'slab', false, h);
      if (zF - hzo1 > 0.2) push(0, h - 0.15, (hzo1 + zF) / 2, w + 0.12, 0.3, zF - hzo1, 0xbfb49b, 'slab', false, h);
      if (hxo0 - xL > 0.2) push((xL + hxo0) / 2, h - 0.15, (hzo0 + hzo1) / 2, hxo0 - xL, 0.3, hzo1 - hzo0, 0xbfb49b, 'slab', false, h);
      if (xR - hxo1 > 0.2) push((hxo1 + xR) / 2, h - 0.15, (hzo0 + hzo1) / 2, xR - hxo1, 0.3, hzo1 - hzo0, 0xbfb49b, 'slab', false, h);
      // درابزين حوالين فتحة السطح (شكلي — التصادم 2D)
      push(hxo0, h + 0.5, (hzo0 + hzo1) / 2, 0.09, 0.95, hzo1 - hzo0, 0x7d7f7a);
      push(hxo1, h + 0.5, (hzo0 + hzo1) / 2, 0.09, 0.95, hzo1 - hzo0, 0x7d7f7a);
      push((hxo0 + hxo1) / 2, h + 0.5, hzo1, 1.5, 0.95, 0.09, 0x7d7f7a);
      S.roofStairs = (S.roofStairs || 0) + 1;
      if (!S.roofStairTops) S.roofStairTops = [];
      if (S.roofStairTops.length < 10) S.roofStairTops.push(+(midY + 0.12 + rise2 * rSteps).toFixed(2));
      S.stairRises = S.stairRises || [];
      if (S.stairRises.length < 20) S.stairRises.push(+rise.toFixed(3), +rise2.toFixed(3));
    }
  }
  // ---- 86: سقالات ومعدات بناء ----
  if (idx % 3 === 0) {
    const smx = (face === '+x') ? -1 : 1;                       // لو الباب على +x نروح الناحية التانية
    const sx0 = smx * (w / 2 + 0.55), sz0 = -d * 0.32, sz1 = d * 0.32, SH = Math.min(h, 3.4);
    const pipe = 0x9aa0a6, plank = 0xa9803f;
    for (const zz of [sz0, sz1]) for (const xx of [sx0, sx0 + 0.85 * smx]) {
      push(xx, SH / 2, zz, 0.09, SH, 0.09, pipe);                     // قوائم
    }
    for (let lvl = 1; lvl <= 3; lvl++) {
      const yy = lvl * (SH / 3.4);
      push(sx0 + 0.42 * smx, yy, sz0, 0.07, 0.07, Math.abs(sz1 - sz0), pipe);       // عرق أفقي
      push(sx0 + 0.42 * smx, yy, sz1, 0.95, 0.07, 0.07, pipe);
      if (lvl < 3) {
        push(sx0 + 0.42 * smx, yy + 0.06, (sz0 + sz1) / 2, 0.9, 0.08, Math.abs(sz1 - sz0), plank, 'wood', false, yy + 0.1); // منصة
      }
    }
    for (let i = 0; i < 6; i++) {                                     // سلم بيطلع على المنصة
      push(sx0 + 0.95 * smx, 0.2 + i * 0.38, sz0 - 0.5, 0.5, 0.06, 0.06, pipe);
    }
    // المعدات على الناحية المقابلة للباب، بعيدة ٣-٤ متر عن الفتحة
    const bx2 = (face === '+z' || face === '-z') ? smx * w * 0.24 : smx * (w / 2 + 2.4);
    const bz2 = (face === '+z') ? -(d / 2 + 2.4) : (face === '-z') ? (d / 2 + 2.4)
              : (face === '+x' || face === '-x') ? -d * 0.26 : -(d / 2 + 2.4);
    push(bx2, 0.22, bz2, 1.6, 0.44, 1.6, 0xc9b58a);                    // كومة رمل
    push(bx2 + 1.2 * smx, 0.13, bz2 + 0.3, 0.52, 0.26, 0.34, 0x9d9d94); // شكاير أسمنت
    push(bx2 + 1.2 * smx, 0.39, bz2 + 0.3, 0.52, 0.26, 0.34, 0x9d9d94);
    push(bx2 - 1.4 * smx, 0.42, bz2 - 0.2, 0.9, 0.84, 0.72, 0xb5762e);  // خلاطة
    push(bx2 - 1.4 * smx, 0.86, bz2 + 0.15, 0.3, 0.3, 0.3, 0x7d7f7a);
    S.scaffolds = (S.scaffolds || 0) + 1;
  }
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
  const trim = 0xb9a98f, trimL = 0xd8cbb0, wood = 0x6f4a2c;
  push(0, 0.24, d / 2 + 0.05, w + 0.1, 0.48, 0.12, trim);
  push(0, 0.24, -d / 2 - 0.05, w + 0.1, 0.48, 0.12, trim);
  push(w / 2 + 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(-w / 2 - 0.05, 0.24, 0, 0.12, 0.48, d + 0.1, trim);
  push(0, h - 0.14, d / 2 + 0.09, w + 0.2, 0.24, 0.2, trimL);
  push(0, h - 0.14, -d / 2 - 0.09, w + 0.2, 0.24, 0.2, trimL);
  push(w / 2 + 0.09, h - 0.14, 0, 0.2, 0.24, d + 0.2, trimL);
  push(-w / 2 - 0.09, h - 0.14, 0, 0.2, 0.24, d + 0.2, trimL);
  push(0, h + 0.16, d / 2, w, 0.32, 0.2, trimL);
  push(0, h + 0.16, -d / 2, w, 0.32, 0.2, trimL);
  push(w / 2, h + 0.16, 0, 0.2, 0.32, d, trimL);
  push(-w / 2, h + 0.16, 0, 0.2, 0.32, d, trimL);
  const ly = h > 4.2 ? 2.6 : Math.min(1.9, Math.max(1.3, h * 0.55));
  const nWin = Math.max(1, Math.min(3, Math.floor(w / 4.5)));
  const nWinX = Math.max(1, Math.min(2, Math.floor(d / 5)));
  for (let i = 0; i < nWin; i++) {
    const lx = -w / 2 + (w / (nWin + 1)) * (i + 1);
    for (const sz of [1, -1]) {
      push(lx, ly, sz * (d / 2 + 0.03), 1.0, 1.0, 0.06, 0xffffff, 'gwin');
      push(lx, ly - 0.56, sz * (d / 2 + 0.05), 1.26, 0.1, 0.14, trimL);
      push(lx, ly + 0.56, sz * (d / 2 + 0.05), 1.26, 0.12, 0.14, trimL);
      push(lx - 0.56, ly, sz * (d / 2 + 0.05), 0.12, 1.12, 0.14, trim);
      push(lx + 0.56, ly, sz * (d / 2 + 0.05), 0.12, 1.12, 0.14, trim);
    }
  }
  for (let i = 0; i < nWinX; i++) {
    const lz = -d / 2 + (d / (nWinX + 1)) * (i + 1);
    for (const sx of [1, -1]) {
      push(sx * (w / 2 + 0.03), ly, lz, 0.06, 1.0, 1.0, 0xffffff, 'gwin');
      push(sx * (w / 2 + 0.05), ly - 0.56, lz, 0.14, 0.1, 1.26, trimL);
      push(sx * (w / 2 + 0.05), ly + 0.56, lz, 0.14, 0.12, 1.26, trimL);
    }
  }
  // الباب على الوش اللي قدامه أوسع مساحة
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
  return 1;
}

function dressTown(ctx, out) {
  const list = (ctx.townHouses && ctx.townHouses.length)
    ? ctx.townHouses.slice()
    : (ctx.boxes || []).filter(b => (b.h || 0) >= 2.6 && (b.w || 0) >= 6 && (b.d || 0) >= 6)
        .sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z)).slice(0, 5);
  S.townSpots = list;
  const done = new Set(list.map(b => b.x + '|' + b.z));
  let facades = 0;
  const targets = (ctx.townFacades && ctx.townFacades.length)
    ? ctx.townFacades
    : (ctx.boxes || []).filter(b => !done.has(b.x + '|' + b.z) && (b.w || 0) >= 4 && (b.d || 0) >= 4 && (b.h || 0) >= 2.2 && b.k !== 'wood' && !b.townWall);
  for (const b of targets) {
    if ((b.w || 0) < 4 || (b.d || 0) < 4 || (b.h || 0) < 2.2) continue;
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
    townShell(ctx, out, b, k);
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
  if (!all.length) { S.info = { buildings: 0, townDressed }; return; }

  const geo = new THREE.BoxGeometry(1, 1, 1);
  const wallMat = new THREE.MeshLambertMaterial({ map: tex(wallCanvas(), 6, 3), emissive: 0x6a5c4a, emissiveIntensity: 1.15 });
  const slabMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 4, 4), emissive: 0x504a40, emissiveIntensity: 1 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
  const doorMat = new THREE.MeshLambertMaterial({ color: 0x8a5f36, emissive: 0x2a1a0c, emissiveIntensity: 1 });
  const crateMat = new THREE.MeshLambertMaterial({ color: 0xa4783f, emissive: 0x2b1d0c, emissiveIntensity: 1 });
  const glassMat = new THREE.MeshLambertMaterial({ color: 0xbfe2ee, transparent: true, opacity: 0.32, emissive: 0x203038, emissiveIntensity: 1 });
  const trimMat = new THREE.MeshLambertMaterial({ map: tex(slabCanvas(), 3, 3), emissive: 0x4e4a44, emissiveIntensity: 1 });
  const tileMat = new THREE.MeshLambertMaterial({ map: tex(tileCanvas(), 6, 4), emissive: 0x6e6a62, emissiveIntensity: 1.2 });
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x6f4a2c, emissive: 0x241708, emissiveIntensity: 1 });
  const gwinMat = new THREE.MeshLambertMaterial({ color: 0x39434f, emissive: 0x232b34, emissiveIntensity: 1 });
  const ld = new THREE.TextureLoader();
  const swap = (mat, url, rx, ry) => { try { ld.load(url, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; mat.map = t; mat.needsUpdate = true; }, undefined, () => { }); } catch (e) { } };
  swap(wallMat, 'assets/env/tex/tex_brick.jpg', 6, 3);
  swap(slabMat, 'assets/env/tex/tex_concrete_worn.jpg', 6, 6);
  swap(trimMat, 'assets/env/tex/tex_pavement.jpg', 3, 3);
  swap(tileMat, 'assets/env/tex/tex_pavement.jpg', 6, 4);
  swap(woodMat, 'assets/env/tex/tex_wood_dark.jpg', 1, 1);

  const wallsArr = all.filter(p => (p.mat === 'wall' || p.mat === 'frame' || p.mat === 'furn') && !p.noVisual);
  const slabsArr = all.filter(p => p.mat === 'slab');
  const trimArr = all.filter(p => p.mat === 'trim' && !p.noVisual);
  const tileArr = all.filter(p => p.mat === 'tile');
  const woodArr = all.filter(p => p.mat === 'wood' && !p.noVisual);
  const gwinArr = all.filter(p => p.mat === 'gwin');
  const lampsArr = all.filter(p => p.mat === 'lamp');
  const cratesArr = all.filter(p => p.mat === 'crate');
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
      if (im.setColorAt) im.setColorAt(i, new THREE.Color(0xc08150).lerp(new THREE.Color(p.c), 0.35));
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    /* الكرة من الجيومتري حول الأصل — تتحدث بعد ما المصفوفات تتكتب */
    if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
    return im;
  };
  const imW = make(wallsArr, wallMat);
  const imS = make(slabsArr, slabMat);
  const imL = make(lampsArr, lampMat);
  const imC = make(cratesArr, crateMat);
  if (imC) imC.userData.kind = 'wood';
  const imT = make(trimArr, trimMat);
  const imTi = make(tileArr, tileMat);
  const imWd = make(woodArr, woodMat);
  const imGw = make(gwinArr, gwinMat);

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
  const imG = make(glassParts, glassMat);
  if (imG) { imG.userData.kind = 'glass'; }

  const root = new THREE.Group();
  for (const im of [imW, imS, imL, imC, imG, imT, imTi, imWd, imGw]) if (im) { root.add(im); if (ctx.worldMeshes) ctx.worldMeshes.push(im); }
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
  window.__FLOORS = floors;

  // الأبواب
  buildDoors(ctx, placed, doorMat);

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

  S.baseBoxes = ctx.boxes.length - boxes;
  S.spots = placed;
  S.info = {
    buildings: placed.length, parts: all.length, boxes, floors: floors.length,
    doors: S.doors.length, breakables: S.breaks.length, windows: glassParts.length,
    townDressed,
    scaffolds: S.scaffolds || 0,
    facades: S.facades || 0,
    townStairs: S.townStairs || 0,
    townFurnished: S.townProps || 0,
    stairYs: S.stairYs || [],
    townParts: all.filter(p => p.townWall || p.townProp).length,
    dressedSpots: (S.townSpots || []).map(b => ({ x: b.x, z: b.z, w: b.w, d: b.d, h: b.h, r: b.r || 0, face: b.face })),
    variants: placed.reduce((m, sp) => { const k = (sp.v || VARIANTS[0]).id; m[k] = (m[k] || 0) + 1; return m; }, {}),
    drawCalls: (imW ? 1 : 0) + (imS ? 1 : 0) + (imL ? 1 : 0) + (imC ? 1 : 0) + (imG ? 1 : 0),
    spots: placed.map(b => ({ id: b.id, x: +b.x.toFixed(1), z: +b.z.toFixed(1), near: b.near }))
  };
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.boxes && ctx.boxes.length > 8 && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

function teardown() {
  if (S.root && S.root.parent) S.root.parent.remove(S.root);
  for (const d of S.doors) { if (d.mesh && d.mesh.parent) d.mesh.parent.remove(d.mesh); }
  S.doors.length = 0; S.breaks.length = 0;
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
      if (dist < 3.2) want = 1;
    }
    d.open += (want - d.open) * Math.min(1, dt * 6);
    const ang = d.open * 1.55 * (d.kind === 'front' ? 1 : -1);
    d.mesh.rotation.y = d.baseRy + ang;
  }
}

register('interiors', {
  init(ctx) {
    S.ctx = ctx; S.built = false;
    try {
      on(EV.SHOT, onShot);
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
    if (ctx.boxes.length < S.baseBoxes) teardown();
    tickDoors(dt || 0.016);
  },
});

// بوابة تشخيص للاختبار
window.__INTER = {
  info: () => S.info,
  spots: () => S.spots.map(b => ({ id: b.id, x: b.x, z: b.z, ry: b.ry })),
  roofStairs: () => (S.roofStairTops || []).slice(),
  stairRises: () => (S.stairRises || []).slice(),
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
