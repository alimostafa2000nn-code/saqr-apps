/* =============================================================================
   حرب صقر — squad.js | الفريق والإحياء والشات
   -----------------------------------------------------------------------------
   ملف واحد بيغطي مجموعة «الفريق والإحياء والشات» (43 اقتراح) ومجموعة الإحياء
   اللي جوه «أوضاع اللعب» (714/715/717/741-744/746-751).

   القواعد اللي اتبنى عليها (زي ملف الوحدات):
     • مفيش أي مكتبة جديدة، مفيش أي طلب نت، كل حاجة أوفلاين.
     • الوحدة بتشتغل لوحدها لو أي حاجة ناقصة (بوتات/مشهد/أوضاع).
     • مش بتعدّل أي ملف مش بتاعها: بتقرا game من shared.js وبس.
     • التخزين المحلي بمفتاح maydan_squad_v1.

   التركيب (سطر واحد في main.js، والمهندس بيضيفه):
     import './modules/squad.js';            // أول ما يتحمّل بيسجّل نفسه
   أو من modes.js (نفس فريق «أوضاع وفريق»):
     import * as squad from './squad.js'; squad.init({api});
   السطر اللي في main.js مش إلزامي لو modes.js عملت import.

   الـAPI (window.__SQ):
     state() · down() · revive() · ping(color) · chat(key) · emote(key)
     setClass(id) · callBalloon() · comeback() · code() · applyCode(str)
     squad() · cfg() · setCfg(patch) · hud() · destroy()
   ========================================================================== */
import * as THREE from 'three';
import { register, get, EV, on, emit, registry } from '../shared.js';
// أرقام لاتينية في الـHUD (قرار ٥:١٢) — AD بتاعة shared.js لسه عربية لباقي الموديولات
const AD = n => String(n);
import STR from '../../www/assets/i18n/strings_squad.json';
import * as MM from './minimap.js';

/* ------------------------------ نصوص ------------------------------ */
const FALLBACK = {
  sq_downed: 'أُصبت! بتنزف',
  sq_bleed: 'النجدة بعد',
  sq_revive: 'إحياء',
  sq_revive_hold: 'اضغط باستمرار',
  sq_revived: 'رجعت للمعركة',
  sq_bleed_out: 'خرجت من الماتش',
  sq_self: 'إنعاش ذاتي',
  sq_self_used: 'الإنعاش الذاتي اتستخدم',
  sq_chip: 'شريحة زميل',
  sq_chip_take: 'خدت شريحة {name}',
  sq_chip_tower: 'برج الشريحة',
  sq_chip_reg: 'الشريحة اتسجلت — {name} راجع بعد {n} ث',
  sq_tower_used: 'برج الإحياء اتستخدم',
  sq_tower_ready: 'برج الإحياء جاهز',
  sq_medic_near: '{name} بيحاول يحييك',
  sq_ping_enemy: 'عدو هنا',
  sq_ping_careful: 'خد بالك',
  sq_ping_move: 'اتحرك هنا',
  sq_follow_on: '{name} ماشي وراك',
  sq_follow_off: '{name} وقف مكانه',
  sq_balloon: 'نداء الإخلاء',
  sq_balloon_go: 'الطيارة جاية بعد {n} ث — اتحركوا',
  sq_balloon_bad: 'مينفعش تفتح البالون جوه مبنى أو وإنت في عربية',
  sq_balloon_done: 'الفريق اتنقل لنص الدايرة',
  sq_comeback: 'ماتش الرجوع',
  sq_comeback_go: 'اقتل الخصم في {n} ث وترجع',
  sq_comeback_win: 'رجعت للماتش',
  sq_comeback_lose: 'ماتش الرجوع خلص — خرجت',
  sq_comeback_need_mate: 'محتاج زميل عايش عشان ترجع',
  sq_zone_no: 'مينفعش إحياء برة الدايرة في المرحلة {n}',
  sq_zone_hurt: 'الإنعاش جوه الدايرة بياخد منك دم',
  sq_class_medic: 'ميديك',
  sq_class_scout: 'سكوت',
  sq_class_assault: 'مهاجم',
  sq_ability_medic: 'محطة علاج',
  sq_ability_scout: 'كشف',
  sq_ability_assault: 'درع',
  sq_ability_cd: 'الاستعداد بعد {n} ث',
  sq_squad: 'الفريق',
  sq_alone: 'لوحدك',
  sq_dead: 'ميت',
  sq_down: 'مصاب',
  sq_ok: 'تمام',
  sq_need_ammo: 'محتاج ذخيرة',
  sq_enemies: 'هنا أعداء',
  sq_cover_me: 'غطّيني',
  sq_retreat: 'انسحب',
  sq_thanks: 'شكرًا',
  sq_go: 'يلا',
  sq_emote_hi: 'تحية',
  sq_emote_go: 'اتحرك',
  sq_emote_taunt: 'استفزاز',
  sq_emote_gg: 'لعب حلو',
  sq_chat: 'شات الفريق',
  sq_chat_send: 'ابعت',
  sq_code: 'كود الإعداد',
  sq_code_copied: 'الكود اتنسخ',
  sq_code_bad: 'الكود مش مفهوم',
  sq_code_applied: 'الإعداد اتطبق',
  sq_ff_off: 'إصابة الزميل مقفولة',
  sq_roles: 'الأدوار',
  sq_role_sniper: 'قناص',
  sq_role_attacker: 'مهاجم',
  sq_role_support: 'دعم'
};
function T(k, vars) {
  let s = STR[k] != null ? STR[k] : FALLBACK[k];
  if (s == null) return k;
  if (vars) for (const v in vars) s = s.split('{' + v + '}').join(String(vars[v]));
  return s;
}

/* ------------------------------ إعدادات ------------------------------ */
const LS_KEY = 'maydan_squad_v1';
const DEFAULTS = {
  revive: true,        // 176/178: إسقاط وإحياء بدل موت فوري
  bleedSec: 45,        // 177: مؤقت النزيف
  reviveSec: 3.2,      // 178: الضغط المستمر
  selfRevive: true,    // 187/746: إنعاش ذاتي مرة واحدة
  chip: true,          // 741-744: شريحة الزميل وبرجها
  tower: true,         // 186: برج إحياء مرة واحدة
  ff: false,           // 183/529: إصابة الزميل مقفولة
  quickChat: true,     // 198
  pings: true,         // 180/200
  emotes: true,        // 199
  balloon: true,       // 750/751
  comeback: true,      // 747/748/749
  squadSize: 4,        // 175
  cls: 'assault',      // 188-191
  zoneRules: true      // 714/715/717
};
function loadCfg() {
  try {
    if (typeof localStorage === 'undefined') return Object.assign({}, DEFAULTS);
    const raw = localStorage.getItem(LS_KEY);
    const o = raw ? JSON.parse(raw) : null;
    return Object.assign({}, DEFAULTS, (o && typeof o === 'object') ? o : {});
  } catch (e) { return Object.assign({}, DEFAULTS); }
}
function saveCfg(c) {
  try { if (typeof localStorage !== 'undefined') localStorage.setItem(LS_KEY, JSON.stringify(c)); } catch (e) {}
}

/* ------------------------------ ثوابت اللعب ------------------------------ */
const CLASSES = {
  assault: { id: 'assault', name: 'sq_class_assault', hp: 125, reviveK: 1, ability: 'armor', cd: 40 },
  medic: { id: 'medic', name: 'sq_class_medic', hp: 100, reviveK: 0.75, ability: 'heal', cd: 30 },
  scout: { id: 'scout', name: 'sq_class_scout', hp: 100, reviveK: 1, ability: 'scan', cd: 35 }
};
const PING_COLORS = { enemy: '#ff3b30', careful: '#ffcc00', move: '#34c759' };   // 200
/* ألوان السكواد: كل زميل لون ثابت (نفس ترتيب modes.js) — زي ببجي */
const SQ_COLORS = ['#d8b45a', '#6ea8fe', '#69db7c', '#ffa94d'];
const QUICK = [                                                                   // 198
  { k: 'sq_enemies', t: 'هنا أعداء' },
  { k: 'sq_need_ammo', t: 'محتاج ذخيرة' },
  { k: 'sq_go', t: 'يلا' },
  { k: 'sq_cover_me', t: 'غطّيني' },
  { k: 'sq_retreat', t: 'انسحب' },
  { k: 'sq_ok', t: 'تمام' },
  { k: 'sq_thanks', t: 'شكرًا' },
  { k: 'sq_emote_hi', t: 'تحية' }
];
const EMOTES = ['sq_emote_hi', 'sq_emote_go', 'sq_emote_taunt', 'sq_emote_gg'];  // 199
const ROLES = ['sq_role_sniper', 'sq_role_attacker', 'sq_role_support'];          // 185

/* ------------------------------ حالة ------------------------------ */
const S = {
  ready: false,
  cfg: loadCfg(),
  downed: false, bleed: 0, bleedMax: 0,
  selfUsed: false, selfT: 0,
  reviveT: 0, revivingWho: null, medicT: 0, medicWho: null,
  chip: null, chipT: 0, chipRespawn: 0, chipWho: null,
  towerUsed: false,
  balloonT: 0, balloonReady: true,
  comebackT: 0, comebackBot: null,
  pings: [], chat: [], log: [],
  abilityCd: 0, abilityOn: 0,
  squad: [], dead: false,
  zoneStage: 0, insideZone: true,
  hudSig: ''
};

let G = null;              // game (shared)
let API = null;            // modes api (اختياري)
let THREE_OK = true;
let hud = null;            // عناصر الـDOM
let clockMs = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
let markers = [];          // سبرايتات في المشهد

/* ------------------------------ أدوات ------------------------------ */
const num = (v, d) => { const x = Number(v); return Number.isFinite(x) ? x : d; };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
function dist(ax, az, bx, bz) { return Math.hypot(ax - bx, az - bz); }
function player() { return (G && G.P) || null; }
function bots() { return (G && Array.isArray(G.bots)) ? G.bots : []; }
function mates() { return bots().filter(b => b && b.team === 0 && !b.isPlayer); }
function enemies() { return bots().filter(b => b && b.team !== 0); }
function aliveMate() { return mates().find(b => b.alive !== false && b.m && b.m.visible !== false) || null; }

function cls() { return CLASSES[S.cfg.cls] || CLASSES.assault; }
function reviveTimeFor(id) {                       // 178 + 190
  const c = CLASSES[id] || cls();
  return Math.max(0.8, num(S.cfg.reviveSec, 3.2) * (c.reviveK || 1));
}

/* قواعد الإحياء جوه/برة الدايرة — 714 / 715 / 717 */
function zoneRule(kind) {
  if (!S.cfg.zoneRules) return { ok: true, extra: 0 };
  const stage = num(S.zoneStage, 0);
  if (kind === 'outside' && stage >= 5) return { ok: false, reason: T('sq_zone_no', { n: AD(stage + 1) }) };  // 715
  if (kind === 'inside' && stage >= 3) return { ok: true, extra: 0.10 };                                     // 717
  return { ok: true, extra: 0 };
}
function reviveLifeAfter() { return S.zoneStage >= 3 ? 5 : 0; }   // 714: ٥ ثواني جوه الدايرة

/* ------------------------------ 3D markers ------------------------------ */
function makeSprite(color, size) {
  if (!THREE_OK || !G || !G.scene) return null;
  try {
    const cv = (typeof document !== 'undefined') ? document.createElement('canvas') : null;
    if (!cv) return null;
    cv.width = cv.height = 64;
    const g2 = cv.getContext && cv.getContext('2d');
    if (g2) {
      g2.clearRect(0, 0, 64, 64);
      g2.fillStyle = color || '#ff3b30';
      g2.beginPath(); g2.arc(32, 32, 26, 0, Math.PI * 2); g2.fill();
      g2.fillStyle = '#fff'; g2.beginPath(); g2.arc(32, 32, 12, 0, Math.PI * 2); g2.fill();
    }
    const tex = new THREE.CanvasTexture(cv);
    const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, transparent: true });
    const sp = new THREE.Sprite(mat);
    sp.scale.setScalar(size || 0.9);
    sp.renderOrder = 999;
    G.scene.add(sp);
    markers.push(sp);
    return sp;
  } catch (e) { return null; }
}
function dropSprite(sp) {
  if (!sp) return;
  try { if (sp.parent) sp.parent.remove(sp); } catch (e) {}
  try { if (sp.material && sp.material.map) sp.material.map.dispose(); } catch (e) {}
  try { if (sp.material) sp.material.dispose(); } catch (e) {}
  const i = markers.indexOf(sp);
  if (i >= 0) markers.splice(i, 1);
}
function clearMarkers() { for (const sp of markers.slice()) dropSprite(sp); markers.length = 0; }

/* ------------------------------ HUD ------------------------------ */
function el(tag, css, txt) {
  if (typeof document === 'undefined') return null;
  const d = document.createElement(tag);
  if (css) d.style.cssText = css;
  if (txt != null) d.textContent = txt;
  return d;
}
function buildHud() {
  if (typeof document === 'undefined' || hud) return hud;
  try {
    const wrap = el('div', 'position:fixed;inset:0;pointer-events:none;z-index:7;direction:rtl;font-family:Cairo,sans-serif;color:#fff');
    wrap.id = 'sq-root';
    // شريط الفريق (175/185)
    // ٣: پانل واحد — الأسماء فوق والأزرار تحت في نفس الكونتينر (كانوا كونتينرين متراكبين ٢٤px).
    // max-height بـvmin عشان ما يوصلش لعصا الحركة على أي ارتفاع شاشة (عصا الحركة bottom:6vmin + 26vmin).
    const squad = el('div', 'position:absolute;left:8px;top:92px;width:120px;max-height:148px;overflow-y:auto;display:flex;flex-direction:column;gap:2px;font-size:10px;text-shadow:0 1px 3px #000;pointer-events:none');
    squad.id = 'sq-squad';
    const rows = el('div', 'display:flex;flex-direction:column;gap:3px;min-width:0');
    rows.id = 'sq-rows';
    squad.appendChild(rows);
    // الإنعاش / النزيف (176/177/178)
    const bleed = el('div', 'position:absolute;left:50%;bottom:132px;transform:translateX(-50%);width:min(64vw,300px);display:none;text-align:center');
    bleed.id = 'sq-bleed';
    const bleedBar = el('div', 'height:8px;border-radius:6px;background:#0007;overflow:hidden;border:1px solid #fff5');
    const bleedFill = el('div', 'height:100%;width:100%;background:#e03131;transition:width .1s linear');
    bleedBar.appendChild(bleedFill);
    const bleedTxt = el('div', '', '');
    bleedTxt.id = 'sq-bleedtxt';
    bleed.appendChild(bleedTxt); bleed.appendChild(bleedBar);
    // أزرار الفريق (178/180/184/187/198/750)
    const bar = el('div', 'width:100%;display:grid;gap:3px;pointer-events:auto;margin-top:0');
    bar.id = 'sq-btns';
    // شات
    const chat = el('div', 'position:absolute;left:8px;bottom:8px;width:min(52vw,260px);font-size:12px;display:flex;flex-direction:column;gap:2px');
    chat.id = 'sq-chat';
    squad.appendChild(bar);
    // شبكة الأزرار: ٣ أعمدة على الشاشات الواسعة، عمودين تحت ٨٠٠px عشان النص مايتقصّش
    try {
      if (!document.getElementById('sq-css')) {
        const st = document.createElement('style'); st.id = 'sq-css';
        st.textContent = '#sq-btns{grid-template-columns:1fr 1fr 1fr}' +
          '@media (max-width:800px){#sq-btns{grid-template-columns:1fr 1fr}}';
        (document.head || document.documentElement).appendChild(st);
      }
    } catch (e) {}
    // شريط الصحة بقى سطر جوّه الپانل نفسه (قرار ٢) — صفر تقاطع مع العصا
    const hpSlot = el('div', 'width:100%;margin-top:0;position:sticky;bottom:0;background:transparent;padding:0'); hpSlot.id = 'sq-hp';
    squad.appendChild(hpSlot);
    let hpTry = 0;
    const hpMove = setInterval(() => {
      hpTry++;
      const hpEl = document.getElementById('ph-hp');
      if (hpEl && hpEl.parentNode !== hpSlot) {
        hpSlot.appendChild(hpEl);
        hpEl.style.cssText = 'position:relative;left:0;right:auto;bottom:0;top:auto;width:100%;height:32px;border-radius:4px;overflow:hidden;background:none;margin:0;display:flex;flex-direction:column;justify-content:flex-end;gap:2px';
        const _fl = document.getElementById('ph-hpfill');
        if (_fl) _fl.style.cssText = 'position:relative;left:auto;right:auto;top:auto;bottom:auto;width:100%;height:5px;border-radius:3px;background:#f2f2f2cc;flex:0 0 auto;order:2';
        const _ic = document.getElementById('ph-hpicon'); if (_ic) _ic.style.display = 'none';
        const tx = document.getElementById('ph-hptx'); if (tx) tx.style.cssText = 'position:relative;inset:auto;display:block;text-align:center;order:1;'
          + 'font:800 15px/25px Cairo,system-ui;color:#fff;text-shadow:0 1px 3px #000';
        clearInterval(hpMove);
      } else if (hpEl || hpTry > 60) clearInterval(hpMove);
    }, 100);
    wrap.appendChild(squad); wrap.appendChild(bleed); wrap.appendChild(chat);
    (document.body || document.documentElement).appendChild(wrap);
    hud = { root: wrap, squad, rows, bleed, bleedFill, bleedTxt, bar, chat, btns: {}, pings: [] };
    buildButtons();
    try { buildSquadFab(); } catch (e) {}
    try { bindMinimap(); } catch (e) {}
    return hud;
  } catch (e) { return null; }
}
function mkBtn(key, label, onTap, opts) {
  if (!hud) return null;
  /* معيار اللمس (قرار علي ٥:٠٥): ٤٦px على الموبايل و٥٢px على الشاشات الكبيرة — قبل كده كانت ١٨px */
  const SZ = (typeof window !== 'undefined' && window.innerWidth >= 915) ? 52 : 46;
  const b = el('div', 'min-width:' + SZ + 'px;min-height:' + SZ + 'px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:6px 10px;border-radius:12px;background:#000000a8;border:1px solid #ffffff45;font-size:15px;font-weight:700;text-align:center;user-select:none', label);
  b.dataset.k = key;
  b.style.display = (opts && opts.hidden) ? 'none' : 'block';
  const fire = (ev) => { if (ev && ev.preventDefault) ev.preventDefault(); onTap(); };
  b.addEventListener('pointerdown', fire);
  hud.bar.appendChild(b);
  hud.btns[key] = b;
  return b;
}
/* ---------- ٥:٢٧: بينج بلمسة على الميني-ماب، وزرار «فريق» عايم ---------- */
/* consumed by: لمسة على #ph-map في الـHUD */
function minimapTap(ev) {
  try {
    const box = document.getElementById('ph-map');
    if (!box) return;
    const cv = box.querySelector('canvas');
    const r = (cv || box).getBoundingClientRect();
    if (!r.width || !r.height) return;
    const w = cv ? cv.width : r.width, h = cv ? cv.height : r.height;
    const px = (ev.clientX - r.left) * (w / r.width);
    const py = (ev.clientY - r.top) * (h / r.height);
    const wp = MM && MM.screenToWorld ? MM.screenToWorld(px, py) : null;
    if (!wp) return;
    if (ev.cancelable) ev.preventDefault();
    ev.stopPropagation();
    pingAt('enemy', wp.x, wp.z);
  } catch (e) {}
}
/* consumed by: buildHud — بيربط اللمسة على الميني-ماب أول ما يظهر */
function bindMinimap() {
  if (typeof document === 'undefined') return false;
  const box = document.getElementById('ph-map');
  if (!box) return false;
  if (box.dataset.sqPing === '1') return true;
  box.dataset.sqPing = '1';
  box.addEventListener('pointerdown', minimapTap, true);
  return true;
}
/* زرار «فريق» ٥٢px فوق زرار الضرب: بيفتح بينج/شات/أمر ٤٦px ويقفل لوحده بعد ٤ ثواني */
function buildSquadFab() {
  if (typeof document === 'undefined' || !document.body) return null;
  if (document.getElementById('sq-fab')) return document.getElementById('sq-fab');
  const vw = () => (typeof window !== 'undefined' ? window.innerWidth : 900);
  const vh = () => (typeof window !== 'undefined' ? window.innerHeight : 560);
  const fab = el('div', 'position:fixed;z-index:9;width:52px;height:52px;border-radius:50%;background:#000000b0;border:2px solid #ffffff66;display:flex;align-items:center;justify-content:center;font:800 13px Cairo,sans-serif;color:#fff;pointer-events:auto;user-select:none', 'فريق');
  fab.id = 'sq-fab';
  const menu = el('div', 'position:fixed;z-index:9;display:none;gap:6px;pointer-events:auto');
  menu.id = 'sq-fab-menu';
  let tHide = 0;
  const hide = () => { menu.style.display = 'none'; if (tHide) { clearTimeout(tHide); tHide = 0; } };
  /* ٦:٠١: الأزرار تظهر بحركة ١٥٠ms بدل ما تنط مرة واحدة.
     بنحرّك المقاس بس ومش بنلمس الشفافية — لو المتصفح ما شغّلش الانتقال الأزرار تفضل ظاهرة. */
  const animateIn = () => {
    for (const k of menu.children) {
      try {
        k.style.transition = 'none';
        k.style.transform = 'scale(.82)';
        void k.offsetWidth;
        k.style.transition = 'transform 150ms ease-out';
        k.style.transform = 'scale(1)';
      } catch (e) {}
    }
    /* ضمان إنها ترجع لمقاسها الكامل حتى لو الانتقال ما اشتغلش */
    try { setTimeout(() => { for (const k of menu.children) { k.style.transition = ''; k.style.transform = 'scale(1)'; } }, 200); } catch (e) {}
  };
  const show = () => {
    menu.style.display = 'flex';
    animateIn();
    if (tHide) clearTimeout(tHide);
    tHide = setTimeout(hide, 4000);
  };
  const mk = (t, fn) => {
    const b = el('div', 'width:46px;height:46px;border-radius:50%;background:#000000c0;border:1px solid #ffffff66;display:flex;align-items:center;justify-content:center;font:700 11px Cairo,sans-serif;color:#fff;user-select:none', t);
    b.addEventListener('pointerdown', (e) => { if (e.cancelable) e.preventDefault(); e.stopPropagation(); fn(); hide(); });
    menu.appendChild(b);
    return b;
  };
  mk('بينج', () => ping(cyclePing()));
  mk('شات', () => toggleChat());
  mk('أمر', () => orderFollow());
  const place = () => {
    let right = 8, bottom = 150;
    try {
      const fr = document.querySelector('.ph-fl') || document.querySelector('.ph-a-fire') || document.querySelector('[data-id="fire"]');
      if (fr) { const r = fr.getBoundingClientRect(); right = Math.max(6, vw() - r.right); bottom = Math.max(6, vh() - r.top + 10); }
      else {
        /* مفيش زرار ضرب (مش في ماتش) — نحطها تحت الميني-ماب على اليمين، مش فوق أزرار الحركة */
        const mm = document.getElementById('ph-map');
        if (mm) { const m = mm.getBoundingClientRect(); right = Math.max(6, vw() - m.right); bottom = Math.max(6, vh() - m.bottom - 66); }
      }
    } catch (e) {}
    fab.style.right = right + 'px'; fab.style.bottom = bottom + 'px';
    menu.style.right = right + 'px'; menu.style.bottom = (bottom + 58) + 'px';
  };
  fab.addEventListener('pointerdown', (e) => {
    if (e.cancelable) e.preventDefault(); e.stopPropagation();
    if (menu.style.display === 'flex') hide(); else show();
  });
  (document.body || document.documentElement).appendChild(fab);
  (document.body || document.documentElement).appendChild(menu);
  place();
  try { addEventListener('resize', place); } catch (e) {}
  /* أزرار اللمس بتتعمل بعد الهود — فبنعيد التموضع كل شوية (رخيص) */
  /* الميني-ماب كمان بيتعمل بعد الهود — بنحاول نربط اللمسة في نفس المؤقت */
  try { setInterval(() => { place(); bindMinimap(); }, 1200); } catch (e) {}
  S.fabPlace = place;
  return fab;
}

function buildButtons() {
  // 178: إحياء بالضغط المستمر (نقيس الضغط/الرفع)
  const rev = mkBtn('revive', T('sq_revive'), () => { S.reviveHeld = true; }, { hidden: true });
  if (rev) {
    rev.addEventListener('pointerup', () => { S.reviveHeld = false; S.reviveT = 0; });
    rev.addEventListener('pointercancel', () => { S.reviveHeld = false; S.reviveT = 0; });
    rev.addEventListener('pointerleave', () => { S.reviveHeld = false; S.reviveT = 0; });
  }
  // ٩: إيموجي مضمونة على أندرويد قديم — نص قصير بدل الرموز.
  mkBtn('ping', 'موقع', () => ping(cyclePing()), { hidden: true });
  mkBtn('chat', 'شات', () => toggleChat(), { hidden: true });
  mkBtn('follow', 'أمر', () => orderFollow(), { hidden: true });
  mkBtn('self', T('sq_self'), () => selfRevive(), { hidden: true });
  mkBtn('tower', 'برج', () => useTower(), { hidden: true });
  const _bl = mkBtn('balloon', 'ماركر', () => callBalloon(), { hidden: true });
  if (_bl) markerStyle(_bl);
  mkBtn('comeback', T('sq_comeback'), () => startComeback(), { hidden: true });
  mkBtn('ability', 'نجمة', () => useAbility(), { hidden: true });
}
// زرار «ماركر» (نداء البالون) — دايرة صغيرة تحت يمين جنب القنابل، بعلم مش نص
function markerStyle(b) {
  b.textContent = '';
  b.style.cssText = 'position:fixed;right:25.8vmin;bottom:6vmin;width:10vmin;height:10vmin;border-radius:50%;'
    + 'background:#0000008c;border:1px solid #ffffff4d;display:none;pointer-events:auto;z-index:7;'
    + 'padding:0;overflow:visible;text-align:center;line-height:0';
  const pole = document.createElement('i');
  pole.style.cssText = 'position:absolute;left:50%;top:50%;width:2px;height:5vmin;background:#fff;'
    + 'border-radius:1px;transform:translate(-1px,-2.6vmin)';
  const flag = document.createElement('i');
  flag.style.cssText = 'position:absolute;left:50%;top:50%;width:0;height:0;'
    + 'border-top:1.5vmin solid transparent;border-bottom:1.5vmin solid transparent;'
    + 'border-right:2.4vmin solid #ffd34d;transform:translate(0,-2.6vmin)';
  b.appendChild(pole); b.appendChild(flag);
}
function show(key, on) {
  if (!hud || !hud.btns[key]) return;
  hud.btns[key].style.display = on ? 'block' : 'none';
}
function setLabel(key, txt) {
  if (hud && hud.btns[key]) hud.btns[key].textContent = txt;
}
function say(txt, ms) {
  S.log.push({ t: clockMs(), txt });
  if (S.log.length > 24) S.log.shift();
  try { if (API && API.toast) API.toast(txt, ms || 1600); } catch (e) {}
  try { emit('squad_toast', { text: txt }); } catch (e) {}
}

/* ------------------------------ 176/177: الإسقاط ------------------------------ */
function canDown() {
  if (!S.cfg.revive) return false;
  const P = player();
  if (!P || P.dead) return false;
  if (S.downed) return false;
  // 530: الوضع اللي مفيهوش رجوع (كلاسيك) بيسقط مرة واحدة بس لو معاك فريق
  const mode = API && API.state ? API.state() : null;
  const matesAlive = mates().filter(b => b.alive !== false && b.m && b.m.visible !== false).length;
  if (mode && mode.cfg && mode.cfg.respawn === 'none' && matesAlive === 0 && S.cfg.squadSize < 2) return false;
  return true;
}
function down() {
  const P = player();
  if (!P || S.downed) return false;
  S.downed = true; S.dead = false;
  S.bleedMax = num(S.cfg.bleedSec, 45) * 1000;
  S.bleed = S.bleedMax;
  S.selfT = 0; S.reviveT = 0; S.medicT = 0; S.medicWho = null;
  // 176: بتزحف بدل ما تموت — بنوقف الرمي والتصويب وبنبطّأ الحركة (player.js بيفهم P.downSpeed لو موجود)
  // مهم: player.js بيقتل بعد ما يبعت PLAYER_HIT، فبنرفع الصحة لـ1 عشان الموت يتحول لإسقاط
  try { P.hp = 1; P.downSpeed = 0.22; P.firing = 0; P.ads = 0; P.crouch = 1; } catch (e) {}
  const sp = makeSprite('#ff3b30', 1.1);           // 179: علامة فوق المصاب
  S.downSprite = sp;
  say(T('sq_downed'));
  try { emit('squad_down', { x: P.x, z: P.z }); } catch (e) {}
  show('self', !!S.cfg.selfRevive && !S.selfUsed);
  return true;
}
function bleedOut() {
  const P = player();
  S.downed = false;
  dropSprite(S.downSprite); S.downSprite = null;
  show('self', false);
  if (P) { try { P.downSpeed = 1; P.hp = 0; P.dead = 1; P.respawnAt = clockMs() + 3000; } catch (e) {} }
  S.dead = true;
  say(T('sq_bleed_out'), 2200);
  // 741/742: الشريحة بتقع من شنطة الزميل اللي خرج
  if (S.cfg.chip && P) spawnChip(P.x, P.z, 'أنت');
  try { emit('squad_dead', {}); } catch (e) {}
  if (S.cfg.comeback) show('comeback', !!aliveMate());
}
function revive(byName) {
  const P = player();
  if (!P) return false;
  S.downed = false; S.dead = false;
  S.bleed = 0; S.reviveT = 0; S.revivingWho = null; S.medicT = 0;
  dropSprite(S.downSprite); S.downSprite = null;
  show('self', false); show('comeback', false);
  try { P.downSpeed = 1; P.hp = 45; P.dead = 0; P.crouch = 0; } catch (e) {}
  const life = reviveLifeAfter();          // 714
  if (life) { P.reviveUntil = clockMs() + life * 1000; say(T('sq_revived') + ' — ' + AD(life) + ' ث', 2000); }
  else say(T('sq_revived'), 1600);
  try { emit('squad_revived', { by: byName || null }); } catch (e) {}
  return true;
}
function selfRevive() {                    // 187 / 746
  if (!S.downed || S.selfUsed || !S.cfg.selfRevive) return false;
  if (S.selfT <= 0) { S.selfT = 5000; say(T('sq_self') + ' …', 1200); return true; }
  return false;
}

/* ------------------------------ 741-744: شريحة الزميل ------------------------------ */
function spawnChip(x, z, name) {
  if (!S.cfg.chip || S.chip) return null;
  S.chip = { x, z, name: name || 'زميل' };
  S.chipSprite = makeSprite('#4dabf7', 0.8);
  return S.chip;
}
function takeChip() {
  if (!S.chip) return false;
  S.chipTaken = S.chip.name;
  say(T('sq_chip_take', { name: S.chip.name }), 1800);
  dropSprite(S.chipSprite); S.chipSprite = null;
  S.chip = null;
  show('tower', true);
  return true;
}
function useTower() {                      // 186 + 742/743
  const P = player();
  if (!P || S.towerUsed) return false;
  S.towerUsed = true;
  if (S.chipTaken) {
    S.chipRespawn = 8000; S.chipWho = S.chipTaken;
    say(T('sq_chip_reg', { name: S.chipTaken, n: AD(8) }), 2200);
    const m = mates().find(b => b.alive === false) || null;
    S.chipTarget = m;
  } else {
    const m = mates().find(b => b.alive === false) || null;
    if (m) { reviveBot(m, 60); say(T('sq_tower_ready'), 1600); }
    else say(T('sq_tower_used'), 1400);
  }
  show('tower', false);
  return true;
}
function reviveBot(b, hp) {
  if (!b) return false;
  try {
    b.alive = true; b.hp = hp || 60; b.downed = 0;
    if (b.m) { b.m.visible = true; b.m.position.y = 0; }
    if (b.state === 'dead') b.state = 'idle';
  } catch (e) {}
  try { emit('squad_bot_revived', { name: b.name || '' }); } catch (e) {}
  return true;
}

/* ------------------------------ 184: أمر اتبعني ------------------------------ */
function orderFollow() {
  const m = mates().find(b => b.alive !== false);
  if (!m) { say(T('sq_alone')); return false; }
  m.follow = m.follow ? 0 : 1;
  say(T(m.follow ? 'sq_follow_on' : 'sq_follow_off', { name: m.name || 'البوت' }), 1500);
  return !!m.follow;
}

/* ------------------------------ 180/200: العلامات ------------------------------ */
let pingIdx = 0;
function cyclePing() { const k = ['enemy', 'careful', 'move']; pingIdx = (pingIdx + 1) % k.length; return k[pingIdx]; }
function ping(color) {
  if (!S.cfg.pings) return false;
  const P = player(), cam = G && G.camera;
  if (!P) return false;
  const c = PING_COLORS[color] ? color : 'enemy';
  let x = P.x, z = P.z - 20;
  if (cam) {
    try {
      const dir = new THREE.Vector3(); cam.getWorldDirection(dir);
      const len = 22;
      x = P.x + dir.x * len; z = P.z + dir.z * len;
    } catch (e) {}
  }
  return pingAt(c, x, z);
}
/* بينج في نقطة محددة في العالم — بتستخدمه لمسة الميني-ماب (٥:٢٧) */
function pingAt(color, x, z) {
  if (!S.cfg.pings) return false;
  const c = PING_COLORS[color] ? color : 'enemy';
  const sp = makeSprite(PING_COLORS[c], 1.2);
  const p = { color: c, x, z, sp, at: clockMs(), label: T(c === 'enemy' ? 'sq_ping_enemy' : c === 'careful' ? 'sq_ping_careful' : 'sq_ping_move') };
  S.pings.push(p);
  if (S.pings.length > 6) { const old = S.pings.shift(); dropSprite(old.sp); }
  say(p.label, 1200);
  try { emit('squad_ping', { color: c, x, z }); } catch (e) {}
  return p;
}

/* ------------------------------ 198/199/206: الشات ------------------------------ */
function chat(keyOrIdx) {
  if (!S.cfg.quickChat) return false;
  const q = (typeof keyOrIdx === 'number') ? QUICK[keyOrIdx % QUICK.length]
    : (QUICK.find(x => x.k === keyOrIdx) || QUICK[0]);
  pushChat('أنت', q.t);
  // رد بوت بعد ثانية ونص (بيحس إن الفريق بيرد عليك)
  const m = mates().find(b => b.alive !== false);
  if (m) {
    setTimeout(() => {
      const replies = ['تمام', 'واصل', 'خد بالك', 'أنا جاي'];
      pushChat(m.name || 'بوت', replies[Math.floor(Math.random() * replies.length)]);
    }, 1500);
  }
  return true;
}
function pushChat(who, txt) {
  S.chat.push({ who, txt, at: clockMs() });
  if (S.chat.length > 5) S.chat.shift();
  if (hud && hud.chat) {
    hud.chat.textContent = '';
    for (const c of S.chat) {
      const row = el('div', 'background:#00000099;border-radius:8px;padding:3px 8px;display:inline-block;align-self:flex-start', c.who + ': ' + c.txt);
      hud.chat.appendChild(row);
    }
  }
  try { emit('squad_chat', { who, text: txt }); } catch (e) {}
}
function emote(key) {                      // 199
  if (!S.cfg.emotes) return false;
  const k = EMOTES.indexOf(key) >= 0 ? key : EMOTES[0];
  pushChat('أنت', T(k));
  return true;
}
function toggleChat() {
  if (typeof document === 'undefined') return null;
  let p = document.getElementById('sq-chatpanel');
  if (p) { p.style.display = p.style.display === 'none' ? 'flex' : 'none'; return p; }
  p = el('div', 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9;background:#000000e0;border:1px solid #ffffff40;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px;direction:rtl;width:min(80vw,340px);pointer-events:auto');
  p.id = 'sq-chatpanel';
  const title = el('div', 'font-size:14px;opacity:.85', T('sq_chat'));
  p.appendChild(title);
  QUICK.forEach((q, i) => {
    const b = el('div', 'padding:9px;border-radius:10px;background:#ffffff1a;border:1px solid #ffffff30;font-size:13px;text-align:center', q.t);
    b.addEventListener('pointerdown', (e) => { if (e.preventDefault) e.preventDefault(); chat(i); });
    p.appendChild(b);
  });
  const em = el('div', 'display:flex;gap:6px;justify-content:center;margin-top:4px');
  EMOTES.forEach(k => {
    const b = el('div', 'padding:7px 10px;border-radius:10px;background:#ffffff14;font-size:12px', T(k));
    b.addEventListener('pointerdown', (e) => { if (e.preventDefault) e.preventDefault(); emote(k); });
    em.appendChild(b);
  });
  p.appendChild(em);
  const close = el('div', 'padding:8px;border-radius:10px;background:#ffffff22;text-align:center;font-size:13px', T('sq_ok'));
  close.addEventListener('pointerdown', (e) => { if (e.preventDefault) e.preventDefault(); p.style.display = 'none'; });
  p.appendChild(close);
  (document.body || document.documentElement).appendChild(p);
  return p;
}

/* ------------------------------ 188-191: الفئات ------------------------------ */
function setClass(id) {
  if (!CLASSES[id]) return null;
  S.cfg.cls = id; saveCfg(S.cfg);
  const P = player();
  if (P && !P.dead) { try { P.maxHp = CLASSES[id].hp; P.hp = Math.min(CLASSES[id].hp, Math.max(P.hp, CLASSES[id].hp * 0.5)); } catch (e) {} }
  setLabel('ability', 'نجمة');
  return CLASSES[id];
}
function useAbility() {
  const c = cls();
  if (S.abilityCd > 0) { say(T('sq_ability_cd', { n: AD(Math.ceil(S.abilityCd / 1000)) }), 900); return false; }
  S.abilityCd = c.cd * 1000;
  const P = player();
  if (c.ability === 'heal') {                    // 190: محطة علاج
    S.abilityOn = 8000;
    say(T('sq_ability_medic'), 1400);
  } else if (c.ability === 'scan') {             // 189: كشف
    S.abilityOn = 5000;
    for (const e of enemies()) {
      if (!e.m || e.m.visible === false) continue;
      const sp = makeSprite('#ffd43b', 0.7);
      if (sp) { sp.position.set(e.m.position.x, 2.2, e.m.position.z); S.scanSprites = (S.scanSprites || []).concat([sp]); }
    }
    say(T('sq_ability_scout'), 1400);
  } else {                                       // 191: درع
    if (P) { try { P.hp = Math.min(125, P.hp + 40); } catch (e) {} }
    say(T('sq_ability_assault'), 1200);
  }
  return true;
}

/* ------------------------------ 750/751: نداء الإخلاء ------------------------------ */
function insideBuilding() {
  const P = player();
  if (!P || !G || !Array.isArray(G.boxes)) return false;
  try {
    for (const b of G.boxes) {
      if (!b || (b.h !== undefined && b.h < 2)) continue;
      const dx = P.x - b.x, dz = P.z - b.z, c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
      const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
      if (lx < (b.w || 0) / 2 + 0.2 && lz < (b.d || 0) / 2 + 0.2) return true;
    }
  } catch (e) {}
  return false;
}
function callBalloon() {
  if (!S.cfg.balloon || !S.balloonReady) return false;
  const P = player();
  if (!P) return false;
  if (insideBuilding() || P.veh) { say(T('sq_balloon_bad'), 2000); return false; }
  S.balloonReady = false;
  S.balloonT = 7000;                             // 751: ٧ ثواني
  say(T('sq_balloon_go', { n: AD(7) }), 2000);
  return true;
}
function balloonLand() {
  const P = player();
  if (!P) return;
  const st = API && API.state ? API.state() : null;
  const cx = st && st.zone ? st.zone.cx : 0;
  const cz = st && st.zone ? st.zone.cz : 0;
  const near = mates().filter(b => b.m && dist(b.m.position.x, b.m.position.z, P.x, P.z) < 18);
  try { P.x = cx; P.z = cz; } catch (e) {}
  for (const b of near) { try { b.m.position.x = cx + (Math.random() - .5) * 4; b.m.position.z = cz + (Math.random() - .5) * 4; } catch (e) {} }
  say(T('sq_balloon_done'), 2000);
  try { emit('squad_balloon', { x: cx, z: cz }); } catch (e) {}
}

/* ------------------------------ 747-749: ماتش الرجوع ------------------------------ */
function startComeback() {
  if (!S.cfg.comeback || !S.dead) return false;
  if (!aliveMate()) { say(T('sq_comeback_need_mate'), 2000); return false; }
  S.comebackT = 60000;
  say(T('sq_comeback_go', { n: AD(60) }), 2200);
  const P = player();
  try {
    const bm = get('bots');
    if (bm && typeof bm.spawn === 'function' && P) bm.spawn(1, 1, { relation: 'against' });
  } catch (e) {}
  S.comebackBot = enemies()[enemies().length - 1] || null;
  return true;
}

/* ------------------------------ الدورة ------------------------------ */
function tick(dt) {
  if (!S.ready) return;
  const P = player();
  const now = clockMs();

  /* الدايرة: من modes (714/715/717) */
  try {
    const st = API && API.state ? API.state() : null;
    if (st && st.zone) {
      S.zoneStage = num(st.zone.stage, 0);
      if (P) S.insideZone = dist(P.x, P.z, st.zone.cx, st.zone.cz) <= st.zone.r;
    }
  } catch (e) {}

  /* 176/177: النزيف */
  if (S.downed && P) {
    S.bleed -= dt * 1000;
    // 178: زميل بيحييك
    const near = mates().find(b => b.alive !== false && b.m && dist(b.m.position.x, b.m.position.z, P.x, P.z) < 3.4);
    const foesNear = enemies().some(b => b.alive !== false && b.m && dist(b.m.position.x, b.m.position.z, P.x, P.z) < 12);
    if (near && !foesNear) {
      S.medicWho = near.name || 'بوت';
      S.medicT += dt * 1000;
      if (S.medicT >= reviveTimeFor('medic') * 1000) { S.medicT = 0; revive(S.medicWho); }
    } else { S.medicT = 0; S.medicWho = null; }
    // 187/746: الإنعاش الذاتي
    if (S.selfT > 0) {
      S.selfT -= dt * 1000;
      if (S.selfT <= 0) { S.selfUsed = true; S.selfT = 0; revive('self'); }
    }
    if (S.bleed <= 0) bleedOut();
    // إيقاف الرمي وإنت على الأرض
    try { P.firing = 0; P.ads = 0; } catch (e) {}
    if (S.downSprite) { try { S.downSprite.position.set(P.x, 1.1, P.z); } catch (e) {} }
    show('self', !!S.cfg.selfRevive && !S.selfUsed && S.selfT <= 0);
    // 178: الضغط المستمر لإحياء زميل مصاب
    if (S.reviveHeld && S.nearBot) {
      S.reviveT += dt * 1000;
      const who1 = S.nearBot ? (S.nearBot.id || S.nearBot.name || 'mate') : null;
      if (who1 && !S.revivingWho) { try { emit('squad_revive_start', { who: who1, name: S.nearBot.name || '' }); } catch (e) {} }
      S.revivingWho = who1;
      if (S.reviveT >= reviveTimeFor(S.cfg.cls) * 1000) { S.reviveT = 0; if (S.revivingWho) { try { emit('squad_revive_cancel', { who: S.revivingWho, done: true }); } catch (e) {} } S.revivingWho = null; reviveBot(S.nearBot, 50); S.nearBot = null; }
    } else { if (S.revivingWho) { try { emit('squad_revive_cancel', { who: S.revivingWho }); } catch (e) {} } S.reviveT = 0; S.revivingWho = null; }
  } else {
    // 178: هل فيه زميل مصاب جنبك؟
    S.nearBot = null;
    if (P && !P.dead) {
      for (const b of mates()) {
        if (b.downed && b.m && dist(b.m.position.x, b.m.position.z, P.x, P.z) < 3.2) { S.nearBot = b; break; }
      }
      show('revive', !!S.nearBot);
      if (S.nearBot && S.reviveHeld) {
        S.reviveT += dt * 1000;
        const who2 = S.nearBot.id || S.nearBot.name || 'mate';
        if (!S.revivingWho) { try { emit('squad_revive_start', { who: who2, name: S.nearBot.name || '' }); } catch (e) {} }
        S.revivingWho = who2;
        if (S.reviveT >= reviveTimeFor(S.cfg.cls) * 1000) { S.reviveT = 0; if (S.revivingWho) { try { emit('squad_revive_cancel', { who: S.revivingWho, done: true }); } catch (e) {} } S.revivingWho = null; reviveBot(S.nearBot, 50); }
      } else { if (S.revivingWho) { try { emit('squad_revive_cancel', { who: S.revivingWho }); } catch (e) {} } S.reviveT = 0; S.revivingWho = null; }
    } else { show('revive', false); }
  }

  /* 714: اللي بيتنعش جوه الدايرة بيعيش ثواني */
  if (P && P.reviveUntil && now > P.reviveUntil) { P.reviveUntil = 0; try { P.hp = Math.min(P.hp, 5); } catch (e) {} }

  /* 190: محطة العلاج */
  if (S.abilityOn > 0 && P) {
    S.abilityOn -= dt * 1000;
    if (P.hp < 100) { try { P.hp = Math.min(100, P.hp + 6 * dt); } catch (e) {} }
  }
  /* 189: الكشف بيقفل بعد ٥ ثواني */
  if (S.abilityCd > 0) S.abilityCd = Math.max(0, S.abilityCd - dt * 1000);

  /* 184: البوت بيمشي وراك */
  for (const b of mates()) {
    if (!b.follow || !b.m || !P || P.dead) continue;
    const dx = P.x - b.m.position.x, dz = P.z - b.m.position.z;
    const d = Math.hypot(dx, dz);
    if (d > 6 && d < 200) {
      const sp = 3.1 * dt;
      try { b.m.position.x += (dx / d) * sp; b.m.position.z += (dz / d) * sp; } catch (e) {}
    }
  }

  /* 518: البوت بيرجع زميله — لو البوت المصاب جنبه زميل سليم ومسافة الأمان */
  for (const b of mates()) {
    if (!b.downed || !b.m) continue;
    b.downT = (b.downT || 0) - dt * 1000;
    const helper = mates().find(x => x !== b && x.alive !== false && x.m && dist(x.m.position.x, x.m.position.z, b.m.position.x, b.m.position.z) < 3.2);
    if (helper) {
      b.revT = (b.revT || 0) + dt * 1000;
      if (b.revT > reviveTimeFor('medic') * 1000) { b.revT = 0; reviveBot(b, 50); }
    }
    if (b.downT <= 0) { b.downed = 0; b.alive = false; if (b.m) b.m.visible = false; }
  }

  /* 741/744: الشريحة بتتلقط فورًا من الشنطة */
  if (S.chip && P && !P.dead) {
    if (dist(P.x, P.z, S.chip.x, S.chip.z) < 2.2) takeChip();
  }
  if (S.chipRespawn > 0) {
    S.chipRespawn -= dt * 1000;
    if (S.chipRespawn <= 0) { S.chipRespawn = 0; if (S.chipTarget) reviveBot(S.chipTarget, 60); }
  }

  /* 750: البالون */
  if (S.balloonT > 0) {
    S.balloonT -= dt * 1000;
    if (S.balloonT <= 0) balloonLand();
  }

  /* 747: ماتش الرجوع */
  if (S.comebackT > 0) {
    S.comebackT -= dt * 1000;
    if (S.comebackBot && (S.comebackBot.alive === false || (S.comebackBot.m && S.comebackBot.m.visible === false))) {
      S.comebackT = 0; S.comebackBot = null;
      S.dead = false;
      const Pp = player();
      if (Pp) { try { Pp.dead = 0; Pp.hp = 60; } catch (e) {} }
      say(T('sq_comeback_win'), 2000);
    } else if (S.comebackT <= 0) {
      S.comebackT = 0; say(T('sq_comeback_lose'), 2000);
    }
  }

  /* العلامات: بتبان دايماً (depthTest:false) وبتشيل نفسها */
  for (const p of S.pings) {
    if (!p.sp) continue;
    try { p.sp.position.set(p.x, 2.4 + Math.sin(now / 300) * 0.12, p.z); } catch (e) {}
  }
  if (S.chipSprite && S.chip) { try { S.chipSprite.position.set(S.chip.x, 1.2, S.chip.z); } catch (e) {} }

  renderHud();
}

/* ------------------------------ رسم الـHUD ------------------------------ */
function renderHud() {
  if (!hud) return;
  const P = player();
  // شريط الفريق
  let myK = 0; try { myK = window.__PHKILLS | 0; } catch (e) {}
  const list = [{ name: 'أنت', hp: P ? P.hp : 0, down: S.downed, dead: P && P.dead, me: true, kills: myK }]
    .concat(mates().slice(0, Math.max(0, num(S.cfg.squadSize, 4) - 1)).map(b => ({
      name: b.name || 'بوت', hp: b.hp || 0, down: !!b.downed,
      dead: b.alive === false || (b.m && b.m.visible === false)
    })));
  const sig = list.map(x => x.name + ':' + Math.round(x.hp || 0) + ':' + (x.dead ? 'd' : x.down ? 'w' : 'a') + ':' + (x.kills || 0)).join('|');
  if (sig !== S.hudSig) {
    S.hudSig = sig;
    hud.rows.textContent = '';
    const title = el('div', 'opacity:.7;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis', T('sq_squad') + ' ' + AD(list.length));
    hud.rows.appendChild(title);
    list.forEach((x, i) => {
      const col = x.dead ? '#888' : x.down ? '#ffa94d' : (x.hp < 35 ? '#ff6b6b' : '#69db7c');
      const idCol = SQ_COLORS[i % SQ_COLORS.length];   // لون الهوية مش لون الحالة
      const role = i === 0 ? T('sq_class_' + S.cfg.cls) : T(ROLES[(i - 1) % ROLES.length]);
      const row = el('div', 'display:flex;gap:6px;align-items:center;background:#00000066;border-radius:8px;padding:1px 7px;min-width:0;white-space:nowrap;overflow:hidden');
      // النقطة دايرة CSS مش جليف — ●/✚/☠ بيطلعوا مربع فاضي على خطوط الأندرويد القديمة
      row.appendChild(el('span', 'flex:0 0 auto;width:7px;height:7px;border-radius:50%;background:' + col + ';display:inline-block'));
      // لون الهوية على الاسم (ألوان السكواد)، ولون الحالة على النقطة — flex-basis 0% عشان رقم الصحة ميلفّش
      row.appendChild(el('span', 'flex:1 1 0%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:' + idCol, x.name || '—'));
      // الدور مش في الصف: كان بياكل عرض الاسم والاسم بيتقصّ. الاسم + الصحة بس.
      row.title = role;
      row.appendChild(el('span', 'opacity:.8;flex:0 0 auto;min-width:20px;text-align:left', x.dead ? T('sq_dead') : x.down ? T('sq_down') : AD(Math.round(x.hp || 0))));
      // عدّاد القتل جنب الاسم (ببجي): الرقم لاتيني زي باقي الـHUD
      if (x.me) {
        const k = x.kills | 0;
        row.appendChild(el('span', 'flex:0 0 auto;font:800 10px/1 Cairo,system-ui;direction:ltr;padding:1px 3px;border-radius:4px;'
          + 'color:' + (k > 0 ? '#41d97a' : '#ffffff8a') + ';background:' + (k > 0 ? '#41d97a26' : '#ffffff14')
          + ';border:1px solid ' + (k > 0 ? '#41d97a59' : '#ffffff26'), '×' + AD(k)));
      }
      hud.rows.appendChild(row);
    });
  }
  // النزيف والإنعاش
  const showBleed = S.downed;
  hud.bleed.style.display = showBleed ? 'block' : 'none';
  if (showBleed) {
    const k = clamp(S.bleed / Math.max(1, S.bleedMax), 0, 1);
    hud.bleedFill.style.width = (k * 100).toFixed(0) + '%';
    const parts = [T('sq_downed') + ' · ' + T('sq_bleed') + ' ' + AD(Math.ceil(S.bleed / 1000)) + 'ث'];
    if (S.medicWho) parts.push(T('sq_medic_near', { name: S.medicWho }));
    if (S.selfT > 0) parts.push(T('sq_self') + ' ' + AD(Math.ceil(S.selfT / 1000)) + 'ث');
    hud.bleedTxt.textContent = parts.join(' · ');
  }
  // شريط الإحياء
  if (S.reviveT > 0 && hud.btns.revive) {
    const k = clamp(S.reviveT / (reviveTimeFor(S.cfg.cls) * 1000), 0, 1);
    setLabel('revive', T('sq_revive') + ' ' + AD(Math.round(k * 100)) + '٪');
  } else setLabel('revive', T('sq_revive'));
  // أزرار حسب الحالة
  show('tower', !!(S.chipTaken && !S.towerUsed));
  show('balloon', !!(S.cfg.balloon && S.balloonReady && !S.downed && P && !P.dead));
  setLabel('ability', S.abilityCd > 0 ? AD(Math.ceil(S.abilityCd / 1000)) : 'نجمة');
}

/* ------------------------------ كود الإعداد (207/599) ------------------------------ */
function encodeCode(cfg) {                 // 207/599: كود قصير يتشارك (٦ حروف)
  const c = Object.assign({}, DEFAULTS, cfg || S.cfg);
  const ids = ['assault', 'medic', 'scout'];
  const ci = Math.max(0, ids.indexOf(c.cls));
  let flags = 0;
  if (c.revive) flags |= 1;
  if (c.ff) flags |= 2;
  if (c.chip) flags |= 4;
  if (c.tower) flags |= 8;
  if (c.balloon) flags |= 16;
  if (c.comeback) flags |= 32;
  const size = clamp(Math.round(num(c.squadSize, 4)), 1, 4);
  const bleed = clamp(Math.round(num(c.bleedSec, 45)), 10, 120);
  const n = size * 10000000 + bleed * 10000 + ci * 100 + flags;
  return 'S' + n.toString(36).toUpperCase();
}
function applyCode(str) {                  // بيقبل الكود القصير الجديد والشكل القديم SQ1-…
  if (typeof str !== 'string') return null;
  const raw = str.trim().toUpperCase();
  if (raw.indexOf('SQ1-') === 0) {
    const p = raw.split('-');
    if (p.length < 8) { say(T('sq_code_bad')); return null; }
    S.cfg.squadSize = clamp(Math.round(num(p[1], 4)), 1, 4);
    S.cfg.bleedSec = clamp(Math.round(num(p[2], 45)), 10, 120);
    S.cfg.revive = p[3] === '1';
    S.cfg.cls = CLASSES[p[4]] ? p[4] : 'assault';
    S.cfg.ff = p[5] === '1';
    S.cfg.chip = p[6] === '1';
    S.cfg.tower = p[7] === '1';
    saveCfg(S.cfg);
    say(T('sq_code_applied'), 1600);
    return S.cfg;
  }
  if (!/^S[0-9A-Z]{3,9}$/.test(raw)) { say(T('sq_code_bad')); return null; }
  const n = parseInt(raw.slice(1), 36);
  if (!isFinite(n) || n <= 0) { say(T('sq_code_bad')); return null; }
  const size = Math.floor(n / 10000000);
  const bleed = Math.floor(n / 10000) % 1000;
  const ci = Math.floor(n / 100) % 100;
  const flags = n % 100;
  S.cfg.squadSize = clamp(size, 1, 4);
  S.cfg.bleedSec = clamp(bleed, 10, 120);
  S.cfg.cls = ['assault', 'medic', 'scout'][clamp(ci, 0, 2)];
  S.cfg.revive = !!(flags & 1);
  S.cfg.ff = !!(flags & 2);
  S.cfg.chip = !!(flags & 4);
  S.cfg.tower = !!(flags & 8);
  S.cfg.balloon = !!(flags & 16);
  S.cfg.comeback = !!(flags & 32);
  saveCfg(S.cfg);
  say(T('sq_code_applied'), 1600);
  return S.cfg;
}

/* ------------------------------ init / destroy ------------------------------ */
/* 530: كل ماتش بيبدأ بحالة نضيفة (البرج والشريحة والإنعاش الذاتي بيرجعوا) */
function resetMatch() {
  S.downed = false; S.dead = false; S.bleed = 0; S.reviveT = 0; S.medicT = 0; S.medicWho = null;
  S.selfUsed = false; S.selfT = 0;
  S.chip = null; S.chipTaken = null; S.chipRespawn = 0; S.chipWho = null; S.chipTarget = null;
  S.towerUsed = false;
  S.balloonReady = true; S.balloonT = 0;
  S.comebackT = 0; S.comebackBot = null;
  S.abilityCd = 0; S.abilityOn = 0;
  S.pings.length = 0; S.chat.length = 0;
  S.hudSig = '';
}

export function init(ctx) {
  resetMatch();
  G = (ctx && (ctx.game || ctx)) || null;
  API = (ctx && ctx.api) || (ctx && ctx.modes) || null;
  S.cfg = loadCfg();
  S.ready = true;
  buildHud();
  setClass(S.cfg.cls);
  // 176: الإسقاط بدل الموت — بنستقبل الإصابة قبل ما player.js يقتل
  try {
    on(EV.PLAYER_HIT, (d) => {
      const P = player();
      if (!P || P.dead) return;
      if (S.downed) { if (P.hp <= 0) { P.hp = 1; bleedOut(); } return; }
      if (P.hp > 0) return;
      if (!canDown()) return;
      down();
    });
  } catch (e) {}
  // 741: لما البوت يموت، بيتحول لمصاب مرة واحدة لو الفريق بيسقط
  try {
    on(EV.KILL, () => { /* مكان للتقارير */ });
  } catch (e) {}
  API_REF = api();   // الكائن المسجّل في الـregistry بيفوّر على آخر instance
  return API_REF;
}
export function update(dt) { try { tick(dt); } catch (e) { /* الوحدة مبتوقفش اللعبة */ } }

function api() {
  return {
    state: () => ({ downed: S.downed, bleed: S.bleed, bleedMax: S.bleedMax, selfUsed: S.selfUsed,
      chip: S.chip, chipTaken: S.chipTaken, towerUsed: S.towerUsed, dead: S.dead, cfg: Object.assign({}, S.cfg),
      pings: S.pings.map(p => ({ color: p.color, x: p.x, z: p.z })), chat: S.chat.slice(),
      squad: squadList(), cls: S.cfg.cls, abilityCd: S.abilityCd, zoneStage: S.zoneStage }),
    down, revive, bleedOut, selfRevive, ping, chat, emote, setClass, orderFollow,
    callBalloon, startComeback, useTower, takeChip, useAbility,
    code: () => encodeCode(S.cfg), applyCode, cfg: () => Object.assign({}, S.cfg),
    toggleChat, pushChat,
    setCfg: (p) => { Object.assign(S.cfg, p || {}); saveCfg(S.cfg); return S.cfg; },
    squad: squadList, reviveTimeFor, encodeCode, applyCode, hud: () => hud, destroy
  };
}
function squadList() {
  const P = player();
  return [{ name: 'أنت', me: true, hp: P ? P.hp : 0, downed: S.downed, dead: !!(P && P.dead) }]
    .concat(mates().map(b => ({ name: b.name || 'بوت', hp: b.hp || 0, downed: !!b.downed,
      dead: b.alive === false || (b.m && b.m.visible === false) })));
}
function destroy() {
  clearMarkers();
  try { if (hud && hud.root && hud.root.parentNode) hud.root.parentNode.removeChild(hud.root); } catch (e) {}
  hud = null; S.ready = false;
}

/* ------------------------------ تسجيل + هوك ------------------------------ */
/* المستهلكين بينادوا get('squad').state() (player.js:33, lootinv.js:1170/1509).
   التسجيل بكائن بيفوّر على آخر instance — بدل {init, update} اللي كان بيرجّع undefined بهدوء. */
let API_REF = null;
const REG_API = { init, update };
for (const k of ['state', 'down', 'revive', 'bleedOut', 'selfRevive', 'ping', 'chat', 'emote', 'setClass',
                 'orderFollow', 'callBalloon', 'startComeback', 'useTower', 'takeChip', 'useAbility',
                 'code', 'applyCode', 'cfg', 'toggleChat', 'pushChat', 'setCfg', 'squad',
                 'reviveTimeFor', 'encodeCode', 'hud', 'destroy']) {
  REG_API[k] = (...a) => (API_REF && typeof API_REF[k] === 'function' ? API_REF[k](...a) : undefined);
}
register('squad', REG_API);
try {
  if (typeof window !== 'undefined') {
    window.__SQ = REG_API;   // نفس كائن الـregistry: بيفوّر على آخر instance — مش snapshot وقت الاستيراد
    window.__SQ_DOWN = () => down();
    window.__SQ_REVIVE = () => revive('test');
  }
} catch (e) {}

export const __test = {
  DEFAULTS, CLASSES, PING_COLORS, QUICK, EMOTES, ROLES,
  reviveTimeFor, zoneRule, reviveLifeAfter, encodeCode, applyCode, clamp, dist,
  state: () => S                       // مرجع للحالة الداخلية — للاختبارات بس
};
export default { init, update };
