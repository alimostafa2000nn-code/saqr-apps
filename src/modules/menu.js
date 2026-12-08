// menu.js — الشاشة الرئيسية واللوبي واختيار الفريق والاسم والصورة وشاشة البوتات
//           وشاشة آخر المباراة وشاشة التحميل.
//
// الشاشات: splash → main → player (اسم وصورة) → team (الفريق) → bots (الخريطة/العدد/المستوى/معاك ولا ضدك)
//          → lobby (اللاعبين) → loading → اللعبة. وآخر المباراة بتظهر لوحدها على MATCH_END.
//
// التخزين على الجهاز: maydan_player_v1 (الاسم والصورة)، maydan_match_cfg_v1 (آخر إعدادات مباراة)،
//                     maydan_lastmatch_v1 (آخر مباراة)، maydan_best_v1 (أفضل نتيجة).
//
// اللي بيستخدمها من بره (أي وحدة تانية أو الهارنس):
//   open(screen) close() show(name) startMatch(cfg) showLoading(text,pct) hideLoading()
//   showResults(stats) lastMatch() cfg() player() setCfg(patch) setPlayer(patch) isOpen()
// الأحداث: 'menu_start' {cfg} — 'menu_match_started' — 'settings_open'
//
// الـ ui: لو فيه وحدة مسجّلة باسم 'ui' أو 'ui_menu' في الـ registry وعندها decorate(host,info)
//   أو دالة بنفس اسم الشاشة، بننده عليها بعد كل رسم. لو مش موجودة، الشاشة بتشتغل بالرسم الداخلي.
import { register, get, on, emit, EV, AD, clamp } from '../shared.js';
import { t } from '../strings.js';
// نصوص الواجهة الخاصة بالوحدة (مش في strings_ar.json عشان مايتعارضش مع الفرق التانية)
import UX from '../../www/assets/i18n/strings_uiux.json';

const LS_PLAYER = 'maydan_player_v1';
const LS_CFG = 'maydan_match_cfg_v1';
const LS_LAST = 'maydan_lastmatch_v1';
const LS_BEST = 'maydan_best_v1';
const LS_LANG = 'maydan_lang';
const BOOT_MAP = 'map_classic_falcon';   // الخريطة اللي main.js بيفتحها عند الإقلاع (كبرناها 900×900)

const MAPS = [
  { id: 'map_arena_yard', mode: 'mode_arena' },
  { id: 'map_arena_saha', mode: 'mode_arena' },
  { id: 'map_arena_yard_b', mode: 'mode_arena' },
  { id: 'map_classic_falcon', mode: 'mode_classic' },
  { id: 'map_classic_falcon_b', mode: 'mode_classic' },
  { id: 'map_control_fort', mode: 'mode_control' },
  { id: 'map_control_fort_b', mode: 'mode_control' },
  { id: 'map_domination_oasis', mode: 'mode_control' },
  { id: 'map_domination_oasis_b', mode: 'mode_control' },
  { id: 'map_tdm_ridge', mode: 'mode_team_deathmatch' },
  { id: 'map_tdm_ridge_b', mode: 'mode_team_deathmatch' },
  { id: 'map_training_ground', mode: 'mode_training' },
  { id: 'map_training_ground_b', mode: 'mode_training' },
];

// علامات الصورة الشخصية والشعار: SVG جوه الملف، مش إيموجي (الإيموجي مش مضمون على كل جهاز)
const ICONS = {
  emblem: '<path d="M24 3.5 42 9.8V24c0 10-8 17-18 20.5C14 41 6 34 6 24V9.8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 21.5 24 29l10-7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 29 24 36.5 34 29" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  target: '<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',
  flame: '<path d="M24 4c6 8 12 12 12 21a12 12 0 0 1-24 0c0-5 3-8 5-11 1 3 3 5 5 5-1-6 0-11 2-15Z" fill="currentColor"/>',
  bolt: '<path d="M27 3 12 27h10l-3 18 17-25H25l2-17Z" fill="currentColor"/>',
  shield: '<path d="M24 4 41 10v13c0 9-7 15-17 18C14 38 7 32 7 23V10Z" fill="currentColor"/>',
  star: '<path d="M24 3l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 18l14-2Z" fill="currentColor"/>',
  crosshair: '<circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 2v9M24 37v9M2 24h9M37 24h9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  diamond: '<path d="M24 3 45 24 24 45 3 24Z" fill="currentColor"/>',
};
const GLYPHS = ['emblem', 'target', 'flame', 'bolt', 'shield', 'star', 'crosshair', 'diamond'];
const COLORS = ['#d8b45a', '#3fae6b', '#3d8ee0', '#d94040', '#9b59d0', '#e08b2c', '#20b2aa', '#c0c0c0'];
const NAMES = ['فهد', 'صقر', 'نمر', 'ذئب', 'أسد', 'سيف', 'خالد', 'عمر', 'رمزي', 'جبل',
  'حر', 'شاهين', 'باز', 'ضرغام', 'طارق', 'زياد', 'منصور', 'يوسف', 'أنس', 'رفعت'];

const DEF_CFG = { map: 'map_arena_saha', bots: 8, level: 2, relation: 'against', team: 'green', weapon: 'm416', mic: 'on', micTo: 'team', micName: '' };
const DEF_PLAYER = { name: '', glyph: 'emblem', color: '#d8b45a' };

// ---------- نصوص ----------
// الإنجليزي محلي هنا لحد ما strings_en.json يوصل. العربي من strings_ar.json وأي مفتاح ناقص
// ليه بديل هنا (طلبته من المهندس يضيفه للملف المشترك).
const EN = {
  menu_play: 'Play', menu_settings: 'Settings', menu_back: 'Back', menu_last_match: 'Last match',
  menu_team: 'Team', setup_title: 'Battle setup', setup_map: 'Map', setup_bot_count: 'Bots',
  setup_difficulty: 'Difficulty', setup_relation: 'Bots are', setup_start: 'Start battle',
  setup_next: 'Next', relation_with: 'With me', relation_against: 'Against me', relation_both: 'Both',
  team_title: 'Pick your team', team_green: 'Green team', team_red: 'Red team',
  team_you: 'You', team_next: 'Next', player_title: 'Your name and avatar', player_name: 'Name',
  player_avatar: 'Avatar', player_save: 'Save', player_name_empty: 'Type a name first',
  lobby_title: 'Lobby', lobby_my_team: 'My team', lobby_enemy_team: 'Enemy team',
  lobby_ready: 'Ready', lobby_start_modes: 'Start', lobby_summary: '{mode} · {map} · {n} bots · level {lv}',
  lobby_you: 'You', screen_loading: 'Loading', loading_tip: 'Tip',
  result_victory: 'You won', result_defeat: 'You lost', draw_title: 'Draw',
  result_rank: 'Rank', result_kills: 'Kills', result_damage: 'Damage', result_accuracy: 'Accuracy',
  result_headshots: 'Headshots', result_survival_time: 'Time alive', result_best: 'Best score',
  result_play_again: 'Play again', result_main_menu: 'Main menu', result_empty: 'No match played yet',
  bot_level_1: 'Rookie', bot_level_2: 'Easy', bot_level_3: 'Medium', bot_level_4: 'Hard',
  bot_level_5: 'Expert',
  bot_level_1_desc: 'Moves slowly and misses a lot. Good for a first match.',
  bot_level_2_desc: 'Aims okay, moves without coordination.',
  bot_level_3_desc: 'Takes cover and shoots decently. A fair match.',
  bot_level_4_desc: 'Reacts fast and flanks you. Needs focus.',
  bot_level_5_desc: 'Accurate, fast and uses cover well. The hardest challenge.',
  tip_1: 'Check your corners before you cross a street.',
  tip_2: 'Reload behind cover, not in the open.',
  tip_3: 'Aim for the chest and let the recoil walk up to the head.',
  tip_4: 'Sound tells you where they are before you see them.',
  loading_tip: 'Tip',
  loading_map_named: 'Loading {name}...', loading_bots: 'Getting the bots ready...',
  loading_almost_done: 'Almost there', err_load_failed: 'Could not load. Try again.',
  screen_main_menu: 'Main menu', app_name: 'Harb Saqr',
  menu_share: 'Share the game', contact_title: 'Contact me', contact_whatsapp: 'WhatsApp', contact_gmail: 'Gmail',
};
const FB = {
  menu_share: 'شارك اللعبة', contact_title: 'تواصل معي', contact_whatsapp: 'واتساب', contact_gmail: 'جيميل',
  menu_last_match: 'آخر مباراة', menu_team: 'الفريق', setup_relation: 'البوتات', setup_next: 'التالي',
  relation_with: 'معاك', relation_against: 'ضدك', relation_both: 'الاتنين',
  team_title: 'اختار فريقك', team_green: 'الفريق الأخضر', team_red: 'الفريق الأحمر',
  team_you: 'أنت', team_next: 'التالي', player_title: 'اسمك وصورتك', player_name: 'الاسم',
  player_avatar: 'الصورة', player_save: 'حفظ', player_name_empty: 'اكتب اسم الأول',
  lobby_title: 'اللوبي', lobby_my_team: 'فريقي', lobby_enemy_team: 'الفريق الخصم',
  lobby_ready: 'جاهز', lobby_start_modes: 'بدء', lobby_summary: '{mode} · {map} · {n} بوت · مستوى {lv}',
  lobby_you: 'أنت', tip_1: 'بص على الأركان قبل ما تعدّي الشارع.',
  tip_2: 'عمّر ورا ساتر، مش في النص.', tip_3: 'صوّب على الصدر وسيب الارتداد يطلع للراس.',
  tip_4: 'الصوت بيقولك هو فين قبل ما تشوفه.', result_empty: 'لسه مفيش مباراة', loading_tip: 'نصيحة',
};

let lang = 'ar';
function xMark(){const w=document.createElement('span');w.style.cssText='position:relative;display:block;width:13px;height:13px';const a=document.createElement('i'),c=document.createElement('i');a.style.cssText=c.style.cssText='position:absolute;left:0;top:50%;width:100%;height:2px;background:#fff;border-radius:2px;margin-top:-1px';a.style.transform='rotate(45deg)';c.style.transform='rotate(-45deg)';w.appendChild(a);w.appendChild(c);return w;}
function tr(k, vars) {
  let s;
  const ux = (UX[lang] || {})[k] != null ? UX[lang][k] : (UX.ar && UX.ar[k] != null ? UX.ar[k] : null);
  if (ux != null) s = ux;
  else if (lang === 'en') s = EN[k] != null ? EN[k] : (FB[k] != null ? FB[k] : k);
  else { const v = t(k); s = v && v !== k ? v : (FB[k] != null ? FB[k] : k); }
  if (vars) for (const v in vars) s = s.split('{' + v + '}').join(String(vars[v]));
  return s;
}

// ---------- أدوات ----------
const clone = o => JSON.parse(JSON.stringify(o));
const wait = ms => new Promise(r => setTimeout(r, ms));
const h = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
};
// علامة SVG من الجدول اللي فوق. المحتوى ثابت جوه الملف، مفيش أي نص من بره.
function icon(name, extra) {
  const s = document.createElement('span');
  s.className = 'ic ' + (extra || '');
  s.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">' + (ICONS[name] || ICONS.emblem) + '</svg>';
  return s;
}

// ---------- حالة ----------
const S = { screen: 'splash', cfg: readCfg(), player: readPlayer() };
const el = { root: null, body: null, top: null, on: false, splashT: 0 };
const stack = [];
let ctxRef = null, loadPct = 0, loadTxt = '', tipIdx = 0;

function readJson(key, def) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return clone(def);
    const j = JSON.parse(raw);
    return j && typeof j === 'object' ? j : clone(def);
  } catch (e) { return clone(def); }
}
function writeJson(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
}

function readCfg() {
  const c = readJson(LS_CFG, DEF_CFG), d = clone(DEF_CFG);
  // ترقية: أي حد متخزّن عنده الخريطة الصغيرة القديمة يتنقل للكبيرة الافتراضية
  if (c && c.map === 'map_arena_yard') c.map = DEF_CFG.map;
  if (MAPS.some(m => m.id === c.map)) d.map = c.map;
  if (typeof c.bots === 'number') d.bots = clamp(Math.round(c.bots), 2, 20);
  if (typeof c.level === 'number') d.level = clamp(Math.round(c.level), 0, 4);
  if (['with', 'against', 'both'].indexOf(c.relation) >= 0) d.relation = c.relation;
  if (c.team === 'green' || c.team === 'red') d.team = c.team;
  if (typeof c.weapon === 'string' && c.weapon) d.weapon = c.weapon;
  return d;
}
function readPlayer() {
  const p = readJson(LS_PLAYER, DEF_PLAYER), d = clone(DEF_PLAYER);
  if (typeof p.name === 'string') d.name = p.name.slice(0, 14);
  if (GLYPHS.indexOf(p.glyph) >= 0) d.glyph = p.glyph;
  if (COLORS.indexOf(p.color) >= 0) d.color = p.color;
  return d;
}
function readLang() {
  try { const l = localStorage.getItem(LS_LANG); return l === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
}

function mapName(id) {
  const key = 'map_' + String(id).replace(/^map_/, '');
  const v = tr(key);
  return v === key ? String(id).replace(/^map_/, '').replace(/_/g, ' ') : v;
}
const modeName = m => tr(m);
const levelName = i => tr('bot_level_' + (i + 1));
const relName = r => tr('relation_' + r);

// ---------- CSS ----------
const CSS = `
#mm{position:fixed;inset:0;z-index:40;display:none;color:#f2eee2;font-family:'Cairo',system-ui,sans-serif;
 background:linear-gradient(#05070a66,#05070acc),url(assets/brand/bg-menu-1920x1080.jpg) center/cover no-repeat,#0a0c10;overflow:hidden}
#mm.on{display:block}
#mm .wm{display:none!important;position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
 opacity:.05;pointer-events:none;user-select:none}
#mm .wm .ic{width:78vmin;height:78vmin;color:#d8b45a}
#mm .ic{display:inline-flex;align-items:center;justify-content:center;width:100%;height:100%;color:inherit}
#mm .ic svg{width:64%;height:64%;display:block}
#mm .ic.big svg{width:100%;height:100%}
#mm .wrap{position:relative;width:100%;max-width:760px;margin:0 auto;height:100%;display:flex;flex-direction:column;
 box-sizing:border-box;padding:calc(12px + env(safe-area-inset-top)) 14px calc(12px + env(safe-area-inset-bottom));overflow-y:auto}
#mm .top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none;min-height:46px}
#mm .brand{display:flex;align-items:center;gap:9px}
#mm .wmtext{font:800 26px/1 'Teko','Almarai',system-ui;color:#e8c14a;letter-spacing:1px;text-shadow:0 2px 0 #000000aa,0 0 10px #00000066}
#mm .wmimg{height:30px;width:auto;max-width:44vw;object-fit:contain;filter:drop-shadow(0 2px 6px #000a)}
#mm .logo{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 background:linear-gradient(160deg,#2b313b,#12151a);border:1px solid #d8b45a66;font-size:22px;flex:none;overflow:hidden}
#mm .nm{font-weight:800;font-size:17px;letter-spacing:.3px}
#mm .nm small{display:block;font-weight:400;font-size:11px;opacity:.55;letter-spacing:0}
#mm .av{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 font-size:20px;font-weight:800;border:2px solid #ffffff33;flex:none}
#mm .mid{flex:1 0 auto;display:flex;flex-direction:column;gap:11px;min-height:0;padding:8px 0;margin:auto 0}
#mm .hero{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0 10px}
#mm .hero .ic{width:92px;height:92px;color:#e2be63;filter:drop-shadow(0 0 22px #d8b45a40)}
#mm .hname{font-size:31px;font-weight:900;letter-spacing:.5px;text-align:center;
 background:linear-gradient(180deg,#ffe9a8,#c08f2c);-webkit-background-clip:text;background-clip:text;color:transparent}
#mm .ttl{font-size:22px;font-weight:800;text-align:center;letter-spacing:.2px}
#mm .sub{font-size:13px;text-align:center;opacity:.62;margin-top:-4px}
#mm .b .bic{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-inline-end:7px;flex:0 0 auto}
#mm .b.hasic{flex-direction:column;gap:5px;min-height:62px;padding:8px 6px}
#mm .b.hasic .bic{margin-inline-end:0;width:24px;height:24px}
#mm .b .bcap{font:600 11.5px/1 'Cairo',system-ui,sans-serif;opacity:.9;letter-spacing:0;white-space:nowrap}
#mm .b{display:flex;align-items:center;justify-content:center;gap:2px}
#mm .b{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:12px 16px;
 border-radius:16px;font-size:18px;font-weight:700;background:#ffffff12;border:1px solid #ffffff26;
 color:#f2eee2;text-align:center;box-sizing:border-box}
#mm .b.p{background:linear-gradient(160deg,#e2be63,#c08f2c);border-color:#ffe9a8;color:#221a06;
 box-shadow:0 8px 22px #d8b45a33}
#mm .b.gh{background:#ffffff08;font-size:15px;min-height:46px;font-weight:600;color:#cfc9ba}
#mm .b:active{transform:scale(.985)}
#mm .row{display:flex;gap:8px}
#mm .row .b{flex:1}
#mm .row.ct .b{min-height:34px;padding:5px 10px;font-size:12.5px;opacity:.9}
#mm .mid.main{gap:7px;padding:4px 0}
#mm .mid.main .b{min-height:44px;padding:9px 14px}
#mm .mid.main .b.p{min-height:52px}
#mm .mid.main .pl{padding:6px 9px}
#mm .card{background:#ffffff0c;border:1px solid #ffffff1c;border-radius:16px;padding:12px;
 display:flex;flex-direction:column;gap:9px}
#mm .lbl{font-size:12px;letter-spacing:.5px;color:#d8b45a;font-weight:700}
#mm .chips{display:flex;gap:7px;flex-wrap:wrap}
#mm .chip{padding:9px 13px;border-radius:12px;background:#ffffff0f;border:1px solid #ffffff22;font-size:14px}
#mm .chip.on{background:#d8b45a2e;border-color:#d8b45a;color:#ffe9b0;font-weight:700}
#mm .mapscroll{display:flex;gap:7px;overflow-x:auto;padding-bottom:3px;scrollbar-width:none}
#mm .mapscroll::-webkit-scrollbar{display:none}
#mm .mapchip{padding:9px 12px;border-radius:12px;background:#ffffff0f;border:1px solid #ffffff22;
 font-size:13px;display:flex;flex-direction:column;gap:2px;min-width:104px;flex:none}
#mm .mapchip b{font-size:14px;font-weight:700}
#mm .mapchip span{font-size:10px;opacity:.6}
#mm .mapchip.on{background:#d8b45a2e;border-color:#d8b45a}
#mm .cnt{display:flex;align-items:center;justify-content:space-between;gap:10px}
#mm .cnt .pm{width:50px;height:50px;border-radius:14px;background:#ffffff12;border:1px solid #ffffff2a;
 display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;flex:none}
#mm .cnt .v{font-size:30px;font-weight:800;min-width:64px;text-align:center}
#mm .lv{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:13px;background:#ffffff0c;
 border:1px solid #ffffff1c}
#mm .lv.on{background:#d8b45a24;border-color:#d8b45a99}
#mm .lv .d{flex:1}
#mm .lv b{font-size:15px;display:block}
#mm .lv span{font-size:11.5px;opacity:.6;line-height:1.4}
#mm .lv .n{width:26px;height:26px;border-radius:50%;background:#ffffff18;display:flex;align-items:center;
 justify-content:center;font-size:13px;font-weight:700;flex:none}
#mm .lv.on .n{background:#d8b45a;color:#221a06}
#mm .roster{display:flex;gap:10px}
#mm .roster .side{flex:1;min-width:0}
#mm .roster .side h4{margin:0 0 6px;font-size:13px;font-weight:700;opacity:.85}
#mm .pl{display:flex;align-items:center;gap:7px;padding:7px 9px;border-radius:11px;background:#ffffff0b;
 margin-bottom:5px;font-size:13px}
#mm .pl i{width:22px;height:22px;border-radius:50%;flex:none;display:flex;align-items:center;
 justify-content:center;font-size:11px;font-weight:700;color:#111;font-style:normal}
#mm .pl b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#mm .pl em{font-style:normal;font-size:10px;opacity:.55;margin-inline-start:auto;flex:none}
#mm .pl.me{background:#d8b45a1f;border:1px solid #d8b45a55}
#mm .bar{height:8px;border-radius:5px;background:#ffffff1a;overflow:hidden}
#mm .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c08f2c,#e9cd82);transition:width .25s}
#mm .tip{font-size:12.5px;opacity:.62;text-align:center;line-height:1.6;padding:0 12px}
#mm .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#mm .st{background:#ffffff0c;border:1px solid #ffffff1c;border-radius:14px;padding:11px 12px}
#mm .st span{display:block;font-size:11px;opacity:.6;margin-bottom:3px}
#mm .st b{font-size:19px;font-weight:800}
#mm .st.best{background:#d8b45a1a;border-color:#d8b45a55}
#mm .out{text-align:center;font-size:30px;font-weight:900;letter-spacing:.5px}
#mm .auto{text-align:center;font-size:13px;color:#d8b45a;margin:2px 0}
@media (max-height:560px){#mm .mid{overflow-y:auto;max-height:calc(100vh - 52px);gap:2px;padding:0;margin:0}#mm .mid .sub{display:none}#mm .st{padding:2px 4px}#mm .st span{font-size:10px}#mm .out{margin:0;font-size:18px}#mm .grid2{gap:4px}#mm .auto{margin:0;font-size:12px}#mm .st.best{padding:2px 8px}#mm .grid2{grid-template-columns:repeat(6,1fr);gap:4px}#mm .st{padding:4px 6px}#mm .st b{font-size:14px}#mm .st span{font-size:11px}#mm .st.best{padding:4px 8px}#mm .sub{font-size:12px}#mm .out{font-size:20px}#mm .row{margin-top:4px;gap:6px}#mm .ttl{font-size:18px}}
#mm .out.win{color:#5fd68d;text-shadow:0 0 26px #2f9d5f55}
#mm .out.lose{color:#ff7b62;text-shadow:0 0 26px #b33a2255}
#mm .namein{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:14px;background:#ffffff10;
 border:1px solid #ffffff2c;color:#f2eee2;font-size:17px;text-align:center;font-family:inherit}
#mm .g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#mm .g .o{aspect-ratio:1;border-radius:14px;background:#ffffff0f;border:1px solid #ffffff22;display:flex;
 align-items:center;justify-content:center;font-size:24px}
#mm .g .o.on{border-color:#d8b45a;background:#d8b45a2e}
#mm .cg{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}
#mm .cg .o{aspect-ratio:1;border-radius:50%;border:2px solid transparent}
#mm .cg .o.on{border-color:#fff}
#mm .prev{display:flex;align-items:center;justify-content:center;gap:12px;padding:4px}
#mm .prev .av{width:64px;height:64px;font-size:30px}
#mm .prev b{font-size:18px}
#mm .foot{font-size:11px;opacity:.4;text-align:center;flex:none;padding-top:6px}
#mm .newsrow{display:flex;gap:8px;font-size:13.5px;line-height:1.65;align-items:flex-start}
#mm .newsrow b{color:#d8b45a;flex:none}
`;

function injectCss() {
  if (document.getElementById('mm-css')) return;
  const s = h('style', null, CSS);
  s.id = 'mm-css';
  document.head.appendChild(s);
}

// ---------- بناء الشاشة ----------
function build() {
  if (el.root) return;
  injectCss();
  const root = h('div');
  root.id = 'mm';
  const wm = h('div', 'wm');
  wm.appendChild(icon('emblem'));
  const wrap = h('div', 'wrap');
  const top = h('div', 'top');
  const body = h('div', 'mid');
  wrap.appendChild(top); wrap.appendChild(body);
  root.appendChild(wm); root.appendChild(wrap);
  document.body.appendChild(root);
  el.root = root; el.body = body; el.top = top;
}

function avatarEl(p, cls) {
  const a = h('div', 'av ' + (cls || ''));
  a.style.background = p.color;
  a.style.color = '#141414';
  a.appendChild(icon(p.glyph || 'emblem'));
  return a;
}

function header(withAvatar) {
  const top = el.top;
  top.innerHTML = '';
  try { top.style.justifyContent = 'flex-start'; top.style.gap = '8px'; } catch (e) {}
  const brand = h('div', 'brand');
  const lg = h('div', 'logo');
  const eimg = document.createElement('img');
  eimg.src = 'assets/brand/emblem-192.png'; eimg.alt = '';
  eimg.style.cssText = 'width:100%;height:100%;object-fit:contain;border-radius:50%';
  lg.appendChild(eimg);
  brand.appendChild(lg);
  const wm = document.createElement('div');
  // قرار ٨:٢٦: wordmark نصي مؤقت «حرب صقر» بدل صورة اللوجو
  wm.className = 'wmtext'; wm.textContent = 'حرب صقر';
  brand.appendChild(wm);
  top.appendChild(brand);
  if (!withAvatar && S.screen && S.screen !== 'main' && S.screen !== 'splash' && S.screen !== 'loading' && S.screen !== 'results') {
    // قرار ٧:٤٩: خروج كل شاشة أيقونة X في الركن، مش كلمة
    const xb = h('div', 'xclose');
    xb.style.cssText = 'width:34px;height:34px;border-radius:50%;background:#ffffff1a;border:1px solid #ffffff33;display:grid;place-items:center;margin-inline-start:auto;cursor:pointer;flex:0 0 auto';
    xb.appendChild(xMark());
    xb.addEventListener('click', back);
    top.appendChild(xb);
  }
  // شريط علوي يمين: إعدادات + بريد (زي ببجي). مفيش عملات — مفيش أرقام مخترعة.
  const tb = h('div', 'topbtns');
  tb.style.cssText = 'display:flex;gap:6px;align-items:center;margin-inline-start:8px;margin-inline-end:0';
  const tbBtn = (label, svg, fn) => {
    const b = h('div', 'tb');
    b.style.cssText = 'width:30px;height:30px;border-radius:50%;background:#00000066;border:2px solid #000000e6;display:grid;place-items:center;cursor:pointer;color:#fff';
    b.innerHTML = svg; b.setAttribute('aria-label', label); b.title = label;
    b.addEventListener('click', e => { e.stopPropagation(); try { sfxClick(); } catch (er) {} fn(); });
    return b;
  };
  tb.appendChild(tbBtn(tr('menu_settings'), '<svg viewBox="0 0 24 24" width="17" height="17"><circle cx="12" cy="12" r="3.1" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>', () => { if (get('settings')) emit('settings_open'); else go('settings_missing'); }));
  tb.appendChild(tbBtn(tr('contact_gmail'), '<svg viewBox="0 0 24 24" width="17" height="17"><rect x="3.6" y="6" width="16.8" height="12" rx="2.2" stroke="#fff" stroke-width="2" fill="none"/><path d="M4.6 7.4 12 13l7.4-5.6" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>', () => openContact('gmail')));
  top.appendChild(tb);
  if (withAvatar) {
    const a = avatarEl(S.player);
    a.addEventListener('click', () => go('player'));
    top.appendChild(a);
  }
}

function btn(label, cls, fn, icon, cap) {
  const b = h('div', 'b ' + (cls || ''));
  if (icon) { const sp = h('span', 'bic'); sp.innerHTML = icon; sp.title = label; b.appendChild(sp); b.setAttribute('aria-label', label);
    if (cap) { b.classList.add('hasic'); const c = h('span', 'bcap', label); b.appendChild(c); } }
  else b.appendChild(document.createTextNode(label));
  b.addEventListener('click', e => { e.stopPropagation(); try { sfxClick(); } catch (er) {} fn(); });
  return b;
}
function sfxClick() {
  // get('ui') اتشال: مفيش موديول بالاسم ده في src/ — كان بيرجع undefined ويكمّل.
  const a = ctxRef && ctxRef.audio;
  if (a && a.sfx && a.sfx.ui) a.sfx.ui('click');
}

// ---------- جسر التطبيق (أندرويد) ----------
// زر المشاركة وزراير التواصل بتكلم التطبيق نفسه. مفيش رقم ولا اسم ولا يوزر مكتوب هنا
// ولا في أي ملف تاني في اللعبة: الزراير بتفتح التطبيقات بس، والمشاركة بتبعت ملف الـAPK.
function nativeBridge() {
  try { return (typeof window !== 'undefined' && window.Android) ? window.Android : null; } catch (e) { return null; }
}
function shareApp() {
  const b = nativeBridge();
  if (b && b.share) { try { b.share(); return true; } catch (e) {} }
  try {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: tr('app_name'), text: tr('app_name') }).catch(() => {});
      return true;
    }
  } catch (e) {}
  return false;
}
function openContact(kind) {
  const b = nativeBridge();
  if (b && b.contact) { try { b.contact(kind); return true; } catch (e) {} }
  return false;
}

function chips(items, cur, pick) {
  const w = h('div', 'chips');
  items.forEach(([v, label]) => {
    const c = h('div', 'chip' + (v === cur ? ' on' : ''), label);
    c.dataset.v = v;
    c.addEventListener('click', () => pick(v));
    w.appendChild(c);
  });
  return w;
}

// ---------- الشاشات ----------
const SCREENS = {};

SCREENS.splash = () => {
  header(false);
  const box = h('div', 'mid');
  box.style.alignItems = 'center';
  box.style.flex = '0 0 auto';
  const lg = h('div', 'hero');
  const em = icon('emblem', 'big');
  em.style.width = em.style.height = '112px';
  em.style.color = '#e2be63';
  lg.appendChild(em);
  lg.appendChild(h('div', 'hname', 'حرب صقر'));
  lg.appendChild(h('div', 'sub', tr('screen_loading')));
  box.appendChild(lg);
  el.body.appendChild(box);
  el.splashT = performance.now() + 1500;
  return box;
};

SCREENS.main = () => {
  header(false);
  const p = S.player;
  const box = h('div', 'mid main');
  box.style.margin = '0';
  box.style.justifyContent = 'flex-start';

  // بطاقة اللاعب: صورة + اسم، والضغط عليها بيفتح شاشة الاسم والصورة
  const me = h('div', 'pl me');
  me.style.padding = '9px 11px';
  const av = avatarEl(p);
  av.style.width = av.style.height = '30px';
  me.appendChild(av);
  me.appendChild(h('b', null, p.name || tr('player_title')));
  me.appendChild(h('em', null, lang === 'en' ? 'edit' : 'تعديل'));
  me.addEventListener('click', () => go('player'));
  box.appendChild(me);

  box.appendChild(btn(tr('menu_play'), 'p', () => {
    if (!S.player.name) { go('player', true); return; }
    go('team');
  }));

  /* «الجديد في النسخة» (بند ٥٨٩) — «دخول سريع» اتشال: علي رفضه.
     كان بيدخل اللاعب على طول من غير ما يختار وضع/فريق. المسار الصح: العب → الإعدادات → ابدأ. */
  const rQuick = h('div', 'row');
  rQuick.appendChild(btn(tr('menu_news'), 'gh', () => go('news'), '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 3.2l2.1 5.2 5.5 1.9-5.5 1.9L12 17.4l-2.1-5.2L4.4 10.3l5.5-1.9z" fill="#fff"/></svg>'), true);
  box.appendChild(rQuick);

  const rTop = h('div', 'row');
  rTop.appendChild(btn(tr('menu_last_match'), '', () => go('results'), '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="8.2" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 7.4V12l3.2 2" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>', true));
  rTop.appendChild(btn(tr('menu_share'), 'gh', () => shareApp(), '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 15.5V4.6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M8 8.4 12 4.4l4 4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 14.5v5h14v-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>', true));
  box.appendChild(rTop);

  const rMid = h('div', 'row');
  rMid.appendChild(btn(tr('menu_settings'), 'gh', () => { if (get('settings')) emit('settings_open'); else go('settings_missing'); }, '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="3.1" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>', true));
  rMid.appendChild(btn('الشخصيات', 'gh', () => emit('charselect_open'), '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="8" r="3.4" stroke="#fff" stroke-width="2" fill="none"/><path d="M5.4 19.2c1.3-3.7 4-5.3 6.6-5.3s5.3 1.6 6.6 5.3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>', true));
  box.appendChild(rMid);

  const ct = h('div', 'row ct');
  ct.appendChild(btn(tr('contact_whatsapp'), 'gh', () => openContact('whatsapp'), '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M4.2 19.8l1.6-4.1A8 8 0 1 1 12 20H4.2z" fill="#fff"/></svg>', true));
  ct.appendChild(btn(tr('contact_gmail'), 'gh', () => openContact('gmail'), '<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3.6" y="6" width="16.8" height="12" rx="2.2" stroke="#fff" stroke-width="2" fill="none"/><path d="M4.6 7.4 12 13l7.4-5.6" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>', true));
  box.appendChild(ct);
  el.body.appendChild(box);
  return box;
};

// بند ٥٨٩: شاشة «الجديد في النسخة» — اللاعب بيعرف إن فيه شغل حصل من غير ما يسأل.
function newsList() {
  const pack = UX[lang] || {};
  return pack.news_items || (UX.ar && UX.ar.news_items) || [];
}

SCREENS.news = () => {
  header(false);
  const box = h('div', 'mid');
  box.appendChild(h('div', 'ttl', tr('menu_news')));
  box.appendChild(h('div', 'sub', tr('news_sub')));
  const card = h('div', 'card');
  newsList().forEach(txt => {
    const row = h('div', 'newsrow');
    row.appendChild(h('b', null, '•'));
    row.appendChild(h('span', null, txt));
    card.appendChild(row);
  });
  box.appendChild(card);
  box.appendChild(btn(tr('menu_back'), '', () => back()));
  el.body.appendChild(box);
  return box;
};

SCREENS.settings_missing = () => {
  header(false);
  const box = h('div', 'mid');
  box.appendChild(h('div', 'ttl', tr('menu_settings')));
  box.appendChild(h('div', 'sub', lang === 'en' ? 'Settings module is not loaded.' : 'وحدة الإعدادات مش محمّلة.'));
  box.appendChild(btn(tr('menu_back'), '', () => back()));
  el.body.appendChild(box);
  return box;
};

SCREENS.player = () => {
  header(false);
  const draft = { name: S.player.name, glyph: S.player.glyph, color: S.player.color };
  const box = h('div', 'mid');
  box.appendChild(h('div', 'ttl', tr('player_title')));

  const prev = h('div', 'prev');
  const pav = h('div', 'av');
  pav.style.background = draft.color; pav.style.color = '#141414';
  pav.appendChild(icon(draft.glyph));
  const pnm = h('b', null, draft.name || '—');
  prev.appendChild(pav); prev.appendChild(pnm);
  box.appendChild(prev);

  const inp = h('input', 'namein');
  inp.type = 'text';
  inp.maxLength = 14;
  inp.value = draft.name;
  inp.placeholder = lang === 'en' ? 'Your name' : 'اسمك';
  inp.addEventListener('input', () => {
    draft.name = inp.value.replace(/[<>&"]/g, '').slice(0, 14);
    pnm.textContent = draft.name || '—';
  });
  box.appendChild(inp);

  const card = h('div', 'card');
  card.appendChild(h('div', 'lbl', tr('player_avatar')));
  const g = h('div', 'g');
  GLYPHS.forEach(gl => {
    const o = h('div', 'o' + (gl === draft.glyph ? ' on' : ''));
    o.style.color = gl === draft.glyph ? '#ffe9b0' : '#cfc9ba';
    o.appendChild(icon(gl));
    o.addEventListener('click', () => {
      draft.glyph = gl;
      pav.innerHTML = ''; pav.appendChild(icon(gl));
      [...g.children].forEach(c => { c.classList.remove('on'); c.style.color = '#cfc9ba'; });
      o.classList.add('on'); o.style.color = '#ffe9b0';
    });
    g.appendChild(o);
  });
  card.appendChild(g);
  const cg = h('div', 'cg');
  COLORS.forEach(c => {
    const o = h('div', 'o' + (c === draft.color ? ' on' : ''));
    o.style.background = c;
    o.addEventListener('click', () => {
      draft.color = c; pav.style.background = c;
      [...cg.children].forEach(x => x.classList.remove('on')); o.classList.add('on');
    });
    cg.appendChild(o);
  });
  card.appendChild(cg);
  box.appendChild(card);

  const err = h('div', 'sub', '');
  box.appendChild(err);
  box.appendChild(btn(tr('player_save'), 'p', () => {
    if (!draft.name.trim()) { err.textContent = tr('player_name_empty'); return; }
    S.player = { name: draft.name.trim(), glyph: draft.glyph, color: draft.color };
    writeJson(LS_PLAYER, S.player);
    emit('player_change', clone(S.player));
    back();
  }));
  el.body.appendChild(box);
  return box;
};

SCREENS.team = () => {
  header(false);
  const box = h('div', 'mid');
  box.appendChild(h('div', 'ttl', tr('team_title')));
  box.appendChild(h('div', 'sub', mapName(S.cfg.map)));

  const wrap = h('div', 'row');
  const mk = (id, label, color) => {
    const c = h('div', 'card');
    c.style.alignItems = 'center';
    c.style.borderColor = S.cfg.team === id ? color : '#ffffff1c';
    c.style.background = S.cfg.team === id ? color + '22' : '#ffffff0c';
    const dot = h('div', null, '');
    dot.style.cssText = 'width:54px;height:54px;border-radius:50%;background:' + color;
    c.appendChild(dot);
    c.appendChild(h('div', null, label));
    c.addEventListener('click', () => {
      S.cfg.team = id; saveCfg();
      el.body.innerHTML = ''; el.body.appendChild(SCREENS.team());
    });
    return c;
  };
  wrap.appendChild(mk('green', tr('team_green'), '#3fae6b'));
  wrap.appendChild(mk('red', tr('team_red'), '#d94040'));
  box.appendChild(wrap);

  box.appendChild(btn(tr('team_next'), 'p', () => go('bots')));
  el.body.appendChild(box);
  return box;
};

SCREENS.bots = () => {
  header(false);
  const box = h('div', 'mid');
  box.appendChild(h('div', 'ttl', tr('setup_title')));

  // الخريطة
  const mc = h('div', 'card');
  mc.appendChild(h('div', 'lbl', tr('setup_map')));
  const maps = h('div', 'mapscroll');
  MAPS.forEach(m => {
    const c = h('div', 'mapchip' + (m.id === S.cfg.map ? ' on' : ''));
    c.appendChild(h('b', null, mapName(m.id)));
    c.appendChild(h('span', null, modeName(m.mode)));
    c.addEventListener('click', () => {
      S.cfg.map = m.id; saveCfg();
      el.body.innerHTML = ''; el.body.appendChild(SCREENS.bots());
    });
    maps.appendChild(c);
  });
  mc.appendChild(maps);
  box.appendChild(mc);

  // قرار ٨:٤٦ — شاشة البوتات اتشالت من الواجهة (عدد/مستوى/معاك-ضدك). الكود فضل زي ما هو.
  // اختيار المايك جنب الخريطة
  const micC = h('div', 'card');
  micC.appendChild(h('div', 'lbl', 'المايك'));
  micC.appendChild(chips([['on', 'شغال'], ['off', 'مقفول']], S.cfg.mic || 'on', v => {
    S.cfg.mic = v; saveCfg();
    el.body.innerHTML = ''; el.body.appendChild(SCREENS.bots());
  }));
  // مين يسمعك — الفريق / الكل / الخصم / واحد بالاسم
  micC.appendChild(h('div', 'lbl', 'مين يسمعك'));
  micC.appendChild(chips([['team', 'الفريق كله'], ['all', 'الكل'], ['enemy', 'الخصم بس'], ['one', 'واحد بالاسم']],
    S.cfg.micTo || 'team', v => {
      S.cfg.micTo = v; saveCfg();
      el.body.innerHTML = ''; el.body.appendChild(SCREENS.bots());
    }));
  if ((S.cfg.micTo || 'team') === 'one') {
    let names = [];
    try { const r = roster(); names = r.mine.concat(r.theirs); } catch (e) {}
    if (!names.length) names = [S.player.name || 'أنت'];
    micC.appendChild(h('div', 'lbl', 'الاسم'));
    micC.appendChild(chips(names.map(nm => [nm, nm]), S.cfg.micName || names[0], v => {
      S.cfg.micName = v; saveCfg();
      el.body.innerHTML = ''; el.body.appendChild(SCREENS.bots());
    }));
  }
  box.appendChild(micC);

  box.appendChild(btn(tr('setup_start'), 'p', () => go('lobby')));
  el.body.appendChild(box);
  return box;
};

let rosterCache = { key: '', data: null };
function roster() {
  const n = S.cfg.bots;
  const key = n + '|' + S.cfg.relation;
  if (rosterCache.key === key && rosterCache.data) return rosterCache.data;
  let enemy = 0, mine = 0;
  if (S.cfg.relation === 'against') enemy = n;
  else if (S.cfg.relation === 'with') mine = n;
  else { enemy = Math.ceil(n * .7); mine = n - enemy; }
  // خلط مرة واحدة، والأسماء متتكررش بين الفريقين
  const pool = NAMES.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  let k = 0;
  const take = c => { const out = []; for (let i = 0; i < c; i++) out.push(pool[(k++) % pool.length]); return out; };
  rosterCache = { key: key, data: { mine: take(mine), theirs: take(enemy) } };
  return rosterCache.data;
}

// ---------- تصويت اللوبي (٥٧٩ الخريطة + ٥٨٠ الوضع) ----------
// مفيش سيرفر: أصوات البوتات بتتحسب مرة واحدة أول ما تدخل اللوبي، وصوتك بيتضاف عليها.
const VOTE_MODES = ['mode_classic', 'mode_arena', 'mode_control'];
let vote = null;
function vTally(k, n) {
  const a = new Array(k).fill(0);
  for (let i = 0; i < n; i++) a[Math.floor(Math.random() * k)]++;
  return a;
}
function vWinner(counts, mine) {
  let best = 0, bestN = -1;
  counts.forEach((n, i) => { const v = n + (mine === i ? 1 : 0); if (v > bestN) { bestN = v; best = i; } });
  return best;
}
function voteInit() {
  if (vote) return vote;
  const n = Math.max(1, S.cfg.bots);
  vote = { modes: VOTE_MODES.slice(), mBot: vTally(VOTE_MODES.length, n), myM: 0, maps: [], pBot: [], myP: 0 };
  voteMaps();
  return vote;
}
function voteMaps() {
  const mo = vote.modes[vWinner(vote.mBot, vote.myM)];
  vote.maps = MAPS.filter(m => m.mode === mo).map(m => m.id).slice(0, 3);
  vote.pBot = vTally(vote.maps.length, Math.max(1, S.cfg.bots));
  if (vote.myP >= vote.maps.length) vote.myP = 0;
}
function voteMapId() { return vote.maps[vWinner(vote.pBot, vote.myP)] || S.cfg.map; }
function voteModeId() { return vote.modes[vWinner(vote.mBot, vote.myM)]; }

SCREENS.lobby = () => {
  header(false);
  voteInit();
  const box = h('div', 'mid');
  box.appendChild(h('div', 'ttl', tr('lobby_title')));
  box.appendChild(h('div', 'sub', tr('lobby_summary', {
    mode: modeName(voteModeId()),
    map: mapName(voteMapId()), n: AD(S.cfg.bots), lv: AD(S.cfg.level + 1),
  })));

  const r = roster();
  const row = h('div', 'roster');
  const side = (title, list, color, isMine) => {
    const s = h('div', 'side');
    const hd = h('h4', null, title);
    hd.style.color = color;
    s.appendChild(hd);
    if (isMine) {
      const me = h('div', 'pl me');
      const i = h('i', null, (S.player.name || 'أ').trim().charAt(0));
      i.style.background = S.player.color;
      me.appendChild(i);
      me.appendChild(h('b', null, S.player.name || tr('lobby_you')));
      if (S.player.name) me.appendChild(h('em', null, tr('lobby_you')));
      s.appendChild(me);
    }
    list.forEach(nm => {
      const p = h('div', 'pl');
      const i = h('i', null, nm.charAt(0));
      i.style.background = color + 'cc';
      p.appendChild(i);
      p.appendChild(h('b', null, nm));
      p.appendChild(h('em', null, 'L' + AD(S.cfg.level + 1)));
      s.appendChild(p);
    });
    if (!list.length && !isMine) s.appendChild(h('div', 'pl', '—'));
    return s;
  };
  row.appendChild(side(tr('lobby_my_team'), r.mine, S.cfg.team === 'red' ? '#d94040' : '#3fae6b', true));
  row.appendChild(side(tr('lobby_enemy_team'), r.theirs, S.cfg.team === 'red' ? '#3fae6b' : '#d94040', false));
  box.appendChild(row);

  // بطاقة التصويت: الوضع أولاً، وبعدين خرايطة
  const vc = h('div', 'card');
  vc.appendChild(h('div', 'lbl', tr('lobby_vote')));
  const re = () => { el.body.innerHTML = ''; el.body.appendChild(SCREENS.lobby()); };
  const voteRow = (items, counts, mine, pick) => {
    const w = h('div', 'chips');
    items.forEach((label, i) => {
      const n = counts[i] + (mine === i ? 1 : 0);
      const c = h('div', 'chip' + (mine === i ? ' on' : ''), label + ' ' + AD(n));
      c.addEventListener('click', () => { pick(i); re(); });
      w.appendChild(c);
    });
    return w;
  };
  vc.appendChild(voteRow(vote.modes.map(modeName), vote.mBot, vote.myM, i => { vote.myM = i; voteMaps(); }));
  vc.appendChild(voteRow(vote.maps.map(mapName), vote.pBot, vote.myP, i => { vote.myP = i; }));
  vc.appendChild(h('div', 'tip', tr('lobby_vote_note')));
  box.appendChild(vc);

  const readyNow = () => {
    S.cfg.map = voteMapId();
    saveCfg();
    vote = null;
    startMatch();
  };
  // زرار «بدء»: بيفتح تدفق الأوضاع (لوبي ← فريق/فصيل ← ٢٤ وضع ← طيارة) لو الوحدة موجودة،
  // ولو مش موجودة بيرجع لنفس زرار «جاهز» عشان مايكسرش حاجة.
  box.appendChild(btn(tr('lobby_start_modes'), 'p', () => {
    const m = get('modes');
    if (m && typeof m.flow === 'function') { m.flow(); return; }
    if (window.__MODES && typeof window.__MODES.flow === 'function') { window.__MODES.flow(); return; }
    readyNow();
  }));
  box.appendChild(btn(tr('lobby_ready'), 'p', readyNow));
  el.body.appendChild(box);
  return box;
};

SCREENS.loading = () => {
  header(false);
  const box = h('div', 'mid');
  box.style.alignItems = 'stretch';
  box.style.flex = '0 0 auto';
  const lg = h('div', 'hero');
  const em = icon('emblem', 'big');
  em.style.width = em.style.height = '78px';
  em.style.color = '#e2be63';
  lg.appendChild(em);
  lg.appendChild(h('div', 'hname', 'حرب صقر'));
  box.appendChild(lg);
  const txt = h('div', 'sub', loadTxt || tr('loading_generic'));
  txt.id = 'mm-loadtxt';
  box.appendChild(txt);
  const bar = h('div', 'bar');
  const fill = h('i');
  fill.id = 'mm-loadbar';
  fill.style.width = (loadPct || 0) + '%';
  bar.appendChild(fill);
  box.appendChild(bar);
  const tip = h('div', 'tip', tr('loading_tip') + ': ' + tr('tip_' + (tipIdx + 1)));
  box.appendChild(tip);
  el.body.appendChild(box);
  return box;
};

// ستايل شاشة النتيجة (جدول الترتيب زي ببجي) — مرة واحدة بس
function ensureResCss() {
  if (typeof document === 'undefined' || document.getElementById('res-css')) return;
  const st = document.createElement('style'); st.id = 'res-css';
  st.textContent = ''
    + '#res-stand{display:flex;flex-direction:column;gap:3px;margin:0 0 6px;width:100%}'
    + '#res-stand .sl{display:flex;align-items:center;gap:7px;background:#ffffff0f;border:1px solid #ffffff1f;border-radius:9px;padding:4px 9px;font-size:11.5px;line-height:1.15}'
    + '#res-stand .sl .r{font-weight:800;color:#d8b45a;min-width:12px;text-align:center}'
    + '#res-stand .sl .dot{width:9px;height:9px;border-radius:50%;flex:none}'
    + '#res-stand .sl .nm{flex:1 1 auto;text-align:start;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '#res-stand .sl .kv{font-weight:800;direction:ltr;white-space:nowrap}'
    + '#res-tbl{display:flex;flex-direction:column;gap:2px;width:100%;margin-bottom:8px}'
    + '#res-tbl .tr{display:grid;grid-template-columns:22px 1fr 52px 56px;align-items:center;gap:4px;padding:2px 8px;border-radius:6px;font-size:11.5px;line-height:1.2}'
    + '#res-tbl .tr:nth-child(even){background:#ffffff0a}'
    + '#res-tbl .tr.hd{font-size:10px;opacity:.62;padding-bottom:2px}'
    + '#res-tbl .tr.me{background:#d8b45a26;box-shadow:inset 0 0 0 1px #d8b45a59}'
    + '#res-tbl .c0{opacity:.8;text-align:center;direction:ltr}'
    + '#res-tbl .c1{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}'
    + '#res-tbl .c2,#res-tbl .c3{direction:ltr;text-align:center;font-weight:700}';
  (document.head || document.documentElement).appendChild(st);
}

SCREENS.results = () => {
  header(false);
  const m = readJson(LS_LAST, null);
  const best = readJson(LS_BEST, { score: 0, kills: 0 });
  const box = h('div', 'mid');
  if (!m) {
    box.appendChild(h('div', 'ttl', tr('menu_last_match')));
    box.appendChild(h('div', 'sub', tr('result_empty')));
    box.appendChild(btn(tr('menu_back'), '', () => back()));
    el.body.appendChild(box);
    return box;
  }
  const out = h('div', 'out ' + (m.win === true ? 'win' : m.win === false ? 'lose' : ''));
  out.textContent = m.win === true ? tr('result_victory') : m.win === false ? tr('result_defeat') : tr('draw_title');
  box.appendChild(out);
  const auto = h('div', 'auto', '');
  box.appendChild(auto);
  box.appendChild(h('div', 'sub', modeName(m.mode || 'mode_arena') + ' · ' + mapName(m.map || S.cfg.map)));

  // ===== ترتيب الفرق + جدول اللاعبين (زي ببجي) =====
  ensureResCss();
  const R = (() => { try { const st2 = window.__MODES && window.__MODES.state && window.__MODES.state(); return (st2 && st2.result) || null; } catch (e) { return null; } })();
  // عقد وكيل القتال: result.counters [{id,name,team,kills,deaths}] · result.mvp · result.winner · result.draw
  let rows = (R && Array.isArray(R.counters) && R.counters.length) ? R.counters.slice()
    : ((R && Array.isArray(R.scoreboard)) ? R.scoreboard.slice() : []);
  rows = rows.map(x => ({ id: x.id, name: x.name, team: x.team | 0, kills: num(x.kills), deaths: num(x.deaths), human: !!x.human, damage: num(x.damage) }));
  rows.sort((a, b2) => b2.kills - a.kills || a.deaths - b2.deaths);
  const mvpId = (R && R.mvp && R.mvp.id != null) ? R.mvp.id : (rows[0] && rows[0].id);
  if (R && (R.draw === true || R.winner != null)) {
    const myTeam = (rows.find(x => x.human) || {}).team;
    const draw = R.draw === true || R.winner == null;
    out.className = 'out ' + (draw ? '' : (R.winner === myTeam ? 'win' : 'lose'));
    out.textContent = draw ? 'تعادل' : (R.winner === myTeam ? 'فوز' : 'خسارة');
  }
  if (rows.length) {
    const myTeam = (rows.find(x => x.human) || {}).team;
    const tb = h('div', ''); tb.id = 'res-tbl';
    tb.style.cssText = 'background:rgba(8,12,18,.62);border-radius:10px;padding:5px 8px;backdrop-filter:blur(2px);box-shadow:0 6px 18px #0006';
    const hd = h('div', 'tr hd');
    ['#', 'اللاعب', 'قتلات', 'موت'].forEach((t, i) => hd.appendChild(h('span', 'c' + i, t)));
    tb.appendChild(hd);
    rows.slice(0, 10).forEach((x, i) => {
      const isMvp = x.id === mvpId;
      const r2 = h('div', 'tr' + (x.human ? ' me' : ''));
      if (isMvp) {
        r2.style.background = 'linear-gradient(90deg,#d8b45a33,#d8b45a11)';
        r2.style.boxShadow = 'inset 0 0 0 1px #d8b45a99';
        r2.style.borderRadius = '6px';
      }
      r2.appendChild(h('span', 'c0', AD(i + 1)));
      const nm = h('span', 'c1', x.human ? (S.player.name || 'أنت') : (x.name || 'بوت'));
      nm.style.color = (x.team === 0) ? '#8ff0b0' : '#ff8b82';
      if (isMvp) nm.style.fontWeight = '800';
      r2.appendChild(nm);
      const k = h('span', 'c2', AD(x.kills)); if (isMvp) k.style.color = '#d8b45a';
      r2.appendChild(k);
      r2.appendChild(h('span', 'c3', AD(x.deaths)));
      tb.appendChild(r2);
    });
    box.appendChild(tb);
    if (mvpId != null) {
      const mvp = rows.find(x => x.id === mvpId);
      if (mvp) {
        const tag = h('div', 'sub', 'أعلى قتلات: ' + (mvp.human ? (S.player.name || 'أنت') : mvp.name) + ' · ' + AD(mvp.kills));
        tag.style.cssText = 'color:#d8b45a;font-size:12px;font-weight:800;display:block;margin:2px 0 4px;text-align:center;direction:rtl';
        box.appendChild(tag);
      }
    }
  }

  // قرار ٥:٤٩: سطر أرقام واحد بدل ٦ مربعات + سطر الرقم القياسي — الشاشة تبقى زي ببجي مش مزحومة
  const sum = h('div', 'st');
  sum.style.cssText = 'display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin:4px 0 6px;font-size:12px';
  const kv = (label, val) => { const w2 = h('span', null, label + ' '); const b2 = h('b', null, val); b2.style.cssText = 'color:#d8b45a;font-weight:800;direction:ltr'; w2.appendChild(b2); return w2; };
  sum.appendChild(kv('المركز', m.rank ? AD(m.rank) : '—'));
  sum.appendChild(kv('قتلات', AD(m.kills || 0)));
  sum.appendChild(kv('ضرر', AD(Math.round(m.damage || 0))));
  if (m.time != null) sum.appendChild(kv('وقت', clock(m.time)));
  box.appendChild(sum);

  // قرار ٥:٤٩: زرارين زي ببجي — العودة للوبي + مشاهدة. مفيش بدء تلقائي لماتش جديد
  // (كان بيبدأ ماتش لوحده بعد ٨ ثواني حتى لو اللاعب لسه بيقرا النتيجة أو خرج للوبي).
  clearInterval(_autoIv); _autoIv = null;
  auto.textContent = '';
  const row = h('div', 'row');
  row.appendChild(btn('العب تاني', 'p', () => { clearInterval(_autoIv); _autoIv = null; try { close(); } catch (e) {} try { startMatch({}); } catch (e) {} }));
  row.appendChild(btn('خروج', 'gh', () => { clearInterval(_autoIv); _autoIv = null; go('main'); }));
  box.appendChild(row);
  el.body.appendChild(box);
  return box;
};

function clock(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return '\u202D' + AD(m) + ':' + AD(String(s).padStart(2, '0')) + '\u202C';
}

// ---------- تنقل ----------
function render() {
  build();
  el.body.innerHTML = '';
  el.top.innerHTML = '';
  const fn = SCREENS[S.screen] || SCREENS.main;
  const host = fn() || el.body;
}

// skin() اتشالت: مفيش موديول في src/ بيصدّر decorate() — كانت كود ميت بيرجع فورًا.

export function show(name) {
  if (!SCREENS[name]) return false;
  S.screen = name;
  try { if (el.root && name !== 'results') el.root.style.background = ''; } catch (e) {}
  render();
  return true;
}
let _autoIv = null;
function go(name, reset) {
  if (_autoIv) { clearInterval(_autoIv); _autoIv = null; }
  if (name !== 'lobby') vote = null;
  if (reset) stack.length = 0;
  stack.push(S.screen);
  show(name);
}
function back() {
  const prev = stack.pop();
  if (prev && SCREENS[prev]) { S.screen = prev; render(); }
  else show('main');
}

// ---------- زرار الرجوع بتاع الأندرويد ----------
// قرار ٨:٠٠: pushState + popstate — الرجوع يقفل الشاشة/اللوحة المفتوحة، ولو مفيش حاجة يخرج.
let _backGuard = 0;
function topLayerClose() {
  // أعلى طبقة مفتوحة: شاشة المينيو، أو لوحة داخل اللعب (خريطة/شنطة/إعدادات/شخصيات)
  const vis = el => { try { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 4 && r.height > 4 && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05; } catch (e) { return false; } };
  const ids = ['mset', 'mcs', 'ph-bigmap', 'li-inv'];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && vis(el)) {
      const x = [...el.querySelectorAll('.x,.xclose,[data-bm="close"]')].filter(vis)[0];
      if (x) { x.click(); return true; }
    }
  }
  if (el.root && el.on) {
    const x = [...el.root.querySelectorAll('.xclose')].filter(vis)[0];
    if (x) { x.click(); return true; }
    close(); return true;
  }
  return false;
}
function armBack() {
  if (_backGuard) return;
  _backGuard = 1;
  try { history.pushState({ maydan: 1 }, ''); } catch (e) {}
  window.addEventListener('popstate', () => {
    const closed = topLayerClose();
    // لو مفيش حاجة مفتوحة: نسيب الرجوع يخرج من اللعبة
    if (closed) { try { history.pushState({ maydan: 1 }, ''); } catch (e) {} }
  });
}

// ---------- التخزين ----------
function saveCfg() { writeJson(LS_CFG, S.cfg); emit('menu_cfg', clone(S.cfg)); }

// ---------- التحميل ----------
export function showLoading(text, pct) {
  loadTxt = text || tr('loading_generic');
  if (pct != null) loadPct = clamp(pct, 0, 100);
  if (S.screen !== 'loading') { S.screen = 'loading'; render(); }
  else {
    const tEl = document.getElementById('mm-loadtxt');
    const bEl = document.getElementById('mm-loadbar');
    if (tEl) tEl.textContent = loadTxt;
    if (bEl) bEl.style.width = loadPct + '%';
  }
  open();
}
export function hideLoading() {
  if (S.screen === 'loading') show('main');
}

// ---------- بدء المباراة ----------
const MODE_KEY_OF = { mode_classic: 'classic', mode_arena: 'arena', mode_control: 'control',
  mode_team_deathmatch: 'tdm', mode_training: 'training' };
function modeKeyFor(mapId) {
  const m = MAPS.find(x => x.id === mapId);
  return (m && MODE_KEY_OF[m.mode]) || 'classic';
}
export async function startMatch(cfgOverride) {
  // الماتش أفقي بس: نقفل الاتجاه ونعلّم الـbody إننا في ماتش (شاشة «لف الموبايل» بتقراها)
  try { if (typeof document !== 'undefined') document.body.classList.add('inmatch'); } catch (e) {}
  try { if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
  if (cfgOverride) { S.cfg = Object.assign(S.cfg, cfgOverride); saveCfg(); }
  if (!S.player.name) { show('player'); open(); return false; }
  const cfg = clone(S.cfg);
  tipIdx = (tipIdx + 1) % 4;
  showLoading(tr('loading_map_named', { name: mapName(cfg.map) }), 10);
  emit('menu_start', clone(cfg));
  emit(EV.MATCH_START, clone(cfg));

  let err = null;
  const T = window.__T;
  try {
    if (T && typeof T.loadMap === 'function' && cfg.map && cfg.map !== BOOT_MAP) {
      await T.loadMap(cfg.map);
      showLoading(tr('loading_bots'), 65);
    } else {
      showLoading(tr('loading_bots'), 65);
    }
    // لو وحدة البوتات موجودة بنسلّمها الإعداد كامل (العدد/المستوى/معاك ولا ضدك).
    // لو مش موجودة، بنستخدم الهوك اللي في main.js: __T.setBots(n, level).
    const botsMod = get('bots');
    if (botsMod && typeof botsMod.spawn === 'function') {
      botsMod.spawn(cfg.bots, cfg.level, { relation: cfg.relation, team: cfg.team });
    } else if (T && typeof T.setBots === 'function') {
      T.setBots(cfg.bots, cfg.level);
    }
    const modes = get('modes');
    if (modes && typeof modes.start === 'function') modes.start(Object.assign(clone(cfg), { mode: modeKeyFor(cfg.map) }));
    const P = (ctxRef && ctxRef.P) || (T && T.P);
    if (P) { P.hp = 100; P.dead = 0; P.firing = 0; }
    if (ctxRef && ctxRef.keys) for (const k in ctxRef.keys) ctxRef.keys[k] = 0;
  } catch (e) {
    err = e;
    console.warn('[menu] startMatch', e);
  }

  showLoading(err ? tr('err_load_failed') : tr('loading_almost_done'), 100);
  await wait(err ? 900 : 420);
  hideLoading();
  close();
  if (!err) emit('menu_match_started', clone(cfg));
  return !err;
}

// ---------- آخر المباراة ----------
function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }

export function showResults(stats) {
  // خلص الماتش: نرجّع الاتجاه حر (القوايم والمتجر بيشتغلوا في الوضعين)
  try { if (typeof document !== 'undefined') document.body.classList.remove('inmatch'); } catch (e) {}
  // شاشة النتيجة كانت بتطلع تحت شيت «اشتري قبل ما تنزل» — بنقفله
  try { const eco = get('economy'); if (eco && typeof eco.hideBuy === 'function') eco.hideBuy(); } catch (e) {}
  try { if (typeof window !== 'undefined' && window.__ECO && window.__ECO.hideBuy) window.__ECO.hideBuy(); } catch (e) {}
  // الشيت بيفضل مفتوح فوق الشاشة أحياناً — بنقفله من الـDOM مباشرة
  try { const be = document.getElementById('eco-buy'); if (be) { be.classList.remove('on'); be.style.display = 'none'; } } catch (e) {}
  // خلفية معتمة للنتيجة (كانت شفافة فكانت اللعبة والـHUD بيبانوا من وراها)
  try { if (el.root) { el.root.style.background = 'linear-gradient(180deg,rgba(6,10,16,.42),rgba(6,10,16,.72))'; el.root.style.backdropFilter = 'blur(2px)'; el.root.style.webkitBackdropFilter = 'blur(2px)'; } } catch (e) {}
  try { if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
  const st = stats || {};
  const win = st.win != null ? !!st.win : (st.victory != null ? !!st.victory : null);
  const m = {
    win: win,
    kills: num(st.kills), damage: num(st.damage),
    accuracy: st.accuracy == null ? null : Math.max(0, Math.min(1, +st.accuracy)),
    headshots: num(st.headshots), time: st.time == null ? null : num(st.time),
    rank: num(st.rank), score: num(st.score),
    map: st.map || S.cfg.map, mode: st.mode || (MAPS.find(x => x.id === S.cfg.map) || MAPS[0]).mode,
    at: Date.now(),
  };
  writeJson(LS_LAST, m);
  const best = readJson(LS_BEST, { score: 0, kills: 0 });
  const nb = { score: Math.max(num(best.score), m.score), kills: Math.max(num(best.kills), m.kills) };
  writeJson(LS_BEST, nb);
  show('results');
  open();
  emit('results_shown', clone(m));
  return clone(m);
}

export function lastMatch() { return readJson(LS_LAST, null); }
export function cfg() { return clone(S.cfg); }
export function player() { return clone(S.player); }
export function setCfg(patch) { S.cfg = Object.assign(S.cfg, patch || {}); saveCfg(); if (el.root) render(); return clone(S.cfg); }
export function setPlayer(patch) {
  S.player = Object.assign(S.player, patch || {});
  writeJson(LS_PLAYER, S.player);
  emit('player_change', clone(S.player));
  if (el.root) render();
  return clone(S.player);
}
export function isOpen() { return !!(el.root && el.on); }

export function open(screen) {
  build();
  if (screen && SCREENS[screen]) { S.screen = screen; render(); }
  else if (!el.root.dataset.built) { render(); }
  el.root.classList.add('on');
  el.on = true;
  const P = ctxRef && ctxRef.P;
  if (P) P.firing = 0;
  return true;
}
export function close() {
  if (!el.root) return;
  el.root.classList.remove('on');
  el.on = false;
}

// للاختبارات (من غير متصفح)
export const __voteTest = { winner: vWinner, tally: vTally, init: voteInit, maps: voteMaps, mapId: voteMapId, modeId: voteModeId, get vote() { return vote; } };

const API = { open, close, show, startMatch, showLoading, hideLoading, showResults, lastMatch, cfg, player, setCfg, setPlayer, isOpen, screens: SCREENS };

const MOD = {
  init(ctx) {
    ctxRef = ctx || null;
    lang = readLang();
    build();
    // لو وحدة الإعدادات موجودة، هي اللي بتتحكم في اللغة — نقرا منها لو مسجّلة
    const set = get('settings');
    if (set && typeof set.getSettings === 'function') {
      const s = set.getSettings();
      if (s && s.lang) lang = s.lang;
    }
    on('lang_change', l => {
      if (l === 'ar' || l === 'en') { lang = l; if (el.root && el.on) render(); }
    });
    on(EV.MATCH_END, st => { try { showResults(st || {}); } catch (e) { console.warn('[menu] results', e); } });
    render();
    armBack();
    open('splash');
  },
  update(dt, now) {
    if (el.splashT && now > el.splashT) { el.splashT = 0; if (S.screen === 'splash') { S.screen = 'main'; render(); } }
  },
  // الهارنيس بيقرا state() من __MENU — بتفضل موجودة على نفس الكائن
  state: () => ({ screen: S.screen, on: el.on, cfg: clone(S.cfg), player: clone(S.player), lang }),
};
// الـMOD هو الواجهة: setCfg/player/startMatch... على نفس الكائن اللي بيتسجّل،
// وwindow.__MENU بيشاور على نفس الكائن مش نسخة.
Object.assign(MOD, API);
register('menu', MOD);
if (typeof window !== 'undefined') window.__MENU = MOD;
