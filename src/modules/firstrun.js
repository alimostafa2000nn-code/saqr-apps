// firstrun.js — أول تشغيل في حرب صقر: شاشة واحدة «ابدأ التدريب»، لوبي قصير،
// وبعدها أول مباراة موجّهة من ٧ خطوات (حركة، نظر، تصويب، نار، تعمير، خريطة، أول قتل).
//
// وحدة مستقلة: register('firstrun',{init,update}) — مش بتلمس tutorial.js ولا menu.js.
// بتستخدم منهم اللي بيصدّروه: menu.startMatch/setCfg/setPlayer، وwindow.__TUT للدليل.
//
// التخزين: localStorage['maydan_firstrun_v1'] = {step, done}
// الأحداث: 'firstrun_start' — 'firstrun_step' {i,id} — 'firstrun_done' {skipped}
// الهوك: window.__FR = {start, skip, step, state, reset}
//
// الكروت (tutorial.json) مكانها اللوبي هنا، مش فوق اللعب: tutorial.js بيفتح لوحده
// بعد ٥ ثواني من match_start، فبنقفل الفتح التلقائي ده في أول تشغيل بس.

import { register, on, emit, clamp, AD } from '../shared.js';
import { t, has } from '../strings.js';
/* menu.js بيستورد three وبيبني DOM، فبنحمّله وقت التشغيل بدل ما نعمله import ثابت.
   في اللعبة main.js بيكون حمّله أصلاً، فالتحميل ده فوري. */
let menu = { setCfg() { }, setPlayer() { }, startMatch() { }, close() { }, player() { return {}; } };
async function loadMenu() { try { menu = await import('./menu.js'); } catch (e) { } }

const LS = 'maydan_firstrun_v1';
const LS_TUT = 'maydan_tutorial_v1';

/* ---------- نصوص: strings_ar.json لو المفتاح موجود، وإلا البديل هنا ---------- */
const S_ = (k, fb) => { if (has && has(k)) { const v = t(k); if (v && v !== k) return v; } return fb; };
const TXT = {
  play: () => S_('first_run_play', 'ابدأ التدريب'),
  under: () => S_('first_run_under_play', 'خمس دقايق وهتعرف تتحرك وتضرب وتعمّر'),
  nameT: () => S_('player_title', 'اسمك في الميدان'),
  nameHint: () => S_('first_run_player_hint', 'مش لازم صورة، سيبها فاضية لو حابب'),
  lobbyT: () => S_('first_run_lobby_title', 'الفريق جاهز'),
  lobby1: () => S_('first_run_lobby_line1', 'باقي ٧ حاجات صغيرة هنعلمهالك وانت بتلعب'),
  lobby2: () => S_('first_run_lobby_line2', 'مفيش خسارة في التدريب، متقلقش'),
  ready: () => S_('lobby_ready', 'جاهز'),
  guide: () => S_('tutorial_menu', 'الدليل'),
  skip: () => S_('first_run_skip', 'سيب التعليم'),
  hint: () => S_('first_run_hint_prefix', 'تلميح'),
  outroT: () => S_('first_run_outro_title', 'خلصت التعليم'),
  outroB: () => S_('first_run_outro_body', 'دي كل الأساسيات: تتحرك، تبص، تصوّب، تضرب، تعمّر، وتقرا الخريطة. الباقي هيجيلك باللعب.'),
  outroPlay: () => S_('first_run_outro_play', 'كمّل الماتش'),
  outroAgain: () => S_('first_run_outro_again', 'جرّب تاني'),
  outroNote: () => S_('first_run_outro_note', 'التعليم موجود تاني في الإعدادات لو نسيت حاجة.'),
};

/* ---------- إعدادات أول مباراة (مش الافتراضي القاسي: ٨ بوتات مستوى ٣ ضدك) ---------- */
export const FIRST_CFG = {
  map: 'map_training_ground',
  bots: 0,
  level: 0,
  relation: 'with',
  team: 'green',
};

/* ---------- الخطوات السبعة ---------- */
/* done(ctx, acc, last) بترجّع true لما اللاعب يعمل المطلوب */
export const STEPS = [
  {
    id: 'fm_move', title: 'fm_move_t', body: 'fm_move_b', hintKey: 'fm_move_h',
    titleFb: 'اتحرك', bodyFb: 'اسحب عصا الحركة اللي تحت شمال. امشي لحد الصندوق اللي قدامك.',
    hintFb: 'العصا الكبيرة اللي تحت على الشمال. اسحبها لفوق.',
    target: 'joystick_move', hintAfter: 12,
    reset(acc) { acc.moved = 0; },
    done(ctx, acc, last) {
      const P = ctx.P || {};
      const d = Math.hypot((P.x || 0) - last.x, (P.z || 0) - last.z);
      if (d > 0.002 && d < 3) acc.moved += d;      // نتجاهل النقل المفاجئ
      return acc.moved >= 6;
    },
  },
  {
    id: 'fm_look', title: 'fm_look_t', body: 'fm_look_b', hintKey: 'fm_look_h',
    titleFb: 'بص حواليك', bodyFb: 'حرّك صباعك على نص الشاشة اليمين ولف. شوف مين واقف جنبك.',
    hintFb: 'أي حتة فاضية على يمين الشاشة. اسحب يمين وشمال.',
    target: 'look_area', hintAfter: 12,
    reset(acc) { acc.look = 0; },
    done(ctx, acc, last) {
      const P = ctx.P || {};
      let d = (P.yaw || 0) - last.yaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      acc.look += Math.abs(d);
      return acc.look >= 1.4;
    },
  },
  {
    id: 'fm_aim', title: 'fm_aim_t', body: 'fm_aim_b', hintKey: 'fm_aim_h',
    titleFb: 'صوّب', bodyFb: 'دوس زر التصويب. السلاح هيرتفع لعينك، والتصويب يبقى أدق وحركتك أبطأ.',
    hintFb: 'زر التصويب جنب زر النار.',
    target: 'btn_ads', hintAfter: 12,
    reset(acc) { acc.ads = 0; },
    done(ctx, acc, last, dt) {
      const P = ctx.P || {};
      acc.ads = P.ads ? acc.ads + (dt || 1 / 30) : 0;
      return acc.ads >= 0.9;
    },
  },
  {
    id: 'fm_fire', title: 'fm_fire_t', body: 'fm_fire_b', hintKey: 'fm_fire_h',
    titleFb: 'اطلق', bodyFb: 'دوس زر النار ٣ مرات. الرقم اللي فوق يمين بينقص مع كل طلقة.',
    hintFb: 'الزر الأحمر الكبير تحت يمين.',
    target: 'btn_fire', hintAfter: 12,
    reset(acc) { acc.shots = 0; },
    done(ctx, acc, last) {
      const W = ctx.W || {};
      const mag = typeof W.mag === 'number' ? W.mag : 0;
      if (mag < last.mag) acc.shots += last.mag - mag;
      return acc.shots >= 3;
    },
  },
  {
    id: 'fm_reload', title: 'fm_reload_t', body: 'fm_reload_b', hintKey: 'fm_reload_h',
    titleFb: 'عمّر', bodyFb: 'المخزن فضي؟ دوس تعمير. وانت بتعمّر مش هتقدر تضرب، فعمّر ورا حاجة.',
    hintFb: 'زر التعمير تحت شمال.',
    target: 'btn_reload', hintAfter: 15,
    reset(acc) { acc.sawReload = false; acc.mag0 = (ctx && ctx.W && ctx.W.mag) || 0; },
    done(ctx, acc, last) {
      const W = ctx.W || {};
      if (W.reloading) acc.sawReload = true;
      if (acc.sawReload && !W.reloading && (W.mag || 0) > last.mag) return true;
      // لو المخزن كامل أصلاً، نكتفي بمجرد ما يدوس تعمير
      return acc.sawReload && !W.reloading;
    },
  },
  {
    id: 'fm_minimap', title: 'fm_minimap_t', body: 'fm_minimap_b', hintKey: 'fm_minimap_h',
    titleFb: 'الخريطة', bodyFb: 'فوق في النص الخريطة. المربع اللي فيها مكانك، والنقط الحمرا الأعداء.',
    hintFb: 'دوس على الخريطة تفتح الكبيرة.',
    target: 'minimap', hintAfter: 15,
    reset(acc) { acc.mini = false; acc.t = 0; },
    done(ctx, acc, last, dt) {
      acc.t += dt || 0;
      return acc.mini || acc.t >= 8;
    },
  },
  {
    id: 'fm_kill', title: 'fm_kill_t', body: 'fm_kill_b', hintKey: 'fm_kill_h',
    titleFb: 'اقتل واحد', bodyFb: 'فيه بوت قدامك. صوّب، اطلق رشقات قصيرة، ولو اتخضيت اتحرك. لو متّ هتقوم تاني.',
    hintFb: 'متعمّرش في النص. امشي ورا حاجة وبعدين اطلق.',
    target: null, hintAfter: 40,
    reset(acc, ctx) {
      acc.alive = new Map();
      for (const b of (ctx.bots || [])) if (b) acc.alive.set(b, !!b.alive);
    },
    done(ctx, acc) {
      for (const b of (ctx.bots || [])) {
        if (!b) continue;
        const was = acc.alive.get(b);
        if (was && !b.alive) return true;
        if (was === undefined) acc.alive.set(b, !!b.alive);
      }
      return false;
    },
  },
];

/* ---------- الحالة ---------- */
const S = {
  ctx: null, phase: 'idle', i: 0, done: false, skipped: false,
  acc: {}, last: { x: 0, z: 0, yaw: 0, mag: 0 },
  hintAt: 0, hintOn: false, stepAt: 0,
  el: null, tip: null, hl: null, css: false,
  waitUntil: 0, tries: 0, ready: false, miniBound: false,
};

function load() {
  try { const j = JSON.parse(localStorage.getItem(LS) || '{}'); return { done: !!j.done, step: Math.max(0, j.step | 0) }; }
  catch (e) { return { done: false, step: 0 }; }
}
function save() {
  try { localStorage.setItem(LS, JSON.stringify({ done: S.done, step: S.i })); } catch (e) { }
}

/* ---------- الستايل ---------- */
function injectCss() {
  if (S.css || typeof document === 'undefined') return;
  if (document.getElementById('fr-css')) { S.css = true; return; }
  const st = document.createElement('style');
  st.id = 'fr-css';
  st.textContent = `
#fr{position:fixed;inset:0;z-index:90;display:none;direction:rtl;
  font-family:Cairo,system-ui,sans-serif;color:#fff;
  background:radial-gradient(120% 90% at 50% 0%,rgba(10,12,16,.88),rgba(4,5,8,.96))}
#fr.on{display:flex;align-items:center;justify-content:center;padding:16px}
#fr .box{width:100%;max-width:420px;display:flex;flex-direction:column;gap:12px;
  padding:18px;border-radius:20px;background:linear-gradient(180deg,#1b2230,#0e1219);
  border:1px solid #ffffff22;box-shadow:0 18px 50px #000a}
#fr h2{margin:0;font-size:22px;font-weight:800}
#fr p{margin:0;font-size:15px;line-height:1.7;opacity:.9}
#fr input{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:12px;
  background:#ffffff10;border:1px solid #ffffff2b;color:#fff;font:600 17px Cairo,sans-serif}
#fr button{border:0;border-radius:14px;font-family:inherit;font-weight:800;min-height:52px;
  font-size:17px;touch-action:manipulation}
#fr .main{color:#151a22;background:linear-gradient(180deg,#f0d68c,#d8b45a)}
#fr .ghost{color:#fff;background:#ffffff12;border:1px solid #ffffff26;font-size:15px}
#fr .under{font-size:13px;opacity:.72;text-align:center;margin-top:-4px}
#fr .note{font-size:12.5px;opacity:.6;text-align:center}
#fr-tip{position:fixed;left:50%;top:9vmin;transform:translateX(-50%);z-index:88;display:none;
  direction:rtl;font-family:Cairo,system-ui,sans-serif;color:#fff;pointer-events:none;
  width:min(92vw,560px);text-align:center}
#fr-tip.on{display:block}
#fr-tip .t{font:800 4.2vmin Cairo,sans-serif;text-shadow:0 2px 6px #000a}
#fr-tip .b{font:600 3.2vmin Cairo,sans-serif;opacity:.92;line-height:1.5;text-shadow:0 2px 6px #000a;
  background:#00000066;border-radius:12px;padding:6px 12px;margin-top:4px;display:inline-block}
#fr-tip .c{font:700 2.6vmin Cairo,sans-serif;opacity:.75;margin-top:4px}
#fr-tip .h{font:600 2.8vmin Cairo,sans-serif;color:#f0d68c;margin-top:6px}
#fr-skip{position:fixed;left:10px;top:10px;z-index:89;display:none;padding:9px 14px;border-radius:999px;
  background:#000000aa;border:1px solid #ffffff44;color:#fff;font:600 13px Cairo,sans-serif;pointer-events:auto}
#fr-skip.on{display:block}
#fr-hl{position:fixed;z-index:87;display:none;pointer-events:none;border:3px solid #f0d68c;
  border-radius:16px;box-shadow:0 0 0 4px #f0d68c33,0 0 22px #f0d68c66;animation:frp 1.4s ease-in-out infinite}
@keyframes frp{0%,100%{opacity:.95}50%{opacity:.45}}
`;
  document.head.appendChild(st);
  S.css = true;
}

/* ---------- بناء الشاشة ---------- */
function build() {
  if (S.el || typeof document === 'undefined' || !document.body) return S.el;
  injectCss();
  const root = document.createElement('div');
  root.id = 'fr';
  root.setAttribute('dir', 'rtl');
  root.innerHTML = '<div class="box"><h2></h2><p class="p1"></p>' +
    '<input class="nm" maxlength="16" placeholder="اسمك" />' +
    '<div class="pane"></div><button class="main b1"></button>' +
    '<div class="under u1"></div><button class="ghost b2"></button>' +
    '<div class="note n1"></div></div>';
  document.body.appendChild(root);

  const tip = document.createElement('div');
  tip.id = 'fr-tip';
  tip.innerHTML = '<div class="t"></div><div class="b"></div><div class="c"></div><div class="h"></div>';
  document.body.appendChild(tip);

  const hl = document.createElement('div');
  hl.id = 'fr-hl';
  document.body.appendChild(hl);

  const skip = document.createElement('button');
  skip.id = 'fr-skip';
  skip.type = 'button';
  skip.textContent = TXT.skip();
  skip.addEventListener('click', (e) => { e.preventDefault(); finish(true); });
  document.body.appendChild(skip);

  S.el = root; S.tip = tip; S.hl = hl; S.skip = skip;
  const q = (s) => root.querySelector(s);
  q('.b1').addEventListener('click', () => primary());
  q('.b2').addEventListener('click', () => secondary());
  return root;
}

/* ---------- الشاشات ---------- */
function renderName() {
  S.phase = 'name';
  const root = build();
  if (!root) { emit('firstrun_start', {}); return; }
  const q = (s) => root.querySelector(s);
  q('h2').textContent = TXT.nameT();
  q('.p1').textContent = TXT.nameHint();
  q('.nm').style.display = 'block';
  try { q('.nm').value = (menu.player() || {}).name || ''; } catch (e) { }
  q('.b1').textContent = TXT.play();
  q('.b2').style.display = 'none';
  q('.u1').textContent = TXT.under();
  q('.n1').textContent = '';
  root.classList.add('on');
  emit('firstrun_start', {});
}

function renderLobby() {
  S.phase = 'lobby';
  const root = build();
  if (!root) return;
  const q = (s) => root.querySelector(s);
  q('h2').textContent = TXT.lobbyT();
  q('.p1').textContent = TXT.lobby1() + '\n' + TXT.lobby2();
  q('.p1').style.whiteSpace = 'pre-line';
  q('.nm').style.display = 'none';
  q('.b1').textContent = TXT.ready();
  q('.b2').style.display = 'block';
  q('.b2').textContent = TXT.guide();
  q('.u1').textContent = '';
  q('.n1').textContent = '';
  root.classList.add('on');
}

function renderOutro() {
  S.phase = 'outro';
  tipOff();
  hlOff();
  if (S.skip) S.skip.classList.remove('on');
  const root = build();
  if (!root) return;
  const q = (s) => root.querySelector(s);
  q('h2').textContent = TXT.outroT();
  q('.p1').textContent = TXT.outroB();
  q('.nm').style.display = 'none';
  q('.b1').textContent = TXT.outroPlay();
  q('.b2').style.display = 'block';
  q('.b2').textContent = TXT.outroAgain();
  q('.u1').textContent = '';
  q('.n1').textContent = TXT.outroNote();
  root.classList.add('on');
}

function primary() {
  const root = S.el;
  if (!root) return;
  if (S.phase === 'name') {
    const nm = (root.querySelector('.nm').value || '').trim();
    try { if (nm) menu.setPlayer({ name: nm }); } catch (e) { }
    try { menu.setCfg(FIRST_CFG); } catch (e) { }
    renderLobby();
    return;
  }
  if (S.phase === 'lobby') { startMatch(); return; }
  if (S.phase === 'outro') { close(); return; }
}

function secondary() {
  if (S.phase === 'lobby') {
    // الدليل قبل الماتش (كروت tutorial.json) — مفيش كروت فوق اللعب
    try {
      if (window.__TUT && window.__TUT.start) { window.__TUT.start(true); return; }
    } catch (e) { }
    return;
  }
  if (S.phase === 'outro') { retry(); }
}

function startMatch() {
  S.phase = 'wait';
  S.waitUntil = performance.now() + 20000;
  if (S.el) S.el.classList.remove('on');
  try { menu.close(); } catch (e) { }
  try { menu.startMatch(FIRST_CFG); } catch (e) { }
}

function retry() {
  S.i = 0; S.done = false; save();
  startMatch();
}

/* ---------- الدليل: منع الفتح التلقائي في أول تشغيل ---------- */
function silenceTutorial() {
  try {
    const j = JSON.parse(localStorage.getItem(LS_TUT) || '{}');
    localStorage.setItem(LS_TUT, JSON.stringify({ done: true, at: j.at || 0 }));
  } catch (e) { }
  /* القفل الحقيقي في الذاكرة مش في الـlocalStorage بس: قبل كده كنا بنستخدم
     start(true)+close()، ولو كروت tutorial.json لسه بتتحمّل start بترجع false
     وclose مبتعملش حاجة، فالدليل يفتح لوحده عند match_start ويتراكب مع تلميح
     أول خطوة. __TUT.silence() بيقفل من غير ما يفتح، وtutorial.js نفسه بقى
     بيستنى __FR يخلص قبل أي فتح تلقائي. */
  const T = (typeof window !== 'undefined') ? window.__TUT : null;
  try {
    if (T && T.silence) { T.silence(); return; }
    if (T && T.start) { T.start(true); T.close(); }
  } catch (e) { }
}

/* ---------- الخطوات ---------- */
function enterStep(n) {
  S.i = clamp(n, 0, STEPS.length - 1);
  const st = STEPS[S.i];
  S.stepAt = performance.now();
  S.hintOn = false;
  S.hintAt = performance.now() + (st.hintAfter || 12) * 1000;
  S.acc = {};
  try { if (st.reset) st.reset(S.acc, S.ctx); } catch (e) { }
  S.last = snapshot();
  save();
  emit('firstrun_step', { i: S.i, id: st.id });
  if (S.skip) S.skip.classList.add('on');
  renderTip();
}

function snapshot() {
  const ctx = S.ctx || {};
  const P = ctx.P || {}, W = ctx.W || {};
  return { x: P.x || 0, z: P.z || 0, yaw: P.yaw || 0, mag: typeof W.mag === 'number' ? W.mag : 0 };
}

function renderTip() {
  if (!S.tip) return;
  const st = STEPS[S.i];
  if (!st) return;
  const q = (s) => S.tip.querySelector(s);
  q('.t').textContent = S_(st.title, st.titleFb);
  q('.b').textContent = S_(st.body, st.bodyFb);
  q('.c').textContent = AD(S.i + 1) + ' / ' + AD(STEPS.length);
  q('.h').textContent = S.hintOn ? (TXT.hint() + ': ' + S_(st.hintKey, st.hintFb)) : '';
  S.tip.classList.add('on');
}

function tipOff() { if (S.tip) S.tip.classList.remove('on'); }

/* ---------- مستطيل الإشارة على الزرار الحقيقي ---------- */
function targetRect(name) {
  if (typeof document === 'undefined') return null;
  const vw = innerWidth, vh = innerHeight;
  if (name === 'look_area') return { x: vw * 0.42, y: vh * 0.08, w: vw * 0.56, h: vh * 0.8 };
  let el = null;
  if (name === 'joystick_move') el = document.querySelector('#tc > div');
  else if (name === 'btn_ads') el = document.querySelector('#tc [data-id="ads"]');
  else if (name === 'btn_fire') el = document.querySelector('#tc [data-id="fire"]');
  else if (name === 'btn_reload') el = document.querySelector('#tc [data-id="reload"]');
  else if (name === 'btn_swap') el = document.querySelector('#tc [data-id="swap"]');
  else if (name === 'minimap') el = document.getElementById('ph-map');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

function hlUpdate() {
  if (!S.hl) return;
  const st = STEPS[S.i];
  const r = st && st.target ? targetRect(st.target) : null;
  if (!r) { S.hl.style.display = 'none'; return; }
  const pad = 8;
  S.hl.style.display = 'block';
  S.hl.style.left = (r.x - pad) + 'px';
  S.hl.style.top = (r.y - pad) + 'px';
  S.hl.style.width = (r.w + pad * 2) + 'px';
  S.hl.style.height = (r.h + pad * 2) + 'px';
}
function hlOff() { if (S.hl) S.hl.style.display = 'none'; }

/* ---------- الخريطة المصغرة: ضغطة = الخطوة خلصت ---------- */
function bindMinimap() {
  if (S.miniBound || typeof document === 'undefined') return;
  const el = document.getElementById('ph-map');
  if (!el) return;
  const hit = () => { if (STEPS[S.i] && STEPS[S.i].id === 'fm_minimap') S.acc.mini = true; };
  el.addEventListener('touchstart', hit, { passive: true });
  el.addEventListener('mousedown', hit);
  S.miniBound = true;
}

/* ---------- الانهاء ---------- */
function finish(skipped) {
  S.done = true; S.skipped = !!skipped;
  save();
  tipOff(); hlOff();
  if (S.skip) S.skip.classList.remove('on');
  if (S.el) S.el.classList.remove('on');
  S.phase = 'done';
  emit('firstrun_done', { skipped: !!skipped, at: S.i });
}

function close() {
  if (S.el) S.el.classList.remove('on');
  tipOff(); hlOff();
  if (S.skip) S.skip.classList.remove('on');
  finish(false);
}

/* ---------- اللوب ---------- */
function update(dt) {
  const ctx = S.ctx;
  if (!ctx) return;
  if (S.phase === 'wait') {
    if (performance.now() > S.waitUntil) { S.phase = 'steps'; S.i = 0; enterStep(0); }
    return;
  }
  if (S.phase !== 'steps') return;

  bindMinimap();
  const st = STEPS[S.i];
  if (!st) return;

  if (S.hintOn === false && performance.now() > S.hintAt) { S.hintOn = true; renderTip(); }

  let ok = false;
  try { ok = !!st.done(ctx, S.acc, S.last, dt); } catch (e) { ok = false; }
  S.last = snapshot();

  hlUpdate();

  if (ok) {
    if (S.i >= STEPS.length - 1) { renderOutro(); return; }
    enterStep(S.i + 1);
  }
}

/* ---------- التسجيل ---------- */
register('firstrun', {
  init(ctx) {
    S.ctx = ctx || {};
    const saved = load();
    S.done = saved.done;
    S.i = saved.step || 0;
    S.ready = true;
    try { (typeof window !== 'undefined' ? window : globalThis).__FR = api; } catch (e) { }
    loadMenu();
    if (S.done) return;
    if (typeof document === 'undefined') return;
    silenceTutorial();
    // بنستنى المنيو يفتح، وبعدها بنعرض شاشتنا فوقه
    const open = () => { if (!S.done && S.phase === 'idle') renderName(); };
    setTimeout(open, 1400);
  },
  update(dt) { update(dt); },
});

on('match_start', () => { if (S.phase === 'wait') { S.phase = 'steps'; S.i = 0; enterStep(0); } });
on('live', () => { if (S.phase === 'wait') { S.phase = 'steps'; S.i = 0; enterStep(0); } });

/* ---------- هوك التشخيص ---------- */
const api = {
  start() { S.done = false; save(); renderName(); return true; },
  skip: () => { finish(true); return true; },
  step: () => S.i,
  steps: () => STEPS.map((s) => s.id),
  state: () => ({
    phase: S.phase, i: S.i, done: S.done, skipped: S.skipped,
    id: (STEPS[S.i] || {}).id || null, hint: S.hintOn,
    cfg: FIRST_CFG,
  }),
  /** يبدأ الخطوات على طول (من غير شاشات) — للتشخيص والاختبار */
  begin() { S.phase = 'steps'; S.i = 0; enterStep(0); return S.i; },
  /** ينفّذ خطوة واحدة من غير DOM — للاختبار */
  tick: (dt) => { update(dt || 1 / 30); return S.i; },
  force: (n) => { enterStep(n); return S.i; },
  reset() { S.done = false; S.i = 0; S.phase = 'idle'; try { localStorage.removeItem(LS); } catch (e) { } return true; },
};
