// src/modules/attach.js — تركيب الملحقات فعليًا: عدسة + فوهة + مخزن لكل سلاح.
//
// اللي بيعمله:
//   ١. شاشة صغيرة (RTL، نفس بالِت المنيو) بتفتح من شاشة الأسلحة (#lo) أو بـ open(id).
//   ٢. بيحفظ الاختيار على الجهاز (localStorage['maydan_attach_v1']) وبيرجّعه في الماتش.
//   ٣. العدسة: بتتحط في جدول scopemap (اللي main.js بيسأله وقت التصويب) فالسكوب
//      اللي بيفتح هو اللي اللاعب اختاره، وبالزوم اللي scopes.js معرّفة بيه (fovFor).
//   ٤. الفوهة: بتغيّر صوت الطلقة (WEAPONS.soundFire عن طريق نسخة W.def) ووميض الفوهة
//      (وميض بسيط بيتولّد هنا، لأن اللعبة ماكانش فيها وميض فوهة أصلاً).
//   ٥. المخزن: بيغيّر سعة المخزن ووقت التلقيم (W.def.mag / W.def.reload).
//
// قواعد التوافق مش مكررة: بتتاخد من fitsFor() في weaponsscreen.js.
//
// ملاحظات مهمة (اللي مش ممكن من غير تعديل ملف تاني):
//   • «بدون عدسة» مش ممكنة: main.js بينادي scopes.open(sm.adsScope(id)) وadsScope()
//     بترجّع أول عدسة في الجدول، ومفيش طريقة ترجّع null غير السكينة/القنبلة.
//     فبدون اختيار = عدسة السلاح الافتراضية.
//   • طبقة الصوت التانية: main.js بينادي sfx.fire(id,false,W.def.soundFire) وكمان
//     af.shot(id) بدون أي باراميتر للكاتم. غيّرت الطبقة الأولى للكاتم (soundFire)،
//     والطبقة التانية محتاجة سطر واحد في main.js:
//       if (!get('attach').isSuppressed()) af.shot(W.id)
//   • مفيش جدول إحصائيات للملحقات في الريبو، فأرقام المخزن/التلقيم تحت (MAG_EFFECT)
//     هي المكان الوحيد، ومبنية على نسب مكتوبة صريحة.
//
// اللي بيستخدمها من بره (get('attach') أو window.__ATTACH):
//   open(id) close() isOpen() set(id, slot, att) get(id) effects(id) isSuppressed()
import * as THREE from 'three';
import { register, on, EV } from '../shared.js';
import { W } from './weapons.js';
import { WEAPONS, SPEC } from '../data.js';
import * as sm from './scopemap.js';
import { weaponClass } from '../audio.js';
import { fitsFor, SLOT_OF, attachLabel } from './weaponsscreen.js';
import { t, has } from '../strings.js';

const LS = 'maydan_attach_v1';
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const S_ = (key, fb) => (has(key) ? t(key) : (fb || key));

// ---------- معرّفات العدسات بين الشاشة ومحرك السكوب ----------
// الشاشة بتستخدم مفاتيح strings (attach_scope_4x)، والمحرك بيستخدم مفاتيح scopes.js
const OPTIC_ENGINE = { red_dot: 'red_dot', holo: 'holo', scope_2x: '2x', scope_3x: '3x', scope_4x: '4x', scope_6x: '6x', scope_8x: '8x', scope_15x: '15x', scope_4x_thermal: '4x_thermal' };
const OPTIC_ZOOM = { red_dot: 'زوم ١', scope_2x: 'زوم ٢', scope_3x: 'زوم ٣', scope_4x: 'زوم ٤', scope_6x: 'زوم ٦', scope_8x: 'زوم ٨', scope_15x: 'زوم ١٥', scope_4x_thermal: 'زوم ٤ حراري' };
const OPTIC_ORDER = ['red_dot', 'scope_2x', 'scope_3x', 'scope_4x', 'scope_6x', 'scope_8x', 'scope_15x', 'scope_4x_thermal'];

// ---------- جدول الملحقات: كل رقم هنا بيغيّر حاجة فعلية في الرمي ----------
// recoil = مضاعف رجّة الكاميرا لفوق، recoilH = مضاعف التمايل يمين/شمال،
// spreadH/V = انتشار الطلقة أفقي/رأسي، recover = سرعة رجوع السلاح،
// magMul/reloadMul = سعة وتلقيم، flash = حجم الوميض.
// الملحقات اللي فيها مقابل: كل واحد بياخد حاجة ويدي حاجة (٤٠٦).
const ATT = {
  // فوهات
  suppressor: { slot: 'muzzle', flash: 0.45, opacity: 0.55, recoil: 0.97,
    sound: 'suppressed/shot_suppressed_rifle.ogg', soundPistol: 'suppressed/shot_suppressed_pistol.ogg',
    note: 'صوت مكتوم ووميض أقل' },
  compensator: { slot: 'muzzle', flash: 1.3, recoil: 0.85, recoilH: 0.9, note: 'ارتداد أقل، وميض أكبر' },
  flash_hider: { slot: 'muzzle', flash: 0.14, opacity: 0.7, recoil: 0.97, note: 'وميض شبه معدوم' },
  choke: { slot: 'muzzle', spreadH: 0.62, spreadV: 0.62, range: 1.2, shotOnly: true, note: 'حبيبات أضيق ومدى أطول' },
  duckbill: { slot: 'muzzle', spreadH: 1.7, spreadV: 0.55, shotOnly: true, note: 'انتشار أعرض في القريب' },
  // مخازن
  ext_mag: { slot: 'mag', magMul: 1.4, reloadMul: 1.12, note: 'سعة أكبر، تلقيم أبطأ' },
  quick_mag: { slot: 'mag', magMul: 1, reloadMul: 0.72, note: 'تلقيم أسرع ٢٨٪' },
  quick_ext_mag: { slot: 'mag', magMul: 1.4, reloadMul: 0.85, note: 'سعة أكبر وتلقيم أسرع' },
  // مقابض
  grip_vertical: { slot: 'grip', recoil: 0.82, recoilH: 1.12, note: 'ارتداد رأسي أقل، أفقي أكتر' },
  grip_angled: { slot: 'grip', recoilH: 0.82, recoil: 1.05, note: 'ارتداد أفقي أقل، رأسي أكتر' },
  grip_thumb: { slot: 'grip', recoil: 0.9, recoilH: 1.15, note: 'السلاح يطلع لفوق أقل، يتلخبط أكتر' },
  grip_half: { slot: 'grip', recoil: 0.93, recoilH: 0.93, recover: 1.35, note: 'رجوع أسرع للسلاح' },
  grip_light: { slot: 'grip', spreadH: 0.88, spreadV: 0.88, recoil: 1.12, recoilH: 1.12, note: 'انتشار أقل، ارتداد أكتر' },
  // أخمص
  stock_tactical: { slot: 'stock', recoil: 0.9, recoilH: 0.9, spreadH: 0.95, spreadV: 0.95, note: 'ارتداد وتمايل أقل' },
  cheek_pad: { slot: 'stock', recover: 1.7, boltOnly: true, note: 'رجوع أسرع بعد الطلقة' },
  bullet_loops: { slot: 'stock', reloadMul: 0.78, tubeOnly: true, note: 'تلقيم أسرع' },
  // ليزر
  laser: { slot: 'laser', spreadH: 0.72, spreadV: 0.72, note: 'ضرب أدق من الوسط' },
  flashlight: { slot: 'light', light: true, note: 'كشاف — بيولّع قدامك في الضلمة' },
};

const SLOTS = [
  { key: 'optic', label: 'العدسة' },
  { key: 'muzzle', label: 'الفوهة' },
  { key: 'mag', label: 'المخزن' },
  { key: 'grip', label: 'المقبض' },
  { key: 'stock', label: 'الأخمص' },
  { key: 'laser', label: 'الليزر' },
  { key: 'light', label: 'الكشاف' },
];

// ---------- الحالة ----------
const S = {
  saved: {},        // id -> {optic, muzzle, mag}
  origOptic: {},    // id -> نسخة من جدول scopemap الأصلي للسلاح
  man: null,        // مانيفست الأسلحة (نقطة الفوهة)
  flash: null, flashUntil: 0, tex: null, flashId: null,
  lastId: null, lastMag: -1,
  el: null, css: false, open: false, wid: null, mo: null, tick: 0, ctx: null,
};

function nameOf(id) {
  const s = SPEC[id] || {}, w = WEAPONS[id] || {};
  return (s.name_ar && String(s.name_ar).trim()) || w.ar || id;
}

// ---------- التخزين ----------
function loadSaved() {
  try {
    const j = JSON.parse(localStorage.getItem(LS) || '{}');
    S.saved = (j && j.by && typeof j.by === 'object') ? j.by : {};
  } catch (e) { S.saved = {}; }
}
function persist() {
  try { localStorage.setItem(LS, JSON.stringify({ v: 1, by: S.saved })); } catch (e) {}
}
// ---------- الليزر: تشغيل/إطفاء محفوظ لكل سلاح ----------
// المفتاح بيتحفظ في localStorage زي المرفقات، والافتراضي شغال لو المرفق متركب.
const LS_LASER = 'maydan_laser_on';
const LASER_ON = {};                     // id -> bool
function loadLaserOn() {
  try {
    const j = JSON.parse(localStorage.getItem(LS_LASER) || '{}');
    const b = (j && j.by && typeof j.by === 'object') ? j.by : {};
    for (const k in b) LASER_ON[k] = !!b[k];
  } catch (e) {}
}
function persistLaserOn() {
  try { localStorage.setItem(LS_LASER, JSON.stringify({ v: 1, by: LASER_ON })); } catch (e) {}
}
export function laserOn(id) { return LASER_ON[id] !== false; }
export function setLaserOn(id, v) {
  if (!id) return false;
  LASER_ON[id] = !!v; persistLaserOn(); return LASER_ON[id];
}
export function toggleLaserOn(id) { return setLaserOn(id, !laserOn(id)); }

function getAtt(id) {
  const a = S.saved[id] || {};
  const pick = (slot) => ((a[slot] && !isLocked(id, slot)) ? a[slot] : null);
  return { optic: pick('optic'), muzzle: pick('muzzle'), mag: pick('mag'),
    grip: pick('grip'), stock: pick('stock'), laser: pick('laser'), light: pick('light') };
}

// ---------- الحساب ----------
// الكاش: نفس الاختيار بيرجّع نفس الكائن من غير ما نلف على الجدول كل فريم
const _EC = { key: '', val: null };
function effects(id) {
  const base = WEAPONS[id] || {};
  const a = getAtt(id);
  const key = id + '|' + [a.optic, a.muzzle, a.mag, a.grip, a.stock, a.laser, a.light].join(',');
  if (_EC.key === key && _EC.val) return _EC.val;
  const sp = SPEC[id] || {};
  const cat = sp.category_en || '';
  const bolt = sp.mount_rail === 'bolt_scope' || cat === 'sniper';
  const tube = cat === 'shotgun' || bolt;
  const m = { spreadH: 1, spreadV: 1, recoil: 1, recoilH: 1, recover: 1, range: 1, magMul: 1, reloadMul: 1 };
  let flash = 1, flashOpacity = 1;
  let soundFire = base.soundFire || null, suppressed = !!base.suppressed;
  for (const sl of SLOTS) {
    const att = a[sl.key], e = att && ATT[att];
    if (!e) continue;
    if (e.shotOnly && cat !== 'shotgun') continue;
    if (e.boltOnly && !bolt) continue;
    if (e.tubeOnly && !tube) continue;
    if (e.spreadH) m.spreadH *= e.spreadH;
    if (e.spreadV) m.spreadV *= e.spreadV;
    if (e.recoil) m.recoil *= e.recoil;
    if (e.recoilH) m.recoilH *= e.recoilH;
    if (e.recover) m.recover *= e.recover;
    if (e.range) m.range *= e.range;
    if (e.magMul) m.magMul *= e.magMul;
    if (e.reloadMul) m.reloadMul *= e.reloadMul;
    if (e.flash) flash *= e.flash;
    if (e.opacity) flashOpacity *= e.opacity;
    if (e.sound) {
      suppressed = true;
      soundFire = (weaponClass(id) === 'pistol' && e.soundPistol) ? e.soundPistol : e.sound;
    }
  }
  const mag = base.mag ? Math.round(base.mag * m.magMul) : 0;
  const reload = base.reload ? Math.round(base.reload * m.reloadMul * 100) / 100 : 0;
  const val = {
    id, optic: a.optic, muzzle: a.muzzle, mag: a.mag, grip: a.grip, stock: a.stock, laser: a.laser,
    light: a.light === 'flashlight',
    baseMag: base.mag || 0, baseReload: base.reload || 0,
    magNow: mag, reloadNow: reload, soundFire,
    flashScale: flash, flashOpacity,
    suppressed,
    engineOptic: a.optic ? (OPTIC_ENGINE[a.optic] || null) : null,
    mods: { spreadH: m.spreadH, spreadV: m.spreadV, recoil: m.recoil, recoilH: m.recoilH, recover: m.recover, range: m.range, suppressed },
  };
  _EC.key = key; _EC.val = val;
  return val;
}

// مضاعفات الرمي اللي main.js بيسألها وقت الطلقة (انتشار، ارتداد، مدى)
const NEUTRAL = { spreadH: 1, spreadV: 1, recoil: 1, recoilH: 1, recover: 1, range: 1, suppressed: false };
function mods(id) {
  try { return effects(id || (W && W.id)).mods || NEUTRAL; } catch (e) { return NEUTRAL; }
}

// ---------- تركيب العدسة في جدول scopemap ----------
function patchOptic(id, engineOptic) {
  let api = null;
  try { api = sm.api ? sm.api() : null; } catch (e) { api = null; }
  const map = api && api.map;
  if (!map) return false;
  const cur = map[id];
  if (!S.origOptic[id] && cur && cur.length) S.origOptic[id] = cur.slice();
  const orig = S.origOptic[id] || cur || [];
  const want = engineOptic ? [engineOptic].concat(orig.filter(x => x !== engineOptic)) : orig.slice();
  if (!want.length) return false;
  if (cur && cur.length === want.length && cur[0] === want[0]) return true;
  map[id] = want;
  return true;
}

// ---------- تركيب الأرقام على W.def ----------
// مش بنلمس WEAPONS خالص: بنعمل نسخة للاعب بس، فالبوتات والأسلحة التانية زي ما هي.
function applyDef(id, force) {
  if (!W || W.id !== id) return false;
  const base = WEAPONS[id];
  if (!base) return false;
  const e = effects(id);
  const d = W.def;
  const same = d && d.__att === id && d.mag === e.magNow && d.reload === e.reloadNow &&
    d.soundFire === e.soundFire;
  if (!force && same) return false;
  W.def = Object.assign({}, base, { mag: e.magNow, reload: e.reloadNow, soundFire: e.soundFire, __att: id });
  return true;
}

// ---------- وميض الفوهة ----------
function flashTexture() {
  if (S.tex) return S.tex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  if (!g) return null;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,248,222,1)');
  gr.addColorStop(0.35, 'rgba(255,214,120,0.85)');
  gr.addColorStop(1, 'rgba(255,150,40,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  const tx = new THREE.CanvasTexture(c);
  try { tx.colorSpace = THREE.SRGBColorSpace; } catch (e) {}
  S.tex = tx;
  return tx;
}

async function loadManifest() {
  if (S.man) return S.man;
  try {
    const r = await fetch('assets/wpn/manifest.json', { cache: 'force-cache' });
    S.man = await r.json();
  } catch (e) { S.man = {}; }
  return S.man;
}

function muzzlePoint(id) {
  const m = S.man && S.man[id];
  const p = m && m.muzzle_point;
  return Array.isArray(p) && p.length === 3 ? new THREE.Vector3(p[0], p[1], p[2])
    : new THREE.Vector3(0, 0.013, -0.6);
}

function ensureFlash() {
  const model = W && W.model;
  if (!model || typeof model.add !== 'function') return null;
  const id = W.id;
  if (S.flash && S.flash.parent === model && S.flashId === id) return S.flash;
  if (S.flash && S.flash.parent) { try { S.flash.parent.remove(S.flash); } catch (e) {} }
  // الـmaterial القديم بيتشال — الـgeometry مشتركة عند كل الـSprites فمش بنلمسها، والتكستشر مشترك كمان
  if (S.flash && S.flash.material && S.flash.material.dispose) { try { S.flash.material.dispose(); } catch (e) {} }
  const tex = flashTexture();
  const mat = new THREE.SpriteMaterial({
    map: tex || null, color: 0xffd27a, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const sp = new THREE.Sprite(mat);
  sp.position.copy(muzzlePoint(id));
  sp.scale.setScalar(0.0001);
  sp.visible = false;
  try { model.add(sp); } catch (e) { return null; }
  S.flash = sp; S.flashId = id;
  return sp;
}

function fireFlash() {
  const sp = ensureFlash();
  if (!sp) return;
  const e = effects(W.id);
  const size = 0.18 * (e.flashScale || 1);
  sp.scale.setScalar(size);
  sp.material.opacity = 0.9 * (e.flashOpacity || 1);
  sp.visible = true;
  S.flashUntil = (typeof performance !== 'undefined' ? performance.now() : Date.now()) + 55;
}

// ---------- المزامنة ----------
// ---------- تعديل الارتداد بعد الطلقة ----------
// main.js بيحط رجّة ثابتة (P.pitch += 0.006 مصوّب / 0.012 من الحوض) وتمايل عشوائي.
// المرفقات بتقلل/تزود الرجّة، فبنطرح الفرق بعد ما الطلقة تتحسب — من غير أي تعديل في main.js.
function kickFix(n) {
  const P = S.ctx && S.ctx.P;
  if (!P) return;
  const m = mods(W.id);
  const kick = (P.ads ? 0.006 : 0.012) * (n || 1);
  if (m.recoil !== 1) P.pitch = Math.max(-1.4, Math.min(1.4, P.pitch - kick * (1 - m.recoil)));
  if (m.recoilH !== 1) P.yaw += (Math.random() - .5) * 0.003 * (m.recoilH - 1);
}

// ---------- هوكس للأسطر اللي في main.js ----------
// الانتشار والمدى جوه shoot() في main.js، والوحدة دي بتسلّم المضاعفات بس:
//   const _sm = window.__SPREADMUL && window.__SPREADMUL(W.id);
//   const spreadH = spread * (_sm ? _sm.h : 1), spreadV = spread * (_sm ? _sm.v : 1);
//   const _dm = d.dmg * (head ? (d.hs || 2) : 1) * (window.__FALLOFF ? window.__FALLOFF(W.id, h.distance) : 1);
function publishHooks() {
  if (typeof window === 'undefined') return;
  window.__SPREADMUL = (id) => { const m = mods(id); return { h: m.spreadH, v: m.spreadV }; };
  // تناقص الضرر بالمسافة: مدى السلاح من الاسبيك (٦٠م لو مش موجود) × مدة المرفق
  window.__FALLOFF = (id, dist) => {
    const d = WEAPONS[id] || {};
    const m = mods(id);
    const R = (d.range || 60) * (m.range || 1);
    if (!(dist > R)) return 1;
    return Math.max(0.35, 1 - (dist - R) / R);
  };
}

function sync(now) {
  const id = W && W.id;
  if (!id) return;
  if (id !== S.lastId) {
    S.lastId = id;
    applyDef(id, true);
    patchOptic(id, effects(id).engineOptic);
    ensureFlash();
    S.lastMag = typeof W.mag === 'number' ? W.mag : -1;
  } else {
    applyDef(id, false);
    if ((S.tick = (S.tick + 1) % 60) === 0) patchOptic(id, effects(id).engineOptic);
  }
  // وميض: بنلاحظ نقص الطلقة في المخزن (main.js مش بيبعت حدث لكل طلقة)
  if (typeof W.mag === 'number') {
    if (S.lastMag >= 0 && W.mag < S.lastMag) { fireFlash(); kickFix(W.mag < S.lastMag ? S.lastMag - W.mag : 1); }
    S.lastMag = W.mag;
  }
  if (S.flash && S.flash.visible && now > S.flashUntil) S.flash.visible = false;
}

// ---------- الستايل ----------
function injectCss() {
  if (S.css || document.getElementById('att-css')) { S.css = true; return; }
  const s = document.createElement('style');
  s.id = 'att-css';
  s.textContent = `
#att{position:fixed;inset:0;z-index:76;display:none;direction:rtl;color:#f2eee2;
  font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
  background:linear-gradient(180deg,#0e131b,#070a0f);overflow:hidden}
#att.on{display:flex;flex-direction:column}
#att *{box-sizing:border-box}
#att .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:0 0 auto;
  padding:calc(12px + env(safe-area-inset-top)) 14px 6px}
#att .ttl{font-size:19px;font-weight:800}
#att .sub{font-size:12.5px;opacity:.62;margin-top:3px}
#att .x{background:#ffffff14;border:1px solid #ffffff2b;color:#fff;border-radius:999px;
  padding:9px 16px;font-size:13.5px;font-family:inherit;min-height:40px;touch-action:manipulation}
#att .body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;
  padding:6px 14px 12px;display:flex;flex-direction:column;gap:12px}
#att .sec{background:#ffffff0a;border:1px solid #ffffff1c;border-radius:14px;padding:10px 12px}
#att .lb{font-size:12px;letter-spacing:.4px;color:#d8b45a;font-weight:700;margin-bottom:8px}
#att .ch{display:grid;grid-template-columns:1fr 1fr;gap:7px}
#att .o{min-width:0;text-align:right;padding:9px 11px;border-radius:12px;
  background:#ffffff0f;border:1px solid #ffffff22;color:#f2eee2;font-family:inherit;
  font-size:13.5px;min-height:46px;touch-action:manipulation;display:flex;flex-direction:column;gap:2px}
#att .o.lock{opacity:.55;border-style:dashed;background:#ffffff08}
#att .o.lock span{color:#e8c27a}
#att .o b{font-weight:700;font-size:13.5px}
#att .o span{font-size:10.5px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#att .o.on{background:#d8b45a2e;border-color:#d8b45a;color:#ffe9b0}
#att .o.on span{opacity:.8}
#att .ft{flex:0 0 auto;padding:8px 14px calc(12px + env(safe-area-inset-bottom));
  border-top:1px solid #ffffff14;font-size:12px;opacity:.75;line-height:1.7}
#att .ft b{color:#ffe9b0;font-weight:700}
#att-entry{margin-inline-start:8px}
`;
  document.head.appendChild(s);
  S.css = true;
}

// ---------- الشاشة ----------
function build() {
  if (S.el) return S.el;
  injectCss();
  const root = document.createElement('div');
  root.id = 'att';
  root.setAttribute('dir', 'rtl');
  root.innerHTML = `
  <div class="hd"><div><div class="ttl"></div><div class="sub"></div></div>
    <button class="x" type="button"></button></div>
  <div class="body"></div>
  <div class="ft"></div>`;
  document.body.appendChild(root);
  S.el = root;
  root.querySelector('.x').textContent = 'تم';
  root.querySelector('.x').addEventListener('click', e => { e.preventDefault(); close(); });
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('mousedown', e => e.stopPropagation());
  return root;
}

// ---------- الكشاف: SpotLight واحد لكل اللعبة ----------
// الإضاءة غالية على الموبايل، فمفيش ضوء لكل سلاح: ضوء واحد بيتعمل مرة واحدة، بيقعد مع الكاميرا،
// وبيتشغّل/بيطفي حسب الملحق. مفيش ظلال (castShadow=false) عشان التكلفة.
let LIGHT = null, LIGHT_TGT = null;
function ensureLight() {
  if (LIGHT) return LIGHT;
  const cam = S.ctx && S.ctx.camera;
  if (!cam || typeof cam.add !== 'function') return null;
  LIGHT = new THREE.SpotLight(0xfff2cc, 0, 30, Math.PI / 7, 0.45, 1.1);
  LIGHT.castShadow = false;
  LIGHT.position.set(0.22, -0.16, -0.28);
  // التسخين: الضوء بيفضل ظاهر في المشهد بشدة 0 من أول تحميل الماتش.
  // لو خليناه مخفي، أول ما اللاعب يولّعه بيتغير عدد الأضواء في المشهد وكل الـshaders بتتعاد
  // (هزة في نص معركة). شدة 0 مش بتضيف إضاءة، بس بتخلّي البرنامج جاهز.
  LIGHT.visible = true;
  LIGHT.intensity = 0;
  LIGHT_TGT = new THREE.Object3D();
  LIGHT_TGT.position.set(0, 0, -1);
  try { cam.add(LIGHT); cam.add(LIGHT_TGT); } catch (e) { LIGHT = null; return null; }
  LIGHT.target = LIGHT_TGT;
  return LIGHT;
}
function applyLight(id) {
  const on = !!effects(id || (W && W.id)).light;
  const l = ensureLight();
  if (!l) return false;
  l.visible = true;                 // ظاهر دايماً (تسخين) — التشغيل/الإطفاء بالشدة بس
  l.intensity = on ? 26 : 0;
  return on;
}
function countSpots() {
  const seen = new Set(); let n = 0;
  const visit = (root) => {
    if (!root || typeof root.traverse !== 'function') return;
    root.traverse(o => { if (o.isSpotLight && !seen.has(o)) { seen.add(o); n++; } });
  };
  visit(S.ctx && S.ctx.scene); visit(S.ctx && S.ctx.camera);
  return n;
}

function fits(id, slot) {
  const list = fitsFor(SPEC[id] || {}, WEAPONS[id] || {});
  if (slot === 'optic') return OPTIC_ORDER.filter(o => list.indexOf(o) >= 0);
  if (slot === 'light') return ['flashlight'];          // الكشاف بيركب على أي سلاح
  return list.filter(a => SLOT_OF[a] === slot);
}

/* ٢٨٦: المرفقات بتتفتح بمستوى السلاح (المستوى = ١ + قتلات/١٠ من وحدة الاقتصاد).
   العدسة من الأول، وبعدها فوهة ٢، مخزن ٣، مقبض ٤، أخمص ٥، ليزر ٦.
   لو الاقتصاد مش محمّل (مفيش window.__ECO) كل حاجة مفتوحة زي الأول — fallback مقصود. */
const ECO_LEVEL = { optic: 1, muzzle: 2, mag: 3, grip: 4, stock: 5, laser: 6 };
const KILLS_PER_LEVEL = 10;
export function ecoLevel(id) {
  try {
    const e = (typeof window !== 'undefined') ? window.__ECO : null;
    const lv = (e && typeof e.weaponLevel === 'function') ? (e.weaponLevel(id) | 0) : 99;
    return lv > 0 ? lv : 1;
  } catch (_) { return 99; }
}
export function slotReq(slot) { return ECO_LEVEL[slot] || 1; }
/* ٧ ديسمبر — علي: «كل حاجة ببلاش زي ببجي، تضغط تاخد». الاقتصاد بقى بلا شرا (NO_SHOP)،
   فالمرفقات كلها مفتوحة من أول الماتش. القفل بيرجع لو المتجر رجع (NO_SHOP=false). */
function noShopNow() {
  try { const e = (typeof window !== 'undefined') ? window.__ECO : null; return !!(e && typeof e.noShop === 'function' && e.noShop()); } catch (_) { return false; }
}
export function isLocked(id, slot) { return !noShopNow() && ecoLevel(id) < slotReq(slot); }
export function killsLeft(id, slot) {
  if (noShopNow()) return 0;
  const need = (slotReq(slot) - 1) * KILLS_PER_LEVEL;
  const have = (ecoLevel(id) - 1) * KILLS_PER_LEVEL;
  return Math.max(0, need - have);
}

const label = attachLabel;

function chipNote(id, slot, att) {
  if (slot === 'optic') return OPTIC_ZOOM[att] || '';
  const e = ATT[att];
  if (!e) return '';
  if (slot === 'mag') {
    const base = WEAPONS[id] || {};
    const m = base.mag ? Math.round(base.mag * (e.magMul || 1)) : 0;
    if (e.magMul && e.magMul !== 1) return AR(m) + ' طلقة بدل ' + AR(base.mag || 0);
    return e.note || '';
  }
  return e.note || '';
}

function renderBody() {
  const root = build();
  const id = S.wid;
  const body = root.querySelector('.body');
  body.innerHTML = '';
  const cur = getAtt(id);
  for (const sl of SLOTS) {
    const opts = fits(id, sl.key);
    const sec = document.createElement('div');
    sec.className = 'sec';
    const lk = opts.length > 0 && isLocked(id, sl.key);
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.textContent = sl.label + (opts.length ? (lk ? ' — مقفول لحد مستوى ' + AR(slotReq(sl.key)) : '') : ' — مش متاح للسلاح ده');
    sec.appendChild(lb);
    const ch = document.createElement('div');
    ch.className = 'ch';
    for (const att of opts) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'o' + (cur[sl.key] === att ? ' on' : '') + (lk ? ' lock' : '');
      b.dataset.slot = sl.key;
      b.dataset.att = att;
      if (lk) b.dataset.locked = '1';
      const t1 = document.createElement('b'); t1.textContent = (lk ? '🔒 ' : '') + label(att);
      const t2 = document.createElement('span');
      t2.textContent = lk ? ('محتاج ' + AR(killsLeft(id, sl.key)) + ' قتلة') : chipNote(id, sl.key, att);
      b.appendChild(t1); b.appendChild(t2);
      b.addEventListener('click', e => {
        e.preventDefault();
        if (isLocked(id, sl.key)) return;                 // ٢٨٦: مقفول — الضغط مابيعملش حاجة
        const now = getAtt(id);
        set(id, sl.key, now[sl.key] === att ? null : att); // الضغط تاني بيشيل الملحق
      });
      ch.appendChild(b);
    }
    if (!opts.length) {
      const d = document.createElement('div');
      d.style.cssText = 'font-size:12px;opacity:.5';
      d.textContent = 'السلاح ده مالوش مكان للملحق ده';
      ch.appendChild(d);
    }
    sec.appendChild(ch);
    body.appendChild(sec);
  }
  paintFooter();
}

function paintFooter() {
  const root = build();
  const e = effects(S.wid);
  const parts = [];
  if (e.mag) parts.push('المخزن من <b>' + AR(e.baseMag) + '</b> لـ <b>' + AR(e.magNow) + '</b>');
  if (e.mag && e.reloadNow !== e.baseReload) parts.push('التلقيم من <b>' + AR(e.baseReload) + '</b> لـ <b>' + AR(e.reloadNow) + ' ث</b>');
  if (e.optic) parts.push('العدسة <b>' + label(e.optic) + '</b>');
  if (e.muzzle) parts.push('الفوهة <b>' + label(e.muzzle) + '</b>' + (e.suppressed ? ' — صوت مكتوم' : ''));
  if (e.grip) parts.push('المقبض <b>' + label(e.grip) + '</b>');
  if (e.stock) parts.push('الأخمص <b>' + label(e.stock) + '</b>');
  if (e.laser) parts.push('<b>' + label(e.laser) + '</b>');
  const mo = e.mods;
  const pct = (v) => AR(Math.round(Math.abs(1 - v) * 100));
  if (mo.recoil < 1) parts.push('الارتداد أقل <b>' + pct(mo.recoil) + '٪</b>');
  if (mo.recoil > 1) parts.push('الارتداد أكتر <b>' + pct(mo.recoil) + '٪</b>');
  if (mo.spreadH < 1 || mo.spreadV < 1) parts.push('الانتشار أقل <b>' + pct(Math.min(mo.spreadH, mo.spreadV)) + '٪</b>');
  if (mo.recover > 1) parts.push('رجوع السلاح أسرع <b>' + pct(mo.recover) + '٪</b>');
  if (!parts.length) parts.push('مفيش ملحقات مركّبة — السلاح على حالته الأصلية');
  root.querySelector('.ft').innerHTML = parts.map(x => '<div>' + x + '</div>').join('');
}

function paintHeader() {
  const root = build();
  root.querySelector('.ttl').textContent = 'الملحقات';
  root.querySelector('.sub').textContent = nameOf(S.wid);
}

// ---------- الواجهة ----------
function open(id) {
  const root = build();
  const wid = id || currentWeaponId();
  if (!wid || !WEAPONS[wid]) return false;
  S.wid = wid;
  paintHeader();
  renderBody();
  root.classList.add('on');
  S.open = true;
  return true;
}
function close() { if (S.el) S.el.classList.remove('on'); S.open = false; return true; }
function isOpen() { return S.open; }

function set(id, slot, att) {
  if (!id || !WEAPONS[id]) return false;
  if (att && SLOTS.every(s => s.key !== slot)) return false;
  if (att && isLocked(id, slot)) return false;      // ٢٨٦: مقفول لحد ما السلاح يوصل المستوى
  const cur = S.saved[id] || (S.saved[id] = {});
  if (att) cur[slot] = att; else delete cur[slot];
  persist();
  if (id === (W && W.id)) {
    applyDef(id, true);
    if (slot === 'optic') patchOptic(id, effects(id).engineOptic);
    if (slot === 'muzzle') ensureFlash();
  } else if (slot === 'optic') {
    patchOptic(id, effects(id).engineOptic);
  }
  if (slot === 'light') applyLight(id);
  if (S.open && S.wid === id) renderBody();
  return true;
}

function currentWeaponId() {
  try {
    if (window.__LOADOUT && typeof window.__LOADOUT.weapon === 'function') {
      const w = window.__LOADOUT.weapon();
      if (w && WEAPONS[w]) return w;
    }
  } catch (e) {}
  try {
    const j = JSON.parse(localStorage.getItem('maydan_loadout_v1') || '{}');
    if (j && j.weapon && WEAPONS[j.weapon]) return j.weapon;
  } catch (e) {}
  if (W && W.id && WEAPONS[W.id]) return W.id;
  return null;
}

// ---------- زرار جوه شاشة الأسلحة (#lo) ----------
function injectEntry() {
  const lo = document.getElementById('lo');
  if (!lo || lo.querySelector('#att-entry')) return;
  const ft = lo.querySelector('.ft') || lo.querySelector('.hd');
  if (!ft) return;
  const b = document.createElement('button');
  b.id = 'att-entry';
  b.type = 'button';
  b.textContent = 'الملحقات';
  b.style.cssText = 'min-height:48px;padding:0 16px;border-radius:14px;border:1px solid #ffffff33;' +
    'background:#ffffff14;color:#fff;font-family:inherit;font-size:14px;touch-action:manipulation;flex:0 0 auto';
  b.addEventListener('click', e => { e.preventDefault(); open(); });
  const go = ft.querySelector('.go');
  if (go) ft.insertBefore(b, go); else ft.appendChild(b);
}
function watchLoadout() {
  if (S.mo || typeof MutationObserver === 'undefined' || !document.body) return;
  S.mo = new MutationObserver(() => { if (document.getElementById('lo')) injectEntry(); });
  S.mo.observe(document.body, { childList: true, subtree: true });
}

// ---------- الوحدة ----------
const api = {
  init(ctx) {
    S.ctx = ctx || null;
    publishHooks();
    try { ensureLight(); } catch (e) {}      // تسخين الـSpotLight بدري: أول توليع مالوش هزة
    loadSaved();
    loadLaserOn();
    loadManifest();
    if (document.body) { build(); watchLoadout(); }
    on(EV.WEAPON_SWITCH, d => { if (d && d.id) { S.lastId = null; sync(performance.now()); } });
    if (typeof window !== 'undefined') {
      window.__ATTACH = {
        open, close, isOpen, set, get: getAtt, effects, isSuppressed: (id) => effects(id || (W && W.id)).suppressed,
        flash: () => (S.flash ? { visible: S.flash.visible, scale: S.flash.scale.x, childOfModel: S.flash.parent === (W && W.model) } : null),
        mods: (id) => mods(id),
        ecoLevel, isLocked, killsLeft, slotReq,
        light: () => (LIGHT ? { visible: !!LIGHT.visible, on: LIGHT.intensity > 0, intensity: LIGHT.intensity, spots: countSpots() } : null),
        setLight: (id) => applyLight(id),
        laserOn, setLaserOn, toggleLaserOn,
        state: () => ({ open: S.open, wid: S.wid, saved: S.saved, defMag: W && W.def ? W.def.mag : null }),
      };
    }
  },
  update(dt, now) { sync(typeof now === 'number' ? now : performance.now()); },
  open, close, isOpen, set,
  get: getAtt,
  effects, mods,
  isSuppressed: (id) => effects(id || (W && W.id)).suppressed,
  light: () => (LIGHT ? { visible: !!LIGHT.visible, on: LIGHT.intensity > 0, intensity: LIGHT.intensity, spots: countSpots() } : null),
  setLight: (id) => applyLight(id),
  laserOn, setLaserOn, toggleLaserOn,
};
register('attach', api);
