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
//
// مفيش تعديل على أي ملف تاني: الشاشة بتبني الـCSS والـDOM بنفسها، وبتضيف زرار
// «الأسلحة» جوه شاشة الإعدادات (#mset) لو موجودة.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register, get } from '../shared.js';
import { WEAPONS, AMMO } from '../data.js';
import { t, has } from '../strings.js';

const LS = 'maydan_loadout_v1';
const DEF = 'm416';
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
};

const S = {
  man: null, ids: [], sel: DEF, saved: DEF,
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
function nameOf(id) {
  const w = WEAPONS[id];
  return (w && w.ar) ? w.ar : String(id).replace(/_/g, ' ').toUpperCase();
}
function metaOf(id) {
  const w = WEAPONS[id] || {};
  return {
    ammo: (w.ammo && AMMO[w.ammo]) ? AMMO[w.ammo].ar : '',
    tier: typeof w.tier === 'number' ? w.tier : 0,
    mag: w.mag || 0,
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
#lo .pv{flex:0 0 auto;height:29vh;max-height:210px;min-height:130px;margin:0 12px;border-radius:18px;
  background:radial-gradient(70% 90% at 50% 30%,#2a3446,#131922 70%);
  border:1px solid #ffffff14;position:relative;overflow:hidden}
#lo .pv canvas{display:block;position:static;inset:auto;width:100%;height:100%;max-width:100%}
#lo .pv .st{position:absolute;inset:auto 0 8px 0;text-align:center;font-size:12px;opacity:.6}
#lo .pv .nm{position:absolute;top:8px;right:12px;font-size:13px;font-weight:700;opacity:.85}
#lo .pv .am{position:absolute;top:8px;left:12px;font-size:12px;opacity:.6}
#lo .grid{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;
  padding:10px 12px 4px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:min-content;
  gap:8px;align-content:start}
#lo .c{min-width:0;min-height:48px;border-radius:14px;border:1px solid #ffffff1c;background:#ffffff0a;
  padding:9px 10px;display:flex;flex-direction:column;gap:3px;touch-action:manipulation;
  text-align:right;color:#fff;font-family:inherit;overflow:hidden}
#lo .c .n{font-size:14.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lo .c .m{font-size:11.5px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lo .c.on{border-color:#d8b45a;background:#d8b45a1f;box-shadow:inset 0 0 0 1px #d8b45a55}
#lo .ft{flex:0 0 auto;padding:8px 12px 14px;display:flex;gap:8px;align-items:center}
#lo .cur{flex:1 1 auto;min-width:0;font-size:12.5px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lo button.go{flex:0 0 auto;min-height:48px;padding:0 26px;border:0;border-radius:14px;
  font-family:inherit;font-size:16px;font-weight:800;color:#151a22;
  background:linear-gradient(180deg,#f0d68c,#d8b45a);touch-action:manipulation}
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
  <div class="pv"><div class="nm"></div><div class="am"></div><div class="st"></div></div>
  <div class="grid"></div>
  <div class="ft"><div class="cur"></div><button class="go" type="button"></button></div>`;
  document.body.appendChild(root);
  S.el = root;
  root.querySelector('.ttl').textContent = TXT.title();
  root.querySelector('.sub').textContent = TXT.sub();
  root.querySelector('.x').textContent = TXT.close();
  root.querySelector('.go').textContent = TXT.pick();
  root.querySelector('.x').addEventListener('click', e => { e.preventDefault(); close(); });
  root.querySelector('.go').addEventListener('click', e => { e.preventDefault(); confirmPick(); });
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('mousedown', e => e.stopPropagation());
  return root;
}

function renderGrid() {
  const root = build();
  const grid = root.querySelector('.grid');
  grid.innerHTML = '';
  S.cards = {};
  for (const id of S.ids) {
    const m = metaOf(id);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'c' + (id === S.sel ? ' on' : '');
    const n = document.createElement('div'); n.className = 'n'; n.textContent = nameOf(id);
    const mm = document.createElement('div'); mm.className = 'm';
    mm.textContent = m.mag ? AR(m.mag) + ' طلقة' : (m.ammo ? 'ذخيرة ' + m.ammo : '');
    b.appendChild(n); b.appendChild(mm);
    b.addEventListener('click', e => { e.preventDefault(); select(id); });
    grid.appendChild(b);
    S.cards[id] = b;
  }
}

function paintSelection() {
  for (const id in S.cards) S.cards[id].classList.toggle('on', id === S.sel);
  const root = S.el; if (!root) return;
  const m = metaOf(S.sel);
  root.querySelector('.pv .nm').textContent = nameOf(S.sel);
  root.querySelector('.pv .am').textContent = (m.ammo ? TXT.ammo() + ' ' + m.ammo : '');
  root.querySelector('.cur').textContent = nameOf(S.sel) + (S.sel === S.saved ? ' — ' + TXT.chosen() : '');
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
  p.cam.aspect = w / h; p.cam.updateProjectionMatrix();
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
  if (!S.man || !S.man[id]) return false;
  S.sel = id;
  paintSelection();
  loadPreview(id);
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
  if (S.man && !Object.keys(S.cards).length) { if (!S.ids.length) S.ids = Object.keys(S.man); renderGrid(); }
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
        setWeapon: id => { S.saved = id; writeSaved(id); S.sel = id; paintSelection(); return id; },
        select, confirm: confirmPick, list: () => S.ids.slice(),
        state: () => ({ open: S.open, sel: S.sel, saved: S.saved, count: S.ids.length, pv: S.pvId }),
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
    if (S.pv.grp) S.pv.grp.rotation.y += dt * 0.55;
    S.pv.r.render(S.pv.sc, S.pv.cam);
  },
});
