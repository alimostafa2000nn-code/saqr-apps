// src/ui/hud.js — HUD اللعب (مرجع بصري: ببجي)
// ---------------------------------------------------------------------------
// عناصر مستقلة عن index.html: الوحدة بتبني الـDOM بتاعها بنفسها.
//   • خريطة صغيرة فوق يمين (canvas) — مباني + بوتات + دايرة المنطقة + سهم اللاعب
//   • بوصلة فوق في النص (شريط درجات)
//   • شريط صحة تحت (أبيض/أسود شفاف، النحاسي في المؤشرات بس)
//   • رصاص تحت يمين + اسم السلاح
//   • سجل قتل فوق شمال
//   • عمود ١/٢/٣ لتبديل السلاح فوق عصا الحركة على الشمال (bottom 36vh)
//   • عمود انخفاض/استخدم/ارمِ على يمين زر الإطلاق (right 38.8vh، bottom 2.4/11.4/20.4vh)
// كل الألوان محايدة: أبيض/أسود شفاف، والنحاسي #d8b45a للمؤشرات.
// ---------------------------------------------------------------------------
const COPPER = '#d8b45a';
const AR = '٠١٢٣٤٥٦٧٨٩';
const ad = n => String(n).replace(/[0-9]/g, d => AR[+d]);

let el = {};
let ctx2d = null;
let mapCanvas = null;
let kills = [];
let hooks = {};
let lastP = null;
let viewMode = 'fps';
try { const _v = localStorage.getItem('maydan_view'); if (_v === 'tps' || _v === 'fps') viewMode = _v; } catch (_) {}

const CSS = `
#modehud{top:8.6vmin !important}
#ph{position:fixed;inset:0;pointer-events:none;z-index:6;font-family:'Cairo',system-ui,-apple-system,'Segoe UI',sans-serif;direction:rtl}
#ph .pn{position:absolute;background:#00000066;border:1px solid #ffffff2e;border-radius:10px;backdrop-filter:blur(2px)}
#ph-map{right:2vmin;top:2vmin;width:27vmin;height:27vmin;border-radius:12px;overflow:hidden}
#ph-map canvas{display:block;width:100%;height:100%}
#ph-comp{left:50%;top:1.6vmin;transform:translateX(-50%);width:42vmin;height:5vmin;overflow:hidden}
#ph-comp canvas{display:block;width:100%;height:100%}
#ph-hp{left:3vmin;bottom:34vmin;width:28vmin;height:3.2vmin;border-radius:6px;overflow:hidden;background:#00000077}
#ph-hpfill{position:absolute;inset:0;width:100%;background:#f2f2f2cc;transition:width .12s linear}
#ph-hptx{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 2vmin/1 'Cairo',system-ui;color:#111;text-shadow:0 1px 0 #fff8}
#ph-ammo{right:3vmin;bottom:4vmin;min-width:19vmin;padding:.7vmin 1.1vmin 3vmin;text-align:center}
#ph-mag{font:800 4.2vmin/1 'Cairo',system-ui;color:#fff;text-shadow:0 2px 4px #0009;direction:ltr;unicode-bidi:isolate;white-space:nowrap}
#ph-mag span{font-size:1.9vmin;color:#ffffffb0;font-weight:600}
#ph-wn{font:600 2.2vmin/1 'Cairo',system-ui;color:#ffffffcc;margin-top:.6vmin;display:flex;align-items:center;gap:.6vmin;justify-content:center}
#ph .hud-icon{width:3.2vmin;height:3.2vmin;stroke:currentColor;fill:none;flex:none;opacity:.92;vertical-align:-.4vmin}
#ph-ammo{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5vmin}
#ph-hpicon{position:absolute;left:.8vmin;top:50%;transform:translateY(-50%);width:2.2vmin;height:2.2vmin;stroke:#111;fill:none;opacity:.9}
#ph-kf{position:absolute;right:2vmin;top:30vmin;display:flex;flex-direction:column;gap:.6vmin;max-width:40vmin;align-items:flex-end}
#ph-kf .row{background:#00000070;border:1px solid #ffffff26;border-radius:8px;padding:.5vmin 1vmin;font:600 1.6vmin/1.2 'Cairo',system-ui;color:#fff}
#ph-kf .row b{color:${COPPER}}
#ph-kf .row i.hs{display:inline-block;width:1.5vmin;height:1.5vmin;border-radius:50%;border:.22vmin solid #ff6a4a;
 margin-inline-start:.7vmin;vertical-align:-.25vmin;position:relative;box-shadow:0 0 6px #ff6a4a66}
#ph-kf .row i.hs::before{content:"";position:absolute;inset:.42vmin;border-radius:50%;background:#ff6a4a}
#ph-slots{position:absolute;left:54vmin;bottom:1.6vmin;display:flex;flex-direction:row;gap:1.2vmin;pointer-events:auto}
#ph-slots .sl{width:8vmin;height:8vmin;border-radius:12px;background:#00000066;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;font:700 2.6vmin/1 'Cairo',system-ui;color:#fff;text-shadow:0 1px 2px #0008}
#ph-slots .sl.on{border-color:${COPPER};box-shadow:0 0 0 1px ${COPPER}55 inset;color:${COPPER}}
#ph-move{right:1.7vmin;top:36.4vmin;bottom:auto;position:absolute;pointer-events:auto}
#ph-aux{position:absolute;right:37.1vmin;top:61.2vmin;display:flex;flex-direction:column;gap:2.4vmin;align-items:flex-end;pointer-events:auto}
#ph-aux .ab.ab-reg{position:relative;right:auto;top:auto;width:11.6vmin;height:11.6vmin;font-size:0}
#ph .ab{position:absolute;right:0;width:9.7vmin;height:9.7vmin;border-radius:50%;background:#00000045;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;font:600 1.7vmin/1 'Cairo',system-ui;color:#fff;text-align:center;text-shadow:0 1px 2px #0008}
#ph .ab:active{background:#ffffff33}
#ph .ab .hud-icon{width:5vmin;height:5vmin}
#ph .ab .cap2{position:absolute;bottom:-.6vmin;left:-.6vmin;font:700 1.5vmin/1 'Cairo',system-ui;color:#fff;background:#000000b0;border-radius:6px;padding:.1vmin .6vmin}
#ph-fl{position:absolute;left:33vmin;bottom:8vmin;width:12vmin;height:12vmin;border-radius:50%;background:#d9402088;border:2px solid #ff6a4a99;display:flex;align-items:center;justify-content:center;font:700 2.6vmin/1 'Cairo',system-ui;color:#fff;text-shadow:0 1px 2px #0008;pointer-events:auto;touch-action:none;user-select:none}
#ph-fl.on{background:#ff4a2acc}
html:not(.lefty) #ph-fl{display:none!important}
#ph-eye{position:absolute;right:31vmin;top:2vmin;width:8vmin;height:8vmin;border-radius:50%;background:#00000066;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;color:#fff;pointer-events:auto;touch-action:none}
#ph-eye svg{width:4.6vmin;height:4.6vmin;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#ph-eye.tp{border-color:${COPPER};color:${COPPER}}
@media (orientation:portrait){
#ph-slots{left:4vmin;bottom:34vmin}
#ph-eye{right:2vmin;top:31vmin}
#ph-fl{left:33vmin}
#ph-hp{width:36vmin}
}
/* بند ٢١٩: وقت التصويب اللوحات والأزرار بتخف شوية عشان الهدف يبان. */
#ph .pn,#ph-slots,#ph-move .ab,#ph-fl,#ph-eye,#ph-kf{transition:opacity .12s linear}
#ph.ads .pn:not(#ph-comp){opacity:.32}
#ph.ads #ph-slots,#ph.ads #ph-move .ab,#ph.ads #ph-fl,#ph.ads #ph-eye{opacity:.35}
#ph.ads #ph-kf{opacity:.25}
/* بند ٢٣٢: رد فعل بصري على ضغطة زراير اللعب. */
#ph-slots .sl,#ph-move .ab{transition:opacity .12s linear,transform .07s ease}
#ph-slots .sl:active,#ph-move .ab:active,#ph-eye:active{transform:scale(.9)}
/* بند ٥٣٦: وضع بلا واجهة — يخفي الـHUD والكروس هير بس. */
#rot-lock{position:fixed;inset:0;z-index:99;background:#07080bfa;display:none;flex-direction:column;align-items:center;justify-content:center;gap:2.2vmin;color:#e8e2d2;font:600 4.4vmin/1.4 'Cairo',sans-serif;text-align:center;direction:rtl}
#rot-lock svg{width:16vmin;height:16vmin;stroke:#d8b45a;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;animation:rotw 1.8s ease-in-out infinite}
@keyframes rotw{0%,40%{transform:rotate(0)}70%,100%{transform:rotate(90deg)}}
body.nohud #ph,body.nohud #xh,body.nohud #hud{display:none}
/* وقت السكوب: كل الـHUD يختفي ما عدا الصحة والذخيرة، والعدسة تاخد 88% من أقصر بعد */
body.scoped #hud>*{opacity:0!important;pointer-events:none!important;transition:opacity .12s}
body.scoped #ph-hp,body.scoped #ph-ammo{opacity:1!important;pointer-events:none!important}
body.scoped #xh{opacity:0!important}
body.scoped #eco-chip,body.scoped #sq-root,body.scoped #vehud,body.scoped #modehud{opacity:0!important;pointer-events:none!important}
body.scoped #tc{opacity:.2}
body.scoped #sq-scope .hole{--d:88vmin!important}
/* بند ٢٢٥: اليد الشمال — لوحات اللعب بتتعكس على المحور الأفقي. */
html.lefty #ph-map{right:auto;left:2vmin}
html.lefty #ph-kf{left:auto;right:2vmin}
html.lefty #ph-hp{left:auto;right:3vmin}
html.lefty #ph-ammo{right:auto;left:3vmin}
html.lefty #ph-slots{left:auto;right:54vmin}
html.lefty #ph-move{right:auto;left:3vmin}
html.lefty #ph-move .ab{right:auto;left:0}
html.lefty #ph-fl{left:auto;right:33vmin}
html.lefty #ph-eye{right:auto;left:31vmin}
@media (orientation:portrait){
html.lefty #ph-slots{right:4vmin;left:auto;bottom:34vmin}
html.lefty #ph-eye{left:2vmin;right:auto;top:31vmin}
html.lefty #ph-fl{right:33vmin;left:auto}
}
`;

function mk(tag, id, css) {
  const d = document.createElement(tag);
  if (id) d.id = id;
  if (css) d.style.cssText = css;
  return d;
}

import * as af from '../modules/audio_free.js';
import { on, get } from '../shared.js';
import * as mm from '../modules/minimap.js';

let _el = null;
export function registerAction(id, icon, cb, where) { return _el && _el.registerAction ? _el.registerAction(id, icon, cb, where) : null; }
export function removeAction(id) { if (_el && _el.removeAction) _el.removeAction(id); }

export function listActions() { return (_el && _el.listActions) ? _el.listActions() : []; }

// زر الانبطاح: مخفي افتراضيًا، بيتفعّل من الإعدادات (settings.prone)
export function setProneButton(on) {
  if (!_el) return null;
  if (on && !_el._proneBtn) {
    const b = _el.registerAction('prone', 'انبطاح', () => { try { if (_el._hooks && _el._hooks.onProne) _el._hooks.onProne(); } catch (e) {} });
    if (b) { b.style.top = '38.8vmin'; _el._proneBtn = b; }
    return b;
  }
  if (!on && _el._proneBtn) { _el.removeAction('prone'); _el._proneBtn = null; }
  return null;
}

export function initHud(opts) {
  hooks = opts || {};
  if (document.getElementById('ph')) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const root = mk('div', 'ph');
  document.body.appendChild(root);
  el.root = root;

  // خريطة صغيرة
  const mapBox = mk('div', 'ph-map', 'position:absolute');
  mapBox.className = 'pn';
  mapCanvas = mk('canvas');
  mapBox.appendChild(mapCanvas);
  root.appendChild(mapBox);
  ctx2d = mapCanvas.getContext('2d');

  // بوصلة
  const comp = mk('div', 'ph-comp');
  comp.className = 'pn';
  const cc = mk('canvas');
  comp.appendChild(cc);
  root.appendChild(comp);
  el.comp = cc;
  el.compCtx = cc.getContext('2d');

  const ico = (id, cls) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', cls || 'hud-icon');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  };

  // صحة
  const hp = mk('div', 'ph-hp');
  hp.className = 'pn';
  const hpFill = mk('div', 'ph-hpfill');
  const hpTx = mk('div', 'ph-hptx');
  hp.appendChild(hpFill); hp.appendChild(hpTx);
  try { hp.appendChild(ico('icon_health', 'hud-icon')); hp.lastChild.id = 'ph-hpicon'; } catch (e) {}
  root.appendChild(hp);
  el.hpFill = hpFill; el.hpTx = hpTx;

  // رصاص
  const ammo = mk('div', 'ph-ammo');
  ammo.className = 'pn';
  const mag = mk('div', 'ph-mag');
  const wn = mk('div', 'ph-wn');
  try { ammo.appendChild(ico('icon_ammo')); } catch (e) {}
  ammo.appendChild(mag); ammo.appendChild(wn);
  root.appendChild(ammo);
  el.mag = mag; el.wn = wn;
  try { const wi = ico('icon_weapon'); wi.style.width = '2vmin'; wi.style.height = '2vmin'; wn.appendChild(wi); } catch (e) {}

  // سجل القتل
  const kf = mk('div', 'ph-kf');
  root.appendChild(kf);
  el.kf = kf;

  // أعمدة الأزرار
  const slots = mk('div', 'ph-slots');
  for (let i = 0; i < 3; i++) {
    const b = mk('div', 'ph-sl' + i);
    b.className = 'sl';
    b.textContent = ad(i + 1);
    b.addEventListener('touchstart', e => { e.preventDefault(); try{af.ui('click')}catch(_){} if (hooks.onSlot) hooks.onSlot(i); }, { passive: false });
    b.addEventListener('click', () => { if (hooks.onSlot) hooks.onSlot(i); });
    slots.appendChild(b);
    el['sl' + i] = b;
  }
  root.appendChild(slots);

  const act = mk('div', 'ph-move');
  // ترتيب العمود اليمين (مقيس على 915x412): y = 150 / 190 / 230 / 270، x = 868
  const acts = [
    { id: 'jump', t: 'قفز', top: '0vmin', fn: 'onJump' },
    { id: 'throw', t: 'ارمِ', top: '9.7vmin', fn: 'onThrow' },
    { id: 'use', t: 'التقط', top: '19.4vmin', fn: 'onUse' },
    { id: 'crouch', t: 'انحناء', top: '29.1vmin', fn: 'onCrouch' },
  ];
  for (const a of acts) {
    const b = mk('div', 'ph-a-' + a.id);
    b.className = 'ab';
    b.textContent = a.t;
    b.style.top = a.top;
    b.addEventListener('touchstart', e => { e.preventDefault(); try{af.ui('click')}catch(_){} if (hooks[a.fn]) hooks[a.fn](); }, { passive: false });
    b.addEventListener('click', () => { if (hooks[a.fn]) hooks[a.fn](); });
    act.appendChild(b);
    el['a' + a.id] = b;
  }
  root.appendChild(act);
  // ===== عمود الأزرار اليمين: مالكه hud.js. أي موديول بيضيف زر عبر registerAction =====
  const _regActs = new Map();
  el.registerAction = function (id, icon, cb, where) {
    try { if (_regActs.has(id)) el.removeAction(id); } catch (e) {}
    const b = mk('div', 'ph-a-' + id);
    b.className = 'ab ab-reg';
    b.setAttribute('data-act', String(id));
    if (typeof icon === 'string' && icon.indexOf('<') === 0) b.innerHTML = icon;
    else if (icon) b.textContent = String(icon);
    const fire = e => { if (e && e.preventDefault) e.preventDefault(); try { af.ui('click'); } catch (_) {} try { if (cb) cb(); } catch (err) {} };
    b.addEventListener('touchstart', fire, { passive: false });
    b.addEventListener('click', fire);
    (where === 'aux' ? _auxBox() : act).appendChild(b);
    _regActs.set(id, b);
    return b;
  };
  el.removeAction = function (id) {
    const b = _regActs.get(id);
    if (b && b.parentNode) b.parentNode.removeChild(b);
    _regActs.delete(id);
  };
  el.listActions = function () { return [..._regActs.keys()]; };
  _el = el;
  el._hooks = hooks;
  // modules/hud.js هو اللي بيسجّل 'hud' في الـregistry. بنضيف الـAPI على نفس الكائن
  // هنا (وقت init) عشان get('hud').registerAction يشتغل لأي موديول بيستهلكه.
  try {
    const reg = (typeof get === 'function') ? get('hud') : null;
    if (reg && typeof reg === 'object') {
      reg.registerAction = el.registerAction;
      reg.removeAction = el.removeAction;
      reg.listActions = el.listActions;
      reg.setProneButton = setProneButton;
    }
  } catch (e) {}

  let _aux = null;
  function _auxBox() {
    if (!_aux || !_aux.parentNode) { _aux = mk('div', 'ph-aux'); root.appendChild(_aux); }
    return _aux;
  }
  // TODO: remove when combat.js and lootinv.js migrate to registerAction()
  // شيم مؤقت: بينقل أزرار القنبلة والجرد لعمودي ويخفي الأصل (مش بلمس كودهم).
  const SHIM_SVG = {
    grenade: '<svg class="hud-icon" viewBox="0 0 24 24"><path d="M9 6h6v2a6 6 0 1 1-6 0z"/><path d="M12 6V3"/><path d="M10 3h4"/></svg>',
    inventory: '<svg class="hud-icon" viewBox="0 0 24 24"><path d="M5 9h14v11H5z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>'
  };
  const _shimmed = [];
  function _shimActions() {
    const map = [
      { sel: '#li-btn', id: 'inventory', icon: SHIM_SVG.inventory, chip: null },
      { sel: '#gren_btn', id: 'grenade', icon: SHIM_SVG.grenade, chip: '#gren_chip' }
    ];
    for (const m of map) {
      const t = document.querySelector(m.sel);
      if (!t || t.dataset.saqrShim === '1') continue;
      t.dataset.saqrShim = '1';
      t.style.visibility = 'hidden';
      t.style.pointerEvents = 'none';
      const btn = el.registerAction(m.id, m.icon, () => { try { t.click(); } catch (e) {} }, 'aux');
      if (m.chip) { const c = document.querySelector(m.chip); if (c) { c.style.visibility = 'hidden'; c.style.pointerEvents = 'none'; } }
      _shimmed.push({ src: t, btn: btn, chip: m.chip ? document.querySelector(m.chip) : null });
    }
    for (const sh of _shimmed) {
      if (sh.chip && sh.btn) {
        const tx = (sh.chip.textContent || '').trim();
        const num = (tx.match(/[\u0660-\u0669\u06f0-\u06f9]+/) || [''])[0];
        let cap = sh.btn.querySelector('.cap2');
        if (num) {
          if (!cap) { cap = document.createElement('span'); cap.className = 'cap2'; sh.btn.appendChild(cap); }
          cap.textContent = num;
        } else if (cap) cap.remove();
      }
    }
  }
  try { setTimeout(_shimActions, 1500); setInterval(_shimActions, 2500); } catch (e) {}
  ensureRotate();

  // زر إطلاق تاني على الشمال (زي ببجي): نفس P.firing بتاع زر اليمين
  const fl = mk('div', 'ph-fl');
  fl.textContent = 'نار';
  let flId = null;
  const flOn = e => {
    e.preventDefault();
    if (flId !== null) return;
    flId = e.changedTouches ? e.changedTouches[0].identifier : 'mouse';
    fl.classList.add('on');
    if (lastP) lastP.firing = 1;
    try { if (hooks.onFire) hooks.onFire(true); } catch (_) {}
  };
  const flOff = e => {
    if (flId === null) return;
    if (e.changedTouches) {
      let mine = false;
      for (const t of e.changedTouches) if (t.identifier === flId) mine = true;
      if (!mine) return;
    }
    flId = null;
    fl.classList.remove('on');
    if (lastP) lastP.firing = 0;
    try { if (hooks.onFire) hooks.onFire(false); } catch (_) {}
  };
  fl.addEventListener('touchstart', flOn, { passive: false });
  fl.addEventListener('touchend', flOff);
  fl.addEventListener('touchcancel', flOff);
  fl.addEventListener('mousedown', flOn);
  addEventListener('mouseup', flOff);
  root.appendChild(fl);
  el.fl = fl;

  // زر العين فوق يمين: يبدّل أول/تالت شخص
  const eye = mk('div', 'ph-eye');
  eye.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const toggleView = e => {
    if (e) e.preventDefault();
    viewMode = viewMode === 'fps' ? 'tps' : 'fps';
    eye.classList.toggle('tp', viewMode === 'tps');
    if (lastP) lastP.view = viewMode;
    try { af.ui('click'); } catch (_) {}
    try { if (hooks.onView) hooks.onView(viewMode); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent('saqr:view', { detail: { mode: viewMode } })); } catch (_) {}
  };
  try { window.addEventListener('saqr:view', ev => { const m = ev && ev.detail && ev.detail.mode; if (m === 'fps' || m === 'tps') { viewMode = m; eye.classList.toggle('tp', m === 'tps'); if (lastP) lastP.view = m; } }); } catch (_) {}
  eye.addEventListener('touchstart', toggleView, { passive: false });
  eye.addEventListener('click', () => toggleView());
  root.appendChild(eye);
  el.eye = eye;

  window.__PHUD = () => ({ kills: kills.length, hp: el.hpTx.textContent, mag: el.mag.textContent, wn: el.wn.textContent });
}

export function pushKill(killer, victim, head) {
  kills.unshift({ killer, victim, head: !!head, t: performance.now() });
  kills = kills.slice(0, 4);
  if (!el.kf) return;
  el.kf.innerHTML = kills.map(k => `<div class="row"><b>${k.killer}</b> ← ${k.victim}${k.head ? '<i class="hs" title="هيدشوت"></i>' : ''}</div>`).join('');
}

function sizeCanvas(c) {
  const r = c.getBoundingClientRect();
  const w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return { w, h };
}

function drawMap(s) {
  if (!ctx2d) return;
  const { w, h } = sizeCanvas(mapCanvas);
  // الرسم كله في src/modules/minimap.js (pings + أسماء الأماكن + نقاط + لوت)
  // s.bots مش دايماً بيتعمّر من main.js — من غيره مفيش أصحاب ولا أعداء على الخريطة.
  const st = Object.assign({}, s);
  // __BOTS() هي المصدر الحيّ. البوتات البعيدة بتبقى m.visible=false (فلاج رندر)
  // فـminimap.js كان بيرميها وميعرضهاش على الخريطة. الزميل بيتعرض دايمًا، والعدو
  // بيفضل على فلاج الرؤية لحد ما قرار «الأعداء دايمًا» يتأكد.
  // s.mapJson مش دايماً بيوصل → minimap.js كان بيقع على حدود افتراضية ±125
  // والبوتات بره الحدود دي فبتتقص. بنمرّر معرّف الخريطة عشان يجيب حدودها الحقيقية.
  if (!st.mapJson && typeof mm.meta === 'function' && st.map) {
    try {
      const M = mm.meta();
      if (M && M.maps && M.maps[st.map]) st.mapJson = { meta: { map_id: st.map } };
    } catch (e) {}
  }
  if (typeof window !== 'undefined' && typeof window.__BOTS === 'function') {
    try {
      const raw = window.__BOTS() || [];
      const pTeam = (st.P && typeof st.P.team === 'number') ? st.P.team : 0;
      st.bots = raw.map(b => {
        const team = (b && (b.team | 0)) || 0;
        const mate = team === pTeam;
        const pos = b && b.m && b.m.position;
        return { team, x: b.x, z: b.z, alive: b.alive,
                 m: { position: pos, visible: mate ? true : (b && b.m ? b.m.visible : true) } };
      });
    } catch (e) {}
  }
  try { window.__MMDBG = mm.draw(ctx2d, w, h, st); window.__MMDBG.botsIn = (st.bots || []).length; } catch (e) { mm.draw(ctx2d, w, h, st); }
  drawMapMarks(ctx2d, w, h, st);
}


// علامات فوق رسم minimap.js: نقط الفريق والأعداء كانت بتترسم قبله فبتغطيها
// صناديق أسماء المناطق. بنرسمها هنا فوق كل حاجة. الحدود من __T.mapScale().bnd.
function drawMapMarks(g, w, h, st) {
  try {
    if (!g || !st || !st.bots || !st.bots.length) return;
    const ms = (typeof window !== 'undefined' && window.__T && window.__T.mapScale) ? window.__T.mapScale() : null;
    const bnd = (ms && typeof ms.bnd === 'number' && ms.bnd > 0) ? ms.bnd : 125;
    const tx = x => w / 2 + (x / bnd) * (w / 2);
    const tz = z => h / 2 - (z / bnd) * (h / 2);
    const pTeam = (st.P && typeof st.P.team === 'number') ? st.P.team : 0;
    for (const b of st.bots) {
      const p = b && b.m && b.m.position;
      // m.position هي الإحداثي العالمي. b.x/b.z قيم تانية مش عالمية — عشان كده
      // النقط كانت بتطلع في الركن. الأولوية للـposition.
      const x = (p && typeof p.x === 'number') ? p.x : ((b && typeof b.x === 'number') ? b.x : null);
      const z = (p && typeof p.z === 'number') ? p.z : ((b && typeof b.z === 'number') ? b.z : null);
      if (x === null || z === null || !isFinite(x) || !isFinite(z)) continue;
      const team = (b && (b.team | 0)) || 0;
      const mate = team === pTeam;
      const vis = !(b && b.m && b.m.visible === false);
      if (!mate && !vis) continue;   // الأعداء: بس اللي متشافين (زي ببجي) لحد قرار «دايمًا»
      g.beginPath();
      g.arc(tx(x), tz(z), mate ? 3 : 2.6, 0, 6.2832);
      g.fillStyle = mate ? '#5ee08a' : '#ff5a4a';
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = 'rgba(0,0,0,.75)';
      g.stroke();
    }
  } catch (e) {}
}


// شاشة «لف الموبايل» — جوه الماتش بس، لو الجهاز طولي
function ensureRotate() {
  try {
    if (!document.body || document.getElementById('rot-lock')) return;
    const d = document.createElement('div');
    d.id = 'rot-lock';
    d.innerHTML = '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 19h2"/></svg><div>لف الموبايل</div>';
    document.body.appendChild(d);
  } catch (e) {}
}
function tickRotate() {
  try {
    const d = document.getElementById('rot-lock');
    if (!d) return;
    const portrait = window.innerHeight > window.innerWidth;
    const inMatch = document.body.classList.contains('inmatch');
    d.style.display = (portrait && inMatch) ? 'flex' : 'none';
  } catch (e) {}
}

function drawCompass(s) {
  const c = el.comp; if (!c) return;
  const { w, h } = sizeCanvas(c);
  const g = el.compCtx;
  g.clearRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,0,0,.35)';
  g.fillRect(0, 0, w, h);
  // اتجاه اللاعب على شريط البوصلة: yaw=0 معناها واقف على -Z = جنوب (ملفات الخرايط: +Z = شمال)
  const deg = ((s.P.yaw * 180 / Math.PI + 180) % 360 + 360) % 360;
  const span = 120;                         // ١٢٠ درجة على الشريط
  const pxPerDeg = w / span;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let d = -span / 2; d <= span / 2; d += 5) {
    const val = ((deg + d) % 360 + 360) % 360;
    const x = w / 2 + d * pxPerDeg;
    const major = Math.abs(val % 45) < 2.5;
    g.fillStyle = major ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.35)';
    const hgt = major ? h * 0.45 : h * 0.22;
    g.fillRect(x - .5, h - hgt, 1, hgt);
    if (major) {
      const lab = val < 22.5 || val > 337.5 ? 'ش' : val < 112.5 ? 'ق' : val < 202.5 ? 'ج' : 'غ';
      g.fillStyle = 'rgba(255,255,255,.9)';
      g.font = `700 ${Math.round(h * 0.42)}px 'Cairo',system-ui`;
      g.fillText(lab, x, h * 0.3);
    }
  }
  g.fillStyle = COPPER;
  g.fillRect(w / 2 - 1, 0, 2, h);
}

// ---------- سهم التصويب ----------
// مثلث صغير مزحوك شمال وتحت المركز، بيلف ناحية أقرب عدو في 60م وقدام اللاعب.
// بيتخفي (شفافية .2) لما مفيش عدو، وبيبقى أحمر خفيف لما يلقط واحد.
let _aimEl = null, _aimTick = 0;
function updateAim(s) {
  if (!_aimEl) _aimEl = document.getElementById('xh');
  if (!_aimEl) return;
  if ((_aimTick++ & 3) !== 0) return;
  const P = (s && s.P) || (window.__PLAYER && window.__PLAYER.P);
  const bots = (typeof window.__BOTS === 'function') ? window.__BOTS() : null;
  if (!P || !bots || !bots.length) {
    _aimEl.style.opacity = '.2'; _aimEl.style.transform = 'rotate(0deg)';
    _aimEl.style.borderBottomColor = '#ffffffd9';
    return;
  }
  // اتجاه النظر (yaw=0 => -Z) والمحور اليمين = f × up
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
  const rx = -fz, rz = fx;
  let bestD = 1e9, bestRel = 0, found = false;
  for (const b of bots) {
    if (!b || b.vis === false) continue;
    const dx = b.x - P.x, dz = b.z - P.z, d = Math.hypot(dx, dz);
    if (d < 1 || d > 60) continue;
    const tx = dx / d, tz = dz / d;
    // موجب = العدو على يمين الشاشة، سالب = على الشمال
    const rel = Math.atan2(tx * rx + tz * rz, tx * fx + tz * fz);
    if (Math.abs(rel) > Math.PI / 3) continue; // قدامه بس (±60°)
    if (d < bestD) { bestD = d; bestRel = rel; found = true; }
  }
  if (found) {
    _aimEl.style.opacity = '1';
    _aimEl.style.borderBottomColor = '#ff6a5ae6';
    _aimEl.style.transform = 'rotate(' + (bestRel * 180 / Math.PI).toFixed(1) + 'deg)';
  } else {
    _aimEl.style.opacity = '.2';
    _aimEl.style.borderBottomColor = '#ffffffd9';
    _aimEl.style.transform = 'rotate(0deg)';
  }
}


// ---------- إشعارات اللعب ----------
// الـHUD كان فيه صفر مستمع للأحداث، فكل إعلان في اللعبة (الدايرة بتصغّر، أردروب،
// زميل واقع، XP) كان بيضيع. هنا مستمع واحد لكل حدث + طابور إشعارات: واحد ظاهر في
// الوقت، الأهم بيقطع الأقل أهمية، وكل إشعار بيختفي لوحده.
const NOTE_CSS = `
#ph-note{position:fixed;left:50%;top:calc(7.2vmin + env(safe-area-inset-top));transform:translateX(-50%);
  z-index:9;display:flex;flex-direction:column;align-items:center;gap:5px;pointer-events:none;max-width:78vw}
.ph-nt{background:#0b0f14e0;border:1px solid #ffffff2b;color:#f4f0e4;border-radius:12px;padding:7px 14px;
  font:600 2.7vmin/1.25 'Cairo',system-ui,sans-serif;text-align:center;white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis;max-width:78vw;box-shadow:0 8px 20px #0009;opacity:0;transform:translateY(-7px);
  transition:opacity .16s ease,transform .16s ease}
.ph-nt.on{opacity:1;transform:translateY(0)}
.ph-nt.hi{background:#3d1a12e8;border-color:#ff8a5e99;color:#ffe9df}
.ph-nt.lo{font:600 2.3vmin/1.2 'Cairo',system-ui,sans-serif;padding:5px 11px;background:#0b0f14c4}
body.scoped #ph-note{opacity:0!important}
`;
const NT = { hi: [], mid: [], lo: [], cur: null, until: 0, txt: '', at: 0 };
let _ntBox = null, _ntStyle = false;
const ND = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);

function noteBox() {
  if (_ntBox && _ntBox.isConnected) return _ntBox;
  if (!_ntStyle) {
    _ntStyle = true;
    const st = document.createElement('style'); st.id = 'ph-note-css'; st.textContent = NOTE_CSS;
    document.head.appendChild(st);
  }
  _ntBox = document.createElement('div'); _ntBox.id = 'ph-note';
  document.body.appendChild(_ntBox);
  return _ntBox;
}
// pr: 2 مهم (الدايرة/أردروب/قنبلة) · 1 عادي · 0 خفيف (XP)
function notify(text, pr) {
  if (!text) return;
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (text === NT.txt && now - NT.at < 4000) return;      // مفيش تكرار
  const p = pr === 2 ? 'hi' : pr === 0 ? 'lo' : 'mid';
  if (NT.cur && NT.cur.pr > (pr || 1)) { (NT[p]).push({ text, pr: pr || 1 }); return; }
  NT.txt = text; NT.at = now;
  NT.cur = { text, pr: pr || 1 };
  NT.until = now + (pr === 2 ? 3000 : 2400);
  const box = noteBox();
  box.innerHTML = '';
  const d = document.createElement('div');
  d.className = 'ph-nt ' + p;
  d.textContent = text;
  box.appendChild(d);
  requestAnimationFrame(() => d.classList.add('on'));
}
function tickNotes() {
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (NT.cur && now >= NT.until) { NT.cur = null; if (_ntBox) _ntBox.innerHTML = ''; }
  if (!NT.cur) {
    const next = NT.hi.shift() || NT.mid.shift() || NT.lo.shift();
    if (next) notify(next.text, next.pr);
  }
}

function hideDeathScreen() {
  try {
    const ds = get('deathscreen');
    if (ds && typeof ds.hide === 'function') { ds.hide(); return; }
  } catch (e) {}
  try { if (typeof window !== 'undefined' && window.__DS && window.__DS.hide) { window.__DS.hide(); return; } } catch (e) {}
  try { const r = document.getElementById('ds-root'); if (r) r.classList.remove('on'); } catch (e) {}
}

let _wired = false;
export function wireHudEvents() {
  if (_wired) return; _wired = true;
  const sub = (ev, fn) => { try { on(ev, fn); } catch (e) {} };
  // --- modes: الأهم ---
  sub('zone_shrink', d => notify('الدايرة بتصغّر · مرحلة ' + ND((d && d.stage) || 1) + '/' + ND((d && d.stages) || 1), 2));
  sub('airdrop', () => notify('عدو نزّل أردروب — شوف الخريطة', 2));
  sub('crate_open', d => notify((d && d.legendary) ? 'صندوق أسطوري اتفتح' : 'صندوق اتفتح', 2));
  sub('red_zone', () => notify('قصف جوي جاي — ابعد عن المنطقة الحمرا', 2));
  sub('red_zone_end', () => notify('القصف خلص', 1));
  sub('airstrike_incoming', d => notify('ضربة جوية بعد ' + ND((d && d.seconds) || 4) + ' ثانية', 2));
  sub('airstrike_hit', () => notify('الضربة الجوية ضربت', 1));
  sub('bomb_planted', () => notify('القنبلة اتزرعت', 2));
  sub('bomb_defused', () => notify('القنبلة اتفكّت', 2));
  sub('bomb_exploded', () => notify('القنبلة انفجرت', 2));
  sub('point_under_attack', () => notify('نقطتنا بتتهاجم', 2));
  sub('point_capture', d => notify('نقطة اتأخدت' + (d && d.label ? ' · ' + d.label : ''), 1));
  sub('point_contested', () => notify('نقطة متنازع عليها', 0));
  sub('flag_taken', () => notify('الفريق التاني خد العلم', 2));
  sub('flag_scored', () => notify('الفريق التاني سجّل', 1));
  sub('wave_spawn', d => notify('موجة ' + ND((d && d.wave) || 1) + '/' + ND((d && d.total) || 1) + ' · ' + ND((d && d.count) || 0) + ' عدو', 1));
  sub('wave_cleared', d => notify('الموجة ' + ND((d && d.wave) || 1) + ' خلصت', 1));
  sub('round_start', d => notify('الجولة ' + ND((d && d.round) || 1) + ' من ' + ND((d && d.total) || 1), 1));
  sub('round_end', d => notify('الجولة ' + ND((d && d.round) || 1) + ' خلصت', 1));
  sub('teamkill', () => notify('قتلت زميل — خد بالك', 2));
  sub('respawn', d => { hideDeathScreen(); if (d && d.human) notify('رجعت للميدان', 1); });
  // --- squad ---
  sub('squad_down', () => notify('زميل واقع — عايز إسعاف', 2));
  sub('squad_dead', () => notify('زميل مات', 2));
  sub('squad_revived', d => notify('زميل رجع' + (d && d.by ? ' · ' + d.by : ''), 1));
  sub('squad_bot_revived', d => notify((d && d.name ? d.name : 'زميل') + ' رجع', 0));
  sub('squad_ping', () => notify('زميلك علّم على مكان', 1));
  sub('squad_chat', d => notify(((d && d.who) || 'زميل') + ': ' + ((d && d.text) || ''), 1));
  sub('squad_toast', d => notify((d && d.text) || '', 1));
  // --- economy: خفيف ---
  sub('economy_level', d => notify('مستوى جديد: ' + ND((d && d.level) || 0), 1));
  sub('economy_kill', () => notify('قتل · XP', 0));
  sub('economy_assist', () => notify('مساعدة · XP', 0));
  sub('economy_claim', d => notify('مكافأة · ' + ND((d && d.coins) || 0) + ' عملة', 1));
  sub('economy_daily', d => notify('مكافأة اليوم · ' + ND((d && d.coins) || 0) + ' عملة', 1));
  sub('economy_box', d => notify('صندوق ' + ((d && d.rarity) || ''), 0));
  if (typeof window !== 'undefined') window.__NOTE = notify; // للاختبار البصري
}

export function updateHud(s) {
  if (!s || !el.hpFill) return;
  if (s.P) lastP = s.P;
  if (el.root && s.P) el.root.classList.toggle('ads', !!s.P.ads);
  // السكوب مفتوح؟ نخفي الـHUD كله ما عدا الصحة والذخيرة
  let _scoped = false;
  try { _scoped = !!(window.__SC && window.__SC.isOpen && window.__SC.isOpen()); } catch (e) {}
  if (document.body && document.body.classList.contains('scoped') !== _scoped) document.body.classList.toggle('scoped', _scoped);
  const hp = Math.max(0, Math.round(s.P.hp));
  el.hpFill.style.width = Math.min(100, hp) + '%';
  el.hpTx.textContent = ad(hp);
  el.hpFill.style.background = hp > 60 ? '#f2f2f2cc' : hp > 25 ? '#e7c06acc' : '#d9583fdd';

  const d = s.W && s.W.def;
  if (d) {
    const res = d.ammo ? ((s.W.reserve && s.W.reserve[d.ammo]) || 0) : 0;
    // ٥: العدد الحالي في الخزنة كان بيطلع فاضي («/ ٩٠» بس) لو s.W.mag جه فاضي/null — بنرجع لسعة الخزنة.
    const cur = (s.W.mag === '' || s.W.mag == null || !isFinite(+s.W.mag)) ? (+d.mag || 0) : +s.W.mag;
    el.mag.innerHTML = ad(cur) + ' <span>/ ' + ad(res) + '</span>';
    el.wn.textContent = d.ar || d.id || '';
  } else {
    el.mag.textContent = '';
    el.wn.textContent = '';
  }
  for (let i = 0; i < 3; i++) {
    const b = el['sl' + i];
    if (!b) continue;
    const has = s.W && s.W.slots && s.W.slots[i];
    b.style.opacity = has ? '1' : '.38';
    b.classList.toggle('on', !!(s.W && s.W.slot === i));
  }
  updateAim(s);
  try { tickNotes(); } catch (e) {}
  if (el.acrouch) el.acrouch.style.opacity = '1';
  if (el.ajump) el.ajump.style.opacity = (s.grounded === false) ? '.45' : '1';

  drawMap(s);
  drawCompass(s);
  tickRotate();
}

// الاشتراك في أحداث اللعبة بيبدأ مع تحميل الموديول (مش محتاج تعديل في main.js)
try { if (typeof document !== 'undefined') wireHudEvents(); } catch (e) { console.warn('[hud] wire', e); }
// إعداد زر الانبطاح (settings.prone) — بيتبعت من شاشة الإعدادات كـsettings_change
try {
  if (typeof localStorage !== 'undefined') {
    const raw = localStorage.getItem('maydan_settings_v1');
    if (raw) { const j = JSON.parse(raw); if (j && j.prone === true) setTimeout(() => setProneButton(true), 900); }
  }
} catch (e) {}
try { on('settings_change', d => { if (d && d.key === 'prone') setProneButton(!!d.val); }); } catch (e) {}
