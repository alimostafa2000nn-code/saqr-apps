// src/modules/loadingscreen.js — شاشة التحميل بين زرار «العب» وبداية المباراة.
//
// اللي بتعمله: تغطي الشاشة من لحظة الضغط على «العب» لحد ما المباراة تبقى جاهزة،
// وتعرض اسم الخريطة والوضع، قايمة الفريق على جنب، نصيحة بتتغير، وشريط تقدّم.
//
// التركيب: المهندس بيضيف سطر الاستيراد بس:
//   import './modules/loadingscreen.js';
// الوحدة بتسمع أحداث المنيو اللي موجودة أصلًا (shared.js → on):
//   'menu_start'          → تفتح الشاشة (menu.js بيبعتها جوّه startMatch)
//   'menu_match_started'  → المباراة جاهزة، تقفل
// ولو أي حدث منهم مش موجود، فيه سقف زمني وتلميس بعد ثانيتين، فالشاشة مش هتعلّق اللاعب.
//
// شريط التقدّم:
//   1) لو اللعبة بتقول نسبة حقيقية: window.__LOAD = {done, total} أو window.__loadProgress()
//      → بياخدها على طول.
//   2) وإلا بيقرا شريط المنيو نفسه (#mm-loadbar) اللي menu.js بيحرّكه على مراحل حقيقية
//      (١٠٪ عند الضغط، ٦٥٪ بعد ما الخريطة تحمّل، ١٠٠٪ في الآخر) — يعني نسبة حقيقية برضه.
//   3) ولو مفيش أي مصدر، بيشتغل شريط وقتي ومكتوب تحته «شريط تقديري» صريح.
//   وأي حد يقدر يدفع نسبة بنفسه: setProgress(0..1).
//
// اللي بيستخدمها من بره:
//   open(cfg)        -> تفتح الشاشة (cfg زي اللي في menu_start: {map, mode, bots, relation, level})
//   ready(reason)    -> المباراة جاهزة، اقفل
//   close(reason)    -> اقفل فورًا
//   isOpen()
//   setProgress(p)   -> نسبة حقيقية 0..1 (بتلغي الشريط التقديري)
//   setSquad(list)   -> قايمة الفريق يدوي [{name, color, char, you}]
//   setTip(text)     -> نصيحة واحدة بدل الدوران
//   wrap(promise,cfg)-> تفتح، تستنى الـpromise، تقفل
//   state()          -> الحالة الحالية (للاختبار)
//
// الأحداث: 'loadingscreen_open' {cfg} و 'loadingscreen_close' {reason}
// مفيش أي تعديل على ملف تاني، ومفيش طلبات نت برّه www/assets.

import { register, on, emit, get, AD, clamp } from '../shared.js';
import { t } from '../strings.js';

const MIN_TAP_MS = 2000;    // التلميس مش شغال قبل ثانيتين
const MIN_AUTO_MS = 800;    // أقل مدة تظهر فيها الشاشة لو المباراة بقت جاهزة بسرعة
const MAX_MS = 15000;       // سقف أمان: الشاشة مش هتقعد أكتر من كده
const COSMETIC_MS = 5200;   // مدة الشريط الوقتي لو مفيش نسبة حقيقية
const COSMETIC_CAP = 0.92;  // الشريط الوقتي بيقف عند ٩٢٪ لحد ما المباراة تجهز
const TIP_MS = 3800;        // كل قد إيه النصيحة تتغيّر
const FADE_MS = 320;        // مدة الخفوت عند القفل

// نصائح التحميل — مصدرها الأول www/assets/tutorial.json (loading_tips من وكيل التعليم).
// دي الاحتياطية: ١٢ نصيحة بالمصري، كلها في مصفوفة واحدة عشان تتبدّل بسهولة.
const TIPS = [
  'امشي جنب الحيط، الطريق المفتوح بياكل رصاص.',
  'عمر قبل المعركة، مش في نصها.',
  'الحاجز اللي بتقعد وراه بيحميك من النار البعيدة.',
  'صوت الخطو بيقولك العدو جاي من فين قبل ما تشوفه.',
  'القنبلة للغرفة الضيقة، متضيّعش القنبلة في الفراغ.',
  'شوزن للقريب، قناصة للبعيد، ومتقلبش بينهم وانت في نص المعركة.',
  'اتكلم مع فريقك، اللي بيسكت بيموت لوحده.',
  'راقب الخريطة الصغيرة كل شوية، مش كل دقيقة.',
  'لو خلصت رصاص، ارجع ورا مش تجري في النص.',
  'القعود بيصغّر هدفك، استخدمه ورا الحاجز.',
  'الدخان بيخبي الاتنين، استخدمه بحساب.',
  'استنى فريقك يجمّع، المتفرق سهل.',
];

// أسماء الأوضاع (زي modes.js) — المفتاح ممكن ييجي mode_classic أو classic.
const MODE_AR = {
  mode_classic: 'كلاسيك', classic: 'كلاسيك',
  mode_arena: 'ساحة', arena: 'ساحة',
  mode_control: 'سيطرة', control: 'سيطرة',
  mode_team_deathmatch: 'تيم ديث ماتش', tdm: 'تيم ديث ماتش',
  mode_training: 'تدريب', training: 'تدريب',
  mode_defend: 'دفاع عن النقطة', defend: 'دفاع عن النقطة',
  mode_solo_time: 'سولو ضد الزمن', solo: 'سولو ضد الزمن',
  mode_challenge_3: 'تحدي ٣ دقايق', challenge: 'تحدي ٣ دقايق',
};

// نصوص الشاشة: العربي من strings_ar.json لو موجود، وإلا الافتراضي اللي هنا.
const FB = {
  loading_title: 'جارٍ التحميل',
  loading_squad: 'الفريق',
  loading_you: 'أنت',
  loading_players: 'الفريق: {n}',
  loading_opponents: 'خصوم: {n}',
  loading_char: 'شخصيتك: {n}',
  loading_solo: 'لوحدك في الميدان',
  loading_tip: 'نصيحة',
  loading_tap: 'اضغط للمتابعة',
  loading_stage_map: 'بنجهّز الخريطة',
  loading_stage_field: 'بنحضّر الميدان',
  loading_stage_squad: 'بنجهّز الفريق',
  loading_stage_done: 'آخر لمسات',
  loading_cosmetic: 'شريط تقديري — اللعبة مش بتقول نسبة تحميل حقيقية',
};

const EMBLEM = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
  '<path d="M24 3.5 42 9.8V24c0 10-8 17-18 20.5C14 41 6 34 6 24V9.8Z"/>' +
  '<path d="M14 21.5 24 29l10-7.5"/><path d="M14 29 24 36.5 34 29"/></svg>';

const CSS = `
#ls{position:fixed;inset:0;z-index:60;display:none;color:#f2eee2;direction:rtl;
 font-family:'Cairo',system-ui,-apple-system,sans-serif;overflow:hidden;
 background:linear-gradient(#05070a55,#05070ad0),url(assets/brand/bg-loading-1080x1920.png) center/cover no-repeat,#0a0c10;
 opacity:0;transition:opacity .32s ease}
#ls.on{display:flex;flex-direction:column;box-sizing:border-box;opacity:1}
#ls.out{opacity:0}
#ls .wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:.035;pointer-events:none}
#ls .wm svg{width:74vmin;height:74vmin;color:#d8b45a}
#ls .glow{position:absolute;left:-10%;right:-10%;bottom:-32%;height:62%;pointer-events:none;
 background:radial-gradient(50% 50% at 50% 100%,#d8b45a24,transparent 72%)}
#ls .vig{position:absolute;inset:0;pointer-events:none;
 background:radial-gradient(72% 62% at 50% 44%,transparent 42%,#000000a8 100%)}
#ls .lemblem{display:block;width:clamp(54px,10.5vh,92px);height:auto;margin:0 auto clamp(4px,1vh,10px);border-radius:50%;filter:drop-shadow(0 4px 16px #000a)}
#ls .wrap{position:relative;z-index:2;flex:1;display:flex;flex-direction:column;gap:clamp(7px,1.4vh,15px);
 min-height:0;box-sizing:border-box;
 padding:calc(9px + env(safe-area-inset-top)) clamp(11px,2.4vw,26px) calc(9px + env(safe-area-inset-bottom))}
#ls .top{display:flex;align-items:center;gap:clamp(8px,1.5vw,14px);flex:none}
#ls .badge{width:clamp(36px,6.6vh,52px);height:clamp(36px,6.6vh,52px);border-radius:50%;flex:none;
 display:flex;align-items:center;justify-content:center;color:#e2be63;
 background:linear-gradient(160deg,#2b313b,#12151a);border:1px solid #d8b45a66}
#ls .badge svg{width:56%;height:56%}
#ls .tt{flex:1;min-width:0}
#ls .hname{font-size:clamp(18px,3.2vh,29px);font-weight:900;letter-spacing:.4px;line-height:1.16;
 background:linear-gradient(180deg,#ffe9a8,#c08f2c);-webkit-background-clip:text;background-clip:text;
 color:transparent;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ls .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
#ls .chip{padding:2px 9px;border-radius:9px;background:#ffffff0f;border:1px solid #ffffff22;
 font-size:11.5px;font-weight:600;color:#d6c9a9;white-space:nowrap}
#ls .chip.gold{background:#d8b45a26;border-color:#d8b45a88;color:#ffe9b0}
#ls .desc{font-size:11.5px;opacity:.5;margin-top:5px;line-height:1.4;overflow:hidden;
 display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#ls .main{flex:1;min-height:0;display:grid;gap:clamp(7px,1.4vw,14px);
 grid-template-columns:minmax(0,1fr) clamp(180px,26vw,262px);grid-template-areas:"prog squad"}
#ls .card{background:#ffffff0c;border:1px solid #ffffff1c;border-radius:16px;
 padding:clamp(9px,1.5vh,15px);display:flex;flex-direction:column;min-height:0;box-sizing:border-box}
#ls .pc{grid-area:prog;align-items:center;justify-content:center;gap:clamp(5px,1.1vh,11px);text-align:center}
#ls .ptitle{font-size:11.5px;letter-spacing:.7px;color:#d8b45a;font-weight:700}
#ls .pct{font-size:clamp(34px,10.5vh,64px);font-weight:900;line-height:1;color:#f7f2e4;
 text-shadow:0 2px 20px #d8b45a2e}
#ls .pct small{font-size:.52em;opacity:.6;margin-inline-start:2px;vertical-align:baseline}
#ls .bar{width:100%;height:9px;border-radius:99px;background:#ffffff14;border:1px solid #ffffff1a;
 overflow:hidden;position:relative;flex:none}
#ls .bar i{display:block;height:100%;width:0%;border-radius:99px;position:relative;
 background:linear-gradient(90deg,#c08f2c,#ffe9a8);box-shadow:0 0 12px #d8b45a66}
#ls .bar i::after{content:'';position:absolute;inset:0;background-image:linear-gradient(90deg,transparent,#ffffff70,transparent);
 background-size:45% 100%;background-repeat:no-repeat;animation:lsSheen 1.7s linear infinite}
@keyframes lsSheen{0%{background-position:-70% 0}100%{background-position:170% 0}}
#ls .stage{font-size:12.5px;opacity:.8;min-height:1.25em}
#ls .note{font-size:10.5px;opacity:.45;min-height:1.2em;line-height:1.3}
#ls .sc{grid-area:squad;gap:7px}
#ls .sh{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none}
#ls .sh b{font-size:11.5px;letter-spacing:.6px;color:#d8b45a;font-weight:700}
#ls .sh span{font-size:11px;opacity:.55}
#ls .list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:4px;
 scrollbar-width:none;-webkit-overflow-scrolling:touch}
#ls .list::-webkit-scrollbar{display:none}
#ls .row{display:flex;align-items:center;gap:7px;padding:4px 7px;border-radius:10px;flex:none;
 background:#ffffff08;border:1px solid #ffffff12;box-sizing:border-box}
#ls .row.me{background:#d8b45a1c;border-color:#d8b45a66}
#ls .row.slot{opacity:.5}
#ls .av{width:20px;height:20px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;
 font-size:10.5px;font-weight:800;color:#10141a}
#ls .nm{flex:1;min-width:0;font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ls .ch{font-size:10px;opacity:.6;flex:none;white-space:nowrap}
#ls .tg{font-size:9.5px;padding:1px 6px;border-radius:8px;background:#ffffff16;color:#e6dcc2;flex:none}
#ls .empty{font-size:11.5px;opacity:.5;padding:6px 2px}
#ls .ft{flex:none;display:flex;align-items:center;gap:9px}
#ls .tipbox{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:6px 11px;
 background:#ffffff0a;border:1px solid #ffffff14;border-radius:12px;box-sizing:border-box}
#ls .tipbox .lb{font-size:10.5px;color:#d8b45a;font-weight:700;flex:none}
#ls .tip{font-size:12.5px;opacity:0;transition:opacity .28s ease;white-space:nowrap;overflow:hidden;
 text-overflow:ellipsis;min-width:0}
#ls .tip.on{opacity:.92}
#ls .tap{font-size:11.5px;opacity:0;transition:opacity .3s ease;flex:none;white-space:nowrap;color:#e6dcc2}
#ls .tap.on{opacity:.75}
@media (max-width:620px){
  #ls .main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;
   grid-template-areas:"prog" "squad"}
  #ls .sc{max-height:42vh}
  #ls .pct{font-size:clamp(32px,7.6vh,60px)}
}
`;

const S = {
  open: false, closing: false, closeTimer: 0, t0: 0, last: 0,
  mapId: '', mapName: '', modeName: '', desc: '',
  shown: 0, target: 0, manual: null, real: false, cosmetic: true,
  tips: TIPS.slice(), tipIdx: 0, tipAt: 0, tipFade: 0, singleTip: false,
  squad: [], mates: 0, enemies: 0, charName: '', hinted: false, stage: '', note: '',
  raf: 0, mapReq: 0, tipsLoaded: false, pct: -1,
};
const el = { root: null };

function nowMs() {
  return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
}
function tr(k, vars) {
  const v = t(k);
  let s = (v && v !== k) ? v : (FB[k] || k);
  if (vars) for (const key in vars) s = s.split('{' + key + '}').join(String(vars[key]));
  return s;
}
function prettyMap(id) {
  return String(id || '').replace(/^map_/, '').replace(/_/g, ' ').trim();
}
function modeFromMap(id) {
  const s = String(id || '');
  if (/^map_arena/.test(s)) return 'arena';
  if (/^map_control|^map_domination/.test(s)) return 'control';
  if (/^map_tdm/.test(s)) return 'tdm';
  if (/^map_training/.test(s)) return 'training';
  return 'classic';
}

// ---------- بناء الشاشة ----------
function build() {
  if (el.root) return el.root;
  if (!document.body) return null;
  if (!document.getElementById('ls-style')) {
    const st = document.createElement('style');
    st.id = 'ls-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  const root = document.createElement('div');
  root.id = 'ls';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', tr('loading_title'));
  root.setAttribute('dir', 'rtl');
  root.innerHTML =
    '<div class="wm">' + EMBLEM + '</div><div class="glow"></div><div class="vig"></div>' +
    '<div class="wrap">' +
      '<div class="top">' +
        '<div class="badge">' + EMBLEM + '</div>' +
        '<div class="tt">' +
          '<div class="hname" id="ls-map">—</div>' +
          '<div class="chips">' +
            '<span class="chip gold" id="ls-mode">—</span>' +
            '<span class="chip" id="ls-team">—</span>' +
            '<span class="chip" id="ls-opp" style="display:none"></span>' +
            '<span class="chip" id="ls-char" style="display:none"></span>' +
          '</div>' +
          '<div class="desc" id="ls-desc"></div>' +
        '</div>' +
      '</div>' +
      '<div class="main">' +
        '<div class="card pc">' +
          '<div class="ptitle">' + tr('loading_title') + '</div>' +
          '<img class="lemblem" src="assets/brand/emblem-512.png" alt="">' +
          '<div class="pct" id="ls-pct">٠<small>٪</small></div>' +
          '<div class="bar"><i id="ls-fill"></i></div>' +
          '<div class="stage" id="ls-stage"></div>' +
          '<div class="note" id="ls-note"></div>' +
        '</div>' +
        '<div class="card sc">' +
          '<div class="sh"><b>' + tr('loading_squad') + '</b><span id="ls-cnt"></span></div>' +
          '<div class="list" id="ls-list"></div>' +
        '</div>' +
      '</div>' +
      '<div class="ft">' +
        '<div class="tipbox"><span class="lb">' + tr('loading_tip') + '</span>' +
          '<div class="tip" id="ls-tip"></div></div>' +
        '<div class="tap" id="ls-tap">' + tr('loading_tap') + '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(root);
  el.root = root;
  el.map = root.querySelector('#ls-map');
  el.mode = root.querySelector('#ls-mode');
  el.team = root.querySelector('#ls-team');
  el.opp = root.querySelector('#ls-opp');
  el.char = root.querySelector('#ls-char');
  el.desc = root.querySelector('#ls-desc');
  el.pct = root.querySelector('#ls-pct');
  el.fill = root.querySelector('#ls-fill');
  el.stage = root.querySelector('#ls-stage');
  el.note = root.querySelector('#ls-note');
  el.list = root.querySelector('#ls-list');
  el.cnt = root.querySelector('#ls-cnt');
  el.tip = root.querySelector('#ls-tip');
  el.tap = root.querySelector('#ls-tap');
  root.addEventListener('pointerdown', onTap);
  return root;
}

function paintHeader() {
  if (!el.root) return;
  el.map.textContent = S.mapName || prettyMap(S.mapId) || '—';
  el.mode.textContent = S.modeName || '—';
  if (S.mates > 0) {
    el.team.textContent = tr('loading_players', { n: AD(S.mates) });
    el.team.style.display = '';
  } else {
    el.team.textContent = tr('loading_solo');
    el.team.style.display = '';
  }
  if (S.enemies > 0) {
    el.opp.textContent = tr('loading_opponents', { n: AD(S.enemies) });
    el.opp.style.display = '';
  } else {
    el.opp.style.display = 'none';
  }
  if (S.charName) {
    el.char.textContent = tr('loading_char', { n: S.charName });
    el.char.style.display = '';
  } else {
    el.char.style.display = 'none';
  }
  el.desc.textContent = S.desc || '';
  el.desc.style.display = S.desc ? '' : 'none';
}

function paintSquad() {
  if (!el.root) return;
  el.list.innerHTML = '';
  el.cnt.textContent = S.squad.length ? AD(S.squad.length) : '';
  if (!S.squad.length) {
    const e = document.createElement('div');
    e.className = 'empty';
    e.textContent = tr('loading_solo');
    el.list.appendChild(e);
    return;
  }
  for (const p of S.squad) {
    const row = document.createElement('div');
    row.className = 'row' + (p.you ? ' me' : '') + (p.slot ? ' slot' : '');
    const av = document.createElement('i');
    av.className = 'av';
    av.style.background = p.color || (p.you ? '#d8b45a' : '#3fae6b');
    av.textContent = String(p.name || '؟').trim().charAt(0) || '؟';
    const nm = document.createElement('b');
    nm.className = 'nm';
    nm.textContent = p.name || tr('loading_you');
    row.appendChild(av);
    row.appendChild(nm);
    if (p.char) {
      const ch = document.createElement('span');
      ch.className = 'ch';
      ch.textContent = p.char;
      row.appendChild(ch);
    }
    if (p.you && p.name !== tr('loading_you')) {
      const tg = document.createElement('span');
      tg.className = 'tg';
      tg.textContent = tr('loading_you');
      row.appendChild(tg);
    }
    el.list.appendChild(row);
  }
}

function setTipText(txt, instant) {
  if (!el.tip) return;
  clearTimeout(S.tipFade);
  if (instant) {
    el.tip.textContent = txt || '';
    el.tip.classList.add('on');
    return;
  }
  el.tip.classList.remove('on');
  S.tipFade = setTimeout(() => {
    el.tip.textContent = txt || '';
    el.tip.classList.add('on');
  }, 200);
}

function paintPct() {
  if (!el.root) return;
  const n = Math.round(clamp(S.shown, 0, 1) * 100);
  if (n === S.pct) return;
  S.pct = n;
  el.pct.innerHTML = AD(n) + '<small>٪</small>';
  el.fill.style.width = n + '%';
}

function stageFor(p) {
  if (p < 0.25) return tr('loading_stage_map');
  if (p < 0.6) return tr('loading_stage_field');
  if (p < 0.9) return tr('loading_stage_squad');
  return tr('loading_stage_done');
}

// ---------- الفريق ----------
function squadFor(cfg) {
  const rows = [];
  let me = { name: '', color: '#d8b45a', char: '' };
  try {
    const m = get('menu');
    if (m && typeof m.player === 'function') {
      const p = m.player() || {};
      me.name = p.name || '';
      me.color = p.color || me.color;
    }
  } catch (e) {}
  try {
    const cs = get('charselect');
    if (cs && typeof cs.squadName === 'function') me.char = cs.squadName() || '';
  } catch (e) {}
  rows.push({ name: me.name || tr('loading_you'), color: me.color, char: me.char, you: true });

  let live = [];
  try {
    const mo = get('modes');
    if (mo && typeof mo.roster === 'function') {
      live = (mo.roster() || []).filter(p => p && !p.human && p.team === 0);
    }
  } catch (e) {}

  const bots = Math.max(0, Number(cfg && cfg.bots) || 0);
  const rel = (cfg && cfg.relation) || 'against';
  const enemies = rel === 'against' ? bots : rel === 'mixed' ? Math.ceil(bots * 0.7) : 0;
  const mateCount = rel === 'with' ? bots : rel === 'mixed' ? bots - enemies : 0;

  if (live.length) {
    live.slice(0, 15).forEach(p => rows.push({ name: p.name || '—', color: '#3fae6b' }));
  } else {
    // لسه مفيش أسماء حقيقية من modes — بنحط خانات فاضية بدل أسماء وهمية
    for (let i = 0; i < Math.min(mateCount, 15); i++) rows.push({ name: 'لاعب ' + AD(i + 2), slot: true });
  }
  return { rows, mates: Math.max(live.length, mateCount), enemies, charName: me.char };
}

// ---------- النسبة الحقيقية ----------
function probeReal() {
  try {
    const g = window.__LOAD;
    if (g && typeof g === 'object' && isFinite(g.done) && isFinite(g.total) && g.total > 0) {
      return clamp(g.done / g.total, 0, 1);
    }
    if (typeof window.__loadProgress === 'function') {
      const v = Number(window.__loadProgress());
      if (isFinite(v)) return clamp(v > 1 ? v / 100 : v, 0, 1);
    }
    // شريط المنيو نفسه (menu.js) بيتحرك على مراحل تحميل حقيقية
    const bar = document.getElementById('mm-loadbar');
    if (bar) {
      const w = parseFloat(bar.style.width);
      if (isFinite(w)) return clamp(w / 100, 0, 1);
    }
  } catch (e) {}
  return null;
}

function menuGone() {
  try {
    const mm = document.getElementById('mm');
    return !!(mm && !mm.classList.contains('on'));
  } catch (e) { return false; }
}

// ---------- دورة الحياة ----------
function applyCfg(cfg) {
  const c = cfg || {};
  S.mapId = c.map || 'map_arena_yard';
  S.mapName = prettyMap(S.mapId);
  const key = c.mode || '';
  S.modeName = MODE_AR[key] || MODE_AR[modeFromMap(S.mapId)] || prettyMap(S.mapId);
  S.desc = '';
  const sq = squadFor(c);
  S.squad = sq.rows;
  S.mates = sq.mates;
  S.enemies = sq.enemies;
  S.charName = sq.charName || '';
  paintHeader();
  paintSquad();
}

async function loadMapMeta(id) {
  if (!id) return;
  const req = ++S.mapReq;
  try {
    const r = await fetch('assets/maps/' + id + '.json', { cache: 'force-cache' });
    if (!r || !r.ok) return;
    const j = await r.json();
    if (req !== S.mapReq || !S.open) return;
    const m = (j && j.meta) || {};
    if (m.name_ar) S.mapName = m.name_ar;
    if (m.description_ar) S.desc = m.description_ar;
    if (m.mode_id && !(S.modeName && S.modeName !== prettyMap(S.mapId))) {
      S.modeName = MODE_AR[m.mode_id] || S.modeName;
    }
    paintHeader();
  } catch (e) {}
}

async function loadTips() {
  if (S.tipsLoaded) return;
  S.tipsLoaded = true;
  try {
    const r = await fetch('assets/tutorial.json', { cache: 'force-cache' });
    if (!r || !r.ok) return;
    const j = await r.json();
    const file = Array.isArray(j && j.loading_tips)
      ? j.loading_tips.filter(x => typeof x === 'string' && x.trim()) : [];
    if (!file.length || S.singleTip) return;
    const seen = new Set();
    S.tips = file.concat(TIPS).filter(x => {
      const k = x.trim();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if (S.tipIdx >= S.tips.length) S.tipIdx = 0;
  } catch (e) {}
}

function tick(now) {
  if (!S.open) return;
  const dt = Math.min(0.08, Math.max(0, (now - (S.last || now)) / 1000));
  S.last = now;
  const elapsed = now - S.t0;

  const p = probeReal();
  if (p != null) {
    if (S.cosmetic) S.cosmetic = false;
    S.real = true;
    if (p > S.target) S.target = p;
  }
  if (S.manual != null) {
    S.cosmetic = false;
    S.real = true;
    S.target = Math.max(S.target, clamp(S.manual, 0, 1));
  }
  if (S.cosmetic) {
    const k = clamp(elapsed / COSMETIC_MS, 0, 1);
    S.target = Math.max(S.target, COSMETIC_CAP * (1 - Math.pow(1 - k, 2.2)));
  }
  if (!S.closing) {
    S.shown = Math.max(S.shown, S.shown + (S.target - S.shown) * Math.min(1, dt * 7));
    if (S.shown > 1) S.shown = 1;
  }
  paintPct();

  const st = stageFor(S.shown);
  if (st !== S.stage) { S.stage = st; if (el.stage) el.stage.textContent = st; }

  const note = S.cosmetic ? tr('loading_cosmetic') : '';
  if (note !== S.note) { S.note = note; if (el.note) el.note.textContent = note; }

  if (!S.singleTip && S.tips.length > 1 && now - S.tipAt >= TIP_MS) {
    S.tipAt = now;
    S.tipIdx = (S.tipIdx + 1) % S.tips.length;
    setTipText(S.tips[S.tipIdx]);
  }

  if (!S.hinted && elapsed >= MIN_TAP_MS) {
    S.hinted = true;
    if (el.tap) el.tap.classList.add('on');
  }

  if (!S.closing) {
    if (elapsed >= MAX_MS) finish('timeout');
    else if (elapsed > 1500 && menuGone()) finish('menu-closed');
  }
}

function loop() {
  if (!S.open) { S.raf = 0; return; }
  S.raf = requestAnimationFrame(loop);
  tick(nowMs());
}

function onTap() {
  if (!S.open || S.closing) return;
  if (nowMs() - S.t0 < MIN_TAP_MS) {
    // قبل ثانيتين: الضغط بيتجاهل، بس بنوضّح إن فيه تلميس
    if (!S.hinted) {
      S.hinted = true;
      if (el.tap) el.tap.classList.add('on');
    }
    return;
  }
  finish('tap');
}

function finish(reason) {
  if (!S.open || S.closing) return;
  S.closing = true;
  S.shown = 1;
  S.target = 1;
  paintPct();
  if (el.fill) el.fill.style.width = '100%';
  if (el.root) el.root.classList.add('out');
  clearTimeout(S.closeTimer);
  S.closeTimer = setTimeout(() => close(reason), FADE_MS + 30);
}

// ---------- الـAPI ----------
export function open(cfg) {
  build();
  if (!el.root) return false;
  if (S.open) { applyCfg(cfg); return true; }
  clearTimeout(S.closeTimer);
  S.open = true;
  S.closing = false;
  S.t0 = nowMs();
  S.last = S.t0;
  S.shown = 0;
  S.target = 0;
  S.manual = null;
  S.real = false;
  S.cosmetic = true;
  S.hinted = false;
  S.pct = -1;
  S.stage = '';
  S.note = '';
  S.tipIdx = 0;
  S.tipAt = S.t0;
  S.tips = TIPS.slice();
  S.singleTip = false;
  applyCfg(cfg);
  paintPct();
  S.note = tr('loading_cosmetic');
  if (el.note) el.note.textContent = S.note;
  if (el.stage) el.stage.textContent = stageFor(0);
  if (el.tap) el.tap.classList.remove('on');
  setTipText(S.tips[0], true);
  el.root.classList.remove('out');
  el.root.classList.add('on');
  if (!S.raf) S.raf = requestAnimationFrame(loop);
  loadMapMeta(S.mapId);
  loadTips();
  emit('loadingscreen_open', { cfg: cfg || null });
  return true;
}

export function close(reason) {
  clearTimeout(S.closeTimer);
  clearTimeout(S.tipFade);
  if (S.raf) { cancelAnimationFrame(S.raf); S.raf = 0; }
  const was = S.open;
  S.open = false;
  S.closing = false;
  if (el.root) {
    el.root.classList.remove('on');
    el.root.classList.remove('out');
  }
  if (was) emit('loadingscreen_close', { reason: reason || 'close' });
  return true;
}

export function ready(reason) {
  if (!S.open || S.closing) return false;
  const wait = Math.max(0, MIN_AUTO_MS - (nowMs() - S.t0));
  if (wait <= 0) { finish(reason || 'ready'); return true; }
  clearTimeout(S.closeTimer);
  S.closeTimer = setTimeout(() => finish(reason || 'ready'), wait);
  return true;
}

export function isOpen() { return S.open; }

export function setProgress(p) {
  const v = Number(p);
  if (!isFinite(v)) return false;
  S.manual = clamp(v > 1 ? v / 100 : v, 0, 1);
  S.cosmetic = false;
  S.real = true;
  return true;
}

export function setSquad(list) {
  S.squad = (Array.isArray(list) ? list : []).slice(0, 16).map((p, i) => ({
    name: (p && p.name) || 'لاعب ' + AD(i + 1),
    color: (p && p.color) || '#3fae6b',
    char: (p && p.char) || '',
    you: !!(p && p.you),
  }));
  S.mates = Math.max(0, S.squad.length - 1);
  paintSquad();
  paintHeader();
  return true;
}

export function setTip(text) {
  S.singleTip = true;
  S.tips = [String(text || '')];
  S.tipIdx = 0;
  setTipText(S.tips[0], true);
  return true;
}

export function wrap(promise, cfg) {
  open(cfg);
  return Promise.resolve(promise).then(
    v => { ready('promise'); return v; },
    e => { close('promise-error'); throw e; }
  );
}

export function state() {
  return {
    open: S.open, closing: S.closing, shown: S.shown, target: S.target,
    real: S.real, cosmetic: S.cosmetic, mapId: S.mapId, mapName: S.mapName,
    modeName: S.modeName, mates: S.mates, enemies: S.enemies,
    squad: S.squad.map(p => p.name), tip: el.tip ? el.tip.textContent : '',
    stage: S.stage, note: S.note,
  };
}

const API = { open, ready, close, isOpen, setProgress, setSquad, setTip, wrap, state };

register('loadingscreen', {
  init(ctx) {
    const boot = () => { build(); try { window.__LS = API; } catch (e) {} };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
    on('menu_start', cfg => open(cfg));
    on('menu_match_started', () => ready('match-started'));
  },
  update(dt, now) {
    // شبكة أمان: لو requestAnimationFrame واقف (تاب في الخلفية مثلًا) بنمشي من هنا
    if (!S.open) return;
    const n = now || nowMs();
    if (n - S.last > 80) tick(n);
  },
});
