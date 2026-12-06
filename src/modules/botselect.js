// botselect.js — شاشة اختيار البوتات وقوتهم (بند ٦٩: «انت تختار البوتات وقوتها»).
//
// وحدة مستقلة: register('botselect',{init,update}) — مش بتلمس أي ملف تاني.
// المهندس بيضيف سطر واحد في main.js: import './modules/botselect.js';
//
// اللي بتعمله:
//   • شاشة فيها عدد البوتات (٢–١٢) و٥ مستويات صعوبة، بتكتب cfg.bots و cfg.level.
//   • بتكتب في نفس مكان باقي إعدادات المباراة: localStorage['maydan_match_cfg_v1']،
//     وبتستخدم menu.setCfg() لو وحدة المينيو مسجّلة، فالماتش الجاي بيمشي على الاختيار.
//   • لو فتحتها واللاعب جوه ماتش، «تم» بتعيد توليد البوتات على طول (نفس عدد/مستوى الاختيار).
//
// اللي بيستخدمها من بره: open() close() isOpen() choice() setChoice({bots,level}) apply()
//   startMatch() — وشاشة الاختيار مفتوحة بالزرار الجانبي «البوتات»، أو من الكود.
//
// المستويات: نفس ترتيب جدول DIFF في src/modules/bots.js (٠..٤) ونفس أرقامه،
// والأسماء من strings_ar.json (bot_level_1..5). main.js فيه جدول DIFF قديم بأسماء تانية
// (سهل/عادي/صعب/محترف/أسطوري) وبيقرا cfg.level كأنه ١..٥؛ الوحدة دي بتكتب ٠..٤ زي
// menu.js بالظبط، لأن ده المسار اللي بيستخدمه bots.spawn فعلاً.
import { register, get, AD, clamp } from '../shared.js';
import { t } from '../strings.js';
import { sfx } from '../audio.js';
// واجهة المينيو العامة (setCfg / cfg / isOpen / startMatch) — موجودة كـ exports في menu.js،
// ومش موجودة على الـ object المسجّل في registry (المسجّل فيه init/update بس).
import * as menuApi from './menu.js';

const LS_CFG = 'maydan_match_cfg_v1';
const DEF = { bots: 8, level: 2 };
const MIN_BOTS = 2, MAX_BOTS = 12;

// نسخة من أرقام DIFF (bots.js) — للعرض بس، الترتيب نفسه ٠..٤
const LEVELS = [
  { react: 850, dmg: 8, hp: 90 },
  { react: 600, dmg: 10, hp: 100 },
  { react: 420, dmg: 12, hp: 110 },
  { react: 300, dmg: 15, hp: 120 },
  { react: 190, dmg: 17, hp: 140 },
];

const FB_AR = {
  botselect_title: 'البوتات وقوتهم',
  botselect_count: 'عدد البوتات',
  botselect_level: 'مستوى الصعوبة',
  botselect_apply: 'تم',
  botselect_start: 'ابدأ المباراة',
  botselect_open: 'البوتات',
  botselect_summary: '{n} بوت · مستوى {lv}',
  botselect_hint: 'العدد من ٢ لـ١٢. المستوى بيغيّر دقة البوت وسرعته وصحته.',
  botselect_done: 'اتحفظ — الماتش الجاي بالاختيار ده',
  botselect_live: 'اتطبّق على الماتش الحالي',
  botselect_no_menu: 'المينيو مش جاهز، الاختيار اتحفظ للمرة الجاية',
  lv_1: 'مبتدئ', lv_2: 'سهل', lv_3: 'متوسط', lv_4: 'صعب', lv_5: 'خبير',
};
const FB_EN = {
  botselect_title: 'Bots and difficulty',
  botselect_count: 'Bot count',
  botselect_level: 'Difficulty',
  botselect_apply: 'Done',
  botselect_start: 'Start match',
  botselect_open: 'Bots',
  botselect_summary: '{n} bots · level {lv}',
  botselect_hint: 'From 2 to 12 bots. The level changes bot accuracy, speed and health.',
  botselect_done: 'Saved — next match uses this',
  botselect_live: 'Applied to the current match',
  botselect_no_menu: 'Menu not ready, saved for next time',
  lv_1: 'Rookie', lv_2: 'Easy', lv_3: 'Medium', lv_4: 'Hard', lv_5: 'Expert',
};

let lang = 'ar';
let S = read();
const el = { root: null, body: null, sum: null, tst: null, btn: null };
let toastT = 0, open_ = false;

// ---------- أدوات ----------
function tr(k, vars) {
  let s;
  if (lang === 'en') s = FB_EN[k] || FB_AR[k] || k;
  else {
    const v = t(k);
    s = (v && v !== k) ? v : (FB_AR[k] || k);
  }
  if (vars) for (const kk in vars) s = s.split('{' + kk + '}').join(String(vars[kk]));
  return s;
}
function h(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
}
function levelName(i) { return tr('lv_' + (i + 1)) || tr('bot_level_' + (i + 1)); }
function readLang() {
  try {
    const s = get('settings');
    if (s && typeof s.getSettings === 'function') {
      const v = s.getSettings();
      if (v && v.lang) return v.lang === 'en' ? 'en' : 'ar';
    }
    const l = localStorage.getItem('maydan_lang');
    if (l === 'en' || l === 'ar') return l;
  } catch (e) {}
  return 'ar';
}

// ---------- الحالة ----------
function read() {
  const d = { bots: DEF.bots, level: DEF.level };
  try {
    const raw = localStorage.getItem(LS_CFG);
    if (raw) {
      const j = JSON.parse(raw);
      if (j && typeof j === 'object') {
        if (typeof j.bots === 'number' && isFinite(j.bots)) d.bots = clamp(Math.round(j.bots), MIN_BOTS, MAX_BOTS);
        if (typeof j.level === 'number' && isFinite(j.level)) d.level = clamp(Math.round(j.level), 0, LEVELS.length - 1);
      }
    }
  } catch (e) {}
  return d;
}

// المينيو ممكن تكون: menu.js المستوردة، أو وحدة مسجّلة باسم 'menu' فيها setCfg،
// أو window.__MENU (اللي menu.js بيعمله في init). أي واحدة فيهم تكفي.
function menuRef() {
  try { if (menuApi && typeof menuApi.setCfg === 'function') return menuApi; } catch (e) {}
  const m = get('menu');
  if (m && typeof m.setCfg === 'function') return m;
  try { if (typeof window !== 'undefined' && window.__MENU) return window.__MENU; } catch (e) {}
  return null;
}

function write(patch) {
  if (patch) {
    if (patch.bots != null) S.bots = clamp(Math.round(+patch.bots || 0), MIN_BOTS, MAX_BOTS);
    if (patch.level != null) S.level = clamp(Math.round(+patch.level || 0), 0, LEVELS.length - 1);
  }
  const out = { bots: S.bots, level: S.level };
  const menu = menuRef();
  if (menu && typeof menu.setCfg === 'function') {
    try { menu.setCfg(out); return out; } catch (e) { console.warn('[botselect] menu.setCfg', e); }
  }
  // مفيش مينيو مسجّلة: بنكتب نفس المفتاح اللي menu.js بيقرا منه
  try {
    let cur = {};
    try { cur = JSON.parse(localStorage.getItem(LS_CFG) || '{}') || {}; } catch (e) { cur = {}; }
    cur.bots = out.bots; cur.level = out.level;
    localStorage.setItem(LS_CFG, JSON.stringify(cur));
  } catch (e) { console.warn('[botselect] save', e); }
  return out;
}

// تطبيق على الماتش الجاري (لو اللعبة شغالة). الاختيار للماتش الجاي بيتم عن طريق cfg.
function applyLive() {
  const menu = menuRef();
  const inMenu = !!(menu && typeof menu.isOpen === 'function' && menu.isOpen());
  if (inMenu) return 'saved';
  const base = (menu && typeof menu.cfg === 'function') ? (menu.cfg() || {}) : {};
  const opts = { relation: base.relation || 'against', team: base.team || 'green' };
  const bots = get('bots');
  try {
    if (bots && typeof bots.spawn === 'function') { bots.spawn(S.bots, S.level, opts); return 'live'; }
    if (window.__T && typeof window.__T.setBots === 'function') { window.__T.setBots(S.bots, S.level); return 'live'; }
  } catch (e) { console.warn('[botselect] live apply', e); }
  return 'saved';
}

// ---------- الرسم ----------
function injectCss() {
  if (document.getElementById('bsel-css')) return;
  const css = `
#bsel{position:fixed;left:0;right:0;top:96px;bottom:0;z-index:60;display:none;
 background:#06070ad9;direction:rtl;color:#f2eee2;font-family:'Cairo',sans-serif;
 -webkit-tap-highlight-color:transparent}
#bsel.on{display:flex;align-items:center;justify-content:center}
#bsel .card{width:100%;max-width:380px;max-height:calc(100% - 16px);display:flex;flex-direction:column;
 background:#14150ffa;border:1px solid #ffffff1f;border-radius:18px;overflow:hidden;
 box-shadow:0 18px 50px #000a;margin:8px}
#bsel .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;
 padding:11px 16px 9px;border-bottom:1px solid #ffffff14;flex:none}
#bsel .hd b{font-size:17px;font-weight:800}
#bsel .x{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 background:#ffffff12;border:1px solid #ffffff22;font-size:15px;color:#f2eee2}
#bsel .bd{overflow:auto;padding:12px 16px 4px;flex:1 1 auto;min-height:0}
#bsel .sec{margin-bottom:11px}
#bsel .lbl{font-size:12px;font-weight:700;letter-spacing:.3px;opacity:.62;margin-bottom:8px}
#bsel .step{display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:10px}
#bsel .pm{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;
 font-size:26px;font-weight:700;background:#ffffff12;border:1px solid #ffffff26;color:#f2eee2;user-select:none}
#bsel .pm:active{background:#ffffff22}
#bsel .pm.off{opacity:.32}
#bsel .v{min-width:86px;text-align:center;font-size:34px;font-weight:900;line-height:1;
 color:#e2be63;font-variant-numeric:tabular-nums}
#bsel .v small{display:block;font-size:11px;font-weight:600;opacity:.5;color:#f2eee2;margin-top:4px}
#bsel .chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#bsel .ch{min-width:40px;padding:7px 0;text-align:center;border-radius:10px;font-size:14px;font-weight:700;
 background:#ffffff0f;border:1px solid #ffffff1a;color:#f2eee2}
#bsel .ch.on{background:#e2be63;border-color:#e2be63;color:#1a1508}
#bsel .lv{display:flex;align-items:center;gap:11px;padding:7px 11px;border-radius:13px;margin-bottom:6px;
 background:#ffffff0a;border:1px solid #ffffff14}
#bsel .lv.on{background:#e2be631a;border-color:#e2be6399}
#bsel .lv .n{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 font-size:13px;font-weight:800;background:#ffffff14;flex:none}
#bsel .lv.on .n{background:#e2be63;color:#1a1508}
#bsel .lv .tx{min-width:0}
#bsel .lv .nm{font-size:15px;font-weight:800;line-height:1.25}
#bsel .lv .st{font-size:11px;opacity:.55;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bsel .hint{font-size:11.5px;opacity:.45;text-align:center;margin:2px 0 10px}
#bsel .sum{font-size:14px;font-weight:700;text-align:center;padding:9px;border-radius:12px;
 background:#ffffff0d;border:1px dashed #ffffff20;margin-bottom:11px}
#bsel .sum b{color:#e2be63}
#bsel .ft{display:flex;gap:8px;padding:0 16px 14px;flex:none}
#bsel .ft div{flex:1;text-align:center;padding:13px 8px;border-radius:14px;font-size:15px;font-weight:800}
#bsel .ok{background:#ffffff16;border:1px solid #ffffff2a;color:#f2eee2}
#bsel .go{background:#e2be63;border:1px solid #e2be63;color:#1a1508}
#bsel .tst{position:absolute;left:0;right:0;bottom:74px;text-align:center;font-size:12.5px;opacity:0;
 transition:opacity .2s;color:#c8e6a0}
#bselbtn{position:fixed;left:10px;top:64px;z-index:45;height:34px;padding:0 12px 0 10px;display:flex;
 align-items:center;gap:6px;border-radius:17px;background:#0b0c0acc;border:1px solid #ffffff2b;
 color:#e2be63;font:700 11.5px 'Cairo',sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
#bselbtn svg{width:15px;height:15px;display:block}
#bselbtn.off{display:none}
@media (max-height:620px){#bsel .v{font-size:30px}#bsel .pm{width:44px;height:44px;font-size:22px}
 #bsel .lv{padding:6px 9px}#bsel .hint{display:none}}
`;
  const s = h('style', null, css);
  s.id = 'bsel-css';
  document.head.appendChild(s);
}

function build() {
  if (el.root) return;
  injectCss();

  const btn = h('div', null, '');
  btn.id = 'bselbtn';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.2" r="3.2"/>' +
    '<path d="M5.4 19.4c0-3.4 2.9-5.6 6.6-5.6s6.6 2.2 6.6 5.6z"/>' +
    '<circle cx="19.4" cy="9" r="2.1"/><path d="M16.6 13.2c2.6.2 4.6 1.9 4.6 4.4h-3.4c0-1.7-.5-3.2-1.2-4.4z"/>' +
    '<circle cx="4.6" cy="9" r="2.1"/><path d="M7.4 13.2c-2.6.2-4.6 1.9-4.6 4.4h3.4c0-1.7.5-3.2 1.2-4.4z"/></svg>';
  btn.appendChild(h('span', null, tr('botselect_open')));
  btn.addEventListener('click', () => open());
  document.body.appendChild(btn);
  el.btn = btn;

  const root = h('div');
  root.id = 'bsel';
  const card = h('div', 'card');
  const hd = h('div', 'hd');
  hd.appendChild(h('b', null, tr('botselect_title')));
  const x = h('div', 'x', '✕');
  x.addEventListener('click', close);
  hd.appendChild(x);
  const body = h('div', 'bd');
  const tst = h('div', 'tst', '');
  card.appendChild(hd); card.appendChild(body); card.appendChild(tst);
  const ft = h('div', 'ft');
  const ok = h('div', 'ok', tr('botselect_apply'));
  ok.addEventListener('click', () => { apply(); close(); });
  const go = h('div', 'go', tr('botselect_start'));
  go.addEventListener('click', () => startMatch());
  ft.appendChild(ok); ft.appendChild(go);
  card.appendChild(ft);
  root.appendChild(card);
  root.addEventListener('click', e => { if (e.target === root) close(); });
  document.body.appendChild(root);
  el.root = root; el.body = body; el.tst = tst;
}

function render() {
  if (!el.body) return;
  const b = el.body;
  b.innerHTML = '';

  // العدد
  const c1 = h('div', 'sec');
  c1.appendChild(h('div', 'lbl', tr('botselect_count')));
  const step = h('div', 'step');
  const minus = h('div', 'pm' + (S.bots <= MIN_BOTS ? ' off' : ''), '−');
  const val = h('div', 'v', AD(S.bots));
  val.appendChild(h('small', null, lang === 'en' ? 'bots' : 'بوت'));
  const plus = h('div', 'pm' + (S.bots >= MAX_BOTS ? ' off' : ''), '+');
  minus.addEventListener('click', () => setChoice({ bots: S.bots - 1 }));
  plus.addEventListener('click', () => setChoice({ bots: S.bots + 1 }));
  step.appendChild(plus); step.appendChild(val); step.appendChild(minus); // RTL: + على اليمين
  c1.appendChild(step);

  const chips = h('div', 'chips');
  for (let n = MIN_BOTS; n <= MAX_BOTS; n++) {
    const c = h('div', 'ch' + (n === S.bots ? ' on' : ''), AD(n));
    c.addEventListener('click', () => setChoice({ bots: n }));
    chips.appendChild(c);
  }
  c1.appendChild(chips);
  b.appendChild(c1);

  // المستوى
  const c2 = h('div', 'sec');
  c2.appendChild(h('div', 'lbl', tr('botselect_level')));
  for (let i = 0; i < LEVELS.length; i++) {
    const L = LEVELS[i];
    const row = h('div', 'lv' + (i === S.level ? ' on' : ''));
    row.appendChild(h('div', 'n', AD(i + 1)));
    const tx = h('div', 'tx');
    tx.appendChild(h('div', 'nm', levelName(i)));
    tx.appendChild(h('div', 'st',
      (lang === 'en'
        ? 'reaction ' + L.react + ' ms · damage ' + L.dmg + ' · health ' + L.hp
        : 'رد فعل ' + AD(L.react) + ' مللي · ضرر ' + AD(L.dmg) + ' · صحة ' + AD(L.hp))));
    row.appendChild(tx);
    row.addEventListener('click', () => setChoice({ level: i }));
    c2.appendChild(row);
  }
  c2.appendChild(h('div', 'hint', tr('botselect_hint')));
  b.appendChild(c2);

  // الملخّص
  el.sum = h('div', 'sum');
  el.sum.innerHTML = '';
  el.sum.appendChild(document.createTextNode(tr('botselect_summary', { n: AD(S.bots), lv: levelName(S.level) })));
  b.appendChild(el.sum);
}

function toast(s) {
  if (!el.tst) return;
  el.tst.textContent = s;
  el.tst.style.opacity = 1;
  toastT = performance.now() + 1600;
}

// ---------- الواجهة ----------
export function choice() { return { bots: S.bots, level: S.level }; }

export function setChoice(patch) {
  write(patch);
  if (el.body) render();
  return choice();
}

export function apply() {
  write();
  const r = applyLive();
  toast(r === 'live' ? tr('botselect_live') : tr('botselect_done'));
  return choice();
}

export function startMatch() {
  write();
  const menu = menuRef();
  if (menu && typeof menu.startMatch === 'function') {
    close();
    try { menu.startMatch({ bots: S.bots, level: S.level }); return true; }
    catch (e) { console.warn('[botselect] startMatch', e); }
  }
  // مفيش مينيو: نطبّق على الجاري ونقول للمستخدم
  applyLive();
  toast(tr('botselect_no_menu'));
  return false;
}

// الشاشة بتبدأ تحت المصغرة (27vmin فوق يمين) عشان متداخلش معاها.
// لو المصغرة مش ظاهرة (المينيو)، بتبدأ من 96px.
function placeTop() {
  let top = 96;
  try {
    const mp = document.querySelector('#ph-map');
    if (mp) { const r = mp.getBoundingClientRect(); if (r.height > 4) top = Math.max(96, Math.round(r.bottom) + 8); }
  } catch (e) {}
  el.root.style.top = top + 'px';
}

export function open() {
  build();
  placeTop();
  lang = readLang();
  S = read();
  render();
  if (el.root.querySelector('.hd b')) el.root.querySelector('.hd b').textContent = tr('botselect_title');
  el.root.classList.add('on');
  if (el.btn) el.btn.classList.add('off');
  open_ = true;
  try { sfxSafe('menu_open'); } catch (e) {}
}

export function close() {
  if (!el.root) return;
  el.root.classList.remove('on');
  if (el.btn) el.btn.classList.remove('off');
  open_ = false;
  try { sfxSafe('menu_close'); } catch (e) {}
}

export function isOpen() { return open_; }

function sfxSafe(name) {
  try { if (sfx && typeof sfx.ui === 'function') sfx.ui(name); } catch (e) {}
}

register('botselect', {
  init(ctx) {
    lang = readLang();
    S = read();
    build();
    // الأصوات من audio.js بتتظبط لو الوحدة موجودة، وإلا الشاشة بتشتغل من غير صوت
    try {
      if (typeof window !== 'undefined') window.__BOTSELECT = { open, close, isOpen, choice, setChoice, apply, startMatch };
    } catch (e) {}
  },
  update(dt, now) {
    if (toastT && now > toastT && el.tst) { el.tst.style.opacity = 0; toastT = 0; }
  },
});
