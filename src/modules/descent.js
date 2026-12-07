/* =============================================================================
   descent.js — النزول: الطيارة، القفز، السقوط الحر، المظلة، الهبوط.
   -----------------------------------------------------------------------------
   وحدة مستقلة: register('descent', {init, update}). مش بتلمس أي ملف تاني.
   بتغطي اقتراحات مجموعة «الدايرة والنزول»: 113، 114، 115، 116، 119، 120، 121،
   122، 124، 125، 126، 463، 752.

   اللي بتقراه من ctx: scene, camera, P, keys, boxes (اختياري)
   اللي بتعمله:
     • مسار طيارة عشوائي كل ماتش (خط بيقطع الخريطة بزاوية وموضع عشوائي).
     • اللاعب يقفز وقت ما يحب بزر «اقفز» (أو مسافة/سبيس)، والطيارة بترميه لوحده
       في آخر المسار.
     • سقوط حر بسرعة متغيّرة (غوص = أسرع وأبعد)، مظلة بتتفتح تلقائي على 110م
       أو يدوي قبلها، وتقدر تقفلها وتفتحها تاني.
     • المظلة بلون واضح بيتشاف من بعيد، وتأرجح بيدي مسافة أطول، ودفعة قدّام
       لحظة الفتح لو كنت سريع.
     • الهبوط على سطح مبنى أو على الأرض — الأسطح من window.__FLOORS (interiors).
     • لحظة الهبوط: وقفة قصيرة (نص ثانية) وثني للكاميرا قبل ما تقدر تجري.
     • لوحة خريطة صغيرة قبل النزول تحدد نقطة النزول (124) مع سهم اتجاه.
   اللي مش بتعمله: مش بتضرب ولا بتقتل ولا بتلمس الأوضاع. لو الوحدة اتشالت،
   اللعبة بترجع للسبون القديم بالحرف (كل حاجة جوه try/guard).
   ========================================================================== */
import * as THREE from 'three';
import { register, EV, on, emit } from '../shared.js';

const STORE = 'maydan_maps_v1';
const AR = '٠١٢٣٤٥٦٧٨٩';
const ad = n => String(n).replace(/\d/g, d => AR[+d]);
const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------ أرقام اللعب ------------------------------ */
const ALT = 320;          // ارتفاع الطيارة (م)
const PLANE_SPD = 95;     // سرعة الطيارة (م/ث)
const CHUTE_AUTO = 110;   // فتح تلقائي فوق الأرض (م)
const EYE = 1.7;          // ارتفاع العين (زي player.js)
const FALL_FAST = 55;     // أقصى سرعة سقوط (م/ث)
const FALL_IDLE = 30;
const FALL_SLOW = 18;
const GLIDE = 6.2;        // نزول المظلة (م/ث)
const GLIDE_FAST = 9.4;
const LAND_LOCK = 0.45;   // ثانية قفل بعد ملامسة الأرض (126)
const PLANE_CINE = 1.6;   // مدة مشهد جوه الطيارة (122)
const STEP_UP = 0.45;

const CHUTE_COLORS = [0xff7a1a, 0xffd21e, 0x25c2ff, 0xff2f5e, 0x3ddc84];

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
  plane: null, cam: null, chute: null, mark: null,
  pos: { x: 0, y: 0, z: 0 }, vel: { x: 0, z: 0, vy: 0 },
  yaw: 0, dive: 0, boost: 0, lockUntil: 0, landY: 0, dip: 0,
  root: null, chuteMesh: null, planeMesh: null, info: null, log: [],
  cine: 0, planeSeen: false, ground: 0, path: null, jumps: 0,
};

/* ------------------------------ نصوص ------------------------------ */
const TXT = {
  jump: 'اقفز', chute: 'افتح المظلة', cut: 'اقفل المظلة', skip: 'تخطي المشهد',
  alt: 'الارتفاع', spd: 'السرعة', mark: 'نقطة النزول', hint: 'اضغط على الخريطة تحدد نزولك',
  out: 'الطيارة رميتك — المظلة هتفتح لوحدها', open: 'المظلة اتفتحت', close: 'المظلة اتقفلت',
  landed: 'هبطت', roof: 'هبطت على سطح', markSet: 'نقطة النزول اتحددت'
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

/* ------------------------------ مسار الطيارة (113) ------------------------------ */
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

/* ------------------------------ مشهد الطيارة ------------------------------ */
function planeMesh() {
  if (S.planeMesh) return S.planeMesh;
  const g = new THREE.Group();
  const grey = new THREE.MeshLambertMaterial({ color: 0x8b9284, side: THREE.DoubleSide, emissive: 0x2a2d26, emissiveIntensity: 1 });
  const dark = new THREE.MeshLambertMaterial({ color: 0x5b6157, emissive: 0x14160f, emissiveIntensity: 1 });
  // بدن مفتوح من الآخرين (نشوف جوّه من الكاميرا)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 15, 14, 1, true), grey);
  body.rotation.x = Math.PI / 2; g.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.2, 14), grey);
  nose.rotation.x = -Math.PI / 2; nose.position.z = -9.1; g.add(nose);
  // أجنحة
  const wing = new THREE.Mesh(new THREE.BoxGeometry(26, 0.5, 3.4), grey);
  wing.position.set(0, 0.4, 0.4); g.add(wing);
  const tailW = new THREE.Mesh(new THREE.BoxGeometry(9, 0.35, 1.8), grey);
  tailW.position.set(0, 0.5, 6.2); g.add(tailW);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 2.2), grey);
  fin.position.set(0, 1.9, 6.2); g.add(fin);
  // محركات
  for (const sx of [-6.4, -3.4, 3.4, 6.4]) {
    const e = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 3.4, 10), dark);
    e.rotation.x = Math.PI / 2; e.position.set(sx, -0.2, 0.6); g.add(e);
  }
  // أرضية الكابينة + كراسي (عشان المشهد من جوه يبان طيارة مش أنبوبة)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.12, 14.4), dark);
  floor.position.y = -1.35; g.add(floor);
  for (let i = 0; i < 6; i++) for (const sx of [-1.05, 1.05]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.8), dark);
    seat.position.set(sx, -0.9, -5.6 + i * 2.1); g.add(seat);
  }
  // لمبة الكابينة: بتخلي المشهد من جوه يبان بدل ما يبقى أسود
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe9b8 });
  for (const z of [-4.4, 0.2, 4.4]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.9), lampMat);
    lamp.position.set(0, 1.45, z); g.add(lamp);
  }
  const cabin = new THREE.PointLight(0xffe0b0, 1.5, 16, 2);
  cabin.position.set(0, 0.6, 1.5); g.add(cabin);
  g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.visible = false;
  S.planeMesh = g;
  return g;
}

/* ------------------------------ المظلة ------------------------------ */
function chuteMesh(color) {
  if (S.chuteMesh) { S.chuteMesh.visible = false; return S.chuteMesh; }
  const g = new THREE.Group();
  const can = new THREE.Mesh(
    new THREE.SphereGeometry(4.2, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.44),
    new THREE.MeshLambertMaterial({ color: color, side: THREE.DoubleSide, emissive: 0x221100, emissiveIntensity: 0.6 })
  );
  can.position.y = 0; g.add(can);
  const stripe = new THREE.Mesh(
    new THREE.SphereGeometry(4.22, 16, 3, 0, Math.PI * 2, Math.PI * 0.10, Math.PI * 0.10),
    new THREE.MeshLambertMaterial({ color: 0xf3f3f3, side: THREE.DoubleSide })
  );
  g.add(stripe);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x333333 });
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(Math.cos(a) * 3.6, -0.4, Math.sin(a) * 3.6),
      new THREE.Vector3(0, -4.6, 0)
    ]);
    g.add(new THREE.Line(geo, lineMat));
  }
  g.visible = false;
  S.chuteMesh = g;
  return g;
}

/* ------------------------------ الواجهة ------------------------------ */
const CSS = `
#mqd{position:fixed;inset:0;pointer-events:none;z-index:60;font-family:system-ui,sans-serif;direction:rtl}
#mqd .box{position:absolute;pointer-events:auto;background:#0b1016cc;border:1px solid #ffffff2e;border-radius:14px;color:#fff;backdrop-filter:blur(3px)}
#mqd-hud{right:2.4vmin;top:34vmin;min-width:19vmin;padding:1vmin 1.4vmin;font:600 2vmin/1.5 system-ui;display:none}
#mqd-hud b{color:#ffd21e;font-weight:800}
#mqd-btns{left:50%;transform:translateX(-50%);bottom:16vmin;display:none;gap:1.6vmin;background:none;border:none}
#mqd-btns button{pointer-events:auto;font:800 2.6vmin/1 system-ui;color:#08120a;background:#ffd21e;border:none;border-radius:16px;padding:2vmin 3.4vmin;box-shadow:0 6px 18px #0008}
#mqd-btns button.ghost{background:#ffffff22;color:#fff;font-weight:700;font-size:2.1vmin;padding:1.6vmin 2.4vmin}
#mqd-map{left:2.4vmin;top:12vmin;width:26vmin;height:26vmin;padding:.6vmin;display:none}
#mqd-map canvas{width:100%;height:100%;border-radius:10px;display:block}
#mqd-map .cap{font:600 1.6vmin/1.4 system-ui;text-align:center;opacity:.85;margin-top:.4vmin}
`;

const el = id => (typeof document !== 'undefined' && document.getElementById) ? document.getElementById(id) : null;

function dom() {
  if (typeof document === 'undefined' || !document.body || !document.createElement) return null;
  try {
    if (el('mqd')) return el('mqd');
    if (document.head && document.head.appendChild) {
      const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    }
    const root = document.createElement('div'); root.id = 'mqd';
    root.innerHTML = `
    <div id="mqd-hud" class="box"></div>
    <div id="mqd-map" class="box"><canvas width="220" height="220"></canvas><div class="cap"></div></div>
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
    return root;
  } catch (e) { return null; }
}

function show(id, on) {
  const e = el(id);
  if (e && e.style) e.style.display = on ? (id === 'mqd-btns' ? 'flex' : 'block') : 'none';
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
  // الطيارة
  if (S.plane) {
    g.fillStyle = '#e33'; g.beginPath(); g.arc(tx(S.plane.x), tz(S.plane.z), 5, 0, 6.29); g.fill();
  }
  // نقطة النزول
  if (S.mark) {
    g.strokeStyle = '#0a7'; g.lineWidth = 3;
    g.beginPath(); g.arc(tx(S.mark.x), tz(S.mark.z), 6, 0, 6.29); g.stroke();
    g.beginPath(); g.moveTo(tx(S.mark.x) - 9, tz(S.mark.z)); g.lineTo(tx(S.mark.x) + 9, tz(S.mark.z));
    g.moveTo(tx(S.mark.x), tz(S.mark.z) - 9); g.lineTo(tx(S.mark.x), tz(S.mark.z) + 9); g.stroke();
  }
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
  const B = S.bound = bounds(ctx.boxes);
  const ALT0 = opts.alt > 0 ? +opts.alt : ALT;
  const seed = opts.seed != null ? opts.seed : Math.floor(Math.random() * 1e9);
  let s = seed >>> 0 || 1;
  const rand = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  S.path = randomPath(B, rand);
  S.phase = 'plane'; S.t = 0; S.cine = PLANE_CINE; S.dive = 0; S.boost = 0;
  S.lockUntil = 0; S.dip = 0; S.jumps = 0; S.landY = 0;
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
  try { const m = JSON.parse(localStorage.getItem(STORE + '_mark') || 'null'); if (m && isFinite(m.x)) S.mark = m; } catch (e) {}
  const pm = planeMesh();
  if (pm && ctx.scene && !pm.parent) ctx.scene.add(pm);
  const cm = chuteMesh(S.chute.color);
  if (cm && ctx.scene && !cm.parent) ctx.scene.add(cm);
  if (cm) { cm.visible = false; }
  dom(); show('mqd-hud', true); show('mqd-btns', true); show('mqd-map', true);
  drawMap();            // الخريطة بترسم أول فريم — مش مستطيل فاضي
  S.domShown = true;
  try { applyCamera(0); } catch (e) {}
  refreshButtons();
  S.ready = true;
  S.info = { seed, path: S.path, bound: B };
  push('start seed=' + seed + ' bound=' + Math.round(B));
  return true;
}

function push(s) { S.log.push(s); if (S.log.length > 40) S.log.shift(); }

function jumpOut(auto) {
  if (S.phase !== 'plane') return false;
  S.phase = 'freefall'; S.t = 0; S.cine = 0; S.jumps++;
  // دفعة قدّام من سرعة الطيارة (بتبقى مسافة أطول لو قفزت بدري)
  S.vel.x = S.plane.dx * PLANE_SPD * 0.34;
  S.vel.z = S.plane.dz * PLANE_SPD * 0.34;
  S.vel.vy = -16;
  S.pos = { x: S.plane.x, y: S.plane.y, z: S.plane.z };
  if (S.planeMesh) S.planeMesh.visible = false;
  show('mqd-map', false);
  say(auto ? TX.out : TX.jump);
  refreshButtons();
  push('jump y=' + Math.round(S.pos.y));
  return true;
}

function openChute() {
  if (S.phase !== 'freefall' || !S.chute || S.chute.open) return false;
  S.chute.open = true; S.chute.t = 0;
  S.phase = 'chute'; S.t = 0;
  // 116: الفتح بسرعة بيدي دفعة قدّام
  S.boost = clamp((-S.vel.vy - 25) / 30, 0, 1) * 1.0;
  if (S.chuteMesh) { S.chuteMesh.visible = true; }
  say(TX.open);
  refreshButtons();
  push('chute open y=' + Math.round(S.pos.y) + ' boost=' + S.boost.toFixed(2));
  return true;
}

function closeChute() {
  if (S.phase !== 'chute') return false;
  S.chute.open = false; S.phase = 'freefall'; S.t = 0;
  S.vel.vy = Math.max(S.vel.vy, -24);
  if (S.chuteMesh) S.chuteMesh.visible = false;
  say(TX.close);
  refreshButtons();
  push('chute close y=' + Math.round(S.pos.y));
  return true;
}

function land(floorY) {
  const ctx = S.ctx;
  S.phase = 'landed'; S.t = 0;
  S.landY = floorY;
  S.lockUntil = (typeof performance !== 'undefined' ? performance.now() : Date.now()) + LAND_LOCK * 1000;
  S.dip = 1;
  if (S.chuteMesh) S.chuteMesh.visible = false;
  if (ctx && ctx.P) {
    ctx.P.x = S.pos.x; ctx.P.z = S.pos.z;
    ctx.P.y = floorY + EYE;
    ctx.P.grounded = 1; ctx.P.vy = 0;
  }
  show('mqd-hud', false); show('mqd-btns', false); show('mqd-map', false);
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
    main.textContent = TX.chute; main.style.display = '';
    alt.style.display = 'none'; skip.style.display = 'none';
  } else if (S.phase === 'chute') {
    main.textContent = TX.cut; main.style.display = '';
    alt.style.display = 'none'; skip.style.display = 'none';
  } else {
    main.style.display = 'none'; alt.style.display = 'none'; skip.style.display = 'none';
  }
}

/* ------------------------------ التحديث ------------------------------ */
function keysDown(ctx) {
  const k = (ctx && ctx.keys) || {};
  return {
    f: (k.KeyW ? 1 : 0) - (k.KeyS ? 1 : 0),
    r: (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0),
    space: !!(k.Space || k[' '])
  };
}

function stepPlane(dt) {
  const p = S.plane;
  p.k = Math.min(1, p.k + (PLANE_SPD * dt) / Math.max(1, p.len));
  p.x = S.path.ax + (S.path.bx - S.path.ax) * p.k;
  p.z = S.path.az + (S.path.bz - S.path.az) * p.k;
  S.pos.x = p.x; S.pos.z = p.z; S.pos.y = p.y;
  const ctx = S.ctx;
  if (ctx && ctx.P) { ctx.P.x = p.x; ctx.P.z = p.z; ctx.P.y = (p.y0 || ALT) + EYE; ctx.P.grounded = 0; ctx.P.vy = 0; }
  if (p.k >= 0.86) jumpOut(true);   // 752: الطيارة بترميك لوحدها في آخر المسار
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
  const agl = S.pos.y - ground;

  if (S.phase === 'freefall') {
    // 115: غوص = أسرع وأبعد، سحب = أبطأ وأقرب
    const targetVy = k.f > 0 ? -FALL_FAST : (k.f < 0 ? -FALL_SLOW : -FALL_IDLE);
    S.vel.vy += (targetVy - S.vel.vy) * Math.min(1, dt * 1.6);
    const hs = k.f > 0 ? 24 : (k.f < 0 ? 8 : 15);
    const tx = fx * hs * k.f + rx * 6 * k.r;
    const tz = fz * hs * k.f + rz * 6 * k.r;
    const decay = k.f || k.r ? 2.2 : 1.1;
    S.vel.x += ((k.f || k.r ? tx : S.vel.x * 0.35) - S.vel.x) * Math.min(1, dt * decay);
    S.vel.z += ((k.f || k.r ? tz : S.vel.z * 0.35) - S.vel.z) * Math.min(1, dt * decay);
    if (agl <= CHUTE_AUTO) { openChute(); }
  } else if (S.phase === 'chute') {
    // 116: التأرجح — قدّام = أسرع وأبعد، ورا = نزول أهدى
    const fast = k.f > 0 ? 1 : (k.f < 0 ? -0.4 : 0);
    const vy = fast > 0 ? -GLIDE_FAST : -GLIDE;
    S.vel.vy += (vy - S.vel.vy) * Math.min(1, dt * 2.4);
    const glide = 9 + 4.2 * Math.max(0, fast) + 5 * S.boost;
    S.vel.x += (fx * glide - S.vel.x) * Math.min(1, dt * 1.5);
    S.vel.z += (fz * glide - S.vel.z) * Math.min(1, dt * 1.5);
    S.boost = Math.max(0, S.boost - dt * 0.45);
  }

  S.pos.x += S.vel.x * dt;
  S.pos.z += S.vel.z * dt;
  S.pos.y += S.vel.vy * dt;
  if (P) {
    P.x = S.pos.x; P.z = S.pos.z; P.y = S.pos.y;
    P.grounded = 0; P.vy = 0;     // الجاذبية بتاعت player.js متلمسش النزول
  }
  // المظلة فوق الراس
  if (S.chuteMesh) {
    S.chuteMesh.position.set(S.pos.x, S.pos.y + 4.6, S.pos.z);
    S.chuteMesh.rotation.z = Math.sin((S.t || 0) * 1.7) * 0.06;
  }
  // هبوط: على أعلى سطح تحت اللاعب (سطح مبنى أو الأرض)
  const floor = surfaceBelow(S.pos.x, S.pos.z, S.pos.y - EYE + 0.05);
  if (S.pos.y - EYE <= floor + 0.02) land(floor);
}

function stepLanded(dt, now) {
  const ctx = S.ctx, P = ctx && ctx.P;
  S.dip = Math.max(0, S.dip - dt * 2.6);
  if (!P) return;
  if (now < S.lockUntil) {
    // 126: قفل قصير بعد ملامسة الأرض — بنثبّت المكان لحد ما الوقت يخلص
    P.x = S.pos.x; P.z = S.pos.z; P.y = S.landY + EYE; P.grounded = 1; P.vy = 0;
  } else {
    S.phase = 'idle'; S.ready = false;
  }
}

function applyCamera(dt) {
  const ctx = S.ctx, cam = ctx && ctx.camera, P = ctx.P;
  if (!cam || !P) return;
  if (S.phase === 'plane') {
    // 122: كاميرا جوه الطيارة، واللقطة تقدر تتخطاها
    const pm = S.planeMesh;
    if (pm) {
      pm.visible = true;
      pm.position.set(S.plane.x, S.plane.y, S.plane.z);
      pm.rotation.y = S.plane.yaw;
      pm.rotation.z = Math.sin((S.t || 0) * 0.9) * 0.03;
    }
    const inCine = S.cine > 0;
    const yaw = S.plane.yaw;
    // جوه الكابينة: ورا شوية وارتفاع صغير
    const bx = S.plane.x - Math.sin(yaw) * (inCine ? 4.6 : 9.5);
    const bz = S.plane.z - Math.cos(yaw) * (inCine ? 4.6 : 9.5);
    cam.position.set(bx, S.plane.y + 0.15, bz);
    cam.lookAt(S.plane.x + Math.sin(yaw) * 40, S.plane.y - (inCine ? 14 : 26), S.plane.z + Math.cos(yaw) * 40);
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
  if (S.phase === 'plane') extra = S.cine > 0 ? '' : ' · ' + TX.hint;
  if (S.phase === 'chute') extra = ' · ' + ad(sp) + ' م/ث';
  setText('mqd-hud', TX.alt + ': ' + ad(agl) + ' م · ' + TX.spd + ': ' + ad(Math.abs(Math.round(S.vel.vy))) + ' م/ث' + extra);
}

export function update(dt, now) {
  // بره النزول: كل لوحات descent مقفولة (مش شفافة — display:none)
  if (S.phase === 'idle' && S.domShown) {
    S.domShown = false;
    try { show('mqd-hud', false); show('mqd-btns', false); show('mqd-map', false); } catch (e) {}
  }
  if (!S.ready) return;
  const ctx = S.ctx;
  if (!ctx || !ctx.P) return;
  now = now || (typeof performance !== 'undefined' ? performance.now() : Date.now());
  dt = clamp(dt || 0.016, 0.001, 0.05);
  S.t = (S.t || 0) + dt;
  if (S.phase === 'plane') { if (S.cine > 0) { S.cine -= dt; if (S.cine <= 0) { S.cine = 0; refreshButtons(); } } stepPlane(dt); }
  else if (S.phase === 'freefall' || S.phase === 'chute') stepFall(dt);
  else if (S.phase === 'landed') stepLanded(dt, now);
  if (S.phase === 'plane' || S.phase === 'freefall' || S.phase === 'chute') {
    if (keysDown(ctx).space) mainAction();
  }
  applyCamera(dt);
  updateHud();
  if (S.phase === 'plane') drawMap();
}

/* ------------------------------ إيقاف / انتظار ------------------------------ */
export function cancel() {
  // بتلغي أي نزول شغال وترجّع اللاعب زي ما كان (HUD والطيارة والمظلة بيختفوا)
  S.phase = 'idle';
  S.ready = false;
  S.t = 0; S.cine = 0; S.dive = 0; S.boost = 0; S.jumps = 0; S.mark = null; S.path = null;
  S.plane = null; S.chute = null; S.domShown = false;
  if (S.planeMesh) S.planeMesh.visible = false;
  if (S.chuteMesh) S.chuteMesh.visible = false;
  try { setText('mqd-hud', ''); } catch (e) {}
  try { show('mqd-hud', false); show('mqd-btns', false); show('mqd-map', false); } catch (e) {}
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
    // مفيش بدء تلقائي: بنسجّل الخريطة بس، والخارج (تدفق البداية) هو اللي بينادي start()
    try { on(EV.MAP_LOADED, d => { S.pendingMap = d && d.id; S.phase = S.phase === 'idle' ? 'idle' : S.phase; }); } catch (e) {}
  },
  update
});

/* ------------------------------ بوابة تشخيص/اختبار ------------------------------ */
export const __test = {
  S, start, hold, cancel, jumpOut, openChute, closeChute, land, update,
  randomPath, floorAt, surfaceBelow, chuteColor, CHUTE_COLORS, CHUTE_AUTO, ALT, EYE, LAND_LOCK, GLIDE, FALL_FAST,
  setCtx(c) { S.ctx = c; },
  state() {
    return {
      phase: S.phase, x: +S.pos.x.toFixed(2), y: +S.pos.y.toFixed(2), z: +S.pos.z.toFixed(2),
      vy: +S.vel.vy.toFixed(2), hs: +Math.hypot(S.vel.x, S.vel.z).toFixed(2),
      chute: !!(S.chute && S.chute.open), color: S.chute && S.chute.color, boost: +(S.boost || 0).toFixed(2),
      agl: +(S.pos.y - (S.ground || 0) - EYE).toFixed(2), path: S.path, jumps: S.jumps, log: S.log.slice()
    };
  },
  reset() { S.ready = false; S.phase = 'idle'; S.log.length = 0; S.mark = null; S.path = null; S.plane = null; S.chute = null; }
};

if (typeof window !== 'undefined') {
  window.__DESC = {
    state: () => __test.state(), start: (o) => start(o || {}), hold: () => hold(), cancel: () => cancel(), jump: () => jumpOut(false),
    open: () => openChute(), close: () => closeChute(), skip: () => skipCine(),
    mark: (x, z) => { S.mark = { x: +x, z: +z }; return S.mark; }, reset: () => __test.reset(),
    // بوابة تشخيص بس (مش مستخدمة في اللعب): تحط اللاعب في نقطة معيّنة في الجو
    set: (x, y, z) => { S.pos.x = +x; S.pos.y = +y; S.pos.z = +z; S.vel.x = 0; S.vel.z = 0; if (S.ctx && S.ctx.P) { S.ctx.P.x = S.pos.x; S.ctx.P.z = S.pos.z; S.ctx.P.y = S.pos.y; } return __test.state(); },
    floors: () => ((typeof window !== 'undefined' && window.__FLOORS) || []).length,
    // تشخيص/اختبار: تقديم النزول بعدد فريمات ثابتة (مش مربوط بسرعة المتصفح)
    tick: (n, dt) => { const k = +n || 1, h = dt || 1 / 30; for (let i = 0; i < k; i++) update(h, performance.now()); return __test.state(); }
  };
}
