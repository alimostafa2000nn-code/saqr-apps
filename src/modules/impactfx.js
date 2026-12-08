// src/modules/impactfx.js — شرر وغبار لحظة اصطدام الرصاصة بالسطح.
//
// الفكرة: الأثر الثابت (الحفرة) بيتحط في decals.js، واللي ناقص هنا هو اللحظة:
// شرارة صغيرة بتطير من نقطة الاصطدام + سحابة غبار بلون السطح، بتختفي في نص ثانية.
//
// الأداء (موبايل أولاً):
//   - مفيش تخصيص وقت الطلق: بول (pool) ثابت من MAX جزيء بيتعمل مرة واحدة عند أول رصاصة.
//   - سقف ثابت MAX، وأقدم جزيء بيتكتب عليه (ring buffer) — مفيش تراكم مهما ضربت.
//   - التكستشر واحد بـcanvas مرة واحدة. مفيش مواد جديدة بعد أول استخدام.
//
// العقد: register('impactfx', { init(ctx), update(dt, now) })
// بيسمع EV.SHOT ({origin, dir, weapon, hit}) — نفس الحدث اللي decals.js بيستخدمه.
import * as THREE from 'three';
import { register, on, EV, game } from '../shared.js';
import * as AUDIO from '../audio.js';
import { play as playSnd } from '../audio.js';

export const MAX = 64;                       // سقف الجزيئات كلها (غبار + شرر) — رقم علي طلبه
// عدد الجزيئات بقى لكل سطح في PROF تحت (الخرسانة ٣ غبار + ٤ شرر، المعدن شرر بس، الرمل غبار بس)
const LIFE = { dust: 0.55, spark: 0.18 };   // الشرارة من فيديو ببجي: أقل من ٠.٢ ثانية

const COL = {                          // لون الغبار حسب السطح
  sand: 0xd8c79f, dirt_road: 0xc9b48c, wood: 0x9b7a52, metal: 0xb3b9c0,
  concrete: 0xbdbab2, stone: 0xb8b5ad, rock: 0xa9a49b, mud_brick: 0xb59a76,
  paving: 0xb6b2a8, glass: 0xdfe9f2,
};
/* ---------- صوت الاصطدام بالسطح (طلب علي ١٥:٤١) ----------
   الجسم (عدو) ليه صوته من combat.hitMarker، والسطح ليه صوته من هنا — الاتنين مختلفين.
   الملفات موجودة في assets/audio/impacts/. */
const SURF_SFX = {
  metal: 'impacts/bullet_metal.ogg', glass: 'impacts/impact_glass.ogg',
  wood: 'impacts/bullet_wood.ogg', sand: 'impacts/bullet_sand.ogg',
  dirt_road: 'impacts/bullet_dirt.ogg', concrete: 'impacts/bullet_concrete.ogg',
  stone: 'impacts/bullet_concrete.ogg', rock: 'impacts/bullet_concrete.ogg',
  paving: 'impacts/bullet_concrete.ogg', mud_brick: 'impacts/bullet_concrete.ogg',
};
export function impactSoundFile(kind) {
  const k = String(kind || '').toLowerCase();
  return SURF_SFX[k] || SURF_SFX.concrete;
}
/* ٩:٣٥: خامة السطح → خامة وكيل الصوت (metal|wood|concrete|stone|sand|dirt|glass|water).
   audio.playImpact(material, {at, vol}) بيتنادى لو موجود. لو لسه مش في audio.js بنرجع للملف القديم
   (SURF_SFX) من غير ما يبوّظ حاجة، فالوصلة شغالة أول ما الدالة توصل. */
const MAT_OF = {
  metal: 'metal', glass: 'glass', wood: 'wood', sand: 'sand', dirt_road: 'dirt', dirt: 'dirt', water: 'water',
  concrete: 'concrete', paving: 'concrete', mud_brick: 'concrete', stone: 'stone', rock: 'stone',
};
export function materialOf(kind) { return MAT_OF[String(kind || '').toLowerCase()] || 'concrete'; }
export function hasPlayImpact() { return typeof AUDIO.playImpact === 'function'; }

/* ٩:٣٦: صوت الاصطدام في نقطة (الانفجارات) — الانفجار ليه صوتين: الانفجار نفسه (grenades.js)
   واصطدامه بالسطح. الخامة من السطح اللي تحت النقطة (راي كاست لتحت ٤م)، وإلا concrete. */
let _ray = null, _down = null;
export function surfaceKindAt(point) {
  try {
    if (!scene || !point || point.x == null) return 'concrete';
    if (!_ray) {
      _ray = new THREE.Raycaster(); _down = new THREE.Vector3(0, -1, 0);
      _ray.camera = new THREE.PerspectiveCamera();     // المشهد فيه sprites؛ من غير كاميرا الراي كاست بيرمي
    }
    _ray.set(new THREE.Vector3(point.x, point.y + 0.25, point.z), _down);
    _ray.far = 4;
    const hits = _ray.intersectObjects(scene.children, true) || [];
    for (const h of hits) {
      const k = h.object && h.object.userData && h.object.userData.kind;
      if (k) return String(k);
    }
  } catch (e) { /* مش بنكسر الصوت عشان راي كاست */ }
  return 'concrete';
}
export function materialAt(point) { return materialOf(surfaceKindAt(point)); }
/* بيرجع 'playImpact' (وكيل الصوت) أو 'legacy' (الملف القديم) أو 'none'. */
export function playImpactAt(point, vol) {
  const v0 = vol == null ? 1 : +vol;
  const v = v0 > 1 ? 1 : (v0 < 0.05 ? 0.05 : v0);
  const at = point && point.x != null ? { x: point.x, y: point.y, z: point.z } : undefined;
  const kind = surfaceKindAt(point);
  if (hasPlayImpact()) {
    try { AUDIO.playImpact(materialOf(kind), { at, vol: v }); return 'playImpact'; } catch (e) { /* نكمّل */ }
  }
  try { playSnd(impactSoundFile(kind), { vol: v, rate: 0.9 + Math.random() * 0.2, bus: 'fx' }); return 'legacy'; } catch (e) {}
  return 'none';
}
let _lastSfx = 0;
function playImpactSound(kind, dist, at0) {
  const d = dist > 0 ? dist : 4;
  if (d > 60) return;                                  // بعيد أوي: مش مستاهل
  const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  if (now - _lastSfx < 22) return;                     // سقف: مش أكتر من ~٤٥ صوت/ثانية
  _lastSfx = now;
  if (hasPlayImpact()) {
    try {
      const at = at0 && at0.x != null ? { x: at0.x, y: at0.y, z: at0.z } : undefined;
      AUDIO.playImpact(materialOf(kind), { at, vol: clampVol(0.55 - d / 120) });
      return;
    } catch (e) { /* نكمّل على الصوت القديم */ }
  }
  playSnd(impactSoundFile(kind), {
    vol: clampVol(0.55 - d / 120), rate: 0.94 + Math.random() * 0.12, bus: 'fx',
  });
}
function clampVol(v) { return v < 0.08 ? 0.08 : (v > 0.6 ? 0.6 : v); }

export function surfaceColor(kind) {
  const k = String(kind || '').toLowerCase();
  return COL[k] || COL.concrete;
}

/* بروفايل كل سطح — الشكل اللي بيطلع من نقطة الاصطدام (طلب علي ١٠:٢٣):
   concrete/stone: غبار رمادي + شرر خفيف | metal: شرر برتقالي من غير غبار
   wood: شظايا خشب صغيرة | sand: غبار بنّي بيطلع لفوق
   consumed by: burst() تحت */
const PROF = {
  /* من فريم ببجي الحقيقي (ماين ١٠:٣٦): الشرارة البيضا هي الأساس على كل سطح،
     مفيش تراب ومفيش سحابة غبار خالص، وعمرها أقل من ٠.٢ ثانية.
     dust: 0 مقصود — لو رجعنا الغبار يوم، الرقم بيتغيّر من هنا وبس. */
  concrete:  { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xcfe4ff },
  stone:     { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xcfe4ff },
  rock:      { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xcfe4ff },
  paving:    { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xcfe4ff },
  mud_brick: { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xd6e6ff },
  metal:     { dust: 0, spark: 4, sparkCol: 0xfff6c8, haloCol: 0xffe9a8, sparkSpeed: 1.7 },
  wood:      { dust: 0, splinter: 3, splinterCol: 0x6b4a2a, spark: 3, sparkCol: 0xffffff, haloCol: 0xcfe4ff },
  sand:      { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xd9d2c2 },
  dirt_road: { dust: 0, spark: 3, sparkCol: 0xffffff, haloCol: 0xd9d2c2 },
  glass:     { dust: 0, spark: 4, sparkCol: 0xffffff, haloCol: 0xcfe8ff, sparkSpeed: 1.6 },
};
export function profileOf(kind) {
  const k = String(kind || '').toLowerCase();
  return PROF[k] || PROF.concrete;
}
export function particleCount(kind) {
  const q = profileOf(kind);
  // كل شرارة = قلب أبيض + هالة (٢ جزيئات)
  return (q.dust || 0) + (q.spark || 0) * 2 + (q.splinter || 0);
}

let scene = null, tex = null, ready = false, cursor = 0;
const pool = [];
export const stats = { hits: 0, spawns: 0, skipped: 0, live: 0 };

function makeTex() {
  const S = 64;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  if (!g) return null;
  const r = g.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  try { t.colorSpace = THREE.SRGBColorSpace; } catch (e) {}
  return t;
}

function ensure() {
  if (ready) return true;
  const sc = (game && game.scene) || scene;
  if (!sc) return false;
  scene = sc;
  tex = makeTex();
  for (let i = 0; i < MAX; i++) {
    const mat = new THREE.SpriteMaterial({
      map: tex, transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.frustumCulled = false;
    sp.renderOrder = 4;
    scene.add(sp);
    pool.push({ sp, on: false, t: 0, life: 0, vx: 0, vy: 0, vz: 0, s0: 0, s1: 0, a0: 1, spark: false });
  }
  ready = true;
  return true;
}

function take() {                       // ring buffer: أقدم واحد بيترجع تاني
  for (let i = 0; i < MAX; i++) {
    const k = (cursor + i) % MAX;
    if (!pool[k].on) { cursor = (k + 1) % MAX; return pool[k]; }
  }
  const p = pool[cursor];
  cursor = (cursor + 1) % MAX;
  return p;
}

/* نوع الجزيء: 'dust' غبار | 'spark' شرارة | 'splinter' شظية خشب
   consumed by: burst() */
function emitOne(p, x, y, z, color, kind, opt) {
  opt = opt || {};
  const spark = kind === 'spark';
  const halo = kind === 'halo';
  p.on = true; p.t = 0;
  p.kind = kind;
  p.life = opt.life || (spark ? LIFE.spark : LIFE.dust);
  p.spark = spark;
  p.sp.visible = true;
  p.sp.position.set(x, y, z);
  p.sp.material.color.setHex(color);
  p.sp.material.blending = (spark || halo) ? THREE.AdditiveBlending : THREE.NormalBlending;
  p.sp.material.needsUpdate = true;
  const sp = opt.speed || (spark ? 1.9 : (halo ? 0.5 : (kind === 'splinter' ? 2.2 : 0.75)));
  p.vx = (Math.random() - .5) * sp;
  // الغبار على الرمل بيطلع لفوق، والباقي بيتقّل مع الجاذبية
  const up = opt.rise != null ? opt.rise : (spark ? 1.6 : (halo ? 0.2 : 0.9));
  p.vy = (Math.random() * 0.9 + 0.35) * up;
  p.vz = (Math.random() - .5) * sp;
  p.g = opt.gravity != null ? opt.gravity : (spark ? 9.5 : (halo ? 0 : 1.4));
  /* مقاس الشرارة من الفيديو: القلب ~٣٪ من عرض الشاشة عند مسافة قريبة (٠.١ م على ٢ م) */
  if (opt.size) {
    p.s0 = opt.size; p.s1 = opt.size * (spark ? 0.42 : 0.55);
  } else {
    p.s0 = spark ? 0.10 : (halo ? 0.17 : (kind === 'splinter' ? 0.03 + Math.random() * 0.02 : 0.10 + Math.random() * 0.06));
    p.s1 = spark ? 0.04 : (halo ? 0.09 : (kind === 'splinter' ? 0.02 : 0.34 + Math.random() * 0.16));
  }
  p.a0 = spark ? 1 : (halo ? 0.38 : (kind === 'splinter' ? 0.9 : 0.55));
  p.sp.scale.setScalar(p.s0);
  p.sp.material.opacity = p.a0;
}

// نقطة اصطدام + اتجاه السطح (مش لازم متطبع) + نوع السطح
export function burst(point, normal, kind, dist) {
  if (!point) return 0;
  if (!ensure()) return 0;
  stats.hits++;
  const q = profileOf(kind);
  const n = normal && (normal.x || normal.y || normal.z) ? normal : { x: 0, y: 1, z: 0 };
  const L = Math.hypot(n.x, n.y, n.z) || 1;
  const nx = n.x / L, ny = n.y / L, nz = n.z / L;
  const dustCol = q.dustCol != null ? q.dustCol : surfaceColor(kind);
  let made = 0;
  for (let i = 0; i < (q.dust || 0); i++) {
    const p = take();
    emitOne(p, point.x + nx * 0.04, point.y + ny * 0.04, point.z + nz * 0.04, dustCol, 'dust', { rise: q.rise });
    made++;
  }
  for (let i = 0; i < (q.splinter || 0); i++) {
    const p = take();
    emitOne(p, point.x + nx * 0.03, point.y + ny * 0.03, point.z + nz * 0.03, q.splinterCol || 0x6b4a2a, 'splinter', { life: 0.35, gravity: 7 });
    made++;
  }
  /* مقاس الشرارة بالمتر من البُعد: ٢٢–٤٠px على شاشة ٩٢٠px (من الفيديو) */
  const d = (dist > 0.5 && dist < 200) ? dist : 3;
  const coreS = Math.max(0.03, Math.min(0.22, 0.030 * d));
  for (let i = 0; i < (q.spark || 0); i++) {
    /* قلب أبيض + هالة حواليه — دي اللي بتدي إحساس الإصابة في ببجي */
    const core = take();
    emitOne(core, point.x + nx * 0.03, point.y + ny * 0.03, point.z + nz * 0.03, q.sparkCol || 0xffffff, 'spark', { speed: q.sparkSpeed, size: coreS });
    made++;
    const halo = take();
    emitOne(halo, point.x + nx * 0.03, point.y + ny * 0.03, point.z + nz * 0.03, q.haloCol || 0xcfe4ff, 'halo', { speed: q.sparkSpeed, size: coreS * 1.7 });
    made++;
  }
  stats.spawns += made;
  return made;
}

/* سحابة دم على الجسم (من الفيديو): دايرة حمرا غامقة ~٧٠px على شاشة ١٢٨٠
   (٥.٥٪ من العرض) بتظهر لحظة الإصابة وبتتلاشى في ~٠.٣٥ ثانية.
   consumed by: combat.js (bloodBurst) */
export function bloodCloud(point, opts) {
  if (!point) return 0;
  if (!ensure()) return 0;
  opts = opts || {};
  const d = (opts.dist > 0.5 && opts.dist < 200) ? opts.dist : 4;
  /* ٧٠px من ١٢٨٠ = ٥.٥٪ → على شاشة ٩٢٠ ≈ ٠.٠٥٩*d متر */
  const size = Math.max(0.18, Math.min(1.4, 0.059 * d));
  const col = opts.color || 0x8e1410;
  let made = 0;
  for (let i = 0; i < 3; i++) {
    const p = take();
    const jx = (Math.random() - .5) * size * 0.5, jy = (Math.random() - .5) * size * 0.5, jz = (Math.random() - .5) * size * 0.5;
    emitOne(p, point.x + jx, point.y + jy, point.z + jz, col, 'dust',
      { life: 0.35, speed: 0.35, rise: 0.15, gravity: 0, size: size * (0.7 + Math.random() * 0.5) });
    p.a0 = 0.62;
    p.sp.material.opacity = p.a0;
    made++;
  }
  return made;
}

export function clear() {
  for (const p of pool) { p.on = false; p.sp.visible = false; p.sp.material.opacity = 0; }
  stats.hits = 0; stats.spawns = 0; stats.skipped = 0; stats.live = 0;
  cursor = 0;
}
export function count() {
  let n = 0;
  for (const p of pool) if (p.on) n++;
  return n;
}

register('impactfx', {
  init(ctx) {
    scene = (ctx && ctx.scene) || (game && game.scene) || null;
    ready = false;
    on(EV.SHOT, d => {
      const h = d && d.hit;
      if (!h || !h.point) { stats.skipped++; return; }
      let nrm = null;
      try {
        if (h.face && h.face.normal) nrm = h.face.normal.clone().transformDirection(h.object.matrixWorld);
      } catch (e) { nrm = null; }
      if (!nrm && d.dir) nrm = new THREE.Vector3(-d.dir.x, -d.dir.y, -d.dir.z);
      const kind = (h.object && h.object.userData && h.object.userData.kind) || 'concrete';
      let dist = h.distance;
      if (!(dist > 0) && d && d.origin) { try { dist = h.point.distanceTo(d.origin); } catch (e) {} }
      burst(h.point, nrm, kind, dist);
      try { playImpactSound(kind, dist, h.point); } catch (e) {}
    });
  },
  update(dt) {
    if (!ready) return;
    const d = Math.min(dt || 0.016, 0.1);
    let live = 0;
    for (const p of pool) {
      if (!p.on) continue;
      p.t += d;
      const k = p.t / p.life;
      if (k >= 1) { p.on = false; p.sp.visible = false; p.sp.material.opacity = 0; continue; }
      p.vy -= (p.g != null ? p.g : (p.spark ? 9.5 : 1.4)) * d;
      p.sp.position.x += p.vx * d;
      p.sp.position.y += p.vy * d;
      p.sp.position.z += p.vz * d;
      p.sp.scale.setScalar(p.s0 + (p.s1 - p.s0) * Math.sqrt(k));
      p.sp.material.opacity = p.a0 * (1 - k) * (1 - k);
      live++;
    }
    stats.live = live;
  },
});

if (typeof window !== 'undefined') {
  window.__IMPACTFX = { count, clear, burst, bloodCloud, stats, surfaceColor, profileOf, particleCount, MAX, impactSoundFile };
}

export default { burst, bloodCloud, clear, count };
