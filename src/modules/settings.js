// settings.js — إعدادات الجرافيك والصوت واللغة، ومحفوظة على الجهاز (بتفضل بعد ما تقفل اللعبة).
//
// الواجهة الوحيدة لإعدادات اللعبة (بند ١٠٣: نسخة واحدة تتحكم في إعدادات الجرافيك).
// التخزين: localStorage['maydan_settings_v1']، وبيتنسخ معاه:
//   maydan_gfx  — اللي main.js بيقرا منه الجرافيك عند الإقلاع
//   maydan_lang — اللي أي وحدة تانية بتقرا اللغة منه (ar / en)
//
// الجرافيك: بيتطبق عن طريق زرار #set .q اللي main.js عامل له ربط (من غير ما نلمس main.js).
// الصوت: setMuted للمفتاح العام، وقنوات المؤثرات/الأقدام/البيئة بتتقفل بتغليف sfx، لأن
//   audio.js مفيهوش bus لكل قناة. لو المهندس ضاف bus بعدين، الجزء ده يتشال.
//
// اللي بيستخدمها من بره: getSettings(), setSetting(key, val), openSettings(), closeSettings().
// الأحداث: 'settings_change' {key,val,settings} — 'gfx_change' — 'lang_change' {lang}.
import { register, on, emit, AD } from '../shared.js';
import { t } from '../strings.js';
import { setMuted, sfx } from '../audio.js';

const LS = 'maydan_settings_v1';
const LS_GFX = 'maydan_gfx';
const LS_LANG = 'maydan_lang';

const DEF = { gfx: 'mid', fps: false, crosshair: true,
  sound: { on: true, fx: true, steps: true, ambient: true }, lang: 'ar',
  vib: { on: true, fire: true, strength: 2 }, fov: 70 };

// نصوص إنجليزي للشاشة. ملف النصوص في الريبو عربي بس، فلحد ما strings_en.json يوصل
// الشاشة دي بتترجم نفسها.
const EN = {
  screen_settings: 'Settings', settings_graphics: 'Graphics quality', quality_high: 'High',
  quality_medium: 'Medium', quality_low: 'Low', settings_show_fps: 'Show frame rate',
  settings_crosshair: 'Crosshair', settings_sound: 'Sound', settings_sound_master: 'Sound on',
  settings_sound_fx: 'Effects', settings_sound_footsteps: 'Footsteps',
  settings_sound_ambient: 'Ambience', settings_language: 'Language',
  lang_arabic: 'Arabic', lang_english: 'English', settings_reset: 'Reset settings',
  settings_layout: 'Button layout', layout_edit: 'Move buttons',
  layout_note: 'Drag any button to where you want it, then tap the tick.',
  reset_confirm: 'Tap again to confirm', button_close: 'Close', saved: 'Saved',
  reset_done: 'Settings reset', on: 'On', off: 'Off', gfx_note: 'Quality changes apply right away.',
  settings_vibration: 'Vibration', settings_vib_hit: 'Vibrate when hit', settings_vib_fire: 'Vibrate on firing',
  settings_fov: 'Field of view',
  vib_low: 'Light', vib_mid: 'Medium', vib_high: 'Strong',
};

// عربي لسه مش في strings_ar.json (طلبته من المهندس يضيفه)
const FB = {
  settings_sound_master: 'الصوت', reset_confirm: 'اضغط تاني للتأكيد', saved: 'اتحفظ',
  reset_done: 'الإعدادات رجعت للوضع الافتراضي', on: 'مفعّل', off: 'معطّل',
  gfx_note: 'جودة الرسوم بتتغير على طول.',
  settings_vibration: 'الاهتزاز', settings_vib_hit: 'اهتزاز عند الإصابة', settings_vib_fire: 'اهتزاز عند الضرب',
  settings_fov: 'مجال الرؤية',
  settings_layout: 'أماكن الأزرار', layout_edit: 'حرّك الأزرار',
  layout_note: 'اسحب أي زر لمكانه اللي تحبه، وبعدين اضغط ✓.',
  vib_low: 'خفيف', vib_mid: 'متوسط', vib_high: 'قوي',
};

let S = read();
let lang = S.lang;
const el = { root: null, body: null, toast: null, fps: null, open: false };
let fpsAcc = 0, fpsN = 0, toastT = 0, resetT = 0;

function tr(k) {
  if (lang === 'en') return EN[k] || FB[k] || k;
  const v = t(k);
  return v && v !== k ? v : (FB[k] || k);
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function h(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
}

function read() {
  const d = clone(DEF);
  try {
    const raw = localStorage.getItem(LS);
    if (raw) {
      const j = JSON.parse(raw);
      if (j && typeof j === 'object') {
        if (j.gfx === 'high' || j.gfx === 'mid' || j.gfx === 'low') d.gfx = j.gfx;
        if (typeof j.fps === 'boolean') d.fps = j.fps;
        if (typeof j.crosshair === 'boolean') d.crosshair = j.crosshair;
        if (j.sound && typeof j.sound === 'object')
          for (const k in d.sound) if (typeof j.sound[k] === 'boolean') d.sound[k] = j.sound[k];
        if (j.vib && typeof j.vib === 'object') {
          if (typeof j.vib.on === 'boolean') d.vib.on = j.vib.on;
          if (typeof j.vib.fire === 'boolean') d.vib.fire = j.vib.fire;
          if (j.vib.strength >= 1 && j.vib.strength <= 3) d.vib.strength = j.vib.strength | 0;
        }
        if (j.lang === 'ar' || j.lang === 'en') d.lang = j.lang;
        if (j.fov >= 60 && j.fov <= 100) d.fov = j.fov | 0;
      }
    } else {
      // أول تشغيل بعد النسخة القديمة: نحترم اللي كان محفوظ قبل كده
      const g = localStorage.getItem(LS_GFX);
      if (g === 'high' || g === 'mid' || g === 'low') d.gfx = g;
      const l = localStorage.getItem(LS_LANG);
      if (l === 'ar' || l === 'en') d.lang = l;
    }
  } catch (e) { /* التخزين مقفول: نكمل بالافتراضي */ }
  return d;
}

function save() {
  try {
    localStorage.setItem(LS, JSON.stringify(S));
    localStorage.setItem(LS_GFX, S.gfx);
    localStorage.setItem(LS_LANG, S.lang);
  } catch (e) { toast(tr('error_save_settings')); }
}

// ---------- تطبيق الإعدادات ----------

// main.js بيربط زرار #set .q بapplyGfx بتاعه، فبنضغط الزرار بدل ما نلمسه.
function applyGfx(q) {
  let done = false;
  try {
    if (window.__GFX && window.__GFX() === q) done = true;
    else {
      const btn = document.querySelector('#set .q[data-q="' + q + '"]');
      if (btn) { btn.dispatchEvent(new MouseEvent('click', { bubbles: true })); done = true; }
    }
  } catch (e) { done = false; }
  // لو شاشة main.js مش موجودة، على الأقل نحفظ الاختيار لوقت الإقلاع الجاي
  try { localStorage.setItem(LS_GFX, q); } catch (e) {}
  return done;
}

const CH = { fx: ['fire', 'dryFire', 'reload', 'swap', 'ads', 'hit', 'kill', 'bullet', 'ui', 'loot', 'death'],
  steps: ['step'], ambient: [] };
const ORIG = {};
const OFF = function () {};
function applySound() {
  try { setMuted(!S.sound.on); } catch (e) {}
  if (!sfx) return;
  for (const ch in CH) for (const name of CH[ch]) {
    if (typeof sfx[name] !== 'function') continue;
    if (!ORIG[name]) ORIG[name] = sfx[name];
    const allowed = S.sound.on && S.sound[ch] !== false;
    try { sfx[name] = allowed ? ORIG[name] : OFF; } catch (e) {}
  }
}

function applyCrosshair() {
  const x = document.getElementById('xh');
  if (x) x.style.display = S.crosshair ? '' : 'none';
}

function applyFps() {
  if (!el.fps) {
    el.fps = h('div', null, '');
    el.fps.id = 'mset-fps';
    el.fps.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:6px;z-index:44;' +
      'font:600 13px monospace;color:#e8e2d2;background:#000000a8;padding:3px 8px;border-radius:8px;' +
      'pointer-events:none;direction:ltr';
    document.body.appendChild(el.fps);
  }
  el.fps.style.display = S.fps ? 'block' : 'none';
}

function applyLang() {
  lang = S.lang;
  try {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  } catch (e) {}
}

function applyAll() {
  applyGfx(S.gfx);
  applySound();
  applyCrosshair();
  applyFps();
  applyLang();
}

// ---------- الشاشة ----------

const CSS = `
#mset{position:fixed;inset:0;z-index:45;display:none;align-items:center;justify-content:center;
 background:#000000c8;backdrop-filter:blur(3px);font-family:system-ui,sans-serif;padding:10px}
#mset.on{display:flex}
#mset .sheet{width:min(94vw,520px);max-height:94vh;display:flex;flex-direction:column;
 background:linear-gradient(#14161c,#0c0e12);border:1px solid #ffffff24;border-radius:20px;color:#f2eee2;
 box-shadow:0 18px 50px #000a;overflow:hidden}
#mset .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;
 border-bottom:1px solid #ffffff1a}
#mset .hd b{font-size:19px;font-weight:700}
#mset .x{width:34px;height:34px;border-radius:50%;background:#ffffff14;border:1px solid #ffffff2e;
 display:flex;align-items:center;justify-content:center;font-size:17px;line-height:1}
#mset .body{overflow:auto;padding:6px 14px 14px;display:flex;flex-direction:column;gap:11px}
#mset .sec{display:flex;flex-direction:column;gap:8px}
#mset .lbl{font-size:13px;letter-spacing:.4px;color:#d8b45a;font-weight:700;margin-top:6px}
#mset .chips{display:flex;gap:8px}
#mset .chip{flex:1;text-align:center;padding:12px 6px;border-radius:13px;background:#ffffff0f;
 border:1px solid #ffffff26;font-size:15px}
#mset .chip.on{background:#d8b45a2e;border-color:#d8b45a;color:#ffe9b0;font-weight:700}
#mset .row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 13px;
 background:#ffffff0b;border:1px solid #ffffff1a;border-radius:13px;font-size:15px}
#mset input[type=range]{flex:1;min-width:90px;height:24px;accent-color:#d8b45a;background:transparent}
#mset .fovv{width:34px;text-align:center;font-size:13px;color:#e8dcbf;flex:none}
#mset .sw{width:52px;height:30px;border-radius:16px;background:#ffffff22;position:relative;flex:none;
 transition:background .15s}
#mset .sw i{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;
 transition:transform .15s;display:block}
#mset .sw.on{background:#3fae6b}
#mset .sw.on i{transform:translateX(22px)}
#mset .rst{width:100%;padding:13px;border-radius:13px;background:#ff5a3c1c;border:1px solid #ff5a3c66;
 color:#ffb9a8;font-size:15px;text-align:center}
#mset .rst.arm{background:#ff5a3c44;color:#fff}
#mset .note{font-size:12px;color:#ffffff7a;line-height:1.5}
#mset .tst{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);background:#1e8f5a;
 color:#fff;font-size:14px;padding:7px 16px;border-radius:12px;opacity:0;transition:opacity .2s;pointer-events:none}
#mset .tst.on{opacity:1}
`;

function injectCss() {
  if (document.getElementById('mset-css')) return;
  const s = h('style', null, CSS);
  s.id = 'mset-css';
  document.head.appendChild(s);
}

function toast(msg) {
  if (!el.toast) return;
  el.toast.textContent = msg;
  el.toast.classList.add('on');
  toastT = performance.now() + 1500;
}

function chips(labels, cur, onPick) {
  const w = h('div', 'chips');
  labels.forEach(([val, txt]) => {
    const c = h('div', 'chip' + (val === cur ? ' on' : ''), txt);
    c.dataset.v = val;
    c.addEventListener('click', () => { onPick(val); });
    w.appendChild(c);
  });
  return w;
}

function toggleRow(label, val, onPick) {
  const r = h('div', 'row');
  r.appendChild(h('span', null, label));
  const sw = h('div', 'sw' + (val ? ' on' : ''));
  sw.appendChild(h('i'));
  r.appendChild(sw);
  r.addEventListener('click', () => { onPick(!val); });
  return r;
}

function renderBody() {
  const b = el.body;
  b.innerHTML = '';

  const g = h('div', 'sec');
  g.appendChild(h('div', 'lbl', tr('settings_graphics')));
  g.appendChild(chips([['high', tr('quality_high')], ['mid', tr('quality_medium')], ['low', tr('quality_low')]],
    S.gfx, v => setSetting('gfx', v)));
  g.appendChild(h('div', 'note', tr('gfx_note')));
  g.appendChild(toggleRow(tr('settings_show_fps'), S.fps, v => setSetting('fps', v)));
  g.appendChild(toggleRow(tr('settings_crosshair'), S.crosshair, v => setSetting('crosshair', v)));
  {
    const fr = h('div', 'row');
    fr.appendChild(h('span', null, tr('settings_fov')));
    const rng = document.createElement('input');
    rng.type = 'range'; rng.min = '60'; rng.max = '100'; rng.step = '5'; rng.value = String(S.fov);
    const out = h('b', 'fovv', String(S.fov));
    rng.addEventListener('input', () => { out.textContent = rng.value; });
    rng.addEventListener('change', () => setSetting('fov', +rng.value));
    fr.appendChild(rng);
    fr.appendChild(out);
    g.appendChild(fr);
  }
  b.appendChild(g);

  // أماكن الأزرار: كان فيه ⚙ عايم فوق اللعب جنب الميني ماب — بقى صف هنا
  const ly = h('div', 'sec');
  {
    const lr = h('div', 'row');
    lr.appendChild(h('span', null, tr('settings_layout')));
    const lb = h('button', 'chip', tr('layout_edit'));
    lb.style.flex = 'none';
    const go = e => { if (e) { e.preventDefault(); e.stopPropagation(); } closeSettings(); try { if (window.__LAYOUT) window.__LAYOUT.toggle(); } catch (er) {} };
    lb.addEventListener('click', go);
    lb.addEventListener('touchstart', go, { passive: false });
    lr.appendChild(lb);
    ly.appendChild(lr);
  }
  ly.appendChild(h('div', 'note', tr('layout_note')));
  b.appendChild(ly);

  const s = h('div', 'sec');
  s.appendChild(h('div', 'lbl', tr('settings_sound')));
  s.appendChild(toggleRow(tr('settings_sound_master'), S.sound.on, v => setSetting('sound.on', v)));
  s.appendChild(toggleRow(tr('settings_sound_fx'), S.sound.fx, v => setSetting('sound.fx', v)));
  s.appendChild(toggleRow(tr('settings_sound_footsteps'), S.sound.steps, v => setSetting('sound.steps', v)));
  s.appendChild(toggleRow(tr('settings_sound_ambient'), S.sound.ambient, v => setSetting('sound.ambient', v)));
  b.appendChild(s);

  const vb = h('div', 'sec');
  vb.appendChild(h('div', 'lbl', tr('settings_vibration')));
  vb.appendChild(toggleRow(tr('settings_vib_hit'), S.vib.on, v => setSetting('vib.on', v)));
  vb.appendChild(toggleRow(tr('settings_vib_fire'), S.vib.fire, v => setSetting('vib.fire', v)));
  vb.appendChild(chips([['1', tr('vib_low')], ['2', tr('vib_mid')], ['3', tr('vib_high')]],
    String(S.vib.strength), v => setSetting('vib.strength', +v)));
  b.appendChild(vb);

  const l = h('div', 'sec');
  l.appendChild(h('div', 'lbl', tr('settings_language')));
  l.appendChild(chips([['ar', tr('lang_arabic')], ['en', tr('lang_english')]], S.lang, v => setSetting('lang', v)));
  b.appendChild(l);

  const r = h('div', 'sec');
  const rb = h('div', 'rst', resetT ? tr('reset_confirm') : tr('settings_reset'));
  if (resetT) rb.classList.add('arm');
  rb.addEventListener('click', () => {
    const now = performance.now();
    if (resetT && now < resetT) {
      resetT = 0;
      resetSettings();
    } else {
      resetT = now + 3500;
      rb.classList.add('arm');
      rb.textContent = tr('reset_confirm');
    }
  });
  r.appendChild(rb);
  b.appendChild(r);
}

function build() {
  if (el.root) return;
  injectCss();
  const root = h('div');
  root.id = 'mset';
  const sheet = h('div', 'sheet');
  const hd = h('div', 'hd');
  hd.appendChild(h('b', null, tr('screen_settings')));
  const x = h('div', 'x', '✕');
  x.addEventListener('click', closeSettings);
  hd.appendChild(x);
  const body = h('div', 'body');
  const tst = h('div', 'tst', '');
  sheet.appendChild(hd); sheet.appendChild(body); sheet.appendChild(tst);
  root.appendChild(sheet);
  root.addEventListener('click', e => { if (e.target === root) closeSettings(); });
  document.body.appendChild(root);
  el.root = root; el.body = body; el.toast = tst;
}

export function getSettings() { return clone(S); }

export function setSetting(key, val) {
  if (key === 'sound.on' || key === 'sound.fx' || key === 'sound.steps' || key === 'sound.ambient') {
    S.sound[key.slice(6)] = !!val;
  } else if (key === 'gfx') {
    if (val !== 'high' && val !== 'mid' && val !== 'low') return;
    S.gfx = val;
  } else if (key === 'lang') {
    if (val !== 'ar' && val !== 'en') return;
    S.lang = val;
  } else if (key === 'fps' || key === 'crosshair') {
    S[key] = !!val;
  } else if (key === 'fov') {
    const n = Math.round(+val);
    if (!(n >= 60 && n <= 100)) return;
    S.fov = n;
  } else if (key === 'vib.on' || key === 'vib.fire') {
    S.vib[key.slice(4)] = !!val;
  } else if (key === 'vib.strength') {
    const n = Math.round(+val);
    if (!(n >= 1 && n <= 3)) return;
    S.vib.strength = n;
  } else return;

  save();
  applyAll();
  if (el.root) { el.body.innerHTML = ''; renderBody(); el.root.querySelector('.hd b').textContent = tr('screen_settings'); }
  if (key === 'lang') emit('lang_change', S.lang);
  if (key === 'gfx') emit('gfx_change', S.gfx);
  emit('settings_change', { key, val, settings: clone(S) });
  if (key !== 'lang' || lang === S.lang) toast(tr('saved'));
  return clone(S);
}

export function resetSettings() {
  S = clone(DEF);
  save();
  applyAll();
  if (el.root) { el.body.innerHTML = ''; renderBody(); }
  emit('lang_change', S.lang);
  emit('settings_change', { key: '*', val: null, settings: clone(S) });
  toast(tr('reset_done'));
}

export function openSettings() {
  build();
  renderBody();
  el.root.querySelector('.hd b').textContent = tr('screen_settings');
  el.root.classList.add('on');
  el.open = true;
  try { sfx && sfx.ui && sfx.ui('menu_open'); } catch (e) {}
}

export function closeSettings() {
  if (!el.root) return;
  el.root.classList.remove('on');
  el.open = false;
  resetT = 0;
  try { sfx && sfx.ui && sfx.ui('menu_close'); } catch (e) {}
}

export function isSettingsOpen() { return el.open; }

register('settings', {
  init(ctx) {
    // شاشة main.js القديمة (#set) بتتشال، عشان تفضل شاشة إعدادات واحدة (بند ١٠٣)
    try {
      const old = document.getElementById('setbtn');
      if (old) old.style.display = 'none';
      const oldSet = document.getElementById('set');
      if (oldSet) oldSet.style.display = 'none';
    } catch (e) {}
    applyAll();
    on('settings_open', () => openSettings());
    on('lang_change', l => {
      if (l && l !== S.lang) { S.lang = l; applyLang(); if (el.root && el.open) renderBody(); }
    });
    // اختبار سريع من الكونسول / الهارنس
    window.__SET = { get: getSettings, set: setSetting, open: openSettings, close: closeSettings, reset: resetSettings };
  },
  update(dt, now) {
    if (toastT && now > toastT) { if (el.toast) el.toast.classList.remove('on'); toastT = 0; }
    if (resetT && now > resetT) { resetT = 0; if (el.root && el.open) renderBody(); }
    if (!S.fps || !el.fps) return;
    fpsAcc += dt; fpsN++;
    if (fpsAcc >= .5) {
      el.fps.textContent = AD(Math.round(fpsN / fpsAcc)) + ' FPS';
      fpsAcc = 0; fpsN = 0;
    }
  },
});
