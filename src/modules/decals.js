// src/modules/decals.js — أثر الرصاص على الأسطح: حفرة غامقة وحواليها حلقة غبار متشققة.
//
// العقد: register('decals', { init(ctx), update(dt, now) })
// بيسمع EV.SHOT ({origin, dir, weapon, hit}) من main.js ويحط الأثر عند نقطة الاصطدام
// بزاوية سطح الحيطة (normal) اللي رجعها الـraycast.
//
// الأداء (الموبايل أولاً):
//   - مفيش تكستشر أصول: النقشتين بيتولّدوا بـcanvas مرة واحدة عند أول رصاصة.
//   - مفيش مادة لكل أثر: مادتين بس (صلب / طري) و InstancedMesh لكل واحدة = ٢ draw call مهما كان عدد الآثار.
//   - سقف ثابت لكل نوع، وأقدم أثر بيتكتب عليه (ring buffer) فمفيش تسريب ذاكرة ولا زيادة في الـdraw calls.
//
// API للاختبار: window.__DECALS = { count, clear, impact, stats }
import * as THREE from 'three';
import { register, game, on, EV } from '../shared.js';

// ---------------------------------------------------------------- تصنيف السطح
// الأسماء دي هي نفس userData.kind اللي world.js بيحطه على الميشات المدمجة والأرض.
const SOFT_KINDS = { sand: 1, dirt_road: 1, wood: 1 };
const HARD_KINDS = { concrete: 1, stone: 1, rock: 1, mud_brick: 1, paving: 1, metal: 1, default: 1 };

export function surfaceClass(kind) {
  const k = String(kind || '').toLowerCase();
  if (SOFT_KINDS[k]) return 'soft';
  return 'hard';                     // أي حاجة مش معروفة = صلب، عشان مايبقاش فيه أثر فاضي
}

// ---------------------------------------------------------------- إعدادات
const MAX = { hard: 160, soft: 96 };       // السقف لكل نوع
const NEAR = 0.01;
const HOLD_S = 6, FADE_S = 3;               // ٧٦٠: ٦ ثواني ظاهر + ٣ بهتان                          // رفع الأثر عن السطح عشان مايحصلش z-fighting
const MAX_DIST = 70;                        // أبعد من كده مايتحطش أثر (مش هيبان ولا يستاهل)

// مقاس الأثر بالمتر: الصلب صغير وحاد، الطري أوسع ومفروش
const SIZE = {
  hard: { min: 0.070, max: 0.115 },
  soft: { min: 0.11, max: 0.18 },
};

// ---------------------------------------------------------------- توليد النقشة
function rngFor(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
}

function makeTexture(kind) {
  const S = 128, c = S / 2;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const rnd = rngFor(kind === 'hard' ? 91731 : 40213);
  const hard = kind === 'hard';

  // هالة الغبار: دايرية وواسعة وخفيفة
  const halo = g.createRadialGradient(c, c, S * 0.08, c, c, S * 0.48);
  if (hard) {
    halo.addColorStop(0, 'rgba(198,194,186,0.26)');
    halo.addColorStop(0.45, 'rgba(186,180,170,0.12)');
    halo.addColorStop(1, 'rgba(180,174,164,0)');
  } else {
    halo.addColorStop(0, 'rgba(206,184,148,0.50)');
    halo.addColorStop(0.45, 'rgba(198,172,132,0.24)');
    halo.addColorStop(1, 'rgba(190,164,126,0)');
  }
  g.fillStyle = halo;
  g.beginPath(); g.arc(c, c, S * 0.48, 0, Math.PI * 2); g.fill();

  // الشظايا: مثلثات غامقة/فاتحة حوالي الحفرة
  const chips = hard ? 22 : 13;
  for (let i = 0; i < chips; i++) {
    const a = rnd() * Math.PI * 2;
    const r0 = S * (0.10 + rnd() * 0.06);
    const r1 = r0 + S * (0.05 + rnd() * 0.12);
    const w = S * (0.012 + rnd() * 0.030);
    g.beginPath();
    g.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
    g.lineTo(c + Math.cos(a - 0.22) * r1 + Math.cos(a) * w, c + Math.sin(a - 0.22) * r1 + Math.sin(a) * w);
    g.lineTo(c + Math.cos(a + 0.22) * r1 - Math.cos(a) * w, c + Math.sin(a + 0.22) * r1 - Math.sin(a) * w);
    g.closePath();
    if (hard) g.fillStyle = rnd() < 0.72 ? 'rgba(44,42,40,0.70)' : 'rgba(206,201,192,0.42)';
    else g.fillStyle = rnd() < 0.55 ? 'rgba(214,192,156,0.60)' : 'rgba(140,116,84,0.45)';
    g.fill();
  }

  // الحفرة نفسها: قلب غامق بحواف طبيعية
  const core = g.createRadialGradient(c, c, 0, c, c, S * (hard ? 0.23 : 0.26));
  if (hard) {
    core.addColorStop(0, 'rgba(4,4,5,1)');
    core.addColorStop(0.62, 'rgba(10,10,11,0.99)');
    core.addColorStop(0.88, 'rgba(38,36,34,0.72)');
    core.addColorStop(1, 'rgba(70,68,64,0)');
  } else {
    core.addColorStop(0, 'rgba(52,38,24,0.96)');
    core.addColorStop(0.55, 'rgba(74,55,34,0.90)');
    core.addColorStop(0.85, 'rgba(112,88,56,0.55)');
    core.addColorStop(1, 'rgba(126,100,66,0)');
  }
  g.fillStyle = core;
  g.beginPath();
  const pts = 20;
  for (let i = 0; i <= pts; i++) {
    const a = (i / pts) * Math.PI * 2;
    const r = S * (hard ? 0.23 : 0.26) * (0.82 + rnd() * 0.28);
    const x = c + Math.cos(a) * r, y = c + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath(); g.fill();

  // شقوق شعاعية على الصلب
  if (hard) {
    g.strokeStyle = 'rgba(70,68,64,0.55)';
    g.lineWidth = 1.4;
    for (let i = 0; i < 5; i++) {
      const a = rnd() * Math.PI * 2;
      const r0 = S * 0.14, r1 = S * (0.26 + rnd() * 0.16);
      g.beginPath();
      g.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
      g.lineTo(c + Math.cos(a + (rnd() - 0.5) * 0.3) * r1, c + Math.sin(a + (rnd() - 0.5) * 0.3) * r1);
      g.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------- الحالة
const layers = {};        // { hard: {mesh, max, n, i}, soft: {...} }
let scene = null;
let camRef = null;   // الكاميرا الحية اللي بترسم (مش game.camera)
let _origin = null;  // أصل الطلقة اللي جاي في الحدث — أدق من أي كاميرا
let ready = false;
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _q = new THREE.Quaternion();
const _roll = new THREE.Quaternion(), _pos = new THREE.Vector3(), _scl = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _col = new THREE.Color();
const Z = new THREE.Vector3(0, 0, 1);
const stats = { impacts: 0, skipped: 0, lastKind: null, lastClass: null, lastSize: 0 };

function makeLayer(kind) {
  const max = MAX[kind];
  const mat = new THREE.MeshBasicMaterial({
    map: makeTexture(kind),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
    toneMapped: false,
  });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, max);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;         // الأثر ممكن يبقى بعيد عن مركز الـinstanced mesh
  mesh.renderOrder = 3;               // فوق الأرض والحيطان
  mesh.count = 0;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.userData.decals = true;        // عشان الـraycast بتاع الرصاص مايصطدمش بالأثر نفسه
  // لون لكل أثر (تفاوت بسيط في الدرجة) — لازم أتريبوت من الأول
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
  mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  for (let i = 0; i < max; i++) { mesh.instanceColor.setXYZ(i, 1, 1, 1); }
  // ٧٦٠ (علي ٤:٣٣): شفافية لكل أثر على حدة عشان الأثر يبهت ويختفي بعد ٥-١٠ ثواني
  const alpha = new THREE.InstancedBufferAttribute(new Float32Array(max).fill(1), 1);
  alpha.setUsage(THREE.DynamicDrawUsage);
  mesh.geometry.setAttribute('aAlpha', alpha);
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = 'attribute float aAlpha;\nvarying float vAlpha;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vAlpha = aAlpha;');
    sh.fragmentShader = 'varying float vAlpha;\n' +
      sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  gl_FragColor.a *= vAlpha;');
  };
  const born = new Float32Array(max);
  mesh.userData.decalBorn = born;      // للاختبار والتشخيص: وقت ميلاد كل أثر
  mesh.userData.decalAlpha = alpha;
  return { mesh, max, n: 0, i: 0, alpha, born };
}

function ensure() {
  if (ready) return true;
  const sc = (game && game.scene) || scene;
  if (!sc) return false;
  scene = sc;
  for (const kind of ['hard', 'soft']) {
    const L = makeLayer(kind);
    layers[kind] = L;
    scene.add(L.mesh);
  }
  ready = true;
  return true;
}

// ---------------------------------------------------------------- وضع أثر
// point: نقطة الاصطدام، normal: اتجاه السطح (مش لازم يكون متطبع)، kind: userData.kind
// قرار المكان لوحده، من غير تكتشر ولا رندر: عشان يتست مباشرة.
// مفيش كاميرا → بنحط الأثر. الرفض الصامت هو اللي خلّى باج «مفيش أثر رصاص» يعيش.
export function shouldPlace(point, cam) {
  if (!point) return false;
  if (!cam || !cam.position) return true;
  return _v.copy(point).distanceTo(cam.position) <= MAX_DIST;
}

export function impact(point, normal, kind) {
  if (!point || !normal) return null;
  if (!ensure()) return null;
  // المسافة بتتقاس من الكاميرا اللي بترسم فعلاً. قبل كده كانت بتتقاس من game.camera،
  // وده مش الكاميرا الشغالة في البيلد، فكل إصابة كانت بتترفض كإنها أبعد من 70 متر
  // (مفيش أثر رصاص بيظهر في اللعبة خالص). لو مفيش كاميرا، منرفضش — بنحط الأثر.
  if (!shouldPlace(point, _origin || camRef)) { stats.skipped++; return null; }
  const cls = surfaceClass(kind);
  const L = layers[cls];
  const k = String(kind || '').toLowerCase();

  // الاتجاه: مستوى الأثر بيتحط على السطح، والـPlane بيواجه +Z
  _n.copy(normal);
  if (_n.lengthSq() < 1e-8) _n.set(0, 1, 0);
  _n.normalize();
  _q.setFromUnitVectors(Z, _n);
  // لفّة عشوائية حول نفس الاتجاه: عشرين طلقة على نفس الحيطة مايبقوش طابع واحد
  _roll.setFromAxisAngle(_n, Math.random() * Math.PI * 2);
  _q.premultiply(_roll);

  const cfg = SIZE[cls];
  const s = cfg.min + Math.random() * (cfg.max - cfg.min);
  _scl.set(s, s * (0.86 + Math.random() * 0.28), s);      // استطالة خفيفة
  _pos.copy(point).addScaledVector(_n, NEAR);

  const i = L.i;
  _m.compose(_pos, _q, _scl);
  L.mesh.setMatrixAt(i, _m);

  // تفاوت الدرجة: صلب رمادي، رمل أصفر، خشب بنّي
  let r = 0.92 + Math.random() * 0.16, g = r, b = r;
  if (cls === 'soft') {
    if (k === 'wood') { r *= 0.72; g *= 0.62; b *= 0.50; }
    else if (k === 'dirt_road') { r *= 0.96; g *= 0.90; b *= 0.78; }
    else { r *= 1.0; g *= 0.95; b *= 0.82; }
  }
  _col.setRGB(r, g, b);
  L.mesh.setColorAt(i, _col);

  L.mesh.instanceMatrix.needsUpdate = true;
  if (L.mesh.instanceColor) L.mesh.instanceColor.needsUpdate = true;

  // ring buffer: بعد ما السقف يتملى، أقدم أثر هو اللي بيتكتب عليه
  L.i = (i + 1) % L.max;
  if (L.n < L.max) L.n++;
  if (L.born) L.born[i] = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (L.alpha) { L.alpha.array[i] = 1; L.alpha.needsUpdate = true; }
  L.mesh.count = L.n;
  stats.impacts++;
  stats.lastKind = k || 'unknown';
  stats.lastClass = cls;
  stats.lastSize = +s.toFixed(3);
  return { cls, size: +s.toFixed(3), kind: k || 'unknown' };
}

export function clear() {
  for (const kind of ['hard', 'soft']) {
    const L = layers[kind];
    if (!L) continue;
    L.n = 0; L.i = 0; L.mesh.count = 0;
    L.mesh.instanceMatrix.needsUpdate = true;
  }
  stats.impacts = 0; stats.skipped = 0;
  stats.lastKind = null; stats.lastClass = null; stats.lastSize = 0;
}

export function count() {
  const h = layers.hard, s = layers.soft;
  return { hard: h ? h.n : 0, soft: s ? s.n : 0, total: (h ? h.n : 0) + (s ? s.n : 0) };
}

export function drawCalls() { return Object.keys(layers).length; }

// قراءة موضع أثر واحد بالرقم — للاختبار بس (بنستخدمها عشان نتأكد إن الأقدم هو اللي بيتمسح)
export function slot(kind, i) {
  const L = layers[kind];
  if (!L || i < 0 || i >= L.max) return null;
  const m = new THREE.Matrix4();
  L.mesh.getMatrixAt(i, m);
  const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  m.decompose(p, q, s);
  return { x: +p.x.toFixed(3), y: +p.y.toFixed(3), z: +p.z.toFixed(3), size: +s.x.toFixed(4) };
}

// ---------------------------------------------------------------- ربط الأحداث
let unhook = null;

register('decals', {
  init(ctx) {
    scene = (ctx && ctx.scene) || (game && game.scene) || null;
    camRef = (ctx && ctx.camera) || (game && game.camera) || null;
    ready = false;
    stats.impacts = 0; stats.skipped = 0;
    if (unhook) { try { unhook(); } catch (e) {} unhook = null; }
    unhook = on(EV.SHOT, d => {
      const h = d && d.hit;
      if (!h || !h.point) return;
      _origin = (d && d.origin) || null;   // المسافة بتتقاس من أصل الطلقة نفسه
      let nrm = null;
      try {
        if (h.face && h.face.normal) {
          nrm = h.face.normal.clone().transformDirection(h.object.matrixWorld);
        } else if (d.dir) {
          nrm = new THREE.Vector3(-d.dir.x, -d.dir.y, -d.dir.z);   // احتياطي: عكس اتجاه الطلقة
        }
      } catch (e) { nrm = null; }
      if (!nrm) return;
      const kind = (h.object && h.object.userData && h.object.userData.kind) || 'concrete';
      impact(h.point, nrm, kind);
    });
    // الخريطة اتغيّرت: الهندسة القديمة اتمسحت، فالأثر القديم مالوش لازمة
    on(EV.MAP_LOADED, () => { try { clear(); } catch (e) {} });
  },
  update(dt) {
    // ٧٦٠: الأثر يقعد ٦ ثواني كامل وبعدها يبهت في ٣ ثواني (المجموع ٩)
    const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    for (const kind of ['hard', 'soft']) {
      const L = layers[kind];
      if (!L || !L.alpha || !L.born || !L.n) continue;
      let dirty = false;
      for (let i = 0; i < L.n; i++) {
        const age = (now - L.born[i]) / 1000;
        const a = age <= HOLD_S ? 1 : (age >= HOLD_S + FADE_S ? 0 : 1 - (age - HOLD_S) / FADE_S);
        if (Math.abs(L.alpha.array[i] - a) > 0.02) { L.alpha.array[i] = a; dirty = true; }
      }
      if (dirty) L.alpha.needsUpdate = true;
    }
  },
});

if (typeof window !== 'undefined') {
  window.__DECALS = { count, clear, impact, stats, drawCalls, surfaceClass, slot, shouldPlace };
}

export default { impact, clear, count };
