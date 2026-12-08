// src/modules/scopes.js — عدسات حرب صقر: ٢×/٤×/٨× + ريد دوت وهولو.
// الشبكة الصح لكل عدسة، زوم بشريط جوه السكوب (مفيش زرار مكبر/مصغر)، تصفير،
// وسكوب شفاف بدايرة زي ببجي.
//
// الواجهة: init(ctx) -> { setZoom(z), overlay, zeroing }   +   update(dt, now)
//   ctx = { camera, weapon }  (الاتنين اختياريين — الوحدة بتشتغل لوحدها من غيرهم)
//   ctx.opticBase  مجلد الصور (افتراضي 'assets/')  =>  assets/reticles/reticle_4x.png
//   ctx.baseFov    زاوية مجال الرؤية عند التصويب (افتراضي ٦٠، نفس main.js)
//
// صفر نت: مفيش أي طلب خارجي. كل حاجة من ملفات اللعبة المحلية.
// مفيش مكتبات: DOM عادي + camera.fov بس.

const AR = '٠١٢٣٤٥٦٧٨٩';
const ad = v => String(v).replace(/[0-9]/g, d => AR[+d]);
const fmt = n => (Math.abs(n - Math.round(n)) < 1e-6
  ? ad(Math.round(n))
  : ad(Math.floor(n)) + '.' + ad(Math.round((n % 1) * 10)));
const rad = d => d * Math.PI / 180;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// سرعة الطلقة بالمتر/ثانية حسب نوع الذخيرة (من src/data.js)
const VEL = { '5.56': 880, '7.62': 800, '9mm': 380, '45': 260, '12g': 400, '300': 900 };
const G = 9.81;

// كل عدسة: صورتها، ومدى الزوم، والتكبير الافتراضي (الأقصى زي ببجي)
const OPTICS = {
  red_dot: { ar: 'ريد دوت', ret: 'reticle_red_dot.png', zmin: 1, zmax: 1, z: 1, dot: 1 },
  holo:    { ar: 'هولو',    ret: 'reticle_holo.png',    zmin: 1, zmax: 1, z: 1, dot: 1 },
  '2x':    { ar: '٢×', ret: 'reticle_2x.png', zmin: 1.5,  zmax: 2, z: 2 },
  '3x':    { ar: '٣×', ret: 'reticle_3x.png', zmin: 2.25, zmax: 3, z: 3 },
  '4x':    { ar: '٤×', ret: 'reticle_4x.png', zmin: 3,    zmax: 4, z: 4 },
  '6x':    { ar: '٦×', ret: 'reticle_6x.png', zmin: 4.5,  zmax: 6, z: 6 },
  '8x':    { ar: '٨×', ret: 'reticle_8x.png', zmin: 6,    zmax: 8, z: 8 },
  // ١٥× للأوم (AWM) بس، وشبكتها مرسومة في الكود (gen15x) لأن مفيش أصل PNG ليها
  '15x':   { ar: '١٥×', ret: 'gen15x', zmin: 11,   zmax: 15, z: 15 },
};

// شبكة ١٥×: مرسومة على كانفس (مفيش أصل PNG) — صليب رفيع + نقط ميل + شجرة تحت المركز
function genReticle(kind) {
  if (typeof document === 'undefined') return '';
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d'); if (!x) return '';
  const m = N / 2;
  x.clearRect(0, 0, N, N);
  x.strokeStyle = 'rgba(8,10,8,.95)'; x.fillStyle = 'rgba(8,10,8,.95)';
  // صليب رفيع كامل
  x.lineWidth = 1.6;
  x.beginPath(); x.moveTo(m, 8); x.lineTo(m, N - 8); x.moveTo(8, m); x.lineTo(N - 8, m); x.stroke();
  // أعمدة تخينة من الحواف للمنتصف
  x.lineWidth = 4.5;
  x.beginPath();
  x.moveTo(m, 8); x.lineTo(m, m * 0.42); x.moveTo(m, N - 8); x.lineTo(m, m * 1.58);
  x.moveTo(8, m); x.lineTo(m * 0.42, m); x.moveTo(N - 8, m); x.lineTo(m * 1.58, m);
  x.stroke();
  // نقط ميل على المحورين كل ٣٢ بكسل
  for (let i = 1; i <= 6; i++) {
    const d = i * 32;
    for (const [px, py] of [[m, m - d], [m, m + d], [m - d, m], [m + d, m]]) {
      x.beginPath(); x.arc(px, py, 1.9, 0, 6.284); x.fill();
    }
  }
  // شجرة تحت المركز (هاش أفقي بيتوسّع)
  x.lineWidth = 1.3;
  for (let i = 1; i <= 5; i++) {
    const dy = m + 40 + i * 30, w = i * 13;
    x.beginPath(); x.moveTo(m - w, dy); x.lineTo(m + w, dy); x.stroke();
    for (const px of [m - w, m - w / 2, m + w / 2, m + w]) { x.beginPath(); x.arc(px, dy, 1.6, 0, 6.284); x.fill(); }
  }
  return c.toDataURL('image/png');
}

// الزوم بإيد اللاعب على ٦×/٨×/١٥× بس — زي ببجي موبايل. ٢× و٣× و٤× والريد دوت
// والهولو تكبيرهم ثابت: شريط الزوم بيتخفي عليهم ومفيش حاجة تقدر تغيّره.
const ZOOMABLE = ['6x', '8x', '15x'];

const ZERO_STEPS = [100, 200, 300, 400, 500, 600, 700, 800];

const S = {
  ready: false, open: false, id: null, optic: null,
  z: 1, zShown: 1, zero: 100,
  baseFov: 60, savedFov: null, mask: 0.94,
  camera: null, weapon: null, base: 'assets/',
  el: null, R: {},
};

const CSS = `
#sq-scope{position:fixed;inset:0;z-index:60;display:none;pointer-events:none;
  -webkit-user-select:none;user-select:none;font-family:system-ui,'Segoe UI',Tahoma,sans-serif}
#sq-scope.on{display:block}
#sq-scope .hole{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:var(--d,72vmin);height:var(--d,72vmin);border-radius:50%;overflow:hidden;
  box-shadow:0 0 0 200vmax rgba(0,0,0,var(--mask,.94)),inset 0 0 34px 14px rgba(0,0,0,.5);
  border:2px solid rgba(0,0,0,.92)}
#sq-scope .glass{position:absolute;inset:0;border-radius:50%;z-index:0;
  background:radial-gradient(circle at 50% 42%,rgba(150,200,180,.05),rgba(0,0,0,.16) 78%,rgba(0,0,0,.42) 100%)}
#sq-scope .ret{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;
  opacity:.96;z-index:1}
#sq-scope .rim{position:absolute;inset:0;border-radius:50%;pointer-events:none;z-index:2;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)}
#sq-scope .zoom{position:absolute;right:13%;top:50%;transform:translateY(-50%);
  height:44%;width:34px;pointer-events:auto;touch-action:none;z-index:4;
  border-radius:17px;background:rgba(0,0,0,.30);border:1px solid rgba(255,255,255,.10)}
#sq-scope .zoom.off{display:none}
#sq-scope .zoom .trk{position:absolute;left:50%;top:10px;bottom:10px;width:4px;margin-left:-2px;
  border-radius:2px;background:rgba(255,255,255,.40)}
#sq-scope .zoom .knb{position:absolute;left:50%;width:24px;height:24px;margin:-12px 0 0 -12px;
  border-radius:50%;background:#f2f2f2;border:1px solid rgba(0,0,0,.35);
  box-shadow:0 2px 6px rgba(0,0,0,.65)}
#sq-scope .zlbl{position:absolute;right:13%;top:calc(50% + 22% + 9px);width:34px;
  text-align:center;color:#f2f2f2;font-size:15px;font-weight:600;
  text-shadow:0 1px 3px #000;opacity:.95;z-index:4}
#sq-scope .zero{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);z-index:4;
  display:flex;align-items:center;gap:10px;pointer-events:auto;
  background:rgba(0,0,0,.42);border:1px solid rgba(255,255,255,.16);
  border-radius:16px;padding:4px 8px}
#sq-scope .zero .b{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;
  justify-content:center;color:#eaeaea;font-size:19px;line-height:1;background:rgba(255,255,255,.09)}
#sq-scope .zero .b:active{background:rgba(255,255,255,.22)}
#sq-scope .zero .v{color:#f0f0f0;font-size:14px;min-width:74px;text-align:center;
  text-shadow:0 1px 3px #000}
#sq-scope .zero .v b{color:#ffd86b;font-weight:600}
`;

function build() {
  if (S.ready || typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);

  const el = document.createElement('div');
  el.id = 'sq-scope';
  el.innerHTML =
    '<div class="hole">' +
      '<div class="glass"></div>' +
      '<img class="ret" alt="">' +
      '<div class="rim"></div>' +
      '<div class="zoom">' +
        '<div class="trk"></div><div class="knb"></div>' +
      '</div>' +
      '<div class="zlbl"></div>' +
      '<div class="zero">' +
        '<div class="b" data-d="-1">−</div><div class="v"></div><div class="b" data-d="1">+</div>' +
      '</div>' +
    '</div>';
  (document.body || document.documentElement).appendChild(el);

  const q = s => el.querySelector(s);
  S.R = { hole: q('.hole'), ret: q('.ret'), zoom: q('.zoom'),
          trk: q('.trk'), knb: q('.knb'), zlbl: q('.zlbl'), zero: q('.zero'),
          zval: q('.zero .v') };
  S.el = el;
  S.ready = true;

  // شريط الزوم: سحب بالإصبع أو الماوس
  const zEl = S.R.zoom;
  const fromY = e => {
    const r = zEl.getBoundingClientRect();
    const t = clamp(1 - (e.clientY - r.top) / (r.height || 1), 0, 1);
    const o = S.optic || OPTICS['4x'];
    setZoom(o.zmin + (o.zmax - o.zmin) * t);
  };
  let drag = false;
  zEl.addEventListener('pointerdown', e => {
    drag = true; try { zEl.setPointerCapture(e.pointerId); } catch (_) {}
    fromY(e); e.preventDefault(); e.stopPropagation();
  });
  zEl.addEventListener('pointermove', e => {
    if (!drag) return; fromY(e); e.preventDefault(); e.stopPropagation();
  });
  const stop = e => { drag = false; try { zEl.releasePointerCapture(e.pointerId); } catch (_) {} };
  zEl.addEventListener('pointerup', stop);
  zEl.addEventListener('pointercancel', stop);

  // التصفير
  S.R.zero.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('[data-d]');
    if (!b) return;
    zeroing.set(S.zero + (+b.dataset.d) * 100);
    e.preventDefault(); e.stopPropagation();
  });

  paint();
}

function paint() {
  if (!S.ready) return;
  const o = S.optic || OPTICS['4x'];
  S.R.ret.src = /^gen/.test(o.ret) ? genReticle(o.ret) : S.base + 'reticles/' + o.ret;
  const multi = o.zmax > o.zmin && ZOOMABLE.indexOf(S.id) >= 0;
  S.R.zoom.classList.toggle('off', !multi);
  S.R.zlbl.textContent = fmt(S.zShown) + '×';
  S.R.zlbl.style.display = multi ? '' : 'none';
  const t = multi ? (S.zShown - o.zmin) / (o.zmax - o.zmin) : 1;
  const h = S.R.zoom.clientHeight || 0;
  const span = Math.max(0, h - 20);
  S.R.knb.style.top = (10 + (1 - clamp(t, 0, 1)) * span) + 'px';
  S.R.zval.innerHTML = 'تصفير <b>' + ad(S.zero) + ' م</b>';
}

// زاوية مجال الرؤية اللي بتدّي تكبير z
function fovFor(z) {
  const half = Math.tan(rad(S.baseFov) / 2);
  return 2 * Math.atan(half / Math.max(0.2, z)) * 180 / Math.PI;
}

function applyFov() {
  if (!S.camera) return;
  const f = fovFor(S.zShown);
  if (Math.abs(S.camera.fov - f) > 1e-3) {
    S.camera.fov = f;
    if (S.camera.updateProjectionMatrix) S.camera.updateProjectionMatrix();
  }
}

export function setZoom(z) {
  const o = S.optic || OPTICS['4x'];
  // عدسة ثابتة؟ التكبير بتاعها مالوش تغيير — بترجع قيمتها زي ما هي.
  if (ZOOMABLE.indexOf(S.id) < 0) return S.z;
  const v = clamp(+z || o.z, o.zmin, o.zmax);
  S.z = v;
  if (!S.open) S.zShown = v;
  paint();
  return v;
}

export function getZoom() { return S.z; }

export function setOptic(id) {
  const o = OPTICS[id] || OPTICS['4x'];
  S.id = OPTICS[id] ? id : '4x';
  S.optic = o;
  S.z = o.z; S.zShown = o.z;
  paint();
  return S.id;
}

export function open(id) {
  build();
  // الأساس = زاوية الكاميرا في وضع التصويب المستقر، بتتقرأ من اللعبة عند كل فتح
  // (main.js بيبعت دالة بترجّع FOVBASE − ١٠، أو قيمة combat.adsFov لو موجودة).
  // كده تغيير الـFOV من الإعدادات بيمشي مع الزوم بدل ما يتقاس على ٦٠ الثابتة.
  if (S.baseFovFn) { const v = +S.baseFovFn(); if (v > 5 && v < 170) S.baseFov = v; }
  if (id) setOptic(id);
  else if (!S.optic) setOptic('4x');
  if (!S.open && S.camera) S.savedFov = S.camera.fov;
  S.open = true;
  S.zShown = S.z;
  if (S.el) S.el.classList.add('on');
  paint();
  applyFov();
  return S.id;
}

export function close() {
  S.open = false;
  if (S.el) S.el.classList.remove('on');
  if (S.camera && S.savedFov != null) {
    S.camera.fov = S.savedFov;
    if (S.camera.updateProjectionMatrix) S.camera.updateProjectionMatrix();
  }
}

export function toggle(id) { S.open ? close() : open(id); return S.open; }

// سواد بره الدايرة (١ = أسود كامل زي ببجي، ٠ = مفيش سواد خالص)
export function setMask(a) {
  S.mask = clamp(+a >= 0 ? +a : 0.94, 0, 1);
  if (S.el) S.el.style.setProperty('--mask', S.mask);
  return S.mask;
}
export function isOpen() { return S.open; }

// ---------------- التصفير ----------------
// الزاوية اللي لازم يتعوّض بيها الارتفاع عشان الطلقة تضرب في الشبكة عند مسافة التصفير.
export const zeroing = {
  get range() { return S.zero; },
  get steps() { return ZERO_STEPS.slice(); },
  get velocity() {
    const w = S.weapon || {};
    return +w.muzzleVelocity || VEL[w.ammo] || 850;
  },
  // زاوية الارتفاع بالراديان
  get angle() {
    const v = this.velocity, R = S.zero;
    return Math.atan(G * R / (2 * v * v));
  },
  // هبوط الرصاصة عند مسافة r (متر)
  dropAt(r) {
    const v = this.velocity;
    const t = r / v;
    return 0.5 * G * t * t;
  },
  // فرق الارتفاع عن خط النظر عند r (+ = عالي) بعد التصفير على المسافة الحالية
  hitOffset(r) {
    const v = this.velocity, R = S.zero;
    const a = Math.atan(G * R / (2 * v * v));
    return r * Math.tan(a) - this.dropAt(r);
  },
  // اتجاه الطلقة بعد التصفير: بترفع الاتجاه لأعلى بالزاوية المطلوبة
  dir(d) {
    if (!d) return d;
    const a = this.angle;
    const L = Math.hypot(d.x, d.y, d.z) || 1;
    const c = Math.cos(a), s = Math.sin(a);
    const x = d.x / L * c, y = d.y / L * c + s, z = d.z / L * c;
    const l = Math.hypot(x, y, z) || 1;
    return { x: x / l, y: y / l, z: z / l };
  },
  set(m) {
    S.zero = clamp(Math.round((+m || 100) / 100) * 100, 100, 800);
    paint();
    return S.zero;
  },
  up() { return this.set(S.zero + 100); },
  down() { return this.set(S.zero - 100); },
};

// ---------------- الوحدة ----------------
let API = null;

export function init(ctx) {
  ctx = ctx || {};
  S.camera = ctx.camera || null;
  S.weapon = ctx.weapon || null;
  if (ctx.opticBase) S.base = String(ctx.opticBase).replace(/\/*$/, '/');
  if (typeof ctx.baseFov === 'function') S.baseFovFn = ctx.baseFov;
  else if (+ctx.baseFov > 0) S.baseFov = +ctx.baseFov;
  if (ctx.mask != null) S.mask = clamp(+ctx.mask, 0, 1);
  build();
  if (S.el) S.el.style.setProperty('--mask', S.mask);
  if (!S.optic) setOptic('4x');
  API = {
    setZoom, getZoom, setOptic, open, close, toggle, isOpen, setMask,
    overlay: S.el, zeroing, state: () => ({
      open: S.open, optic: S.id, zoom: S.z, zero: S.zero, fov: S.open ? fovFor(S.zShown) : null,
    }),
    fov: () => (S.open ? fovFor(S.zShown) : null),
  };
  return API;
}

export function update(dt) {
  if (!S.open) return;
  // الزوم بيتحرك بنعومة ناحية القيمة المطلوبة
  const k = 1 - Math.exp(-14 * (dt || 0.016));
  if (Math.abs(S.zShown - S.z) > 1e-4) {
    S.zShown += (S.z - S.zShown) * k;
    paint();
  }
  applyFov();
}

export default { init, update, setZoom, open, close, toggle, zeroing };

// جدول التحقق: لكل عدسة، التكبير وزاوية المجال اللي الكاميرا المفروض تاخدها.
export function fovTable(baseFov) {
  const b = +baseFov > 0 ? +baseFov : S.baseFov;
  const rows = [];
  for (const id in OPTICS) {
    const o = OPTICS[id];
    rows.push({ id, zoom: o.z, zmin: o.zmin, zmax: o.zmax,
      zoomable: ZOOMABLE.indexOf(id) >= 0, fov: +fovFor(o.z).toFixed(3) });
  }
  return { baseFov: b, rows };
}
