// src/modules/weaponsscreen.js — شاشة الأسلحة والملحقات (REQS #343)
//
// شاشة واحدة بالسكرول: كل سلاح بأرقامه، وتحته الملحقات اللي تتركب عليه. كل الأسلحة
// مفتوحة من الأول، مفيش قفل ولا شراء.
//
// المصادر (كلها محلية، مفيش نسخة تانية من الأرقام):
//   src/data.js                    — WEAPONS (اسم، ذخيرة، ضرر، معدل نار، مخزن) وAMMO (أسماء الذخيرة)
//   www/assets/data/wpn_specs.json — SPEC[id]: الفئة وmount_rail وname_en
//   www/assets/i18n/strings_ar.json — أسماء الملحقات attach_* (عن طريق t())
//   assets-optics/manifest.json    — العدسات والملحقات اللي ليها موديلات (٧ عدسات، ٦ ملحقات)
//
// مهم للمهندس: الريبو فيه mount_rail لكل سلاح، لكن مفيش جدول توافق مكتوب (أي سلاح
// يقبل أنهي ملحق). fitsFor() تحت هي المكان الوحيد للتوافق، ومبنية على mount_rail
// وفئة السلاح. لو عندك جدول توافق رسمي، بدّل fitsFor() بس ومحتاجش تلمس حاجة تانية.
//
// اللي بيستخدمها من بره:
//   open() close() isOpen() list()
//   get('weaponsscreen') من أي وحدة، أو window.__WSCREEN في الهارنس.
// مفيش تعديل على أي ملف تاني: الشاشة بتبني الـCSS والـDOM بنفسها، وبتضيف زرار
// «الأسلحة والملحقات» جوه شاشة الإعدادات (#mset) لو موجودة.
import { register } from '../shared.js';
import { WEAPONS, AMMO, SPEC } from '../data.js';
import { t, has } from '../strings.js';

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

// ---------- النصوص ----------
const FALLBACK = {
  attach_red_dot: 'نقطة حمراء', attach_scope_2x: 'منظار ٢×', attach_scope_4x: 'منظار ٤×',
  attach_scope_8x: 'منظار ٨×', attach_suppressor: 'كاتم صوت', attach_compensator: 'مخفف ارتداد',
  attach_flash_hider: 'مخفي لهب', attach_ext_mag: 'مخزن موسّع', attach_quick_mag: 'مخزن سريع',
  attach_grip_vertical: 'مقبض عمودي', attach_grip_angled: 'مقبض مائل', attach_stock: 'مسند كتف',
  attach_laser: 'ليزر جانبي',
  attach_scope_3x: 'منظار ٣×', attach_scope_6x: 'منظار ٦×', attach_scope_15x: 'منظار ١٥×',
 attach_choke: 'خانق الشوزن', attach_duckbill: 'فوهة مفرودة',
  attach_quick_ext_mag: 'مخزن موسّع سريع', attach_grip_thumb: 'مقبض الإبهام',
  attach_grip_half: 'نص المقبض', attach_grip_light: 'مقبض خفيف',
  attach_cheek_pad: 'وسادة الخد', attach_bullet_loops: 'حلقات رصاص',
};
const S_ = (key, fb) => (has(key) ? t(key) : (FALLBACK[key] || fb || key));
// اسم الملحق بالعربي — بتستخدمه شاشة الملحقات (attach.js) عشان الأسماء في مكان واحد
export const attachLabel = (a) => S_('attach_' + a, a);
const TXT = {
  title: () => (has('screen_weapons') ? t('screen_weapons') + ' والملحقات' : 'الأسلحة والملحقات'),
  sub: (n) => 'كل الأسلحة مفتوحة من الأول — ' + AR(n) + ' سلاح',
  close: () => (has('menu_back') ? t('menu_back') : 'رجوع'),
  entry: () => (has('screen_weapons') ? t('screen_weapons') + ' والملحقات' : 'الأسلحة والملحقات'),
  all: () => 'الكل',
  ammo: () => (has('hud_ammo') ? t('hud_ammo') : 'الذخيرة'),
  dmg: () => (has('result_damage') ? t('result_damage') : 'الضرر'),
  rpm: () => 'معدل النار',
  mag: () => 'المخزن',
  auto: () => 'آلي',
  single: () => 'فردي',
  none: () => 'مفيش ملحقات',
  noAmmo: () => 'بدون ذخيرة',
  atts: () => 'الملحقات اللي تتركب',
  empty: () => 'مفيش أسلحة في الفئة دي',
};

// ---------- التوافق (المكان الوحيد) ----------
// mount_rail من wpn_specs.json: picatinny / ak_side / bolt_scope / integrated / none
const OPTIC_ALL = ['red_dot', 'scope_2x', 'scope_3x', 'scope_4x', 'scope_6x', 'scope_8x'];
const MUZZLE = ['suppressor', 'compensator', 'flash_hider'];
const MAG = ['ext_mag', 'quick_mag', 'quick_ext_mag'];
const GRIP = ['grip_vertical', 'grip_angled', 'grip_thumb', 'grip_half', 'grip_light'];

// نوع كل ملحق — بتستخدمه شاشة الملحقات (attach.js) عشان تعرف كل ملحق مكانه.
export const SLOT_OF = {
  flashlight: 'light',
  red_dot: 'optic', scope_2x: 'optic', scope_3x: 'optic', scope_4x: 'optic',
  scope_6x: 'optic', scope_8x: 'optic', scope_15x: 'optic',
  suppressor: 'muzzle', compensator: 'muzzle', flash_hider: 'muzzle', choke: 'muzzle', duckbill: 'muzzle',
  ext_mag: 'mag', quick_mag: 'mag', quick_ext_mag: 'mag',
  grip_vertical: 'grip', grip_angled: 'grip', grip_thumb: 'grip', grip_half: 'grip', grip_light: 'grip',
  stock: 'stock', cheek_pad: 'stock', bullet_loops: 'stock', laser: 'laser',
};

// spec = صف wpn_specs.json (مش موجود للأسلحة الجديدة)، w = صف data.js كبديل
// القاعدة اللي في الريبو: mount_rail + فئة السلاح. السلاح الجديد بيعرّف الاتنين في data.js.
export function fitsFor(spec, w) {
  spec = spec || {}; w = w || {};
  const cat = spec.category_en || w.cat || '';
  const rail = spec.mount_rail || w.rail || 'none';
  const out = [];
  if (rail === 'picatinny') out.push(...OPTIC_ALL);
  else if (rail === 'ak_side') out.push('red_dot', 'scope_3x', 'scope_4x');
  else if (rail === 'bolt_scope') {
    out.push('scope_4x', 'scope_6x', 'scope_8x');
    if ((w.id || spec.id) === 'awm') out.push('scope_15x');   // ١٥× للأوم بس
  }
  else if (!(cat === 'sniper' && rail === 'none')) out.push('red_dot');   // ليفر (Win94): مفيش عدسة
  if (cat === 'ar' || cat === 'smg' || cat === 'lmg') {
    out.push(...MUZZLE, ...MAG, ...GRIP, 'stock', 'laser');
  } else if (cat === 'sniper') {
    out.push(...MUZZLE, ...MAG, 'stock', 'cheek_pad', 'laser');
    if (rail === 'picatinny') out.push(...GRIP);
    if (rail === 'bolt_scope') out.push('bullet_loops');
  } else if (cat === 'shotgun') {
    out.push('choke', 'duckbill', 'bullet_loops');
  }
  return out;
}

// ---------- بناء القائمة من الداتا ----------
const CAT_ORDER = ['ar', 'smg', 'lmg', 'sniper', 'shotgun', 'pistol', 'melee', 'throwable'];
function buildList() {
  const rows = [];
  for (const id in WEAPONS) {
    const w = WEAPONS[id] || {};
    const s = SPEC[id] || {};
    const ammoAr = w.ammo ? ((AMMO[w.ammo] && AMMO[w.ammo].ar) || w.ammo) : '';
    const name = (s.name_ar && String(s.name_ar).trim()) || w.ar || id;
    rows.push({
      id,
      name,
      en: s.name_en && s.name_en !== name ? s.name_en : '',
      cat: s.category || ({ar:'بندقية آلية',smg:'رشاش',lmg:'رشاش خفيف',sniper:'قناصة',shotgun:'شوزن',pistol:'مسدس'}[w.cat] || 'غير مصنّف'),
      catEn: s.category_en || w.cat || 'zz',
      ammo: ammoAr,
      dmg: typeof w.dmg === 'number' ? w.dmg : 0,
      rpm: typeof w.rpm === 'number' ? w.rpm : 0,
      mag: typeof w.mag === 'number' ? w.mag : 0,
      auto: !!w.auto,
      fits: fitsFor(s, w),
    });
  }
  const ci = c => { const i = CAT_ORDER.indexOf(c); return i < 0 ? 99 : i; };
  rows.sort((a, b) => ci(a.catEn) - ci(b.catEn) || b.dmg - a.dmg || a.name.localeCompare(b.name));
  return rows;
}

// ---------- الحالة ----------
const S = { open: false, el: null, css: false, rows: null, cat: '*', mo: null, key: null };

// ---------- الستايل ----------
function injectCss() {
  if (S.css || document.getElementById('ws-css')) { S.css = true; return; }
  const s = document.createElement('style');
  s.id = 'ws-css';
  s.textContent = `
#ws{position:fixed;inset:0;z-index:74;display:none;direction:rtl;color:#f2eee2;
  font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
  background:radial-gradient(125% 95% at 50% 0%,#222a35 0%,#12161c 45%,#080a0d 100%);overflow:hidden}
#ws.on{display:flex;flex-direction:column}
#ws *{box-sizing:border-box}
#ws .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:0 0 auto;
  padding:calc(10px + env(safe-area-inset-top)) 14px 6px}
#ws .ttl{font-size:19px;font-weight:800;letter-spacing:.2px}
#ws .sub{font-size:12.5px;opacity:.62;margin-top:3px}
#ws .x{background:#ffffff14;border:1px solid #ffffff2b;color:#fff;border-radius:999px;
  padding:9px 15px;font-size:13.5px;font-family:inherit;min-height:40px;touch-action:manipulation}
#ws .fl{flex:0 0 auto;display:flex;gap:7px;overflow-x:auto;padding:6px 14px 8px;
  scrollbar-width:none;-webkit-overflow-scrolling:touch}
#ws .fl::-webkit-scrollbar{display:none}
#ws .f{flex:none;padding:9px 13px;border-radius:12px;background:#ffffff0f;border:1px solid #ffffff22;
  color:#f2eee2;font-family:inherit;font-size:13.5px;min-height:40px;touch-action:manipulation}
#ws .f.on{background:#d8b45a2e;border-color:#d8b45a;color:#ffe9b0;font-weight:700}
#ws .list{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;
  padding:2px 12px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:9px}
#ws .w{background:#ffffff0a;border:1px solid #ffffff1c;border-radius:14px;padding:10px 12px;
  display:flex;flex-direction:column;gap:8px}
#ws .r1{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
#ws .nm{font-size:16px;font-weight:800}
#ws .en{font-size:11px;opacity:.5;letter-spacing:.3px}
#ws .tag{margin-inline-start:auto;font-size:10.5px;padding:3px 8px;border-radius:999px;
  background:#d8b45a1f;border:1px solid #d8b45a55;color:#ffe9b0;flex:none}
#ws .mode{font-size:10.5px;padding:3px 8px;border-radius:999px;background:#ffffff12;
  border:1px solid #ffffff26;opacity:.85;flex:none}
#ws .st{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#ws .st div{background:#ffffff08;border:1px solid #ffffff14;border-radius:11px;padding:6px 4px;
  text-align:center;min-width:0}
#ws .st span{display:block;font-size:10px;opacity:.6;margin-bottom:2px;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
#ws .st b{font-size:15px;font-weight:800;color:#ffe9b0;display:block;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
#ws .at{display:flex;flex-direction:column;gap:5px}
#ws .at .lb{font-size:10.5px;letter-spacing:.3px;color:#d8b45a;font-weight:700}
#ws .at .ch{display:flex;flex-wrap:wrap;gap:5px}
#ws .at .ch i{font-style:normal;font-size:11.5px;padding:4px 9px;border-radius:999px;
  background:#ffffff0f;border:1px solid #ffffff1f;color:#e8e2d2}
#ws .at .no{font-size:11.5px;opacity:.5}
#ws .none{text-align:center;font-size:13px;opacity:.6;padding:26px 0}
`;
  document.head.appendChild(s);
  S.css = true;
}

// ---------- بناء الشاشة ----------
function build() {
  if (S.el) return S.el;
  injectCss();
  const root = document.createElement('div');
  root.id = 'ws';
  root.setAttribute('dir', 'rtl');
  root.innerHTML = `
  <div class="hd"><div><div class="ttl"></div><div class="sub"></div></div>
    <button class="x" type="button"></button></div>
  <div class="fl"></div>
  <div class="list"></div>`;
  document.body.appendChild(root);
  S.el = root;
  root.querySelector('.x').textContent = TXT.close();
  root.querySelector('.x').addEventListener('click', e => { e.preventDefault(); close(); });
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('mousedown', e => e.stopPropagation());
  return root;
}

function ensureRows() {
  if (!S.rows) S.rows = buildList();
  return S.rows;
}

function renderFilters() {
  const root = build();
  const fl = root.querySelector('.fl');
  fl.innerHTML = '';
  const cats = [];
  for (const r of ensureRows()) if (!cats.some(c => c.cat === r.cat)) cats.push({ cat: r.cat, en: r.catEn });
  const mk = (label, key) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'f' + (S.cat === key ? ' on' : '');
    b.textContent = label;
    b.addEventListener('click', e => {
      e.preventDefault(); S.cat = key; renderFilters(); renderList();
      const on = fl.querySelector('.f.on'); if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'center', block: 'nearest' });
    });
    fl.appendChild(b);
  };
  mk(TXT.all(), '*');
  for (const c of cats) mk(c.cat, c.cat);
}

function card(r) {
  const el = document.createElement('div');
  el.className = 'w';
  el.dataset.id = r.id;
  const r1 = document.createElement('div'); r1.className = 'r1';
  const nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = r.name;
  r1.appendChild(nm);
  if (r.en) { const en = document.createElement('div'); en.className = 'en'; en.textContent = r.en; r1.appendChild(en); }
  const mode = document.createElement('div'); mode.className = 'mode';
  mode.textContent = r.ammo ? (r.auto ? TXT.auto() : TXT.single()) : '';
  if (!r.ammo) mode.remove(); else r1.appendChild(mode);
  const tag = document.createElement('div'); tag.className = 'tag'; tag.textContent = r.cat;
  r1.appendChild(tag);
  el.appendChild(r1);

  const st = document.createElement('div'); st.className = 'st';
  const cell = (label, val) => {
    const d = document.createElement('div');
    const s = document.createElement('span'); s.textContent = label;
    const b = document.createElement('b'); b.textContent = val;
    d.appendChild(s); d.appendChild(b);
    st.appendChild(d);
  };
  cell(TXT.ammo(), r.ammo || '—');
  cell(TXT.dmg(), AR(r.dmg));
  cell(TXT.rpm(), AR(r.rpm));
  cell(TXT.mag(), r.mag ? AR(r.mag) : '—');
  el.appendChild(st);

  const at = document.createElement('div'); at.className = 'at';
  const lb = document.createElement('div'); lb.className = 'lb'; lb.textContent = TXT.atts();
  at.appendChild(lb);
  if (r.fits.length) {
    const ch = document.createElement('div'); ch.className = 'ch';
    for (const a of r.fits) {
      const i = document.createElement('i');
      i.textContent = S_('attach_' + a, a);
      ch.appendChild(i);
    }
    at.appendChild(ch);
  } else {
    const no = document.createElement('div'); no.className = 'no'; no.textContent = TXT.none();
    at.appendChild(no);
  }
  el.appendChild(at);
  return el;
}

function renderList() {
  const root = build();
  const list = root.querySelector('.list');
  list.innerHTML = '';
  const rows = ensureRows().filter(r => S.cat === '*' || r.cat === S.cat);
  if (!rows.length) {
    const d = document.createElement('div'); d.className = 'none'; d.textContent = TXT.empty();
    list.appendChild(d);
    return;
  }
  const frag = document.createDocumentFragment();
  for (const r of rows) frag.appendChild(card(r));
  list.appendChild(frag);
}

function paintHeader() {
  const root = build();
  root.querySelector('.ttl').textContent = TXT.title();
  root.querySelector('.sub').textContent = TXT.sub(ensureRows().length);
}

// ---------- فتح وقفل ----------
function open(cat) {
  const root = build();
  if (cat) S.cat = cat;
  paintHeader();
  renderFilters();
  renderList();
  root.classList.add('on');
  S.open = true;
  const list = root.querySelector('.list'); if (list) list.scrollTop = 0;
  if (!S.key) {
    S.key = e => { if (e.key === 'Escape' && S.open) { e.preventDefault(); close(); } };
    window.addEventListener('keydown', S.key);
  }
  return true;
}
function close() { if (S.el) S.el.classList.remove('on'); S.open = false; return true; }
function isOpen() { return S.open; }
function list() { return ensureRows().map(r => r.id); }

// ---------- زرار في الإعدادات ----------
function injectEntry() {
  const set = document.getElementById('mset');
  if (!set) return;
  const host = set.querySelector('.body') || set;
  if (host.querySelector('#ws-entry')) return;
  const row = document.createElement('button');
  row.id = 'ws-entry';
  row.type = 'button';
  row.textContent = TXT.entry();
  row.style.cssText = 'margin:4px 0 0;display:block;width:100%;min-height:46px;' +
    'border-radius:14px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;' +
    'font-family:inherit;font-size:16px;touch-action:manipulation';
  row.addEventListener('click', e => { e.preventDefault(); open(); });
  host.appendChild(row);
}
function watchSettings() {
  if (S.mo || typeof MutationObserver === 'undefined' || !document.body) return;
  S.mo = new MutationObserver(() => { if (document.getElementById('mset')) injectEntry(); });
  S.mo.observe(document.body, { childList: true, subtree: true });
}

register('weaponsscreen', {
  init() {
    if (document.body) { build(); watchSettings(); }
    if (typeof window !== 'undefined') {
      window.__WSCREEN = { open, close, isOpen, list, state: () => ({ open: S.open, cat: S.cat, count: ensureRows().length }) };
    }
  },
  /* شاشة — بتتحدث بالـDOM مش باللوب، بس لازم يبقى موجود
     (shared.js بينادي m.update على كل موديول مسجّل) */
  update() { },
});
