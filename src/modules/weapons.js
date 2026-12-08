// weapons.js — حالة السلاح: خانتين، مخزن لكل سلاح، تعمير، معدل نار، تبديل.
// مبتعرفش حاجة عن المشهد أو الكاميرا: بترجّع الأحداث، وmain.js بيرسم الموديل.
import { register, EV, emit, on, get } from '../shared.js';
import { build as buildWpnMesh, setAliases as setWpnAliases, preload as preloadWpnMeshes } from './wpnmesh.js';
// شكل السلاح (ميش إجرائي) — مستخدم من البوتات ولوحة السلاح، ومنشور للتصوير
 export const meshFor = buildWpnMesh;

import { WEAPONS, SPEC, LOOT_T } from '../data.js';
import STR from '../../www/assets/i18n/strings_weapons.json' with { type: 'json' };
import { t } from '../strings.js';

export const W = {
  id: null, def: null, mag: 0, slots: [null, null], mags: [0, 0], slot: 0,
  reloading: 0, reloadEnd: 0, reloadDur: 0, next: 0, reserve: {}, model: null, prim: null, token: 0,
  drawEnd: 0, drawDur: 0,
};

let D = {};
export function setup(deps) { D = deps || {}; }
const hud = () => D.hud && D.hud();
const say = (m, ms) => D.toast && D.toast(m, ms);
const sfx = () => D.sfx || {};

export function giveAmmo(tp, n) { if (!tp) return; W.reserve[tp] = (W.reserve[tp] || 0) + n; }

export function takeWeapon(id) {
  let i = W.slots.indexOf(null);
  if (i < 0) { i = W.slot; const old = W.slots[i]; if (old && D.dropWeapon) D.dropWeapon(old); }
  W.slots[i] = id;
  W.mags[i] = (WEAPONS[id] || { mag: 30 }).mag;
  return equip(i, true);
}

// ٨٩٥ / ٦٣: وقت طلوع السلاح من الشنطة. البندقية أبطأ من المسدس والقناصة أبطأ من الاتنين —
// الإحساس بالوزن بييجي من الفرق ده، مش من الأنيميشن.
const DRAW = { pistol: 0.32, smg: 0.48, ar: 0.62, shotgun: 0.78, sniper: 0.95, lmg: 1.05, melee: 0.30, throwable: 0.35 };
export function drawTime(id) {
  const d = WEAPONS[id];
  if (!d) return DRAW.ar;
  if (typeof d.draw === 'number') return d.draw;
  return DRAW[d.cat] != null ? DRAW[d.cat] : DRAW.ar;
}

export async function equip(i) {
  if (!W.slots[i]) return;
  if (i !== W.slot) { W.mags[W.slot] = W.mag; W.reloading = 0; }
  W.slot = i;
  const id = W.slots[i];
  if (D.setModel) await D.setModel(id);
  if (W.slots[W.slot] !== id) return;            // اتبدّل تاني وهو بيتحمّل
  W.mag = W.mags[i];
  // السلاح لسه طالع من الشنطة: main.js بيسأل W.next قبل أي طلقة، فبنحجز المدة هنا
  // من غير ما نلمس main.js. المسدس بيطلع أسرع من القناصة بفارق محسوس.
  const dt = drawTime(id);
  W.drawDur = dt;
  W.drawEnd = performance.now() + dt * 1000;
  if (W.next < W.drawEnd) W.next = W.drawEnd;
  hud();
  sfx().swap && sfx().swap(id);
  say((WEAPONS[id] || { ar: id }).ar);
  emit(EV.WEAPON_SWITCH, { id, slot: i });
}

export function switchSlot() {
  const o = 1 - W.slot;
  if (W.slots[o]) return equip(o);
  say(t('slot_empty'));
}

// ٦٣: وقت التلقيم. المخزن الفاضي بياخد وقت أطول (سحبة زناد زيادة) وله صوته،
// وده اللي بيدّي إحساس إن اللي في إيدك سلاح مختلف مش رقم في جدول.
export function reloadTime(def, mag) {
  if (!def) return 0;
  const extra = (mag === 0) ? (def.reloadEmpty || 0.45) : 0;
  return +(def.reload + extra).toFixed(3);
}

export function reload() {
  if (!W.def || W.reloading) return;
  const a = W.def.ammo; if (!a) return;
  if (W.mag >= W.def.mag) return;
  if ((W.reserve[a] || 0) <= 0) { say(t('hud_no_ammo')); return; }
  const empty = W.mag === 0;
  sfx().reload && sfx().reload(W.id, false, (empty && W.def.soundReloadEmpty) || W.def.soundReload || null);
  W.reloading = 1; W.reloadDur = reloadTime(W.def, W.mag);
  W.reloadEnd = performance.now() + W.reloadDur * 1000;
  say(t('hud_reload'));
  emit(EV.RELOAD_START, { id: W.id, dur: W.reloadDur, empty });
}

export function finishReload() {
  const a = W.def.ammo, need = W.def.mag - W.mag, have = W.reserve[a] || 0, take = Math.min(need, have);
  W.mag += take; W.reserve[a] = have - take; W.reloading = 0;
  hud();
  emit(EV.RELOAD_END, { id: W.id, mag: W.mag });
}

export function tick(now) { if (W.reloading && now >= W.reloadEnd) { if (W.def && W.def.shell) finishReloadShell(); else finishReload(); } }
export function canFire(now) { return !!W.def && !W.reloading && W.mag > 0 && now >= W.next; }
export function consume(now) { W.next = now + 60000 / W.def.rpm; W.mag--; }


// =====================================================================
// تنويع الأسلحة + أنماط الرمي + وزن السلاح   (اقتراحات ٣٦٥–٩٠٠)
// ---------------------------------------------------------------------
// الأرقام هنا مش في data.js لأن data.js مش ملفي (بيتعدل من المهندس الرئيسي)،
// فالوحدة بتسجّل الأسلحة الجديدة في WEAPONS وقت التحميل وبتضيفها لجداول اللوت.
// كل سلاح جديد ليه: أرقام، نمط رمي، وزن، وقاعدة تركيب ملحقات (cat/rail).
// مفيش موديلات 3D جديدة في الريبو: الموديل بياخده من سلاح موجود (MANIFEST_ALIAS).
// =====================================================================

export const EXTRA = {
  // id        الاسم        ذخيرة   ضرر  rpm   مخزن تلقيم آلي  tier وزن
  famas:    { ar:'FAMAS',   ammo:'5.56', dmg:39, rpm:900, mag:25, reload:2.3, auto:true,  tier:3, weight:0.08, cat:'ar', rail:'picatinny', modes:['auto','burst3'], burst:3 },
  g36c:     { ar:'G36C',    ammo:'5.56', dmg:40, rpm:700, mag:30, reload:2.2, auto:true,  tier:2, weight:0.08, cat:'ar', rail:'picatinny' },
  p90:      { ar:'P90',     ammo:'57',   dmg:32, rpm:950, mag:50, reload:2.6, auto:true,  tier:3, weight:0.04, cat:'smg', rail:'picatinny' },
  mp5k:     { ar:'MP5K',    ammo:'9mm',  dmg:30, rpm:800, mag:30, reload:1.8, auto:true,  tier:2, weight:0.03, cat:'smg', rail:'picatinny' },
  s12k:     { ar:'S12K',    ammo:'12g',  dmg:22, rpm:240, mag:5,  reload:2.9, auto:true,  pellets:8, tier:2, weight:0.09, cat:'shotgun', rail:'none' },
  s1897:    { ar:'S1897',   ammo:'12g',  dmg:26, rpm:90,  mag:5,  reload:3.0, auto:false, pellets:9, tier:1, weight:0.09, cat:'shotgun', rail:'none', shell:0.55 },
  o12:      { ar:'O12',     ammo:'12g',  dmg:25, rpm:200, mag:6,  reload:3.4, auto:true,  pellets:9, tier:3, weight:0.11, cat:'shotgun', rail:'none' },
  dbs:      { ar:'DBS',     ammo:'12g',  dmg:24, rpm:260, mag:2,  reload:2.4, auto:true,  pellets:9, tier:3, weight:0.09, cat:'shotgun', rail:'none' },
  mosin:    { ar:'Mosin',   ammo:'7.62', dmg:88, rpm:40,  mag:5,  reload:3.6, auto:false, tier:2, weight:0.14, cat:'sniper', rail:'bolt_scope' },
  win94:    { ar:'Win94',   ammo:'45',   dmg:62, rpm:90,  mag:7,  reload:3.2, auto:false, tier:1, weight:0.12, cat:'sniper', rail:'none' },
  vss:      { ar:'VSS',     ammo:'9mm',  dmg:62, rpm:300, mag:10, reload:2.6, auto:false, tier:3, weight:0.13, cat:'sniper', rail:'picatinny', suppressed:true },
  slr:      { ar:'SLR',     ammo:'7.62', dmg:58, rpm:420, mag:10, reload:2.9, auto:false, tier:2, weight:0.13, cat:'sniper', rail:'picatinny' },
  mk47:     { ar:'Mk47',    ammo:'7.62', dmg:45, rpm:650, mag:30, reload:2.3, auto:false, tier:3, weight:0.10, cat:'ar', rail:'ak_side', modes:['burst2','single'], burst:2 },
  mg3:      { ar:'MG3',     ammo:'7.62', dmg:42, rpm:660, mag:75, reload:6.0, auto:true,  tier:3, weight:0.26, cat:'lmg', rail:'picatinny', modes:['auto','fast'], fastRpm:990 },
  lynx:     { ar:'Lynx AMR',ammo:'300',  dmg:130,rpm:35,  mag:5,  reload:4.6, auto:false, tier:3, weight:0.20, cat:'sniper', rail:'bolt_scope', antiVehicle:true },
  p18c:     { ar:'P18C',    ammo:'9mm',  dmg:24, rpm:1000,mag:17, reload:1.6, auto:true,  tier:1, weight:0.01, cat:'pistol', rail:'none' },
  skorpion: { ar:'Skorpion',ammo:'9mm',  dmg:22, rpm:900, mag:20, reload:1.7, auto:true,  tier:1, weight:0.02, cat:'pistol', rail:'none' },
  r45:      { ar:'R45',     ammo:'45',   dmg:48, rpm:320, mag:6,  reload:2.0, auto:false, tier:0, weight:0.01, cat:'pistol', rail:'none' },
  // طلب علي: «كل بنادق ببجي». AKM كان موجود في الكود (ميش + صوت + بوتات) ومش في الجدول.
  akm:      { ar:'AKM',     ammo:'7.62', dmg:47, rpm:600, mag:30, reload:2.4, auto:true,  tier:3, weight:0.10, cat:'ar',     rail:'ak_side',   modes:['auto','single'] },
  // ACE32: الـ7.62 اللي ترشّ بيها — أقل ضرر من M762 بس أسرع طلوع (0.52) وارتداد أقل
  ace32:    { ar:'ACE32',   ammo:'7.62', dmg:43, rpm:680, mag:30, reload:2.3, auto:true,  tier:3, weight:0.10, cat:'ar',     rail:'picatinny', draw:0.52, modes:['auto','single'] },
  // QBU: DMR 5.56 — أسرع من SKS (600 rpm) وأقل ضرر (55) وأخف ارتداد.
  // placeholderMesh: مفيش wpn_qbu.glb، فبيستلف شكل wpn_qbz.glb مؤقتاً.
  qbu:      { ar:'QBU',     ammo:'5.56', dmg:49, rpm:490, mag:10, reload:2.2, auto:false, tier:2, weight:0.13, cat:'sniper', rail:'picatinny', placeholderMesh:true },
};

// موديل السلاح الجديد = ميش سلاح موجود في المانيفست (مفيش أصول 3D جديدة)
export const MANIFEST_ALIAS = {
  famas:'aug', g36c:'qbz', p90:'groza', mp5k:'smg', s12k:'shotgun', s1897:'shotgun',
  o12:'sawed_off', dbs:'s686', mosin:'kar98k', win94:'m24', vss:'mk14', slr:'sks',
  mk47:'akm', mg3:'m249', lynx:'awm', p18c:'p92', skorpion:'pistol', r45:'r1895',
  akm:'akm', ace32:'m762', qbu:'qbz',
};

// فئة كل سلاح موجود (بتتحسب من الاسبيك) — بتحكم وزن السلاح وتوافق الملحقات
const WCLASS = { ar: 0.08, smg: 0.04, lmg: 0.24, sniper: 0.14, shotgun: 0.09, pistol: 0.01, melee: 0.03, throwable: 0 };

let REGISTERED = false;
export function registerWeapons() {
  // ميشات الـGLB الحقيقية: الـalias + تحميل في الخلفية (لو فشل، build بيرجع الإجرائي)
  try { setWpnAliases(MANIFEST_ALIAS); } catch (e) {}
  try { const pr = preloadWpnMeshes(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
  if (REGISTERED) return 0;
  REGISTERED = true;
  let n = 0;
  for (const id in EXTRA) {
    if (!WEAPONS[id]) { WEAPONS[id] = EXTRA[id]; n++; }
  }
  // specs للجديد: data.js بيطبق wpn_specs.json وقت تحميله — أي سلاح من EXTRA بيتدمج بعده،
  // فكان بياخد صفر specs مهما كتبت في الملف. نطبق نفس الخريطة هنا للجديد بس.
  for (const id in EXTRA) {
    const sp = SPEC[id], d = WEAPONS[id];
    if (!sp || !d) continue;
    if (sp.damage != null) d.dmg = sp.damage;
    if (sp.rpm != null) d.rpm = sp.rpm;
    if (sp.mag_size != null) d.mag = sp.mag_size;
    if (sp.reload_time != null) d.reload = sp.reload_time;
    if (sp.auto != null) d.auto = !!sp.auto;
    if (sp.headshot_mult != null) d.hs = sp.headshot_mult;
    if (sp.spread_hip != null) d.spreadHip = sp.spread_hip;
    if (sp.spread_ads != null) d.spreadAds = sp.spread_ads;
    if (sp.ads_time != null) d.adsTime = sp.ads_time;
    if (sp.range_m != null) d.range = sp.range_m;
    if (sp.falloff != null) d.falloff = sp.falloff;
    if (sp.name_en) d.nameEn = sp.name_en;
  }
  // وزن كل سلاح (٨٩٠): الجديد من تعريفه، والقديم من فئته
  for (const id in WEAPONS) {
    const w = WEAPONS[id];
    if (w.weight == null) w.weight = WCLASS[(SPEC[id] && SPEC[id].category_en) || w.cat || 'ar'] || 0.06;
    if (w.cat == null && SPEC[id]) w.cat = SPEC[id].category_en || '';
    if (w.rail == null && SPEC[id]) w.rail = SPEC[id].mount_rail || 'none';
  }
  // ٣٦٥: Mk14 بقت فردي افتراضي وبتتحول أوتوماتيك من زرار النمط
  if (WEAPONS.mk14 && !WEAPONS.mk14.modes) WEAPONS.mk14.modes = ['single', 'auto'];
  // ١٢:٣٠: أنماط النار زي ببجي لكل نوع — الباقي بياخد أنماطه من auto (آلي = آلي/فردي)
  const MODES_PUBG = {
    m16a4: ['burst3', 'single'],   // ببجي: رشقة ٣ + فردي
    m249:  ['auto'],               // مدفع رشاش: آلي بس، مفيش تبديل
    dp28:  ['auto'],
  };
  for (const _id in MODES_PUBG) {
    if (WEAPONS[_id] && !WEAPONS[_id].modes) {
      WEAPONS[_id].modes = MODES_PUBG[_id].slice();
      if (_id === 'm16a4') WEAPONS[_id].burst = 3;
    }
  }
  // ٧٢٨: AWM طلقة واحدة في المخزن
  if (WEAPONS.awm) WEAPONS.awm.mag = 1;
  // الأسلحة الجديدة بتدخل جداول اللوت على حسب tier (٠/١ عادي، ٢ نادر، ٣ ملحمي)
  if (LOOT_T) {
    for (const id in EXTRA) {
      const t = EXTRA[id].tier | 0;
      const bucket = t >= 3 ? LOOT_T.epic : t === 2 ? LOOT_T.rare : LOOT_T.common;
      if (bucket && bucket.indexOf(id) < 0) bucket.push(id);
    }
  }
  return n;
}
registerWeapons();

/* ---------------- أنماط الرمي (٣٦٥ / ٣٧٤ / ٣٨٥ / ٦٠٤ / ٦٠٥) ---------------- */
const LS = 'maydan_weapons_v1';
const MODE_AR = {
  single: STR.fm_single || 'فردي', auto: STR.fm_auto || 'أوتوماتيك',
  burst2: STR.fm_burst2 || 'رشقة ٢', burst3: STR.fm_burst3 || 'رشقة ٣',
  fast: STR.fm_fast || 'سريع',
};
const FM = { ctx: null, saved: {}, mode: null, lastId: null, firing: false, shots: 0, block: false,
  lastMag: -1, recoil: 0, prevPitch: 0, el: null, css: false };

function fmLoad() {
  try { const j = JSON.parse(localStorage.getItem(LS) || '{}'); FM.saved = (j && j.fm) || {}; }
  catch (e) { FM.saved = {}; }
}
function fmSave() { try { localStorage.setItem(LS, JSON.stringify({ v: 1, fm: FM.saved })); } catch (e) {} }

export function modesOf(id) {
  const w = WEAPONS[id || W.id] || {};
  if (w.modes && w.modes.length) return w.modes;
  // ٦٤: اللي مالوش أنماط مكتوبة بياخدها من حقيقته مش من قايمة ناقصة:
  // السلاح اللي بيضرب آلي لازم اللاعب يقدر يحوّله فردي، واللي فردي أصلاً
  // مايبقاش عنده تشيب أنماط فاضي (نمط واحد مش «أنماط»).
  if (w.auto === true) return ['auto', 'single'];
  return null;
}
export function modeOf(id) {
  const m = modesOf(id);
  if (!m) return null;
  const want = FM.saved[id || W.id];
  return m.indexOf(want) >= 0 ? want : m[0];
}
export function cycleMode() {
  const id = W.id, m = modesOf(id);
  if (!m) return null;
  const i = m.indexOf(FM.mode);
  FM.mode = m[(i + 1) % m.length];
  FM.saved[id] = FM.mode;
  fmSave();
  FM.block = false; FM.shots = 0;
  W.next = 0;
  applyModeRpm(id);
  paintModeChip();
  return FM.mode;
}
function applyModeRpm(id) {
  const w = WEAPONS[id] || {};
  if (!W.def || W.id !== id) return;
  const want = (FM.mode === 'fast' && w.fastRpm) ? w.fastRpm : w.rpm;
  if (want && W.def.rpm !== want) W.def.rpm = want;
}

function buildModeChip() {
  if (typeof document === 'undefined' || !document.body) return FM.el;
  if (FM.el && FM.el.isConnected) return FM.el;
  // ١٢:٣٢: initModes بتتنادى أكتر من مرة (initAll + إعادة تهيئة)، وكان بيطلع أكتر من
  // شيب واحد بنفس الـid — أول واحد مخفي والتاني ظاهر، فالزرار كان بيختفي عشوائي.
  try { document.querySelectorAll('#wpnfm').forEach(e => e.remove()); } catch (e) {}
  FM.el = null;
  if (!FM.css) {
    FM.css = true;
    const st = document.createElement('style');
    st.id = 'wpn-fm-css';
    st.textContent = '#wpnfm{position:fixed;right:18.5vmin;bottom:45vmin;z-index:7;display:none;direction:rtl;' +
      'align-items:center;gap:.6vmin;padding:.9vmin 1.7vmin;border-radius:12px;background:#00000070;' +
      'border:1px solid #ffffff3a;color:#fff;font:700 1.9vmin/1 system-ui,sans-serif;touch-action:manipulation;' +
      'user-select:none;-webkit-user-select:none}#wpnfm.on{display:flex}#wpnfm b{color:#d8b45a}' +
      '@media (orientation:portrait){#wpnfm{bottom:70.5vmin;right:39vmin}}';
    document.head.appendChild(st);
  }
  const d = document.createElement('div');
  d.id = 'wpnfm';
  d.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); cycleMode(); });
  document.body.appendChild(d);
  FM.el = d;
  return d;
}
function paintModeChip() {
  const el = FM.el || buildModeChip();
  if (!el) return;
  const m = modesOf(W.id);
  el.classList.toggle('on', !!m);
  if (m) el.innerHTML = (STR.fm_label || 'وضع الرمي') + ': <b>' + (MODE_AR[FM.mode] || FM.mode) + '</b>';
}

// بيتنادى كل فريم من update الوحدة (بعد ما main.js يرمي)
function fmTick(dt, now) {
  const ctx = FM.ctx, P = ctx && ctx.P;
  if (!P) return;
  // ٨٩٠: وزن السلاح اللي في الإيد بيبطّأ الحركة
  const held = (W.slots && W.slots[W.slot]) || W.id;
  const wt = (WEAPONS[held] || WEAPONS[W.id] || {}).weight || 0;
  P.speedMul = Math.max(0.7, 1 - wt);
  const id = W.id;
  if (!id || !W.def) return;
  if (id !== FM.lastId) {
    FM.lastId = id; FM.mode = modeOf(id); FM.shots = 0; FM.block = false;
    FM.recoil = 0; FM.lastMag = W.mag;
    applyModeRpm(id); paintModeChip();
  }
  applyModeRpm(id);
  // مضاعفات المرفقات (attach.js هي اللي بتعدّل الرجّة نفسها بعد الطلقة)
  let mo = null;
  try { const a = get('attach'); mo = a && a.mods ? a.mods(id) : null; } catch (e) { mo = null; }
  const firing = !!P.firing;
  // سحبة زناد جديدة = العدّاد من الأول (لازم قبل حساب الطلقة، وإلا أول طلقة بتتلغى)
  if (firing && !FM.firing) { FM.shots = 0; FM.block = false; FM.recoil = 0; }
  // طلقة جديدة = المخزن نقص
  if (FM.lastMag >= 0 && W.mag < FM.lastMag) {
    FM.shots += (FM.lastMag - W.mag);
    FM.recoil += (P.ads ? 0.006 : 0.012) * ((mo && mo.recoil) || 1);
  }
  FM.lastMag = W.mag;
  const m = modesOf(id);
  // ١٢:٣٣: الشيب كان بيترسم بس عند تغيير السلاح — لو السلاح اتحدد قبل أول tick
  // (أو الحالة اتغيّرت من غير تبديل) كان بيفضل مخفي. بنرسم لما أي حاجة في المفتاح تتغير.
  const _pk = (id || '') + '|' + (FM.mode || '') + '|' + (m ? m.join(',') : '');
  if (_pk !== FM.paintKey) { FM.paintKey = _pk; paintModeChip(); }
  if (m) {
    const limit = FM.mode === 'single' ? 1 : FM.mode === 'burst2' ? 2 : FM.mode === 'burst3' ? 3 : 0;
    if (limit && firing && FM.shots >= limit && !FM.block) { FM.block = true; W.next = now + 1e7; }
    if (FM.block && !firing) { FM.block = false; FM.shots = 0; W.next = 0; }
  }
  // ٣٨٧/٣٨٩: رجوع السلاح بعد الطلقة (المرفقات بتسرّعه)
  const rec = (mo && mo.recover) || 1;
  const pitch = P.pitch;
  if (FM.prevPitch != null && pitch < FM.prevPitch - 1e-6) FM.recoil = Math.max(0, FM.recoil - (FM.prevPitch - pitch));
  else if (!firing && FM.recoil > 1e-5) {
    const back = Math.min(FM.recoil, 0.35 * rec * dt);
    P.pitch = Math.max(-1.4, pitch - back);
    FM.recoil -= back;
  }
  FM.prevPitch = P.pitch;
  FM.firing = firing;
}

// تلقيم الشوزن طلقة طلقة (٦١٠): بدل ما نضيف المخزن كله مرة واحدة
export function finishReloadShell() {
  const d = W.def; if (!d || !d.shell) return false;
  const a = d.ammo, have = W.reserve[a] || 0;
  if (W.mag >= d.mag || have <= 0) { W.reloading = 0; hud(); return true; }
  W.mag++; W.reserve[a] = have - 1; W.reloading = 0;
  hud(); emit(EV.RELOAD_END, { id: W.id, mag: W.mag, shell: true });
  if (W.mag < d.mag && (W.reserve[a] || 0) > 0) {
    W.reloading = 1; W.reloadDur = d.shell;
    W.reloadEnd = performance.now() + d.shell * 1000;
  }
  return true;
}

export function initModes(ctx) {
  FM.ctx = ctx || {};
  fmLoad();
  if (typeof document !== 'undefined' && document.body) {
    buildModeChip();
    try { addEventListener('keydown', e => { if (e.code === 'KeyB' && !e.repeat) cycleMode(); }); } catch (e) {}
  }
  on(EV.WEAPON_SWITCH, d => { if (d && d.id) FM.lastId = null; });
  if (typeof window !== 'undefined') {
    window.__WPN = {
      defs: EXTRA, alias: MANIFEST_ALIAS, cycle: cycleMode,
      modes: id => modesOf(id), mode: () => FM.mode,
      chip: () => (FM.el ? FM.el.textContent : null),
      state: () => ({ id: W.id, mode: FM.mode, shots: FM.shots, block: FM.block, next: W.next,
        speedMul: FM.ctx && FM.ctx.P ? FM.ctx.P.speedMul : null, mag: W.mag }),
      tick: (dt, now) => fmTick(dt || 1 / 60, now || 0),
      // للبوابة/الهارنيس: حط سلاح معيّن في إيد اللاعب بعد بدء الماتش
      takeWeapon: id => takeWeapon(id),
      get: id => WEAPONS[id] || null,   // تعريف السلاح المدمج (EXTRA + data.js) للقياس
      equip: i => equip(i),
    };
  }
}

register('weapons', {
  init(ctx) { initModes(ctx); },
  // lootinv.js بينادي get('weapons').takeWeapon — كانت مش على الـMOD فالتقاط السلاح من اللوت كان بيعدي بصمت
  takeWeapon: id => takeWeapon(id),
  // setWeapon مش موجودة في الملف — takeWeapon(id) هي اللي بتحط سلاح في السلوت وتعمله equip
  setWeapon: id => takeWeapon(id),
  equip: i => equip(i),
  update(dt, now) {
    tick(typeof now === 'number' ? now : performance.now());
    fmTick(dt, typeof now === 'number' ? now : performance.now());
  },
});
