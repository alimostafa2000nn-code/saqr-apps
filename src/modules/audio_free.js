// audio_free.js — مشغّل أصوات الأصول المجانية المرخّصة (CC0 / CC BY).
// الملفات كلها في www/assets/free/audio/ والرخص في ASSETS_LICENSE.md في جذر الريبو.
//
// وحدة مستقلة تمامًا: مفيش import من أي ملف تاني، ومفيش تعديل على أي ملف.
// بتشتغل من غير أي حاجة من اللعبة: نادِ shot() / ui() وخلاص.
//
//   import { shot, ui } from './modules/audio_free.js';
//   shot('m416');        // ضربة بندقية هجومية
//   shot('awm');         // قناصة
//   ui('click');         // كليك واجهة
//
// المسار الأساسي نسبي لصفحة اللعبة (www/index.html) فبيوصل لـ www/assets/free/audio/.

const BASE = 'assets/free/audio/';

// نوع السلاح -> ملفاته. اللي عنده أكتر من ملف بيتاخد عشوائي كل ضربة.
const WEAPON_SOUNDS = {
  ar: ['wpn_ar_shot_1.ogg', 'wpn_ar_shot_2.ogg'],
  sniper: ['wpn_sniper_shot_1.ogg', 'wpn_sniper_shot_2.ogg'],
  smg: ['wpn_smg_shot_1.ogg', 'wpn_smg_shot_2.ogg'],
  shotgun: ['wpn_shotgun_shot_1.ogg', 'wpn_shotgun_shot_1.ogg'],
  pistol: ['wpn_pistol_shot_1.ogg', 'wpn_pistol_shot_2.ogg', 'wpn_pistol_shot_3.ogg'],
  lmg: ['wpn_lmg_shot.ogg'],
};

const UI_SOUNDS = {
  click: ['ui_click_1.ogg', 'ui_click_2.ogg', 'ui_click_3.ogg'],
  select: ['ui_select.ogg'],
  open: ['ui_open.ogg'],
  close: ['ui_close.ogg'],
  notify: ['ui_notify.ogg'],
  error: ['ui_error.ogg'],
  toggle: ['ui_toggle.ogg'],
};

const RELOAD_SOUNDS = {
  rifle: 'wpn_reload_rifle.ogg',
  generic: 'wpn_reload_generic.ogg',
  shotgun: 'wpn_shotgun_cock.ogg',
};

const STEP_SOUNDS = ['step_sand_1.ogg', 'step_sand_2.ogg', 'step_sand_3.ogg',
                     'step_sand_4.ogg', 'step_sand_5.ogg', 'step_sand_6.ogg'];

const HIT_SOUNDS = ['sfx_hit_1.ogg', 'sfx_hit_2.ogg', 'sfx_hit_3.ogg', 'sfx_hit_4.ogg'];
const EXPLOSION_SOUNDS = ['sfx_explosion.mp3'];

// أصوات الجو — بتتشغّل loop، مش جزء من الـpool.
const AMBIENCE_SOUNDS = {
  wind: 'amb_wind_desert.ogg',
  night: 'amb_night_insects.ogg',
  day: 'amb_nature_day.ogg',
};

// أصوات مفردة زيادة.
const EXTRA_SOUNDS = {
  /* ٩٤٩: كسر الدرع — عينة مولّدة عندنا (٠٫٤٢ث: كراك معدني + رنين قصير)،
     مش أصل خارجي فمفيش رخصة تتحط في ASSETS_LICENSE.md. */
  armorbreak: 'sfx_armor_break.ogg',
  death: 'sfx_death_1.ogg',
  pain: 'sfx_pain_1.ogg',
  roundstart: 'sfx_round_start.ogg',
  dooropen: 'door_open.ogg',
  doorclose: 'door_close.ogg',
};

// كل معرّفات الأسلحة اللي في www/assets/data/wpn_specs.json -> نوع الصوت.
const WEAPON_CATEGORY = {
  rifle: 'ar', m416: 'ar', m762: 'ar', scar_l: 'ar', qbz: 'ar', m16a4: 'ar', groza: 'ar', aug: 'ar',
  smg: 'smg', ump45: 'smg', uzi: 'smg', vector: 'smg', tommy: 'smg', pp19: 'smg',
  shotgun: 'shotgun', s686: 'shotgun', sawed_off: 'shotgun',
  sniper: 'sniper', kar98k: 'sniper', m24: 'sniper', awm: 'sniper', sks: 'sniper',
  mini14: 'sniper', mk14: 'sniper',
  lmg: 'lmg', dp28: 'lmg', m249: 'lmg',
  pistol: 'pistol', deagle: 'pistol', p92: 'pistol', p1911: 'pistol', r1895: 'pistol',
  knife: null, grenade: null, // مفيش صوت ضرب ليهم
};

// لو حد نادى باسم تاني (إنجليزي عام) نلاقي النوع بالكلمات المفتاحية.
const KEYWORD_CATEGORY = [
  [/machine\s*-?\s*gun|\blmg\b|\bmg\b|m249|dp28|pkm/i, 'lmg'],
  [/sniper|\bawm\b|kar98|\bm24\b|\bdmr\b|marksman|bolt/i, 'sniper'],
  [/shotgun|shottie|pump|s686|mossberg/i, 'shotgun'],
  [/smg|submachine|\buzi\b|ump|vector|pp19|tommy/i, 'smg'],
  [/pistol|handgun|glock|deagle|p92|p1911|r1895|revolver/i, 'pistol'],
  [/rifle|assault|\bar\b|akm|\bm4\b|m416|m762|scar|qbz|m16|groza|aug/i, 'ar'],
];

// ---------------------------------------------------------------------------

const POOL_SIZE = 4;            // كام نسخة من نفس الملف نشغّلها في نفس الوقت
const pools = new Map();        // file -> { list: Audio[], i: 0 }
const lastVariant = new Map();  // category -> آخر ملف اتشغّل

let basePath = BASE;
let volume = 0.9;
let muted = false;
let unlocked = false;
/* ٩٤٣: كان هنا AudioContext بيتعمل في unlockAudio وبيتشغل عليه بافر صامت واحد بس —
   وكل التشغيل الفعلي في الملف ده HTMLAudioElement. على أندرويد السياق التاني ده كان
   بياخد ستريم إضافي جنب سياق audio.js (ومعاهوش أي فايدة)، فاتشال خلاص. */
let blockedRetry = [];      // طلبات اترفضت بـNotAllowedError ومستنية لمسة
const warned = new Set();

function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function url(file) {
  /* ٩٥١: الصوت من حزمة free كـblob محلي — بدل طلب شبكة لكل ملف (كانت ١٥٦ طلب في الماتش). */
  try {
    if (basePath === BASE && typeof URL !== 'undefined' && URL.createObjectURL
      && typeof window !== 'undefined' && window.__AUDIO_PACK_BLOB) {
      const b = window.__AUDIO_PACK_BLOB('free:' + file);
      if (b) return b;
    }
  } catch (e) { /* ignore */ }
  return basePath + file;
}

function makePool(file) {
  const list = [];
  for (let i = 0; i < POOL_SIZE; i++) {
    const a = new window.Audio(url(file));
    a.preload = 'auto';
    // الصوت لازم يبان طبيعي لما نغيّر سرعته (مش time-stretch)
    if ('preservesPitch' in a) a.preservesPitch = false;
    else if ('mozPreservesPitch' in a) a.mozPreservesPitch = false;
    else if ('webkitPreservesPitch' in a) a.webkitPreservesPitch = false;
    list.push(a);
  }
  return { list, i: 0 };
}

function getPool(file) {
  let p = pools.get(file);
  if (!p) { p = makePool(file); pools.set(file, p); }
  return p;
}

// بياخد نسخة فاضية من الـpool عشان الضربات المتتابعة ما تقطعش بعض.
function play(file, { vol = 1, rate = 1 } = {}) {
  if (!isBrowser() || muted) return false;
  let pool;
  try { pool = getPool(file); } catch (e) { return false; }

  // دوّر على نسخة مش شغالة، وإلا خد اللي بعدها (أقدم واحدة)
  let audio = null;
  for (let k = 0; k < pool.list.length; k++) {
    const cand = pool.list[(pool.i + k) % pool.list.length];
    if (cand.paused || cand.ended) { audio = cand; pool.i = (pool.i + k + 1) % pool.list.length; break; }
  }
  if (!audio) {
    audio = pool.list[pool.i];
    pool.i = (pool.i + 1) % pool.list.length;
  }

  try {
    audio.volume = Math.max(0, Math.min(1, volume * vol));
    audio.playbackRate = rate;
    audio.currentTime = 0;
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch((err) => {
      const name = (err && err.name) || '';
      if (name === 'NotAllowedError') {
        // سياسة المتصفح منعت التشغيل من غير لمسة: نحفظه ونجربه على أول لمسة
        if (blockedRetry.length < 6) blockedRetry.push({ file, opts: { vol, rate } });
        if (!warned.has('blocked:' + file)) { warned.add('blocked:' + file); console.warn('[audio_free] المتصفح منع التشغيل لحد لمسة:', file); }
      } else if (!warned.has(file)) { warned.add(file); console.warn('[audio_free] مش قادر يشغّل', file, err); }
    });
  } catch (e) {
    if (!warned.has(file)) { warned.add(file); console.warn('[audio_free] مش قادر يشغّل', file, e); }
    return false;
  }
  return true;
}

function pickVariant(category, list) {
  if (!list || !list.length) return null;
  if (list.length === 1) return list[0];
  const last = lastVariant.get(category);
  let file = list[Math.floor(Math.random() * list.length)];
  if (file === last && list.length > 1) {
    const i = list.indexOf(file);
    file = list[(i + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length];
  }
  lastVariant.set(category, file);
  return file;
}

function categoryOf(weaponId) {
  if (!weaponId) return null;
  const id = String(weaponId).toLowerCase().trim();
  if (Object.prototype.hasOwnProperty.call(WEAPON_CATEGORY, id)) return WEAPON_CATEGORY[id];
  if (Object.prototype.hasOwnProperty.call(WEAPON_SOUNDS, id)) return id;
  for (const [re, cat] of KEYWORD_CATEGORY) if (re.test(id)) return cat;
  return null;
}

// ---------------------------------------------------------------------------
// الواجهة العامة

/**
 * ضربة سلاح. بيختار الملف حسب نوع السلاح ويعمل random بين النسخ المتاحة.
 * @param {string} weaponId معرّف السلاح (rifle / m416 / awm / m249 / pistol ...)
 * @param {{volume?: number, rate?: number}} [opts]
 * @returns {boolean} true لو اشتغل
 */
export function shot(weaponId, opts = {}) {
  const cat = categoryOf(weaponId);
  if (!cat) return false;
  const file = pickVariant(cat, WEAPON_SOUNDS[cat]);
  if (!file) return false;
  const rate = opts.rate != null ? opts.rate : 0.97 + Math.random() * 0.06;
  return play(file, { vol: opts.volume != null ? opts.volume : 1, rate });
}

/**
 * صوت واجهة: click / select / open / close / notify / error / toggle.
 * @param {string} name
 * @param {{volume?: number, rate?: number}} [opts]
 */
export function ui(name, opts = {}) {
  const key = String(name || 'click').toLowerCase().trim();
  const list = UI_SOUNDS[key];
  if (!list) return false;
  const file = pickVariant('ui:' + key, list);
  return play(file, { vol: opts.volume != null ? opts.volume : 0.75, rate: opts.rate != null ? opts.rate : 1 });
}

/**
 * صوت تلقيم. kind: rifle | generic | shotgun (أو معرّف سلاح والنوع بيتحدد منه).
 */
export function reload(weaponIdOrKind, opts = {}) {
  const key = String(weaponIdOrKind || 'generic').toLowerCase();
  let kind = 'generic';
  if (RELOAD_SOUNDS[key]) kind = key;
  else if (key === 'shotgun' || key === 's686' || key === 'sawed_off') kind = 'shotgun';
  else if (categoryOf(key) === 'ar' || categoryOf(key) === 'smg' || categoryOf(key) === 'lmg' || categoryOf(key) === 'sniper') kind = 'rifle';
  return play(RELOAD_SOUNDS[kind], { vol: opts.volume != null ? opts.volume : 0.8, rate: opts.rate != null ? opts.rate : 1 });
}

/** خطوة على الرمل. */
export function footstep(opts = {}) {
  const file = STEP_SOUNDS[Math.floor(Math.random() * STEP_SOUNDS.length)];
  return play(file, { vol: opts.volume != null ? opts.volume : 0.5, rate: opts.rate != null ? opts.rate : 0.95 + Math.random() * 0.1 });
}

/** صوت إصابة. */
export function hit(opts = {}) {
  const file = HIT_SOUNDS[Math.floor(Math.random() * HIT_SOUNDS.length)];
  return play(file, { vol: opts.volume != null ? opts.volume : 0.8, rate: opts.rate != null ? opts.rate : 1 });
}

/** انفجار. */
export function explosion(opts = {}) {
  const file = EXPLOSION_SOUNDS[0];
  return play(file, { vol: opts.volume != null ? opts.volume : 1, rate: opts.rate != null ? opts.rate : 1 });
}

/** صوت مفرد بالاسم: death | pain | roundStart | doorOpen | doorClose. */
export function oneShot(name, opts = {}) {
  const file = EXTRA_SOUNDS[String(name || '').toLowerCase().replace(/[_-]/g, '')];
  if (!file) return false;
  return play(file, { vol: opts.volume != null ? opts.volume : 0.9, rate: opts.rate != null ? opts.rate : 1 });
}

/** موت. */
export function death(opts = {}) { return oneShot('death', opts); }

/** إصابة/تألم. */
export function pain(opts = {}) { return oneShot('pain', opts); }

/** تحذير بداية الجولة. */
export function roundStart(opts = {}) { return oneShot('roundStart', opts); }

/** كسر الدرع (٠٫٤٢ث). combat بينده وقت ما الدرع يخلص. */
export function armorBreak(opts = {}) { return oneShot('armorBreak', opts); }

/** باب: 'open' أو 'close'. */
export function door(kind = 'open', opts = {}) {
  return oneShot(String(kind).toLowerCase() === 'close' ? 'doorClose' : 'doorOpen', opts);
}

// --- أصوات الجو (loop) ---
let ambEl = null;
let ambName = null;
let ambTimer = null;

/**
 * يشغّل صوت جو looping: 'wind' (ريح صحرا) | 'night' (حشرات) | 'day' (طيور بعيدة).
 * بينادي stopAmbience تلقائيًا لو فيه صوت شغّال.
 */
export function ambience(name, opts = {}) {
  const key = String(name || 'wind').toLowerCase();
  const file = AMBIENCE_SOUNDS[key];
  if (!file || !isBrowser()) return false;
  const target = Math.max(0, Math.min(1, (opts.volume != null ? opts.volume : 0.35) * volume));
  if (ambName === key && ambEl && !ambEl.paused) { ambEl.volume = target; return true; }
  stopAmbience(0);
  let a;
  try { a = new window.Audio(url(file)); } catch (e) { return false; }
  a.loop = true;
  a.preload = 'auto';
  a.volume = 0;
  ambEl = a;
  ambName = key;
  const p = a.play();
  if (p && typeof p.catch === 'function') p.catch(() => {});
  if (ambTimer) clearInterval(ambTimer);
  ambTimer = setInterval(() => {
    if (!ambEl) { clearInterval(ambTimer); ambTimer = null; return; }
    ambEl.volume = Math.min(target, ambEl.volume + Math.max(0.01, target / 25));
    if (ambEl.volume >= target) { clearInterval(ambTimer); ambTimer = null; }
  }, 60);
  return true;
}

/** يوقف صوت الجو بتلاشي (fadeMs = 0 يوقف فورًا). */
export function stopAmbience(fadeMs = 600) {
  if (!ambEl) return false;
  const a = ambEl;
  ambEl = null;
  ambName = null;
  if (ambTimer) { clearInterval(ambTimer); ambTimer = null; }
  if (!fadeMs) { try { a.pause(); a.currentTime = 0; } catch (e) {} return true; }
  const step = Math.max(0.01, a.volume / Math.max(1, fadeMs / 60));
  const t = setInterval(() => {
    a.volume = Math.max(0, a.volume - step);
    if (a.volume <= 0) { clearInterval(t); try { a.pause(); a.currentTime = 0; } catch (e) {} }
  }, 60);
  return true;
}

/** اسم صوت الجو الشغّال حاليًا أو null. */
export function currentAmbience() { return ambName; }

/** يفتح الصوت بعد أول لمسة على الشاشة. بينشغّل لوحده من أول لمسة، بس ينفع تناديه يدوي. */
export function unlockAudio() {
  if (!isBrowser()) return false;
  // فك القفل هنا = تشغيل عنصر صامت واحد (iOS/أندرويد بيفتحوا قناة الميديا بالحركة دي)
  if (!unlocked) {
    try {
      const a = new window.Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=');
      a.volume = 0; const pr = a.play(); if (pr && pr.catch) pr.catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (unlocked) { retryBlocked(); return true; }
  unlocked = true;
  detachUnlock();
  preload();
  retryBlocked();
  return true;
}

/* ٩٤٣: play() كان بيبلع NotAllowedError (سياسة المتصفح) — صوت مش بيطلع ومحدش عارف.
   بقى بيتسجل، والطلب بيتحفظ ويتعاد على أول لمسة. */
function retryBlocked() {
  if (!blockedRetry.length) return 0;
  const q = blockedRetry.splice(0, blockedRetry.length);
  for (const it of q) { try { play(it.file, it.opts); } catch (e) { /* ignore */ } }
  return q.length;
}
export function blockedCount() { return blockedRetry.length; }
export function lastBlocked() { return blockedRetry.slice(-3).map(b => b.file); }

/** هل الصوت اتفكّ؟ */
export function isUnlocked() { return unlocked; }

const GESTURES = ['pointerdown', 'touchstart', 'touchend', 'mousedown', 'keydown', 'click'];
function detachUnlock() {
  if (!isBrowser()) return;
  for (const ev of GESTURES) document.removeEventListener(ev, unlockAudio, true);
}
if (isBrowser()) {
  for (const ev of GESTURES) document.addEventListener(ev, unlockAudio, { passive: true, capture: true });
}

/** يحمّل كل الأصوات في الـpool مقدّمًا (بعد unlockAudio). */
export function preload() {
  if (!isBrowser()) return 0;
  let n = 0;
  const all = new Set();
  for (const list of Object.values(WEAPON_SOUNDS)) list.forEach(f => all.add(f));
  for (const list of Object.values(UI_SOUNDS)) list.forEach(f => all.add(f));
  Object.values(RELOAD_SOUNDS).forEach(f => all.add(f));
  STEP_SOUNDS.forEach(f => all.add(f));
  HIT_SOUNDS.forEach(f => all.add(f));
  EXPLOSION_SOUNDS.forEach(f => all.add(f));
  Object.values(EXTRA_SOUNDS).forEach(f => all.add(f));
  for (const f of all) { getPool(f); n++; }
  return n;
}

/** مستوى الصوت العام 0..1. */
export function setVolume(v) {
  volume = Math.max(0, Math.min(1, Number(v) || 0));
  for (const pool of pools.values()) {
    for (const a of pool.list) a.volume = volume;
  }
}

export function getVolume() { return volume; }

export function setMuted(m) { muted = !!m; }

export function isMuted() { return muted; }

/** يوقف كل الأصوات الشغالة. */
export function stopAll() {
  for (const pool of pools.values()) {
    for (const a of pool.list) { try { a.pause(); a.currentTime = 0; } catch (e) {} }
  }
}

/** لو حبيت تحط المسار من مكان تاني (افتراضيًا assets/free/audio/). */
export function setBasePath(p) {
  basePath = String(p || BASE);
  pools.clear();
  lastVariant.clear();
}

/** نوع الصوت لسلاح معيّن، للتشخيص. */
export function categoryFor(weaponId) { return categoryOf(weaponId); }

export const files = { WEAPON_SOUNDS, UI_SOUNDS, RELOAD_SOUNDS, STEP_SOUNDS, HIT_SOUNDS, EXPLOSION_SOUNDS, AMBIENCE_SOUNDS, EXTRA_SOUNDS, WEAPON_CATEGORY };

export default { shot, ui, reload, footstep, hit, explosion, oneShot, death, pain, roundStart, door,
  ambience, stopAmbience, currentAmbience, unlockAudio, preload, setVolume, setMuted, stopAll };
