/* =============================================================================
   descent.js — النزول: الطيارة، القفز، السقوط الحر، المظلة، الهبوط.
   -----------------------------------------------------------------------------
   وحدة مستقلة: register('descent', {init, update}). مش بتلمس أي ملف تاني.
   المرجع: ببجي.

   اللي بتقراه من ctx: scene, camera, P, keys, boxes (اختياري), toast (اختياري)

   اللي بتعمله:
     • مسار طيارة مستقيم بيقطع الخريطة (زاوية + إزاحة عشوائية كل ماتش).
     • وانت جوّه الطيارة تقدر تزحزح مكانك: قدّام/ورا على المسار (تنزل بدري أو
       متأخر) ويمين/شمال (تنزل على جنب) — نقطة القفز بتتحرك على الخريطة.
     • الطيارة ظاهرة على خريطة النزول (لوحة الميني ماب) مع مسارها ونقطة القفز،
       وبتفضل طايرة بعيد بعد ما تقفز (زي ببجي) لحد ما تخرج من الخريطة.
     • القفز بمزاجك في أي لحظة، والطيارة بترميك لوحدها في آخر الخط.
     • سقوط حر: الاتجاه + سرعة النزول (غوص = أسرع وأبعد، سحب = أبطأ وأقرب).
     • مظلة: فتح بدري = نزول هادي وبعيد، فتح متأخر = نزول سريع وقريب.
       زرار الفتح بيضيء لما تقرب من الأرض، وفيه فتح إجباري أخير قبل الأرض.
     • ٤ أشكال مظلة تختار منها قبل القفز (قبة / جناح / دلتا / مزدوجة)، والاختيار
       بيتحفظ على الجهاز. اللون من الاقتصاد لو موجود (__ECO.chutePaint).
     • الهبوط على سطح مبنى أو على الأرض، وقفة قصيرة (نص ثانية) قبل ما تجري.

   اللي مش بتعمله: مش بتضرب ولا بتقتل ولا بتلمس الأوضاع. لو الوحدة اتشالت،
   اللعبة بترجع للسبون القديم بالحرف (كل حاجة جوه try/guard).
   ========================================================================== */
import * as THREE from 'three';
import { register, EV, on, emit } from '../shared.js';

const STORE = 'maydan_maps_v1';
const SHAPE_KEY = 'maydan_chute_shape_v1';
const AR = '٠١٢٣٤٥٦٧٨٩';
const ad = n => String(n).replace(/\d/g, d => AR[+d]);
const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------ أرقام اللعب ------------------------------ */
const ALT = 320;          // ارتفاع الطيارة (م)
const PLANE_SPD = 62;     // سرعة الطيارة (م/ث) — بتقطع خريطة ٢٥٠م في ~١١ ثانية
const DROP_AT = 0.97;     // الطيارة بترمي في آخر الخط
const CHUTE_NEAR = 130;   // تحت الرقم ده زرار الفتح بيضيء («دلوقتي»)
const CHUTE_SAFE = 34;    // فتح إجباري أخير قبل الأرض (لو اللاعب مفتحش)
const EYE = 1.7;          // ارتفاع العين (زي player.js)
const FALL_FAST = 58;     // أقصى سرعة سقوط (غوص)
const FALL_IDLE = 30;
const FALL_SLOW = 17;
const GLIDE = 6.2;        // نزول المظلة (م/ث)
const GLIDE_FAST = 9.6;
const GLIDE_H = 9;        // مسافة قدّام على المظلة (م/ث)
const GLIDE_H_FAST = 13.6;
const LAND_LOCK = 0.45;   // ثانية قفل بعد ملامسة الأرض
const PLANE_CINE = 1.6;   // مدة مشهد جوه الطيارة
const STEP_UP = 0.45;
const SHIFT_A = 70;       // أقصى إزاحة قدّام/ورا على المسار (م)
const SHIFT_S = 90;       // أقصى إزاحة يمين/شمال (م)
const SHIFT_SPD = 60;     // سرعة الزحزحة جوّه الطيارة (م/ث)

const CHUTE_COLORS = [0xff7a1a, 0xffd21e, 0x25c2ff, 0xff2f5e, 0x3ddc84];

/* ------------------------------ أشكال المظلة ------------------------------ */
// span = عرض الكانوبي بالمتر (بيتطبع في التقرير وفي واجهة الاختيار)
const SHAPES = [
  { id: 'dome', name: 'قبة', span: 8.2 },
  { id: 'wing', name: 'جناح', span: 8.3 },
  { id: 'delta', name: 'دلتا', span: 9.2 },
  { id: 'twin', name: 'مزدوجة', span: 8.8 },
];

function canopyMat(color, glow) {
  // الكانوبي بيلمع من جوّه شوية (زي القماش المضيّء) — من غير كده الجهة البعيدة
  // عن الشمس بتطلع بنّي غامق ومش بيتعرف شكلها
  const c = new THREE.Color(color).multiplyScalar(glow == null ? 0.55 : glow);
  return new THREE.MeshLambertMaterial({ color: color, side: THREE.DoubleSide, emissive: c, emissiveIntensity: 1 });
}

// حواف الكانوبي: خطوط من الحافة لأسفل نقطة التعلق
function addRisers(g, radius, yTop, n) {
  const lineMat = new THREE.LineBasicMaterial({ color: 0x2b2b2b });
  const count = n || 6;
  for (let i = 0; i < count; i++) {
    const a = i / count * Math.PI * 2;
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(Math.cos(a) * radius, yTop, Math.sin(a) * radius),
      new THREE.Vector3(0, -4.6, 0)
    ]);
    g.add(new THREE.Line(geo, lineMat));
  }
}

// ١) قبة — نص كورة + شريط أبيض + حافة
function buildDome(color) {
  const g = new THREE.Group();
  const R = 4.1, CUT = Math.PI * 0.44;
  const rimY = R * Math.cos(CUT);
  const can = new THREE.Mesh(new THREE.SphereGeometry(R, 22, 9, 0, Math.PI * 2, 0, CUT), canopyMat(color));
  can.position.y = -rimY;
  g.add(can);
  const band = new THREE.Mesh(new THREE.SphereGeometry(R * 1.004, 22, 3, 0, Math.PI * 2, Math.PI * 0.09, Math.PI * 0.1), canopyMat(0xf4f4f4));
  band.position.y = -rimY;
  g.add(band);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R * Math.sin(CUT), 0.07, 5, 26), canopyMat(0xf4f4f4));
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  addRisers(g, R * Math.sin(CUT) * 0.94, 0, 6);
  g.userData.span = SHAPES[0].span;
  return g;
}

// لوح مقوّس من PlaneGeometry: شبكة مضمونة الاتجاه (مفيش مثلثات مقلوبة)،
// وبنحرّك النقط بس — النورمالز بتتحسب بعدها من الشبكة.
function panelMesh(color, w, d, segW, segD, fn, glow) {
  const geo = new THREE.PlaneGeometry(w, d, segW, segD);
  geo.rotateX(-Math.PI / 2);                 // المستوى الأفقي، النورمال لفوق
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const u = w ? (x / (w / 2)) : 0;         // -١ .. ١ على العرض
    const t = d ? (z + d / 2) / d : 0;       // ٠ .. ١ على الطول
    const p = fn(u, t, x, z);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, canopyMat(color, glow));
}

// ٢) جناح (ram-air) — شريحة مقوّسة بأطراف مايلة لورا وخلايا بيضا
const WING_HW = 4.5, WING_D = 3.4, WING_ARCH = 2.1;
const wingY = u => WING_ARCH * (1 - u * u);
function buildWing(color) {
  const g = new THREE.Group();
  g.add(panelMesh(color, WING_HW * 2, WING_D, 22, 6, (u, t, x, z) => ({ x: x, y: wingY(u), z: z + 0.55 * u * u })));
  for (const c of [-0.44, 0.44]) {
    const u0 = c - 0.09, u1 = c + 0.09;
    g.add(panelMesh(0xf4f4f4, (u1 - u0) * WING_HW, WING_D, 4, 6, (u, t, x, z) => {
      const gu = u0 + (u + 1) / 2 * (u1 - u0);
      return { x: gu * WING_HW, y: wingY(gu) + 0.035, z: z + 0.55 * gu * gu };
    }));
  }
  // طرفين مقفولين
  for (const sx of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, WING_D * 0.98), canopyMat(0x8f3a05));
    tip.position.set(sx * WING_HW, 0.02, 0.55);
    g.add(tip);
  }
  addRisers(g, WING_HW * 0.8, 0.08, 8);
  g.userData.span = SHAPES[1].span;
  return g;
}

// ٣) دلتا — مثلث مقوّس: مقدمة رفيعة وقوس عريض ورا
const D_HW = 4.5, D_LEN = 7.5, D_ARCH = 2.4;
function deltaAt(u, t) {
  const half = D_HW * Math.pow(Math.max(t, 0.04), 0.85);
  return { x: u * half, y: D_ARCH * (1 - u * u) * (0.32 + 0.68 * t), z: -D_LEN * 0.52 + t * D_LEN };
}
function buildDelta(color) {
  const g = new THREE.Group();
  g.add(panelMesh(color, 2, D_LEN, 16, 10, (u, t) => deltaAt(u, t)));
  // شريط أبيض على البريدج (نفس الانحناء)
  g.add(panelMesh(0xf4f4f4, 0.55, D_LEN, 3, 10, (u, t) => { const p = deltaAt(u * 0.061, t); return { x: p.x, y: p.y + 0.04, z: p.z }; }));
  addRisers(g, 3.5, 0.22, 6);
  g.userData.span = SHAPES[2].span;
  return g;
}

// ٤) مزدوجة — فطرتين جنب بعض بوصل بينهم
function buildTwin(color) {
  const g = new THREE.Group();
  const R = 2.5, CUT = Math.PI * 0.46;
  const rimY = R * Math.cos(CUT);
  for (const sx of [-2.05, 2.05]) {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(R, 16, 7, 0, Math.PI * 2, 0, CUT), canopyMat(color));
    lobe.position.set(sx, -rimY, 0);
    g.add(lobe);
    const band = new THREE.Mesh(new THREE.SphereGeometry(R * 1.006, 16, 3, 0, Math.PI * 2, Math.PI * 0.12, Math.PI * 0.09), canopyMat(0xf4f4f4));
    band.position.set(sx, -rimY, 0);
    g.add(band);
  }
  const bar = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 0.7), canopyMat(0xf4f4f4));
  g.add(bar);
  addRisers(g, 3.6, 0.05, 8);
  g.userData.span = SHAPES[3].span;
  return g;
}

const BUILDERS = [buildDome, buildWing, buildDelta, buildTwin];

// لون المظلة: لو الاقتصاد فيه سكن مركّب بياخده من __ECO.chutePaint()،
// وإلا (أو لو رجّع null) بيرجع للعشوائي القديم. دفاعي بالكامل.
function chuteColor(rand) {
  try {
    const eco = (typeof window !== 'undefined') ? window.__ECO : null;
    const c = eco && typeof eco.chutePaint === 'function' ? eco.chutePaint() : null;
    if (typeof c === 'number' && isFinite(c)) return c >>> 0;
    if (typeof c === 'string' && /^#?[0-9a-fA-F]{6}$/.test(c)) return parseInt(c.replace('#', ''), 16);
  } catch (e) {}
  return CHUTE_COLORS[Math.floor((rand || Math.random)() * CHUTE_COLORS.length)];
}

/* ------------------------------ الحالة ------------------------------ */
const S = {
  ctx: null, ready: false, phase: 'idle', t: 0,
  plane: null, chute: null, mark: null,
  pos: { x: 0, y: 0, z: 0 }, vel: { x: 0, z: 0, vy: 0 },
  yaw: 0, dive: 0, boost: 0, lockUntil: 0, landY: 0, dip: 0,
  root: null, info: null, log: [],
  cine: 0, ground: 0, path: null, jumps: 0,
  shift: { a: 0, s: 0 }, shape: 0, canopies: {}, planeMesh: null, chuteMesh: null, matchKey: null, dropped: false,
  ghost: 0, forced: 0,
};

/* ------------------------------ نصوص ------------------------------ */
const TXT = {
  jump: 'اقفز', chute: 'افتح المظلة', cut: 'اقفل المظلة', skip: 'تخطي المشهد',
  alt: 'الارتفاع', spd: 'السرعة', mark: 'نقطة النزول', hint: 'الأسهم: زحزح نفسك جوّه الطيارة',
  out: 'الطيارة رميتك — المظلة هتفتح لوحدها', open: 'المظلة اتفتحت', close: 'المظلة اتقفلت',
  landed: 'هبطت', roof: 'هبطت على سطح', markSet: 'نقطة النزول اتحددت',
  shift: 'إزاحة', openNow: 'افتح دلوقتي', shapes: 'شكل المظلة', forced: 'المظلة اتفتحت أوتوماتيك'
};
let TX = TXT;
function loadStrings() {
  // نصوصي في www/assets/i18n/strings_maps.json — لو مش موجودة، العربي اللي فوق
  try {
    fetch('assets/i18n/strings_maps.json').then(r => r.ok ? r.json() : null).then(j => {
      if (j && j.descent) TX = Object.assign({}, TXT, j.descent);
    }).catch(() => {});
  } catch (e) {}
}

/* ------------------------------ أدوات ------------------------------ */
function bounds(boxes) {
  let b = 0;
  for (const x of boxes || []) b = Math.max(b, Math.abs(x.x) + (x.w || 0) / 2, Math.abs(x.z) + (x.d || 0) / 2);
  return b || 125;
}

// أعلى سطح مشي تحت النقطة — نفس منطق player.js بالحرف (عشان الهبوط على سطح)
function floorAt(x, z, feet) {
  const F = (typeof window !== 'undefined' && window.__FLOORS) || [];
  let best = 0;
  for (let i = 0; i < F.length; i++) {
    const f = F[i];
    if (f.y > feet + STEP_UP) continue;
    const dx = x - f.x, dz = z - f.z, c = Math.cos(f.r || 0), s = Math.sin(f.r || 0);
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    if (lx <= (f.w || 1) / 2 + 0.25 && lz <= (f.d || 1) / 2 + 0.25 && f.y > best) best = f.y;
  }
  return best;
}

// أعلى سطح تحت جسم اللاعب — للهبوط. الفرق عن floorAt إن السطح ممكن يبقى فوق
// رجلك (وإنت نازل عليه من فوق) مش لازم تبقى على مسافة خطوة.
function surfaceBelow(x, z, feetY) {
  const F = (typeof window !== 'undefined' && window.__FLOORS) || [];
  let best = 0;
  for (let i = 0; i < F.length; i++) {
    const f = F[i];
    if (f.y > feetY + 0.06 || f.y <= best) continue;
    const dx = x - f.x, dz = z - f.z, c = Math.cos(f.r || 0), s = Math.sin(f.r || 0);
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    if (lx <= (f.w || 1) / 2 + 0.2 && lz <= (f.d || 1) / 2 + 0.2) best = f.y;
  }
  return best;
}

/* ------------------------------ مسار الطيارة ------------------------------ */
// خط عشوائي بيقطع الخريطة: زاوية عشوائية + إزاحة جانبية عشوائية.
function randomPath(bound, rand) {
  const r = rand || Math.random;
  const a = r() * Math.PI * 2;
  const dx = Math.cos(a), dz = Math.sin(a);
  const off = (r() * 0.9 - 0.45) * bound;          // إزاحة عن المركز
  const px = -dz * off, pz = dx * off;
  const R = bound * 1.35;
  const A = { x: px - dx * R, z: pz - dz * R };
  const B = { x: px + dx * R, z: pz + dz * R };
  return { a, dx, dz, off, ax: A.x, az: A.z, bx: B.x, bz: B.z, len: Math.hypot(B.x - A.x, B.z - A.z) };
}

// نقطة القفز الحالية: مكان الطيارة + إزاحة اللاعب جوّه الطيارة، مقصوصة على الخريطة
function exitPoint() {
  const p = S.plane;
  if (!p) return { x: S.pos.x, z: S.pos.z };
  const B = (S.bound || 125) * 0.94;
  const rx = -p.dz, rz = p.dx;                     // يمين اتجاه الطيران
  const x = p.x + p.dx * S.shift.a + rx * S.shift.s;
  const z = p.z + p.dz * S.shift.a + rz * S.shift.s;
  return { x: clamp(x, -B, B), z: clamp(z, -B, B) };
}

/* ------------------------------ مشهد الطيارة ------------------------------ */
// ملاحظة أداء مقاسة: جوّه الطيارة الرسم بيبقى ٦٨ نداء مقابل ٢٤٨ على الأرض.
// ده مقصود ومش باج: من ارتفاع ٣٢٠م الكاميرا مش شايفة غير الكابينة، فالـfrustum
// (مع الضباب) بيقص الخريطة كلها. لو حد شاف الرقم ده بعدين، دي السبب.
function planeMesh() {
  if (S.planeMesh) return S.planeMesh;
  const g = new THREE.Group();
  // ألوان: مش رمادي موحّد — بدن كريمي، أرضية خشبية، كراسي كحلي، نوافذ سماوي
  const shell = new THREE.MeshLambertMaterial({ color: 0xcfc8b8, side: THREE.DoubleSide, emissive: 0x3a3630, emissiveIntensity: 1 });
  const skin = new THREE.MeshLambertMaterial({ color: 0xb8b1a2, side: THREE.DoubleSide, emissive: 0x2c2a24, emissiveIntensity: 1 });
  const dark = new THREE.MeshLambertMaterial({ color: 0x4a4d55, emissive: 0x16181a, emissiveIntensity: 1 });
  const floorMat = new THREE.MeshLambertMaterial({ color: 0x6b5b47, emissive: 0x1d1811, emissiveIntensity: 1 });
  const aisleMat = new THREE.MeshLambertMaterial({ color: 0x4a3f31, emissive: 0x15120d, emissiveIntensity: 1 });
  const seatMat = new THREE.MeshLambertMaterial({ color: 0x2f3d5c, emissive: 0x121a2b, emissiveIntensity: 1 });
  const seatTopMat = new THREE.MeshLambertMaterial({ color: 0x4a5f88, emissive: 0x1a2434, emissiveIntensity: 1 });
  const winMat = new THREE.MeshBasicMaterial({ color: 0xcfe6ff, side: THREE.DoubleSide });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe9b8 });
  const dummy = new THREE.Object3D();

  // بدن مفتوح من الآخرين — الكاميرا جوّه الكابينة
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 15, 20, 1, true), shell);
  body.rotation.x = Math.PI / 2; g.add(body);
  // أجنحة وذيل — تحت مستوى العين وبرّه الكابينة (كانوا بيقطعوا المشهد من جوّه)
  const wing = new THREE.Mesh(new THREE.BoxGeometry(26, 0.5, 3.4), skin);
  wing.position.set(0, -1.25, 0.4); g.add(wing);
  const tailW = new THREE.Mesh(new THREE.BoxGeometry(9, 0.35, 1.8), skin);
  tailW.position.set(0, 0.2, 8.4); g.add(tailW);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 2.2), skin);
  fin.position.set(0, 1.6, 8.4); g.add(fin);
  // محركات (InstancedMesh واحد = نداء رسم واحد)
  const eng = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.62, 0.62, 3.4, 10), dark, 4);
  let ei = 0;
  for (const sx of [-6.4, -3.4, 3.4, 6.4]) {
    dummy.position.set(sx, -0.2, 0.6); dummy.rotation.set(Math.PI / 2, 0, 0); dummy.updateMatrix();
    eng.setMatrixAt(ei++, dummy.matrix);
  }
  eng.instanceMatrix.needsUpdate = true; eng.computeBoundingSphere(); g.add(eng);
  // أرضية + ممر + سقف
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 14.6), floorMat);
  floor.position.y = -1.35; g.add(floor);
  const aisle = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 14.2), aisleMat);
  aisle.position.set(0, -1.28, 0); g.add(aisle);
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 14.6), skin);
  ceil.position.y = 1.62; g.add(ceil);
  for (const sx of [-0.55, 0.55]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 12.6), lampMat);
    strip.position.set(sx, 1.56, 0); g.add(strip);
  }
  // نوافذ جانبية (InstancedMesh واحد)
  const wins = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.82, 0.52), winMat, 12);
  let wi = 0;
  for (let i = 0; i < 6; i++) for (const sx of [-2.24, 2.24]) {
    dummy.position.set(sx, 0.36, -5.4 + i * 2.15);
    dummy.rotation.set(0, sx > 0 ? -Math.PI / 2 : Math.PI / 2, 0); dummy.updateMatrix();
    wins.setMatrixAt(wi++, dummy.matrix);
  }
  wins.instanceMatrix.needsUpdate = true; wins.computeBoundingSphere(); g.add(wins);
  // كراسي: قاعدة + ظهر + مسند راس (٣ InstancedMesh = ٣ نداءات لـ١٢ كرسي)
  const ROWS = 6, Z0 = -5.4, DZ = 2.15;
  const cushion = new THREE.InstancedMesh(new THREE.BoxGeometry(0.82, 0.2, 0.78), seatMat, ROWS * 2);
  const back = new THREE.InstancedMesh(new THREE.BoxGeometry(0.82, 0.95, 0.2), seatMat, ROWS * 2);
  const head = new THREE.InstancedMesh(new THREE.BoxGeometry(0.46, 0.2, 0.2), seatTopMat, ROWS * 2);
  let si = 0;
  for (let i = 0; i < ROWS; i++) for (const sx of [-1.12, 1.12]) {
    const z = Z0 + i * DZ;
    dummy.rotation.set(0, 0, 0); dummy.position.set(sx, -1.13, z); dummy.updateMatrix(); cushion.setMatrixAt(si, dummy.matrix);
    dummy.rotation.set(-0.17, 0, 0); dummy.position.set(sx, -0.68, z + 0.30); dummy.updateMatrix(); back.setMatrixAt(si, dummy.matrix);
    dummy.rotation.set(-0.17, 0, 0); dummy.position.set(sx, -0.2, z + 0.34); dummy.updateMatrix(); head.setMatrixAt(si, dummy.matrix);
    si++;
  }
  for (const im of [cushion, back, head]) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); g.add(im); }
  // حاجزين: قدّام (كابينة القيادة) وخلف (الباب) — كل واحد بباب
  for (const [z, dz] of [[-6.9, 1], [7.35, -1]]) {
    const bulk = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.6, 0.14), skin);
    bulk.position.set(0, 0.1, z); g.add(bulk);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.9, 0.06), aisleMat);
    door.position.set(-0.7, -0.25, z + 0.09 * dz); g.add(door);
    const knob = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), seatTopMat);
    knob.position.set(-0.32, -0.2, z + 0.14 * dz); g.add(knob);
  }
  // إضاءة جوّه الكابينة
  const cabin = new THREE.PointLight(0xffe0b0, 1.3, 15, 2);
  cabin.position.set(0, 0.8, 0.5); g.add(cabin);
  g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.visible = false;
  S.planeMesh = g;
  return g;
}

/* --------------------- ركاب قاعدين في الكراسي --------------------- */
// مقاسات الكراسي — نفسها المستخدمة في بناء الكابينة
const CABIN_ROWS = 6, CABIN_Z0 = -5.4, CABIN_DZ = 2.15, CABIN_X = 1.12;

// كراسي الركاب: كل الكراسي ما عدا كرسيي (آخر صف على اليمين — الكاميرا قاعدة هناك)
function passengerSeats() {
  const out = [];
  for (let i = 0; i < CABIN_ROWS; i++) for (const sx of [-CABIN_X, CABIN_X]) {
    if (i === CABIN_ROWS - 1 && sx > 0) continue;
    out.push({ x: sx, y: -1.13, z: CABIN_Z0 + i * CABIN_DZ });
  }
  return out;
}

// بياخد مجسم اللاعب الحقيقي من اللعبة (بوت من الساحة، وإلا موديل اللاعب) ويحطه قاعد
// في الكراسي الفاضية — InstancedMesh لكل جزء، فالمجسم كله بيكلّف نداءات رسم قليلة.
function seatPassengers() {
  const g = S.planeMesh;
  if (!g) return 0;
  if (S.crowd) { try { if (S.crowd.parent) S.crowd.parent.remove(S.crowd); } catch (e) {} S.crowd = null; }
  if (typeof window === 'undefined') return 0;
  let src = null, bots = 0;
  try {
    const arr = window.__BOTSOBJ ? window.__BOTSOBJ() : null;
    bots = arr ? arr.length : 0;
    if (arr && arr[0] && arr[0].m) src = arr[0].m;
  } catch (e) {}
  if (!src) { try { src = window.__PMODEL ? window.__PMODEL() : null; } catch (e) {} }
  // مفيش بوت ولا موديل لاعب؟ نبني مجسم من نفس موديل اللعبة (character.js) ونستخدمه
  if (!src) {
    try {
      const C = window.__CHARS;
      if (C && C.make && (!C.ready || C.ready())) {
        src = C.make(0, { height: 1.75 });
        if (src) { try { C.forget(src); } catch (e) {} S.crowdOwn = true; }
      }
    } catch (e) {}
  }
  if (!src || !src.isObject3D) return 0;
  src.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(src.matrixWorld).invert();
  const parts = [];
  src.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    parts.push({ geo: o.geometry, mat: o.material, rel: new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld) });
  });
  if (!parts.length) return 0;
  const seats = passengerSeats();
  // الكراسي تعكس عدد البوتات: لو العدد معروف نملا قدّه، ولو مش معروف نملا الكراسي كلها
  const fill = bots > 0 ? Math.min(seats.length, bots) : seats.length;
  if (fill <= 0) return 0;
  const root = new THREE.Group();
  const M = new THREE.Matrix4(), T = new THREE.Matrix4(), R = new THREE.Matrix4();
  for (const p of parts) {
    const im = new THREE.InstancedMesh(p.geo, p.mat, fill);
    for (let i = 0; i < fill; i++) {
      const st = seats[i];
      // القعود: انزل المجسم لحد ما الحوض يبقى على القاعدة، ورا شوية، وميّل لورا
      T.makeTranslation(st.x, st.y - 0.52, st.z + 0.18);
      R.makeRotationY(Math.PI);
      M.multiplyMatrices(T, R);
      M.multiply(new THREE.Matrix4().makeRotationX(-0.14));
      M.multiply(p.rel);
      im.setMatrixAt(i, M);
    }
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    root.add(im);
  }
  root.name = 'descent-crowd';
  g.add(root);
  S.crowd = root;
  S.crowdN = fill;
  return fill;
}

/* ------------------------------ المظلة ------------------------------ */
function canopyFor(i, color) {
  const idx = clamp(i | 0, 0, SHAPES.length - 1);
  const key = idx + ':' + color;
  if (!S.canopies[key]) {
    const g = BUILDERS[idx](color);
    g.visible = false;
    g.userData.shape = idx;
    S.canopies[key] = g;
    if (S.ctx && S.ctx.scene) S.ctx.scene.add(g);
  }
  return S.canopies[key];
}

// بتظهر كانوبي واحد بس — الشكل المختار
function showCanopy(on) {
  const color = (S.chute && S.chute.color) || CHUTE_COLORS[0];
  const g = canopyFor(S.shape, color);
  for (const k in S.canopies) S.canopies[k].visible = false;
  if (g) { g.visible = !!on; if (on) S.chuteMesh = g; }
  return g;
}

function setShape(i, quiet) {
  const idx = clamp(i | 0, 0, SHAPES.length - 1);
  S.shape = idx;
  try { localStorage.setItem(SHAPE_KEY, String(idx)); } catch (e) {}
  if (S.chute) showCanopy(!!S.chute.open && (S.phase === 'chute'));
  refreshShapes();
  if (!quiet) say(TX.shapes + ': ' + SHAPES[idx].name);
  return SHAPES[idx].id;
}

function loadShape() {
  try {
    const v = parseInt(localStorage.getItem(SHAPE_KEY) || '0', 10);
    if (isFinite(v)) S.shape = clamp(v, 0, SHAPES.length - 1);
  } catch (e) {}
}

/* ------------------------------ الواجهة ------------------------------ */
const CSS = `
#mqd{position:fixed;left:0;top:0;right:0;bottom:0;width:100%;height:100%;pointer-events:none;z-index:60;font-family:system-ui,sans-serif;direction:rtl}
/* جوّه الطيارة: اللاعب مش بيضرب ولا بيرمي — واجهة القتال بتختفي خالص */
body.descent-plane #hud,body.descent-plane #tc,body.descent-plane #gren_btn,body.descent-plane #gren_chip,
body.descent-plane #sq-root,body.descent-plane #vehud,body.descent-plane #li-root,body.descent-plane #eco-chip,
body.descent-plane #modes-pickbtn,body.descent-plane #ph{display:none!important}
#mqd .box{position:absolute;pointer-events:auto;background:#0b1016cc;border:1px solid #ffffff2e;border-radius:14px;color:#fff;backdrop-filter:blur(3px)}
#mqd-hud{left:50%;transform:translateX(-50%);bottom:25vmin;top:auto;right:auto;min-width:0;max-width:70vmin;padding:1vmin 1.8vmin;font:600 2vmin/1.4 system-ui;display:none;white-space:nowrap;text-align:center;line-height:1.45}
#mqd-hud b{color:#ffd21e;font-weight:800}
#mqd-btns{position:absolute;left:50%;transform:translateX(-50%);top:auto;bottom:16vmin;display:none;gap:1.6vmin;background:none;border:none}
#mqd-btns button{pointer-events:auto;font:800 2.6vmin/1 system-ui;color:#08120a;background:#ffd21e;border:none;border-radius:16px;padding:2vmin 3.4vmin;box-shadow:0 6px 18px #0008}
#mqd-btns button.ghost{background:#ffffff22;color:#fff;font-weight:700;font-size:2.1vmin;padding:1.6vmin 2.4vmin}
#mqd-btns button.now{background:#3ddc84;box-shadow:0 0 0 0 #3ddc84cc;animation:mqdPulse 1s infinite}
@keyframes mqdPulse{0%{box-shadow:0 0 0 0 #3ddc84aa}70%{box-shadow:0 0 0 2.4vmin #3ddc8400}100%{box-shadow:0 0 0 0 #3ddc8400}}
#mqd-map{left:2.4vmin;top:12vmin;width:26vmin;height:26vmin;padding:.6vmin;display:none}
#mqd-map canvas{width:100%;height:100%;border-radius:10px;display:block}
#mqd-map .cap{font:600 1.6vmin/1.4 system-ui;text-align:center;opacity:.85;margin-top:.4vmin}
#mqd-shapes{left:50%;transform:translateX(-50%);top:3vmin;display:none;align-items:flex-start;gap:1.2vmin;background:none;border:none;padding:0;width:max-content}
#mqd-shapes .shp{flex:0 0 auto;width:16vmin;height:12vmin;justify-content:center;box-sizing:border-box;pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:.5vmin;padding:1vmin 1.5vmin;border-radius:12px;background:#0b1016cc;border:1px solid #ffffff2e;color:#fff;font:700 1.8vmin/1 system-ui}
#mqd-shapes .shp svg{display:block;flex:0 0 auto;width:10vmin;height:6.4vmin;fill:#c9d2db}
#mqd-shapes .shp.on svg{fill:#ffd21e}
#mqd-shapes .shp.on{border-color:#ffd21e;box-shadow:0 0 0 2px #ffd21e66;background:#2a2410ee}
#mqd-shapes .cap{position:absolute;top:-2.6vmin;right:0;font:700 1.5vmin/1 system-ui;opacity:.9}
`;

const el = id => (typeof document !== 'undefined' && document.getElementById) ? document.getElementById(id) : null;

// أيقونة الشكل في لوحة الاختيار — SVG مش كانفس: بيتحجّم مع الأب، ومفيش
// مشاكل دقة الجهاز أو رسم على كانفس مخفي (الكانفس كان بيطلع فاضي في الصفحة الحية).
const ICONS = [
  'M4 40 A31 31 0 0 1 66 40 Z',
  'M6 20 Q35 46 64 20 L64 29 Q35 52 6 29 Z',
  'M35 8 L64 37 L6 37 Z',
  'M3 37 A15 15 0 0 1 33 37 Z M37 37 A15 15 0 0 1 67 37 Z',
];
function iconSvg(i) {
  return '<svg viewBox="0 0 70 46" aria-hidden="true"><path d="' + ICONS[i] + '"/></svg>';
}

function dom() {
  if (typeof document === 'undefined' || !document.body || !document.createElement) return null;
  try {
    if (el('mqd')) return el('mqd');
    if (document.head && document.head.appendChild) {
      const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    }
    const root = document.createElement('div'); root.id = 'mqd';
    let shp = '';
    for (let i = 0; i < SHAPES.length; i++) shp += '<button class="shp" data-i="' + i + '">' + iconSvg(i) + '<span>' + SHAPES[i].name + '</span></button>';
    root.innerHTML = `
    <div id="mqd-hud" class="box"></div>
    <div id="mqd-map" class="box"><canvas width="220" height="220"></canvas><div class="cap"></div></div>
    <div id="mqd-shapes" class="box"><div class="cap"></div>${shp}</div>
    <div id="mqd-btns"><button id="mqd-main"></button><button id="mqd-alt" class="ghost"></button><button id="mqd-skip" class="ghost"></button></div>`;
    document.body.appendChild(root);
    const stop = e => { if (e && e.stopPropagation) e.stopPropagation(); };
    const bind = (id, fn) => {
      const e = el(id);
      if (!e || !e.addEventListener) return;
      e.addEventListener('pointerdown', stop);
      e.addEventListener('touchstart', stop, { passive: true });
      e.addEventListener('click', ev => { stop(ev); fn(); });
    };
    bind('mqd-main', mainAction); bind('mqd-alt', altAction); bind('mqd-skip', skipCine);
    const cv = el('mqd-map') && el('mqd-map').querySelector ? el('mqd-map').querySelector('canvas') : null;
    if (cv && cv.addEventListener) cv.addEventListener('pointerdown', e => { stop(e); pickMark(e, cv); });
    // أزرار أشكال المظلة
    const box = el('mqd-shapes');
    const cap = box && box.querySelector ? box.querySelector('.cap') : null;
    if (cap) cap.textContent = TX.shapes;
    const btns = box && box.querySelectorAll ? box.querySelectorAll('.shp') : [];
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      if (b.addEventListener) {
        b.addEventListener('pointerdown', stop);
        b.addEventListener('touchstart', stop, { passive: true });
        b.addEventListener('click', ev => { stop(ev); setShape(i); });
      }
    }
    refreshShapes();
    return root;
  } catch (e) { return null; }
}

function refreshShapes() {
  const box = el('mqd-shapes');
  if (!box || !box.querySelectorAll) return;
  const btns = box.querySelectorAll('.shp');
  for (let i = 0; i < btns.length; i++) {
    const on = i === S.shape;
    if (btns[i].classList) { if (on) btns[i].classList.add('on'); else btns[i].classList.remove('on'); }
  }
}

function show(id, on) {
  const e = el(id);
  if (e && e.style) e.style.display = on ? (id === 'mqd-btns' || id === 'mqd-shapes' ? 'flex' : 'block') : 'none';
}
function setText(id, s) {
  const e = el(id);
  if (e && e.textContent !== s) e.textContent = s;
}

function drawMap() {
  const m = el('mqd-map');
  const cv = m && m.querySelector ? m.querySelector('canvas') : null;
  if (!cv || !cv.getContext || !S.path) return;
  const g = cv.getContext('2d'), N = cv.width, B = S.bound || 125;
  const tx = x => N / 2 + (x / B) * (N / 2 - 6);
  const tz = z => N / 2 + (z / B) * (N / 2 - 6);
  g.clearRect(0, 0, N, N);
  g.fillStyle = '#c9b48a'; g.fillRect(0, 0, N, N);
  g.strokeStyle = '#8a7a58'; g.lineWidth = 2; g.strokeRect(2, 2, N - 4, N - 4);
  // خط الطيارة
  g.strokeStyle = '#1b1b1b'; g.lineWidth = 3; g.setLineDash([7, 6]);
  g.beginPath(); g.moveTo(tx(S.path.ax), tz(S.path.az)); g.lineTo(tx(S.path.bx), tz(S.path.bz)); g.stroke();
  g.setLineDash([]);
  // الطيارة (سهم في اتجاه المسار) + نقطة القفز الحالية
  if (S.plane) {
    const px = tx(S.plane.x), pz = tz(S.plane.z);
    const ex = exitPoint();
    g.strokeStyle = '#0a7'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(px, pz); g.lineTo(tx(ex.x), tz(ex.z)); g.stroke();
    g.fillStyle = '#e33';
    g.save(); g.translate(px, pz); g.rotate(Math.atan2(S.path.dz, S.path.dx));
    g.beginPath(); g.moveTo(7, 0); g.lineTo(-5, 5); g.lineTo(-5, -5); g.closePath(); g.fill();
    g.restore();
    // نقطة القفز
    g.strokeStyle = '#0a7'; g.lineWidth = 3;
    g.beginPath(); g.arc(tx(ex.x), tz(ex.z), 6, 0, 6.29); g.stroke();
    g.beginPath(); g.moveTo(tx(ex.x) - 9, tz(ex.z)); g.lineTo(tx(ex.x) + 9, tz(ex.z));
    g.moveTo(tx(ex.x), tz(ex.z) - 9); g.lineTo(tx(ex.x), tz(ex.z) + 9); g.stroke();
  }
  // نقطة النزول اللي اللاعب حددها على الخريطة
  if (S.mark) {
    g.strokeStyle = '#fff'; g.lineWidth = 2;
    g.beginPath(); g.arc(tx(S.mark.x), tz(S.mark.z), 4, 0, 6.29); g.stroke();
  }
  const cap = m.querySelector ? m.querySelector('.cap') : null;
  if (cap && S.plane) cap.textContent = TX.mark + ': ' + ad(Math.round(S.plane.k * 100)) + '%';
}

function pickMark(e, cv) {
  const r = cv.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width * cv.width;
  const pz = (e.clientY - r.top) / r.height * cv.height;
  const B = S.bound || 125, N = cv.width;
  S.mark = { x: (px - N / 2) / (N / 2 - 6) * B, z: (pz - N / 2) / (N / 2 - 6) * B };
  try { localStorage.setItem(STORE + '_mark', JSON.stringify(S.mark)); } catch (err) {}
  say(TX.markSet);
  drawMap();
}

let toastAt = 0;
function say(msg) {
  const ctx = S.ctx;
  if (!ctx) return;
  try { if (ctx.toast) ctx.toast(msg, 1600); } catch (e) {}
}

/* ------------------------------ الأزرار ------------------------------ */
function mainAction() {
  if (S.phase === 'plane') jumpOut();
  else if (S.phase === 'freefall') openChute();
  else if (S.phase === 'chute') closeChute();
}
function altAction() {
  if (S.phase === 'plane') skipCine();
  else if (S.phase === 'chute') closeChute();
}
function skipCine() {
  if (S.phase === 'plane' && S.cine > 0) { S.cine = 0; refreshButtons(); }
}

/* ------------------------------ دورة الحياة ------------------------------ */
export function start(opts) {
  opts = opts || {};
  const ctx = S.ctx;
  if (!ctx || !ctx.P) return false;
  // نزول واحد في الماتش (زي ببجي): نفس الماتش (نفس الـseed) وبعد ما نزلنا = مفيش طيارة تانية
  const key = (opts.seed != null) ? String(opts.seed) : '';
  if (key && S.matchKey === key && S.dropped) { push('drop refused: already dropped this match'); return false; }
  if (key) S.matchKey = key;
  const B = S.bound = bounds(ctx.boxes);
  const ALT0 = opts.alt > 0 ? +opts.alt : ALT;
  const seed = opts.seed != null ? opts.seed : Math.floor(Math.random() * 1e9);
  let s = seed >>> 0 || 1;
  const rand = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  S.path = randomPath(B, rand);
  S.phase = 'plane'; S.t = 0; S.cine = PLANE_CINE; S.dive = 0; S.boost = 0;
  S.lockUntil = 0; S.dip = 0; S.jumps = 0; S.landY = 0; S.ghost = 0; S.forced = 0;
  S.shift = { a: 0, s: 0 };
  S.plane = {
    x: S.path.ax, z: S.path.az, y: ALT0, yaw: Math.atan2(S.path.dx, S.path.dz),
    dx: S.path.dx, dz: S.path.dz, k: 0, len: S.path.len
  };
  S.plane.y0 = ALT0;
  S.pos = { x: S.plane.x, y: ALT0, z: S.plane.z };
  S.vel = { x: 0, z: 0, vy: 0 };
  // اللاعب بيركب الطيارة فورًا (مكان وارتفاع)، من غير ما نستنى أول فريم
  if (ctx.P) { ctx.P.x = S.pos.x; ctx.P.z = S.pos.z; ctx.P.y = ALT0 + EYE; ctx.P.grounded = 0; ctx.P.vy = 0; }
  S.chute = { open: false, color: chuteColor(rand), t: 0 };
  S.chuteMesh = null;
  for (const k in S.canopies) { try { if (S.canopies[k].parent) S.canopies[k].parent.remove(S.canopies[k]); } catch (e) {} }
  S.canopies = {};
  try { const m = JSON.parse(localStorage.getItem(STORE + '_mark') || 'null'); if (m && isFinite(m.x)) S.mark = m; } catch (e) {}
  const pm = planeMesh();
  if (pm && ctx.scene && !pm.parent) ctx.scene.add(pm);
  if (pm) pm.visible = true;
  try { seatPassengers(); } catch (e) { S.crowdErr = String((e && e.message) || e); }
  canopyFor(S.shape, S.chute.color);
  showCanopy(false);
  dom(); show('mqd-hud', true); show('mqd-btns', true); show('mqd-map', true); show('mqd-shapes', true);
  drawMap();            // الخريطة بترسم أول فريم — مش مستطيل فاضي
  S.domShown = true;
  try { applyCamera(0); } catch (e) {}
  refreshButtons();
  S.ready = true;
  S.info = { seed, path: S.path, bound: B, shape: SHAPES[S.shape].id };
  push('start seed=' + seed + ' bound=' + Math.round(B) + ' shape=' + SHAPES[S.shape].id);
  return true;
}

function push(s) { S.log.push(s); if (S.log.length > 40) S.log.shift(); }

function jumpOut(auto) {
  if (S.phase !== 'plane') return false;
  S.phase = 'freefall'; S.t = 0; S.cine = 0; S.jumps++; setPlaneHud(false);
  const ex = exitPoint();
  // دفعة قدّام من سرعة الطيارة (بتبقى مسافة أطول لو قفزت بدري)
  S.vel.x = S.plane.dx * PLANE_SPD * 0.34;
  S.vel.z = S.plane.dz * PLANE_SPD * 0.34;
  S.vel.vy = -16;
  S.pos = { x: ex.x, y: S.plane.y, z: ex.z };
  show('mqd-map', false);
  say(auto ? TX.out : TX.jump);
  refreshButtons();
  push('jump y=' + Math.round(S.pos.y) + ' at ' + Math.round(ex.x) + ',' + Math.round(ex.z));
  return true;
}

function openChute(forced) {
  if (S.phase !== 'freefall' || !S.chute || S.chute.open) return false;
  S.chute.open = true; S.chute.t = 0;
  S.phase = 'chute'; S.t = 0;
  S.forced = forced ? 1 : 0;
  // الفتح بسرعة بيدي دفعة قدّام
  S.boost = clamp((-S.vel.vy - 25) / 30, 0, 1) * 1.0;
  showCanopy(true);
  say(forced ? TX.forced : TX.open);
  refreshButtons();
  push('chute open y=' + Math.round(S.pos.y) + ' boost=' + S.boost.toFixed(2) + (forced ? ' forced' : ''));
  return true;
}

function closeChute() {
  if (S.phase !== 'chute') return false;
  S.chute.open = false; S.phase = 'freefall'; S.t = 0;
  S.vel.vy = Math.max(S.vel.vy, -24);
  showCanopy(false);
  say(TX.close);
  refreshButtons();
  push('chute close y=' + Math.round(S.pos.y));
  return true;
}

function land(floorY) {
  const ctx = S.ctx;
  S.phase = 'landed'; S.t = 0;
  S.dropped = true;          // نزلنا في الماتش ده — مفيش طيارة تانية
  S.landY = floorY;
  S.lockUntil = (typeof performance !== 'undefined' ? performance.now() : Date.now()) + LAND_LOCK * 1000;
  S.dip = 1;
  showCanopy(false);
  if (ctx && ctx.P) {
    ctx.P.x = S.pos.x; ctx.P.z = S.pos.z;
    ctx.P.y = floorY + EYE;
    ctx.P.grounded = 1; ctx.P.vy = 0;
  }
  show('mqd-hud', false); show('mqd-btns', false); show('mqd-map', false); show('mqd-shapes', false);
  say(floorY > 0.2 ? TX.roof : TX.landed);
  emit('descent_land', { x: +S.pos.x.toFixed(2), z: +S.pos.z.toFixed(2), y: floorY, roof: floorY > 0.2 });
  push('land y=' + floorY.toFixed(2));
}

function refreshButtons() {
  const main = el('mqd-main'), alt = el('mqd-alt'), skip = el('mqd-skip');
  if (!main || !alt || !skip || !main.style) return;
  if (S.phase === 'plane') {
    main.textContent = TX.jump; main.style.display = '';
    alt.textContent = TX.skip; alt.style.display = S.cine > 0 ? '' : 'none';
    skip.style.display = 'none';
  } else if (S.phase === 'freefall') {
    const near = (S.pos.y - (S.ground || 0) - EYE) <= CHUTE_NEAR;
    main.textContent = near ? TX.openNow : TX.chute;
    main.style.display = '';
    if (main.classList) { if (near) main.classList.add('now'); else main.classList.remove('now'); }
    alt.style.display = 'none'; skip.style.display = 'none';
  } else if (S.phase === 'chute') {
    main.textContent = TX.cut; main.style.display = '';
    if (main.classList) main.classList.remove('now');
    alt.style.display = 'none'; skip.style.display = 'none';
  } else {
    main.style.display = 'none'; alt.style.display = 'none'; skip.style.display = 'none';
    if (main.classList) main.classList.remove('now');
  }
}

/* ------------------------------ التحديث ------------------------------ */
function keysDown(ctx) {
  const k = (ctx && ctx.keys) || {};
  return {
    f: (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0),
    r: (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0),
    space: !!(k.Space || k[' '])
  };
}

function stepPlane(dt) {
  const p = S.plane, ctx = S.ctx;
  p.k = Math.min(1, p.k + (PLANE_SPD * dt) / Math.max(1, p.len));
  p.x = S.path.ax + (S.path.bx - S.path.ax) * p.k;
  p.z = S.path.az + (S.path.bz - S.path.az) * p.k;
  // الزحزحة جوّه الطيارة: قدّام/ورا على المسار + يمين/شمال
  const k = keysDown(ctx);
  if (k.f) S.shift.a = clamp(S.shift.a + k.f * SHIFT_SPD * dt, -SHIFT_A, SHIFT_A);
  if (k.r) S.shift.s = clamp(S.shift.s + k.r * SHIFT_SPD * dt, -SHIFT_S, SHIFT_S);
  const ex = exitPoint();
  S.pos.x = ex.x; S.pos.z = ex.z; S.pos.y = p.y;
  if (ctx && ctx.P) { ctx.P.x = ex.x; ctx.P.z = ex.z; ctx.P.y = (p.y0 || ALT) + EYE; ctx.P.grounded = 0; ctx.P.vy = 0; }
  if (p.k >= DROP_AT) jumpOut(true);   // الطيارة بترميك لوحدها في آخر الخط
}

// الطيارة بتكمل طيرانها بعد القفز (زي ببجي) لحد ما تخرج من الخريطة
function stepPlaneGhost(dt) {
  const p = S.plane;
  if (!p || S.ghost >= 1) return;
  p.k = Math.min(1.6, p.k + (PLANE_SPD * dt) / Math.max(1, p.len));
  p.x = S.path.ax + (S.path.bx - S.path.ax) * p.k;
  p.z = S.path.az + (S.path.bz - S.path.az) * p.k;
  if (p.k >= 1.25) { S.ghost = 1; if (S.planeMesh) S.planeMesh.visible = false; }
}

function stepFall(dt) {
  const ctx = S.ctx, k = keysDown(ctx);
  const P = ctx.P;
  // اتجاه النظر بيحدد اتجاه الطيران
  const yaw = P ? P.yaw : S.yaw;
  S.yaw = yaw;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const rx = Math.cos(yaw), rz = -Math.sin(yaw);
  const ground = surfaceBelow(S.pos.x, S.pos.z, S.pos.y - EYE);
  S.ground = ground;
  const agl = S.pos.y - ground - EYE;

  if (S.phase === 'freefall') {
    // غوص = أسرع وأبعد، سحب = أبطأ وأقرب
    const targetVy = k.f > 0 ? -FALL_FAST : (k.f < 0 ? -FALL_SLOW : -FALL_IDLE);
    S.vel.vy += (targetVy - S.vel.vy) * Math.min(1, dt * 1.6);
    const hs = k.f > 0 ? 24 : (k.f < 0 ? 8 : 15);
    const tx = fx * hs * k.f + rx * 6 * k.r;
    const tz = fz * hs * k.f + rz * 6 * k.r;
    const decay = k.f || k.r ? 2.2 : 1.1;
    S.vel.x += ((k.f || k.r ? tx : S.vel.x * 0.35) - S.vel.x) * Math.min(1, dt * decay);
    S.vel.z += ((k.f || k.r ? tz : S.vel.z * 0.35) - S.vel.z) * Math.min(1, dt * decay);
    // الفتح الإجباري الأخير — مش الفتح العادي (ده بمزاج اللاعب)
    if (agl <= CHUTE_SAFE) openChute(true);
  } else if (S.phase === 'chute') {
    // التأرجح: قدّام = أسرع وأبعد، ورا = نزول أهدى
    const fast = k.f > 0 ? 1 : (k.f < 0 ? -0.4 : 0);
    const vy = fast > 0 ? -GLIDE_FAST : -GLIDE;
    S.vel.vy += (vy - S.vel.vy) * Math.min(1, dt * 2.4);
    const glide = (fast > 0 ? GLIDE_H_FAST : GLIDE_H) + 5 * S.boost;
    S.vel.x += (fx * glide - S.vel.x) * Math.min(1, dt * 1.5);
    S.vel.z += (fz * glide - S.vel.z) * Math.min(1, dt * 1.5);
    S.boost = Math.max(0, S.boost - dt * 0.45);
  }

  S.pos.x += S.vel.x * dt;
  S.pos.z += S.vel.z * dt;
  S.pos.y += S.vel.vy * dt;
  // مفيش طيران بره الخريطة
  const B = (S.bound || 125) * 0.98;
  if (Math.abs(S.pos.x) > B) { S.pos.x = clamp(S.pos.x, -B, B); S.vel.x *= -0.2; }
  if (Math.abs(S.pos.z) > B) { S.pos.z = clamp(S.pos.z, -B, B); S.vel.z *= -0.2; }
  if (P) {
    P.x = S.pos.x; P.z = S.pos.z; P.y = S.pos.y;
    P.grounded = 0; P.vy = 0;     // الجاذبية بتاعت player.js متلمسش النزول
  }
  // المظلة فوق الراس
  if (S.chuteMesh && S.chuteMesh.visible) {
    S.chuteMesh.position.set(S.pos.x, S.pos.y + 4.6, S.pos.z);
    S.chuteMesh.rotation.z = Math.sin((S.t || 0) * 1.7) * 0.06;
  }
  // هبوط: على أعلى سطح تحت اللاعب (سطح مبنى أو الأرض)
  let floor = surfaceBelow(S.pos.x, S.pos.z, S.pos.y - EYE + 0.05);
  // مفيش سطح معروف (بره الخريطة أو دالة رجّعت NaN)؟ أقرب أرض = مستوى الأرض
  if (!isFinite(floor) || floor < 0) floor = 0;
  if (S.pos.y - EYE <= floor + 0.02 || S.pos.y < floor + EYE - 0.5) land(floor);
}

function stepLanded(dt, now) {
  S.dropped = true;
  const ctx = S.ctx, P = ctx && ctx.P;
  S.dip = Math.max(0, S.dip - dt * 2.6);
  if (!P) return;
  if (now < S.lockUntil) {
    // قفل قصير بعد ملامسة الأرض — بنثبّت المكان لحد ما الوقت يخلص
    P.x = S.pos.x; P.z = S.pos.z; P.y = S.landY + EYE; P.grounded = 1; P.vy = 0;
  } else {
    S.phase = 'idle'; S.ready = false;
  }
}

function applyCamera(dt) {
  const ctx = S.ctx, cam = ctx && ctx.camera, P = ctx.P;
  if (!cam || !P) return;
  if (S.phase === 'plane') {
    // كاميرا جوه الطيارة، واللقطة تقدر تتخطاها
    const pm = S.planeMesh;
    const p = S.plane;
    if (pm && p) {
      pm.visible = true;
      pm.position.set(p.x, p.y, p.z);
      pm.rotation.y = p.yaw;
      pm.rotation.z = Math.sin((S.t || 0) * 0.9) * 0.03;
    }
    if (!p) return;
    const inCine = S.cine > 0;
    const yaw = p.yaw;
    const rx = -p.dz, rz = p.dx;                 // يمين الطيارة
    // جوه الكابينة: ورا شوية + إزاحة اللاعب (عشان تحس إنك بتتحرك جوّه)
    // إزاحة الكاميرا جوّه الكابينة صغيرة (٦%) — الإحساس بالزحزحة من الخريطة والـHUD،
    // مش من طلوع الكاميرا بره الطيارة
    // الكاميرا جوّه الكابينة في الحالتين (قبل كده كانت ٩.٥م ورا = برّه الطيارة،
    // فكان اللاعب بيبص على مؤخرة البدن من ورا)
    const back = inCine ? 3.8 : 4.9;
    const bx = p.x - Math.sin(yaw) * back + rx * S.shift.s * 0.06 + p.dx * S.shift.a * 0.06;
    const bz = p.z - Math.cos(yaw) * back + rz * S.shift.s * 0.06 + p.dz * S.shift.a * 0.06;
    cam.position.set(bx, p.y + 0.45, bz);
    // الميل زي الأول (-١٤/-٢٦): الميل الخفيف كان بيجيب الخريطة كلها في المخروط
    // فالرسم طلع ٩٧٩ نداء بدل ٦٨ — السما بتبان من النوافذ والفتحة القدّامية
    cam.lookAt(p.x + Math.sin(yaw) * 40, p.y - (inCine ? 14 : 26), p.z + Math.cos(yaw) * 40);
    try { cam.fov = 74; cam.updateProjectionMatrix(); } catch (e) {}
    return;
  }
  if (S.phase === 'freefall' || S.phase === 'chute') {
    // ميل بسيط للكاميرا مع السرعة (إحساس النزول)
    const sp = Math.hypot(S.vel.x, S.vel.z);
    try { cam.fov = 74 + Math.min(14, sp * 0.28 + Math.abs(S.vel.vy) * 0.12); cam.updateProjectionMatrix(); } catch (e) {}
    cam.position.y += Math.sin((S.t || 0) * 2.2) * 0.03;
    return;
  }
  if (S.dip > 0) {
    cam.position.y -= S.dip * 0.42;
  }
}

function updateHud() {
  if (S.phase === 'idle' || S.phase === 'landed') return;
  const agl = Math.max(0, Math.round(S.pos.y - (S.ground || 0) - EYE));
  const sp = Math.round(Math.hypot(S.vel.x, S.vel.z));
  let extra = '';
  if (S.phase === 'plane') {
    extra = S.cine > 0 ? '' : ' · ' + TX.hint;
    const sh = Math.round(Math.hypot(S.shift.a, S.shift.s));
    setText('mqd-hud', TX.alt + ': ' + ad(Math.round(S.pos.y - (S.ground || 0) - EYE)) + ' م · ' + TX.shift + ': ' + ad(sh) + ' م' + extra);
    return;
  }
  if (S.phase === 'chute') extra = ' · ' + ad(sp) + ' م/ث';
  if (S.phase === 'freefall' && agl <= CHUTE_NEAR) extra = ' · ' + TX.openNow;
  setText('mqd-hud', TX.alt + ': ' + ad(agl) + ' م · ' + TX.spd + ': ' + ad(Math.abs(Math.round(S.vel.vy))) + ' م/ث' + extra);
}

let prevSpace = false;

function setPlaneHud(on) {
  try {
    if (typeof document === 'undefined' || !document.body) return;
    document.body.classList.toggle('descent-plane', !!on);
  } catch (e) {}
}

export function update(dt, now) {
  // جوّه الطيارة بس: واجهة القتال (نار/قنابل/ذخيرة/غنيمة) بتختفي
  const inPlane = S.phase === 'plane';
  if (S._phud !== inPlane) { S._phud = inPlane; setPlaneHud(inPlane); }
  // بره النزول: كل لوحات descent مقفولة (مش شفافة — display:none)
  if (S.phase === 'idle' && S.domShown) {
    S.domShown = false;
    try { show('mqd-hud', false); show('mqd-btns', false); show('mqd-map', false); show('mqd-shapes', false); } catch (e) {}
  }
  if (!S.ready) return;
  const ctx = S.ctx;
  if (!ctx || !ctx.P) return;
  now = now || (typeof performance !== 'undefined' ? performance.now() : Date.now());
  dt = clamp(dt || 0.016, 0.001, 0.05);
  S.t = (S.t || 0) + dt;
  if (S.phase === 'plane') { if (S.cine > 0) { S.cine -= dt; if (S.cine <= 0) { S.cine = 0; refreshButtons(); } } stepPlane(dt); }
  else if (S.phase === 'freefall' || S.phase === 'chute') { stepFall(dt); stepPlaneGhost(dt); }
  else if (S.phase === 'landed') stepLanded(dt, now);
  if (S.phase === 'plane' || S.phase === 'freefall' || S.phase === 'chute') {
    const k = keysDown(ctx);
    if (k.space && !prevSpace) mainAction();   // ضغطة واحدة = تصرف واحد
    prevSpace = k.space;
  } else prevSpace = false;
  applyCamera(dt);
  updateHud();
  if (S.phase === 'plane') drawMap();
  else if (S.phase === 'freefall') refreshButtons();
}

/* ------------------------------ إيقاف / انتظار ------------------------------ */
export function cancel() {
  // بتلغي أي نزول شغال وترجّع اللاعب زي ما كان (HUD والطيارة والمظلة بيختفوا)
  S.phase = 'idle';
  S.ready = false;
  S.t = 0; S.cine = 0; S.dive = 0; S.boost = 0; S.jumps = 0; S.mark = null; S.path = null;
  S.plane = null; S.chute = null; S.domShown = false; S.ghost = 0; S.forced = 0;
  S.shift = { a: 0, s: 0 };
  if (S.planeMesh) S.planeMesh.visible = false;
  if (S.crowd) { try { if (S.crowd.parent) S.crowd.parent.remove(S.crowd); } catch (e) {} S.crowd = null; }
  setPlaneHud(false);
  showCanopy(false);
  try { setText('mqd-hud', ''); } catch (e) {}
  try { show('mqd-hud', false); show('mqd-btns', false); show('mqd-map', false); show('mqd-shapes', false); } catch (e) {}
  push('cancel');
  return true;
}

export function hold() {
  // انتظار: مفيش طيارة ومفيش HUD لحد ما حد ينادي start() بنفسه
  S.pendingMap = null;
  cancel();
  S.phase = 'idle';
  return true;
}

/* ------------------------------ الربط ------------------------------ */
function beginDescent(id) {
  // النزول للخرايط الكلاسيك بس (الأوضاع السريعة بتفضل سبون أرضي)
  const classic = /classic|exp_/i.test(String(id || ''));
  if (!classic) return false;
  S.bound = bounds(S.ctx && S.ctx.boxes);
  return start({});
}

register('descent', {
  init(ctx) {
    S.ctx = ctx;
    loadStrings();
    loadShape();
    // مفيش بدء تلقائي: بنسجّل الخريطة بس، والخارج (تدفق البداية) هو اللي بينادي start()
    try { on(EV.MAP_LOADED, d => { S.pendingMap = d && d.id; S.phase = S.phase === 'idle' ? 'idle' : S.phase; }); } catch (e) {}
  },
  update
});

/* ------------------------------ بوابة تشخيص/اختبار ------------------------------ */
export const __test = {
  S, start, hold, cancel, jumpOut, openChute, closeChute, land, update, setShape, exitPoint,
  randomPath, floorAt, surfaceBelow, chuteColor, canopyFor, showCanopy, SHAPES, BUILDERS,
  CHUTE_COLORS, CHUTE_NEAR, CHUTE_SAFE, ALT, EYE, LAND_LOCK, GLIDE, GLIDE_H, FALL_FAST, PLANE_SPD, DROP_AT,
  SHIFT_A, SHIFT_S, SHIFT_SPD,
  setCtx(c) { S.ctx = c; },
  state() {
    return {
      phase: S.phase, x: +S.pos.x.toFixed(2), y: +S.pos.y.toFixed(2), z: +S.pos.z.toFixed(2),
      vy: +S.vel.vy.toFixed(2), hs: +Math.hypot(S.vel.x, S.vel.z).toFixed(2),
      chute: !!(S.chute && S.chute.open), color: S.chute && S.chute.color, boost: +(S.boost || 0).toFixed(2),
      agl: +(S.pos.y - (S.ground || 0) - EYE).toFixed(2), path: S.path, jumps: S.jumps, log: S.log.slice(),
      shift: { a: +S.shift.a.toFixed(2), s: +S.shift.s.toFixed(2) },
      shape: SHAPES[S.shape].id, shapeIndex: S.shape, planeK: S.plane ? +S.plane.k.toFixed(3) : 0,
      forced: S.forced, dropped: !!S.dropped, matchKey: S.matchKey || '', crowd: S.crowdN || 0, crowdErr: S.crowdErr || '', exit: S.plane ? exitPoint() : null
    };
  },
  reset() { S.ready = false; S.phase = 'idle'; setPlaneHud(false); S.log.length = 0; S.mark = null; S.path = null; S.plane = null; S.chute = null; S.shift = { a: 0, s: 0 }; }
};

if (typeof window !== 'undefined') {
  window.__DESC = {
    state: () => __test.state(), start: (o) => start(o || {}), hold: () => hold(), cancel: () => cancel(), jump: () => jumpOut(false),
    open: () => openChute(), close: () => closeChute(), skip: () => skipCine(),
    mark: (x, z) => { S.mark = { x: +x, z: +z }; return S.mark; }, reset: () => __test.reset(),
    // بوابة تشخيص بس (مش مستخدمة في اللعب): تحط اللاعب في نقطة معيّنة في الجو
    set: (x, y, z) => { S.pos.x = +x; S.pos.y = +y; S.pos.z = +z; S.vel.x = 0; S.vel.z = 0; S.vel.vy = 0; S.ground = surfaceBelow(S.pos.x, S.pos.z, S.pos.y - EYE); if (S.ctx && S.ctx.P) { S.ctx.P.x = S.pos.x; S.ctx.P.z = S.pos.z; S.ctx.P.y = S.pos.y; } return __test.state(); },
    floors: () => ((typeof window !== 'undefined' && window.__FLOORS) || []).length,
    shapes: () => SHAPES.map((s, i) => ({ i: i, id: s.id, name: s.name, span: s.span })),
    shape: (i) => setShape(i, true),
    shift: (a, s) => { S.shift = { a: clamp(+a || 0, -SHIFT_A, SHIFT_A), s: clamp(+s || 0, -SHIFT_S, SHIFT_S) }; return __test.state(); },
    exit: () => exitPoint(),
    // تشخيص/اختبار: تقديم النزول بعدد فريمات ثابتة (مش مربوط بسرعة المتصفح)
    tick: (n, dt) => { const k = +n || 1, h = dt || 1 / 30; for (let i = 0; i < k; i++) update(h, performance.now()); return __test.state(); }
  };
}
