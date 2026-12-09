// wpnmesh.js — ميش سلاح إجرائي من بدائيات three.js: صفر أصول، صفر مكتبات، صفر تحميل خارجي.
//
// ليه: البوت في bots.js شايل `BoxGeometry(0.07,0.09,0.62)` — صندوق خشب عايم قدام الصدر،
// مفيش ماسورة ولا مخزن ولا أخمص. والـ١٨ سلاح الجديدة كلها بتستعير ميشات موجودة بالـalias،
// فـP90 بيبان PP-19 وWin94 بيبان SKS. الملف ده بيبني الشكل من أجزاء بدائية (receiver،
// ماسورة، handguard، مخزن، أخمص، مسدس، منظار، كاتم، bipod، أنبوبة شوزن) ببارامترات لكل سلاح.
//
// الاستخدام:  import { build } from './wpnmesh.js';
//             const g = build('p90');            // Group جاهز يتحط في الإيد
//             const g = build(id, { cat });      // لو مش في SPEC، بياخد شكل الفئة
//             const g = build(id, { lod: true }); // نسخة خفيفة (بدون تفاصيل صغيرة)
//
// المحور: الماسورة على -Z، فوق +Y، المقبض عند نقطة الأصل، بالمتر — نفس اتفاقية المانيفست.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register } from '../shared.js';

const MAT = {
  metal: new THREE.MeshLambertMaterial({ color: 0x2b2c30 }),
  poly: new THREE.MeshLambertMaterial({ color: 0x3c3d37 }),
  wood: new THREE.MeshLambertMaterial({ color: 0x6b4a2a }),
  dark: new THREE.MeshLambertMaterial({ color: 0x1b1c1f }),
  glass: new THREE.MeshLambertMaterial({ color: 0x24303a }),
};

// L = الطول الكلي (م) · bar = طول الماسورة · mag = box|curved|drum|none
// stock = solid|skeleton|none|folding · bull = bullpup · sup = كاتم · bipod · wood = أخمص خشب
export const SPEC = {
  // --- الأسلحة الجديدة (batch 1) ---
  famas:    { L: 0.76, bar: 0.34, mag: 'box',      stock: 'none',     bull: 1 },
  g36c:     { L: 0.72, bar: 0.30, mag: 'curved',   stock: 'folding' },
  p90:      { L: 0.50, bar: 0.20, mag: 'box',      stock: 'none',     bull: 1 },
  mp5k:     { L: 0.45, bar: 0.13, mag: 'curved',   stock: 'none' },
  s12k:     { L: 0.91, bar: 0.40, mag: 'box',      stock: 'solid' },
  s1897:    { L: 1.00, bar: 0.52, mag: 'none',     stock: 'solid',    wood: 1, pump: 1 },
  o12:      { L: 0.86, bar: 0.36, mag: 'drum',     stock: 'solid' },
  dbs:      { L: 0.70, bar: 0.42, mag: 'none',     stock: 'solid',    wood: 1 },
  mosin:    { L: 1.23, bar: 0.62, mag: 'none',     stock: 'solid',    wood: 1, bolt: 1 },
  win94:    { L: 1.10, bar: 0.52, mag: 'none',     stock: 'solid',    wood: 1, lever: 1 },
  vss:      { L: 0.89, bar: 0.26, mag: 'box',      stock: 'skeleton', sup: 1 },
  slr:      { L: 1.02, bar: 0.48, mag: 'box',      stock: 'solid' },
  mk47:     { L: 0.88, bar: 0.36, mag: 'curved',   stock: 'solid' },
  mg3:      { L: 1.22, bar: 0.55, mag: 'drum',     stock: 'solid',    bipod: 1 },
  lynx:     { L: 1.30, bar: 0.70, mag: 'box',      stock: 'skeleton', bipod: 1, brake: 1 },
  p18c:     { L: 0.19, bar: 0.09, mag: 'box',      stock: 'none',     pistol: 1 },
  skorpion: { L: 0.27, bar: 0.11, mag: 'box',      stock: 'none',     pistol: 1 },
  r45:      { L: 0.28, bar: 0.14, mag: 'none',     stock: 'none',     pistol: 1, wood: 1 },
  // --- ميشات موجودة بتُستعار كـalias (نفس الشكل تقريبًا) ---
  aug:      { L: 0.79, bar: 0.36, mag: 'box',      stock: 'none',     bull: 1 },
  groza:    { L: 0.70, bar: 0.24, mag: 'curved',   stock: 'none',     bull: 1 },
  qbz:      { L: 0.75, bar: 0.30, mag: 'curved',   stock: 'none',     bull: 1 },
  pp19:     { L: 0.66, bar: 0.26, mag: 'drum',     stock: 'folding' },
  smg:      { L: 0.60, bar: 0.20, mag: 'curved',   stock: 'folding' },
  shotgun:  { L: 0.98, bar: 0.50, mag: 'none',     stock: 'solid',    pump: 1 },
  sawed_off:{ L: 0.55, bar: 0.26, mag: 'none',     stock: 'none',     wood: 1 },
  s686:     { L: 1.05, bar: 0.56, mag: 'none',     stock: 'solid',    wood: 1 },
  sks:      { L: 1.02, bar: 0.50, mag: 'box',      stock: 'solid',    wood: 1 },
  kar98k:   { L: 1.11, bar: 0.60, mag: 'none',     stock: 'solid',    wood: 1, bolt: 1 },
  m24:      { L: 1.09, bar: 0.56, mag: 'box',      stock: 'solid',    wood: 1, bolt: 1 },
  mk14:     { L: 0.90, bar: 0.44, mag: 'box',      stock: 'solid' },
  akm:      { L: 0.88, bar: 0.37, mag: 'curved',   stock: 'solid' },
  m249:     { L: 1.04, bar: 0.46, mag: 'drum',     stock: 'solid',    bipod: 1 },
  awm:      { L: 1.27, bar: 0.66, mag: 'box',      stock: 'skeleton', bipod: 1 },
  p92:      { L: 0.21, bar: 0.11, mag: 'box',      stock: 'none',     pistol: 1 },
  pistol:   { L: 0.20, bar: 0.10, mag: 'box',      stock: 'none',     pistol: 1 },
  r1895:    { L: 0.30, bar: 0.16, mag: 'none',     stock: 'none',     pistol: 1, wood: 1 },
  rifle:    { L: 0.94, bar: 0.40, mag: 'curved',   stock: 'solid' },
};

// تفاصيل بتفرّق العائلات في الصورة من غير ما تقرا الاسم
const SCOPE = new Set(['mosin', 'kar98k', 'm24', 'awm', 'lynx', 'vss', 'sks', 'mk14', 'slr']);
const TUBE = new Set(['s12k', 's1897', 'o12', 'dbs', 'shotgun', 's686', 'sawed_off']); // أنبوبة تحت الماسورة
const HANDLE = new Set(['famas', 'aug', 'p90', 'mg3', 'm249']);                          // مقبض حمل فوق
const SHROUD = new Set(['mg3', 'm249']);
const SMG = new Set(['smg', 'mp5k', 'pp19', 'skorpion', 'p90', 'g36c']);      // جسم تخين وماسورة قصيرة                                                 // غلاف ماسورة تخين

// شكل افتراضي لكل فئة — أي سلاح مش في SPEC بياخد واحد من دول
const BY_CAT = {
  ar: 'akm', smg: 'smg', shotgun: 'shotgun', sniper: 'm24',
  lmg: 'm249', pistol: 'p92', dmr: 'mk14', melee: null, throwable: null,
};

// ---------------------------------------------------------------------------
//  طبقة GLB — الميش الحقيقي الأول، والبدائي fallback
//  التحميل مرة واحدة، والـgeometry والمادة مشتركة بين كل النسخ (clone رخيص على الموبايل).
// ---------------------------------------------------------------------------
const WC = {
  wpn_grip_rubber: 0x2e2e2e, wpn_gunmetal: 0x6b6f73, wpn_polymer_black: 0x3d4045,
  wpn_steel_blued: 0x4a5a6e, wpn_steel_polished: 0x9aa0a6,
  wpn_wood_light_worn: 0xa9824f, wpn_wood_walnut_dark: 0x5a3a22,
};

// الخمسة اللي ملهاش ميش حقيقي في الريبو — بتفضل إجرائية
export const PROCEDURAL_ONLY = new Set(['p90', 'win94', 'vss', 's12k', 's1897']);
const GLB = new Map();          // manifest key → Object3D (proto)
// نفس خريطة weapons.js MANIFEST_ALIAS — نسخة افتراضية هنا عشان لو حد نادى build()
// قبل ما registerWeapons تشتغل (البوتات بتتولد بدري) يلاقي الميش الصح.
const DEFAULT_ALIAS = {
  famas: 'aug', g36c: 'qbz', p90: 'groza', mp5k: 'smg', s12k: 'shotgun', s1897: 'shotgun',
  o12: 'sawed_off', dbs: 's686', mosin: 'kar98k', win94: 'm24', vss: 'mk14', slr: 'sks',
  mk47: 'akm', mg3: 'm249', lynx: 'awm', p18c: 'p92', skorpion: 'pistol', r45: 'r1895',
};
let ALIAS = {}, BASE = 'assets/wpn/';

/** alias السلاح الجديد → ميش موجود (من weapons.js MANIFEST_ALIAS). */
export function setAliases(m) { ALIAS = m || {}; return ALIAS; }
/** مفتاح المانيفست اللي بيتحمّل للسلاح ده، أو null لو إجرائي. */
export function glbKeyFor(id) {
  if (PROCEDURAL_ONLY.has(id)) return null;
  return ALIAS[id] || DEFAULT_ALIAS[id] || id;
}
export function glbLoaded(id) { const k = glbKeyFor(id); return !!(k && GLB.has(k)); }

/**
 * تحميل ميشات الـGLB مرة واحدة. بيرجع عدد اللي اتحمّل.
 * @param {{base?:string, ids?:string[]}} [o]
 */
export async function preload(o = {}) {
  if (typeof fetch !== 'function') return 0;
  const base = o.base !== undefined ? o.base : BASE;
  /* ٨ ديسمبر: كان بيحمّل كل مفاتيح SPEC — ١٣ ملف / ~٣٫٢ ميجا بتنزل وسط الماتش
     واللاعب شايل سلاح واحد. دلوقتي بيحمّل المطلوب بس (o.ids)، والافتراضي سلاح
     واحد + الاحتياطي، والباقي عند أول build() عبر ensureGlb(). */
  const want = (o.ids && o.ids.length) ? o.ids.slice() : [o.defaultId || PRELOAD_DEFAULT];
  let MAN;
  try { MAN = MANC || await (await fetch(base + 'manifest.json')).json(); MANC = MAN; } catch (e) { return 0; }
  const keys = new Set();
  for (const id of want) {
    const k = glbKeyFor(id);
    if (k && MAN[k] && !GLB.has(k)) keys.add(k);
  }
  const loader = new GLTFLoader();
  let n = 0;
  await Promise.all([...keys].map(k => new Promise(res => {
    /* LOD: لو المانيفست فيه ملف خفيف (lod)، بنحمّله للكاش بدل الموديل الثقيل.
       الكاش ده بيستخدمه اللوت والبوتات والشاشة — مش السلاح اللي في الإيد (ده
       بيتحمّل من md.file في setWeapon). مثال: akm ثقيل ٣٨٬٤٤٦ → خفيف ٣٬٢١٢. */
    loader.load(base + (MAN[k].lod || MAN[k].file), g => {
      const root = g.scene;
      root.traverse(o2 => {
        if (!o2.isMesh) return;
        const src = Array.isArray(o2.material) ? o2.material : [o2.material];
        const out = src.map(m => {
          if (isPBRMaterial(m)) return keepPBRMaps(m, null);   // موديل حقيقي: منستبدلش خامته
          const nm = (m && m.name) || '';
          return new THREE.MeshPhongMaterial({
            color: WC[nm.indexOf('wpn_') === 0 ? nm : 'wpn_' + nm] || 0x6b6f73,
            specular: 0x9aa3ab, shininess: 38,
          });
        });
        o2.material = Array.isArray(o2.material) ? out : out[0];
        /* الأداء: الميش ده بيتحرك مع الـviewmodel كل فريم — بنحسب له كرة إحاطة صحيحة
           ونسيبه يتقصّ (cull) زي أي ميش تاني بدل ما يتحسب وهو بره الكادر. */
        o2.geometry.computeBoundingBox(); o2.geometry.computeBoundingSphere();
        o2.frustumCulled = true;
      });
      GLB.set(k, root); n++; res();
    }, undefined, () => res());
  })));
  return n;
}

const CACHE = new Map();
let MANC = null;                        // مانيفست محفوظ: مش محتاجين نجيبه كل مرة
const PEND = new Set();                 // ملفات بتتحمّل دلوقتي — منع التكرار
const PRELOAD_DEFAULT = 'm416';          // سلاح البداية الفعلي (main.js:2021: loadout.weapon() الافتراضي m416، ١٥٥ كيلو)

/** تحميل ميش سلاح واحد عند الطلب — بيتنادى من build() أول ما السلاح يظهر. */
export function ensureGlb(id) {
  const k = glbKeyFor(id);
  if (!k || GLB.has(k) || PEND.has(k) || typeof fetch !== 'function') return Promise.resolve(false);
  PEND.add(k);
  return preload({ ids: [id] }).then(n => { PEND.delete(k); return n > 0; }, () => { PEND.delete(k); return false; });
}

// ٨٩٨: تطبيع مقياس الـGLB — كل ملف GLB متصدّر بوحدات مختلفة (AKM ٠.٥٩م · M416 ٠.١٢م محليًا)،
// فميش واحد بيطلع عملاق والتاني قزم على نفس الكاميرا. بنسجّل معامل لكل (ملف + هدف) أول استخدام،
// والهدف = طول السلاح الإجرائي نفسه من SPEC.L — نفس الميش اللي كان بيترسم قبل الـGLB.
const NORM = new Map();
export function normFactor(gk, obj, target) {
  const key = String(gk || '') + '|' + target;
  if (NORM.has(key)) return NORM.get(key);
  let f = 1;
  try {
    const b = new THREE.Box3().setFromObject(obj);
    const sz = b.getSize(new THREE.Vector3());
    const len = Math.max(sz.x, sz.y, sz.z);
    if (len > 1e-4 && isFinite(len) && target > 0) f = target / len;
  } catch (e) { f = 1; }
  if (!isFinite(f) || f <= 0) f = 1;
  NORM.set(key, f);
  return f;
}

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}
function cyl(r, len, mat, x, y, z, seg) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg || 8), mat);
  m.rotation.x = Math.PI / 2;          // محور الأسطوانة على Z
  m.position.set(x, y, z);
  return m;
}

/**
 * يبني شكل سلاح كـTHREE.Group. النتيجة متخزنة ومشتركة (clone لو عايز نسخة مستقلة).
 * @param {string} id معرّف السلاح
 * @param {{cat?:string, lod?:boolean, clone?:boolean}} [o]
 */
export function build(id, o = {}) {
  const key = String(id || 'rifle');
  try {
    /* البوتات لازم تفضل إجرائية دايمًا: لو الكاش فيه GLB للسلاح، البوت كان
       بياخد نسخة منه (٣٨–٤٩ ألف تراينجل لكل بوت). العلم ده بيقفل الباب نهائيًا. */
    const gk = o && o.proceduralOnly ? null : glbKeyFor(key);
    /* مش في الكاش؟ حمّله في الخلفية مرة واحدة — الميش الإجرائي بيغطي لحد ما يوصل. */
    if (gk && !GLB.has(gk)) { try { ensureGlb(key); } catch (e) {} }
    const proto = gk && GLB.get(gk);
    if (proto) {                                 // ميش حقيقي: geometry/material مشتركة
      const g = proto.clone(true);
      const sp = SPEC[key] || SPEC[BY_CAT[(o && o.cat) || 'ar']];
      const target = (sp && sp.L) || 0.9;
      const f = normFactor(gk, g, target);
      if (Math.abs(f - 1) > 1e-3) g.scale.multiplyScalar(f);
      g.userData.wpnmesh = { id: key, glb: gk, parts: g.children.length, norm: +f.toFixed(3), target };
      return g;
    }
    let base = CACHE.get(key);
    if (!base) {
      base = make(key, o);
      CACHE.set(key, base);
    }
    const g = base.clone(true);                   // كائن مستقل دايمًا: الأب واحد بس في three.js
    g.userData.wpnmesh = Object.assign({}, base.userData.wpnmesh);
    return g;
  } catch (e) {
    // مفيش سيناريو يوقف توليد بوت أو سلاح بسبب الشكل
    return fallbackMesh(key);
  }
}

/** آخر حل: صندوق بسيط — بيرجّع دايمًا بدل ما يرمي. */
function fallbackMesh(id) {
  const g = new THREE.Group();
  g.name = 'wpn_fallback_' + id;
  g.add(box(0.055, 0.075, 0.58, MAT.metal, 0, 0, -0.18));
  g.userData.wpnmesh = { id, fallback: true, parts: 1 };
  g.userData.muzzle = new THREE.Vector3(0, 0, -0.47);
  return g;
}

function make(id, o) {
  const sp = SPEC[id] || SPEC[BY_CAT[o.cat] || 'ar'] || SPEC.rifle;
  const lod = !!o.lod;
  const g = new THREE.Group();
  g.name = 'wpn_' + id;
  const metal = MAT.metal, poly = MAT.poly;
  const bodyMat = sp.wood ? MAT.wood : poly;
  const pistol = !!sp.pistol;

  const L = sp.L, bar = sp.bar;
  const recH = pistol ? 0.052 : (SMG.has(id) ? 0.092 : (sp.bull ? 0.088 : 0.076));
  const recW = pistol ? 0.038 : 0.050;
  const recL = pistol ? L * 0.42 : L * 0.30;
  const recZ = 0;
  const frontZ = recZ - recL / 2;                 // مقدمة الـreceiver
  const barrelEnd = frontZ - bar;
  const yMid = recH * 0.12;                       // ارتفاع محور الماسورة

  // ١) الـreceiver
  g.add(box(recW, recH, recL, metal, 0, 0, recZ));

  // ٢) المسدس: سلايد فوق + مقبض مايل، وخلاص
  if (pistol) {
    g.add(box(recW * 0.96, 0.030, recL * 0.96, poly, 0, recH / 2 + 0.014, recZ - recL * 0.04)); // السلايد
    g.add(cyl(0.0085, bar, metal, 0, yMid, frontZ - bar / 2, 8));                                // الماسورة
    const gr = box(0.030, 0.095, 0.036, sp.wood ? bodyMat : poly, 0, -recH / 2 - 0.052, recZ + recL * 0.30);
    gr.rotation.x = 0.26;
    g.add(gr);
    if (sp.wood) g.add(box(0.026, 0.030, 0.040, MAT.wood, 0, -recH / 2 - 0.012, recZ + recL * 0.30)); // مخزن المسدس الخشب
  } else {
    // ٢ب) الماسورة + الفوّهة
    g.add(cyl(SHROUD.has(id) ? 0.016 : 0.011, bar, metal, 0, yMid, frontZ - bar / 2, 8));
    if (!lod) g.add(cyl(0.016, 0.032, MAT.dark, 0, yMid, barrelEnd + 0.016, 8));

    // ٣) handguard فوق الماسورة
    if (!lod) g.add(box(recW * 0.94, recH * 0.72, bar * 0.52, bodyMat, 0, yMid, frontZ - bar * 0.30));

    // ٣ب) أنبوبة الشوزن تحت الماسورة — أوضح علامة للعائلة دي
    if (TUBE.has(id)) g.add(cyl(0.015, bar * 0.95, MAT.dark, 0, yMid - recH * 0.50, frontZ - bar * 0.48, 8));

    // ٤) المخزن
    if (sp.bull) {
      // bullpup: المخزن ورا المقبض، والجسم جسم واحد طويل
      if (sp.mag !== 'none') g.add(box(0.032, 0.105, 0.040, metal, 0, -recH / 2 - 0.052, recZ + recL * 0.56));
      g.add(box(recW * 1.02, recH * 1.08, L * 0.34, bodyMat, 0, 0.004, recZ + recL / 2 + L * 0.17)); // جسم الـbullpup (أخمص مدمج)
    } else if (sp.mag === 'curved' && SMG.has(id)) {
      g.add(box(0.030, 0.150, 0.034, metal, 0, -recH / 2 - 0.075, recZ - recL * 0.06));
    } else if (sp.mag === 'curved') {
      for (let i = 0; i < 3; i++) {
        const b = box(0.030, 0.050, 0.026, metal, 0, -recH / 2 - 0.026 - i * 0.042, recZ - recL * 0.04 - i * 0.014);
        b.rotation.x = -0.18 * i;
        g.add(b);
      }
    } else if (sp.mag === 'box') {
      g.add(box(0.032, 0.100, 0.040, metal, 0, -recH / 2 - 0.050, recZ - recL * 0.04));
    } else if (sp.mag === 'drum') {
      const d = cyl(0.056, 0.028, metal, 0, -recH / 2 - 0.056, recZ - recL * 0.04, 12);
      d.rotation.z = Math.PI / 2;
      g.add(d);
    }

    // ٥) المقبض — في الـbullpup بيتقدم للأمام
    const gz = sp.bull ? recZ - recL * 0.55 : recZ + recL * 0.26;
    const grip = box(0.028, 0.085, 0.036, poly, 0, -recH / 2 - 0.040, gz);
    grip.rotation.x = 0.22;
    g.add(grip);

    // ٦) الأخمص
    if (sp.stock === 'solid') {
      g.add(box(recW * 0.78, recH * 0.85, L * 0.26, bodyMat, 0, -recH * 0.08, recZ + recL / 2 + L * 0.13));
    } else if (sp.stock === 'skeleton') {
      const zc = recZ + recL / 2 + L * 0.12;
      g.add(box(0.012, 0.014, L * 0.24, metal, 0, recH * 0.26, zc));
      g.add(box(0.012, 0.014, L * 0.24, metal, 0, -recH * 0.34, zc));
      g.add(box(0.014, 0.080, 0.016, metal, 0, 0, zc + L * 0.12));
    } else if (sp.stock === 'folding') {
      g.add(box(0.010, 0.012, L * 0.22, metal, 0.021, recH * 0.06, recZ + recL / 2 + L * 0.11));
    }

    // ٧) قاعدة المنظار (picatinny) فوق الـreceiver
    if (!lod) g.add(box(recW * 0.52, 0.008, recL * 0.80, MAT.dark, 0, recH / 2 + 0.004, recZ));

    // ٨) منظار — أسطوانة تخينة فوق = عائلة السنايبر/DMR
    if (SCOPE.has(id) && !lod) {
      const sl = L * 0.26, sr = 0.031;
      g.add(cyl(sr, sl, MAT.dark, 0, recH / 2 + 0.044, recZ - recL * 0.10, 10));
      g.add(cyl(sr * 1.30, 0.024, MAT.glass, 0, recH / 2 + 0.044, recZ - recL * 0.10 - sl / 2, 10)); // عدسة
      g.add(box(0.014, 0.030, 0.014, MAT.dark, 0, recH / 2 + 0.020, recZ - recL * 0.10 - sl * 0.30)); // قاعدة
      g.add(box(0.014, 0.030, 0.014, MAT.dark, 0, recH / 2 + 0.020, recZ - recL * 0.10 + sl * 0.30));
    }

    // ٩) كاتم / فرامل
    if (sp.sup) g.add(cyl(0.021, bar * 0.60, MAT.dark, 0, yMid, barrelEnd - bar * 0.24, 10));
    if (sp.brake && !lod) g.add(box(recW * 0.60, recH * 0.50, 0.042, MAT.dark, 0, yMid, barrelEnd - 0.010));

    // ١٠) bipod
    if (sp.bipod && !lod) {
      for (const s of [-1, 1]) {
        const leg = box(0.008, 0.11, 0.008, MAT.dark, s * 0.018, -0.060, frontZ - bar * 0.55);
        leg.rotation.z = s * 0.30;
        g.add(leg);
      }
    }

    // ١١) مقبض حمل فوق (LMG وbullpup)
    if (HANDLE.has(id) && !lod) g.add(box(0.016, 0.032, recL * 0.55, MAT.dark, 0, recH / 2 + 0.034, recZ - recL * 0.08));

    // ١٢) مضخة الشوزن / مقبض أمامي
    if ((sp.pump || sp.carry) && !lod) {
      g.add(box(recW * 0.88, 0.032, 0.070, bodyMat, 0, -recH * 0.06, frontZ - bar * (sp.pump ? 0.34 : 0.14)));
    }

    // ١٣) ترباس / ليفر
    if (sp.bolt && !lod) g.add(box(0.030, 0.008, 0.008, MAT.dark, 0.028, recH * 0.08, recZ + recL * 0.10));
    if (sp.lever && !lod) {
      const lv = box(0.008, 0.050, 0.010, MAT.dark, 0, -recH / 2 - 0.022, recZ + recL * 0.16);
      lv.rotation.x = 0.5;
      g.add(lv);
    }
  }

  g.userData.wpnmesh = { id, L, bar, lod, parts: g.children.length };
  // نقطة الفوّهة — نفس اتفاقية المانيفست عشان باقي الكود يلاقيها
  g.userData.muzzle = new THREE.Vector3(0, yMid, barrelEnd - (sp.sup ? bar * 0.5 : 0.02));
  return g;
}

/** اسم الشكل اللي بيتبني (لو حد عايز يقول للمهندس من إيه). */
export function meshIdFor(id, cat) {
  return SPEC[id] ? id : (BY_CAT[cat] || 'ar');
}

/**
 * صف كل الأشكال قدام اللاعب للتصوير — أداة تحقق بصري بس (بتتنادى من window.__WPNROW).
 * مش بتتنداء في اللعب العادي.
 */
export function row(ids) {
  const D = typeof window !== 'undefined' && window.__DBG;
  if (!D || !D.scene) return 0;
  const list = ids || Object.keys(SPEC);
  list.forEach((id, i) => {
    const g = build(id, { clone: true });
    g.rotation.y = Math.PI / 2;                       // مقطع جانبي
    g.position.set(-2.4 + (i % 6) * 0.95, 1.35 - Math.floor(i / 6) * 0.42, -2.6);
    D.scene.add(g);
  });
  return list.length;
}

// bots.js بينادي get('wpnmesh').build — قبل كده كان فيه __WPNMESH بس، والـregistry بيرجّع undefined
register('wpnmesh', {
  build, meshIdFor, row, preload, glbLoaded, setAliases,
  /* مكتبة: مفيش تهيئة ولا تحديث — بس لازم يبقوا موجودين.
     shared.js بينادي m.init/m.update على كل موديول مسجّل، والـProxy بيلوّج
     'not provided' كل مرة — يعني كل فريم في updateAll. */
  init() { return true; },
  update() { },
});

if (typeof window !== 'undefined') {
  window.__WPNMESH = { build, meshIdFor, row, preload, glbLoaded, setAliases, SPEC, PROCEDURAL_ONLY };
  window.__WPNROW = (ids) => row(ids);
}

/* ===== ٢٠:٠٥: خامات السلاح في أول شخص =====
   المشكلة: main.js كان بيستبدل خامة الـGLB بخامة Phong بلون واحد فلات، فالسلاح بيبان
   مكعّب ومسطّح ومفيش فرق بين معدن وبوليمر وخشب.
   الحل: بنسيب هندسة الـGLB زي ما هي، وبنعمل خامة Standard بالاسم (معدن/بوليمر/خشب/مطاط)
   بلمعة وخشونة مناسبة، وبنحط خريطة بيئة مولّدة من RoomEnvironment عشان المعدن يلمع
   من غير أي أصل خارجي. صفر مكتبات جديدة — كله من three. */
const WSTYLE = {
  wpn_grip_rubber:     [0x232529, 0.05, 0.90],
  wpn_polymer_black:   [0x2a2d31, 0.08, 0.70],
  wpn_gunmetal:        [0x5b6268, 0.92, 0.34],
  wpn_steel_polished:  [0x9aa2aa, 0.70, 0.22],
  wpn_steel_blued:     [0x51606f, 0.60, 0.32],
  wpn_wood_light_worn: [0x8a6437, 0.05, 0.62],
  wpn_wood_walnut_dark:[0x7a5230, 0.05, 0.52],
  grip_rubber:         [0x232529, 0.05, 0.90],
  polymer_black:       [0x2a2d31, 0.08, 0.70],
  steel_blued:         [0x51606f, 0.60, 0.32],
  wood_walnut_dark:    [0x7a5230, 0.05, 0.52],
  wood_light_worn:     [0x8a6437, 0.05, 0.62],
  wpn_skin:            [0x9c6b4e, 0.02, 0.78],
  wpn_glove:           [0x4a4744, 0.10, 0.86],
  wpn_sleeve:          [0x4a5238, 0.05, 0.90],
};
let _ENV = null, _ENV_TRIED = false;
// بيئة بسيطة مولّدة (سما/أرض) بدل أي أصل خارجي أو موديول examples — عشان الملف يفضل شغال في نود
function _envTex() {
  const W = 64, H = 32, data = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) {
    const t = y / (H - 1);                       // ٠ = فوق
    const sky = t < 0.5;
    const r = sky ? 190 + t * 50 : 150 - (t - 0.5) * 90;
    const g = sky ? 205 + t * 40 : 140 - (t - 0.5) * 80;
    const b = sky ? 225 + t * 25 : 120 - (t - 0.5) * 70;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      data[i] = Math.max(0, Math.min(255, r));
      data[i + 1] = Math.max(0, Math.min(255, g));
      data[i + 2] = Math.max(0, Math.min(255, b));
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
export function gunEnv(renderer) {
  if (_ENV_TRIED) return _ENV;
  _ENV_TRIED = true;
  try {
    if (!renderer || typeof THREE.PMREMGenerator !== 'function') return (_ENV = null);
    const pm = new THREE.PMREMGenerator(renderer);
    pm.compileEquirectangularShader();
    const src = _envTex();
    _ENV = pm.fromEquirectangular(src).texture;
    pm.dispose(); src.dispose();
  } catch (e) { _ENV = null; }
  return _ENV;
}
/* ٢٢:٤٥: تكستشرات إجرائية بالكانفس — حبيبات بوليمر، خدوش معدن، عروق خشب.
   مفيش ملفات جديدة ولا مكتبات: بتتولّد مرة واحدة وبتتكاش. الـmap فاتح عشان لون
   الماتيريال يفضل الأساس، والتفاصيل تبان في اللمعة (roughnessMap) والنقش (bumpMap). */
const _STEX = {};
function _surfTex(kind, mode) {
  const key = kind + '|' + mode;
  if (_STEX[key] !== undefined) return _STEX[key];
  let tex = null;
  try {
    const S = 128, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d');
    const rnd = (a, b) => a + Math.random() * (b - a);
    g.fillStyle = mode === 'rough' ? '#9a9a9a' : '#f2f2f2'; g.fillRect(0, 0, S, S);
    if (kind === 'metal') {
      for (let i = 0; i < 900; i++) {
        const x = rnd(0, S), y = rnd(0, S), l = rnd(2, 16), a = rnd(-0.3, 0.3);
        g.strokeStyle = 'rgba(120,120,120,' + rnd(0.05, 0.22) + ')'; g.lineWidth = rnd(0.4, 1.2);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
      }
      for (let i = 0; i < 40; i++) {
        g.fillStyle = 'rgba(90,90,90,' + rnd(0.05, 0.16) + ')';
        g.beginPath(); g.ellipse(rnd(0, S), rnd(0, S), rnd(2, 9), rnd(1, 5), rnd(0, 3.1), 0, 6.3); g.fill();
      }
    } else if (kind === 'poly') {
      for (let i = 0; i < 2600; i++) { g.fillStyle = 'rgba(110,110,110,' + rnd(0.05, 0.2) + ')'; g.fillRect(rnd(0, S), rnd(0, S), 1, 1); }
    } else if (kind === 'wood') {
      for (let i = 0; i < 70; i++) {
        const y = rnd(0, S);
        g.strokeStyle = 'rgba(105,80,55,' + rnd(0.10, 0.30) + ')'; g.lineWidth = rnd(0.6, 2.6);
        g.beginPath(); g.moveTo(0, y);
        for (let x = 0; x <= S; x += 8) g.lineTo(x, y + Math.sin(x * 0.09 + i) * rnd(1, 4));
        g.stroke();
      }
    } else if (kind === 'rubber') {
      for (let i = 0; i < 3200; i++) { g.fillStyle = 'rgba(120,120,120,' + rnd(0.05, 0.18) + ')'; g.fillRect(rnd(0, S), rnd(0, S), 1, 1); }
    }
    tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const rep = kind === 'wood' ? 1.2 : 3;
    tex.repeat.set(rep, rep);
    if (mode !== 'rough') tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
  } catch (e) { tex = null; }
  return (_STEX[key] = tex);
}
function _kindOf(name) {
  const n = String(name || '').toLowerCase();
  if (n.indexOf('wood') >= 0) return 'wood';
  if (n.indexOf('rubber') >= 0) return 'rubber';
  if (n.indexOf('poly') >= 0) return 'poly';
  if (n.indexOf('skin') >= 0 || n.indexOf('sleeve') >= 0 || n.indexOf('glove') >= 0) return 'smooth';
  return 'metal';
}
/* ===== ١٦:٠٠: موديل GLB حقيقي معاه خرائط PBR =====
   قبل كده preload كان بيستبدل خامة الموديل بـMeshPhongMaterial لون فلات، فالموديل
   الحقيقي كان بيطلع بلاستيك مهما كانت خرائطه. دلوقتي: لو الخامة معاها أي خريطة
   (map/normalMap/roughnessMap/metalnessMap/aoMap) بنسيبها زي ما هي وبنظبط
   colorSpace بس — map و emissiveMap على sRGB، والباقي linear (بيانات مش ألوان).
   الموديلات الإجرائية اللي مش معاها خرائط بترجع للسلوك القديم (WSTYLE / Phong). */
export function isPBRMaterial(m) {
  return !!(m && m.isMeshStandardMaterial && (m.map || m.normalMap || m.roughnessMap || m.metalnessMap || m.aoMap));
}
/* خريطة لون للموديلات الحقيقية اللي جاية من غير albedo (موديل assault_rifle عنده
   normal + metallicRoughness مدمجين، بس مفيش لون). بنحمّل الخريطة مرة واحدة. */
const ALBEDO_URL = 'assets/wpn/tex/metal_plate_02_albedo.jpg';
let _ALB = null, _ALB_LOADED = false;
function _albedo() {
  if (_ALB_LOADED) return _ALB;
  _ALB_LOADED = true;
  try {
    _ALB = new THREE.TextureLoader().load(ALBEDO_URL, undefined, undefined, () => { _ALB = null; _ALB_LOADED = false; });
    _ALB.flipY = false;                                   // شرط glTF
    _ALB.colorSpace = THREE.SRGBColorSpace;
    _ALB.wrapS = _ALB.wrapT = THREE.RepeatWrapping;
    _ALB.repeat.set(1, 1);                                // UV الموديل مضروب عليه
    _ALB.anisotropy = 4;
  } catch (e) { _ALB = null; }
  return _ALB;
}
const ALBEDO_TINT = { black: 0x3a3d42, steel: 0xa8b0b8, gunmetal: 0x8a9298 };

/* ٨ ديسمبر: تفاصيل سطحية للسلاح — خطوط لحام، براغي، خدوش، وتآكل على الحواف.
   بتتولد على كانفس (مفيش ملفات جديدة) وبتتحط كـbumpMap فوق خرائط الموديل،
   فبتضيف «مستعمل» من غير ما نلمس الهندسة ولا الـnormal map الأصلي. */
let _GDT = null;
function _gunDetail() {
  if (_GDT !== null) return _GDT;
  try {
    const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const c = cv.getContext('2d');
    c.fillStyle = '#808080'; c.fillRect(0, 0, S, S);
    let seed = 1337; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    // خطوط لحام أفقية بعرض متغيّر
    for (let i = 0; i < 3; i++) {
      const y = 40 + i * 78 + rnd() * 10;
      c.strokeStyle = 'rgba(40,40,40,0.55)'; c.lineWidth = 2 + rnd() * 1.5;
      c.beginPath(); c.moveTo(0, y);
      for (let x = 0; x <= S; x += 16) c.lineTo(x, y + Math.sin(x * 0.05 + i) * 1.5);
      c.stroke();
      c.strokeStyle = 'rgba(200,200,200,0.35)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, y + 3); c.lineTo(S, y + 3); c.stroke();
    }
    // براغي: دايرة غامقة + لمعة على حرف
    for (let i = 0; i < 14; i++) {
      const x = rnd() * S, y = rnd() * S, r = 3 + rnd() * 2.5;
      c.fillStyle = 'rgba(60,60,60,0.7)'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
      c.strokeStyle = 'rgba(220,220,220,0.5)'; c.lineWidth = 1;
      c.beginPath(); c.arc(x, y, r * 0.55, 0, 6.283); c.stroke();
    }
    // خدوش
    for (let i = 0; i < 60; i++) {
      const x = rnd() * S, y = rnd() * S, l = 6 + rnd() * 26, a = rnd() * 3.14;
      c.strokeStyle = rnd() > 0.5 ? 'rgba(230,230,230,0.28)' : 'rgba(30,30,30,0.30)';
      c.lineWidth = 0.8 + rnd() * 0.8;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
    // تآكل على الحواف: تعتيم وإضاءة على الحدود
    const g = c.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(240,240,240,0.35)'); g.addColorStop(0.08, 'rgba(128,128,128,0)');
    g.addColorStop(0.92, 'rgba(128,128,128,0)'); g.addColorStop(1, 'rgba(20,20,20,0.35)');
    c.fillStyle = g; c.fillRect(0, 0, S, S);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2.5, 2.5);
    t.colorSpace = THREE.NoColorSpace;
    _GDT = t;
  } catch (e) { _GDT = null; }
  return _GDT;
}

export function keepPBRMaps(m, env, nodeName) {
  if (!m) return m;
  const NO = THREE.NoColorSpace;
  try {
    if (m.map) m.map.colorSpace = THREE.SRGBColorSpace;
    if (m.emissiveMap) m.emissiveMap.colorSpace = THREE.SRGBColorSpace;
    if (NO !== undefined) {
      if (m.normalMap) m.normalMap.colorSpace = NO;
      if (m.roughnessMap) m.roughnessMap.colorSpace = NO;
      if (m.metalnessMap) m.metalnessMap.colorSpace = NO;
      if (m.aoMap) m.aoMap.colorSpace = NO;
    }
  } catch (e) {}
  /* مفيش خريطة لون في الموديل؟ نحط الخريطة الخارجية، والـnormal/rough المدمجين يفضلوا */
  /* لون أفتح للخامات الحقيقية: موديل assault_rifle خاماته baseColor غامق جدًا
     (0.038 أسود) وبتبان بلوك أسود من غير albedo. لو الخريطة مش موجودة بنلوّن بالتنت. */
  const _tint = ALBEDO_TINT[String(m.name || '').toLowerCase()] || 0x9aa2aa;
  if (!m.map) {
    const a = _albedo();
    if (a) m.map = a;
  }
  /* ٨ ديسمبر: التنت كان بيتحط حتى لو الموديل عنده خريطة لون — واللون بيتضرب في
     الخريطة في PBR، فالـalbedo بيتغسل بلون رمادي فلات والتضارب والخدوش بتضيع
     (ده اللي كان بيخلي سلاح tevy يبان بلاستيك). التنت بس لما مفيش خريطة لون. */
  if (!m.map && m.color && m.color.getHex() < 0x404040) m.color = new THREE.Color(_tint);
  if (m.metalnessMap) m.metalness = 1.0;
  /* ٨ ديسمبر: خشونة متغيّرة حسب الجزء — السلاح كله كان خشونة واحدة فبيبان بلاستيك.
     الأخمص/المخزن/المقبض خشنين، البدن والماسورة والسكة ألمع. */
  const nm = String(nodeName || '').toLowerCase();
  if (/stock|grip|magazine|handle|trigger|selector/.test(nm)) m.roughness = 1.0;
  else if (/body|barrel|rail|receiver/.test(nm)) m.roughness = 0.74;
  else m.roughness = 0.9;
  if (env) { m.envMap = env; m.envMapIntensity = 1.6; }   // المعدن يعكس البيئة
  /* خدوش دقيقة كـbumpMap إجرائي — بتضيف «مستعمل» من غير ملفات ولا خرائط جديدة */
  if (!m.bumpMap) {
    const bt = _gunDetail() || _surfTex('metal', 'rough');
    if (bt) { m.bumpMap = bt; m.bumpScale = 0.0016; }
  }
  return m;
}

export function styleGun(root, renderer) {
  if (!root || typeof root.traverse !== 'function') return 0;
  const env = gunEnv(renderer);
  let n = 0;
  root.traverse(o => {
    if (!(o.isMesh || o.isSkinnedMesh)) return;
    const src = Array.isArray(o.material) ? o.material : [o.material];
    const out = src.map(m => {
      if (isPBRMaterial(m)) return keepPBRMaps(m.clone(), env, o.name);   // نسخة لكل ميش عشان الخشونة تتغيّر بالجزء
      const name = String((m && m.name) || '').toLowerCase();
      const st = WSTYLE[name] || WSTYLE[name.replace(/^wpn_/, '')] || null;
      const kind = _kindOf(name);
      const mat = new THREE.MeshStandardMaterial({
        color: st ? st[0] : (m && m.color ? m.color.getHex() : 0x4e545a),
        metalness: st ? st[1] : 0.75,
        roughness: st ? st[2] : 0.42,
        map: (m && m.map) || _surfTex(kind, 'col'),
        normalMap: (m && m.normalMap) || null,
        roughnessMap: _surfTex(kind, 'rough'),
        bumpMap: _surfTex(kind, 'rough'),
        bumpScale: kind === 'wood' ? 0.0025 : 0.0012,
        envMap: env || null,
        envMapIntensity: env ? 1.0 : 1,
      });
      mat.name = name;
      return mat;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
    o.geometry.computeBoundingBox(); o.geometry.computeBoundingSphere();
    o.frustumCulled = true;
    n++;
  });
  return n;
}

/* ===== ٢٠:١٢: موديلات AR/AKM بجودة أعلى =====
   الـGLB الحالي مبني من صناديق مسطّحة (٦٣٦٤ مثلث لـM416) وبيبان لعبة بلاستيك.
   هنا بنبني نفس الأسلحة هندسيًا بحواف مشطوفة، ماسورة أسطوانية، حاضن مثقّب،
   مخزن منحني بقطاعات، أخمص أنبوبي، قبضة بزاوية، رِيل بفتحات، ومنظار حديدي.
   كل جزء بياخد اسم خامة (معدن/بوليمر/خشب/مطاط) وstyleGun بيلوّنه ويلمّعه. */
const MATN = { metal: 'wpn_gunmetal', poly: 'wpn_polymer_black', wood: 'wpn_wood_walnut_dark', rubber: 'wpn_grip_rubber', steel: 'wpn_steel_polished', skin: 'wpn_skin', sleeve: 'wpn_sleeve', glove: 'wpn_glove' };
const MATC = { wpn_gunmetal: 0x4e545a, wpn_polymer_black: 0x2a2d31, wpn_wood_walnut_dark: 0x4a2f1c, wpn_grip_rubber: 0x232529, wpn_steel_polished: 0x8b939b, wpn_skin: 0x9c6b4e, wpn_sleeve: 0x4a5238, wpn_glove: 0x4a4744 };
function _rr(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  r = Math.min(r, w * 0.45, h * 0.45);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function bev(w, h, d, r) {
  const g = new THREE.ExtrudeGeometry(_rr(w, h, r), { depth: d, bevelEnabled: true, bevelSize: r * 0.75, bevelThickness: r * 0.75, bevelSegments: 2, curveSegments: 4, steps: 1 });
  g.translate(0, 0, -d / 2);
  return g;
}

/* أنبوب مستدق على مسار منحني — ده اللي بيعمل شكل الصوابع الملفوفة (مش مكعبات). */
function _tube(pts, r0, r1, tubSeg, radSeg) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
  const fr = c.computeFrenetFrames(tubSeg, false);
  const pos = [], idx = [];
  for (let i = 0; i <= tubSeg; i++) {
    const t = i / tubSeg, pt = c.getPointAt(t), r = r0 + (r1 - r0) * t;
    const N = fr.normals[Math.min(i, tubSeg)], B = fr.binormals[Math.min(i, tubSeg)];
    for (let j = 0; j <= radSeg; j++) {
      const a = j / radSeg * Math.PI * 2, nx = Math.cos(a), ny = Math.sin(a);
      pos.push(pt.x + r * (nx * N.x + ny * B.x), pt.y + r * (nx * N.y + ny * B.y), pt.z + r * (nx * N.z + ny * B.z));
    }
  }
  for (let i = 0; i < tubSeg; i++) for (let j = 0; j < radSeg; j++) {
    const a = i * (radSeg + 1) + j, b = a + radSeg + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function _cyl(r1, r2, len, seg) { const g = new THREE.CylinderGeometry(r1, r2, len, seg || 14); g.rotateX(Math.PI / 2); return g; }
export const ARSPEC = {
  m416:   { L: 0.84, hg: 0.28, bar: 0.22, wood: 0, cal: 0.0072, mag: 'curved', stock: 'buffer', muzzle: 'comp', rail: 1 },
  scar_l: { L: 0.76, hg: 0.28, bar: 0.20, wood: 0, cal: 0.0072, mag: 'curved', stock: 'buffer', muzzle: 'comp', rail: 1 },
  m762:   { L: 0.87, hg: 0.24, bar: 0.24, wood: 1, cal: 0.0078, mag: 'curved', stock: 'fixed', muzzle: 'comp', rail: 0 },
  akm:    { L: 0.97, hg: 0.22, bar: 0.30, wood: 1, cal: 0.0078, mag: 'curved', stock: 'fixed', muzzle: 'slant', rail: 0 },
};

/* ١٢:٤٨: الإيدين بقت دالة مستقلة عشان تتركب على أي موديل (GLB أو إجرائي).
   md = مدخل المانيفست؛ الكف الشمال بيتحط على الحاضن واليمين على القبضة. */
/* ٨ ديسمبر: الإيدين كانت ٢٦ ميش (كف + ظهر كف + ٨ صوابع + إبهامين + كمّ لكل إيد)
   وكل واحد draw call لوحده. بقت **ميش واحد مدموج بخامة واحدة** (wpn_glove):
   نفس الشكل، بس draw call واحد. الجسم في التالت-شخص بيستخدم إيديه الحقيقية،
   فالإيدين دول بيركّبوا على الـviewmodel بس — وبيختفوا معاه في التالت-شخص. */
function _mergeParts(parts) {
  const pos = [], nor = [], col = [];
  for (const it of parts) {
    const t = it.t == null ? 1 : it.t;
    const g = it.geo.index ? it.geo.toNonIndexed() : it.geo;
    if (it.m) g.applyMatrix4(it.m);
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      if (n) nor.push(n.getX(i), n.getY(i), n.getZ(i)); else nor.push(0, 1, 0);
      col.push(t, t, t);                       // تظليل بسيط لكل جزء: بيفصل الصوابع بصريًا
    }
    try { g.dispose(); } catch (e) {}
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return out;
}
/* ٨ ديسمبر: إيد الأول-شخص من ريج الشخصية نفسه — مش بدائيات.
   tools/mk-fphand.mjs بيعمل bake للسكينينج بعد لفّ الصوابع على قبضة، وبيصدّر
   www/assets/models/char/fp_hand_r.glb (٣٣٩ تراينجل). نفس ستايل الشخصية. */
let FPHAND = null, FPHAND_TRY = false;
let HANDMODE = 'proc';                       // 'proc' = إجرائي · 'rig' = ميش الشخصية
export function setHandMode(m) { HANDMODE = (m === 'rig') ? 'rig' : 'proc'; return HANDMODE; }
export function handMode() { return HANDMODE; }
export function fpHandReady() { return !!FPHAND; }
export async function preloadFPHand() {
  if (FPHAND || FPHAND_TRY || typeof fetch !== 'function') return FPHAND;
  FPHAND_TRY = true;
  try {
    const g = await new Promise((res, rej) => new GLTFLoader().load('assets/models/char/fp_hand_r.glb', res, undefined, rej));
    let m = null; g.scene.traverse(o => { if (o.isMesh && !m) m = o; });
    if (m && m.geometry) {
      m.geometry.computeBoundingBox(); m.geometry.computeBoundingSphere();
      FPHAND = m.geometry;
    }
  } catch (e) {}
  return FPHAND;
}
/* ٨ ديسمبر: أذرع أول-شخص جاهزة (fp_arms.glb) — نفس هيكل الشخصية ٢٢ عظمة،
   بدون عظام صوابع (الكفوف مفرودة)، وكليب aim بيحط الإيد على المقبض. */
let FPARMS = null, FP_TRY = false, FP_MIX = null, FP_ACT = null;
export function fpArmsReady() { return !!FPARMS; }
export async function preloadFPArms() {
  if (FPARMS || FP_TRY || typeof fetch !== 'function') return FPARMS;
  FP_TRY = true;
  try {
    const g = await new Promise((res, rej) => new GLTFLoader().load('assets/models/char/fp_arms.glb', res, undefined, rej));
    if (g && g.scene) { FPARMS = g; }
  } catch (e) {}
  return FPARMS;
}
/* ٨ ديسمبر: bbox في إطار الـparent المحلي، مش في الـworld.
   القياس في الـworld كان بيقرأ المحور z (طول السلاح) جزء منه على y لما السلاح يكون
   ملفوف في وضع الورك، فـyHi يطلع أكبر من الحقيقة — العدسة طلعت فوق الفريم، والقبضة
   اتحركت. هنا بنحوّل كل ميش بالـmatrix بتاعه للفراغ المحلي بتاع الـparent. */
function localBoxOf(parent, root) {
  const b = new THREE.Box3();
  if (!parent || !root) return b;
  try {
    parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
    const inv = parent.matrixWorld.clone().invert();
    const tmp = new THREE.Box3(), mm = new THREE.Matrix4();
    root.traverse(o => {
      if (!(o.isMesh || o.isSkinnedMesh) || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const gb = o.geometry.boundingBox; if (!gb) return;
      tmp.copy(gb); mm.multiplyMatrices(inv, o.matrixWorld); tmp.applyMatrix4(mm); b.union(tmp);
    });
  } catch (e) {}
  return b;
}
/* ٨ ديسمبر: حقائق الشكل من الجيومترى نفسها: الطرف الأنحف = الفوهة، وسطح الريل =
   أعلى نقطة في نص السلاح حوالين منطقة الريل. (bbox المانيفست مش مطابق للـGLB —
   بيقول أعلى نقطة ٠٫٠٦١ والملف الحقيقي ٠٫١١٦٥، والعدسة كانت بتطلع ١٥ سم فوق الريل.) */
function geomFacts(parent, root, box) {
  const out = { muzzleZ: null, stockZ: null, railY: null };
  try {
    if (!parent || !root || !box || box.isEmpty()) return out;
    const zA = box.min.z, zB = box.max.z, L = zB - zA;
    if (!(L > 1e-4)) return out;
    parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
    const inv = parent.matrixWorld.clone().invert();
    const mm = new THREE.Matrix4(), v = new THREE.Vector3();
    let aMax = -1e9, aMin = 1e9, bMax = -1e9, bMin = 1e9;
    const halfW = Math.max(0.012, (box.max.x - box.min.x) * 0.35);
    const NB = 20, bins = new Array(NB).fill(null);      // أقصى y في كل شريحة على نص السلاح
    root.traverse(o => {
      if (!(o.isMesh || o.isSkinnedMesh) || !o.geometry || !o.geometry.attributes || !o.geometry.attributes.position) return;
      mm.multiplyMatrices(inv, o.matrixWorld);
      const pa = o.geometry.attributes.position, n = pa.count;
      const step = Math.max(1, Math.floor(n / 6000));
      for (let i = 0; i < n; i += step) {
        v.fromBufferAttribute(pa, i).applyMatrix4(mm);
        const t = (v.z - zA) / L;
        if (t < 0.10) { if (v.y > aMax) aMax = v.y; if (v.y < aMin) aMin = v.y; }
        else if (t > 0.90) { if (v.y > bMax) bMax = v.y; if (v.y < bMin) bMin = v.y; }
        if (Math.abs(v.x) <= halfW) {
          const k = Math.min(NB - 1, Math.max(0, Math.floor(t * NB)));
          if (bins[k] == null || v.y > bins[k]) bins[k] = v.y;
        }
      }
    });
    const thinA = (aMax - aMin) < (bMax - bMin);
    out.muzzleZ = thinA ? zA : zB;
    out.stockZ = thinA ? zB : zA;
    /* سطح الريل = الوسيط بتاع أعلى نقطة في الشرائح الوسطانية. أقصى قيمة لوحدها
       بتطلع من فرشة/نيشان أمامي أعلى من الريل، فالعدسة كانت بتقعد فوقه بفجوة. */
    const ys = [];
    for (let k = 3; k < NB - 3; k++) if (bins[k] != null) ys.push(bins[k]);
    if (ys.length) { ys.sort((p, q) => p - q); out.railY = ys[Math.floor(ys.length / 2)]; }
  } catch (e) {}
  return out;
}
/** نقطة الحاضن (handguard) في فراغ الـwrap بتاع السلاح — نفس قاعدة attachHands:
    ٣٤٪ من الطول من ناحية الفوهة، ٤٥٪ فوق من قاع صندوق الميش، في نص العرض.
    بترجع Vector3 أو null. بتتحسب مرة واحدة عند التركيب، والمشغّل بيحوّلها كل فريم
    لفراغ العالم عشان IK الدراع الشمال. */
export function handguardPoint(wrap) {
  if (!wrap) return null;
  try {
    wrap.updateMatrixWorld(true);
    const inv = wrap.matrixWorld.clone().invert();
    const mn = new THREE.Vector3(1e9, 1e9, 1e9), mx = new THREE.Vector3(-1e9, -1e9, -1e9);
    const v = new THREE.Vector3(), m = new THREE.Matrix4();
    let any = false;
    wrap.traverse(o => {
      if (!o.isMesh || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox;
      if (!bb) return;
      m.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < 8; i++) {
        v.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m);
        mn.min(v); mx.max(v); any = true;
      }
    });
    if (!any) return null;
    const sx = mx.x - mn.x, sy = mx.y - mn.y, sz = mx.z - mn.z;
    const muzzleZ = Math.abs(mn.z) > Math.abs(mx.z) ? mn.z : mx.z;
    const stockZ = (muzzleZ === mn.z) ? mx.z : mn.z;
    const dir = Math.sign(stockZ - muzzleZ) || 1;
    const point = new THREE.Vector3((mn.x + mx.x) / 2, mn.y + sy * 0.45, muzzleZ + dir * sz * 0.34);
    /* المحور الطولي في فراغ الـwrap، ناحية الفوهة (عشان لفّ الكف) */
    const axis = new THREE.Vector3(0, 0, Math.sign(muzzleZ - stockZ) || 1);
    return { point, axis };
  } catch (e) { return null; }
}
/** بيركّب الأذرع على الـviewmodel ويحط عظمة hand_r على نقطة القبضة. */
export function attachFPArms(parent, md, opts) {
  if (!FPARMS) return null;
  const o = opts || {};
  const root = FPARMS.scene;
  if (root.parent) root.parent.remove(root);
  root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.set(1, 1, 1);
  /* ٨ ديسمبر: الموديلات دي بتوصل وmatrixAutoUpdate مقفول على عقدها، فتغيير
     position/scale على الـroot مكانش بيتطبق خالص — الأذرع كانت بتفضل في مكانها
     الأصلي (بعيد ~٣٠٠ وحدة) ومش بتتحرك مع أي حساب. */
  root.traverse(o => { o.matrixAutoUpdate = true; });
  /* ٨ ديسمبر: الأذرع لازم تبقى **مضافة للسلاح قبل أي قياس** — القياس بـworldToLocal
     كان بيتم والـroot لسه مفصول (root.parent === null)، فكل الأرقام كانت في فراغ
     غلط والأذرع مكانت بتترندر أصلًا. */
  /* نقطة القبضة: نفس حساب attachHands من bbox السلاح */
  let zA = null, zB = null, yLo = null, yHi = null, muzzleZ = null, stockZ = null;
  try {
    const g = parent && parent.children && parent.children.find(c => {
      if (!c || (!c.isMesh && !c.isGroup)) return false;
      let holdsRoot = false; c.traverse(o2 => { if (o2 === root) holdsRoot = true; });
      return !holdsRoot;
    });
    if (g) {
      parent.updateMatrixWorld(true);
      const wb = localBoxOf(parent, g);
      if (!wb.isEmpty()) {
        const a = wb.min, c2 = wb.max;
        zA = Math.min(a.z, c2.z); zB = Math.max(a.z, c2.z);
        yLo = Math.min(a.y, c2.y); yHi = Math.max(a.y, c2.y);
        if (md && md.muzzle_point) {
          const mp = new THREE.Vector3(+md.muzzle_point[0] || 0, +md.muzzle_point[1] || 0, +md.muzzle_point[2] || 0);
          mp.applyMatrix4(g.matrixWorld);
          const l = parent.worldToLocal(mp.clone());
          if (isFinite(l.z)) muzzleZ = l.z;
        }
        if (muzzleZ == null) muzzleZ = zA;
        stockZ = (Math.abs(muzzleZ - zA) < Math.abs(muzzleZ - zB)) ? zB : zA;
      }
    }
  } catch (e) {}
  /* ٨ ديسمبر: القياس بقى قبل إضافة الأذرع للسلاح — قبل كده كان بيلقط صندوق الأذرع نفسها */
  if (parent) { parent.add(root); parent.updateMatrixWorld(true); }
  root.updateMatrixWorld(true);
  /* كليب aim — ثابت، مش محتاج تحديث كل فريم */
  try {
    const clips = FPARMS.animations || [];
    const clip = clips.find(c => /aim/i.test(c.name)) || clips[0];
    if (clip) {
      FP_MIX = new THREE.AnimationMixer(root);
      FP_ACT = FP_MIX.clipAction(clip); FP_ACT.play();
      FP_MIX.update(0.35);
    }
  } catch (e) {}
  root.updateMatrixWorld(true);
  const hand = root.getObjectByName('hand_r') || root.getObjectByName('hand_l');
  const palm4 = root.getObjectByName('Palm_R') || root.getObjectByName('Palm_L');
  const wrist4 = root.getObjectByName('Wrist_R') || root.getObjectByName('Wrist_L');
  const tip4 = root.getObjectByName('Middle_Tip_R') || root.getObjectByName('Middle_Tip_L');
  const L = (zA != null && zB != null) ? Math.abs(zB - zA) : 0.97;
  const dir = (muzzleZ != null && stockZ != null && stockZ !== muzzleZ) ? Math.sign(stockZ - muzzleZ) : -1;
  const gripZ = o.gripZ != null ? o.gripZ : (stockZ != null ? stockZ - dir * L * 0.80 : -0.15);   /* ٨ ديسمبر: ٠٫٤٢ كانت بتطلع القبضة ورا مؤخرة السلاح (z=٠٫٢١٤ والمخزن ٠٫٠٨١) */
  const gripY = o.gripY != null ? o.gripY : (yLo != null ? yLo + (yHi - yLo) * 0.43 : -0.076);
  /* تطبيع المقياس: طول الساعد (forearm_r → hand_r) ≈ ٢٨ سم في الإنسان */
  const target = new THREE.Vector3(0, gripY, gripZ);
  const elbow = root.getObjectByName('forearm_r') || root.getObjectByName('forearm_l');
  if (!palm4 && !hand) {
    /* ٨ ديسمبر: الأذرع المطبوخة (skinning مرة واحدة على الـrest pose) ميش ثابت بمقاس
       حقيقي بالمتر. بنحط أعلى نقطة في الصندوق (الكف) على القبضة، مش مركز الصندوق
       (المركز بيقع في نص الساعد). */
    parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
    const rb0 = localBoxOf(parent, root);
    if (!rb0.isEmpty()) {
      const top = new THREE.Vector3((rb0.min.x + rb0.max.x) / 2, rb0.max.y - 0.02, (rb0.min.z + rb0.max.z) / 2);
      root.position.add(target.clone().sub(top));
      window.__ARMSBOX = { min: rb0.min.toArray().map(v => +v.toFixed(3)), max: rb0.max.toArray().map(v => +v.toFixed(3)) };
    }
  } else if (palm4 || hand) {
    /* تثبيت من صندوق الميش في فراغ السلاح: عمق الذراع (z) = ٣٠ سم، وبعدها مركز
       الصندوق على القبضة. (عظام الموديل بعيدة ~٣٠٠ وحدة عن الميش، فمش صالحة كمرجع.) */
    parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
    const rb = localBoxOf(parent, root);
    const depth = rb.isEmpty() ? 0 : (rb.max.z - rb.min.z);
    if (depth > 1e-4) { root.scale.multiplyScalar(0.34 / depth); root.updateMatrixWorld(true); }
    const rb2 = localBoxOf(parent, root);
    const bp0 = palm4 || hand;
    if (bp0) {
      /* ٨ ديسمبر: مركز الصندوق مش الكف. عظمة الكف بتقع في آخر الصندوق (z≈٠٫٢٦ في فراغ
         السلاح، والكاميرا عند ٠٫١٥) فكانت بتتحط ورا مستوى الكاميرا → صفر بكسل.
         بنثبّت عظمة الكف نفسها على القبضة. */
      parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
      const pl = parent.worldToLocal(bp0.getWorldPosition(new THREE.Vector3()));
      if (isFinite(pl.z)) { root.position.add(target.clone().sub(pl)); root.updateMatrixWorld(true); }
    } else if (!rb2.isEmpty()) {
      const c = rb2.getCenter(new THREE.Vector3());
      root.position.add(target.clone().sub(c));
    }
    if (!rb2.isEmpty()) window.__ARMSBOX = { min: rb2.min.toArray().map(v => +v.toFixed(3)), max: rb2.max.toArray().map(v => +v.toFixed(3)), depth: +depth.toFixed(4) };
  } else if (false) {
    /* ٨ ديسمبر: في موديلات Godot XR عظام الهيكل عايشة في فراغ مختلف عن فراغ الميش
       المرسوم (قياس موضع عظمة الكف بيطلع ~١٩٠ وحدة بعيد عن السلاح). فالتثبيت هنا
       من صندوق الميش نفسه: عمق الذراع (z) = ٣٠ سم، وبعدها مركز الصندوق على القبضة. */
    parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
    const rb = localBoxOf(parent, root);
    const depth = rb.isEmpty() ? 0 : (rb.max.z - rb.min.z);
    if (depth > 1e-4) { root.scale.multiplyScalar(0.34 / depth); root.updateMatrixWorld(true); }
    const rb2 = localBoxOf(parent, root);
    if (!rb2.isEmpty()) {
      const c = rb2.getCenter(new THREE.Vector3());
      root.position.add(target.clone().sub(c));
      window.__ARMSBOX = { min: rb2.min.toArray().map(v => +v.toFixed(3)), max: rb2.max.toArray().map(v => +v.toFixed(3)), depth: +depth.toFixed(4) };
    }
  } else if (hand && elbow) {
    parent.updateMatrixWorld(true); root.updateMatrixWorld(true);
    const d = hand.getWorldPosition(new THREE.Vector3()).distanceTo(elbow.getWorldPosition(new THREE.Vector3()));
    if (d > 1e-4 && isFinite(d)) { root.scale.multiplyScalar(0.28 / d); root.updateMatrixWorld(true); }
  }
  if (hand) {
    const hp = hand.getWorldPosition(new THREE.Vector3());
    parent.updateMatrixWorld(true);
    root.position.copy(target).sub(parent.worldToLocal(hp.clone()));
  }
  /* ٩ ديسمبر: لفّ الصوابع حوالين المقبض. الموديل فيه ١٩ عظمة صوابع
     (Thumb/Index/Middle/Ring/Little × سلاميات) وكانت مفرودة، فالإيد بتبان بلوك.
     الزوايا تراكمية من الكف للطرف، وبتتظبط من window.__FINGER للتجربة. */
  try {
    const F = (typeof window !== 'undefined' && window.__FINGER) ? window.__FINGER : {};
    const ax = String(F.axis || 'x');
    const sg = (F.sign != null) ? +F.sign : 1;
    const kk = (F.k != null) ? +F.k : 1;
    const SEQ = {
      Thumb:  [16, 34, 40, 28],
      Index:  [12, 52, 62, 44, 18],
      Middle: [12, 56, 66, 46, 18],
      Ring:   [12, 56, 66, 46, 18],
      Little: [12, 50, 60, 42, 18],
    };
    const ORD = ['Metacarpal', 'Proximal', 'Intermediate', 'Distal', 'Tip'];
    const done = [];
    Object.keys(SEQ).forEach(f => {
      SEQ[f].forEach((deg, i) => {
        const b = root.getObjectByName(f + '_' + ORD[i] + '_R');
        if (!b) return;
        const a = deg * kk * sg * Math.PI / 180;
        if (!a) return;
        b.rotation[ax] = (b.rotation[ax] || 0) + a;
        done.push(f + '_' + ORD[i]);
      });
    });
    window.__FINGERDBG = { ax, sg, kk, n: done.length, sample: done.slice(0, 4) };
  } catch (e) { window.__FINGERDBG = { err: String((e && e.message) || e) }; }
  /* ٩ ديسمبر: الموديل ده كف + كم قصير بس (مفيش عظمة ساعد)، فالساعد مش بيبان
     والدراع بتبان إيد عايمة. بنضيف ساعد إجرائي في فراغ الموديل نفسه (root) من
     موضع الرسغ ناحية +Z (ناحية اللاعب) عشان الدراع تطلع من تحت يمين الشاشة. */
  try {
    if (!root.getObjectByName('fp_forearm_r')) {
      const wr = root.getObjectByName('Wrist_R') || root.getObjectByName('Palm_R');
      if (wr) {
        root.updateMatrixWorld(true);
        const wp = new THREE.Vector3();
        wr.getWorldPosition(wp);
        root.worldToLocal(wp);
        const L = 0.30;
        const geo = new THREE.CylinderGeometry(0.055, 0.044, L, 12, 1, true);
        const mtl = new THREE.MeshStandardMaterial({ name: 'fp_forearm', color: 0x5d5b46, roughness: 0.93, metalness: 0.02, side: THREE.DoubleSide });
        const m = new THREE.Mesh(geo, mtl);
        m.name = 'fp_forearm_r';
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1));
        m.position.set(wp.x, wp.y, wp.z + L * 0.45);
        m.castShadow = false; m.frustumCulled = false;
        root.add(m);
        window.__ARMDBG2 = { L, wrist: wr.name, wp: [+wp.x.toFixed(3), +wp.y.toFixed(3), +wp.z.toFixed(3)] };
      }
    }
  } catch (e) { window.__ARMDBG2 = { err: String((e && e.message) || e) }; }
  root.traverse(o2 => { if (o2.isMesh) { o2.frustumCulled = false; o2.castShadow = false; } });
  /* ٨ ديسمبر: خامة الموديل الأصلية مش بترسم (الجيومترى والهيكل سليمين — كيوب تحكّم
     أحمر ظهر، وخامة MeshBasic حمرا على الأذرع ظهرت). بنعمل خامة MeshStandard بسيطة
     من الـbaseColor map بس، من غير أي إضافات ولا خرائط نورمال. */
  try {
    const seenM = [];
    root.traverse(o2 => {
      if (!o2.isMesh) return;
      const src = Array.isArray(o2.material) ? o2.material : [o2.material];
      const out = src.map(m => {
        if (!m || seenM.indexOf(m) >= 0) return m;
        seenM.push(m);
        const nm = String(m.name || '').toLowerCase();
        const mm = new THREE.MeshStandardMaterial({
          name: m.name || 'fp_arm',
          color: (m.color && m.color.clone) ? m.color.clone() : new THREE.Color(0xffffff),
          map: m.map || null,
          roughness: nm.indexOf('glove') >= 0 ? 0.86 : 0.78,
          metalness: 0.04,
          side: THREE.FrontSide,
        });
        if (mm.map) mm.map.colorSpace = THREE.SRGBColorSpace;
        return mm;
      });
      o2.material = Array.isArray(o2.material) ? out : out[0];
    });
  } catch (e) {}
  try {
    root.updateMatrixWorld(true);
    const bp = (palm4 || hand);
    const pw = bp ? bp.getWorldPosition(new THREE.Vector3()) : null;
    const par = parent.getWorldPosition(new THREE.Vector3());
    window.__ARMSDBG = {
      has: !!bp, rootPos: root.position.toArray().map(v => +v.toFixed(3)),
      rootScale: +root.scale.x.toFixed(4), target: target.toArray().map(v => +v.toFixed(3)),
      palmWorld: pw ? pw.toArray().map(v => +v.toFixed(3)) : null,
      parentWorld: par.toArray().map(v => +v.toFixed(3)),
      meshes: (() => { let n = 0; root.traverse(o => { if (o.isMesh) n++; }); return n; })(),
      palmIsDescendant: (() => { let ok = false; if (bp) root.traverse(o => { if (o === bp) ok = true; }); return ok; })(),
      palmLocal: pw ? parent.worldToLocal(pw.clone()).toArray().map(v => +v.toFixed(2)) : null,
      rootParent: root.parent ? (root.parent.name || root.parent.type) : null,
      box: (() => { const b = localBoxOf(parent, root); return b.isEmpty() ? null : { c: b.getCenter(new THREE.Vector3()).toArray().map(v => +v.toFixed(3)), min: b.min.toArray().map(v => +v.toFixed(3)), max: b.max.toArray().map(v => +v.toFixed(3)) }; })()
,
    };
  } catch (e) {}
  /* ٨ ديسمبر: الجلد كان فاتح فلات (كتلة وردية). بنغمّقه من غير ما نلمس التيكستشر —
     لون الماتريال بيتضرب في الـmap، فالجلد بيغمق والتفاصيل بتفضل. */
  try {
    const seen = [];
    root.traverse(o2 => {
      if (!o2.isMesh) return;
      const ms = Array.isArray(o2.material) ? o2.material : [o2.material];
      for (const m of ms) {
        if (!m || seen.indexOf(m) >= 0) continue;
        seen.push(m);
        const nm = String(m.name || '').toLowerCase();
        if (nm.indexOf('skin') >= 0) { m.color.setHex(0x8a6650); m.roughness = 0.82; m.metalness = 0.0; }
      }
    });
  } catch (e) {}
  parent.add(root);
  root.updateMatrixWorld(true);
  /* جوانتي/كم أسود على الساعد: أسطوانة مخروطية متثبتة على عظمة الساعد نفسها،
     فبتاخد وضع الـaim تلقائيًا. نصف القطر مشتق من طول الساعد (٥٫٥ سم على ٢٨ سم). */
  try {
    for (const side of ['r', 'l']) {
      const fa = root.getObjectByName('forearm_' + side), hb = root.getObjectByName('hand_' + side);
      if (!fa || !hb) continue;
      const off = hb.position.clone();
      const len = off.length();
      if (!(len > 1e-5)) continue;
      const dirv = off.clone().normalize();
      const rad = len * 0.196;
      const geo = new THREE.CylinderGeometry(rad * 0.88, rad * 1.12, len * 1.02, 12, 1, true);
      const mtl = new THREE.MeshStandardMaterial({ name: 'fp_sleeve_dark', color: 0x1d1f22, roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide });
      const m = new THREE.Mesh(geo, mtl);
      m.name = 'fp_sleeve_' + side;
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirv);
      m.position.copy(dirv).multiplyScalar(len * 0.5);
      m.castShadow = false; m.frustumCulled = false;
      fa.add(m);
    }
  } catch (e) {}
  /* كفّ إجرائي مقفول فوق الكف المفرود بتاع v3 (الكف المفرود مش هيتقفل أبدًا —
     مفيش عظام صوابع في الملف). */
  try {
    for (const sd of ['R', 'L']) {
      const w = root.getObjectByName('Wrist_' + sd), pl = root.getObjectByName('Palm_' + sd);
      if (!w || !pl) continue;
      const off = pl.position.clone(), len = off.length();
      if (!(len > 1e-5)) continue;
      const dv = off.clone().normalize();
      const rad = len * 0.62;
      const geo = new THREE.CylinderGeometry(rad * 0.86, rad * 1.10, len * 1.55, 12, 1, true);
      const mtl = new THREE.MeshStandardMaterial({ name: 'fp_sleeve_dark', color: 0x2f3326, roughness: 0.94, metalness: 0.02, side: THREE.DoubleSide });
      const m = new THREE.Mesh(geo, mtl);
      m.name = 'fp_sleeve_' + sd;
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.clone().negate());
      m.position.copy(dv).multiplyScalar(-len * 0.75);
      m.castShadow = false; m.frustumCulled = false;
      w.add(m);
    }
  } catch (e) {}
  /* الكف الإجرائي اتشال: v6 المطبوخ هو المسار، ومفيش داعي لكف تاني فوقه. */
  return root;
}
/* ٨ ديسمبر: عدسات 3D على الريل — مش طبقة شاشة بس. لكل نوع شكل ومقاس مختلف،
   وموضعها من bbox السلاح (فوق الـreceiver ناحية الأخمص)، فبتتركب على أي سلاح GLB. */
const OPTIC_SPEC = {
  red_dot:  { kind: 'dot',   len: 0.062, w: 0.030, h: 0.042, tube: 0.0 },
  holo:     { kind: 'holo',  len: 0.078, w: 0.046, h: 0.050, tube: 0.0 },
  scope_2x: { kind: 'scope', len: 0.150, r: 0.016, bell: 0.021 },
  scope_3x: { kind: 'scope', len: 0.165, r: 0.017, bell: 0.022 },
  scope_4x: { kind: 'scope', len: 0.180, r: 0.018, bell: 0.024 },
  scope_6x: { kind: 'scope', len: 0.200, r: 0.019, bell: 0.026 },
  scope_8x: { kind: 'scope', len: 0.220, r: 0.021, bell: 0.029 },
  scope_15x:{ kind: 'scope', len: 0.260, r: 0.023, bell: 0.033 },
};
/* ٩ ديسمبر: تصحيح محاذاة الشعيرة لكل سلاح.
   الرصاصة بتطلع من محور الكاميرا (main.js shoot() → cam.getWorldDirection)، فأي إزاحة
   للشعيرة = الرصاصة بتروح مكان تاني (٣٠ بكسل على P92 ≈ ١٠ متر تحت الهدف على ١٠٠ متر).
   القيم مقيسة بالإسقاط في وضع ADS كامل، بالأمتار عند عمق النقطة:
   [ +يمين على الشاشة ، +تحت على الشاشة ].
   الرأسي بيتصحّح بحركة الكاميرا (opticY) عشان العدسة نفسها متتحركش على الريل،
   والأفقي بيتصحّح بزحزحة مجموعة العدسة. مش على pA — pA مشترك بين كل الأسلحة. */
export const OPTIC_AIM = { m416: [0.0525, 0.0387], uzi: [0.0022, -0.00935], p92: [-0.0115, -0.0478] };
export function mountOptic(parent, md, opticId, wid) {
  const prev = parent.getObjectByName('fp_optic');
  if (prev) parent.remove(prev);
  const key = String(opticId || '').toLowerCase();
  const sp = OPTIC_SPEC[key];
  if (!sp) return null;
  /* مكان الريل من جيومترى السلاح نفسه (مش من bbox المانيفست) */
  let zA = null, zB = null, muzzleZ = null, stockZ = null, railY = null, yTop = 0.03;
  try {
    const g = parent.children.find(c => c && c !== prev && (c.isMesh || c.isGroup));
    if (g) {
      const wb = localBoxOf(parent, g);
      if (!wb.isEmpty()) {
        const f = geomFacts(parent, g, wb);
        zA = wb.min.z; zB = wb.max.z; yTop = wb.max.y;
        muzzleZ = f.muzzleZ; stockZ = f.stockZ; railY = f.railY;
      }
    }
  } catch (e) {}
  const dir = (muzzleZ != null && stockZ != null && stockZ !== muzzleZ) ? Math.sign(stockZ - muzzleZ) : -1;
  const L = (zA != null && zB != null) ? Math.abs(zB - zA) : 0.97;
  const railZ = (stockZ != null) ? stockZ - dir * L * 0.30 : 0.10;
  const baseY = (railY != null ? railY : yTop);
  const grp = new THREE.Group(); grp.name = 'fp_optic';
  const metal = new THREE.MeshStandardMaterial({ name: 'optic_metal', color: 0x1b1e21, metalness: 0.85, roughness: 0.38 });
  /* ٩ ديسمبر: الزجاج كان غامق جدًا (0x101c22 على ٠٫٥٥ شفافية) فالعين كانت بتبان
     علبة سودة. بقى أزرق فاتح شفاف، وحلقة معدنية فاتحة حوالين العدسة، والنقطة الحمرا
     أكبر وبإضاءة أقوى عشان تبان على شاشة التليفون. */
  const glass = new THREE.MeshStandardMaterial({ name: 'optic_glass', color: 0x2f5d73, metalness: 0.1, roughness: 0.08, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  const rim = new THREE.MeshStandardMaterial({ name: 'optic_rim', color: 0x9aa2a8, metalness: 0.9, roughness: 0.25 });
  const dot = new THREE.MeshStandardMaterial({ name: 'optic_dot', color: 0xff3030, emissive: 0xff2020, emissiveIntensity: 1.0 });   // ٩ ديسمبر: 3.2 كانت بتحرق النقطة فتبقى خوخي فاتح (229,175,148) بدل أحمر. 1.0 = (249,46,42) وr-g=203
  const add = (geo, mat, x, y, z, rx) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); if (rx) m.rotation.x = rx; grp.add(m); return m; };
  if (sp.kind === 'scope') {
    add(new THREE.CylinderGeometry(sp.r, sp.r, sp.len, 16).rotateX(Math.PI / 2), metal, 0, 0, 0);
    add(new THREE.CylinderGeometry(sp.bell, sp.r, sp.len * 0.28, 16).rotateX(Math.PI / 2), metal, 0, 0, -dir * sp.len * 0.62);
    add(new THREE.CylinderGeometry(sp.r * 1.18, sp.r * 1.18, sp.len * 0.16, 16).rotateX(Math.PI / 2), metal, 0, 0, dir * sp.len * 0.42);
    add(new THREE.CylinderGeometry(sp.bell * 0.86, sp.bell * 0.86, 0.004, 16).rotateX(Math.PI / 2), glass, 0, 0, -dir * (sp.len * 0.62 + sp.len * 0.14));
    add(new THREE.CylinderGeometry(sp.r * 0.9, sp.r * 0.9, 0.004, 16).rotateX(Math.PI / 2), glass, 0, 0, dir * (sp.len * 0.5));
    add(new THREE.CylinderGeometry(sp.r * 0.42, sp.r * 0.42, sp.r * 1.5, 10), metal, 0, sp.r * 1.25, 0);       // برج التظبيط العلوي
    add(new THREE.CylinderGeometry(sp.r * 0.36, sp.r * 0.36, sp.r * 1.2, 10).rotateZ(Math.PI / 2), metal, sp.r * 1.2, 0, 0);
    for (const z of [-sp.len * 0.28, sp.len * 0.28]) add(new THREE.BoxGeometry(sp.r * 2.1, sp.r * 0.9, 0.012), metal, 0, -sp.r * 1.05, z);
    grp.position.set(0, baseY + sp.bell + 0.004, railZ);
  } else if (sp.kind === 'holo') {
    add(new THREE.BoxGeometry(sp.w, sp.h * 0.42, sp.len), metal, 0, -sp.h * 0.22, 0);
    add(new THREE.BoxGeometry(sp.w * 0.82, sp.h * 0.62, 0.008), metal, 0, sp.h * 0.10, dir * sp.len * 0.42);
    add(new THREE.BoxGeometry(sp.w * 0.62, sp.h * 0.48, 0.004), glass, 0, sp.h * 0.10, dir * sp.len * 0.38);
    add(new THREE.BoxGeometry(sp.w * 0.5, sp.h * 0.20, 0.010), metal, 0, -sp.h * 0.30, 0);
    grp.position.set(0, baseY + sp.h * 0.32, railZ);
  } else {
    add(new THREE.CylinderGeometry(sp.w * 0.42, sp.w * 0.42, sp.len, 14).rotateX(Math.PI / 2), metal, 0, sp.h * 0.16, 0);
    add(new THREE.BoxGeometry(sp.w, sp.h * 0.40, sp.len * 0.72), metal, 0, -sp.h * 0.18, 0);
    add(new THREE.TorusGeometry(sp.w * 0.40, sp.w * 0.055, 8, 18), metal, 0, sp.h * 0.16, -dir * sp.len * 0.5);
    add(new THREE.TorusGeometry(sp.w * 0.40, sp.w * 0.022, 8, 18), rim, 0, sp.h * 0.16, -dir * sp.len * 0.5);
    add(new THREE.CircleGeometry(sp.w * 0.38, 20), glass, 0, sp.h * 0.16, -dir * sp.len * 0.52);
    add(new THREE.CircleGeometry(sp.w * 0.38, 20), glass, 0, sp.h * 0.16, -dir * sp.len * 0.47);
    add(new THREE.SphereGeometry(0.008, 16, 12), dot, 0, sp.h * 0.16, -dir * sp.len * 0.495);   // كورة ناعمة: تبان دايرة من أي زاوية — ٠٫٠٠٨ = ٨ بكسل على ٦٤٠×٣٦٠
    grp.position.set(0, baseY + sp.h * 0.30, railZ);
  }
  grp.traverse(o => { if (o.isMesh) { o.castShadow = false; o.frustumCulled = true; if (o.geometry) { o.geometry.computeBoundingBox(); o.geometry.computeBoundingSphere(); } } });
  /* الأفقي: زحزحة العدسة على الريل. الموديلات المقلوبة (yaw_fix ≈ π زي AKM) محورها X معكوس. */
  try {
    const oa = OPTIC_AIM[String(wid || '').toLowerCase()];
    if (oa && oa[0]) { const flip = Math.abs(+((md && md.yaw_fix) || 0)) > 1 ? -1 : 1; grp.position.x += oa[0] * flip; }
  } catch (e) {}
  parent.add(grp);
  /* محور النظر في العدسة — aim() في main.js بيستخدمه يظبط الكاميرا على العدسة */
  try {
    let _oy = grp.position.y + (sp.kind === 'scope' ? 0 : sp.h * 0.16);
    /* الرأسي: بنحرّك الكاميرا لمحور النقطة بدل ما نحرّك العدسة — صفر تغيير في الشكل. */
    const _oa = OPTIC_AIM[String(wid || '').toLowerCase()];
    if (_oa && _oa[1]) _oy += _oa[1];
    parent.userData.opticY = _oy;
  } catch (e) {}
  return grp;
}
export function attachHands(parent, md, opts) {
  const o = opts || {};
  /* الموضع من الموديل نفسه مش من المانيڤست: بنقيس الـbbox الحقيقي للسلاح جوّه
     الـparent، وبنحوّل نقطة الفوهة (muzzle_point) لنفس الفراغ. كده الكف الشمال
     بيقعد على الحاضن مهما كانت لفّة الموديل أو مقياسه. */
  let zA = null, zB = null, yLo = null, yHi = null, muzzleZ = null, stockZ = null;
  try {
    const g = parent && parent.children && parent.children.find(c => c && (c.isMesh || c.isGroup));
    if (g) {
      parent.updateMatrixWorld(true);
      const wb = localBoxOf(parent, g);
      if (!wb.isEmpty()) {
        const a = wb.min, c2 = wb.max;
        zA = Math.min(a.z, c2.z); zB = Math.max(a.z, c2.z);
        yLo = Math.min(a.y, c2.y); yHi = Math.max(a.y, c2.y);
        if (md && md.muzzle_point) {
          try {
            const mp = new THREE.Vector3(+md.muzzle_point[0] || 0, +md.muzzle_point[1] || 0, +md.muzzle_point[2] || 0);
            mp.applyMatrix4(g.matrixWorld);
            const l = parent.worldToLocal(mp.clone());
            if (isFinite(l.z)) muzzleZ = l.z;
          } catch (e) {}
        }
        if (muzzleZ == null) muzzleZ = zA;
        stockZ = (Math.abs(muzzleZ - zA) < Math.abs(muzzleZ - zB)) ? zB : zA;
      }
    }
  } catch (e) {}
  const L = (zA != null && zB != null) ? Math.abs(zB - zA) : 0.97;
  const dir = (muzzleZ != null && stockZ != null && stockZ !== muzzleZ) ? Math.sign(stockZ - muzzleZ) : -1;   // من الفوهة ناحية الأخمص
  const gripZ = o.gripZ != null ? o.gripZ : (stockZ != null ? stockZ - dir * L * 0.20 : 0.042);
  const gripY = o.gripY != null ? o.gripY : (yLo != null ? yLo + (yHi - yLo) * 0.30 : -0.048);
  const hgZ = o.hgZ != null ? o.hgZ : (muzzleZ != null ? muzzleZ + dir * L * 0.34 : -0.315);
  const hgY = (yLo != null ? yLo + (yHi - yLo) * 0.45 : 0.008);
  const SC = 0.8;                                   // الكفوف كانت كبيرة على السلاح
  const glove = [], sleeve = [];
  const M = (px, py, pz, rx, rz) => new THREE.Matrix4().compose(
    new THREE.Vector3(px || 0, py || 0, pz || 0),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, 0, rz || 0)),
    new THREE.Vector3(SC, SC, SC));
  const HR = M(0.006, gripY, gripZ, -0.20, 0);      // الإيد اليمين على المقبض
  const HL = M(-0.004, hgY, hgZ, 0, 0);             // الشمال على الحاضن
  const put = (arr, H, geo, px, py, pz, rx, rz, tint) => arr.push({ geo, m: new THREE.Matrix4().multiplyMatrices(H, M(px, py, pz, rx, rz)), t: tint });
  const SPH = (r, sx, sy, sz) => { const g = new THREE.SphereGeometry(r, 10, 8); g.scale(sx || 1, sy || 1, sz || 1); return g; };
  /* ===== الإيد اليمين: سلسلة سلاميات حوالين المقبض (زوايا تراكمية من الكف) =====
     المقبض هو المرجع: الكف على وشه الخلفي (+Z)، والصوابع تلف حواليه في المستوى XZ.
     زوايا المفاصل من الراحة: ٠٫٩٠ ثم +١٫٢٠ ثم +١٫٠٠ = ٣٫١ راديان ≈ ١٧٨° (قبضة كاملة). */
  if (!(HANDMODE === 'rig' && FPHAND)) {
    put(glove, HR, bev(0.034, 0.092, 0.078, 0.016), 0.028, 0.002, 0.010, 0, 0, 0.92);        // راحة الكف
    put(glove, HR, SPH(0.032, 0.80, 1.35, 0.95), 0.030, 0.000, 0.008, 0, 0, 1.06);          // بروز الراحة
    const SEG = [0.032, 0.026, 0.022], ANG = [-0.90, -1.20, -1.00], THK = 0.011;
    const chain = (y0, startX, startZ, startPhi, scale, skipIdx) => {
      const pts = [[startX, y0, startZ]];
      let phi = startPhi, x = startX, z = startZ;
      for (let j = 0; j < 3; j++) {
        if (skipIdx === j) continue;
        phi += ANG[j];
        x += Math.cos(phi) * SEG[j] * scale;
        z += Math.sin(phi) * SEG[j] * scale;
        pts.push([x, y0, z]);
      }
      return pts;
    };
    for (let i = 0; i < 4; i++) {
      const y = 0.028 - i * 0.023;
      const jitter = [0.05, -0.03, 0.06, -0.05][i];          // فرق بسيط في زاوية كل صابع
      const pts = chain(y, 0.030, 0.020, -Math.PI / 2 + jitter, 1, -1);
      put(glove, HR, _tube(pts, THK * 0.55, THK * 0.42, 10, 8), 0, 0, 0, 0, 0, i % 2 ? 0.86 : 1.0);
      put(glove, HR, SPH(THK * 0.42, 1, 1, 1), pts[3][0], y, pts[3][2], 0, 0, 0.78);
    }
    /* السبابة على الزناد: من نفس نقطة الكف لقدام بدل ما تلف */
    put(glove, HR, _tube([[0.026, 0.030, 0.016], [0.014, 0.030, -0.026], [0.010, 0.026, -0.052]], THK * 0.55, THK * 0.40, 8, 8), 0, 0, 0, 0, 0, 1.0);
    /* الإبهام: من الناحية التانية، طالع لفوق على طول المقبض */
    put(glove, HR, _tube([[-0.014, 0.040, 0.020], [-0.030, 0.026, 0.002], [-0.030, 0.004, -0.012]], THK * 0.62, THK * 0.46, 9, 8), 0, 0, 0, 0, 0, 0.95);
    put(glove, HR, SPH(THK * 0.46, 1, 1, 1), -0.030, 0.004, -0.012, 0, 0, 0.8);
  }
  /* ===== الإيد الشمال: كف تحت الحاضن، الصوابع بتركب فوقه وتلف عليه ===== */
  if (!o.rightOnly) {
  put(glove, HL, bev(0.058, 0.070, 0.100, 0.022), 0, 0, 0, 0, 0, 0.90);
  put(glove, HL, SPH(0.032, 1.10, 1.0, 1.55), 0.004, -0.004, 0.004, 0, 0, 1.0);
  for (let i = 0; i < 4; i++) {
    const y = 0.026 - i * 0.019;
    put(glove, HL, _tube([[-0.030, y, 0.020], [-0.014, y + 0.022, 0.004], [0.014, y + 0.030, -0.004], [0.036, y + 0.016, 0.004]], 0.0096, 0.0072, 10, 8), 0, 0, 0, 0, 0, i % 2 ? 0.86 : 1.0);
    put(glove, HL, SPH(0.0072, 1, 1, 1), 0.036, y + 0.016, 0.004, 0, 0, 0.80);
  }
  put(glove, HL, _tube([[0.030, 0.030, 0.030], [0.020, 0.040, 0.004], [-0.004, 0.042, -0.010]], 0.0106, 0.0080, 8, 8), 0, 0, 0, 0, 0, 0.95);
  put(sleeve, HL, _tube([[-0.008, -0.034, 0.020], [-0.018, -0.062, 0.078], [-0.026, -0.084, 0.150]], 0.036, 0.050, 8, 12), 0, 0, 0, 0, 0, 0.92);
  put(sleeve, HL, _tube([[-0.006, -0.030, 0.016], [-0.010, -0.042, 0.036]], 0.039, 0.041, 4, 12), 0, 0, 0, 0, 0, 0.52);
  }   // rightOnly: الإيد الشمال والكم بيتشالوا
  /* ميشين بس: كف واحد بخامة الجوانتي + كم واحد بخامة الكم الأوليفي. */
  const mk = (arr, name, matKey) => {
    const mtl = new THREE.MeshStandardMaterial({ name: MATN[matKey], color: MATC[MATN[matKey]] });
    mtl.vertexColors = true;   // تظليل لكل جزء = الصوابع وكسرات القماش بتبان
    const mesh = new THREE.Mesh(_mergeParts(arr), mtl);
    mesh.name = name; mesh.castShadow = false;
    mesh.geometry.computeBoundingBox(); mesh.geometry.computeBoundingSphere();
    mesh.frustumCulled = true;
    parent.add(mesh); return mesh;
  };
  const out = { hands: mk(glove, 'fp_hands', 'glove'), cuffs: sleeve.length ? mk(sleeve, 'fp_cuffs', 'sleeve') : null };
  /* الإيد اليمنى من الريج: نفس نقطة القبضة (HR) مع تصحيح اتجاه/مقياس. */
  if (HANDMODE === 'rig' && FPHAND) {
    const mat = new THREE.MeshStandardMaterial({ name: 'wpn_glove', color: 0x22262a, roughness: 0.9, metalness: 0.05 });
    const hm = new THREE.Mesh(FPHAND, mat);
    hm.name = 'fp_hand_r_rig'; hm.castShadow = false; hm.frustumCulled = true;
    const FIX = new THREE.Matrix4().compose(
      new THREE.Vector3(0.048, -0.040, -0.010),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(1.2445, -0.0105, 0.95)),
      new THREE.Vector3(0.75, 0.75, 0.75));
    hm.applyMatrix4(new THREE.Matrix4().multiplyMatrices(HR, FIX));
    parent.add(hm); out.rigHand = hm;
  }
  return out;
}

/* ٨ ديسمبر: اختبار عزل — بنحط الميش المطبوخ في الكاميرا مباشرة (من غير السلاح ولا أي
   أب) عند نقطة معروفة، عشان نفصل: مشكلة ميش/خامة ولا مشكلة تركيب. */
export function fpArmsTest(cam) {
  if (!FPARMS || !FPARMS.scene) return 'no-arms';
  const r = FPARMS.scene;
  if (r.parent) r.parent.remove(r);
  r.position.set(0.10, -0.18, -0.45);
  r.rotation.set(0, 0, 0);
  r.scale.set(1, 1, 1);
  r.traverse(o => { o.visible = true; if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } });
  cam.add(r);
  cam.updateMatrixWorld(true);
  let n = 0, mats = [];
  r.traverse(o => {
    if (!o.isMesh) return;
    n++;
    const m = o.material;
    const pa = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    const cnt = pa ? pa.count : -1;
    if (o.geometry && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const bs = o.geometry && o.geometry.boundingSphere;
    const sk = o.isSkinnedMesh && o.skeleton ? ('bones=' + o.skeleton.bones.length + ':bind=' + o.bindMode) : 'noskin';
    mats.push((m && (m.name || m.type)) + ':' + (m && m.visible ? 'vis' : 'hid') + ':v' + cnt + ':r' + (bs ? +bs.radius.toFixed(3) : 'null') + ':' + sk);
  });
  return 'ok meshes=' + n + ' ' + mats.join(' | ');
}
export function buildAR(id, o = {}) {
  const S = ARSPEC[id] || ARSPEC.m416;
  const g = new THREE.Group();
  const mtl = (k) => new THREE.MeshStandardMaterial({ name: MATN[k], color: MATC[MATN[k]] || 0x4e545a });
  const put = (geo, mat, x, y, z, rx, ry, rz) => {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ name: MATN[mat], color: MATC[MATN[mat]] || 0x4e545a }));
    m.position.set(x || 0, y || 0, z || 0);
    if (rx) m.rotation.x = rx; if (ry) m.rotation.y = ry; if (rz) m.rotation.z = rz;
    g.add(m); return m;
  };
  const W = 0.046;                       // عرض البدن
  const zR0 = 0.055, zR1 = -0.215;       // حدود البدن (الخلف + الأمام)
  // البدن + الغطاء العلوي
  put(bev(W, 0.082, 0.27, 0.006), 'metal', 0, 0, (zR0 + zR1) / 2);
  put(bev(W * 0.92, 0.02, 0.24, 0.005), 'metal', 0, 0.05, (zR0 + zR1) / 2 - 0.005);
  put(bev(W * 1.06, 0.03, 0.10, 0.005), 'poly', 0, -0.03, zR1 + 0.06);           // حاضنة المخزن
  put(bev(0.006, 0.026, 0.07, 0.002), 'poly', W / 2 + 0.001, 0.012, zR1 + 0.12); // فتحة القذف
  // رِيل بفتحات
  if (S.rail) {
    put(bev(W * 0.66, 0.012, 0.30, 0.003), 'metal', 0, 0.066, -0.03);
    for (let i = 0; i < 9; i++) put(bev(W * 0.52, 0.008, 0.012, 0.002), 'poly', 0, 0.074, 0.09 - i * 0.031);
  }
  // حاضن اليد
  const hgZ = zR1 - S.hg / 2;
  put(_cyl(0.034, 0.032, S.hg, 8), S.wood ? 'wood' : 'metal', 0, 0.008, hgZ);
  for (let i = 0; i < 5; i++) put(bev(0.012, 0.026, 0.02, 0.002), 'poly', 0, -0.012, hgZ + 0.05 - i * 0.05);
  // الماسورة + كتلة الغاز + الفوهة
  const zBar0 = zR1 - S.hg, zBar1 = zBar0 - S.bar;
  put(_cyl(S.cal, S.cal, S.bar + 0.02, 12), 'steel', 0, 0.006, (zBar0 + zBar1) / 2);
  put(bev(0.03, 0.036, 0.05, 0.004), 'metal', 0, 0.012, zBar0 - 0.045);
  if (S.muzzle === 'comp') {
    put(_cyl(0.014, 0.014, 0.055, 10), 'steel', 0, 0.006, zBar1 - 0.025);
    for (let i = 0; i < 3; i++) put(bev(0.032, 0.006, 0.008, 0.002), 'metal', 0, 0.006, zBar1 - 0.012 - i * 0.014);
  } else {
    put(_cyl(0.013, 0.012, 0.05, 10), 'steel', 0, 0.006, zBar1 - 0.022, 0.12);
  }
  // المخزن المنحني: قطاعات صغيرة على قوس
  const magLen = 0.19, segs = 14, segL = magLen / segs * 1.55;
  for (let i = 0; i < segs; i++) {
    const t = i / (segs - 1);
    const bend = -0.05 * t * t;
    put(bev(0.031, segL, 0.064, 0.007), 'poly',
      0, -0.042 - t * magLen, zR1 + 0.075 + bend, -0.10 * t, 0, 0);
  }
  put(bev(0.033, 0.012, 0.066, 0.004), 'metal', 0, -0.042 - magLen - 0.004, zR1 + 0.075 - 0.05);
  // القبضة بزاوية
  put(bev(0.032, 0.115, 0.05, 0.008), 'rubber', 0, -0.075, 0.035, -0.30);
  // واقي الزناد
  put(bev(0.014, 0.008, 0.055, 0.002), 'metal', 0, -0.052, 0.005);
  // الأخمص
  if (S.stock === 'buffer') {
    put(_cyl(0.018, 0.018, 0.16, 10), 'metal', 0, 0.006, zR0 + 0.08);
    put(bev(0.042, 0.07, 0.13, 0.008), 'poly', 0, -0.004, zR0 + 0.15);
    put(bev(0.038, 0.018, 0.10, 0.005), 'poly', 0, 0.038, zR0 + 0.14);          // مسند الخد
    put(bev(0.044, 0.075, 0.018, 0.006), 'rubber', 0, -0.004, zR0 + 0.222);     // طربة الأخمص
  } else {
    put(bev(0.036, 0.062, 0.20, 0.008), S.wood ? 'wood' : 'poly', 0, -0.012, zR0 + 0.11, -0.06);
  }
  // المنظار الحديدي
  // خلفي: قاعدة عريضة + شقّين
  put(bev(0.034, 0.012, 0.014, 0.002), 'metal', 0, 0.079, zR0 - 0.045);
  put(bev(0.008, 0.018, 0.012, 0.002), 'metal', -0.013, 0.092, zR0 - 0.045);
  put(bev(0.008, 0.018, 0.012, 0.002), 'metal', 0.013, 0.092, zR0 - 0.045);
  // أمامي: جناحين + سنّة في النص على مقدمة الحاضن
  const zF = zR1 - S.hg + 0.035;
  put(bev(0.03, 0.014, 0.012, 0.002), 'metal', 0, 0.048, zF);
  put(bev(0.007, 0.03, 0.01, 0.002), 'metal', -0.011, 0.066, zF);
  put(bev(0.007, 0.03, 0.01, 0.002), 'metal', 0.011, 0.066, zF);
  put(bev(0.004, 0.026, 0.006, 0.001), 'metal', 0, 0.07, zF);
  // مقبض الإحكام الجانبي
  put(bev(0.012, 0.012, 0.05, 0.002), 'metal', W / 2 - 0.004, 0.03, zR0 - 0.04);
  // ===== ٢٠:١٧: إيدين — يمين على المقبض، شمال على الحاضن، بأكمام =====
  // (بلوكات بسيطة: كف + إبهام + ساعد؛ بتتحرك مع السلاح لأنها جواه)
  attachHands(g, null, { gripZ: 0.042, gripY: -0.048, hgZ: hgZ - 0.02 });

  // نقطة الفوهة في إطار الموديل (قبل التطبيع) — الليزر بيرمي منها بالظبط
  g.userData.muzzleLocal = new THREE.Vector3(0, 0.006, zBar1 - 0.03);
  // تطبيع الطول الكلي على طول المانيفست
  const b = new THREE.Box3().setFromObject(g), sz = b.getSize(new THREE.Vector3());
  const have = Math.max(sz.x, sz.y, sz.z) || 1;
  g.scale.setScalar(S.L / have);
  return g;
}
