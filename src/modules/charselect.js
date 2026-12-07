// src/modules/charselect.js — شاشة اختيار الشخصية (١٢ شخصية، كلهم مفتوحين من الأول).
//
// الشخصيات نفسها هي تنويعات character.js اللي البوتات بتلبسها: بنقرا
// www/assets/chars/variants.json (نفس اللي character.js بيقراه)، ولو الملف مش
// موجود بنشتغل على ١٢ تنويع مدمجين هنا عشان الشاشة ما تقعش أبدًا.
//
// اللي بيستخدمها من بره:
//   characters()        -> [{index,id,name,tint}]
//   selectedIndex()     -> رقم الشخصية المحفوظة
//   selected()          -> {index,id,name}
//   setCharacter(i|id)  -> تختار وتحفظ وترجّع الاختيار
//   squadName()         -> اسم الشخصية اللي تظهر للفريق بس
//   visibleName(who, isSquad) -> الاسم لو isSquad، وإلا null (مفيش اسم فوق الأعداء)
//   openCharSelect(), closeCharSelect(), isCharSelectOpen()
//   refresh()           -> تعيد قراءة variants.json
//
// التخزين: localStorage['maydan_char_v1'] = {v:1, id, i}
// الأحداث: 'charselect_change' {index,id,name}
// مفيش نت خارجي: الملف محلي تحت www/assets/ (زي character.js بالظبط).

import { register, on, emit, AD } from '../shared.js';
import { t } from '../strings.js';

const LS = 'maydan_char_v1';
const LS_SKINS = 'maydan_characters_v1';
const CARD_DIR = 'assets/chars/cards/';
const SKINS = ['desert', 'olive', 'night', 'city'];
const VARIANTS_URL = 'assets/chars/variants.json';
// عدد الشخصيات المعروضة: ٢٠ (كل التنويعات اللي في character.js). لو الأصول كبرت بعدين
// غيّر الرقم ده وبس — الشاشة بتاخد أول SHOW تنويع من variants.json.
const SHOW = 8;   // علي (٨:٠٩): «عايز ٨ شخصيات يعني بس»

// نصوص الشاشة: العربي من strings_ar.json لو موجود، وإلا الافتراضي اللي هنا.
const EN = {
  screen_characters: 'Characters', char_all_open: 'All characters unlocked',
  char_pick: 'Pick your character', char_saved: 'Saved', char_done: 'Done',
  char_hint: 'Your name shows to your squad only.', char_none: 'Character',
};
const FB = {
  screen_characters: 'الشخصيات', char_all_open: 'كل الشخصيات مفتوحة',
  char_pick: 'اختار شخصيتك', char_saved: 'اتحفظ', char_done: 'تم',
  char_hint: 'اسمك بيبان لفريقك بس.', char_none: 'شخصية',
  skin_desert: 'صحراوي', skin_olive: 'تمويه أخضر', skin_night: 'ليلي', skin_city: 'مدينة', skin_row: 'السكن',
};

// أسماء الشخصيات بالترتيب (تتستخدم لو variants.json مالوش أسماء)
const NAMES = ['صقر', 'نمر', 'فهد', 'ذئب', 'عقرب', 'صاعقة',
  'جبل', 'شبح', 'نسر', 'فارس', 'بركان', 'صياد',
  'رعد', 'خنجر', 'ظل', 'سهم', 'حجر', 'نجم', 'عاصف', 'أسد'];

// ٢٠ تنويع مدمج = نفس التنويعات العشرين اللي في www/assets/chars/variants.json بالظبط (char_01..char_20)،
// عشان لو الملف مش متاح الشاشة تفضل ماشية على نفس الشخصيات الحقيقية.
const FALLBACK_TINTS = [
  { id: 'char_01', shemagh: '#EBE8DE', jacket: '#5E644A', pants: '#80745C', litham: '#38342F' },
  { id: 'char_02', shemagh: '#D6C49E', jacket: '#5E644A', pants: '#80745C', litham: '#38342F' },
  { id: 'char_03', shemagh: '#6E7054', jacket: '#5E644A', pants: '#80745C', litham: '#38342F' },
  { id: 'char_04', shemagh: '#343436', jacket: '#5E644A', pants: '#80745C', litham: '#38342F' },
  { id: 'char_05', shemagh: '#34405C', jacket: '#5E644A', pants: '#80745C', litham: '#38342F' },
  { id: 'char_06', shemagh: '#EBE8DE', jacket: '#968462', pants: '#80745C', litham: '#38342F' },
  { id: 'char_07', shemagh: '#D6C49E', jacket: '#968462', pants: '#80745C', litham: '#38342F' },
  { id: 'char_08', shemagh: '#6E7054', jacket: '#968462', pants: '#80745C', litham: '#38342F' },
  { id: 'char_09', shemagh: '#343436', jacket: '#968462', pants: '#80745C', litham: '#38342F' },
  { id: 'char_10', shemagh: '#34405C', jacket: '#968462', pants: '#80745C', litham: '#38342F' },
  { id: 'char_11', shemagh: '#EBE8DE', jacket: '#6E7072', pants: '#686A6C', litham: '#38342F' },
  { id: 'char_12', shemagh: '#D6C49E', jacket: '#6E7072', pants: '#686A6C', litham: '#38342F' },
  { id: 'char_13', shemagh: '#6E7054', jacket: '#6E7072', pants: '#686A6C', litham: '#38342F' },
  { id: 'char_14', shemagh: '#343436', jacket: '#6E7072', pants: '#686A6C', litham: '#38342F' },
  { id: 'char_15', shemagh: '#34405C', jacket: '#6E7072', pants: '#686A6C', litham: '#38342F' },
  { id: 'char_16', shemagh: '#EBE8DE', jacket: '#38383A', pants: '#605040', litham: '#38342F' },
  { id: 'char_17', shemagh: '#D6C49E', jacket: '#38383A', pants: '#605040', litham: '#38342F' },
  { id: 'char_18', shemagh: '#6E7054', jacket: '#38383A', pants: '#605040', litham: '#38342F' },
  { id: 'char_19', shemagh: '#343436', jacket: '#38383A', pants: '#605040', litham: '#38342F' },
  { id: 'char_20', shemagh: '#34405C', jacket: '#38383A', pants: '#605040', litham: '#38342F' },
];

const C = { list: [], sel: 0, loading: false, loaded: false };
const el = { root: null, grid: null, cnt: null, toast: null, open: false };
let toastT = 0;

function xMark(){const w=document.createElement('span');w.style.cssText='position:relative;display:block;width:13px;height:13px';const a=document.createElement('i'),c=document.createElement('i');a.style.cssText=c.style.cssText='position:absolute;left:0;top:50%;width:100%;height:2px;background:#fff;border-radius:2px;margin-top:-1px';a.style.transform='rotate(45deg)';c.style.transform='rotate(-45deg)';w.appendChild(a);w.appendChild(c);return w;}
function tr(k) {
  const v = t(k);
  if (v && v !== k) return v;
  return FB[k] || k;
}

function h(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
}

const CSS = `
#mcs{position:fixed;inset:0;z-index:55;display:none;color:#f2eee2;font-family:system-ui,'Segoe UI',Tahoma,sans-serif;
 background:radial-gradient(125% 95% at 50% 0%,#222a35 0%,#12161c 45%,#080a0d 100%);
 direction:rtl;overflow:hidden;-webkit-user-select:none;user-select:none}
#mcs.on{display:block}
#mcs .sheet{position:relative;width:100%;max-width:760px;margin:0 auto;height:100%;display:flex;flex-direction:column;
 box-sizing:border-box;padding:calc(12px + env(safe-area-inset-top)) 14px calc(10px + env(safe-area-inset-bottom))}
#mcs .hd{display:flex;align-items:center;gap:10px;flex:none;min-height:44px}
#mcs .hd b{font-size:19px;font-weight:800;letter-spacing:.2px}
#mcs .hd .n{font-size:12px;opacity:.6;margin-inline-start:2px}
#mcs .hd .x{margin-inline-start:auto;width:38px;height:38px;border-radius:12px;background:#ffffff12;
 border:1px solid #ffffff26;display:flex;align-items:center;justify-content:center;font-size:16px;color:#f2eee2}
#mcs .hd .x:active{background:#ffffff22}
#mcs .sub{font-size:12.5px;opacity:.62;padding:4px 2px 10px;flex:none;line-height:1.5}
#mcs .grid{flex:1 1 auto;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:9px;
 grid-auto-rows:max-content;align-content:start;padding-bottom:8px;scrollbar-width:none}
#mcs .grid::-webkit-scrollbar{display:none}
#mcs .cd{position:relative;background:#ffffff0c;border:1px solid #ffffff1c;border-radius:16px;padding:7px 6px 6px;
 display:flex;flex-direction:column;align-items:center;gap:5px;box-sizing:border-box;overflow:hidden}
#mcs .cd:active{transform:scale(.985)}
#mcs .cd.on{background:#d8b45a24;border-color:#d8b45a;box-shadow:0 0 0 1px #d8b45a55 inset}
#mcs .cd .av{width:100%;aspect-ratio:1;border-radius:12px;overflow:hidden;background:#11161c;display:block}
#mcs .cd .av svg{width:100%;height:100%;display:block}
#mcs .cd .av img.avi{width:100%;height:100%;display:block;object-fit:cover}
#mcs .cd .nm{font-size:12.5px;font-weight:700;max-width:100%;overflow:hidden;text-overflow:ellipsis;
 white-space:nowrap;text-align:center}
#mcs .cd .num{position:absolute;top:5px;inset-inline-start:7px;font-size:10px;opacity:.5;font-weight:700}
#mcs .cd .ok{position:absolute;top:5px;inset-inline-end:6px;width:17px;height:17px;border-radius:50%;
 background:#d8b45a;color:#221a06;font-size:11px;font-weight:900;display:none;align-items:center;
 justify-content:center;line-height:1}
#mcs .cd.on .ok{display:flex}
#mcs .ft{position:relative;flex:none;display:flex;flex-direction:column;gap:8px;padding-top:8px}
#mcs .ft::before{content:'';position:absolute;left:0;right:0;top:-20px;height:20px;pointer-events:none;
 background:linear-gradient(to top,#0d1116ee,transparent)}
#mcs .ft .tip{font-size:11.5px;opacity:.55;text-align:center;line-height:1.5}
#mcs .ft .b{min-height:50px;border-radius:16px;display:flex;align-items:center;justify-content:center;
 font-size:17px;font-weight:800;background:linear-gradient(160deg,#e2be63,#c08f2c);border:1px solid #ffe9a8;
 color:#221a06;box-shadow:0 8px 22px #d8b45a33}
#mcs .ft .b:active{transform:scale(.99)}
#mcs .ft .skins{display:flex;gap:8px}
#mcs .ft .skins .sk{flex:1;text-align:center;font-size:13px;font-weight:700;padding:9px 0;border-radius:12px;
 background:#ffffff0e;border:1px solid #ffffff22;opacity:.72}
#mcs .ft .skins .sk.on{background:#d8b45a22;border-color:#d8b45a;opacity:1}
#mcs .tst{position:absolute;left:50%;bottom:86px;transform:translateX(-50%);background:#0d1116ee;
 border:1px solid #d8b45a66;color:#ffe9b0;font-size:13px;font-weight:700;padding:8px 16px;border-radius:12px;
 opacity:0;transition:opacity .18s;pointer-events:none;white-space:nowrap}
#mcs .tst.on{opacity:1}
@media (max-width:300px){
 #mcs .grid{grid-template-columns:repeat(2,1fr)}
 #mcs .cd .nm{font-size:12px}
}
@media (min-width:560px){
 #mcs .grid{grid-template-columns:repeat(4,1fr)}
}
`;

function injectCss() {
  if (document.getElementById('mcs-css')) return;
  const s = h('style', null, CSS);
  s.id = 'mcs-css';
  document.head.appendChild(s);
}

// ---------- الشخصيات ----------
function tintOf(v) {
  const o = {};
  for (const k of ['shemagh', 'jacket', 'pants', 'litham']) {
    const c = v && v[k];
    o[k] = (typeof c === 'string' && c) ? c : null;
  }
  return o;
}

// السكن المختار لكل شخصية — محفوظ مع اختيار الشخصية
function skinOf(v, skin) {
  const s = (v && v.skins) || null;
  if (s && skin && s[skin]) return skin;
  if (s && s.desert) return 'desert';
  return 'desert';
}
function paletteOf(v, skin) {
  const s = (v && v.skins && v.skins[skin]) || {};
  const c = s.colors || {};
  return {
    cloth: c.cloth || '#c3b184', cloth2: c.cloth2 || '#a89772', web: c.web || '#7d7259',
    leather: c.leather || '#5b4a38', skin: c.skin || '#8d6a4f', hair: c.hair || '#241d17',
    dark: c.dark || '#3a342b', team: (v && v.team_color) || '#1F6FE0',
  };
}

function nameOf(v, i) {
  const cand = [v && v.name, v && v.ar, v && v.label];
  for (const c of cand) if (typeof c === 'string' && c.trim()) return c.trim();
  return NAMES[i % NAMES.length];
}

function skinFor(c) {
  let m = {};
  try { m = JSON.parse(localStorage.getItem(LS_SKINS) || '{}') || {}; } catch (e) { m = {}; }
  return skinOf(c && c.spec, m[c && c.id]);
}

function setSkin(skin) {
  const c = C.list[C.sel];
  if (!c) return;
  let m = {};
  try { m = JSON.parse(localStorage.getItem(LS_SKINS) || '{}') || {}; } catch (e) { m = {}; }
  m[c.id] = skin;
  try { localStorage.setItem(LS_SKINS, JSON.stringify(m)); } catch (e) {}
  renderGrid();
  toast(tr('char_saved'));
  emit('charselect_change', { index: C.sel, id: c.id, name: c.name, skin });
}

function markSkins() {
  if (!el.root) return;
  const cur = skinFor(C.list[C.sel]);
  const btns = el.root.querySelectorAll('.skins .sk');
  for (let i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].dataset.skin === cur);
}

function buildList(raw) {
  const out = [];
  const arr = (raw && raw.variants) || [];
  for (let i = 0; i < arr.length && out.length < SHOW; i++) {
    const v = arr[i] || {};
    out.push({
      index: i,
      id: (v.id != null ? String(v.id) : 'v' + i),
      name: nameOf(v, i),
      tint: tintOf(v),
      spec: v,
    });
  }
  if (!out.length) {
    for (let i = 0; i < FALLBACK_TINTS.length && i < SHOW; i++) {
      out.push({ index: i, id: FALLBACK_TINTS[i].id, name: NAMES[i % NAMES.length], tint: FALLBACK_TINTS[i], spec: null });
    }
  }
  return out;
}

function readSaved() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return null;
    const j = JSON.parse(raw);
    if (!j || typeof j !== 'object') return null;
    return { id: j.id != null ? String(j.id) : null, i: Number.isFinite(+j.i) ? +j.i : 0 };
  } catch (e) { return null; }
}

function writeSaved(rec) {
  try { localStorage.setItem(LS, JSON.stringify({ v: 1, id: rec.id, i: rec.index })); } catch (e) {}
}

function resolveSel() {
  const saved = readSaved();
  let i = 0;
  if (saved) {
    const byId = C.list.findIndex(x => x.id === saved.id);
    if (byId >= 0) i = byId;
    else if (saved.i >= 0 && saved.i < C.list.length) i = saved.i;
  }
  C.sel = i;
  return i;
}

export function refresh() {
  C.loaded = false;
  C.loading = false;
  return load();
}

function load() {
  if (C.loaded) return Promise.resolve(C.list);
  if (C.loading) return C.loading;
  const done = raw => {
    C.list = buildList(raw);
    resolveSel();
    C.loaded = true;
    C.loading = false;
    if (el.grid) renderGrid();
    return C.list;
  };
  let p;
  try {
    if (typeof fetch === 'function') {
      p = fetch(VARIANTS_URL).then(r => (r && r.ok ? r.json() : null)).catch(() => null);
    } else p = Promise.resolve(null);
  } catch (e) { p = Promise.resolve(null); }
  C.loading = p.then(done, () => done(null));
  return C.loading;
}

// ---------- الواجهة ----------
function avatarSvg(spec, skin) {
  const v = spec || {};
  const p = paletteOf(v, skinOf(v, skin));
  const head = v.head || 'helmet';
  const face = v.face || 'clean';
  const gear = v.gear || 'vest';
  const w = Math.max(0.88, Math.min(1.18, v.wscale || 1));
  const hs = Math.max(0.94, Math.min(1.07, v.hscale || 1));
  const tw = 24 * w;
  let s = '';
  s += '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3440"/><stop offset="1" stop-color="#141a20"/></linearGradient></defs>';
  s += '<rect width="100" height="100" fill="url(#bg)"/>';
  s += '<g transform="translate(50,100) scale(' + hs.toFixed(3) + ') translate(-50,-100)">';
  // جسم
  s += '<path d="M50,58 c' + (-tw) + ',0 ' + (-tw - 5) + ',9 ' + (-tw - 7) + ',42 L' + (50 + tw + 7) + ',100 c' + (-2) + ',-33 ' + (-7) + ',-42 ' + (-tw - 7) + ',-42 z" fill="' + p.cloth + '"/>';
  s += '<rect x="46" y="50" width="8" height="10" fill="' + p.skin + '"/>';
  // راس
  s += '<ellipse cx="50" cy="42" rx="12.4" ry="14.2" fill="' + p.skin + '"/>';
  // عتاد الصدر
  if (gear === 'vest') s += '<rect x="' + (50 - tw * 0.62) + '" y="61" width="' + (tw * 1.24) + '" height="17" rx="3" fill="' + p.cloth2 + '"/>';
  if (gear === 'chestrig') {
    s += '<rect x="' + (50 - tw * 0.9) + '" y="64" width="' + (tw * 1.8) + '" height="4" fill="' + p.web + '"/>';
    s += '<rect x="' + (50 - tw * 0.9) + '" y="71" width="' + (tw * 1.8) + '" height="4" fill="' + p.web + '"/>';
    s += '<rect x="42" y="65" width="6" height="9" rx="1" fill="' + p.cloth2 + '"/><rect x="52" y="65" width="6" height="9" rx="1" fill="' + p.cloth2 + '"/>';
  }
  if (gear === 'pack') {
    s += '<rect x="' + (50 - tw - 8) + '" y="60" width="6" height="26" rx="2" fill="' + p.cloth2 + '"/>';
    s += '<rect x="' + (50 + tw + 2) + '" y="60" width="6" height="26" rx="2" fill="' + p.cloth2 + '"/>';
    s += '<rect x="43" y="60" width="4" height="16" fill="' + p.web + '"/><rect x="53" y="60" width="4" height="16" fill="' + p.web + '"/>';
  }
  if (gear === 'bandolier') {
    s += '<path d="M38,59 L64,84" stroke="' + p.web + '" stroke-width="4"/>';
    s += '<rect x="44" y="66" width="5" height="5" fill="' + p.cloth2 + '"/><rect x="50" y="71" width="5" height="5" fill="' + p.cloth2 + '"/><rect x="56" y="76" width="5" height="5" fill="' + p.cloth2 + '"/>';
  }
  if (gear === 'satchel') {
    s += '<path d="M40,58 L58,82" stroke="' + p.web + '" stroke-width="3"/>';
    s += '<rect x="' + (50 + tw - 2) + '" y="80" width="12" height="10" rx="2" fill="' + p.leather + '"/>';
  }
  if (gear === 'belt') {
    s += '<rect x="' + (50 - tw * 0.92) + '" y="80" width="' + (tw * 1.84) + '" height="5" fill="' + p.leather + '"/>';
    s += '<rect x="42" y="85" width="7" height="7" rx="1" fill="' + p.cloth2 + '"/><rect x="52" y="85" width="7" height="7" rx="1" fill="' + p.cloth2 + '"/>';
  }
  // لون الفريق: شريط على الصدر وباتش كتف
  s += '<rect x="' + (50 - tw * 0.55) + '" y="59" width="' + (tw * 1.1) + '" height="3" fill="' + p.team + '"/>';
  s += '<rect x="' + (50 + tw - 1) + '" y="62" width="5" height="7" rx="1" fill="' + p.team + '"/>';
  // غطا الراس
  if (head === 'helmet' || head === 'helmet_bare') {
    s += '<path d="M36.5,41 a13.5,15 0 0 1 27,0 l0.8,4 l-28.6,0 z" fill="' + p.cloth2 + '"/>';
    s += '<rect x="35" y="44" width="30" height="2.6" rx="1" fill="' + p.dark + '"/>';
    if (head === 'helmet') s += '<rect x="39" y="37" width="22" height="6" rx="2" fill="' + p.dark + '"/>';
  } else if (head === 'cap') {
    s += '<path d="M37.5,40 a12.5,13 0 0 1 25,0 z" fill="' + p.cloth + '"/>';
    s += '<rect x="44" y="39" width="22" height="3.4" rx="1.7" fill="' + p.cloth2 + '"/>';
  } else if (head === 'boonie') {
    s += '<path d="M38.5,39 a11.5,12.5 0 0 1 23,0 z" fill="' + p.cloth + '"/>';
    s += '<ellipse cx="50" cy="39.5" rx="21" ry="4" fill="' + p.cloth2 + '"/>';
  } else if (head === 'beret') {
    s += '<ellipse cx="52" cy="33.5" rx="15" ry="6.4" fill="' + p.cloth + '" transform="rotate(-9 52 33.5)"/>';
    s += '<rect x="56" y="29" width="4" height="3" fill="' + p.team + '"/>';
  } else if (head === 'turban') {
    s += '<ellipse cx="50" cy="35" rx="15" ry="7" fill="' + p.cloth + '"/>';
    s += '<ellipse cx="50" cy="30" rx="13.5" ry="6" fill="' + p.cloth2 + '"/>';
    s += '<ellipse cx="50" cy="26" rx="11" ry="5" fill="' + p.cloth + '"/>';
    s += '<path d="M64,34 l6,14 l-5,1 l-5,-13 z" fill="' + p.cloth + '"/>';
  } else if (head === 'shemagh' || head === 'shemagh_litham') {
    s += '<path d="M50,24 c11,0 16,7 16,15 l0,5 c-3,2 -5,-1 -6,-3 l-20,0 c-1,2 -3,5 -6,3 l0,-5 c0,-8 5,-15 16,-15 z" fill="' + p.cloth + '"/>';
    s += '<path d="M34,37 l-6,16 l6,2 l5,-14 z" fill="' + p.cloth + '" opacity=".92"/>';
    s += '<path d="M66,37 l6,16 l-6,2 l-5,-14 z" fill="' + p.cloth + '" opacity=".92"/>';
    s += '<ellipse cx="50" cy="27" rx="13" ry="5.5" fill="' + p.cloth2 + '"/>';
    if (head === 'shemagh_litham') s += '<rect x="40" y="43" width="20" height="10" rx="3" fill="' + p.dark + '"/>';
  }
  // دقن
  if (face === 'mustache') s += '<rect x="44" y="47" width="12" height="3" rx="1.5" fill="' + p.hair + '"/>';
  if (face === 'goatee') {
    s += '<rect x="44" y="47" width="12" height="3" rx="1.5" fill="' + p.hair + '"/>';
    s += '<ellipse cx="50" cy="54" rx="5" ry="5.4" fill="' + p.hair + '"/>';
  }
  if (face === 'beard') {
    s += '<path d="M38,43 c0,13 5,19 12,19 s12,-6 12,-19 c0,0 -3,7 -12,7 s-12,-7 -12,-7 z" fill="' + p.hair + '"/>';
    s += '<rect x="44" y="47" width="12" height="3" rx="1.5" fill="' + p.hair + '"/>';
  }
  if (face === 'stubble') s += '<path d="M39,45 c0,10 5,15 11,15 s11,-5 11,-15" fill="none" stroke="' + p.hair + '" stroke-width="2.4" opacity=".5"/>';
  s += '</g></svg>';
  return s;
}

function renderGrid() {
  const g = el.grid;
  if (!g) return;
  g.innerHTML = '';
  C.list.forEach((c, i) => {
    const d = h('div', 'cd' + (i === C.sel ? ' on' : ''));
    d.dataset.i = String(i);
    d.appendChild(h('span', 'num', AD(i + 1)));
    const ok = h('span', 'ok', '✓');
    d.appendChild(ok);
    const av = h('div', 'av');
    const skin = skinFor(c);
    const img = new Image();
    img.className = 'avi';
    img.alt = '';
    img.decoding = 'async';
    img.onerror = () => { av.innerHTML = avatarSvg(c.spec, skin); };   // fallback: رسمة 2D
    img.src = CARD_DIR + (c.id || 'char_01') + '-' + skin + '.jpg';
    av.appendChild(img);
    d.appendChild(av);
    d.appendChild(h('div', 'nm', c.name));
    d.addEventListener('click', () => setCharacter(i));
    g.appendChild(d);
  });
  if (el.cnt) el.cnt.textContent = '· ' + AD(C.list.length);
  markSkins();
}

function toast(msg) {
  if (!el.toast) return;
  el.toast.textContent = msg;
  el.toast.classList.add('on');
  toastT = performance.now() + 1400;
}

function build() {
  if (el.root) return;
  injectCss();
  const root = h('div');
  root.id = 'mcs';
  root.setAttribute('dir', 'rtl');
  const sheet = h('div', 'sheet');
  const hd = h('div', 'hd');
  hd.appendChild(h('b', null, tr('screen_characters')));
  const cnt = h('span', 'n', '');
  hd.appendChild(cnt);
  const x = h('div', 'x'); x.style.display='grid'; x.style.placeItems='center'; x.appendChild(xMark());
  x.addEventListener('click', closeCharSelect);
  hd.appendChild(x);
  const sub = h('div', 'sub', tr('char_pick') + ' — ' + tr('char_all_open'));
  const grid = h('div', 'grid');
  const ft = h('div', 'ft');
  ft.appendChild(h('div', 'tip', tr('char_hint')));
  const chips = h('div', 'skins');
  for (const k of SKINS) {
    const c = h('div', 'sk', tr('skin_' + k));
    c.dataset.skin = k;
    c.addEventListener('click', () => setSkin(k));
    chips.appendChild(c);
  }
  ft.appendChild(chips);
  const b = h('div', 'b', tr('char_done'));
  b.addEventListener('click', closeCharSelect);
  ft.appendChild(b);
  const tst = h('div', 'tst', '');
  sheet.appendChild(hd); sheet.appendChild(sub); sheet.appendChild(grid); sheet.appendChild(ft); sheet.appendChild(tst);
  root.appendChild(sheet);
  root.addEventListener('click', e => { if (e.target === root) closeCharSelect(); });
  document.body.appendChild(root);
  el.root = root; el.grid = grid; el.cnt = cnt; el.toast = tst;
}

// ---------- الواجهة البرمجية ----------
export function characters() { return C.list.map(c => ({ index: c.index, id: c.id, name: c.name, tint: c.tint })); }

export function selectedIndex() { return C.sel; }

// السكن المختار للشخصية الحالية (بيتمرر لـcharacter.make)
export function selectedSkin() { return skinFor(C.list[C.sel]); }

export function selected() {
  const c = C.list[C.sel] || C.list[0] || null;
  return c ? { index: C.sel, id: c.id, name: c.name } : { index: 0, id: null, name: tr('char_none') };
}

export function setCharacter(who) {
  if (!C.list.length) load();
  let i = -1;
  if (typeof who === 'number') i = who;
  else if (typeof who === 'string') {
    i = C.list.findIndex(x => x.id === who);
    if (i < 0 && /^\d+$/.test(who)) i = +who;
  }
  if (!(i >= 0 && i < C.list.length)) i = 0;
  C.sel = i;
  const c = C.list[i];
  writeSaved(c);
  if (el.grid) {
    const cards = el.grid.children;
    for (let k = 0; k < cards.length; k++) cards[k].classList.toggle('on', k === i);
  }
  markSkins();
  emit('charselect_change', { index: i, id: c.id, name: c.name });
  if (el.root && el.open) toast(tr('char_saved'));
  return selected();
}

// اسم الشخصية بيظهر للفريق بس — الأعداء ما يشوفوش اسمك
export function squadName() { return selected().name; }

export function visibleName(who, isSquad) {
  if (!isSquad) return null;
  if (who === undefined || who === null) return squadName();
  const c = C.list.find(x => x.id === String(who) || x.index === +who);
  return c ? c.name : squadName();
}

export function openCharSelect() {
  build();
  load().then(() => {
    renderGrid();
    el.root.classList.add('on');
    el.open = true;
  });
}

export function closeCharSelect() {
  if (!el.root) return;
  el.root.classList.remove('on');
  el.open = false;
  toastT = 0;
  if (el.toast) el.toast.classList.remove('on');
}

export function isCharSelectOpen() { return el.open; }

register('charselect', {
  init(ctx) {
    load();
    on('charselect_open', () => openCharSelect());
    // خطاف للتست من الكونسول أو من الهارنس
    try {
      window.__CHAR = {
        characters, selected, selectedIndex, setCharacter,
        open: openCharSelect, close: closeCharSelect, refresh, squadName, visibleName,
      };
    } catch (e) {}
  },
  update(dt, now) {
    if (toastT && now > toastT) { if (el.toast) el.toast.classList.remove('on'); toastT = 0; }
  },
});

export default { openCharSelect, closeCharSelect, selected, selectedIndex, setCharacter, characters, squadName, visibleName };
