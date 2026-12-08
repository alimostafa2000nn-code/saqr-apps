// src/modules/loadout.js — شاشة الأسلحة (REQS #343): كل أسلحة اللعبة بخاماتها وأسمائها،
// واختيار سلاح البداية.
//
// المصادر (كلها محلية):
//   www/assets/wpn/manifest.json — ٣٤ سلاح: الملف، الخامات، الأبعاد، أوضاع اليد والتصويب.
//   src/data.js — الأسماء العربية والذخيرة والضرر لكل سلاح.
//
// اللي بيستخدمها من بره:
//   open() close() isOpen() weapon() setWeapon(id) list()
//   get('loadout') من أي وحدة تانية، أو window.__LOADOUT في الهارنس.
// التخزين: localStorage['maydan_loadout_v1'] = {weapon:'m416'}
//   وكمان بيبلّغ شاشة المنيو عبر get('menu').setCfg({weapon}) لو موجودة.
//   السلاح الثانوي في مفتاح تاني maydan_loadout2_v1 = {weapon2:'akm'|null} —
//   القديم ما اتغيّرش خالص، وقراءة main.js لـW.slots[0] زي ما هي.
//
// الشاشة: تاب «أساسي / ثانوي»، كل كارت عليه ٤ أرقام (ضرر · مدى · نار · دقة)،
// وزرار «ابدأ» بينزّل الماتش بالسلاحين. لو حد ما فتحش الشاشة، مسار اللعب زي ما هو.
//
// مفيش تعديل على أي ملف تاني: الشاشة بتبني الـCSS والـDOM بنفسها، وبتضيف زرار
// «الأسلحة» جوه شاشة الإعدادات (#mset) لو موجودة.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register, get } from '../shared.js';
import { WEAPONS, AMMO } from '../data.js';
import { t, has } from '../strings.js';
// وقت «ابدأ» بس: بنكتب الخانتين في W ونعمل equip للأولى. مفيش لمسة على قراءة main.js
// (W.slots[0] بتتقرأ من main.js:1860 زي ما هي — إحنا بنكتب بعد ما الماتش يبدأ).
import { W as WPN, equip as equipSlot } from './weapons.js';

const LS = 'maydan_loadout_v1';
const LS2 = 'maydan_loadout2_v1';   // السلاح الثانوي — مفتاح جديد، القديم ما اتغيّرش
const DEF = 'm416';
const NONE_ID = '__none';
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
// نفس بالِت خامات main.js بالظبط، عشان السلاح يبان في الشاشة زي ما هو في اللعب
const WC = {
  wpn_grip_rubber: 0x1c1c1c, wpn_gunmetal: 0x3a3d40, wpn_polymer_black: 0x222426,
  wpn_steel_blued: 0x2c3a4a, wpn_steel_polished: 0x9aa0a6,
  wpn_wood_light_worn: 0xa9824f, wpn_wood_walnut_dark: 0x5a3a22,
};
const TXT = {
  title: () => (has('loadout_title') ? t('loadout_title') : 'الأسلحة'),
  sub: () => (has('loadout_sub') ? t('loadout_sub') : 'اختر سلاح البداية'),
  pick: () => (has('loadout_pick') ? t('loadout_pick') : 'اختيار'),
  close: () => (has('loadout_close') ? t('loadout_close') : 'رجوع'),
  chosen: () => (has('loadout_chosen') ? t('loadout_chosen') : 'مختار'),
  menu: () => (has('loadout_menu') ? t('loadout_menu') : 'الأسلحة'),
  ammo: () => (has('loadout_ammo') ? t('loadout_ammo') : 'ذخيرة'),
  loading: () => (has('loadout_loading') ? t('loadout_loading') : 'بيتحمّل…'),
  start: () => (has('loadout_start') ? t('loadout_start') : 'ابدأ'),
  prim: () => (has('loadout_prim') ? t('loadout_prim') : 'أساسي'),
  sec: () => (has('loadout_sec') ? t('loadout_sec') : 'ثانوي'),
  none: () => (has('loadout_none') ? t('loadout_none') : 'بدون سلاح ثانوي'),
  dmg: () => (has('loadout_dmg') ? t('loadout_dmg') : 'ضرر'),
  rng: () => (has('loadout_rng') ? t('loadout_rng') : 'مدى'),
  rof: () => (has('loadout_rof') ? t('loadout_rof') : 'نار'),
  acc: () => (has('loadout_acc') ? t('loadout_acc') : 'دقة'),
  ctl: () => (has('loadout_ctl') ? t('loadout_ctl') : 'التحكم'),
  aim: () => (has('loadout_aim') ? t('loadout_aim') : 'التصويب'),
  exp: () => (has('loadout_exp') ? t('loadout_exp') : 'متفجرات'),
  tac: () => (has('loadout_tac') ? t('loadout_tac') : 'تكتيكي'),
};

const S = {
  man: null, ids: [], sel: DEF, saved: DEF,
  slot: 'p', pickP: DEF, pickS: null,   // الخانة اللي بتتعدّل دلوقتي + اختيار كل خانة
  open: false, el: null, css: false, cards: {}, mo: null,
  pv: null, pvLoading: false, pvToken: 0, pvId: null,
  lastW: 0, lastH: 0,
  pvOwned: [],   // geometry/material/texture بتاعة الموديل المعروض — بتتنضّف لما نحمّل غيره
};

function readSaved() {
  try {
    const j = JSON.parse(localStorage.getItem(LS) || '{}');
    return typeof j.weapon === 'string' ? j.weapon : DEF;
  } catch (e) { return DEF; }
}
function writeSaved(id) {
  try { localStorage.setItem(LS, JSON.stringify({ weapon: id })); } catch (e) {}
  try { const m = get('menu'); if (m && typeof m.setCfg === 'function') m.setCfg({ weapon: id }); } catch (e) {}
}
// السلاح الثانوي: مفتاح منفصل تماماً — أي حد بيقرا المفتاح القديم مش بيتأثر
function readSaved2() {
  try {
    const j = JSON.parse(localStorage.getItem(LS2) || '{}');
    return typeof j.weapon2 === 'string' ? j.weapon2 : null;
  } catch (e) { return null; }
}
function writeSaved2(id) {
  try { localStorage.setItem(LS2, JSON.stringify({ weapon2: id || null })); } catch (e) {}
}
function nameOf(id) {
  const w = WEAPONS[id];
  return (w && w.ar) ? w.ar : String(id).replace(/_/g, ' ').toUpperCase();
}
// الأرقام من WEAPONS (data.js): dmg/rpm/range/spreadAds كلها متعبّية من wpn_specs.json.
// الدقة مش رقم خام في الداتا: هي زاوية انتشار التصويب بالدرجات (spread_ads)،
// وبنقلبها لمقياس ١٠٠ (انتشار أقل = دقة أعلى). الرقم مش من ببجي، ده مقياسنا.
function metaOf(id) {
  const w = WEAPONS[id] || {};
  const sp = (typeof w.spreadAds === 'number') ? w.spreadAds
    : (typeof w.spreadHip === 'number' ? w.spreadHip : null);
  const acc = (sp == null) ? 0 : Math.max(5, Math.min(99, Math.round(100 - sp * 21)));
  return {
    ammo: (w.ammo && AMMO[w.ammo]) ? AMMO[w.ammo].ar : '',
    tier: typeof w.tier === 'number' ? w.tier : 0,
    mag: w.mag || 0,
    dmg: w.dmg || 0,
    rpm: w.rpm || 0,
    range: Math.round(w.range || 0),
    acc,
  };
}

// ---------- الستايل ----------
function injectCss() {
  if (S.css || document.getElementById('lo-css')) { S.css = true; return; }
  const s = document.createElement('style');
  s.id = 'lo-css';
  s.textContent = `
#lo{position:fixed;inset:0;z-index:72;display:none;direction:rtl;
  font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;
  background:linear-gradient(180deg,#0e131b,#070a0f);overflow:hidden}
#lo.on{display:flex;flex-direction:column}
#lo *{box-sizing:border-box}
#lo .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:12px 14px 8px;flex:0 0 auto}
#lo .ttl{font-size:19px;font-weight:800}
#lo .sub{font-size:12.5px;opacity:.62;margin-top:2px}
#lo .x{background:#ffffff14;border:1px solid #ffffff2b;color:#fff;border-radius:999px;
  padding:8px 15px;font-size:13.5px;font-family:inherit;touch-action:manipulation}
#lo .wrap{flex:1 1 auto;min-height:0;display:flex;gap:8px;padding:0 10px 4px}
/* عمود الخانات المرقّم على اليمين — زي شاشة العتاد */
#lo .rail{flex:0 0 auto;width:54px;display:flex;flex-direction:column;gap:6px}
#lo .rail button{flex:0 0 auto;height:47px;border-radius:11px;border:1px solid #ffffff1a;
  background:#0d131c;color:#e6ecf5;font-family:inherit;font-size:16px;font-weight:800;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  touch-action:manipulation;padding:0}
#lo .rail button .k{font-size:8.5px;font-weight:600;opacity:.5;line-height:1;max-width:100%;
  overflow:hidden;white-space:nowrap}
#lo .rail button.on{border-color:#e0a52e;background:#e0a52e1c;color:#f7e2ae;
  box-shadow:inset 0 0 0 1px #e0a52e66}
#lo .rail button.on .k{opacity:.85}
#lo .rail button:disabled{opacity:.32}
/* قائمة الأسلحة — عمود رفيع جنب المعاينة */
#lo .list{flex:0 0 116px;min-height:0;overflow-y:auto;overflow-x:hidden;display:flex;
  flex-direction:column;gap:5px;padding:1px 0}
#lo .list button{flex:0 0 auto;min-height:31px;border-radius:9px;border:1px solid #ffffff14;
  background:#0d131c;color:#dde5ef;font-family:inherit;font-size:11.5px;font-weight:600;
  padding:0 8px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  touch-action:manipulation}
#lo .list button.on{border-color:#e0a52e;background:#e0a52e22;color:#f7e2ae;font-weight:800}
#lo .list button.none{border-style:dashed;opacity:.85;text-align:center}
/* المعاينة في النص */
#lo .pv{flex:1 1 auto;min-width:0;position:relative;border-radius:16px;overflow:hidden;
  border:1px solid #ffffff12;
  background:radial-gradient(75% 85% at 50% 34%,#4a5768 0%,#2b3644 42%,#141b25 78%,#0c1017 100%)}
#lo .pv:before{content:'';position:absolute;inset:-8%;pointer-events:none;
  background:radial-gradient(closest-side,#9fb2c8aa,#63748a66 55%,transparent 78%);
  filter:blur(26px);opacity:.45}
#lo .pv canvas{display:block;position:relative;width:100%;height:100%;max-width:100%}
#lo .pv .st{position:absolute;inset:auto 0 8px 0;text-align:center;font-size:12px;opacity:.6}
#lo .pv .nm{position:absolute;top:9px;right:12px;font-size:13.5px;font-weight:800;opacity:.92}
#lo .pv .am{position:absolute;top:9px;left:12px;font-size:11.5px;opacity:.6}
/* لوحة الإحصائيات على الشمال: مخطط خماسي + ٥ سطور بأشرطة */
#lo .side{flex:0 0 254px;min-height:0;display:flex;flex-direction:column;gap:6px;
  border:1px solid #ffffff10;border-radius:14px;background:#0b111a99;padding:8px 10px}
#lo .rd{flex:0 0 auto;height:min(44%,236px);min-height:0;position:relative}
#lo .rd canvas{display:block;position:relative;width:100%;height:100%}
#lo .srows{flex:0 0 auto;display:flex;flex-direction:column;gap:6px}
#lo .sr{display:flex;align-items:center;gap:8px;font-size:11px;line-height:1;min-height:19px}
#lo .sr .l{flex:0 0 52px;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
#lo .sr .b{flex:1 1 auto;height:5px;border-radius:3px;background:#ffffff1a;overflow:hidden}
#lo .sr .b i{display:block;height:100%;width:0;border-radius:3px;
  background:linear-gradient(90deg,#d8b45a,#f0d68c);transition:width .18s ease-out}
#lo .sr .v{flex:0 0 44px;text-align:left;font-weight:800;color:#f7e6b4;font-size:15px;letter-spacing:.3px;font-variant-numeric:tabular-nums}
#lo .ft{flex:0 0 auto;padding:6px 10px 12px;display:flex;gap:8px;align-items:center}
#lo .cur{flex:1 1 auto;min-width:0;font-size:12px;opacity:.62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lo button.pick{flex:0 0 auto;min-height:46px;padding:0 16px;border-radius:13px;
  border:1px solid #ffffff26;background:#ffffff12;color:#fff;font-family:inherit;
  font-size:13px;font-weight:700;touch-action:manipulation}
#lo button.go{flex:0 0 auto;min-height:54px;padding:0 46px;border:0;border-radius:15px;
  font-family:inherit;font-size:19px;font-weight:800;color:#1a1205;letter-spacing:.4px;
  background:linear-gradient(180deg,#f7d98c,#e0a52e);touch-action:manipulation;
  box-shadow:0 6px 18px #e0a52e40}
#lo button.go:disabled{opacity:.45;box-shadow:none}
#lo button:active{transform:translateY(1px)}
`;
  document.head.appendChild(s);
  S.css = true;
}

// ---------- بناء الشاشة ----------
function build() {
  if (S.el) return S.el;
  injectCss();
  const root = document.createElement('div');
  root.id = 'lo';
  root.setAttribute('dir', 'rtl');
  root.innerHTML = `
  <div class="hd">
    <div><div class="ttl"></div><div class="sub"></div></div>
    <button class="x" type="button"></button>
  </div>
  <div class="wrap">
    <div class="rail"></div>
    <div class="list"></div>
    <div class="pv"><div class="nm"></div><div class="am"></div><div class="st"></div></div>
    <div class="side"><div class="rd"></div><div class="srows"></div></div>
  </div>
  <div class="ft"><div class="cur"></div><button class="pick" type="button"></button><button class="go" type="button"></button></div>`;
  document.body.appendChild(root);
  S.el = root;
  root.querySelector('.ttl').textContent = TXT.title();
  root.querySelector('.sub').textContent = TXT.sub();
  root.querySelector('.x').textContent = TXT.close();
  root.querySelector('.pick').textContent = TXT.pick();
  root.querySelector('.go').textContent = TXT.start();
  const rows = root.querySelector('.srows');
  for (const k of [TXT.dmg(), TXT.rof(), TXT.rng(), TXT.ctl(), TXT.aim()]) {
    const r = document.createElement('div'); r.className = 'sr';
    const l = document.createElement('span'); l.className = 'l'; l.textContent = k;
    const b = document.createElement('span'); b.className = 'b'; b.appendChild(document.createElement('i'));
    const v = document.createElement('span'); v.className = 'v';
    r.appendChild(l); r.appendChild(b); r.appendChild(v);
    rows.appendChild(r);
  }
  root.querySelector('.x').addEventListener('click', e => { e.preventDefault(); close(); });
  root.querySelector('.pick').addEventListener('click', e => { e.preventDefault(); confirmPick(); });
  root.querySelector('.go').addEventListener('click', e => { e.preventDefault(); startNow(); });
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('mousedown', e => e.stopPropagation());
  return root;
}

// ---------- الخانات + القائمة + الأرقام ----------
// كل الأرقام من WEAPONS (data.js ← wpn_specs.json). التحكم والتصويب مقياسين من قيم
// حقيقية (spreadAds بالدرجات، adsTime بالثواني) على ١٠٠ — مش أرقام مخترعة.
function statsOf(id) {
  const w = WEAPONS[id] || {};
  const sp = (typeof w.spreadAds === 'number') ? w.spreadAds
    : (typeof w.spreadHip === 'number' ? w.spreadHip : 2);
  const ads = (typeof w.adsTime === 'number') ? w.adsTime : 0.55;
  const ctl = Math.max(5, Math.min(99, Math.round(100 - sp * 21)));
  const aim = Math.max(10, Math.min(99, Math.round(100 - (ads - 0.2) * 90)));
  const dmg = w.dmg || 0, rpm = w.rpm || 0, rng = Math.round(w.range || 0);
  return [
    { v: dmg, p: Math.min(1, dmg / 90) },
    { v: rpm, p: Math.min(1, rpm / 900) },
    { v: rng, p: Math.min(1, rng / 900) },
    { v: ctl, p: ctl / 100 },
    { v: aim, p: aim / 100 },
  ];
}

// المخطط الخماسي: نفس الخمس أرقام في شكل واحد (canvas، بيتغيّر مع السلاح)
function drawRadar(st) {
  const root = S.el; if (!root) return;
  const host = root.querySelector('.rd'); if (!host) return;
  let cv = host.querySelector('canvas');
  if (!cv) { cv = document.createElement('canvas'); cv.style.cssText = 'display:block;position:relative;width:100%;height:100%'; host.appendChild(cv); }
  const w = Math.max(60, host.clientWidth), h = Math.max(60, host.clientHeight);
  S.rdW = w; S.rdH = h;
  const dpr = Math.min(2, (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1));
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  }
  const c = cv.getContext('2d'); if (!c) return;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, w, h);
  const N = 5, cx = w / 2, cy = h / 2, R = Math.max(20, Math.min(w, h) / 2 - 10);
  const pt = (i, r) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / N;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  for (let g = 1; g <= 3; g++) {
    c.beginPath();
    for (let i = 0; i < N; i++) { const q = pt(i, R * g / 3); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }
    c.closePath();
    c.strokeStyle = 'rgba(255,255,255,' + (0.06 + g * 0.025).toFixed(3) + ')';
    c.lineWidth = 1; c.stroke();
  }
  for (let i = 0; i < N; i++) {
    const q = pt(i, R);
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(q[0], q[1]);
    c.strokeStyle = 'rgba(255,255,255,0.08)'; c.stroke();
  }
  const vals = st ? st.map(o => Math.max(0.06, Math.min(1, o.p || 0))) : [0.06, 0.06, 0.06, 0.06, 0.06];
  c.beginPath();
  vals.forEach((v, i) => { const q = pt(i, R * v); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); });
  c.closePath();
  const gd = c.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  gd.addColorStop(0, 'rgba(240,214,140,0.40)');
  gd.addColorStop(1, 'rgba(216,180,90,0.16)');
  c.fillStyle = gd; c.fill();
  c.strokeStyle = '#e8c675'; c.lineWidth = 1.6; c.stroke();
  vals.forEach((v, i) => {
    const q = pt(i, R * v);
    c.beginPath(); c.arc(q[0], q[1], 2.1, 0, Math.PI * 2);
    c.fillStyle = '#f5e3ab'; c.fill();
  });
}

function paintStats(id) {
  const root = S.el; if (!root) return;
  const st = id ? statsOf(id) : null;
  const rows = root.querySelectorAll('.srows .sr');
  for (let i = 0; i < rows.length; i++) {
    const it = st ? st[i] : { v: 0, p: 0 };
    const v = rows[i].querySelector('.v'), b = rows[i].querySelector('.b i');
    if (v) v.textContent = st ? AR(it.v) : '—';
    if (b) b.style.width = Math.round((it.p || 0) * 100) + '%';
  }
  drawRadar(st);
}

function renderGrid() {
  const root = build();
  // ٤ خانات زي شاشة العتاد: ١ أساسي · ٢ ثانوي · ٣ المتفجرات · ٤ التكتيكي.
  // ٣ و٤ مقفولين لأن اللعبة مفيهاش اختيار متفجرات/تكتيكي لسه — مش بنزيّن خانة فاضية.
  const rail = root.querySelector('.rail');
  rail.innerHTML = '';
  const RAIL = [
    { s: 'p', n: '١', k: TXT.prim(), on: true },
    { s: 's', n: '٢', k: TXT.sec(), on: true },
    { s: 'x3', n: '٣', k: TXT.exp(), on: false },
    { s: 'x4', n: '٤', k: TXT.tac(), on: false },
  ];
  for (const r of RAIL) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.slot = r.s;
    b.disabled = !r.on;
    b.appendChild(document.createTextNode(r.n));
    const k = document.createElement('span'); k.className = 'k'; k.textContent = r.k;
    b.appendChild(k);
    if (r.on) b.addEventListener('click', e => { e.preventDefault(); setSlot(r.s); });
    else b.title = 'مش متاح في اللعبة لسه';
    rail.appendChild(b);
  }
  const list = root.querySelector('.list');
  list.innerHTML = '';
  S.cards = {};
  if (S.slot === 's') {
    const nb = document.createElement('button');
    nb.type = 'button';
    nb.className = 'none';
    nb.textContent = TXT.none();
    nb.addEventListener('click', e => { e.preventDefault(); select(null); });
    list.appendChild(nb);
    S.cards[NONE_ID] = nb;
  }
  for (const id of S.ids) {
    if (S.slot === 's' && id === S.pickP) continue;   // نفس السلاح في الخانتين مفيش
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = nameOf(id);
    b.addEventListener('click', e => { e.preventDefault(); select(id); });
    list.appendChild(b);
    S.cards[id] = b;
  }
  paintSelection();
}

function paintSelection() {
  const cur = (S.slot === 's') ? S.pickS : S.pickP;
  for (const id in S.cards) {
    const on = (id === NONE_ID) ? (cur == null) : (id === cur);
    S.cards[id].classList.toggle('on', on);
  }
  const root = S.el; if (!root) return;
  const rb = root.querySelectorAll('.rail button');
  for (let i = 0; i < rb.length; i++) rb[i].classList.toggle('on', rb[i].dataset.slot === S.slot);
  const m = cur ? metaOf(cur) : null;
  root.querySelector('.pv .nm').textContent = cur ? nameOf(cur) : TXT.none();
  root.querySelector('.pv .am').textContent = (m && m.mag ? AR(m.mag) + ' طلقة' : '');
  const go = root.querySelector('.go');
  if (go) go.disabled = !S.pickP;
  root.querySelector('.cur').textContent =
    TXT.prim() + ': ' + (S.pickP ? nameOf(S.pickP) : '—') +
    ' · ' + TXT.sec() + ': ' + (S.pickS ? nameOf(S.pickS) : '—');
  paintStats(cur);
}

// تبديل الخانة اللي بتتعدّل (أساسي / ثانوي) وإعادة رسم القائمة على اختيارها
function setSlot(s) {
  S.slot = (s === 's') ? 's' : 'p';
  S.sel = ((S.slot === 's') ? S.pickS : S.pickP) || S.pickP || DEF;
  renderGrid();
  if (S.sel) loadPreview(S.sel);
  return S.slot;
}

// «ابدأ»: بيسجّل السلاحين وبينزّل الماتش بيهم. لو المستخدم ما دخلش الشاشة أصلاً،
// الحاجة دي ما بتتنفذش خالص ومسار اللعب زي ما هو.
function startNow() {
  if (!S.pickP) return false;
  S.saved = S.pickP;
  writeSaved(S.pickP);        // نفس المفتاح القديم ونفس الدالة — مفيش تغيير في التخزين
  writeSaved2(S.pickS);       // الثانوي في مفتاح جديد
  close();
  const mnu = get('menu');
  if (!mnu || typeof mnu.startMatch !== 'function') {
    console.warn('[loadout] مفيش menu.startMatch — الماتش مش هيبدأ من هنا');
    return false;
  }
  const p2 = S.pickP, s2 = (S.pickS && S.pickS !== S.pickP) ? S.pickS : null;
  Promise.resolve(mnu.startMatch({})).then(() => {
    // بعد ما الماتش يبدأ: الخانتين في W، وبعدها equip للأولى (نفس اللي main.js بيعمله)
    try {
      WPN.slots[0] = p2;
      WPN.mags[0] = (WEAPONS[p2] || { mag: 30 }).mag || 30;
      WPN.slots[1] = s2;
      WPN.mags[1] = s2 ? ((WEAPONS[s2] || { mag: 30 }).mag || 30) : 0;
      return equipSlot(0);
    } catch (e) { console.warn('[loadout] تنزيل السلاحين', e); }
  }).catch(e => console.warn('[loadout] startMatch', e));
  return true;
}

// ---------- معاينة 3D ----------
function ensurePreview() {
  if (S.pv) return S.pv;
  const root = build();
  const host = root.querySelector('.pv');
  const cv = document.createElement('canvas');
  host.appendChild(cv);
  let r;
  try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); }
  catch (e) { return null; }
  r.setPixelRatio(Math.min((typeof devicePixelRatio === 'number' ? devicePixelRatio : 1), 2));
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xd8e6ff, 0x20242c, 2.0));
  const d1 = new THREE.DirectionalLight(0xfff2d8, 2.6); d1.position.set(2.5, 3.2, 3.5); sc.add(d1);
  const d2 = new THREE.DirectionalLight(0x9ab8ff, 1.1); d2.position.set(-3.5, 1.2, -2.5); sc.add(d2);
  const cam = new THREE.PerspectiveCamera(30, 2, 0.005, 40);
  const grp = new THREE.Group(); sc.add(grp);
  S.pv = { r, sc, cam, grp, cv, host };
  return S.pv;
}

function sizePreview() {
  const p = S.pv; if (!p) return;
  const w = Math.max(80, p.host.clientWidth), h = Math.max(60, p.host.clientHeight);
  if (w === S.lastW && h === S.lastH) return;
  S.lastW = w; S.lastH = h;
  p.r.setSize(w, h, false);
  p.cam.aspect = w / h;
  /* المعاينة كانت متظبّطة على لوحة عريضة (٢:١). لما المعاينة بقت أعلى نسبةً،
     الكاميرا كانت بتقصّ السلاح من فوق وتحت — بنوسّع مجال الرؤية بدل ما نحرّك الموديل. */
  p.cam.fov = Math.min(58, 30 * Math.max(1, 1.85 / p.cam.aspect));
  p.cam.updateProjectionMatrix();
}

// تنضيف الموديل اللي كان معروض: geometry + الماتيريال الأصلية واللي عملناها + تكستشرات الـGLB.
// كل اللي بيدخل المشهد بيتسجل في S.pvOwned وقت التحميل، وبيتنضّف قبل تحميل اللي بعده.
export function ownTextures(m, out) {
  if (!m || !out) return out;
  for (const k in m) { const v = m[k]; if (v && v.isTexture) out.push(v); }
  return out;
}
// بينضّف كل حاجة في الليستة (geometry/material/texture) ويفضّيها — مش بيرمي حاجة مش ليها dispose
export function disposeAll(list) {
  if (!list) return 0;
  let n = 0;
  for (const o of list) { try { if (o && o.dispose) { o.dispose(); n++; } } catch (e) {} }
  list.length = 0;
  return n;
}
function disposePreviewModel() { disposeAll(S.pvOwned); }

const gl = new GLTFLoader();
function loadPreview(id) {
  const p = ensurePreview(); if (!p) return;
  const entry = S.man && S.man[id];
  if (!entry) return;
  const tok = ++S.pvToken;
  S.pvLoading = true;
  const st = p.host.querySelector('.st'); if (st) st.textContent = TXT.loading();
  gl.load('assets/wpn/' + entry.file, g => {
    if (tok !== S.pvToken) return;
    disposePreviewModel();
    while (p.grp.children.length) p.grp.remove(p.grp.children[0]);
    const o = g.scene;
    o.traverse(n => {
      if (n.isMesh) {
        const om = n.material;
        const nm = (om && om.name) || '';
        if (n.geometry) S.pvOwned.push(n.geometry);
        const oms = Array.isArray(om) ? om : [om];
        for (const m of oms) { if (m) { S.pvOwned.push(m); ownTextures(m, S.pvOwned); } }
        n.material = new THREE.MeshPhongMaterial({
          color: WC[nm] || 0x3a3d40, specular: 0x9aa3ab, shininess: 42,
        });
        S.pvOwned.push(n.material);
        n.frustumCulled = false;
      }
    });
    const box = new THREE.Box3().setFromObject(o);
    const size = box.getSize(new THREE.Vector3());
    const ctr = box.getCenter(new THREE.Vector3());
    o.position.sub(ctr);
    p.grp.add(o);
    const len = Math.max(size.x, size.y, size.z) || 1;
    p.cam.position.set(len * 1.15, len * 0.42, len * 0.42);
    p.cam.lookAt(0, 0, 0);
    p.cam.near = len * 0.02; p.cam.far = len * 12; p.cam.updateProjectionMatrix();
    S.pvLoading = false; S.pvId = id;
    if (st) st.textContent = '';
  }, undefined, () => {
    if (tok !== S.pvToken) return;
    S.pvLoading = false;
    if (st) st.textContent = '';
  });
}

// ---------- التحكم ----------
function select(id) {
  if (id != null && (!S.man || !S.man[id])) return false;
  if (S.slot === 's') {
    S.pickS = id || null;
    if (id) S.sel = id;
  } else {
    S.pickP = id || DEF;
    S.sel = S.pickP;
    if (S.pickS === S.pickP) S.pickS = null;   // نفس السلاح في الخانتين مفيش
  }
  paintSelection();
  if (S.sel) loadPreview(S.sel);
  return true;
}
function confirmPick() {
  S.saved = S.sel;
  writeSaved(S.saved);
  paintSelection();
  close();
  return S.saved;
}
function open() {
  const root = build();
  S.pickP = S.saved || DEF;
  S.pickS = readSaved2();
  S.slot = 'p';
  S.sel = S.pickP;
  if (S.man) { if (!S.ids.length) S.ids = Object.keys(S.man); renderGrid(); }
  root.classList.add('on');
  S.open = true;
  S.lastW = 0; S.lastH = 0;
  ensurePreview();
  sizePreview();
  paintSelection();
  if (S.pvId !== S.sel) loadPreview(S.sel);
  return true;
}
function close() { if (S.el) S.el.classList.remove('on'); S.open = false; return true; }
function isOpen() { return S.open; }
function weapon() { return S.saved; }

// ---------- زرار في الإعدادات ----------
function injectEntry() {
  const set = document.getElementById('mset');
  if (!set || set.querySelector('#lo-entry')) return;
  const row = document.createElement('button');
  row.id = 'lo-entry';
  row.type = 'button';
  row.textContent = TXT.menu();
  row.style.cssText = 'margin:8px auto 0;display:block;width:min(100%,320px);min-height:46px;' +
    'border-radius:14px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;' +
    'font-family:inherit;font-size:16px;touch-action:manipulation';
  row.addEventListener('click', e => { e.preventDefault(); open(); });
  set.appendChild(row);
}
function watchSettings() {
  if (S.mo || typeof MutationObserver === 'undefined' || !document.body) return;
  S.mo = new MutationObserver(() => { if (document.getElementById('mset')) injectEntry(); });
  S.mo.observe(document.body, { childList: true, subtree: true });
}

// ---------- التحميل ----------
async function loadManifest() {
  try {
    const r = await fetch('assets/wpn/manifest.json', { cache: 'force-cache' });
    S.man = await r.json();
    S.ids = Object.keys(S.man);
    if (!S.man[S.sel]) S.sel = S.ids[0] || DEF;
    return S.ids.length;
  } catch (e) { S.man = null; S.ids = []; return 0; }
}

register('loadout', {
  init(ctx) {
    S.saved = readSaved();
    S.sel = S.saved;
    if (document.body) { build(); watchSettings(); }
    loadManifest().then(n => {
      if (!n) return;
      if (!S.man[S.saved]) { S.saved = S.ids[0]; writeSaved(S.saved); S.sel = S.saved; }
      if (S.open) { renderGrid(); paintSelection(); loadPreview(S.sel); }
    });
    if (typeof window !== 'undefined') {
      window.__LOADOUT = {
        open, close, isOpen, weapon,
        setWeapon: id => { S.saved = id; writeSaved(id); S.sel = id; S.pickP = id; paintSelection(); return id; },
        select, confirm: confirmPick, list: () => S.ids.slice(),
        start: startNow,
        slot: s => setSlot(s),
        setSecondary: id => { S.pickS = (id && S.man && S.man[id]) ? id : null; writeSaved2(S.pickS); paintSelection(); return S.pickS; },
        state: () => ({ open: S.open, sel: S.sel, saved: S.saved, count: S.ids.length, pv: S.pvId,
          slot: S.slot, pickP: S.pickP, pickS: S.pickS, saved2: readSaved2() }),
        // قياس الذاكرة للبريفيو (اختبارات/مراجعة): عدد الـgeometries والـtextures على الـGPU
        mem: () => (S.pv && S.pv.r ? {
          geometries: S.pv.r.info.memory.geometries,
          textures: S.pv.r.info.memory.textures,
          programs: S.pv.r.info.programs ? S.pv.r.info.programs.length : -1,
          frame: S.pv.r.info.render.frame,
          owned: S.pvOwned.length,
        } : null),
        // بيرسم البريفيو كام فريم يدوي — الـrAF بيتخنق في المتصفح الهيدلس فالقياس محتاج ده
        pump: n => { if (!S.pv) return 0; const k = Math.max(1, n | 0); for (let i = 0; i < k; i++) S.pv.r.render(S.pv.sc, S.pv.cam); return S.pv.r.info.render.frame; },
      };
    }
  },
  // main.js:1328 بينادي get('loadout').weapon() — كانت مش على الـMOD فالسلاح المختار كان بيتجاهل ويرجع m416
  weapon: () => weapon(),
  open: () => open(),
  close: () => close(),
  isOpen: () => isOpen(),
  update(dt) {
    if (!S.open || !S.pv) return;
    sizePreview();
    { const h = S.el && S.el.querySelector('.rd');
      if (h && (S.rdW !== h.clientWidth || S.rdH !== h.clientHeight)) {
        const cur = (S.slot === 's') ? S.pickS : S.pickP;
        drawRadar(cur ? statsOf(cur) : null);
      } }
    if (S.pv.grp) S.pv.grp.rotation.y += dt * 0.55;
    S.pv.r.render(S.pv.sc, S.pv.cam);
  },
});
