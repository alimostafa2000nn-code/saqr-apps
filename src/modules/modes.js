import * as ICO from '../ui/icons.js';
/* =============================================================================
   حرب صقر — modes.js | وحدة أوضاع اللعب
   -----------------------------------------------------------------------------
   ملف واحد، بدون أي مكتبة خارجية، بدون أي طلب نت، ويشتغل لوحده لو باقي الوحدات
   مش موجودة (مفيش import لأي ملف تاني في الريبو).

   التركيب مع shared.js (سطر واحد في main.js، والملف ده مش بيتعدل):
     import * as modes from './modules/modes.js';
     register('modes', modes);         // initAll(game) بينادي modes.init(game)
     // وبعد loadMap: modes.setMap(mapJson)   — أو ابعت mapJson جوه ctx
     // كل فريم (اختياري): modes.setEntities([{id,team,x,z,alive}, ...])

   أو من غير shared.js خالص:
     import {init, update} from './modules/modes.js';
     const api = init(ctx);            // بيرجّع الـAPI
     api.update(dt, now);              // dt بالثواني

   ctx (كل حاجة اختيارية — الوحدة بتشتغل من غيرها):
     {mapJson, hud, player, bots, audio, t, register, entities, on}
       mapJson   : محتوى خريطة www/assets/maps/*.json (بيقرأ spawns / control_flags / bounds)
       hud       : {setTimer(str), setScore(str), toast(str)}  — لو موجود بيتبعتله العدّاد
       player    : {damage(n)}  — لو موجود الوحدة بتضرب اللاعب اللي برّه الدايرة
       bots      : {spawn(list), damage(id,n)} — اختياري، الوحدة بتبعت events كمان
       t         : دالة الترجمة من strings.js (اختياري؛ فيه نصوص عربية جوه الملف كـfallback)
       entities  : () => [{id,team,x,z,alive}] — الوحدة بتناديها كل فريم
       register  : دالة register(name,mod) بتاعة shared.js (اختياري)
       on        : (event, cb) باص الأحداث بتاع اللعبة (اختياري)

   الـAPI:
     start(cfg) / stop(reason) / state() / rematch()
     reportKill(killerId, victimId, info) / reportDeath(id) / reportRespawn(id) / reportShot(hit)
     setEntities(list) / setConfig(patch) / setTime(min) / setPlayerCount(n) / setTeams(n)
     spawnPoint(team) / canRespawn(team) / scoreboard() / hudText() / menu()
     zone() / points() / waves() / on(event, cb) / off(event, cb) / destroy()

   الأحداث (on):
     start, live, kill, teamkill, death, respawn, zone_shrink, zone_damage, point_capture,
     point_contested, wave_spawn, wave_cleared, point_under_attack, record, end, stop

   الأوضاع: classic / arena / control / tdm / training / defend / solo / challenge
   ========================================================================== */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as character from './character.js';
import * as charselect from './charselect.js';   // شاشة الشخصية الموجودة (١٢ شخصية)   // الجندي الحقيقي للوبي (char_01.glb + idle)
import { game as SQ_GAME, on as busOn, emit as busEmit, EV as BUS_EV } from '../shared.js';
import * as squad from './squad.js';
import * as descent from './descent.js';
import * as loadingscreen from './loadingscreen.js';   // قايمة الفريق والنصيحة في شاشة التحميل   // الطيارة والنزول (وحدة الخرايط)

let SQUAD_API = null;              // api فريق (لشاشة اللوبي)
import { WEAPONS as WPN_TABLE } from '../data.js';

/* ------------------------------ أدوات صغيرة ------------------------------ */
const AR = '٠١٢٣٤٥٦٧٨٩';
const LRM = '\u2068', PDI = '\u2069';   // FSI…PDI: عزل السطر باتجاهه الطبيعي

function AD(n) { return String(n).replace(/[0-9]/g, d => AR[+d]); }
function num(v, d) { const x = Number(v); return Number.isFinite(x) ? x : d; }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function pad2(n) { return (n < 10 ? '0' : '') + n; }
function clock(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); }
function clockAr(ms) { return AD(clock(ms)); }
function pct(v) { return AD(Math.round(clamp(v, 0, 1) * 100)); }
function nowMs() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
function iso(s) { return LRM + s + PDI; }
const LRI = '\u2066', PDI2 = '\u2069';
function seg(list) { return list.filter(Boolean).map(x => LRI + x + PDI2).join(' · '); }

function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

const STORE_KEY = 'maydan_modes_v1';
function loadStore() {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(STORE_KEY);
    const o = raw ? JSON.parse(raw) : {};
    return (o && typeof o === 'object') ? o : {};
  } catch (e) { return {}; }
}
function saveStore(o) {
  try { if (typeof localStorage !== 'undefined') localStorage.setItem(STORE_KEY, JSON.stringify(o)); } catch (e) {}
}

/* ------------------------------ جدول الأوضاع ------------------------------ */
/* عدد اللاعبين: ٢-٤ (small) / ٥-٧ (medium) / ٨-١٠ (large) */
const PRESETS = {
  small:  { id: 'small',  min: 2, max: 4,  def: 4,  name: '٢–٤ لاعبين',  map: 0.75 },
  medium: { id: 'medium', min: 5, max: 7,  def: 6,  name: '٥–٧ لاعبين',  map: 1.0 },
  large:  { id: 'large',  min: 8, max: 10, def: 10, name: '٨–١٠ لاعبين', map: 1.25 },
  war:    { id: 'war',    min: 12, max: 24, def: 16, name: '١٢–٢٤ لاعب', map: 1.35 }
};
const TIMES = [3, 5, 10, 15];
const TICKET_MAX = 40;      // سقف نقاط الإحياء
const TEAM_NAMES = ['فريق أ', 'فريق ب', 'فريق ج', 'فريق د'];
const TEAM_KEYS = ['أ', 'ب', 'ج', 'د'];
const BOT_NAMES = ['فهد', 'صقر', 'نمر', 'ذئب', 'أسد', 'سيف', 'خالد', 'عمر', 'رمزي', 'جبل',
  'شاهين', 'باز', 'ضرغام', 'حر', 'سنان', 'قناص', 'ظافر', 'مهند', 'راشد', 'عدنان'];

/* سقف البوتات: ٢٠ (قرار علي النهائي ٣:٣٤ — من ٢ لـ٢٠ لاعب، الغالب ٦–١٥).
   التوليد الفعلي محدود كمان بـbotCap() في main.js وmaxBots في bots.js — الاتنين مش ملفي. */
const MAX_BOTS = 20;
const MIN_BOTS = 2;                       // السلايدر: ٢–٢٠
/* ألوان السكواد: كل زميل لون ثابت وواضح (زي ببجي) */
const SQ_COLORS = ['#d8b45a', '#6ea8fe', '#69db7c', '#ffa94d'];
const ENEMY_COLOR = '#ff4b3e';        // لون اسم العدو (٤:١١)
/* ٤ ألوان يختار منها كل لاعب، والفريق = اللون (طلب علي ٤:٣٣) */
const TEAM_COLORS = { red: '#ff4b3e', green: '#35d05a', blue: '#4b8bff', yellow: '#ffd93d' };
const TEAM_ORDER = ['red', 'green', 'blue', 'yellow'];
/* اللي بيظهر في اللوبي دلوقتي: لونين بس (قرار علي ٤:٤٣) — الأزرق والأصفر لسه مدعومين في الكود */
const TEAM_VISIBLE = ['red', 'green'];
const TEAM_LABELS = { red: 'أحمر', green: 'أخضر', blue: 'أزرق', yellow: 'أصفر' };
const TEAM_PICK = { color: 'green' };
function teamColorOf(id) { return TEAM_COLORS[id] || TEAM_COLORS.green; }
/* اللون التاني (فريق الخصم) — أول لون في الترتيب مش لوني */
function rivalColorOf(id) { for (const c of TEAM_ORDER) if (c !== id) return c; return 'red'; }
/* لافتة الاسم: الحلفاء أخضر والأعداء أحمر — نفس ألوان الخريطة (قرار علي ٥:٤٣) */
const NAMETAG_ALLY = '#66d07a', NAMETAG_FOE = '#ff6a4a';
const NAMETAGS = { mode: 'all' };    // 'team' | 'all' | 'none' — الافتراضي الاتنين

const MODES = {
  /* كلاسيك: منطقة بتضيق، آخر حي يكسب */
  classic: {
    id: 'classic', key: 'mode_classic', name: 'كلاسيك', short: 'بقاء',
    desc: 'آخر لاعب أو فريق يفضل حي يكسب. الدايرة بتضيق واللي برّاها بياخد ضرر.',
    descKey: 'mode_classic_desc',
    teamBased: true, teams: 1, teamsAllowed: [1, 2, 3, 4],
    times: [10, 15, 20, 32], time: 15, respawn: 'none', tickets: 0,   // 718: ٣٢ دقيقة كاملة
    zone: true, zoneDps: 1, scoreLimit: 0, win: 'survive', record: false,
    squad: 4, bots: 0,                       // افتراضي: ١٦ لاعب (قرار ٣:٣٦)                                   // زي ببجي: ٤ في الفريق
  },
  /* 162: كلاسيك بلا زون — نفس قواعد البقاء من غير دايرة ولا ضرر برّة */
  nozone: {
    id: 'nozone', key: 'mode_nozone', name: 'كلاسيك بلا زون', short: 'بلا زون',
    desc: 'آخر واحد أو فريق حي يكسب، من غير دايرة بتضيق ومن غير ضرر برّة.',
    teamBased: true, teams: 1, teamsAllowed: [1, 2, 3, 4],
    times: [10, 15, 20], time: 15, respawn: 'none', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'survive', record: false
  },
  /* 329: ديث ماتش فردي — كل واحد فريقه لوحده، رجوع فوري، أول واحد يوصل حد القتل */
  ffa: {
    id: 'ffa', key: 'mode_ffa', name: 'ديث ماتش فردي', short: 'فردي',
    desc: 'كل واحد لوحده. اللي يوصل لحد القتل الأول يكسب.',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [5, 10, 15], time: 10, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 20, win: 'score', record: false
  },
  /* ساحة = تيم ديث ماتش زي ببجي أرينا: ٤ ضد ٤ على خريطة صغيرة مغلقة، أول فريق
     يوصل ٤٠ قتلة يكسب، ولو الوقت (١٠ دقايق) خلص اللي عنده قتلات أكتر يكسب،
     ورجوع فوري تقريبًا. المصادر: مركز مساعدة ببجي (٤ ضد ٤ وعدد قتلات في وقت محدد)
     وأدلة ببجي أرينا (٤٠ قتلة / ١٠ دقايق / رجوع فوري). */
  arena: {
    id: 'arena', key: 'mode_arena', name: 'ساحة', short: 'سريع',
    desc: '٤ ضد ٤ على خريطة صغيرة. أول فريق يوصل ٤٠ قتلة يكسب، ولو الوقت خلص اللي عنده قتلات أكتر يكسب.',
    descKey: 'mode_arena_desc',
    teamBased: true, teams: 2, teamsAllowed: [2, 4],
    times: [5, 10], time: 10, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 40, win: 'score', record: false,
    squad: 4, bots: 0, mapSize: 'small', players: 8,   // ٤×٤ على خريطة صغيرة
    respawnDelay: 1000,                     // ببجي أرينا: ترجع تقريبًا على طول
    difficulty: 1,                          // «سهل» (DIFF[1] في bots.js) — قرار علي ٥:٠٠: اللعبة سهلة مش صعبة
  },
  /* سيطرة: نقط بتتجمع */
  control: {
    id: 'control', key: 'mode_control', name: 'سيطرة', short: 'نقط',
    desc: 'فريقان يتنافسان على نقاط محددة. كل نقطة تحت سيطرتك تمنح فريقك نقاطًا.',
    descKey: 'mode_control_desc',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [5, 10, 15], time: 10, respawn: 'tickets', tickets: TICKET_MAX,
    zone: false, zoneDps: 0, scoreLimit: 200, pointRate: 0.5, captureSeconds: 5,
    win: 'score', record: false
  },
  /* تيم ديث ماتش */
  tdm: {
    id: 'tdm', key: 'mode_team_deathmatch', name: 'تيم ديث ماتش', short: 'فرق',
    desc: 'فريقان ووقت محدد. كل إصابة قاتلة تمنح فريقك نقطة.',
    descKey: 'mode_team_deathmatch_desc',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [3, 5, 10, 15], time: 5, respawn: 'tickets', tickets: TICKET_MAX,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'score', record: false
  },
  /* 330: تيم ديث ماتش بجولات */
  tdmRounds: {
    id: 'tdmRounds', key: 'mode_tdm_rounds', name: 'تيم ديث ماتش بجولات', short: 'جولات',
    desc: 'فريقين وثلاث جولات. اللي ياخد جولتين يكسب، ومفيش رجوع جوه الجولة.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [10], time: 10, respawn: 'none', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'rounds', record: false,
    rounds: 3, roundMinutes: 3
  },
  /* 345: كلاش سكواد ٤ ضد ٤ بجولات */
  clash4v4: {
    id: 'clash4v4', key: 'mode_clash_4v4', name: 'كلاش ٤ ضد ٤', short: '٤×٤',
    desc: 'أربعة ضد أربعة، خمس جولات، آخر فريق واقف ياخد الجولة.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [10], time: 10, respawn: 'none', tickets: 0, players: 8,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'rounds', record: false,
    rounds: 5, roundMinutes: 2
  },
  /* 354/355: لون وولف ١ ضد ١ و٢ ضد ٢ */
  lonewolf1: {
    id: 'lonewolf1', key: 'mode_lonewolf_1', name: 'لون وولف ١ ضد ١', short: '١×١',
    desc: 'واحد ضد واحد، ثلاث جولات، مفيش رجوع. اللي ياخد جولتين يكسب.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [5], time: 5, respawn: 'none', tickets: 0, players: 2,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'rounds', record: false,
    rounds: 3, roundMinutes: 2
  },
  lonewolf2: {
    id: 'lonewolf2', key: 'mode_lonewolf_2', name: 'لون وولف ٢ ضد ٢', short: '٢×٢',
    desc: 'اتنين ضد اتنين، ثلاث جولات، مفيش رجوع.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [5], time: 5, respawn: 'none', tickets: 0, players: 4,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'rounds', record: false,
    rounds: 3, roundMinutes: 2
  },
  /* 539: عدّاد النقاط بدل الوقت */
  scoreRun: {
    id: 'scoreRun', key: 'mode_score_run', name: 'عدّاد النقاط', short: 'نقط',
    desc: 'مفيش وقت. أول واحد يوصل ٣٠ قتلة يكسب، والرجوع فوري.',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [0], time: 0, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 30, win: 'score', record: false
  },
  /* 309: وار — فريقين كبار بتذاكر إحياء */
  war: {
    id: 'war', key: 'mode_war', name: 'وار', short: 'كبير',
    desc: 'فريقين كبار (لحد ٢٤ لاعب) بتذاكر إحياء. أول فريق ياخد ١٠٠ قتلة أو يفضّل واقف.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [15], time: 15, respawn: 'tickets', tickets: TICKET_MAX, players: 16,
    zone: false, zoneDps: 0, scoreLimit: 100, win: 'score', record: false
  },
  /* 315: عملية ليلية بخوذة رؤية ليلية */
  nightOps: {
    id: 'nightOps', key: 'mode_night_ops', name: 'عملية ليلية', short: 'ليل',
    desc: 'ليل كامل وخوذة رؤية ليلية خضراء. اللي بيشيل الخوذة بيشوف أقل.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [10], time: 10, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 30, win: 'score', record: false,
    weather: 'night', nvg: true
  },
  /* تدريب: مفيش خسارة */
  training: {
    id: 'training', key: 'mode_training', name: 'تدريب', short: 'تمرين',
    desc: 'ساحة للتعلم دون خسارة. تختار عدد الخصوم ومستواهم.',
    descKey: 'mode_training_desc',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [], time: 0, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'never', record: false
  },
  /* دفاع عن النقطة: موجات أعداء */
  defend: {
    id: 'defend', key: 'mode_defend', name: 'دفاع عن النقطة', short: 'دفاع',
    desc: 'تحمي نقطة من موجات أعداء. الموجات بتزيد وتصعب، ولو النقطة وقعت خسرت.',
    descKey: 'mode_defend_desc',
    teamBased: true, coop: true, teams: 1, teamsAllowed: [1],
    times: [5, 10, 15], time: 10, respawn: 'tickets', tickets: TICKET_MAX,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'waves', record: false,
    waves: 6, waveDps: 4, pointRadius: 18, pointHp: 100
  },
  /* سولو ضد الزمن: ٥ دقايق، أعلى عدد قتل */
  solo: {
    id: 'solo', key: 'mode_solo_time', name: 'سولو ضد الزمن', short: '٥ دقايق',
    desc: 'خمس دقايق لوحدك. أعلى عدد قتل يكسب، والرقم بيتحفظ على جهازك.',
    descKey: 'mode_solo_desc',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [5], time: 5, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'score', record: true
  },
  /* ---- أوضاع ٢٠٢٦ (مجموعة أوضاع اللعب) ---- */
  /* 159/332/533: قناصة فقط */
  sniper: {
    id: 'sniper', key: 'mode_sniper', name: 'قناصة فقط', short: 'سكوب',
    desc: 'كل اللاعبين بقناصة. المسافات والتمويه أهم من الرمي السريع.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [5, 10], time: 10, respawn: 'tickets', tickets: TICKET_MAX,
    zone: false, zoneDps: 0, scoreLimit: 30, win: 'score', record: false,
    weaponClass: ['sniper', 'dmr'], rounds: 0
  },
  /* 160/326: قريب فقط / سكاكين */
  shotgun: {
    id: 'shotgun', key: 'mode_shotgun', name: 'قريب فقط', short: 'شوزن',
    desc: 'شوزن وسكاكين على خريطة صغيرة. أسرع وضع في اللعبة.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [3, 5], time: 5, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 25, win: 'score', record: false,
    weaponClass: ['shotgun', 'melee'], rounds: 0
  },
  knife: {
    id: 'knife', key: 'mode_knife', name: 'سكاكين فقط', short: 'سكاكين',
    desc: 'مفيش رصاص خالص. قريب وسريع ومضحك.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [3], time: 3, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 20, win: 'score', record: false,
    weaponClass: ['melee'], rounds: 0
  },
  /* 161/349: مسدسات فقط */
  pistol: {
    id: 'pistol', key: 'mode_pistol', name: 'مسدسات فقط', short: 'مسدس',
    desc: 'كل اللاعبين بمسدسات. كل طلقة بتتحسب.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [5], time: 5, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 25, win: 'score', record: false,
    weaponClass: ['pistol'], rounds: 0
  },
  /* 170/318: هاردكور */
  hardcore: {
    id: 'hardcore', key: 'mode_hardcore', name: 'هاردكور', short: 'هاردكور',
    desc: 'ضرر مضاعف، بدون دروع، ومفيش كروس هير. الغلطة الواحدة بتموت.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [5, 10], time: 10, respawn: 'tickets', tickets: 20,
    zone: false, zoneDps: 0, scoreLimit: 25, win: 'score', record: false,
    hardcore: true, hud: false
  },
  /* 157/344: أول فريق ٤٠ قتلة */
  tdm40: {
    id: 'tdm40', key: 'mode_tdm40', name: 'أول فريق ٤٠', short: '٤٠ قتلة',
    desc: 'تيم ديث ماتش بعدد: أول فريق يوصل ٤٠ قتلة. الماتش بيخلص لما حد يستحق.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [10, 15], time: 15, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 40, win: 'score', record: false
  },
  /* 158: أول فريق ٥٠ */
  tdm50: {
    id: 'tdm50', key: 'mode_tdm50', name: 'أول فريق ٥٠', short: '٥٠ قتلة',
    desc: 'نفس التيم ديث ماتش بعدد أكبر، ووقت أطول لتجربة الأسلحة.',
    teamBased: true, teams: 2, teamsAllowed: [2, 3, 4],
    times: [15], time: 15, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 50, win: 'score', record: false
  },
  /* 308/166: ماتش قصير والدايرة بتقفل أسرع */
  miniZone: {
    id: 'miniZone', key: 'mode_mini_zone', name: 'ماتش سريع', short: '٨ دقايق',
    desc: 'نفس الكلاسيك بس الدايرة بتقفل أسرع، فاللعب مكثف من أول دقيقة.',
    teamBased: true, teams: 1, teamsAllowed: [1, 2, 3, 4],
    times: [8], time: 8, respawn: 'none', tickets: 0,
    zone: true, zoneDps: 2, scoreLimit: 0, win: 'survive', record: false, fastZone: 1.8,
    squad: 4, bots: 0,                        // افتراضي: ٨ لاعبين                                   // نفس السكواد في الماتش السريع
  },
  /* 163/316/331/356: موجات زومبي */
  zombies: {
    id: 'zombies', key: 'mode_zombies', name: 'موجات زومبي', short: 'زومبي',
    desc: 'موجات أعداء بتزيد وتصعب، والفريق بيدافع. الذكاء بسيط ومحتاجش أي سيرفر.',
    teamBased: true, coop: true, teams: 1, teamsAllowed: [1],
    times: [10, 15], time: 10, respawn: 'tickets', tickets: TICKET_MAX,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'waves', record: false,
    waves: 8, waveDps: 5, pointRadius: 16, pointHp: 120
  },
  /* 165: جمع الفلوس */
  cash: {
    id: 'cash', key: 'mode_cash', name: 'جمع الفلوس', short: 'فلوس',
    desc: 'فلوس مبعترة على الأرض. أول واحد يوصل المبلغ بيكسب — الحركة أهم من القتل.',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [5, 10], time: 10, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'cash', record: false, cashTarget: 500
  },
  /* 310/320/321: جمع واخروج */
  extract: {
    id: 'extract', key: 'mode_extract', name: 'جمع والخروج', short: 'خروج',
    desc: 'تجمع لوت وتخرج من نقطة خروج قبل ما الوقت يخلص. اللي خرجت بيه هو اللي بيكسب.',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [10], time: 10, respawn: 'none', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'extract', record: false,
    cashTarget: 0, exits: 2, extractSec: 5
  },
  /* 325: وضع القنبلة */
  bomb: {
    id: 'bomb', key: 'mode_bomb', name: 'وضع القنبلة', short: 'قنبلة',
    desc: 'فريق بيزرع قنبلة في موقع وفريق بيفكها. جولات، ومفيش رجوع بعد الموت.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [10], time: 10, respawn: 'none', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'rounds', record: false,
    rounds: 5, roundMinutes: 2, bomb: true
  },
  /* 328: الاستحواذ على العلم */
  ctf: {
    id: 'ctf', key: 'mode_ctf', name: 'الاستحواذ على العلم', short: 'العلم',
    desc: 'فريقين، كل واحد عنده علم. خد علم التاني وارجع بيه لقاعدتك.',
    teamBased: true, teams: 2, teamsAllowed: [2],
    times: [10], time: 10, respawn: 'tickets', tickets: TICKET_MAX,
    zone: false, zoneDps: 0, scoreLimit: 3, win: 'score', record: false, ctf: true
  },
  /* 327: سباق الأسلحة */
  gunGame: {
    id: 'gunGame', key: 'mode_gun_game', name: 'سباق الأسلحة', short: 'جَن جيم',
    desc: 'كل قتلة بترقّي سلاحك لواحد تاني، وآخر سلاح سكينة. أول واحد يخلص السلسلة بيكسب.',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [10], time: 10, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'ladder', record: false,
    ladder: 12   // ٢١:٠٤ — بطلب من علي: التدرّج ١٢ سلاح (تعديل في ملف مش بتاعي، معلن)
  },
  /* تحدي ٣ دقايق */
  challenge: {
    id: 'challenge', key: 'mode_challenge_3', name: 'تحدي ٣ دقايق', short: 'تحدي',
    desc: 'تلات دقايق بس. اقتل أكبر عدد ممكن قبل ما الوقت يخلص.',
    descKey: 'mode_challenge_desc',
    teamBased: false, teams: 1, teamsAllowed: [1],
    times: [3], time: 3, respawn: 'infinite', tickets: 0,
    zone: false, zoneDps: 0, scoreLimit: 0, win: 'score', record: true
  }
};
const MODE_ORDER = ['arena', 'classic', 'nozone', 'ffa', 'miniZone', 'control', 'tdm', 'tdm40', 'tdm50', 'tdmRounds', 'clash4v4', 'lonewolf1', 'lonewolf2', 'scoreRun', 'war', 'nightOps', 'arena', 'sniper', 'shotgun',
  'pistol', 'knife', 'hardcore', 'gunGame', 'bomb', 'ctf', 'cash', 'extract', 'zombies', 'defend', 'solo',
  'challenge', 'training'];

/* نصوص احتياطية (لو مفيش ctx.t) — نفس مفاتيح strings_ar.json */
const FALLBACK = {
  mode_classic: 'كلاسيك', mode_tdm_rounds: 'تيم ديث ماتش بجولات', mode_clash_4v4: 'كلاش ٤ ضد ٤', mode_lonewolf_1: 'لون وولف ١ ضد ١', mode_lonewolf_2: 'لون وولف ٢ ضد ٢', mode_score_run: 'عدّاد النقاط', mode_war: 'وار', mode_night_ops: 'عملية ليلية', mode_nozone: 'كلاسيك بلا زون', mode_ffa: 'ديث ماتش فردي', mode_arena: 'ساحة', mode_control: 'سيطرة',
  mode_team_deathmatch: 'تيم ديث ماتش', mode_training: 'تدريب',
  mode_defend: 'دفاع عن النقطة', mode_solo_time: 'سولو ضد الزمن',
  mode_challenge_3: 'تحدي ٣ دقايق',
  win_title: 'فوز', loss_title: 'خسارة', draw_title: 'تعادل', time_up: 'انتهى الوقت',
  hud_players_left: 'أحياء', team_score: 'النقاط'
};

/* ------------------------------ قراءة الخريطة ------------------------------ */
function readMap(json) {
  const o = { half: 200, spawns: {}, flags: [] };
  if (!json || typeof json !== 'object') return o;
  const bd = json.bounds || {};
  if (Array.isArray(bd.max)) {
    const mx = Math.abs(num(bd.max[0], 200)), mz = Math.abs(num(bd.max[1], 200));
    o.half = Math.max(60, Math.max(mx, mz));
  }
  const sp = json.spawns || {};
  for (const k of ['team_a', 'team_b', 'team_c', 'team_d']) {
    if (Array.isArray(sp[k]) && sp[k].length) {
      o.spawns[k] = sp[k].map(s => ({
        x: num(s && s.position && s.position[0], 0),
        z: num(s && s.position && s.position[2], 0),
        yaw: num(s && s.rotation_y, 0) * Math.PI / 180
      }));
    }
  }
  if (Array.isArray(json.control_flags)) {
    o.flags = json.control_flags.map((f, i) => ({
      id: (f && f.id) || ('flag_' + i),
      label: (f && f.label) || TEAM_KEYS[i] || String(i + 1),
      x: num(f && f.position && f.position[0], 0),
      z: num(f && f.position && f.position[2], 0),
      r: num(f && f.capture_radius_m, 13)
    }));
  }
  return o;
}

/* ------------------------------ المطابقة ------------------------------ */
function presetFor(n) {
  if (n <= PRESETS.small.max) return 'small';
  if (n <= PRESETS.medium.max) return 'medium';
  return 'large';
}

function normalize(cfg) {
  cfg = (cfg && typeof cfg === 'object') ? cfg : {};
  /* الوضع الافتراضي بقى الساحة (تيم ديث ماتش زي ببجي أرينا). أي منادي مابيبعتش
     mode بياخد ساحة؛ اللي بيسيب الخريطة تحدد الوضع (المنيو واللوبي) زي ما هو. */
  const modeId = MODES[cfg.mode] ? cfg.mode : 'arena';
  const def = MODES[modeId];

  const presetId = PRESETS[cfg.preset] ? cfg.preset : presetFor(clamp(num(cfg.playerCount, PRESETS.medium.def), 2, 10));
  const preset = PRESETS[presetId];
  const pcRaw = cfg.playerCount !== undefined ? cfg.playerCount
    : (cfg.players !== undefined ? cfg.players : cfg.bots);
  /* علي ٨:٤٨: عدد اللاعبين ١–١٠، و«١ لوحده» للتدريب — فبنسمح بـ١ بدل ما الـpreset يرفعه لـ٢ */
  const pcWant = Math.round(num(pcRaw, preset.def));
  const playerCount = pcWant <= 1 ? 1 : clamp(pcWant, preset.min, preset.max);

  let teams = Math.round(num(cfg.teams, def.teams));
  if (def.coop) teams = 1;
  if (def.teamsAllowed.indexOf(teams) < 0) {
    teams = def.teamsAllowed.indexOf(def.teams) >= 0 ? def.teams : def.teamsAllowed[0];
  }

  const timeRaw = cfg.timeMinutes !== undefined ? cfg.timeMinutes
    : (cfg.minutes !== undefined ? cfg.minutes : cfg.time);
  let timeMinutes;
  if (def.times.length === 0) timeMinutes = 0;                        // تدريب: مفيش وقت
  else if (def.times.indexOf(Math.round(num(timeRaw, def.time))) >= 0) timeMinutes = Math.round(num(timeRaw, def.time));
  else timeMinutes = def.time;

  const respawn = (cfg.respawn === 'none' || cfg.respawn === 'infinite' || cfg.respawn === 'tickets')
    ? cfg.respawn : def.respawn;
  const tickets = respawn === 'tickets'
    ? clamp(Math.round(num(cfg.tickets, def.tickets || TICKET_MAX)), 1, 200) : 0;

  const scoreLimit = Math.max(0, Math.round(num(cfg.scoreLimit, def.scoreLimit || 0)));

  /* طلب علي ٨:٠٣: أحجام فرق ١×١ / ٢×٢ / ٤×١ / ٤×٤ — عدد كل فريق بيتبعت صريح
     بدل القسمة بالتساوي، وإلا ٤×١ تطلع ٣×٢. */
  const teamCounts = (Array.isArray(cfg.teamCounts) && cfg.teamCounts.length >= 2)
    ? cfg.teamCounts.slice(0, 4).map(n => Math.max(0, Math.round(num(n, 0)))) : null;
  return {
    mode: modeId,
    map: String(cfg.map || ''),
    teamCounts,
    spawnSwap: !!cfg.spawnSwap,
    playerCount, preset: presetId,
    teams,
    squadSize: clamp(Math.round(num(cfg.squadSize, def.squad || 0)), 0, 4),
    /* زي ببجي: لو الوضع ليه سكواد، الفرق بتتقسم على حجم السكواد بدل ما كل لاعب فريق لوحده */
    teamCount: teamCounts ? teamCounts.length : (def.coop ? 1 : (def.squad ? Math.max(1, Math.ceil(playerCount / clamp(Math.round(num(cfg.squadSize, def.squad)), 1, 4))) : (teams === 1 ? playerCount : teams))),
    difficulty: clamp(Math.round(num(cfg.difficulty, 1)), 0, 4),
    timeMinutes,
    respawn, tickets, scoreLimit,
    /* تأخير الرجوع: ببجي أرينا فوري تقريبًا — consumed by: reportKill (respawnAt) */
    respawnDelay: clamp(Math.round(num(cfg.respawnDelay, def.respawnDelay !== undefined ? def.respawnDelay : 3000)), 0, 10000),
    host: cfg.host !== false,
    friendlyFire: !!cfg.friendlyFire,
    zone: cfg.zone === undefined ? !!def.zone : !!cfg.zone,
    zoneDps: Math.max(0, num(cfg.zoneDps, def.zoneDps || 1)),
    zoneSpeed: Math.max(0.25, Math.min(4, num(cfg.zoneSpeed, 1))),   // 535
    /* علي ٨:٣٨: البوتات مطفية افتراضيًا — لازم حد يقول noBots:false صريح عشان ترجع */
    noBots: cfg.noBots === undefined ? true : !!cfg.noBots,           // 543: بلا بوتات (main هو اللي بيرمي البوتات)
    botCount: clamp(Math.round(num(cfg.botCount, 0)), 0, MAX_BOTS),    // إعداد البوتات من اللوبي أو من start()
    botSide: (cfg.botSide === 'me' || cfg.botSide === 'vs' || cfg.botSide === 'both') ? cfg.botSide : 'vs',
    mapSize: (cfg.mapSize === 'small' || cfg.mapSize === 'medium' || cfg.mapSize === 'large') ? cfg.mapSize : 'auto',
    lobbySeconds: clamp(Math.round(num(cfg.lobbySeconds, 15)), 0, 120),
    speedLimit: Math.max(0, num(cfg.speedLimit, 0)),                 // 544
    nvg: cfg.nvg === undefined ? !!def.nvg : !!cfg.nvg,               // 315: خوذة رؤية ليلية
    waves: clamp(Math.round(num(cfg.waves, def.waves || 6)), 1, 20),
    countdown: clamp(num(cfg.countdown, 3), 0, 10),
    humans: clamp(Math.round(num(cfg.humans, 1)), 1, 4),
    hud: cfg.hud !== false,
    record: !!def.record,
    /* ---- قواعد أوضاع اللعب (2026) ---- */
    weaponClass: Array.isArray(cfg.weaponClass) ? cfg.weaponClass.slice()
      : (Array.isArray(def.weaponClass) ? def.weaponClass.slice() : null),   // 159/160/161/326/332/533/349
    hardcore: cfg.hardcore === undefined ? !!def.hardcore : !!cfg.hardcore,  // 170/318
    noHud: cfg.hud === undefined ? (def.hud === false) : cfg.hud === false,   // 318
    rounds: clamp(Math.round(num(cfg.rounds, def.rounds || 0)), 0, 9),        // 531/339
    roundMinutes: Math.max(0, num(cfg.roundMinutes, def.roundMinutes || 0)),  // 532
    ladder: clamp(Math.round(num(cfg.ladder, def.ladder || 0)), 0, 20),       // 327
    weather: (cfg.weather === 'night' || cfg.weather === 'sandstorm') ? cfg.weather : null, // 167/168
    redZone: cfg.redZone === undefined ? !!def.redZone : !!cfg.redZone,       // 154
    airdrop: cfg.airdrop === undefined ? !!def.airdrop : !!cfg.airdrop,       // 155/156
    lootLevel: (cfg.lootLevel === 'high' || cfg.lootLevel === 'low') ? cfg.lootLevel : null, // 534/319
    botRamp: cfg.botRamp === undefined ? true : !!cfg.botRamp,                // 510
    easyStart: cfg.easyStart === undefined ? true : !!cfg.easyStart,          // 290
    firstKillBonus: cfg.firstKillBonus === undefined ? true : !!cfg.firstKillBonus, // 581
    lastKillBonus: cfg.lastKillBonus === undefined ? true : !!cfg.lastKillBonus,   // 582
    bomb: !!def.bomb, ctf: !!def.ctf,                 // 325 / 328
    fastZone: Math.max(1, num(cfg.fastZone, def.fastZone || 1))                    // 308/166
  };
}

/* ------------------------------ المحرّك ------------------------------ */
function create(ctx) {
  ctx = (ctx && typeof ctx === 'object') ? ctx : {};

  const listeners = {};
  const S = {
    phase: 'idle',            // idle | countdown | live | over
    cfg: null, mode: null,
    map: readMap(ctx.mapJson || ctx.map || null),
    t: 0, elapsed: 0, timeLeft: 0, countdown: 0,
    teams: [], players: [], order: [], humanId: 'player',
    points: [], zone: null, waves: null, defend: null,
    stats: { shots: 0, hits: 0, damage: 0, headshots: 0, dmgBy: {} },
    result: null,
    records: loadStore(),
    seed: 1,
    fx: { weather: null, prev: null, red: null, redNext: 0, drop: null, dropNext: 0, meshes: [] },
    rounds: null
  };
  let hudEl = null, hudSig = '', hudNext = 0, zoneAcc = 0, captureAcc = 0;

  /* ---- أحداث ---- */
  function on(ev, fn) {
    if (typeof fn !== 'function') return () => {};
    (listeners[ev] || (listeners[ev] = [])).push(fn);
    return () => off(ev, fn);
  }
  function off(ev, fn) {
    const a = listeners[ev];
    if (!a) return;
    const i = a.indexOf(fn);
    if (i >= 0) a.splice(i, 1);
  }
  function emit(ev, data) {
    const a = listeners[ev];
    if (a) for (let i = 0; i < a.length; i++) { try { a[i](data); } catch (e) {} }
    /* الباص الرئيسي في shared.js — من غيره كل أحداث الوضع بتروح في الهوا */
    try { if (busEmit && busEmit !== ctx.emit) busEmit(ev, data); } catch (e) {}
    if (typeof ctx.emit === 'function') { try { ctx.emit(ev, data); } catch (e) {} }
  }

  function tr(key) {
    if (typeof ctx.t === 'function') { try { const s = ctx.t(key); if (s && s !== key) return s; } catch (e) {} }
    const st = ctx.strings && typeof ctx.strings.t === 'function' ? ctx.strings.t : null;
    if (st) { try { const s = st(key); if (s && s !== key) return s; } catch (e) {} }
    return FALLBACK[key] || key;
  }

  /* ---- HUD ---- */
  function ensureHud() {
    if (hudEl || typeof document === 'undefined') return hudEl;
    // مصدر واحد للشريط العلوي: امسح أي نسخة سايبة قبل ما نعمل واحدة
    try {
      const dup = document.querySelectorAll('#modehud');
      for (let i = 0; i < dup.length; i++) if (dup[i].parentNode) dup[i].parentNode.removeChild(dup[i]);
    } catch (e) {}
    const host = document.getElementById('hud') || document.body;
    if (!host) return null;
    const el = document.createElement('div');
    el.id = 'modehud';
    el.style.cssText = 'position:absolute;left:50%;top:8px;transform:translateX(-50%);display:flex;' +
      'flex-direction:column;align-items:center;gap:3px;direction:rtl;color:#fff;' +
      'text-shadow:0 1px 3px #000;pointer-events:none;z-index:5;font-family:sans-serif';
    const a = document.createElement('div');
    a.className = 'mh1';
    a.style.cssText = 'font-size:19px;font-weight:700;background:#00000099;padding:3px 12px;' +
      'border-radius:12px;white-space:nowrap';
    const b = document.createElement('div');
    b.className = 'mh2';
    b.style.cssText = 'font-size:15px;background:#00000066;padding:2px 10px;border-radius:10px;gap:8px;align-items:center';
    const c = document.createElement('div');
    c.className = 'mh3';
    c.style.cssText = 'font-size:13px;opacity:.92;background:#0000004d;padding:2px 9px;border-radius:9px;white-space:nowrap';
    el.appendChild(a); el.appendChild(b); el.appendChild(c);
    host.appendChild(el);
    hudEl = { el, a, b, c };
    return hudEl;
  }
  /* مكان ثابت تحت البوصلة لمعلومات الدايرة (علي ٥:١٢). */
  let zoneEl = null;
  function ensureZone() {
    if (zoneEl || typeof document === 'undefined') return zoneEl;
    const el = document.createElement('div');
    el.id = 'zonehud';
    el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:auto;margin:0;' +
      'display:none;white-space:nowrap;direction:rtl;color:#fff;opacity:.9;' +
      'text-shadow:0 1px 3px #000;pointer-events:none;z-index:6;font-family:sans-serif;' +
      'font-size:12px;font-weight:700;letter-spacing:.2px';
    try { el.style.setProperty('top', 'calc(7.6vmin + 4px)', 'important'); } catch (e) { el.style.top = '36px'; }
    (document.getElementById('hud') || document.body).appendChild(el);
    zoneEl = el;
    return zoneEl;
  }
  function destroyHud() {
    if (hudEl && hudEl.el && hudEl.el.parentNode) hudEl.el.parentNode.removeChild(hudEl.el);
    if (zoneEl && zoneEl.parentNode) zoneEl.parentNode.removeChild(zoneEl);
    hudEl = null; zoneEl = null; hudSig = '';
  }

  /* ---- نصوص العدّاد ---- */
  /* كل سطر بيتقسم أجزاء، وكل جزء بيترسم في span لوحده جوه صف direction:rtl
     عشان ترتيب الكلام العربي يبقى مظبوط من غير أي لخبطة bidi. */
  function hudText() {
    /* قرار علي (٥:١٢): كل أرقام الـHUD لاتينية زي سبيشال فورسز وببجي. */
    const AD = n => String(n);
    const clockAr = clock;
    const pct = v => String(Math.round(clamp(v, 0, 1) * 100));
    if (S.phase === 'idle' || !S.cfg) return { title: '', main: '', sub: '', mainParts: [], subParts: [], zone: '' };
    const def = MODES[S.mode];
    const _nm = tr(def.key);
    const name = (_nm && _nm !== def.key) ? _nm : def.name;
    const timed = S.cfg.timeMinutes > 0;
    const mainParts = [], subParts = [];
    let zone = '';
    let title = timed ? clockAr(S.timeLeft) : '';   /* اسم الوضع اتشال — معلومة لوبي (علي ٥:١٢) */

    if (S.phase === 'countdown') {
      title = name;
      /* العدّاد ده لوبي مش HUD (قرار علي ٥:٠٥) — مش بنبعته للهود */
    } else if (S.mode === 'tdm' || S.mode === 'control' || S.mode === 'arena' || (S.mode === 'classic' && S.cfg.teams > 1)) {
      for (const tm of S.teams) {
        mainParts.push((S.cfg.teams === 1 ? '' : TEAM_KEYS[tm.id] + ' ') + AD(Math.floor(tm.score)));
      }
      if (S.cfg.respawn === 'tickets') {
        mainParts.push('إحياء ' + S.teams.map(x => AD(Math.max(0, x.tickets))).join('/'));
      }
    }

    /* الأوضاع اللي هدفها عدد قتلات أو هدف خاص (قناصة/مسدسات/٤٠-٥٠/علم/قنبلة) */
    if (def && def.win === 'score' && !(S.mode === 'tdm' || S.mode === 'control' || S.mode === 'arena')) {
      for (const tm of S.teams) mainParts.push(TEAM_KEYS[tm.id] + ' ' + AD(Math.floor(tm.score)));
      mainParts.push('الهدف ' + AD(S.cfg.scoreLimit || 0));
    }
    if (S.rounds) subParts.push('جولة ' + AD(S.rounds.cur) + '/' + AD(S.rounds.total));
    if (S.bomb) {
      if (S.bomb.planted) subParts.push('القنبلة مزروعة ' + clockAr(Math.max(0, S.bomb.fuse)));
      else if (S.bomb.plant > 0) subParts.push('بيزرع ' + pct(S.bomb.plant / 4000));
      else subParts.push('ازرع القنبلة في الموقع');
    }
    if (S.cash) subParts.push('فلوس ' + AD(S.cash.got) + (S.cash.target > 0 ? '/' + AD(S.cash.target) : ''));
    if (S.extract && !S.extract.done) {
      let h = 0;
      for (const ex of S.extract.exits) h = Math.max(h, ex.hold);
      subParts.push(h > 0 ? 'بتخرج ' + pct(h / Math.max(1, S.extract.need)) : 'روح لنقطة الخروج');
    }
    if (S.ladder) { const L = ladderState(); if (L) subParts.push('سلاح ' + AD(L.step + 1) + '/' + AD(L.total)); }
    if (S.ctf) {
      subParts.push('العلم ' + AD(S.ctf.scores[0]) + '/' + AD(S.cfg.scoreLimit || 3));
      if (S.ctf.carried) subParts.push('ماسك العلم');
    }

    if (S.mode === 'classic') {
      /* «أحياء» اتشالت (معلومة لوبي)، والدايرة اتنقلت تحت البوصلة (علي ٥:١٢).
         الأرقام من combat.js مباشرة (قرار علي ٥:٢٩) — modes مش بيملك الزون خلاص. */
      const _cz = combatZone();
      if (_cz) {
        if (!_cz.active) zone = 'الدايرة بعد ' + clockAr(Math.max(0, (_cz.nextIn || 0) * 1000));
        else if (_cz.shrinking) zone = 'الدايرة بتضيق · ' + Math.round(_cz.r) + ' م';
        else if (_cz.nextIn > 0) zone = 'الدايرة ' + Math.round(_cz.r) + ' م · الجاية بعد ' + clockAr(_cz.nextIn * 1000);
        else zone = 'الدايرة ' + Math.round(_cz.r) + ' م';
      } else if (S.zone) {
        if (S.zone.shrinking) zone = 'الدايرة بتضيق · ' + AD(Math.round(S.zone.r)) + ' م';
        else if (S.zone.nextAt > S.t) {
          zone = 'الدايرة الجاية ' + AD(S.zone.next ? S.zone.next.r : Math.round(S.zone.r)) + ' م بعد ' + clockAr(S.zone.nextAt - S.t);
        } else zone = 'الدايرة ' + AD(Math.round(S.zone.r)) + ' م';
      }
    } else if (S.mode === 'control') {
      const owned = [];
      for (let i = 0; i < S.teams.length; i++) owned.push(0);
      for (const p of S.points) if (p.owner >= 0 && owned[p.owner] !== undefined) owned[p.owner]++;
      subParts.push('النقط');
      for (let i = 0; i < owned.length; i++) subParts.push((S.cfg.teams === 1 ? '' : TEAM_KEYS[i] + ' ') + AD(owned[i]));
      if (S.points.some(p => p.contested)) subParts.push('تنافس');
    } else if (S.mode === 'defend') {
      const w = S.waves;
      subParts.push('الموجة ' + AD(Math.min(w.done + 1, w.total)) + '/' + AD(w.total));
      subParts.push('النقطة ' + pct(S.defend.hp / S.defend.max) + '٪');
    } else if (S.mode === 'solo' || S.mode === 'challenge') {
      const me = player(S.humanId);
      const best = recordOf(S.mode);
      subParts.push('قتلاتك ' + AD(me ? me.kills : 0));
      if (best.bestKills) subParts.push('الأفضل ' + AD(best.bestKills));
    } else if (S.mode === 'training') {
      const me = player(S.humanId);
      const acc = S.stats.shots ? Math.round(S.stats.hits / S.stats.shots * 100) : 0;
      subParts.push('قتلات ' + AD(me ? me.kills : 0));
      subParts.push('دقة ' + AD(acc) + '٪');
    } else if (S.mode === 'arena') {
      const me = player(S.humanId);
      subParts.push('قتلاتك ' + AD(me ? me.kills : 0));
      if (S.cfg.scoreLimit) subParts.push('الهدف ' + AD(S.cfg.scoreLimit));
    }
    if (S.phase === 'over' && S.result) {
      const r = S.result;
      const humanRow = (r.scoreboard || []).find(x => x.human);
      const humanWon = !r.draw && !!humanRow && r.winner === humanRow.team;
      title = r.draw ? tr('draw_title')
        : (humanWon ? (r.winnerName ? tr('win_title') + ' — ' + r.winnerName : tr('win_title'))
                    : tr('loss_title'));
      mainParts.length = 0; subParts.length = 0;
      if (r.reasonText) mainParts.push(r.reasonText);
      if (r.scoreboard && r.scoreboard.length) {
        const me = r.scoreboard.find(x => x.human) || r.scoreboard[0];
        subParts.push(me.name + ': ' + AD(me.kills) + ' قتل');
      }
    }
    return { title, main: mainParts.join(' · '), sub: subParts.join(' · '), mainParts, subParts, zone };
  }

  function fillRow(el, parts) {
    if (!el) return;
    el.textContent = '';
    el.style.display = parts.length ? 'flex' : 'none';
    const stack = parts.some(x => x.charAt(0) === '\n');
    el.style.flexWrap = 'wrap';
    el.style.justifyContent = 'center';
    el.style.flexDirection = stack ? 'column' : 'row';
    el.style.alignItems = 'center';
    for (let i = 0; i < parts.length; i++) {
      const sp = document.createElement('span');
      sp.textContent = parts[i].charAt(0) === '\n' ? parts[i].slice(1) : parts[i];
      sp.style.cssText = 'display:inline-block;white-space:nowrap';
      el.appendChild(sp);
    }
  }

  function renderHud(now, force) {
    /* زرار اختيار الوضع للوبي بس — ممنوع يظهر في الماتش (كان بيغطي شريط الفلوس) */
    try {
      const pb = (typeof document !== 'undefined') ? document.getElementById('modes-pickbtn') : null;
      if (pb) pb.style.display = (S.phase === 'live' || S.phase === 'countdown') ? 'none' : 'flex';
    } catch (e) {}

    const txt = hudText();
    const sig = txt.title + '|' + txt.main + '|' + txt.sub + '|' + (txt.zone || '');
    if (!force && sig === hudSig) return;
    if (!force && now < hudNext) return;
    hudNext = now + 100;
    hudSig = sig;
    if (S.cfg && S.cfg.hud !== false) {
      const h = ensureHud();
      if (h) {
        h.a.textContent = txt.title;
        fillRow(h.b, txt.mainParts || []);
        fillRow(h.c, txt.subParts || []);
      }
      const z = ensureZone();
      if (z) { z.textContent = txt.zone || ''; z.style.display = txt.zone ? 'block' : 'none'; }
    } else {
      if (zoneEl) zoneEl.style.display = 'none';
    }
    if (ctx.hud) {
      try {
        if (typeof ctx.hud.setTimer === 'function') ctx.hud.setTimer(txt.title);
        if (typeof ctx.hud.setScore === 'function') ctx.hud.setScore(txt.main);
      } catch (e) {}
    }
  }

  /* ---- اللاعبين والفرق ---- */
  function player(id) {
    // أسماء بديلة: 'P' = اللاعب البشري، 'bot<n>' = البوت رقم n (زي ما main.js بيبعت)
    if (id === 'P') id = S.humanId;
    if (typeof id === 'string' && id.indexOf('bot') === 0) {
      const i = parseInt(id.slice(3), 10);
      if (Number.isFinite(i)) {
        const bots = S.players.filter(p => !p.human && !p.wave);
        if (bots[i]) return bots[i];
      }
    }
    for (let i = 0; i < S.players.length; i++) if (S.players[i].id === id) return S.players[i];
    return null;
  }
  function teamOf(id) { const p = player(id); return p ? p.team : -1; }
  function team(id) { return S.teams[id] || null; }

  function makePlayers(cfg) {
    S.players.length = 0; S.teams.length = 0; S.order.length = 0;
    const nTeams = cfg.teamCount;
    for (let i = 0; i < nTeams; i++) {
      S.teams.push({
        id: i,
        name: cfg.teams === 1 && !MODES[cfg.mode].coop ? (BOT_NAMES[i % BOT_NAMES.length]) : TEAM_NAMES[i],
        score: 0, kills: 0, deaths: 0,
        tickets: cfg.respawn === 'tickets' ? cfg.tickets : 0,
        alive: 0, eliminated: false, frac: 0
      });
    }
    const r = rng(S.seed);
    const counts = (Array.isArray(cfg.teamCounts) && cfg.teamCounts.length === nTeams) ? cfg.teamCounts : null;
    for (let i = 0; i < cfg.playerCount; i++) {
      const isHuman = i < cfg.humans;
      let teamId = nTeams === 1 ? 0 : (i % nTeams);
      if (counts) { teamId = nTeams - 1; let acc = 0; for (let t = 0; t < nTeams; t++) { acc += counts[t]; if (i < acc) { teamId = t; break; } } }
      const id = isHuman ? (i === 0 ? S.humanId : 'player' + i) : 'bot' + (i - cfg.humans);
      const p = {
        id, team: teamId,
        name: isHuman ? (i === 0 ? 'أنت' : 'لاعب ' + AD(i + 1)) : BOT_NAMES[Math.floor(r() * BOT_NAMES.length)] + ' ' + AD(i),
        human: isHuman,
        kills: 0, deaths: 0, score: 0, teamkills: 0,
        alive: true, respawnAt: 0,
        x: 0, z: 0
      };
      const sp = spawnPoint(teamId, i);
      p.x = sp.x; p.z = sp.z;
      S.players.push(p);
      S.teams[teamId].alive++;
    }
    S.order = S.players.map(p => p.id);
  }

  function setMap(json) {
    S.map = readMap(json);
    return S.map;
  }

  function spawnPoint(teamId, index) {
    index = index || 0;
    const keys = ['team_a', 'team_b', 'team_c', 'team_d'];
    /* فريق ب (اللعب من الناحية التانية): بنبدّل نقاط البداية بدل ما نغيّر ترتيب الفرق،
       عشان main.js بيثبت اللاعب على team 0 — التبديل هنا بيخلي البداية من الطرف التاني فعلاً. */
    let ti = teamId % 4;
    if (S.cfg && S.cfg.spawnSwap && (ti === 0 || ti === 1)) ti = 1 - ti;
    const list = S.map.spawns[keys[ti]];
    if (list && list.length) {
      const s = list[index % list.length];
      return { x: s.x, z: s.z, yaw: s.yaw };
    }
    // fallback: دايرة حوالين نص الخريطة
    const ang = (teamId / 4) * Math.PI * 2 + index * 0.25;
    const rad = S.map.half * 0.72;
    return { x: Math.cos(ang) * rad, z: Math.sin(ang) * rad, yaw: ang + Math.PI };
  }

  /* ---- النقاط (control) ---- */
  function buildPoints(cfg) {
    S.points.length = 0;
    const src = S.map.flags.length ? S.map.flags : [
      { id: 'flag_a', label: 'أ', x: -100, z: 0, r: 13 },
      { id: 'flag_b', label: 'ب', x: 0, z: 0, r: 14 },
      { id: 'flag_c', label: 'ج', x: 100, z: 0, r: 13 }
    ];
    const ordered = src.slice().sort((a, b) => a.x - b.x);
    for (const f of ordered) {
      S.points.push({
        id: f.id, label: f.label, x: f.x, z: f.z, r: f.r,
        owner: -1, progress: 0, by: -1, contested: false, inside: []
      });
    }
  }

  /* ---- الدايرة (classic) ----
     701-719: جدول على طريقة الباتل رويال — أول دايرة بعد دقيقتين (701)، ضرر أول مرحلة ٠.٤٪ (702)،
     الضرر بيزيد كل مرحلة (703) لحد ١١٪ في آخر مرحلة (704)، البيضا بتظهر قبل الزرقاء (705)،
     الزرقاء بتمشي بمعدل ثابت (706)، الضرر بيزيد بالمسافة (707)، الضربة بتوصل للكل في نفس الثانية (708)،
     الأنصاف بتتنصّف ٧٢٥ ← ٣٦٢ (709/710/711)، والمراحل الأخيرة في آخر ٣ دقايق (719). */
  const ZONE_PLAN = [
    { wait: 120, shrink: 180, dps: 0.4,  r: 0.50 },     // 701/702/709
    { wait: 90,  shrink: 120, dps: 0.6,  r: 0.25 },     // 703/710/711
    { wait: 75,  shrink: 90,  dps: 1.0,  r: 0.125 },
    { wait: 60,  shrink: 75,  dps: 2.0,  r: 0.0625 },
    { wait: 50,  shrink: 60,  dps: 4.0,  r: 0.031, double: true },  // 716: المرحلة الخامسة دورتين
    { wait: 40,  shrink: 45,  dps: 6.0,  r: 0.016 },    // 712
    { wait: 35,  shrink: 40,  dps: 8.0,  r: 0.008 },    // 712
    { wait: 30,  shrink: 30,  dps: 10.0, r: 0.004 },    // 713
    { wait: 20,  shrink: 20,  dps: 11.0, r: 0.002 }     // 704/713
  ];
  const ZONE_TAIL = 3;                                   // 719: آخر ٣ مراحل في آخر ٣ دقايق

  /* جدول زمني: أول انتظار زي ما هو (١٢٠ ث) والباقي بيتوزّع، وآخر ٣ مراحل في آخر ٣ دقايق */
  function zoneTimeline(totalMs) {
    const n = ZONE_PLAN.length;
    const tailMs = Math.min(180000, Math.max(30000, totalMs * 0.4));
    const firstWait = Math.min(ZONE_PLAN[0].wait * 1000, Math.max(15000, totalMs * 0.1));
    const headN = n - ZONE_TAIL;
    let headShrink = 0, headWaits = 0;
    for (let i = 0; i < headN; i++) { headShrink += ZONE_PLAN[i].shrink * 1000; if (i > 0) headWaits += ZONE_PLAN[i].wait * 1000; }
    const headSpan = Math.max(firstWait + headShrink, totalMs - tailMs);
    const waitK = headWaits > 0 ? Math.max(0, (headSpan - firstWait - headShrink) / headWaits) : 1;
    let tailShrink = 0, tailWaits = 0;
    for (let i = headN; i < n; i++) { tailShrink += ZONE_PLAN[i].shrink * 1000; tailWaits += ZONE_PLAN[i].wait * 1000; }
    const tailK = tailWaits > 0 ? Math.max(0, (tailMs - tailShrink) / tailWaits) : 1;
    const out = [];
    let t = 0;
    for (let i = 0; i < n; i++) {
      const e = ZONE_PLAN[i];
      const w = i === 0 ? firstWait : e.wait * 1000 * (i < headN ? waitK : tailK);
      const sh = e.shrink * 1000;
      out.push({ start: Math.round(t + w), shrink: sh, dps: e.dps, r: e.r, double: !!e.double });
      t += w + sh;
    }
    return out;
  }

  function buildZone(cfg) {
    const r0 = Math.max(60, S.map.half * 0.95);
    const total = Math.max(60000, num(cfg.timeMinutes, 15) * 60000);
    const plan = zoneTimeline(total);
    const speed = Math.max(0.25, num(cfg.zoneSpeed, 1));           // 535: سرعة الزون قابلة للتحديد
    S.zone = {
      cx: 0, cz: 0, r: r0, r0,
      stage: 0, stages: plan.length, plan, speed, totalMs: total,
      nextAt: plan[0].start / speed,
      shrinking: false, from: r0, to: r0, tx: 0, tz: 0,
      shrinkMs: plan[0].shrink, shrinkT: 0,
      dps: plan[0].dps * (S.cfg.zoneDps || 1),
      tickAcc: 0, tickMs: 1000,                                    // 708
      speedMps: 0, next: null
    };
    previewNext();
  }

  /* 153/705: الدايرة البيضا اللي جاية، بتظهر قبل ما الزرقاء تتحرك */
  function previewNext() {
    const z = S.zone;
    if (!z || !z.plan) return null;
    const i = Math.min(z.stage, z.plan.length - 1);
    const e = z.plan[i];
    const r = Math.max(12, z.r0 * e.r);
    const rr = rng(1000 + i * 77);
    const room = Math.max(0, z.r - r);
    const a = rr() * Math.PI * 2, d = rr() * room * 0.8;
    z.next = { cx: z.cx + Math.cos(a) * d, cz: z.cz + Math.sin(a) * d, r: Math.round(r) };
    return z.next;
  }

  /* المنطقة الزرقاء بقت من combat.js (قرار علي ٥:٢٩): ٩٠ث / ٣ مراحل / ١→١.٦→٢.٤.
     الخطة القديمة (٩ مراحل لحد ١١/ث) اتشالت من التنفيذ — modes بقى يعكس زون combat بس. */
  function combatZone() {
    try {
      const C = (typeof window !== 'undefined') ? window.__CB : null;
      if (C && C.blueZone) return C.blueZone();
    } catch (e) {}
    return null;
  }
  function mirrorCombatZone(z, cz) {
    z.cx = cz.cx || 0; z.cz = cz.cz || 0;
    z.r = cz.r; z.dps = cz.dps || 0;
    z.shrinking = !!cz.shrinking;
    z.stage = Math.max(0, cz.phase | 0);
    z.stages = 3;
    z.nextAt = S.t + Math.max(0, cz.nextIn || 0) * 1000;
    z.next = null;
    z.tickAcc = 0;
    z.lastHit = z.lastHit || [];
  }

  function tickZone(ms) {
    const z = S.zone;
    if (!z) return;
    const cz = combatZone();
    if (cz) { mirrorCombatZone(z, cz); return; }   /* الضرر والرسم في combat.tickZone */
    if (!z.shrinking && z.stage < z.stages && S.t >= z.nextAt) {
      const e = z.plan[Math.min(z.stage, z.stages - 1)];
      z.shrinking = true;
      z.from = z.r;
      z.to = z.next ? z.next.r : Math.max(12, z.r0 * e.r);
      z.tx = z.next ? z.next.cx : z.cx;
      z.tz = z.next ? z.next.cz : z.cz;
      z.shrinkMs = e.shrink;
      z.shrinkT = 0;
      z.dbl = e.double ? 1 : 0;                                    // 716
      z.speedMps = Math.round(((z.from - z.to) / Math.max(1, z.shrinkMs / 1000)) * 100) / 100;  // 706
      /* consumed by: hud/minimap + audio (مستمع على باص shared.js) */
      emit('zone_shrink', { stage: z.stage + 1, stages: z.stages, from: Math.round(z.from), to: Math.round(z.to), dps: e.dps });
    }
    if (z.shrinking) {
      z.shrinkT += ms;
      const k = clamp(z.shrinkT / Math.max(1, z.shrinkMs), 0, 1);
      z.r = z.from + (z.to - z.from) * k;                          // 706: معدل ثابت
      const step = Math.min(1, ms / Math.max(1, z.shrinkMs));
      z.cx = z.cx + (z.tx - z.cx) * step;
      z.cz = z.cz + (z.tz - z.cz) * step;
      if (k >= 1) {
        if (z.dbl) {                                               // 716: دورة تانية في نفس المرحلة
          z.dbl = 0; z.from = z.to; z.to = Math.max(10, z.to * 0.6);
          z.shrinkT = 0; z.shrinkMs = Math.max(6000, Math.round(z.shrinkMs * 0.5));
        } else {
          z.shrinking = false;
          z.stage++;
          z.r = z.to;
          z.cx = z.tx; z.cz = z.tz;
          const nx = z.plan[Math.min(z.stage, z.stages - 1)];
          z.dps = nx.dps * (S.cfg.zoneDps || 1);
          z.nextAt = Math.max(S.t + 5000, nx.start / z.speed);
          previewNext();
        }
      }
    }
    /* 708: الضربة بتوصل للكل في نفس الثانية · 707: الضرر بيزيد بالمسافة */
    z.tickAcc += ms;
    if (z.tickAcc >= z.tickMs) {
      z.tickAcc = 0;
      const dps = z.dps || (S.cfg.zoneDps || 1);
      const hurt = [];
      let total = 0;
      for (const p of S.players) {
        if (!p.alive || p.wave) continue;
        const d = Math.hypot(p.x - z.cx, p.z - z.cz);
        if (d <= z.r) continue;
        const f = 1 + clamp((d - z.r) / Math.max(25, z.r * 0.6), 0, 2);
        const dmg = dps * f;
        hurt.push(p.id);
        total += dmg;
        if (p.human && ctx.player && typeof ctx.player.damage === 'function') {
          try { ctx.player.damage(dmg); } catch (e) {}
        }
      }
      z.lastHit = hurt.slice();                 // 708: كل اللي برّة اتضربوا في نفس اللحظة
      /* consumed by: player damage عبر ctx.player.damage — الضرر بيتطبق جوه الموديول نفسه */
      if (hurt.length) emit('zone_damage', { ids: hurt, dps, dt: 1, total: Math.round(total * 100) / 100 });
    }
  }
  function outside(x, z) {
    const zz = S.zone;
    if (!zz) return false;
    return Math.hypot(x - zz.cx, z - zz.cz) > zz.r;
  }

  /* ---- السيطرة ---- */
  function tickControl(ms) {
    const dt = ms / 1000;
    const cap = Math.max(0.5, MODES.control.captureSeconds || 5);
    for (const pt of S.points) {
      const counts = new Array(S.teams.length).fill(0);
      for (const p of S.players) {
        if (!p.alive) continue;
        if (Math.hypot(p.x - pt.x, p.z - pt.z) <= pt.r) counts[p.team] = (counts[p.team] || 0) + 1;
      }
      let best = -1, bestN = 0, contested = false;
      for (let i = 0; i < counts.length; i++) {
        if (counts[i] > 0) {
          if (bestN > 0 && counts[i] === bestN) contested = true;
          if (counts[i] > bestN) { bestN = counts[i]; best = i; }
        }
      }
      pt.contested = contested;
      pt.inside = counts;
      if (contested || best < 0) continue;               // الاحتلال بيقف لو الاتنين موجودين
      if (pt.owner === best) { pt.progress = Math.max(0, pt.progress - dt / cap); continue; }
      if (pt.by !== best) { pt.by = best; pt.progress = 0; }
      pt.progress = clamp(pt.progress + dt / cap, 0, 1);
      if (pt.progress >= 1) {
        pt.owner = best; pt.progress = 0; pt.by = -1;
        emit('point_capture', { id: pt.id, label: pt.label, team: best, x: pt.x, z: pt.z });
      }
    }
    if (S.points.some(p => p.contested)) emit('point_contested', { ids: S.points.filter(p => p.contested).map(p => p.id) });
    // النقاط بتتجمع
    for (const tm of S.teams) {
      let owned = 0;
      for (const p of S.points) if (p.owner === tm.id) owned++;
      if (owned) {
        tm.frac += owned * (MODES.control.pointRate || 0.5) * dt;
        const add = Math.floor(tm.frac);
        if (add > 0) { tm.frac -= add; tm.score += add; }
      }
    }
  }

  /* ---- الدفاع عن النقطة ---- */
  function buildDefend(cfg) {
    // النقطة اللي في نص الخريطة (أقرب نقطة للمركز)
    let pt = { x: 0, z: 0, r: MODES.defend.pointRadius || 18 };
    for (const f of S.map.flags) {
      if (Math.hypot(f.x, f.z) < Math.hypot(pt.x, pt.z)) pt = f;
    }
    S.defend = {
      x: pt.x, z: pt.z, r: MODES.defend.pointRadius || 18,
      hp: MODES.defend.pointHp || 100, max: MODES.defend.pointHp || 100
    };
    S.waves = { total: cfg.waves, done: 0, alive: 0, nextAt: 0, started: false, level: cfg.difficulty };
  }

  function waveCount(n) { return Math.min(12, 3 + n * 2); }

  function spawnWave() {
    const w = S.waves;
    const n = waveCount(w.done + 1);
    const level = clamp(S.cfg.difficulty + Math.floor(w.done / 2), 0, 4);
    w.alive = n;
    const r = rng(4000 + w.done * 31);
    const points = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 0.4;
      const d = 55 + r() * 30;
      const x = S.defend.x + Math.cos(a) * d;
      const z = S.defend.z + Math.sin(a) * d;
      points.push({ x, z });
      const id = 'w' + (w.done + 1) + '_' + i;
      S.players.push({
        id, team: 1, wave: true, name: 'مهاجم ' + AD(i + 1), human: false,
        kills: 0, deaths: 0, score: 0, teamkills: 0, alive: true, respawnAt: 0, x, z
      });
      S.order.push(id);
    }
    emit('wave_spawn', { wave: w.done + 1, total: w.total, count: n, level, points });
    if (ctx.bots && typeof ctx.bots.spawn === 'function') {
      try { ctx.bots.spawn(points.map((p, i) => ({ id: 'w' + (w.done + 1) + '_' + i, team: 1, x: p.x, z: p.z, level }))); } catch (e) {}
    }
  }

  function tickDefend(ms) {
    const dt = ms / 1000;
    const w = S.waves, d = S.defend;
    if (!w.started) { w.started = true; spawnWave(); }
    else if (w.alive === 0 && w.done < w.total) {
      if (!w.nextAt) {
        w.done++;
        emit('wave_cleared', { wave: w.done, total: w.total, next: w.done < w.total ? 6 : 0 });
        if (w.done < w.total) w.nextAt = S.t + 6000;
      } else if (S.t >= w.nextAt) { w.nextAt = 0; spawnWave(); }
    }
    // المهاجمين جوه النقطة بيوّروا صحتها
    let inside = 0;
    for (const p of S.players) {
      if (!p.alive || !p.wave) continue;
      if (Math.hypot(p.x - d.x, p.z - d.z) <= d.r) inside++;
    }
    if (inside > 0) {
      d.hp = Math.max(0, d.hp - inside * (MODES.defend.waveDps || 4) * dt);
      emit('point_under_attack', { inside, hp: d.hp, max: d.max });
    }
  }

  /* ---- الإحياء ---- */
  function canRespawn(teamId) {
    if (!S.cfg) return false;
    if (S.cfg.respawn === 'infinite') return true;
    if (S.cfg.respawn === 'tickets') { const tm = team(teamId); return !!tm && tm.tickets > 0; }
    return false;
  }

  function tickRespawns() {
    for (const p of S.players) {
      if (p.alive || p.wave) continue;
      if (S.t < p.respawnAt) continue;
      if (!canRespawn(p.team)) continue;
      const sp = spawnPoint(p.team, S.players.indexOf(p));
      p.alive = true; p.x = sp.x; p.z = sp.z; p.respawnAt = 0;
      emit('respawn', { id: p.id, team: p.team, x: sp.x, z: sp.z, human: !!p.human });
    }
  }

  /* ---- الإصابات ---- */
  function reportKill(killerId, victimId, info) {
    if (S.phase !== 'live') return null;
    const v = player(victimId);
    if (!v || !v.alive) return null;
    const k = killerId && killerId !== victimId ? player(killerId) : null;
    info = info || {};

    v.alive = false;
    v.deaths++;
    const tm = team(v.team);
    if (tm) tm.deaths++;
    if (S.cfg.respawn === 'tickets' && tm) tm.tickets = Math.max(0, tm.tickets - 1);
    if (S.cfg.respawn !== 'none') {
      /* consumed by: update() — لوب الرجوع بيقرا respawnAt. التأخير من cfg (الساحة ١ ثانية) */
      const rdelay = info.respawnDelay !== undefined ? info.respawnDelay
        : (S.cfg.respawnDelay !== undefined ? S.cfg.respawnDelay : 3000);
      v.respawnAt = S.t + rdelay;
    }
    if (v.wave && S.waves) S.waves.alive = Math.max(0, S.waves.alive - 1);

    let teamkill = false;
    if (k) {
      if (k.team === v.team && !v.wave && k !== v) {
        teamkill = !S.cfg.friendlyFire;
        if (teamkill) { k.teamkills++; k.score -= 1; if (tm) tm.score = Math.max(0, tm.score - 1); }
      } else {
        k.kills++;
        k.score += 1;
        if (tm && !v.wave) { /* نقاط الفريق بتتحسب تحت */ }
        const kt = team(k.team);
        if (kt) kt.kills++;
        if (S.mode === 'tdm' || S.mode === 'arena' || S.mode === 'control') {
          if (kt && !v.wave) kt.score += 1;
        }
      }
    }
    /* كل قتلة بتبلّغ نظام الأسلحة: في سباق الأسلحة الدرجة بتزيد والسلاح بيتغيّر فوراً
       consumed by: weapons.js (setWeapon داخل applyLadderWeapon) + netplay.js (يغيّر سلاح اللاعب البعيد) */
    if (k && !teamkill && S.ladder) ladderAdvance();
    if (teamkill) emit('teamkill', { killer: k.id, victim: v.id });
    /* العدّادات بتطلع مع الحدث — netplay.js بيبعتها للشبكة والـHUD بيرسمها
       consumed by: netplay.js + hud.js */
    emit('kill', { killer: k ? k.id : null, victim: v.id, team: v.team, wave: !!v.wave, head: !!info.head,
      kills: k ? k.kills : 0, deaths: v.deaths });

    creditKillDamage(k, v.id, info);
    if (v.human && ctx.audio && typeof ctx.audio.sfx === 'function') { try { ctx.audio.sfx.kill && ctx.audio.sfx.kill(); } catch (e) {} }
    checkEnd();
    renderHud(nowMs(), true);
    return { killer: k ? k.id : null, victim: v.id, teamkill };
  }

  function reportDeath(victimId, info) { return reportKill(null, victimId, info); }

  function reportRespawn(id) {
    const p = player(id);
    if (!p || S.phase !== 'live') return false;
    if (!canRespawn(p.team)) return false;
    const sp = spawnPoint(p.team, S.players.indexOf(p));
    p.alive = true; p.x = sp.x; p.z = sp.z; p.respawnAt = 0;
    emit('respawn', { id: p.id, team: p.team, x: sp.x, z: sp.z, human: !!p.human });
    return true;
  }

  function reportShot(hit) {
    S.stats.shots++;
    if (hit) S.stats.hits++;
  }

  /* ٣: ضرر اللاعب وطلقا الرأس — بيتغذّوا من حدث 'hit' اللي main.js بيطلقه بضربة اللاعب */
  function reportHit(damage, head, target) {
    const d = Math.max(0, num(damage, 0));
    if (!d) return;
    S.stats.damage += d;
    if (target != null) { const k = String(target); S.stats.dmgBy[k] = (S.stats.dmgBy[k] || 0) + d; }
    if (head) S.stats.headshots++;
  }

  /* ٣: الضرر لازم يتسجل حتى لو حدث hit مجاش — قتل مباشر/انفجار/سقوط.
     لو مفيش ضرر متسجل على الضحية، بنحسب اللي جه مع القتل أو ضربة قاتلة كاملة. */
  function creditKillDamage(killer, victimId, info) {
    try {
      const hum = player(S.humanId);
      if (!killer || !hum || killer !== hum) return;
      const key = victimId == null ? '' : String(victimId);
      const rec = S.stats.dmgBy[key] || 0;
      if (rec > 0) { if (info && info.head) S.stats.headshots++; return; }
      const d = Math.max(0, num(info && info.damage, 0));
      S.stats.damage += d > 0 ? d : 100;
      S.stats.dmgBy[key] = d > 0 ? d : 100;
      if (info && info.head) S.stats.headshots++;
    } catch (e) {}
  }

  /* ---- نهاية المباراة ---- */
  function aliveTeams() {
    const a = [];
    for (const tm of S.teams) {
      const any = S.players.some(p => p.team === tm.id && !p.wave && (p.alive || canRespawn(tm.id)));
      if (any) a.push(tm.id);
    }
    return a;
  }

  function leaderByScore() {
    let best = null;
    for (const tm of S.teams) {
      if (!best || tm.score > best.score || (tm.score === best.score && tm.kills > best.kills)) best = tm;
    }
    // تعادل حقيقي؟
    const tied = S.teams.filter(t => t.score === best.score && t.kills === best.kills);
    return { team: best, tie: tied.length > 1 };
  }

  function scoreboard() {
    const rows = S.players.filter(p => !p.wave).map(p => ({
      id: p.id, name: p.name, team: p.team, kills: p.kills, deaths: p.deaths,
      score: p.score, human: !!p.human, alive: p.alive,
      /* الأرقام دي بتقراها شاشة النتيجة (main.js: me.damage / me.accuracy / me.headshots) */
      damage: p.human ? Math.round(S.stats.damage) : 0,
      headshots: p.human ? S.stats.headshots : 0,
      accuracy: p.human ? (S.stats.shots ? Math.round(S.stats.hits / S.stats.shots * 100) : 0) : 0
    }));
    rows.sort((a, b) => (b.kills - a.kills) || (a.deaths - b.deaths) || (b.score - a.score));
    return rows;
  }

  /* ---- الفايز بالقتلات ----
     طلب علي: «آخر الوقت: اللي عنده أكتر قتلات هو الفايز، وفريقه هو الفريق اللي كسب».
     consumed by: checkEnd (قرار الفايز) + endMatch (mvp في شاشة النتيجة) */
  function topKiller() {
    const rows = S.players.filter(p => !p.wave);
    if (!rows.length) return null;
    let best = rows[0];
    for (const p of rows) {
      if (p.kills > best.kills || (p.kills === best.kills && p.deaths < best.deaths)) best = p;
    }
    const tied = rows.filter(p => p.kills === best.kills && p.kills > 0);
    return { id: best.id, name: best.name, team: best.team, kills: best.kills, deaths: best.deaths,
      tie: tied.length > 1 };
  }

  /* ---- عدّادات اللاعبين البعيدين في اللعب الجماعي ----
     netplay.js بيقرا عدّاد كل جهاز ويبعته للغرفة، وبيقوله هنا عشان يظهر
     في الـscoreboard وشاشة النتيجة زي أي لاعب تاني.
     consumed by: netplay.js (رسالة 'ks' من src/net/room.js) */
  function netStats(id, st) {
    if (id == null) return null;
    st = st || {};
    let p = player(id);
    if (!p) {
      p = { id, team: st.team === 1 ? 1 : 0, name: String(st.name || 'لاعب').slice(0, 16), human: true,
        kills: 0, deaths: 0, score: 0, teamkills: 0, alive: true, respawnAt: 0, x: 0, z: 0, net: true };
      S.players.push(p);
      if (Array.isArray(S.order)) S.order.push(id);
    }
    p.kills = Math.max(0, st.kills | 0);
    p.deaths = Math.max(0, st.deaths | 0);
    if (st.name) p.name = String(st.name).slice(0, 16);
    if (st.team === 0 || st.team === 1) p.team = st.team;
    return { id: p.id, kills: p.kills, deaths: p.deaths };
  }

  function recordOf(modeId) {
    const r = S.records[modeId];
    return (r && typeof r === 'object') ? r : { bestKills: 0, bestScore: 0, matches: 0 };
  }

  function endMatch(winnerTeam, reason, opts) {
    if (S.phase === 'over') return S.result;
    S.phase = 'over';
    opts = opts || {};
    const draw = winnerTeam === null || winnerTeam === undefined || winnerTeam < 0;
    const wt = draw ? null : team(winnerTeam);
    const board = scoreboard();
    const me = player(S.humanId);
    const tk = topKiller();
    const textMap = {
      time: tr('time_up'), score: 'الوصول لنهاية النقاط', tickets: 'خلصت نقاط الإحياء',
      elimination: 'آخر واحد في الميدان', waves: 'كل الموجات اتخلصت', point_lost: 'النقطة وقعت',
      manual: 'المباراة اتقفلت'
    };
    S.result = {
      winner: draw ? -1 : winnerTeam,
      winnerName: draw ? '' : (wt ? (S.cfg.teams === 1 && !MODES[S.mode].coop ? wt.name : wt.name) : ''),
      draw, reason: reason || 'manual',
      reasonText: (textMap[reason] || '') + (draw ? '' : ''),
      duration: Math.round(S.t / 1000),
      /* الترتيب من مكان واحد: نفس الـscoreboard المرتّب — main.js بيقرا r.rank */
      rank: Math.max(0, board.findIndex(x => x.human) + 1),
      scoreboard: board,
      kills: me ? me.kills : 0,
      deaths: me ? me.deaths : 0,
      damage: Math.round(S.stats.damage),
      headshots: S.stats.headshots,
      accuracy: S.stats.shots ? Math.round(S.stats.hits / S.stats.shots * 100) : 0,
      score: me ? me.score : 0,
      mode: S.mode,
      /* «جاب كام / مات كام» لكل لاعب — شاشة النتيجة بتقراها من هنا
         consumed by: main.js (شاشة النتيجة) + hud/scoreboard */
      mvp: tk ? { id: tk.id, name: tk.name, team: tk.team, kills: tk.kills, deaths: tk.deaths } : null,
      topKills: tk ? tk.kills : 0,
      counters: board.map(r => ({ id: r.id, name: r.name, team: r.team, kills: r.kills, deaths: r.deaths }))
    };
    // الأرقام القياسية (سولو / تحدي)
    if (S.cfg.record) {
      const rec = recordOf(S.mode);
      const kills = me ? me.kills : 0;
      rec.matches = (rec.matches || 0) + 1;
      if (kills > (rec.bestKills || 0)) {
        rec.bestKills = kills;
        rec.bestScore = Math.max(rec.bestScore || 0, me ? me.score : 0);
        rec.bestAt = Date.now();
        S.records[S.mode] = rec;
        saveStore(S.records);
        emit('record', { mode: S.mode, kills, best: rec.bestKills });
      } else {
        S.records[S.mode] = rec; saveStore(S.records);
      }
      S.result.best = recordOf(S.mode).bestKills || 0;
      S.result.newRecord = kills > 0 && kills === S.result.best;
    }
    emit('end', S.result);
    renderHud(nowMs(), true);
    return S.result;
  }

  function checkEnd() {
    if (S.phase !== 'live' || !S.cfg) return;
    const cfg = S.cfg, mode = S.mode;

    if (mode === 'training') return;

    // الوقت خلص
    if (cfg.timeMinutes > 0 && S.timeLeft <= 0) {
      if (mode === 'classic') {
        const alive = aliveTeams();
        if (alive.length === 1) return endMatch(alive[0], 'time');
        const l = leaderByScore();
        return endMatch(l.tie ? -1 : l.team.id, 'time');
      }
      if (mode === 'defend') return endMatch(-1, 'time');
      /* الساحة زي ببجي: لو الوقت خلص ومحدش وصل ٤٠، الفريق اللي عنده قتلات أكتر
         يكسب — مش فريق أفضل لاعب. consumed by: endMatch (winnerTeam) */
      if (mode === 'arena') {
        const l = leaderByScore();
        return endMatch(l.tie ? -1 : l.team.id, 'time');
      }
      /* آخر الوقت: القتلات هي الحكم — اللي عنده أكتر قتلات فريقه يكسب (طلب علي).
         consumed by: endMatch (winnerTeam) */
      const tk = topKiller();
      if (!tk) return endMatch(-1, 'time');
      if (tk.tie) return endMatch(-1, 'time');
      return endMatch(tk.team, 'time');
    }

    if (mode === 'classic') {
      const alive = aliveTeams();
      if (alive.length === 0) return endMatch(-1, 'elimination');
      if (alive.length === 1 && cfg.playerCount > 1) return endMatch(alive[0], 'elimination');
      return;
    }
    if (mode === 'defend') {
      if (S.defend.hp <= 0) return endMatch(-1, 'point_lost');
      if (S.waves.done >= S.waves.total && S.waves.alive === 0) return endMatch(0, 'waves');
      return;
    }
    // أي وضع هدفه النقاط (قناصة/مسدسات/شوتجن/هاردكور/عدّاد ٤٠-٥٠/علم)
    if ((MODES[mode] && MODES[mode].win === 'score') && mode !== 'arena' && mode !== 'control' && mode !== 'tdm') {
      if (cfg.scoreLimit > 0) {
        const reached = S.teams.filter(t => t.score >= cfg.scoreLimit);
        if (reached.length) {
          reached.sort((a, b) => b.score - a.score);
          return endMatch(reached[0].id, 'score');
        }
      }
      return;
    }
    if (mode === 'bomb' && S.bomb && S.bomb.exploded) return endMatch(S.bomb.exploded, 'score');
    if (mode === 'tdm' || mode === 'arena' || mode === 'control') {
      // فريق خلصت نقاط إحياءه
      if (cfg.respawn === 'tickets') {
        const dead = S.teams.filter(t => t.tickets <= 0 && !t.eliminated && S.players.some(p => p.team === t.id && !p.alive && !p.wave));
        if (dead.length) {
          for (const d of dead) d.eliminated = true;
          const alive = S.teams.filter(t => !t.eliminated);
          if (alive.length === 1) return endMatch(alive[0].id, 'tickets');
          if (!alive.length) return endMatch(-1, 'tickets');
        }
      }
      const limit = cfg.scoreLimit || (mode === 'tdm' ? (cfg.respawn === 'tickets' ? cfg.tickets : 0) : 0);
      if (limit > 0) {
        const reached = S.teams.filter(t => t.score >= limit);
        if (reached.length) {
          reached.sort((a, b) => b.score - a.score);
          return endMatch(reached[0].id, 'score');
        }
      }
      if (mode === 'arena' && cfg.teams === 1) {
        // FFA: أول واحد يوصل الهدف
        const me = S.players.filter(p => p.kills >= cfg.scoreLimit && !p.wave);
        if (me.length) return endMatch(me[0].team, 'score');
      }
      return;
    }
    if (mode === 'solo' || mode === 'challenge') return;
  }

  /* ---- التشغيل ---- */
  function resetState() {
    S.t = 0; S.elapsed = 0; S.timeLeft = 0; S.countdown = 0;
    S.players.length = 0; S.teams.length = 0; S.points.length = 0;
    S.zone = null; S.waves = null; S.defend = null;
    /* تنظيف حالة الأوضاع القديمة: من غير كده سطر HUD بتاع الوضع اللي فات بيفضل ظاهر */
    S.cash = null; S.extract = null; S.ladder = null; S.bomb = null; S.ctf = null;
    S.rounds = null; S.air = null; S.spectate = null; S.zoneT = 0; S.airdropT = 0;
    S.stats.shots = 0; S.stats.hits = 0; S.stats.damage = 0; S.stats.headshots = 0; S.stats.dmgBy = {};
    S.result = null;
    zoneAcc = 0; captureAcc = 0;
    hudSig = '';
  }

  function start(cfg) {
    if (S.phase === 'live' || S.phase === 'countdown') stop('restart');
    if (cfg && cfg.mapJson) S.map = readMap(cfg.mapJson);
    const c = normalize(cfg);
    S.cfg = c; S.mode = c.mode;
    S.seed = (Date.now() & 0xffff) || 7;
    resetState();
    S.timeLeft = c.timeMinutes * 60000;
    S.countdown = c.countdown * 1000;
    makePlayers(c);
    if (c.mode === 'control') buildPoints(c);
    if (c.zone) buildZone(c);
    if (c.mode === 'defend' || c.mode === 'zombies') buildDefend(c);
    if (c.mode === 'cash') buildCash(c);
    if (c.mode === 'extract') { buildCash(c); buildExtract(c); }
    if (c.mode === 'gunGame') { S.ladder = { step: 0, list: ladderList(c.ladder || 8) }; applyLadderWeapon(); }
    if (c.mode === 'bomb') buildBomb();
    if (c.mode === 'ctf') buildCtf();
    clearFx();
    applyNvg(false);
    clearMarks();
    applyWeather(c.weather);
    applyNvg(!!c.nvg);
    try { if (ctx) ctx.maxPlayers = maxPlayersFor(c.mode || S.mode, c); } catch (e) {}
    try { if (ctx) ctx.mapScale = mapScale(c); } catch (e) {}
    try { emit('map_scale', { scale: mapScale(c), size: c.mapSize || 'auto', players: botPlan(c).total }); } catch (e) {}   // consumed by: maps team / main.js (لسه مش موصول)
    try { emit('bots_config', botPlan(c)); } catch (e) {}   // consumed by: main.js (لسه مش موصول — مفيش مستمع)
    buildMarks();
    armHardcore();
    startRounds(c);
    S.phase = S.countdown > 0 ? 'countdown' : 'live';
    emit('start', { mode: c.mode, cfg: c });
    if (S.phase === 'live') emit('live', { mode: c.mode });
    renderHud(nowMs(), true);
    return state();
  }

  function stop(reason) {
    if (S.phase === 'idle') return state();
    const was = S.phase;
    S.phase = 'idle';
    clearFx();
    emit('stop', { reason: reason || 'manual', was });
    destroyHud();
    return state();
  }

  function rematch() {
    if (!S.cfg) return state();
    return start(Object.assign({}, S.cfg));
  }

  function finish(winnerTeam, reason) { return endMatch(winnerTeam, reason || 'manual'); }

  /* ---- إعدادات الهوست ---- */
  function setConfig(patch) {
    if (!S.cfg) return null;
    if (!S.cfg.host) return null;
    if (S.phase === 'live' || S.phase === 'countdown') return null;   // الهوست بيظبط قبل الماتش
    const next = Object.assign({}, S.cfg, patch || {});
    const c = normalize(next);
    S.cfg = c; S.mode = c.mode;
    return settings();
  }
  function setTime(min) {
    if (!S.cfg || !S.cfg.host) return null;
    if (S.phase === 'live' || S.phase === 'countdown') return null;
    const m = Math.round(num(min, 0));
    if (MODES[S.mode].times.indexOf(m) < 0) return { ok: false, allowed: MODES[S.mode].times.slice() };
    return setConfig({ timeMinutes: m });
  }
  function setPlayerCount(n) {
    if (!S.cfg || !S.cfg.host) return null;
    if (S.phase === 'live' || S.phase === 'countdown') return null;
    const v = clamp(Math.round(num(n, S.cfg.playerCount)), 2, 10);
    return setConfig({ playerCount: v });
  }
  function setTeams(n) {
    if (!S.cfg || !S.cfg.host) return null;
    if (S.phase === 'live' || S.phase === 'countdown') return null;
    return setConfig({ teams: Math.round(num(n, S.cfg.teams)) });
  }

  function preview(cfg) {
    const c = normalize(cfg);
    const def = MODES[c.mode];
    return {
      mode: c.mode, name: def.name,
      playerCount: c.playerCount, preset: c.preset,
      teams: c.teams, teamCount: c.teamCount,
      timeMinutes: c.timeMinutes, times: def.times.slice(),
      respawn: c.respawn, tickets: c.tickets,
      difficulty: c.difficulty, scoreLimit: c.scoreLimit,
      canEdit: true, phase: 'lobby'
    };
  }

  function settings() {
    if (!S.cfg) return null;
    const def = MODES[S.mode];
    return {
      mode: S.mode, name: def.name,
      playerCount: S.cfg.playerCount, preset: S.cfg.preset,
      teams: S.cfg.teams, teamCount: S.cfg.teamCount,
      timeMinutes: S.cfg.timeMinutes, times: def.times.slice(),
      respawn: S.cfg.respawn, tickets: S.cfg.tickets,
      respawnDelay: S.cfg.respawnDelay,   // consumed by: اللوبي (عرض زمن الرجوع)
      difficulty: S.cfg.difficulty,
      scoreLimit: S.cfg.scoreLimit,
      canEdit: !!S.cfg.host && S.phase !== 'live' && S.phase !== 'countdown'
    };
  }

  /* ---- تحديث الأماكن من اللعبة ---- */
  function applyEntities(list) {
    if (!Array.isArray(list)) return;
    for (const e of list) {
      if (!e) continue;
      const p = player(e.id);
      if (!p) continue;
      p.x = num(e.x, p.x); p.z = num(e.z, p.z);
      if (e.alive !== undefined) p.alive = !!e.alive;
      if (e.team !== undefined && S.teams[e.team] && e.team !== p.team) {
        const old = team(p.team); if (old) old.alive = Math.max(0, old.alive - 1);
        p.team = e.team;
        S.teams[e.team].alive++;
      }
    }
  }
  function pullEntities() {
    if (typeof ctx.entities === 'function') {
      try { const l = ctx.entities(); if (Array.isArray(l)) { applyEntities(l); return; } } catch (e) {}
    }
    const P = ctx.player || ctx.P;
    if (P && typeof P.x === 'number' && typeof P.z === 'number') {
      const me = player(S.humanId);
      if (me) { me.x = P.x; me.z = P.z; if (P.dead !== undefined) me.alive = !P.dead; }
    }
  }

  /* ---- الحالة ---- */
  function state() {
    const def = S.mode ? MODES[S.mode] : null;
    return {
      phase: S.phase,
      mode: S.mode,
      name: def ? def.name : '',
      timeLeft: Math.max(0, S.timeLeft),
      timeText: S.cfg && S.cfg.timeMinutes > 0 ? clockAr(S.timeLeft) : '',
      elapsed: S.t,
      countdown: S.countdown,
      teams: S.teams.map(t => ({ id: t.id, name: t.name, score: Math.floor(t.score), kills: t.kills, deaths: t.deaths, tickets: t.tickets, alive: t.alive })),
      points: S.points.map(p => ({ id: p.id, label: p.label, owner: p.owner, progress: p.progress, contested: p.contested })),
      zone: S.zone ? { cx: S.zone.cx, cz: S.zone.cz, r: S.zone.r, stage: S.zone.stage, stages: S.zone.stages, shrinking: S.zone.shrinking, nextIn: Math.max(0, S.zone.nextAt - S.t), dps: S.zone.dps, speedMps: S.zone.speedMps || 0, next: S.zone.next ? { cx: S.zone.next.cx, cz: S.zone.next.cz, r: S.zone.next.r } : null, lastHit: (S.zone.lastHit || []).slice() } : null,
      waves: S.waves ? { total: S.waves.total, done: S.waves.done, alive: S.waves.alive } : null,
      defend: S.defend ? { hp: S.defend.hp, max: S.defend.max, x: S.defend.x, z: S.defend.z, r: S.defend.r } : null,
      players: S.players.filter(p => !p.wave).length,
      alive: S.players.filter(p => p.alive && !p.wave).length,
      result: S.result,
      rules: {
        weather: S.fx.weather || null,
        noBots: !!(S.cfg && S.cfg.noBots),
        nvg: !!(S.cfg && S.cfg.nvg),
        redZone: S.fx.red ? { x: S.fx.red.x, z: S.fx.red.z, r: S.fx.red.r, warn: S.t < S.fx.red.warnUntil } : null,
        airdrop: S.fx.drop ? { x: S.fx.drop.x, z: S.fx.drop.z, taken: S.fx.drop.taken, locked: !!(S.fx.drop.lockedUntil && S.t < S.fx.drop.lockedUntil), lockLeft: Math.max(0, Math.round((S.fx.drop.lockedUntil || 0) - S.t)) } : null,
        rounds: S.rounds ? { cur: S.rounds.cur, total: S.rounds.total, wins: Object.assign({}, S.rounds.wins) } : null,
        hardcore: !!(S.cfg && S.cfg.hardcore),
        weaponClass: (S.cfg && S.cfg.weaponClass) || null,
        bomb: S.bomb ? { site: S.bomb.site, planted: S.bomb.planted, plant: Math.round(S.bomb.plant),
          fuse: Math.max(0, Math.round(S.bomb.fuse)), defuse: Math.round(S.bomb.defuse),
          sites: S.bomb.sites.map(s => ({ x: s.x, z: s.z, r: s.r })) } : null,
        ctf: S.ctf ? { a: S.ctf.a, b: S.ctf.b, carried: S.ctf.carried, scores: S.ctf.scores.slice() } : null,
        cash: S.cash ? { got: S.cash.got, target: S.cash.target, left: S.cash.items.filter(i => !i.taken).length } : null,
        extract: S.extract ? { exits: S.extract.exits.map(e => ({ x: e.x, z: e.z, r: e.r, hold: Math.round(e.hold) })), done: S.extract.done } : null,
        ladder: ladderState()
      }
    };
  }

  /* ---- قائمة اللاعبين (للبوتات/السباون) ---- */
  function roster() {
    return S.players.filter(p => !p.wave).map(p => ({
      id: p.id, name: p.name, team: p.team, human: !!p.human,
      x: p.x, z: p.z, alive: p.alive
    }));
  }

  /* ======================= تنفيذ قواعد الأوضاع (2026) =======================
     كل حاجة هنا بتتنفّذ جوه modes.js نفسه، من غير أي تعديل في main.js.
     لو المشهد مش موجود (اختبار headless) كل دالة بترجع من غير ما تعمل حاجة. */
  function sceneOf() { return (SQ_GAME && SQ_GAME.scene) || null; }
  function camOf() { return (SQ_GAME && SQ_GAME.camera) || null; }
  function playerObj() { return (SQ_GAME && SQ_GAME.P) || null; }
  function botList() { return (SQ_GAME && Array.isArray(SQ_GAME.bots)) ? SQ_GAME.bots : []; }

  function addMesh(mesh) {
    const sc = sceneOf();
    if (!sc || !mesh) return null;
    try { sc.add(mesh); S.fx.meshes.push(mesh); } catch (e) { return null; }
    return mesh;
  }
  function clearFx() {
    for (const m of S.fx.meshes) {
      try { if (m.parent) m.parent.remove(m); } catch (e) {}
      try { if (m.geometry) m.geometry.dispose(); } catch (e) {}
      try { if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } } catch (e) {}
    }
    S.fx.meshes.length = 0;
    S.fx.red = null; S.fx.drop = null; S.fx.redNext = 0; S.fx.dropNext = 0;
    restoreWeather();
  }

  /* ---- 167/168: ليل وعاصفة رملية ---- */
  function fxOverlay() {
    if (typeof document === 'undefined') return null;
    let o = document.getElementById('modes-fx');
    if (!o) {
      o = document.createElement('div');
      o.id = 'modes-fx';
      o.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;transition:background .5s linear';
      try { (document.body || document.documentElement).appendChild(o); } catch (e) { return null; }
    }
    return o;
  }
  function applyWeather(kind) {
    const sc = sceneOf();
    S.fx.weather = kind || null;
    if (!sc) return;
    if (!S.fx.prev) {
      S.fx.prev = {
        fog: sc.fog || null,
        fogDensity: sc.fog && sc.fog.density,
        bgInt: sc.backgroundIntensity,
        sun: SQ_GAME.sun ? SQ_GAME.sun.intensity : null
      };
    }
    try {
      if (!sc.fog && THREE.FogExp2) sc.fog = new THREE.FogExp2(0xbcd6ee, 0.004);
      if (kind === 'night') {
        if (sc.fog) { sc.fog.color.setHex(0x0b1220); sc.fog.density = Math.max(0.008, (S.fx.prev.fogDensity || 0.004) * 1.6); }
        sc.backgroundIntensity = 0.06;
        if (SQ_GAME.sun) SQ_GAME.sun.intensity = 0.18;
      } else if (kind === 'sandstorm') {
        if (sc.fog) { sc.fog.color.setHex(0xc9a06a); sc.fog.density = Math.max(0.02, (S.fx.prev.fogDensity || 0.004) * 5); }
        sc.backgroundIntensity = 0.35;
        if (SQ_GAME.sun) SQ_GAME.sun.intensity = 0.85;
      } else restoreWeather();
      const o = fxOverlay();
      if (o) o.style.background = kind === 'night'
        ? 'radial-gradient(circle at 50% 38%, rgba(10,16,34,.42), rgba(3,6,14,.78))'
        : kind === 'sandstorm' ? 'linear-gradient(180deg, rgba(196,152,96,.55), rgba(168,128,80,.42))'
        : 'transparent';
    } catch (e) {}
  }
  function restoreWeather() {
    const o = (typeof document !== 'undefined') ? document.getElementById('modes-fx') : null;
    if (o) o.style.background = 'transparent';
    const sc = sceneOf(), pv = S.fx.prev;
    if (!sc || !pv) return;
    try {
      if (sc.fog && pv.fogDensity !== undefined && pv.fogDensity !== null) sc.fog.density = pv.fogDensity;
      if (sc.fog && pv.fog && pv.fog.color) sc.fog.color.copy(pv.fog.color);
      if (pv.bgInt !== undefined) sc.backgroundIntensity = pv.bgInt;
      if (SQ_GAME.sun && pv.sun !== null) SQ_GAME.sun.intensity = pv.sun;
    } catch (e) {}
  }

  /* ---- 154: ريد زون ---- */
  function startRedZone() {
    if (!S.cfg || !S.cfg.redZone) return null;
    const half = Math.max(60, S.map.half * 0.6);
    const ang = Math.random() * Math.PI * 2, rad = Math.random() * half;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
    const r = 26;
    const mesh = (typeof THREE !== 'undefined')
      ? new THREE.Mesh(new THREE.CylinderGeometry(r, r, 60, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff2d2d, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }))
      : null;
    if (mesh) { mesh.position.set(x, 30, z); addMesh(mesh); }
    S.fx.red = { x, z, r, until: S.t + 8000, warnUntil: S.t + 5000, mesh, hitAt: 0 };
    emit('red_zone', { x, z, r, warn: 5 });
    return S.fx.red;
  }
  function tickRedZone(ms) {
    if (!S.cfg || !S.cfg.redZone) return;
    if (!S.fx.red) {
      if (!S.fx.redNext) S.fx.redNext = S.t + 22000;
      if (S.t >= S.fx.redNext) { S.fx.redNext = 0; startRedZone(); }
      return;
    }
    const rz = S.fx.red;
    if (rz.mesh) { try { rz.mesh.rotation.y += ms * 0.0004; } catch (e) {} }
    if (S.t >= rz.until) {
      if (rz.mesh) { try { if (rz.mesh.parent) rz.mesh.parent.remove(rz.mesh); } catch (e) {} }
      const i = S.fx.meshes.indexOf(rz.mesh); if (i >= 0) S.fx.meshes.splice(i, 1);
      S.fx.red = null; S.fx.redNext = S.t + 22000;
      emit('red_zone_end', {});
      return;
    }
    if (S.t < rz.warnUntil) return;                 // تحذير قبل الضرب
    if (S.t - rz.hitAt < 1000) return;
    rz.hitAt = S.t;
    const P = playerObj();
    if (P && !P.dead && Math.hypot(P.x - rz.x, P.z - rz.z) < rz.r) {
      try { if (typeof ctx.player === 'object' && ctx.player && typeof ctx.player.damage === 'function') ctx.player.damage(35); } catch (e) {}
    }
    for (const b of botList()) {
      if (!b || !b.m || b.m.visible === false) continue;
      if (Math.hypot(b.m.position.x - rz.x, b.m.position.z - rz.z) < rz.r) { try { b.hp -= 35; } catch (e) {} }
    }
    emit('red_zone_hit', { x: rz.x, z: rz.z });
  }

  /* ---- 155/156: أردروب وفلير ---- */
  function dropAirdrop(force) {
    if (!S.cfg) return null;
    if (!S.cfg.airdrop && !force) return null;
    if (S.fx.drop) return S.fx.drop;
    const half = Math.max(40, S.map.half * 0.4);
    const ang = Math.random() * Math.PI * 2, rad = Math.random() * half;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
    let mesh = null;
    if (typeof THREE !== 'undefined') {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.4),
        new THREE.MeshLambertMaterial({ color: 0xc0392b }));
      mesh.position.set(x, 1.1, z);
      addMesh(mesh);
      const smoke = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 9, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff5b4a, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
      smoke.position.set(x, 5, z);
      addMesh(smoke);
      S.fx.dropSmoke = smoke;
    }
    S.fx.drop = { x, z, mesh, taken: false, lockedUntil: S.t + CRATE_LOCK_MS, legendary: true };   // 307
    emit('airdrop', { x, z });
    return S.fx.drop;
  }
  /* 156: فلير بيطلب أردروب — مرة واحدة في الماتش، والأردروب بينزل بعد ٣ ثواني */
  function flare() {
    if (!S.cfg) return null;
    if (S.fx.flareUsed) return null;
    S.fx.flareUsed = true;
    S.fx.flareT = 3000;
    emit('flare', { at: S.t });
    try { if (ctx.hud && ctx.hud.toast) ctx.hud.toast('الفلير اتشعل — الأردروب جاي'); } catch (e) {}
    return { delay: 3000 };
  }

  /* 307: صندوق السلاح الخارق مقفول ٢٥ ثانية بعد ما ينزل، وبعدها بيتفتح */
  const CRATE_LOCK_MS = 25000;
  function openCrate() {
    const d = S.fx.drop;
    if (!d) return 'none';
    if (!d.taken && d.lockedUntil && S.t < d.lockedUntil) return 'locked';
    d.taken = true;
    emit('crate_open', { x: d.x, z: d.z, legendary: true });
    return 'open';
  }

  function tickAirdrop(ms) {
    if (!S.cfg) return;
    if (S.fx.flareT > 0) {
      S.fx.flareT -= ms;
      if (S.fx.flareT <= 0) { S.fx.flareT = 0; try { dropAirdrop(true); } catch (e) {} }
    }
    if (!S.cfg.airdrop && !S.fx.flareUsed) return;
    if (!S.fx.drop) {
      if (!S.fx.dropNext) S.fx.dropNext = S.t + 45000;
      if (S.t >= S.fx.dropNext) { S.fx.dropNext = 0; dropAirdrop(); }
      return;
    }
    const d = S.fx.drop;
    if (S.fx.dropSmoke) { try { S.fx.dropSmoke.rotation.y += ms * 0.0006; } catch (e) {} }
    if (d.taken) return;
    const P = playerObj();
    if (P && !P.dead && Math.hypot(P.x - d.x, P.z - d.z) < 2.6) {
      d.taken = true;
      try {
        const T = (typeof window !== 'undefined') ? window.__T : null;
        if (T && T.giveAmmo) { T.giveAmmo('5.56', 60); T.giveAmmo('7.62', 60); }
        if (P) P.hp = Math.min(100, Math.max(P.hp, 100));
      } catch (e) {}
      emit('airdrop_taken', { x: d.x, z: d.z });
    }
  }

  /* ---- 170: الهاردكور (ضرر مضاعف) — بيتحسب على الإصابة اللي جاية من اللعبة ---- */
  let hardcoreArmed = false;
  function armHardcore() {
    if (hardcoreArmed) return;
    hardcoreArmed = true;
    try {
      busOn(BUS_EV.PLAYER_HIT, (d) => {
        if (!S.cfg || !S.cfg.hardcore || S.phase !== 'live') return;
        const P = playerObj();
        if (!P || P.dead || P.hp <= 0) return;
        try { P.hp = Math.max(0, P.hp - num(d && d.damage, 0)); } catch (e) {}
      });
    } catch (e) {}
  }

  /* ---- 531/532/339: الجولات ---- */
  function startRounds(cfg) {
    if (!cfg.rounds) { S.rounds = null; return null; }
    S.rounds = { total: cfg.rounds, cur: 1, wins: {}, need: Math.floor(cfg.rounds / 2) + 1,
      minutes: cfg.roundMinutes || cfg.timeMinutes || 3 };
    S.timeLeft = S.rounds.minutes * 60000;
    return S.rounds;
  }
  function roundWinner() {
    let best = null;
    for (const tm of S.teams) {
      if (!best || tm.score > best.score) best = tm;
    }
    return best ? best.id : null;
  }
  function endRound(winnerId) {
    const R = S.rounds;
    if (!R || S.phase !== 'live') return;
    const w = (winnerId === undefined || winnerId === null) ? roundWinner() : winnerId;
    if (w !== null && w !== undefined) R.wins[w] = (R.wins[w] || 0) + 1;
    emit('round_end', { round: R.cur, winner: w, wins: Object.assign({}, R.wins) });
    const champ = Object.keys(R.wins).find(k => R.wins[k] >= R.need);
    if (champ !== undefined) { endMatch(parseInt(champ, 10), 'rounds'); return; }
    R.cur++;
    // جولة جديدة: كل اللاعبين بيرجعوا لمكان البداية
    for (const p of S.players) {
      if (p.wave) continue;
      const sp = spawnPoint(p.team, S.players.indexOf(p));
      p.alive = true; p.x = sp.x; p.z = sp.z; p.respawnAt = 0;
    }
    for (const tm of S.teams) { tm.score = 0; }
    S.timeLeft = R.minutes * 60000;
    const P = playerObj();
    if (P) { try { P.dead = 0; P.hp = 100; P.x = spawnPoint(0, 0).x; P.z = spawnPoint(0, 0).z; } catch (e) {} }
    emit('round_start', { round: R.cur, total: R.total });
  }
  function tickRounds(ms) {
    if (!S.rounds || S.phase !== 'live') return;
    const alive = S.players.filter(p => p.alive && !p.wave);
    const teamsAlive = new Set(alive.map(p => p.team));
    if (teamsAlive.size <= 1 && S.players.filter(p => !p.wave).length > 1) { endRound(); return; }
    if (S.timeLeft <= 0) endRound();
  }

  /* ---- 325: وضع القنبلة ---- */
  function buildBomb() {
    const sites = S.map.flags.length >= 2 ? S.map.flags.slice(0, 2) : [
      { id: 'site_a', label: 'أ', x: -40, z: 0, r: 10 },
      { id: 'site_b', label: 'ب', x: 40, z: 0, r: 10 }
    ];
    S.bomb = { sites, site: 0, planted: false, plant: 0, fuse: 0, defuse: 0, exploded: null, owner: 0 };
    return S.bomb;
  }
  function tickBomb(ms) {
    const B = S.bomb, P = playerObj();
    if (!B || !P) return;
    const site = B.sites[B.site];
    if (!site) return;
    const d = Math.hypot(P.x - site.x, P.z - site.z);
    if (!B.planted) {
      if (d <= site.r) {
        B.plant += ms;
        if (B.plant >= 4000) { B.planted = true; B.fuse = 40000; emit('bomb_planted', { x: site.x, z: site.z }); }
      } else B.plant = 0;
      return;
    }
    B.fuse -= ms;
    if (d <= site.r) {
      B.defuse += ms;
      if (B.defuse >= 6000) { B.planted = false; B.exploded = null; B.defuse = 0; B.fuse = 0; emit('bomb_defused', {}); endRound(0); }
    } else B.defuse = 0;
    if (B.fuse <= 0) { B.exploded = 1; emit('bomb_exploded', {}); B.exploded = null; endRound(1); B.planted = false; B.fuse = 0; }
  }

  /* ---- 328: العلم ---- */
  function buildCtf() {
    const a = spawnPoint(0, 0), b = spawnPoint(1, 0);
    S.ctf = { a: { x: a.x, z: a.z }, b: { x: b.x, z: b.z }, carried: 0, by: null, scores: [0, 0] };
    return S.ctf;
  }
  function tickCtf(ms) {
    const C = S.ctf, P = playerObj();
    if (!C || !P || P.dead) return;
    if (!C.carried) {
      if (Math.hypot(P.x - C.b.x, P.z - C.b.z) < 3) { C.carried = 1; emit('flag_taken', { team: 0 }); }
      return;
    }
    if (Math.hypot(P.x - C.a.x, P.z - C.a.z) < 3) {
      C.carried = 0; C.scores[0]++;
      const tm = team(0); if (tm) tm.score = C.scores[0];
      emit('flag_scored', { team: 0, score: C.scores[0] });
    }
  }

  /* ---- شاشة اختيار الأوضاع (كل الأوضاع في مكان واحد) ---- */
  /* ---- تدفق البداية: لوبي ← اختيار الوضع ← بدء ← طيارة ----
     كل الشاشات جوّه الملف ده (مفيش لمس menu.js)، وخطوة الطيارة بتنادي descent لو موجود. */
  /* سويتش «بوتات» في الإعدادات: مقفول = صفر، مفتوح = ٧ (افتراضي الساحة) */
  function botsFromSettings() {
    try {
      const st = (typeof window !== 'undefined' && window.__SETTINGS && window.__SETTINGS.getSettings) ? window.__SETTINGS.getSettings() : null;
      if (st && st.bots) return (MODES['arena'] && MODES['arena'].bots) || 7;
    } catch (e) {}
    return 0;
  }
  const FLOW = { open: false, step: 1, mode: 'arena', faction: 'green', mapId: 'map_arena_saqr', count: 2, time: 30, mic: true, character: 0, teams: null, respawn: null, tickets: 3, started: false, last: null, bots: botsFromSettings(), botsSide: 'both' };
  /* ترجمة مفاتيح القوانين — الشاشة كانت بتعرض rules_mode بالحرف */
  const RULE_LABELS = {
    rules_mode: 'الوضع', rules_time: 'الوقت', rules_rounds: 'الجولات', rules_revive: 'الإحياء',
    rules_players: 'اللاعبين', rules_zone: 'الدايرة', rules_weapon: 'السلاح', rules_weather: 'الجو',
    rules_hardcore: 'هاردكور', rules_respawn: 'الرجوع', rules_score: 'حد النقاط', rules_bots: 'البوتات',
    rules_class: 'الفئة', rules_ff: 'إصابة الزميل', rules_rounds_time: 'وقت الجولة'
  };
  const FACTIONS = [{ id: 'green', name: 'الأخضر' }, { id: 'red', name: 'الأحمر' }];

  /* طلب علي ٨:٠٢: ٣ خرايط تختار منها قبل الماتش — الكارت بيرسم نفسه من ملف الخريطة نفسه
     (مباني + نخل + نقاط فريق أ/ب)، مش صورة ثابتة. الأساسية روم المستودع. */
  /* علي ٨:٣٨: خريطتين — وادي وساحل — بمصغرة حقيقية ٢٩٢×٢٩٢ مقصوصة (من وكيل الخرايط). */
  /* علي ٨:٥٣: خريطتين بس في الشاشة — «الساحة» (٦٥×٦٥ مسوّرة) و«واو» (٢٠٠×٢٠٠، كانت اسمها ساحل). */
  const MAP_CHOICES = [
    /* ١٠:٤٦ — ساحة الصقر هي الخريطة الأساسية. المصغرة لسه عند وكيل الخرايط،
       فالسطر بيشاور على assets/maps/minimap-arena_saqr.png والكارت بيظهر بالاسم لو الملف مش موجود. */
    { id: 'map_arena_saqr', name: 'ساحة الصقر', variant: 1 },
    { id: 'map_arena_saha', name: 'الساحة', img: 'assets/maps/minimap-arena.png', variant: 1 },
    { id: 'map_classic_falcon', name: 'واو', img: 'assets/maps/minimap-waw.png', variant: 1 },
  ];
  /* الخريطة التالتة (وادي) — الكود موجود ومستخبي، مش بيتعرض في الشاشة */
  /* المصغرة بتتقرا بالاسم من www/assets/maps/ — تبديل صورة = تبديل ملف، مفيش كود */
  function mapThumb(mc) { return mc.img || ('assets/maps/minimap-' + String(mc.id).replace(/^map_/, '') + '.png'); }
  const MAP_HIDDEN = [
    { id: 'map_valley', name: 'وادي', img: 'assets/maps/minimap-valley.png', variant: 3 },
  ];
  /* حجم الفريق (١ / ٢ / ٤ لكل ناحية) — أيقونات نقط */
  const TEAM_SIZES = [
    { n: 1, limit: 10 },
    { n: 2, limit: 15 },
    { n: 4, limit: 25 },
  ];
  /* أيقونات الأوضاع — مرسومة، مش إيموجي */
  const MODE_ICON = {
    classic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke="#ffd93d" stroke-width="2"/><circle cx="12" cy="12" r="2.2" fill="#ffd93d"/></svg>',
    arena: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#ffd93d" stroke-width="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="#ffd93d" stroke-width="2"/></svg>',
    training: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#ffd93d" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#ffd93d" stroke-width="2"/><circle cx="12" cy="12" r="1.3" fill="#ffd93d"/></svg>',
  };
  function teamSizeIcon(cfg, on, onPick) {
    const card = document.createElement('div');
    card.style.cssText = 'flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:5px 2px;border-radius:10px;min-height:48px;box-sizing:border-box;border:1px solid ' +
      (on ? '#ffd93d' : '#ffffff26') + ';background:' + (on ? '#ffffff1f' : '#ffffff0d');
    const col = (n, color) => {
      const c = document.createElement('div');
      c.style.cssText = 'display:flex;flex-direction:column;gap:3px;align-items:center';
      for (let i = 0; i < n; i++) {
        const d = document.createElement('div');
        d.style.cssText = 'width:7px;height:7px;border-radius:50%;background:' + color;
        c.appendChild(d);
      }
      return c;
    };
    card.appendChild(col(cfg.n, '#4fd06a'));
    const num = document.createElement('div');
    num.textContent = AD(cfg.n) + '×' + AD(cfg.n);
    num.style.cssText = 'font:800 11px Cairo,sans-serif;color:' + (on ? '#ffd93d' : '#cfcfcf');
    card.appendChild(num);
    if (typeof onPick === 'function') card.addEventListener('pointerdown', onPick);
    return card;
  }

  /* فريق أ / فريق ب — دروع أيقونات + عدّاد لكل فريق + / − (علي ٩:٤٩: كل لاعب يختار فريقه، و٢ ضد ٣ مسموح) */
  function teamSplit() {
    const total = clamp(num(FLOW.count, 2), 1, 10);
    let g = FLOW.teams && FLOW.teams.green, r = FLOW.teams && FLOW.teams.red;
    if (g == null || r == null || g + r !== total) {
      /* fallback أوتوماتيك: نص/نص والفرد للفريق اللي أنا فيه */
      const half = Math.floor(total / 2);
      g = half; r = total - half;
      if (FLOW.faction === 'red') { const t = g; g = r; r = t; }
      if (total <= 1) { g = FLOW.faction === 'green' ? 1 : 0; r = total - g; }
    }
    return { green: Math.max(0, g), red: Math.max(0, r), total };
  }
  function setSplit(g, r) {
    const total = clamp(num(FLOW.count, 2), 1, 10);
    g = clamp(g, 0, total); r = clamp(r, 0, total);
    if (g + r !== total) r = total - g;
    if (r < 0) { r = 0; g = total; }
    FLOW.teams = { green: g, red: r };
  }
  function teamIcons(onPick) {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px';
    const sp = teamSplit();
    for (const f of FACTIONS) {
      const on = FLOW.faction === f.id;
      const b = document.createElement('div');
      b.setAttribute('data-team', f.id);
      b.style.cssText = 'flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:4px 6px;border-radius:12px;border:1px solid ' +
        (on ? '#ffd93d' : '#ffffff2a') + ';background:' + (on ? '#ffffff1f' : '#ffffff0d');
      const col = f.id === 'green' ? '#2f6b3a' : '#6b2f2f';
      const letter = f.id === 'green' ? 'A' : 'B';
      const shield = document.createElement('div');
      shield.innerHTML = '<svg width="26" height="30" viewBox="0 0 34 38" aria-hidden="true">' +
        '<path d="M17 2 31 7v13c0 9-6 14-14 17C9 34 3 29 3 20V7z" fill="' + col + '" stroke="' + (on ? '#ffd93d' : '#00000066') + '" stroke-width="2"/>' +
        '<text x="17" y="25" text-anchor="middle" font-family="Cairo,sans-serif" font-size="16" font-weight="800" fill="#ffffff">' + letter + '</text></svg>';
      shield.style.cssText = 'display:flex;line-height:0';
      const numEl = document.createElement('div');
      numEl.setAttribute('data-team-count', f.id);
      numEl.textContent = AD(f.id === 'green' ? sp.green : sp.red);
      /* العدّاد جوه دايرة (badge) — يتقرأ في لمحة (علي ٩:٥٥) */
      numEl.style.cssText = 'width:30px;height:30px;line-height:30px;text-align:center;border-radius:50%;font:800 17px Cairo,sans-serif;' +
        'color:' + (on ? '#111' : '#ffffff') + ';background:' + (on ? '#ffd93d' : '#00000077') + ';border:1px solid ' + (on ? '#ffd93d' : '#ffffff44');
      const mk = (t, d) => {
        const e = document.createElement('div');
        e.setAttribute('data-team-step', f.id + d);
        e.textContent = t;
        e.style.cssText = 'width:24px;height:24px;line-height:24px;text-align:center;border-radius:7px;background:#ffffff1f;border:1px solid #ffffff33;font:800 14px Cairo,sans-serif';
        e.addEventListener('pointerdown', (ev) => {
          ev.stopPropagation();
          const c = teamSplit();
          const cur = f.id === 'green' ? c.green : c.red;
          const nv = cur + d;
          if (nv < 0) return;
          /* ممنوع فريق يفضل صفر ولسه فيه لاعبين تانيين (وإلا التقسيم بيرجع أوتوماتيك من غير ما اللاعب يحس) */
          if (c.total > 1 && (f.id === 'green' ? c.total - nv : c.total - nv) < 1) return;
          if (f.id === 'green') setSplit(nv, c.total - nv); else setSplit(c.total - nv, nv);
          if (typeof onPick === 'function') onPick();
        });
        return e;
      };
      b.appendChild(shield); b.appendChild(numEl); b.appendChild(mk('−', -1)); b.appendChild(mk('+', 1));
      b.addEventListener('pointerdown', () => { FLOW.faction = f.id; if (typeof onPick === 'function') onPick(); });
      row.appendChild(b);
    }
    return row;
  }

  function flowState() {
    let roster = [];
    try { roster = SQUAD_API ? SQUAD_API.squad() : []; } catch (e) { roster = []; }
    return {
      open: FLOW.open, step: FLOW.step, mode: FLOW.mode, faction: FLOW.faction,
      teams: teamSplit(), respawn: FLOW.respawn || (FLOW.mode === 'classic' ? 'none' : 'infinite'), tickets: clamp(num(FLOW.tickets, 3), 1, 10),
      bots: num(FLOW.bots, 0), botsSide: FLOW.botsSide, mapSize: FLOW.mapSize || 'auto', botsPlan: botPlan({ botCount: FLOW.bots, botSide: FLOW.botsSide, playerCount: Math.max(1, (FLOW.roster || []).length || 1) }),
      started: FLOW.started, last: FLOW.last, modes: MODE_ORDER.slice(), roster
    };
  }

  /* «الأصدقاء»: آخر لعيبة لعبت معاهم — محلي فقط، مفيش سيرفر ومفيش إشعارات */
  const FRIENDS_KEY = 'maydan_modes_v1';
  function friendsLoad() {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(FRIENDS_KEY);
      const o = raw ? JSON.parse(raw) : null;
      return Array.isArray(o && o.recents) ? o.recents : [];
    } catch (e) { return []; }
  }
  function friendsSave(list) {
    try { if (typeof localStorage !== 'undefined') localStorage.setItem(FRIENDS_KEY, JSON.stringify({ recents: (list || []).slice(0, 20) })); } catch (e) {}
    return friendsLoad();
  }
  function friendsRemember(names, when) {
    const list = friendsLoad();
    const t = num(when, Date.now());
    for (const nm of (names || [])) {
      const name = String(nm || '').trim();
      if (!name || name === 'أنت') continue;
      const i = list.findIndex(p => p && p.name === name);
      if (i >= 0) { list[i].last = t; list[i].matches = num(list[i].matches, 0) + 1; }
      else list.push({ name, last: t, matches: 1 });
    }
    list.sort((a, b) => num(b && b.last, 0) - num(a && a.last, 0));
    return friendsSave(list);
  }
  function friendsForget(name) {
    const n = String(name || '');
    return friendsSave(friendsLoad().filter(p => p && p.name !== n));
  }

  /* ---- لوبي انتظار قبل النزول: عدّاد + أسماء + حدث lobby_ready ---- */
  const LOBBY = { on: false, left: 0, secs: 15, done: false, box: null, cd: null, list: null };

  function lobbyStep(left, ms) {
    const l = Math.max(0, num(left, 0) - Math.max(0, num(ms, 0)));
    return { left: l, done: l <= 0 };
  }

  function lobbyNames() {
    const rs = (flowState().roster || []).map(p => p.name || p.id || '').filter(Boolean);
    return rs.length ? rs : ['أنت'];
  }

  function lobbyOpen() {
    if (typeof document === 'undefined') return null;
    let box = document.getElementById('modes-lobby');
    if (!box) {
      box = document.createElement('div');
      box.id = 'modes-lobby';
      box.style.cssText = 'position:fixed;inset:0;z-index:99998;' +
        'display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:64px;gap:8px;direction:rtl;background:transparent;' +
        'font-family:Cairo,sans-serif;color:#fff;pointer-events:none';
      const ttl = document.createElement('div');
      ttl.textContent = 'في انتظار اللاعبين';
      ttl.style.cssText = 'font-size:16px;opacity:.9;text-shadow:0 2px 8px #000';
      const cd = document.createElement('div');
      cd.style.cssText = 'font-size:52px;font-weight:800;color:#d8b45a;text-shadow:0 4px 18px #000,0 0 22px #000';
      const list = document.createElement('div');
      list.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;max-width:70%;justify-content:center;font-size:13px;opacity:.9';
      box.appendChild(ttl); box.appendChild(cd); box.appendChild(list);
      (document.body || document.documentElement).appendChild(box);
      LOBBY.cd = cd; LOBBY.list = list;
    }
    box.style.display = 'flex';
    LOBBY.box = box;
    if (LOBBY.list) {
      LOBBY.list.textContent = '';
      for (const n of lobbyNames()) {
        const c = document.createElement('div');
        c.textContent = n;
        c.style.cssText = 'padding:4px 10px;border-radius:9px;background:#ffffff14';
        LOBBY.list.appendChild(c);
      }
    }
    return box;
  }

  function lobbyClose() { if (LOBBY.box) LOBBY.box.style.display = 'none'; }

  function lobbyStart(secs) {
    const sc = num(secs, 15);
    LOBBY.secs = sc; LOBBY.left = Math.max(0, sc) * 1000; LOBBY.done = sc <= 0; LOBBY.on = sc > 0;
    if (!LOBBY.on) return false;
    lobbyOpen();
    if (S.phase === 'countdown' || S.phase === 'live') S.phase = 'lobby';
    try { emit('lobby_wait', { seconds: sc, count: lobbyNames().length }); } catch (e) {}
    return true;
  }

  function lobbyTick(ms) {
    if (!LOBBY.on) return false;
    const r = lobbyStep(LOBBY.left, ms);
    LOBBY.left = r.left;
    if (LOBBY.cd) LOBBY.cd.textContent = AD(Math.max(1, Math.ceil(LOBBY.left / 1000)));
    if (!r.done) return false;
    LOBBY.on = false; LOBBY.done = true;
    lobbyClose();
    /* consumed by: economy (__ECO.playEmoteOn) + main.js */
    try { emit('modes_lobby_ready', { count: lobbyNames().length }); } catch (e) {}
    /* رقصة اللوبي: دالة فريق الاقتصاد لو موجودة */
    try {
      const E = (typeof window !== 'undefined') ? window.__ECO : null;
      if (E && typeof E.playEmoteOn === 'function') { for (const b of botList()) { if (b && b.m) E.playEmoteOn(b.m); } }
    } catch (e) {}
    return true;
  }

  function flowPlane() {
    let plane = 'no-descent';
    try {
      const D = (typeof window !== 'undefined') ? window.__DESC : null;
      let r = null;
      if (D && typeof D.start === 'function') { D.start({ mode: FLOW.mode, faction: FLOW.faction, seed: S.seed }); r = true; }
      else r = descent.start({ mode: FLOW.mode, faction: FLOW.faction, seed: S.seed });
      plane = (r === false) ? 'no-ctx' : 'descent';
    } catch (e) { plane = 'descent-error'; }
    return plane;
  }

  function flowStart() {
    /* «تدريب» = الساحة بوضع حر (علي ٨:٥٣) — الخريطة بتتفرض، الاختيار بيتحفظ لغيره */
    const trainMode = FLOW.mode === 'training';
    const mapId = trainMode ? MAP_CHOICES[0].id : (FLOW.mapId || MAP_CHOICES[0].id);
    const mcSel = MAP_CHOICES.concat(MAP_HIDDEN).filter(m => m.id === mapId)[0] || MAP_CHOICES[0];
    const variantN = mcSel.variant || 1;
    let charN = 0;
    try { charN = charselect.selectedIndex() | 0; } catch (e) { charN = 0; }
    /* عدد اللاعبين ١–١٠ (٨:٤٨) + الوقت ١٥/٣٠/٤٥ */
    const total = clamp(num(FLOW.count, 2), 1, 10);
    /* الفريقين: اللي اللاعب ظبطه بنفسه (٢ ضد ٣ مسموح)، ولو صفر في ناحية → رجوع للأوتوماتيك */
    const sp = teamSplit();
    const counts = (total <= 1) ? [1]
      : (sp.green > 0 && sp.red > 0) ? [sp.green, sp.red]
      : [Math.ceil(total / 2), Math.floor(total / 2)];
    /* الإحياء: مفيش / ٣ أرواح (= tickets) / بلا نهاية */
    const rspSel = FLOW.respawn || (FLOW.mode === 'classic' ? 'none' : 'infinite');
    const respawnCfg = rspSel === 'lives3' ? 'tickets' : rspSel;
    const ticketsN = clamp(num(FLOW.tickets, 3), 1, 10);
    const limit = total <= 2 ? 10 : total <= 4 ? 15 : 25;
    const mins = clamp(num(FLOW.time, 30), 5, 60);
    const rosterN = (flowState().roster || []).length || 0;
    /* البوتات اتلغت (علي ٨:٣٨): الماتش بيبدأ من غير ولا بوت */
    const cfg = { mode: FLOW.mode, playerCount: total, teamCounts: counts, scoreLimit: limit, timeMinutes: mins,
      countdown: 3, faction: FLOW.faction, spawnSwap: false,
      botCount: 0, botSide: 'vs', mapSize: trainMode ? 'small' : (FLOW.mapSize || 'auto'), map: mapId,
      variant: variantN, character: charN,
      respawn: respawnCfg, tickets: respawnCfg === 'tickets' ? ticketsN : 0 };
    let st = null;
    try { st = start(cfg); } catch (e) { st = null; }
    /* الخريطة المختارة لازم تتحمّل في العالم فعلاً — main.js بيسمع menu_start وبيعمل loadMap(id).
       // consumed by: src/main.js on('menu_start') → startMatch → loadMap + modes.setMap */
    const MENU_MODE_ID = { classic: 'mode_classic', arena: 'mode_arena', training: 'mode_training' };
    /* variant: رقم نسخة الخريطة عند وكيل الخرايط (١ = الساحة · ٣ = وادي · ٤ = واو/ساحل)
       // consumed by: src/main.js startMatch → NEXT_VARIANT → window.__MAP_VARIANT → applyMapScale
       character: رقم الشخصية من charselect — // consumed by: src/main.js selectedIndex() */
    try { emit('menu_start', { map: mapId, mode: MENU_MODE_ID[FLOW.mode] || 'mode_classic', bots: 0, botSide: 'vs', relation: 'vs', players: total, variant: variantN, character: charN }); } catch (e) {}
    /* main.js بعد ما يحمّل الخريطة بيندا modes.start بإعداداته هو (بلا teamCounts/scoreLimit)،
       فبنرجّع إعدادات الفريق بعد التحميل — بس لو إعداداتنا اتلغت فعلاً ولسه في اللوبي. */
    try {
      let tries = 0;
      const iv = setInterval(() => {
        tries++;
        const cur = S.cfg || {};
        const done = String(cur.map || '') === mapId && Array.isArray(cur.teamCounts);
        if (done || tries > 16) { clearInterval(iv); return; }
        if (!FLOW.started) { clearInterval(iv); return; }
        try { start(cfg); } catch (e) {}
      }, 500);
    } catch (e) {}
    FLOW.started = true;
    try { friendsRemember(lobbyNames()); } catch (e) {}
    /* شاشة التحميل: قايمة السكواد + نصيحة الوضع */
    try {
      const rs = (flowState().roster || []).map((p, i) => ({ name: p.name || ('لاعب ' + AD(i + 1)), color: SQ_COLORS[i % SQ_COLORS.length], char: p.char || '', you: i === 0 }));
      if (rs.length) loadingscreen.setSquad(rs);
      const def = MODES[FLOW.mode];
      if (def && def.desc) loadingscreen.setTip(def.desc);
    } catch (e) {}
    const lobbySecs = num(S.cfg && S.cfg.lobbySeconds, 15);
    if (lobbyStart(lobbySecs)) {
      FLOW.last = { mode: FLOW.mode, faction: FLOW.faction, plane: 'lobby', started: !!st };
      return FLOW.last;
    }
    const plane = flowPlane();
    FLOW.last = { mode: FLOW.mode, faction: FLOW.faction, plane, started: !!st };
    if (plane !== 'descent') { try { emit('flow_no_descent', FLOW.last); } catch (e) {} }
    return FLOW.last;
  }

  function flow(open) {
    if (typeof document === 'undefined') return null;
    /* اللوبي ٣D الأول — زر «اختيار الوضع» بيعديه بـLOBBY.skip */
    if (open === true && !(typeof LOBBY3D !== 'undefined' && LOBBY3D.skip)) { try { lobbyShow(); } catch (e) {} return null; }
    if (typeof LOBBY3D !== 'undefined') LOBBY3D.skip = false;
    let panel = document.getElementById('modes-flow');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'modes-flow';
      panel.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0d0f14;backdrop-filter:blur(6px);display:none;' +
        'flex-direction:column;gap:10px;padding:16px;overflow:auto;direction:rtl;font-family:Cairo,sans-serif;color:#fff';
      (document.body || document.documentElement).appendChild(panel);
    }
    /* الإعدادات المتقدمة (بوتات/لوحات أسماء/جنودك/القوانين) — بتترسم بس لما اللاعب يفتحها،
       عشان شاشة اختيار الوضع تفضل بسيطة زي سبيشال فورسز ٢ (قرار علي ٥:٠٤). */
    const renderAdvanced = (panel) => {
        const grid = document.createElement('div');
        grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px';
        for (const id of MODE_ORDER) {
          const def = MODES[id];
          const b = document.createElement('div');
          b.style.cssText = 'padding:10px;border-radius:12px;background:' + (FLOW.mode === id ? '#3a3320' : '#ffffff12') +
            ';border:1px solid ' + (FLOW.mode === id ? '#d8b45a' : '#ffffff2a');
          const t1 = document.createElement('div');
          t1.textContent = def.name;
          t1.style.cssText = 'font-size:14px;font-weight:700';
          const t2 = document.createElement('div');
          t2.textContent = def.short;
          t2.style.cssText = 'font-size:11px;opacity:.7';
          b.appendChild(t1); b.appendChild(t2);
          b.addEventListener('pointerdown', () => { FLOW.mode = id; const dm = MODES[id] && MODES[id].bots; if (dm != null) FLOW.bots = dm; paint(); });
          grid.appendChild(b);
        }
        panel.appendChild(grid);
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:8px;margin-top:auto';
        const back = document.createElement('div');
        back.textContent = 'رجوع';
        back.style.cssText = 'flex:1;text-align:center;padding:12px;border-radius:12px;background:#ffffff18';
        back.addEventListener('pointerdown', () => { FLOW.step = 1; paint(); });
        const next = document.createElement('div');
        next.textContent = 'التالي: البدء';
        next.style.cssText = 'flex:2;text-align:center;padding:12px;border-radius:12px;background:#d8b45a;color:#111;font-weight:700';
        next.addEventListener('pointerdown', () => { FLOW.step = 3; paint(); });
        row.appendChild(back); row.appendChild(next);
        panel.appendChild(row);
      }
      {
        const box = document.createElement('div');
        box.style.cssText = 'display:flex;flex-direction:column;gap:6px;font-size:13px;opacity:.9';
        /* 546: قوانين الوضع قبل ما تبدأ */
        try {
          const rl = rulesLines({ mode: FLOW.mode });
          if (rl && rl.length) {
            const rbox = document.createElement('div');
            rbox.style.cssText = 'display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:10px;background:#ffffff10;margin-bottom:6px';
            for (const l of rl) {
              const row = document.createElement('div');
              row.style.cssText = 'display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;line-height:1.5';
              const k = document.createElement('div'); k.textContent = RULE_LABELS[l.k] || l.k;
              const v = document.createElement('div'); v.textContent = l.v; v.style.cssText = 'opacity:.85;text-align:left;margin-inline-start:auto';
              row.appendChild(k); row.appendChild(v);
              rbox.appendChild(row);
            }
            box.appendChild(rbox);
          }
        } catch (e) {}
        /* إعداد البوتات: ٠–٢٠ والجهة */
        try {
          const bp = botPlan({ botCount: FLOW.bots, botSide: FLOW.botsSide, playerCount: Math.max(1, (flowState().roster || []).length || 1) });
          const brow = document.createElement('div');
          brow.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#ffffff10;font-size:13px';
          const grp = document.createElement('div');
          grp.style.cssText = 'display:flex;align-items:center;gap:0;border-radius:10px;overflow:hidden;border:1px solid #ffffff2a';
          const lab = document.createElement('div');
          lab.textContent = 'البوتات: ' + AD(bp.count) + (bp.me && bp.vs ? ' (معاك ' + AD(bp.me) + ' · ضدك ' + AD(bp.vs) + ')' : '');
          lab.style.cssText = 'margin-inline-end:auto';
          const mk = (txt, fn) => {
            const d = document.createElement('div');
            d.textContent = txt;
            d.style.cssText = 'padding:4px 14px;background:#ffffff22;font-weight:700;border-inline-start:1px solid #ffffff2a';
            d.addEventListener('pointerdown', fn);
            return d;
          };
          const minus = mk('−', () => { FLOW.bots = Math.max(MIN_BOTS, num(FLOW.bots, 0) - 1); paint(); });   // ٢–٢٠ (قرار ٣:٤٨)
          const plus = mk('+', () => { FLOW.bots = Math.min(MAX_BOTS, num(FLOW.bots, 0) + 1); paint(); });
          const side = document.createElement('div');
          side.textContent = FLOW.botsSide === 'me' ? 'معايا' : FLOW.botsSide === 'both' ? 'الاتنين' : 'ضدي';
          side.style.cssText = 'padding:4px 14px;background:#d8b45a;color:#111;font-weight:700';
          side.addEventListener('pointerdown', () => { FLOW.botsSide = FLOW.botsSide === 'vs' ? 'me' : FLOW.botsSide === 'me' ? 'both' : 'vs'; paint(); });
          grp.appendChild(minus); grp.appendChild(plus); grp.appendChild(side);
          brow.appendChild(lab); brow.appendChild(grp);
          /* البوتات اتلغت (علي ٨:٣٨) — الصف مش بيتحط في الشاشة، والكود سايب زي ما هو */
          void brow;
          /* لوحات الأسماء: الفريق فقط / الفريق والعدو / مفيش */
          try {
            const nrow = document.createElement('div');
            nrow.style.cssText = 'display:flex;align-items:center;gap:6px;padding:8px 10px;border-radius:10px;background:#ffffff10;font-size:13px';
            const nlab = document.createElement('div');
            nlab.textContent = 'لوحات الأسماء';
            nlab.style.cssText = 'margin-inline-end:auto';
            nrow.appendChild(nlab);
            [['team', 'الفريق فقط'], ['all', 'الفريق والعدو'], ['none', 'مفيش']].forEach(([id, txt]) => {
              const chip = document.createElement('div');
              chip.textContent = txt;
              chip.dataset.nt = id;
              const on = NAMETAGS.mode === id;
              chip.style.cssText = 'padding:4px 10px;border-radius:8px;border:1px solid #ffffff2a;' +
                (on ? 'background:#d8b45a;color:#111;font-weight:700' : 'background:#ffffff18');
              chip.addEventListener('pointerdown', () => { NAMETAGS.mode = id; paint(); });
              nrow.appendChild(chip);
            });
            box.appendChild(nrow);
          } catch (e) {}
          /* تعديل أسماء وأشكال الجنود (طلب علي ٤:٢٨) */
          try {
            const list = document.createElement('div');
            list.style.cssText = 'display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:10px;background:#ffffff10;font-size:13px';
            const head = document.createElement('div');
            head.textContent = 'جنودك: الاسم والشكل';
            head.style.cssText = 'font-weight:700;opacity:.85';
            list.appendChild(head);
            const varCount = Math.max(20, (function () { try { return (character.variants() || []).length; } catch (e) { return 0; } })());
            botLook(3).forEach((b, i) => {
              const row = document.createElement('div');
              row.style.cssText = 'display:flex;align-items:center;gap:6px';
              const inp = document.createElement('input');
              inp.value = b.name;
              inp.maxLength = 14;
              inp.placeholder = 'اسم الجندي';
              inp.style.cssText = 'flex:1;min-width:0;padding:6px 8px;border-radius:8px;border:1px solid #ffffff2a;background:#00000040;color:#fff;font:600 13px Cairo,sans-serif';
              const commit = () => { setBotName(b.key, inp.value); };
              inp.addEventListener('change', commit);
              inp.addEventListener('blur', commit);
              const vb = document.createElement('div');
              const cur = BOT_CUSTOM.variants[b.key];
              vb.textContent = 'الشكل: ' + AD(((cur == null ? i : cur) % varCount) + 1);
              vb.style.cssText = 'padding:6px 10px;border-radius:8px;background:#d8b45a;color:#111;font-weight:700;white-space:nowrap';
              vb.addEventListener('pointerdown', () => {
                const c2 = BOT_CUSTOM.variants[b.key];
                setBotVariant(b.key, (((c2 == null ? i : c2) + 1) % varCount));
                paint();
              });
              row.appendChild(inp); row.appendChild(vb);
              list.appendChild(row);
            });
            box.appendChild(list);
          } catch (e) {}
        } catch (e) {}
  /* حجم الخريطة: تلقائي / صغيرة / وسط / كبيرة */
        try {
          const ms = FLOW.mapSize || 'auto';
          const row2 = document.createElement('div');
          row2.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#ffffff10;font-size:13px';
          const lab2 = document.createElement('div');
          const pv = mapScale({ mapSize: ms, playerCount: Math.max(1, (flowState().roster || []).length || 1), botCount: FLOW.bots });
          lab2.textContent = ms === 'auto'
            ? 'حجم الخريطة: تلقائي'
            : 'حجم الخريطة: ' + (ms === 'small' ? 'صغيرة' : ms === 'medium' ? 'وسط' : 'كبيرة') + ' (' + AD(Math.round(pv * 100)) + '٪)';
          lab2.style.cssText = 'margin-inline-end:auto';
          const btn2 = document.createElement('div');
          btn2.textContent = 'تغيير';
          btn2.style.cssText = 'padding:4px 12px;border-radius:9px;background:#d8b45a;color:#111;font-weight:700';
          btn2.addEventListener('pointerdown', () => {
            FLOW.mapSize = ms === 'auto' ? 'small' : ms === 'small' ? 'medium' : ms === 'medium' ? 'large' : 'auto';
            paint();
          });
          row2.appendChild(lab2); row2.appendChild(btn2);
          box.appendChild(row2);
        } catch (e) {}
        /* 537: كود القوانين — اللاعب ينسخه ويبعته، والطرف التاني يلزقه */
        try {
          const code = encodeRules({ mode: FLOW.mode, playerCount: Math.max(1, (flowState().roster || []).length || 1), botCount: FLOW.bots, botSide: FLOW.botsSide, mapSize: FLOW.mapSize || 'auto' });
          const row3 = document.createElement('div');
          row3.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#ffffff10;font-size:12px';
          const t3 = document.createElement('div');
          t3.textContent = 'كود القوانين: ' + code;
          t3.style.cssText = 'margin-inline-end:auto;direction:ltr;font-family:monospace;opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:62%';
          const c3 = document.createElement('div');
          c3.textContent = 'نسخ';
          c3.style.cssText = 'padding:4px 12px;border-radius:9px;background:#d8b45a;color:#111;font-weight:700';
          c3.addEventListener('pointerdown', () => {
            try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code); } catch (e) {}
            c3.textContent = 'اتنسخ';
          });
          row3.appendChild(t3); row3.appendChild(c3);
          box.appendChild(row3);
        } catch (e) {}
        const lines = [
          'الوضع: ' + (MODES[FLOW.mode] ? MODES[FLOW.mode].name : FLOW.mode),
          'الفصيل: ' + (FLOW.faction === 'green' ? 'الأخضر' : 'الأحمر'),
          'الفريق: ' + AD((flowState().roster || []).length || 0) + ' لاعب'
        ];
        for (const l of lines) {
          const d = document.createElement('div');
          d.textContent = l;
          box.appendChild(d);
        }
        panel.appendChild(box);

    };
    const paint = () => {
      panel.textContent = '';
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:17px;font-weight:700';
      const title = document.createElement('div');
      title.textContent = FLOW.step === 1 ? 'اللوبي' : FLOW.step === 2 ? 'اختيار الوضع' : 'ابدأ';
      const close = document.createElement('div');
      close.textContent = '✕';
      close.style.cssText = 'padding:6px 12px;border-radius:10px;background:#ffffff22';
      close.addEventListener('pointerdown', () => {
        panel.style.display = 'none'; FLOW.open = false;
        try { const D = (typeof window !== 'undefined') ? window.__DESC : null; if (D) { if (typeof D.cancel === 'function') D.cancel(); else if (typeof D.reset === 'function') D.reset(); } } catch (e) {}
      });
      head.appendChild(title); head.appendChild(close);
      panel.appendChild(head);


      if (FLOW.step === 1) {
        const roster = flowState().roster || [];
        const box = document.createElement('div');
        box.style.cssText = 'display:flex;flex-direction:column;gap:6px';
        const r1 = document.createElement('div');
        r1.style.cssText = 'font-size:12px;opacity:.75';
        r1.textContent = 'فريقك (' + AD(roster.length || 0) + ')';
        box.appendChild(r1);
        for (const m of roster) {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;justify-content:space-between;padding:8px 10px;border-radius:10px;background:#ffffff12';
          const n = document.createElement('div');
          n.textContent = (m.me ? '★ ' : '') + (m.name || 'بوت');
          const h = document.createElement('div');
          h.style.cssText = 'opacity:.75;font-size:12px';
          h.textContent = m.dead ? 'خارج الماتش' : AD(Math.round(m.hp || 0)) + ' صحة';
          row.appendChild(n); row.appendChild(h);
          box.appendChild(row);
        }
        panel.appendChild(box);

        panel.appendChild(teamIcons(() => paint()));

        /* «الأصدقاء»: آخر لعيبة لعبت معاهم + كود الغرفة — محلي، بلا سيرفر وبلا إشعارات */
        try {
          const rec = friendsLoad();
          const fbox = document.createElement('div');
          fbox.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin-top:6px';
          const fh = document.createElement('div');
          fh.style.cssText = 'font-size:12px;opacity:.75';
          fh.textContent = rec.length ? 'آخر لعيبة لعبت معاهم' : 'لسه مفيش لعيبة لعبت معاهم — أول ماتش هيتسجل هنا';
          fbox.appendChild(fh);
          const room = encodeRules({ mode: FLOW.mode, botCount: FLOW.bots, botSide: FLOW.botsSide, mapSize: FLOW.mapSize || 'auto' });
          for (const p2 of rec.slice(0, 5)) {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#ffffff12;font-size:12px';
            const nm = document.createElement('div');
            nm.textContent = p2.name;
            nm.style.cssText = 'margin-inline-end:auto';
            const mt = document.createElement('div');
            mt.textContent = AD(num(p2.matches, 0)) + ' ماتش';
            mt.style.cssText = 'opacity:.7';
            const cp = document.createElement('div');
            cp.textContent = 'كود الغرفة';
            cp.style.cssText = 'padding:4px 10px;border-radius:9px;background:#ffffff22';
            cp.addEventListener('pointerdown', () => { try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(room); } catch (e) {} cp.textContent = 'اتنسخ'; });
            row.appendChild(nm); row.appendChild(mt); row.appendChild(cp);
            fbox.appendChild(row);
          }
          panel.appendChild(fbox);
        } catch (e) {}

        const next = document.createElement('div');
        next.textContent = 'التالي: اختيار الوضع';
        next.style.cssText = 'margin-top:auto;text-align:center;padding:12px;border-radius:12px;background:#d8b45a;color:#111;font-weight:700';
        next.addEventListener('pointerdown', () => { FLOW.step = 2; paint(); });
        panel.appendChild(next);
      } else if (FLOW.step === 2) {

        /* شاشة اختيار المود والخريطة — زي سبيشال فورسز ٢ (طلب علي ٥:٠٤):
           مصغرات على الشمال، قايمة أوضاع في النص، وتلات أزرار تحت. الأوضاع: ساحة وتدريب وبس. */
        const wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex;gap:10px;flex:1;min-height:0';

        /* شمال: مصغرات الخرايط */
        const maps = document.createElement('div');
        maps.style.cssText = 'display:flex;flex-direction:column;gap:6px;flex:0 0 136px;width:136px;overflow:auto;padding-inline-end:2px';
        const mapsTitle = document.createElement('div');
        mapsTitle.textContent = 'اختر الخريطة';
        mapsTitle.style.cssText = 'font:800 12px Cairo,sans-serif;color:#ffd93d;padding:0 2px';
        maps.appendChild(mapsTitle);
        for (const mc of MAP_CHOICES) {
          const on = (FLOW.mapId || MAP_CHOICES[0].id) === mc.id;
          const card = document.createElement('div');
          card.setAttribute('data-map', mc.id);
          card.style.cssText = 'flex:0 0 auto;position:relative;border-radius:11px;border:2px solid ' + (on ? '#ffd93d' : '#ffffff26') +
            ';overflow:hidden;background:#111';
          const im = document.createElement('img');
          im.src = mapThumb(mc); im.alt = ''; im.draggable = false;
          im.style.cssText = 'width:118px;height:118px;object-fit:cover;display:block';
          /* مصغرة الساحة لسه عند وكيل الخرايط: بنشيل الصورة المكسورة ونسيب الاسم واضح */
          im.addEventListener('error', () => {
            im.style.display = 'none';
            card.style.height = '118px';
            card.style.background = '#12161d';
          });
          card.appendChild(im);
          const nl = document.createElement('div');
          nl.textContent = mc.name;
          nl.style.cssText = 'font:800 12px Cairo,sans-serif;height:20px;line-height:20px;text-align:center;color:' + (on ? '#ffd93d' : '#d8d8d8') + ';background:#0b0e14';
          card.appendChild(nl);
          card.addEventListener('pointerdown', () => { FLOW.mapId = mc.id; paint(); });
          maps.appendChild(card);
        }

        /* النص: قايمة الأوضاع — سطر لكل وضع */
        const SHORT = (typeof window !== 'undefined' && window.innerHeight && window.innerHeight < 560);
        const mids = document.createElement('div');
        mids.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:' + (SHORT ? '6px' : '8px') + ';min-width:0;min-height:0';
        /* حجم الفريق: ١ / ٢ / ٤ لكل ناحية — أيقونات نقط مش كلام */
        /* عدد اللاعبين ١–١٠ — ٥ في سطرين عشان «١٠» ما تتقصّش */
        const cntWrap = document.createElement('div');
        cntWrap.style.cssText = 'display:flex;flex-direction:column;gap:4px';
        const curCount = clamp(num(FLOW.count, 2), 1, 10);
        let cntRow = null;
        for (let n = 1; n <= 10; n++) {
          if (n === 1 || n === 6) {
            cntRow = document.createElement('div');
            cntRow.style.cssText = 'display:flex;gap:4px';
            cntWrap.appendChild(cntRow);
          }
          const on = curCount === n;
          const chip = document.createElement('div');
          chip.setAttribute('data-count', String(n));
          chip.textContent = AD(n);
          chip.style.cssText = 'flex:1 1 0;min-width:0;text-align:center;min-height:30px;line-height:30px;border-radius:8px;box-sizing:border-box;font:800 13px Cairo,sans-serif;border:1px solid ' +
            (on ? '#ffd93d' : '#ffffff26') + ';background:' + (on ? '#ffd93d' : '#ffffff0d') + ';color:' + (on ? '#111' : '#e6e6e6');
          chip.addEventListener('pointerdown', () => { FLOW.count = n; paint(); });
          cntRow.appendChild(chip);
        }
        mids.appendChild(cntWrap);

        /* الوقت: ١٥ / ٣٠ / ٤٥ — الافتراضي ٣٠ */
        const tRow = document.createElement('div');
        tRow.style.cssText = 'display:flex;gap:6px';
        const curTime = clamp(num(FLOW.time, 30), 5, 60);
        for (const mins of [15, 30, 45]) {
          const on = curTime === mins;
          const chip = document.createElement('div');
          chip.setAttribute('data-time', String(mins));
          chip.textContent = AD(mins) + ' دقيقة';
          chip.style.cssText = 'flex:1;text-align:center;min-height:40px;line-height:40px;border-radius:9px;box-sizing:border-box;font:700 12px Cairo,sans-serif;border:1px solid ' +
            (on ? '#ffd93d' : '#ffffff26') + ';background:' + (on ? '#ffffff1f' : '#ffffff0d') + ';color:' + (on ? '#ffd93d' : '#d8d8d8');
          chip.addEventListener('pointerdown', () => { FLOW.time = mins; paint(); });
          tRow.appendChild(chip);
        }
        mids.appendChild(tRow);

        /* الوضع: كلاسيك (الأساس) / ساحة / تدريب — أيقونة + اسم */
        const modeRow = document.createElement('div');
        modeRow.style.cssText = 'display:flex;gap:6px';
        for (const mid of ['classic', 'arena', 'training']) {
          const def = MODES[mid];
          if (!def) continue;
          const on = (FLOW.mode || 'classic') === mid;
          const card = document.createElement('div');
          card.setAttribute('data-mode', mid);
          card.style.cssText = 'flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:7px 4px;border-radius:10px;min-height:48px;box-sizing:border-box;border:1px solid ' +
            (on ? '#ffd93d' : '#ffffff26') + ';background:' + (on ? '#ffffff1f' : '#ffffff0d');
          const ic = document.createElement('div');
          ic.style.cssText = 'display:flex;line-height:0';
          ic.innerHTML = MODE_ICON[mid] || MODE_ICON.classic;
          const nm = document.createElement('div');
          nm.textContent = def.name;
          nm.style.cssText = 'font:700 12px Cairo,sans-serif;color:' + (on ? '#ffd93d' : '#e6e6e6');
          card.appendChild(ic); card.appendChild(nm);
          card.addEventListener('pointerdown', () => { FLOW.mode = mid; paint(); });
          modeRow.appendChild(card);
        }
        mids.appendChild(modeRow);

        /* الإحياء (علي ٩:٤٩): مفيش · ٣ أرواح · بلا نهاية — الافتراضي: كلاسيك «مفيش»، غيره «بلا نهاية» */
        const rspCur = FLOW.respawn || (FLOW.mode === 'classic' ? 'none' : 'infinite');
        const respRow = document.createElement('div');
        respRow.style.cssText = 'display:flex;gap:6px;align-items:center';
        const respLbl = document.createElement('div');
        respLbl.textContent = 'الإحياء';
        respLbl.style.cssText = 'font:800 12px Cairo,sans-serif;color:#ffd93d;flex:0 0 auto';
        respRow.appendChild(respLbl);
        for (const [rid, rlabel] of [['none', 'مفيش'], ['lives3', '٣ أرواح'], ['infinite', 'بلا نهاية']]) {
          const on = rspCur === rid;
          const chip = document.createElement('div');
          chip.setAttribute('data-respawn', rid);
          chip.textContent = rlabel;
          chip.style.cssText = 'flex:1 1 0;min-width:0;text-align:center;min-height:30px;line-height:30px;border-radius:8px;box-sizing:border-box;font:700 12px Cairo,sans-serif;border:1px solid ' +
            (on ? '#ffd93d' : '#ffffff26') + ';background:' + (on ? '#ffffff1f' : '#ffffff0d') + ';color:' + (on ? '#ffd93d' : '#d8d8d8');
          chip.addEventListener('pointerdown', () => { FLOW.respawn = rid; paint(); });
          respRow.appendChild(chip);
        }
        if (rspCur === 'lives3') {
          /* حقل tickets بيبان بس مع «٣ أرواح» */
          const tk = document.createElement('div');
          tk.style.cssText = 'display:flex;align-items:center;gap:4px;flex:0 0 auto';
          const dec = document.createElement('div');
          dec.setAttribute('data-tickets', 'dec');
          dec.textContent = '−';
          const inc = document.createElement('div');
          inc.setAttribute('data-tickets', 'inc');
          inc.textContent = '+';
          for (const e of [dec, inc]) e.style.cssText = 'width:26px;height:30px;line-height:30px;text-align:center;border-radius:8px;background:#ffffff1f;border:1px solid #ffffff33;font:800 14px Cairo,sans-serif';
          const val = document.createElement('div');
          val.setAttribute('data-tickets', 'val');
          val.textContent = AD(clamp(num(FLOW.tickets, 3), 1, 10));
          val.style.cssText = 'min-width:22px;text-align:center;font:800 13px Cairo,sans-serif;color:#ffd93d';
          dec.addEventListener('pointerdown', () => { FLOW.tickets = clamp(num(FLOW.tickets, 3) - 1, 1, 10); paint(); });
          inc.addEventListener('pointerdown', () => { FLOW.tickets = clamp(num(FLOW.tickets, 3) + 1, 1, 10); paint(); });
          tk.appendChild(dec); tk.appendChild(val); tk.appendChild(inc);
          respRow.appendChild(tk);
        }
        mids.appendChild(respRow);

        /* المايك: تشغيل / إطفاء */
        const micOn = FLOW.mic !== false;
        const mic = document.createElement('div');
        mic.setAttribute('data-mic', micOn ? 'on' : 'off');
        mic.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;min-height:44px;box-sizing:border-box;border:1px solid ' +
          (micOn ? '#3fbf5f' : '#ffffff26') + ';background:' + (micOn ? '#1d3a25' : '#ffffff0d');
        mic.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">' +
          '<rect x="9" y="3" width="6" height="11" rx="3" fill="' + (micOn ? '#3fbf5f' : '#8a8a8a') + '"/>' +
          '<path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="' + (micOn ? '#3fbf5f' : '#8a8a8a') + '" stroke-width="2"/>' +
          (micOn ? '' : '<path d="M4 4l16 16" stroke="#e0574a" stroke-width="2"/>') + '</svg>';
        const micTxt = document.createElement('div');
        micTxt.textContent = micOn ? 'المايك شغال' : 'المايك مقفول';
        micTxt.style.cssText = 'font:700 12px Cairo,sans-serif;color:' + (micOn ? '#9fe6b0' : '#cfcfcf');
        mic.appendChild(micTxt);
        mic.addEventListener('pointerdown', () => {
          FLOW.mic = !micOn;
          try { localStorage.setItem('maydan_mic', FLOW.mic ? 'on' : 'off'); } catch (e) {}
          /* consumed by: وحدة المايك (بتتبني بره الملف ده) — بتقرا localStorage.maydan_mic وتسمع 'mic_toggle' */
          try { emit('mic_toggle', { on: FLOW.mic }); } catch (e) {}
          paint();
        });
        /* المايك + الشخصية في سطر واحد (مساحة) */

        /* الشخصية: شاشة charselect الموجودة — الاختيار محفوظ ومستهلك في main.js */
        const charRow = document.createElement('div');
        charRow.style.cssText = 'display:flex;align-items:center;gap:8px;flex:1;min-width:0;padding:6px 10px;border-radius:10px;min-height:44px;box-sizing:border-box;border:1px solid #ffffff26;background:#ffffff0d';
        const charLbl = document.createElement('div');
        charLbl.textContent = 'الشخصية';
        charLbl.style.cssText = 'font:800 12px Cairo,sans-serif;color:#ffd93d';
        const charName = document.createElement('div');
        let cnm = 'الجندي';
        try { const cs = charselect.selected(); if (cs && cs.name) cnm = cs.name; } catch (e) {}
        charName.textContent = cnm;
        charName.setAttribute('data-char-name', '1');
        charName.style.cssText = 'font:700 12px Cairo,sans-serif;margin-inline-end:auto;color:#e6e6e6';
        const charBtn = document.createElement('div');
        charBtn.setAttribute('data-char-open', '1');
        charBtn.textContent = 'تغيير';
        charBtn.style.cssText = 'padding:5px 14px;border-radius:9px;background:#d8b45a;color:#111;font:800 12px Cairo,sans-serif';
        /* consumed by: charselect.openCharSelect() → main.js selectedIndex() + 'charselect_change' */
        charBtn.addEventListener('pointerdown', () => { try { charselect.openCharSelect(); } catch (e) {} });
        charRow.appendChild(charLbl); charRow.appendChild(charName); charRow.appendChild(charBtn);
        const botRow = document.createElement('div');
        botRow.style.cssText = 'display:flex;gap:6px;align-items:stretch';
        mic.style.flex = '0 0 auto';
        botRow.appendChild(mic); botRow.appendChild(charRow);
        mids.appendChild(botRow);

        /* إعدادات متقدمة — مقفولة افتراضي زي ما الشاشة تفضل بسيطة */
        const advBtn = document.createElement('div');
        advBtn.textContent = FLOW.adv ? 'إعدادات متقدمة ▴' : 'إعدادات متقدمة ▾';
        advBtn.style.cssText = 'margin-top:auto;padding:10px 12px;border-radius:10px;background:#ffffff12;border:1px solid #ffffff22;font:700 12px Cairo,sans-serif;text-align:center;min-height:44px;box-sizing:border-box;display:flex;align-items:center;justify-content:center';
        advBtn.addEventListener('pointerdown', () => { FLOW.adv = !FLOW.adv; paint(); });
        if (!SHORT) mids.appendChild(advBtn);
        wrap.appendChild(mids);
        wrap.appendChild(maps);   /* المصغرات على شمال الشاشة زي المرجع (RTL: بتتضاف الآخر) */
        panel.appendChild(wrap);

        /* تلات أزرار تحت: ابدأ / الوضع / رجوع */
        const bar = document.createElement('div');
        bar.style.cssText = 'display:flex;gap:8px;align-items:stretch;margin-top:8px';
        const begin = document.createElement('div');
        begin.setAttribute('data-begin', '1');
        begin.textContent = 'ابدأ';
        begin.style.cssText = 'flex:2;display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#ffd93d;color:#101010;font:800 22px Cairo,sans-serif;letter-spacing:1px';
        begin.addEventListener('pointerdown', () => { flowStart(); panel.style.display = 'none'; FLOW.open = false; });
        const back2 = document.createElement('div');
        back2.textContent = 'رجوع';
        back2.style.cssText = 'flex:1;display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#ffffff14;border:1px solid #ffffff22;font:700 13px Cairo,sans-serif';
        back2.addEventListener('pointerdown', () => { FLOW.step = 1; paint(); });
        bar.appendChild(begin); bar.appendChild(back2);
        mids.appendChild(bar);   /* تحت يمين جنب الاختيارات — مفيش فراغ تحت (ملاحظة البوابة ٨:٢٦) */

        if (FLOW.adv) { try { renderAdvanced(panel); } catch (e) {} }
      }
    };
    if (open !== false) {
      panel.style.display = 'flex'; FLOW.open = true;
      /* لوحة النزول مش مكانها في اللوبي — بنقفل جلسة النزول ونخفي لوحتها */
      try { const D = (typeof window !== 'undefined') ? window.__DESC : null; if (D) { if (typeof D.cancel === 'function') D.cancel(); else if (typeof D.reset === 'function') D.reset(); } } catch (e) {}
      try { const mq = document.getElementById('mqd'); if (mq) mq.style.display = 'none'; } catch (e) {}
    }
    paint();
    return panel;
  }

  function picker(open) {
    if (typeof document === 'undefined') return null;
    let panel = document.getElementById('modes-pick');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'modes-pick';
      panel.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0d0f14;backdrop-filter:blur(6px);display:none;' +
        'flex-direction:column;gap:8px;padding:14px;overflow:auto;direction:rtl;font-family:Cairo,sans-serif;color:#fff';
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:700';
      head.textContent = 'الأوضاع';
      const close = document.createElement('div');
      close.textContent = '✕';
      close.style.cssText = 'padding:6px 12px;border-radius:10px;background:#ffffff22';
      close.addEventListener('pointerdown', () => { panel.style.display = 'none'; });
      head.appendChild(close);
      panel.appendChild(head);
      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px';
      panel.appendChild(grid);
      for (const id of MODE_ORDER) {
        const def = MODES[id];
        const b = document.createElement('div');
        b.style.cssText = 'padding:10px;border-radius:12px;background:#ffffff12;border:1px solid #ffffff2a';
        const t1 = document.createElement('div');
        t1.textContent = def.name;
        t1.style.cssText = 'font-size:14px;font-weight:700';
        const t2 = document.createElement('div');
        t2.textContent = def.short;
        t2.style.cssText = 'font-size:11px;opacity:.7';
        b.appendChild(t1); b.appendChild(t2);
        b.addEventListener('pointerdown', () => {
          const pc = S.cfg ? S.cfg.playerCount : 8;
          panel.style.display = 'none';
          try { start({ mode: id, playerCount: pc, countdown: 3 }); } catch (e) {}
        });
        grid.appendChild(b);
      }
      try { (document.body || document.documentElement).appendChild(panel); } catch (e) { return null; }
    }
    if (open !== false) panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
    return panel;
  }

  function pickerButton() {
    if (typeof document === 'undefined' || document.getElementById('modes-pickbtn')) return;
    const b = document.createElement('div');
    b.id = 'modes-pickbtn';
    b.innerHTML = ICO.swords;
    b.style.cssText = 'position:fixed;left:10px;top:140px;width:36px;height:36px;border-radius:50%;' +
      'background:#000000a8;border:1px solid #ffffff45;color:#fff;display:flex;align-items:center;' +
      'justify-content:center;font-size:18px;z-index:8';
    b.addEventListener('pointerdown', () => picker());
    try { (document.body || document.documentElement).appendChild(b); } catch (e) {}
  }

  /* ---- علامة الفريق: مثيل واحد (InstancedMesh) لكل العلامات ----
     الأعداء مفيش عليهم علامة خالص. العلامة بتختفي لو الزميل بعيد أو ورا حيطة. */
  const MARKS = { mesh: null, max: 24, labels: [], next: 0, team: 0 };
  const MARK_RANGE = 90;

  /* 537: قوانين مخصصة تتشارك بكود نصي */
  const RULE_KEYS = ['mode', 'timeMinutes', 'rounds', 'roundMinutes', 'teamCount', 'playerCount', 'botCount', 'botSide', 'mapSize', 'respawn', 'tickets', 'hardcore', 'noHud', 'weather', 'lootLevel', 'weaponClass', 'scoreLimit', 'ladder'];
  function b64encode(str) {
    try { if (typeof btoa === 'function') return btoa(unescape(encodeURIComponent(str))); } catch (e) {}
    try { return Buffer.from(str, 'utf8').toString('base64'); } catch (e) { return ''; }
  }
  function b64decode(str) {
    try { if (typeof atob === 'function') return decodeURIComponent(escape(atob(str))); } catch (e) {}
    try { return Buffer.from(str, 'base64').toString('utf8'); } catch (e) { return ''; }
  }
  function encodeRules(cfgIn) {
    const c = cfgIn || S.cfg || {};
    const o = {};
    for (const k of RULE_KEYS) if (c[k] !== undefined && c[k] !== null) o[k] = c[k];
    const code = b64encode(JSON.stringify(o)).replace(/=+$/, '');
    return code ? ('MQR-' + code) : '';
  }
  function decodeRules(codeIn) {
    const s = String(codeIn || '').trim();
    if (s.indexOf('MQR-') !== 0) return null;
    const json = b64decode(s.slice(4));
    if (!json) return null;
    try { const o = JSON.parse(json); return (o && typeof o === 'object' && o.mode) ? normalize(o) : null; } catch (e) { return null; }
  }

  /* 544: قيد السرعة للمساواة — اللاعب والزمايل بنفس السقف */
  function clampSpeed(v, cfgIn) {
    const c = cfgIn || S.cfg || {};
    const lim = num(c.speedLimit, 0);
    const sp = num(v, 0);
    if (lim > 0 && sp > lim) return lim;
    return sp;
  }

  /* حجم الخريطة: تلقائي حسب عدد اللاعبين (بوتات + حقيقيين)، واليدوي فوقه */
  function mapScaleFor(playerCount) {
    const n = Math.max(1, num(playerCount, 1));
    if (n <= 4) return 0.35;
    if (n <= 8) return 0.45;
    if (n <= 12) return 0.52;
    if (n <= 20) return 0.6;
    if (n <= 35) return 0.75;
    if (n <= 50) return 0.9;
    return 1;
  }
  function mapScale(cfgIn) {
    const c = cfgIn || S.cfg || {};
    const auto = mapScaleFor(botPlan(c).total);
    const pick = c.mapSize === 'small' ? 0.7 : c.mapSize === 'medium' ? 1 : c.mapSize === 'large' ? 1.25 : 1;
    return Math.max(0.2, Math.min(1.4, auto * pick));
  }

  /* خطة البوتات: ٠–٢٠، معايا/ضدي/الاتنين، والسقف الكلي ٢٠ مع اللاعبين الحقيقيين */
  function botPlan(cfgIn) {
    const c = cfgIn || S.cfg || {};
    const humans = Math.max(1, num(c.playerCount, 1));
    const want = Math.max(0, Math.min(MAX_BOTS, num(c.botCount, 0)));
    const n = Math.min(want, MAX_BOTS);   // سقف البوتات — طلب علي: ٥٠ لاعب في الكلاسيك
    const side = (c.botSide === 'me' || c.botSide === 'vs' || c.botSide === 'both') ? c.botSide : 'vs';
    let me = 0, vs = 0;
    /* زي ببجي: سكواد من ٤ — فريقي بياخد ٣ بوتات كحد أقصى (أنا + ٣ = ٤) */
    const sqRaw = Math.round(num(c.squadSize, (MODES[c.mode] && MODES[c.mode].squad) || 0));
    const sq = sqRaw > 1 ? Math.min(3, sqRaw - 1) : -1;   // -1 = الوضع ملهوش سكواد → القسمة القديمة
    if (side === 'me') me = sq >= 0 ? Math.min(n, sq) : n;
    else if (side === 'vs') vs = n;
    else { me = sq >= 0 ? Math.min(sq, n) : Math.ceil(n / 2); vs = n - me; }
    return { count: n, side, me, vs, humans, total: humans + n };
  }

  /* سقف اللاعبين للوضع: بيقراه فريق الخرايط من ctx.maxPlayers عشان يصغّر الخريطة */
  function maxPlayersFor(modeId, cfg) {
    const d = MODES[modeId] || {};
    const c = cfg || {};
    const tc = num(c.teamCount, d.teamCount || 0);
    const ts = num(d.teamSize, 0);
    const cap = (ts > 0 && tc > 0) ? ts * tc : 0;
    const pc = num(c.playerCount, 0);
    const base = Math.max(2, Math.min(100, cap || pc || 20));
    try { return Math.min(100, botPlan(c).total || base); } catch (e) { return base; }
  }

  function buildMarks() {
    clearMarks();
    if (typeof THREE === 'undefined') return null;
    const sc = sceneOf();
    if (!sc) return null;
    // قرار ٥:٤٩ (تصريح من المالك): علامة الفريق زي ببجي — أكبر، لون يبان على الرمل،
    // وdepthTest شغال عشان ما تبقاش مطبوعة على موديل اللاعب.
    /* علي ٣:٤٣: علامة صغيرة فوق الراس (~٠٫١٥م) — مش لوح على الضهر */
    const geo = new THREE.ConeGeometry(0.075, 0.15, 4);
    geo.rotateX(Math.PI);
    const mat = new THREE.MeshBasicMaterial({ color: 0xeaf4ff, transparent: true, opacity: 0.85, depthWrite: false, depthTest: true });
    const im = new THREE.InstancedMesh(geo, mat, MARKS.max);
    im.frustumCulled = false;
    im.renderOrder = 900;
    im.count = 0;
    try { sc.add(im); } catch (e) { return null; }
    MARKS.mesh = im;
    return im;
  }

  function clearMarks() {
    const im = MARKS.mesh;
    if (im) { try { if (im.parent) im.parent.remove(im); } catch (e) {} try { im.geometry.dispose(); } catch (e) {} }
    MARKS.mesh = null;
    hideNames();
    for (const l of MARKS.labels) { try { if (l.parentNode) l.parentNode.removeChild(l); } catch (e) {} }
    MARKS.labels.length = 0;
  }

  /* هل في حاجة بيني وبين الزميل؟ (فحص كل ٢٠٠ ملي بس) */
  function blockedFor(x, z, boxes) {
    if (!boxes || !boxes.length || !S.map) return false;
    const px = S.players.find(p => p.id === S.humanId);
    if (!px) return false;
    const ax = px.x, az = px.z, bx = x, bz = z;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (!b) continue;
      const minX = Math.min(b.minX, b.maxX), maxX = Math.max(b.minX, b.maxX);
      const minZ = Math.min(b.minZ, b.maxZ), maxZ = Math.max(b.minZ, b.maxZ);
      if (bx >= minX && bx <= maxX && bz >= minZ && bz <= maxZ) return false;   // الزميل جوه مبنى
      const dx = bx - ax, dz = bz - az;
      const len = Math.hypot(dx, dz) || 1;
      const steps = 8;
      for (let k = 1; k < steps; k++) {
        const t = k / steps;
        const sx = ax + dx * t, sz = az + dz * t;
        if (sx > minX && sx < maxX && sz > minZ && sz < maxZ) return true;
      }
    }
    return false;
  }


  /* أسماء الزمايل فوق العلامة — نصوص DOM، صفر draw call، بكاميرا shared.js */
  const NAMES = { box: null, pool: [], cam: null };
  function projectName(pos, cam, w, h) {
    if (!pos || !cam || typeof THREE === 'undefined') return null;
    try {
      const v = new THREE.Vector3(pos.x, pos.y, pos.z).project(cam);
      if (!isFinite(v.x) || !isFinite(v.y) || v.z > 1) return null;
      return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, on: Math.abs(v.x) <= 1.05 && Math.abs(v.y) <= 1.05 };
    } catch (e) { return null; }
  }
  /* العدو اللي في وسط الشاشة وقت التصويب (نفس قاعدة الإطار في hud.js) */
  function foeAimedAt(e, cam, w, h) {
    if (!e || !cam) return false;
    const p = projectName({ x: e.x, y: 1.2, z: e.z }, cam, w, h);
    if (!p || !p.on) return false;
    return Math.abs(p.x - w / 2) <= w * 0.10 && Math.abs(p.y - h / 2) <= h * 0.20;
  }
  function nameBox() {
    if (NAMES.box || typeof document === 'undefined') return NAMES.box;
    const d = document.createElement('div');
    d.id = 'modes-names';
    d.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9000;overflow:hidden';
    (document.body || document.documentElement).appendChild(d);
    NAMES.box = d;
    return d;
  }
  function hideNames() {
    for (const el of NAMES.pool) el.style.display = 'none';
  }
  function drawNames(list, cam) {
    const box = nameBox();
    if (!box) return 0;
    const w = (typeof window !== 'undefined' ? window.innerWidth : 900), h = (typeof window !== 'undefined' ? window.innerHeight : 560);
    let i = 0;
    for (const it of list) {
      const p = projectName({ x: it.x, y: 2.05, z: it.z }, cam, w, h);
      if (!p || !p.on) continue;
      let el = NAMES.pool[i];
      if (!el) {
        el = document.createElement('div');
        el.style.cssText = 'position:absolute;transform:translate(-50%,-100%);font:600 10px Cairo,sans-serif;color:#eafff0;text-shadow:0 1px 3px #000;white-space:nowrap;opacity:.8';
        box.appendChild(el);
        NAMES.pool.push(el);
      }
      el.textContent = it.name || '';
      if (it.color) el.style.color = it.color;
      el.style.display = it.name ? 'block' : 'none';
      el.style.left = p.x + 'px';
      el.style.top = p.y + 'px';
      i++;
    }
    for (let k = i; k < NAMES.pool.length; k++) NAMES.pool[k].style.display = 'none';
    return i;
  }

  /* ---------- تعديل أسماء وأشكال الجنود من شاشة البدء (طلب علي ٤:٢٨) ----------
     مفتاح كل جندي = الجهة + ترتيبه: 'mate0..2' لزمايلي، 'foe0..N' للأعداء. */
  /* قرار علي ٥:٠٣: مفيش بوتات ومفيش أسماء وهمية في اللوبي — قايمة الفريق للاعبين الحقيقيين بس.
     الأسماء دي بقت فاضية عمداً: أي مكان لسه بياخد fallback بيطلع من غير اسم بدل اسم بوت. */
  const MATE_NAMES = ['', '', '', ''];
  const BOT_CUSTOM = { names: {}, variants: {} };

  /* consumed by: botName + لوحات الأسماء + صفوف التعديل + api.botLook */
  function botCustomAt(key, fallbackName) {
    const k = String(key);
    const nm = BOT_CUSTOM.names[k];
    const vr = BOT_CUSTOM.variants[k];
    let fb = fallbackName;
    if (!fb) {
      const mm = /^mate(\d+)$/.exec(k);
      if (mm) fb = MATE_NAMES[(+mm[1]) % MATE_NAMES.length];
    }
    return {
      key: k,
      name: (nm !== undefined && nm !== '') ? nm : (fb || ''),
      variant: (vr === undefined ? null : vr)
    };
  }
  function setBotName(key, name) {
    const k = String(key);
    const nm = String(name == null ? '' : name).trim().slice(0, 14);
    if (nm) BOT_CUSTOM.names[k] = nm; else delete BOT_CUSTOM.names[k];
    return botCustomAt(k);
  }
  function setBotVariant(key, v) {
    const k = String(key);
    const n = parseInt(v, 10);
    if (!isNaN(n) && n >= 0) BOT_CUSTOM.variants[k] = n; else delete BOT_CUSTOM.variants[k];
    return botCustomAt(k);
  }
  /* اللي بيقراه أي حد بره: أسماء وأشكال الجنود اللي هيدخلوا معايا */
  function botLook(count) {
    const out = [];
    const n = Math.max(0, Math.min(3, count == null ? 3 : (count | 0)));
    for (let i = 0; i < n; i++) { const b = botCustomAt('mate' + i, MATE_NAMES[i % MATE_NAMES.length]); b.color = teamColorOf(TEAM_PICK.color); b.team = TEAM_PICK.color; out.push(b); }
    return out;
  }

  function botName(id) {
    try {
      const m = /^bot(\d+)$/.exec(String(id || ''));
      if (m) { const b = botList()[+m[1]]; if (b && b.name) return b.name; }
      const l0 = botList();
      for (const b of l0) {
        if (b && b.id === id && b.name) {
          const slot = l0.filter(x => x && x.team === b.team).indexOf(b);
          const side = (b.team === (S.players.find(p => p.id === S.humanId) || {}).team) ? 'mate' : 'foe';
          const c = botCustomAt(side + Math.max(0, slot));
          if (c.name) return c.name;
          return b.name;
        }
      }
      const l = botList();
      for (const b of l) { if (b && (b.id === id || (b.m && b.m.userData && b.m.userData.id === id))) return b.name || ''; }
    } catch (e) {}
    return '';
  }

  function tickMarks(ms) {
    if (!MARKS.mesh) {
      if (S.phase === 'live' || S.phase === 'countdown') buildMarks();   // المشهد مكنش جاهز وقت البداية
      if (!MARKS.mesh) return;
    }
    if (S.phase !== 'live' && S.phase !== 'countdown') { MARKS.mesh.count = 0; hideNames(); return; }
    MARKS.next -= ms;
    const recount = MARKS.next <= 0;
    if (recount) MARKS.next = 200;
    const list = (typeof ctx.entities === 'function') ? (ctx.entities() || []) : [];
    const me = S.players.find(p => p.id === S.humanId);
    const myTeam = me ? me.team : 0;
    const boxes = recount ? ((typeof window !== 'undefined' && window.__DBG && window.__DBG.boxes) || null) : MARKS.boxes;
    if (recount) MARKS.boxes = boxes;
    const m = new THREE.Matrix4();
    const names = [];
    let n = 0, mateSlot = 0, foeSlot = 0;
    MARKS.last = { list: list.length, sameTeam: 0, inRange: 0, blocked: 0 };
    for (const e of list) {
      if (!e || e.id === S.humanId) continue;
      if (e.team !== myTeam) {
        /* لوحات الأسماء: «الفريق والعدو» → اسم العدو بلون أحمر، من غير علامة فوقه */
        if (NAMETAGS.mode === 'all' && e.alive !== false && names.length < 8) {
          const _ref = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || me || null;
          const ex = e.x - (_ref ? _ref.x : 0), ez = e.z - (_ref ? _ref.z : 0);
          const _fd = Math.hypot(ex, ez);
          /* ببجي: اسم العدو **مش** بيظهر لمجرد إنه قريب. بيظهر في حالتين بس:
             ١) التصويب واقع عليه (ADS/سكوب + المخروط في نص الشاشة)، أو
             ٢) اتضرب من شوية (٢.٥ ثانية) — بنعرفها من نزول الـhp بين قراءتين. */
          const _ads = !!(typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P && (window.__PLAYER.P.ads || window.__PLAYER.P.scoped));
          const _now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
          const _hp = (MARKS.hp || (MARKS.hp = {}));
          if (typeof e.hp === 'number') {
            const _pv = _hp['v' + e.id];
            if (typeof _pv === 'number' && e.hp < _pv) _hp['t' + e.id] = _now;
            _hp['v' + e.id] = e.hp;
          }
          const _hit = (_now - (_hp['t' + e.id] || 0)) < 2500;
          const _show = _hit || (_ads && _fd <= 120 && foeAimedAt(e, camOf(), (typeof window !== 'undefined' ? window.innerWidth : 900), (typeof window !== 'undefined' ? window.innerHeight : 560)));
          if (_show) {
            const cn = botCustomAt('foe' + foeSlot);
            foeSlot++;
            names.push({ x: e.x, z: e.z, name: cn.name || botName(e.id), color: NAMETAG_FOE });
          }
        }
        continue;                                            // الأعداء: مفيش علامة
      }
      MARKS.last.sameTeam++;
      if (e.alive === false) continue;
      const dx = e.x - (me ? me.x : 0), dz = e.z - (me ? me.z : 0);
      const dist = Math.hypot(dx, dz);
      if (dist > MARK_RANGE) continue;                        // بعيد أوي
      if (dist < 6) continue;                                 // قريب جدًا: العلامة مش لازمة
      /* ADS: modes.js مش شايف حالة التصويب — بنقراها من window.__ADS لو حد حطها (main.js) */
      if (typeof window !== 'undefined' && window.__ADS) continue;
      MARKS.last.inRange++;
      if (recount && blockedFor(e.x, e.z, boxes)) { MARKS.last.blocked++; continue; }   // ورا حيطة
      /* فوق الراس بالظبط ٢٫٢م — من غير إزاحة للأمام */
      m.makeTranslation(e.x, 2.2, e.z);
      try { MARKS.mesh.setMatrixAt(n, m); } catch (err) { break; }
      if (names.length < 8) {
        const cn = botCustomAt('mate' + mateSlot, MATE_NAMES[mateSlot % MATE_NAMES.length]);
        mateSlot++;
        names.push({ x: e.x, z: e.z, name: cn.name || botName(e.id), color: NAMETAG_ALLY });
      }
      n++;
      if (n >= MARKS.max) break;
    }
    MARKS.mesh.count = n;
    try { MARKS.mesh.instanceMatrix.needsUpdate = true; } catch (e) {}
    try { if (NAMETAGS.mode === 'none') hideNames(); else drawNames(names, camOf()); } catch (e) {}
  }

  /* 315: خوذة الرؤية الليلية — طبقة خضراء فوق الشاشة (نفس فكرة #modes-fx) */
  function applyNvg(on) {
    if (typeof document === 'undefined') return null;
    let el = document.getElementById('modes-nvg');
    if (!on) { if (el && el.parentNode) el.parentNode.removeChild(el); return null; }
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modes-nvg';
    el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:6;' +
      'background:radial-gradient(circle at 50% 45%, #3dff7a22 0%, #0b2b1422 55%, #000000cc 100%);' +
      'box-shadow:inset 0 0 140px 40px #000000aa;mix-blend-mode:screen';
    try { (document.body || document.documentElement).appendChild(el); } catch (e) { return null; }
    return el;
  }

  /* ---- 165/310-321: فلوس ونقاط خروج ---- */
  function buildCash(cfg) {
    const half = Math.max(40, S.map.half * 0.62);
    S.cash = { items: [], got: 0, target: Math.max(0, Math.round(num(cfg.cashTarget, 500))) };
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * half;
      S.cash.items.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, v: 25 + Math.round(Math.random() * 50), taken: false, mesh: null });
    }
    return S.cash;
  }
  function buildExtract(cfg) {
    const half = Math.max(40, S.map.half * 0.7);
    const exits = [];
    for (let i = 0; i < Math.max(1, Math.round(num(cfg.exits, 2))); i++) {
      const a = Math.random() * Math.PI * 2, r = half * (0.6 + Math.random() * 0.4);
      exits.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, r: 6, hold: 0 });
    }
    S.extract = { exits, value: 0, done: false, need: Math.max(1, num(cfg.extractSec, 5)) * 1000 };
    return S.extract;
  }
  function tickCash(ms) {
    const C = S.cash, P = playerObj();
    if (!C || !P || P.dead) return;
    for (const it of C.items) {
      if (it.taken) continue;
      if (Math.hypot(P.x - it.x, P.z - it.z) < 2.2) {
        it.taken = true; C.got += it.v;
        const tm = team(0); if (tm) tm.score = C.got;
        emit('cash_pickup', { value: it.v, total: C.got });
        if (S.cfg && C.target > 0 && C.got >= C.target) endMatch(0, 'score');
      }
    }
  }
  function tickExtract(ms) {
    const E = S.extract, P = playerObj();
    if (!E || !P || P.dead || E.done) return;
    for (const ex of E.exits) {
      if (Math.hypot(P.x - ex.x, P.z - ex.z) < ex.r) {
        ex.hold += ms;
        if (ex.hold >= E.need) { E.done = true; E.value = S.cash ? S.cash.got : 0; endMatch(0, 'extract'); }
      } else ex.hold = 0;
    }
  }

  /* ---- 306: ضربة جوية على بقعة ---- */
  function airstrike(x, z, opts) {
    opts = opts || {};
    const st = { x, z, r: num(opts.radius, 15), at: S.t + num(opts.delay, 4000), done: false };
    S.air = S.air || [];
    S.air.push(st);
    emit('airstrike_incoming', { x, z, r: st.r, seconds: Math.round(num(opts.delay, 4000) / 1000) });
    return st;
  }
  function tickAirstrike() {
    if (!S.air || !S.air.length) return;
    for (const st of S.air) {
      if (st.done || S.t < st.at) continue;
      st.done = true;
      const P = playerObj();
      if (P && !P.dead && Math.hypot(P.x - st.x, P.z - st.z) < st.r) {
        try { if (ctx.player && typeof ctx.player.damage === 'function') ctx.player.damage(70); } catch (e) {}
      }
      for (const b of botList()) {
        if (!b || !b.m || b.m.visible === false) continue;
        if (Math.hypot(b.m.position.x - st.x, b.m.position.z - st.z) < st.r) { try { b.hp -= 90; } catch (e) {} }
      }
      emit('airstrike_hit', { x: st.x, z: st.z, r: st.r });
    }
    S.air = S.air.filter(s => !s.done);
  }

  /* ---- 327: سباق الأسلحة ---- */
  function ladderList(n) {
    const prim = ['rifle', 'smg', 'shotgun', 'sniper', 'pistol', 'lmg', 'knife', 'grenade'];
    const ids = [];
    try {
      for (const id in WPN_TABLE) {
        const w = WPN_TABLE[id];
        if (!w || typeof w !== 'object') continue;
        if (prim.indexOf(id) >= 0) continue;
        if (!w.ammo) continue;
        ids.push(id);
      }
      ids.sort((a, b) => ((WPN_TABLE[a].tier || 0) - (WPN_TABLE[b].tier || 0)) || a.localeCompare(b));
    } catch (e) {}
    const steps = Math.max(3, Math.min(20, n || 8));
    const mid = ids.slice(0, Math.max(1, steps - 2));
    const list = ['pistol'].concat(mid, ['knife']);
    return list;
  }
  function ladderState() {
    if (!S.ladder) return null;
    const l = S.ladder;
    return { step: l.step, total: l.list.length, weapon: l.list[Math.min(l.step, l.list.length - 1)] };
  }
  /* 327: سلاح الدرجة الحالية يتسلّم للاعب من غير ما نلمس main.js */
  function applyLadderWeapon() {
    const st = ladderState();
    if (!st) return null;
    /* السلاح لازم يوصل لنظام الأسلحة نفسه مش للاعب بس.
       consumed by: weapons.js (setWeapon → takeWeapon). الترتيب: ctx.player → registry → window.__T (main.js) */
    try {
      const c = S.ctx || {};
      if (c.player && typeof c.player.setWeapon === 'function') c.player.setWeapon(st.weapon);
    } catch (e) {}
    try {
      const R = (typeof window !== 'undefined') ? window.__REG : null;
      const W = R && typeof R.get === 'function' ? R.get('weapons') : null;
      if (W && typeof W.setWeapon === 'function') W.setWeapon(st.weapon);
    } catch (e) {}
    try {
      const T = (typeof window !== 'undefined') ? window.__T : null;
      if (T && typeof T.setWeapon === 'function') T.setWeapon(st.weapon);
    } catch (e) {}
    return st;
  }

  function ladderAdvance() {
    const l = S.ladder;
    if (!l) return null;
    if (l.step < l.list.length - 1) l.step++;
    const st = applyLadderWeapon();
    emit('ladder_step', st || {});
    if (st && st.step >= l.list.length - 1) endMatch(0, 'score');
    return st;
  }


  /* ---- 300: وضع المشاهدة (بنجهّز القايمة؛ الكاميرا محتاجة سطر في main) ---- */
  function spectateTargets() {
    const P = playerObj();
    if (!P || !P.dead) return [];
    const out = [];
    for (const b of botList()) {
      if (!b || !b.m || b.m.visible === false) continue;
      out.push({ name: b.name || 'بوت', team: b.team, x: b.m.position.x, z: b.m.position.z });
    }
    return out;
  }

  function tickRules(ms) {
    if (S.fx.weather) applyWeather(S.fx.weather);   // lighting.js بيعيد تطبيق جوّه كل فريم، فبنعيد فرض الجو
    tickRedZone(ms);
    tickAirdrop(ms);
    tickRounds(ms);
  }

  /* ---- شاشة القوانين قبل الماتش (546) ---- */
  function rulesLines(cfgIn) {
    const c = cfgIn ? normalize(cfgIn) : S.cfg;
    if (!c) return [];
    const def = MODES[c.mode] || MODES.classic;
    const L = [];
    L.push({ k: 'rules_mode', v: def.name });
    L.push({ k: 'rules_time', v: c.timeMinutes > 0 ? AD(c.timeMinutes) + ' دقيقة' : 'بلا وقت' });
    if (c.rounds > 0) L.push({ k: 'rules_rounds', v: AD(c.rounds) + (c.roundMinutes ? ' × ' + AD(c.roundMinutes) + ' دقايق' : '') });
    L.push({ k: 'rules_players', v: AD(c.playerCount) + ' · ' + AD(c.teamCount) + ' فريق' });
    L.push({ k: 'rules_revive', v: c.respawn === 'none' ? 'مفيش رجوع' : c.respawn === 'infinite' ? 'رجوع فوري' : 'إحياء ' + AD(c.tickets) });
    if (c.weaponClass) L.push({ k: 'rules_weapons', v: c.weaponClass.join(' · ') });
    if (c.hardcore) L.push({ k: 'rules_hardcore', v: 'ضرر مضاعف · بدون دروع' });
    if (c.noHud) L.push({ k: 'rules_nohud', v: 'بدون كروس هير' });
    if (c.weather) L.push({ k: 'rules_weather', v: c.weather === 'night' ? 'ليل' : 'عاصفة رملية' });
    if (c.lootLevel) L.push({ k: 'rules_loot', v: c.lootLevel === 'high' ? 'لوت عالي' : 'لوت منخفض' });
    if (c.scoreLimit > 0) L.push({ k: 'rules_score', v: 'أول فريق يوصل ' + AD(c.scoreLimit) });
    if (c.ladder > 0) L.push({ k: 'rules_ladder', v: AD(c.ladder) + ' أسلحة' });
    return L;
  }

  /* ---- قائمة الأوضاع للمنيو ---- */
  function menu() {
    return MODE_ORDER.map(id => {
      const d = MODES[id];
      return {
        id, key: d.key, name: (tr(d.key) && tr(d.key) !== d.key) ? tr(d.key) : d.name, short: d.short,
        desc: d.desc, descKey: d.descKey,
        teams: d.teamsAllowed.slice(), teamBased: d.teamBased,
        times: d.times.slice(), time: d.time,
        respawn: d.respawn, tickets: d.tickets,
        scoreLimit: d.scoreLimit,
        record: recordOf(id).bestKills || 0
      };
    });
  }

  /* ---- اللوب ---- */
  function update(dt, now) {
    /* 327: لو الماتش لسه بادي، نسلّم سلاح الدرجة الأولى بعد ما اللعبة تدخل live */
    if (S.mode === 'gunGame' && S.ladder && S.phase === 'live' && !S.ladderApplied) {
      S.ladderApplied = true; applyLadderWeapon();
    }

    dt = num(dt, 0);
    if (dt < 0) dt = 0;
    if (dt > 0.5) dt = 0.5;
    const ms = dt * 1000;
    now = num(now, nowMs());
    try { tickMarks(ms); } catch (e) {}
    if (S.phase === 'lobby') {
      let ready = false;
      try { ready = lobbyTick(ms); } catch (e) {}
      if (ready) {
        S.phase = 'countdown';
        S.countdown = Math.max(500, num(S.cfg && S.cfg.countdown, 3) * 1000);
        const pl = flowPlane();
        FLOW.last = Object.assign({}, FLOW.last || {}, { plane: pl });
        if (pl !== 'descent') { try { emit('flow_no_descent', FLOW.last); } catch (e) {} }
      }
      renderHud(now);
      return;
    }

    if (S.phase === 'countdown') {
      S.countdown -= ms;
      if (S.countdown <= 0) { S.countdown = 0; S.phase = 'live'; emit('live', { mode: S.mode }); }
      renderHud(now);
      return;
    }
    if (S.phase !== 'live') { renderHud(now); return; }

    S.t += ms;
    S.elapsed += ms;
    if (S.cfg.timeMinutes > 0) S.timeLeft = Math.max(0, S.timeLeft - ms);

    pullEntities();
    if (S.zone) tickZone(ms);
    if (S.mode === 'control') tickControl(ms);
    if (S.mode === 'defend' || S.mode === 'zombies') tickDefend(ms);
    if (S.mode === 'cash') tickCash(ms);
    if (S.mode === 'extract') { tickCash(ms); tickExtract(ms); }
    if (S.mode === 'bomb') tickBomb(ms);
    tickAirstrike();
    if (S.mode === 'ctf') tickCtf(ms);
    tickRules(ms);
    tickRespawns();
    checkEnd();
    renderHud(now);
  }

  function destroy() {
    destroyHud();
    for (const k in listeners) delete listeners[k];
  }


  /* ---------- لوبي زي ببجي: شخصية واحدة في النص + خلفية مشهد + واجهة (٤:٥٥) ---------- */
  const LOBBY3D = {
    box: null, renderer: null, scene: null, cam: null, fig: null, weapon: null,
    pads: [], names: [], raf: 0, t: 0, on: false, skip: false, w: 0, h: 0,
    modeName: 'ساحة', modeRank: 'غير مصنّف', roster: [], room: null, pname: ''
  };

  /* اسم اللاعب الحقيقي — بيتكتب في اللوبي وبيتحفظ على الجهاز (مفيش مكان تاني بيعرّفه) */
  /* consumed by: صف اللاعب في اللوبي + api.playerName + api.lobbyPlan */
  function playerName() {
    /* الاسم الحقيقي بيتكتب في بروفايل اللاعب (menu.js: maydan_player_v1) — بنقراه من هناك */
    try { const mn = get('menu'); const pl = mn && mn.player ? mn.player() : null; if (pl && pl.name && String(pl.name).trim()) return String(pl.name).trim().slice(0, 14); } catch (e) {}
    try { const raw = localStorage.getItem('maydan_player_v1'); const pl = raw ? JSON.parse(raw) : null; if (pl && pl.name && String(pl.name).trim()) return String(pl.name).trim().slice(0, 14); } catch (e) {}
    if (LOBBY3D.pname) return LOBBY3D.pname;
    try { const v = localStorage.getItem('saqr.pname'); if (v && String(v).trim()) return String(v).trim().slice(0, 14); } catch (e) {}
    return 'لاعب';
  }
  /* consumed by: خانة الاسم في اللوبي + api.setPlayerName */
  function setPlayerName(n) {
    const v = String(n == null ? '' : n).trim().slice(0, 14);
    LOBBY3D.pname = v;
    try { localStorage.setItem('saqr.pname', v); } catch (e) {}
    try { const mn = get('menu'); if (mn && mn.setPlayer) mn.setPlayer({ name: v }); } catch (e) {}
    renderLobbyTeam();
    return v || 'لاعب';
  }
  /* اللاعبين المتصلين فعلاً: طبقة الشبكة (net.js) هي اللي بتملاها — مفيش شبكة في اللعبة لحد الآن.
     consumed by: قايمة الفريق + api.setLobbyRoster */
  function setLobbyRoster(list) {
    LOBBY3D.roster = (Array.isArray(list) ? list : [])
      .filter(p => p && (p.name || p.n))
      .map(p => ({ name: String(p.name || p.n).trim().slice(0, 14) }));
    renderLobbyTeam();
    return LOBBY3D.roster.length;
  }
  /* بيانات الغرفة اللي زرار «دعوة للفريق» بيعرضها — بتيجي من نفس طبقة الشبكة.
     consumed by: بانل الدعوة + api.setRoomInfo */
  function setRoomInfo(info) {
    LOBBY3D.room = (info && (info.code || info.ip)) ? {
      code: String(info.code || '').slice(0, 12),
      ip: String(info.ip || '').slice(0, 40),
      port: String(info.port || '').slice(0, 6)
    } : null;
    renderRoomPanel();
    return LOBBY3D.room;
  }

  /* consumed by: شاشة اللوبي + api.lobbyPlan */
  function lobbyPlan() {
    const out = [{ name: playerName(), color: teamColorOf(TEAM_PICK.color), self: true, empty: false }];
    const rs = LOBBY3D.roster || [];
    for (let i = 0; i < rs.length && out.length < 4; i++) {
      out.push({ name: rs[i].name, color: SQ_COLORS[out.length % SQ_COLORS.length], self: false, empty: false });
    }
    while (out.length < 4) out.push({ name: '', color: '#ffffff33', self: false, empty: true });
    return out;
  }

  /* consumed by: lobbyShow + setPlayerName + setLobbyRoster */
  function renderLobbyTeam() {
    const box = LOBBY3D.box;
    if (!box) return 0;
    const rows = box.querySelector('[data-team-rows]');
    if (!rows) return 0;
    while (rows.firstChild) rows.removeChild(rows.firstChild);
    const plan = lobbyPlan();
    const n = plan.filter(p => !p.empty).length;
    const hc = box.querySelector('[data-team-count]');
    if (hc) hc.textContent = AD(n) + '/٤';
    plan.forEach((p, i) => {
      const row = lobbyEl('div', 'display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:8px;background:' + (p.self ? '#ffffff18' : '#ffffff0d') + ';font:600 12px Cairo,sans-serif;' + (p.empty ? 'opacity:.45' : ''));
      row.appendChild(lobbyEl('div', 'width:10px;height:10px;border-radius:50%;background:' + p.color));
      row.appendChild(lobbyEl('div', 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', p.empty ? 'بانتظار لاعب…' : p.name));
      row.appendChild(lobbyEl('div', 'opacity:.55', p.self ? 'أنت' : (p.empty ? '' : '+')));
      rows.appendChild(row);
    });
    return n;
  }

  /* بانل الدعوة: كود/عنوان الغرفة اللي صحابك يدخلوا بيه. مفيش بيانات = بنقول الحقيقة مش بنخترع كود. */
  /* consumed by: زرار «دعوة للفريق» */
  function renderRoomPanel(force) {
    const box = LOBBY3D.box;
    if (!box) return null;
    let pn = box.querySelector('#modes-room');
    const open = force === undefined ? !pn : !!force;
    if (!open) { if (pn) pn.style.display = 'none'; return null; }
    if (!pn) {
      pn = lobbyEl('div', 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:330px;padding:16px;border-radius:14px;background:#0b0e14f2;border:1px solid #ffffff33;z-index:9;font-family:Cairo,sans-serif;color:#fff;text-align:center');
      pn.id = 'modes-room';
      box.appendChild(pn);
    }
    while (pn.firstChild) pn.removeChild(pn.firstChild);
    pn.style.display = 'block';
    const close = lobbyEl('div', 'position:absolute;top:8px;left:10px;opacity:.6;font:700 14px Cairo,sans-serif', '✕');
    close.addEventListener('pointerdown', () => { pn.style.display = 'none'; });
    pn.appendChild(close);
    const r = LOBBY3D.room;
    if (!r) {
      pn.appendChild(lobbyEl('div', 'font:800 15px Cairo,sans-serif;color:#d8b45a;margin-bottom:10px', 'دعوة للفريق'));
      pn.appendChild(lobbyEl('div', 'font:600 12px Cairo,sans-serif;line-height:1.7;color:#cfd6e2',
        'لسه مفيش غرفة شبكة. اللعبة مفيهاش طبقة شبكة (net.js) لحد الآن، فمفيش كود غرفة أو عنوان يتعرض.'));
      return pn;
    }
    pn.appendChild(lobbyEl('div', 'font:800 15px Cairo,sans-serif;color:#d8b45a;margin-bottom:10px', 'ادعُ صحابك'));
    if (r.code) pn.appendChild(lobbyEl('div', 'font:800 30px Cairo,sans-serif;letter-spacing:4px;margin:6px 0', r.code));
    if (r.ip) pn.appendChild(lobbyEl('div', 'font:700 13px Cairo,sans-serif;direction:ltr;margin:4px 0', r.ip + (r.port ? ':' + r.port : '')));
    pn.appendChild(lobbyEl('div', 'font:600 11px Cairo,sans-serif;color:#aab4c4;line-height:1.7;margin-top:8px',
      'خلّي صحابك على نفس شبكة الهوت سبوت، وبعدين يدخلوا العنوان ده عندهم.'));
    const cp = lobbyEl('div', 'margin-top:12px;padding:9px;border-radius:9px;background:#ffd93d;color:#101010;font:800 13px Cairo,sans-serif', 'انسخ الكود');
    cp.addEventListener('pointerdown', () => {
      try { navigator.clipboard.writeText(r.code || (r.ip + (r.port ? ':' + r.port : ''))); cp.textContent = 'اتنسخ ✓'; } catch (e) {}
    });
    pn.appendChild(cp);
    return pn;
  }

  /* احتياطي بسيط لو char_01.glb ما وصلش */
  function lobbyFigure(color) {
    const g = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color: new THREE.Color(color) });
    const dark = new THREE.MeshLambertMaterial({ color: 0x1b2230 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.5, 6, 12), mat);
    torso.position.y = 1.08;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), mat);
    head.position.y = 1.62;
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.7, 10), dark);
    legL.position.set(-0.1, 0.36, 0);
    const legR = legL.clone(); legR.position.x = 0.1;
    g.add(torso, head, legL, legR);
    g.userData = { torso, head };
    return g;
  }

  function lobbyEl(tag, css, text) {
    const d = document.createElement(tag);
    if (css) d.style.cssText = css;
    if (text != null) d.textContent = text;
    return d;
  }

  /* أرض + مبنى + سور + شجر + سما بغيوم — مش استوديو */
  function lobbyBuild() {
    LOBBY3D.w = (typeof window !== 'undefined' ? window.innerWidth : 900);
    LOBBY3D.h = (typeof window !== 'undefined' ? window.innerHeight : 560);
    LOBBY3D.scene = new THREE.Scene();
    LOBBY3D.cam = new THREE.PerspectiveCamera(30, LOBBY3D.w / LOBBY3D.h, 0.1, 200);
    try {
      const cv = document.createElement('canvas');
      cv.width = 512; cv.height = 256;
      const cx = cv.getContext('2d');
      const gr = cx.createLinearGradient(0, 0, 0, 256);
      gr.addColorStop(0, '#2f5f96'); gr.addColorStop(0.45, '#6d9ecb'); gr.addColorStop(0.72, '#b9c9d2'); gr.addColorStop(1, '#e3d6bb');
      cx.fillStyle = gr; cx.fillRect(0, 0, 512, 256);
      /* غيوم */
      cx.globalAlpha = 0.85;
      for (let i = 0; i < 26; i++) {
        const x = (i * 137) % 512, y = 20 + ((i * 61) % 110), r = 26 + ((i * 17) % 42);
        const rg = cx.createRadialGradient(x, y, 1, x, y, r);
        rg.addColorStop(0, 'rgba(255,255,255,.95)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = rg;
        cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill();
      }
      cx.globalAlpha = 1;
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 16),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false }));
      LOBBY3D.scene.add(sky);
      LOBBY3D.scene.fog = new THREE.Fog(0xb9c8d4, 34, 130);
    } catch (e) { LOBBY3D.scene.background = new THREE.Color(0x8fb4d6); }

    LOBBY3D.scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x4a4436, 1.0));
    const sun = new THREE.DirectionalLight(0xfff2d0, 2.6);
    sun.position.set(-6, 9, 7);
    LOBBY3D.scene.add(sun);
    const fill = new THREE.DirectionalLight(0xbcd2ff, 0.7);
    fill.position.set(5, 4, -6);
    LOBBY3D.scene.add(fill);

    const add = (geo, mat, x, y, z, ry) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (ry) m.rotation.y = ry; LOBBY3D.scene.add(m); return m;
    };
    /* ضباب بيدمج الأرض البعيدة في السما — قبل كده كانت الخلفية شريط رمادي مسطّح */
    try { LOBBY3D.scene.fog = new THREE.Fog(0xcfe0ec, 24, 78); } catch (e) {}
    /* أرض رملية + بقعة عشب */
    const ground = add(new THREE.CircleGeometry(80, 40), new THREE.MeshLambertMaterial({ color: 0x9a8a63 }), 0, 0, 0);
    ground.rotation.x = -Math.PI / 2;
    add(new THREE.CircleGeometry(16, 32), new THREE.MeshLambertMaterial({ color: 0x6f7f4a }), 0, 0.01, -4).rotation.x = -Math.PI / 2;
    /* مبنى خرساني على الشمال + سور + برج */
    const conc = new THREE.MeshLambertMaterial({ color: 0xa9a394 });
    const conc2 = new THREE.MeshLambertMaterial({ color: 0x8d8778 });
    add(new THREE.BoxGeometry(9, 7, 7), conc, -11.5, 3.5, -12);
    add(new THREE.BoxGeometry(9.6, 0.4, 7.6), conc2, -11.5, 7.2, -12);
    add(new THREE.BoxGeometry(0.3, 1.8, 1.3), conc2, -9.6, 4.6, -8.4);    // شباك
    add(new THREE.BoxGeometry(0.3, 1.8, 1.3), conc2, -8.0, 4.6, -8.4);
    add(new THREE.BoxGeometry(18, 2.6, 0.35), conc2, 4, 1.3, -13);         // سور
    add(new THREE.BoxGeometry(0.35, 2.6, 12), conc2, 13, 1.3, -7);
    add(new THREE.BoxGeometry(10, 3.6, 6), conc, 13.5, 1.8, -18);          // مبنى تاني على اليمين
    add(new THREE.BoxGeometry(2.6, 7, 2.6), conc2, 8, 3.5, -16);           // برج
    add(new THREE.BoxGeometry(3.4, 0.35, 3.4), conc, 8, 7.2, -16);
    /* شجر: جذع + كتل ورق */
    const trunk = new THREE.MeshLambertMaterial({ color: 0x6b5334 });
    const leaf = new THREE.MeshLambertMaterial({ color: 0x4a6b34 });
    const tree = (x, z, h) => {
      add(new THREE.CylinderGeometry(0.16, 0.22, h, 8), trunk, x, h / 2, z);
      add(new THREE.SphereGeometry(1.25, 10, 8), leaf, x, h + 0.55, z);
      add(new THREE.SphereGeometry(0.95, 10, 8), leaf, x + 0.85, h + 0.15, z + 0.3);
    };
    tree(-4.6, -9.2, 2.6); tree(4.9, -10.4, 2.3); tree(-12.5, -7.5, 2.9); tree(12.2, -12.5, 2.6); tree(2.2, -15, 2.2);
    /* صناديق على الأرض */
    const crate = new THREE.MeshLambertMaterial({ color: 0x7a6142 });
    add(new THREE.BoxGeometry(1.1, 1.1, 1.1), crate, 3.6, 0.55, -3.2, 0.4);
    add(new THREE.BoxGeometry(1.1, 1.1, 1.1), crate, 4.4, 0.55, -4.1, 0.9);

    lobbySpawn();
  }

  /* الجندي في النص + السلاح في إيده */
  function lobbySpawn() {
    if (LOBBY3D.fig) { try { LOBBY3D.scene.remove(LOBBY3D.fig); } catch (e) {} LOBBY3D.fig = null; }
    let f = null;
    try { f = character.make(0, { height: 1.75 }); } catch (e) { f = null; }
    if (!f) f = lobbyFigure(SQ_COLORS[0]);
    f.position.set(0, 0, 0);
    f.rotation.y = 0;
    LOBBY3D.scene.add(f);
    LOBBY3D.fig = f;
    /* لو الـGLB لسه بيتحمّل: نستبدل بالجندي الحقيقي أول ما يوصل */
    try {
      const pr = character.preload();
      if (pr && pr.then) pr.then(() => { if (LOBBY3D.on && LOBBY3D.fig && !LOBBY3D.fig.userData.variant) lobbySpawn(); });
    } catch (e) {}
    lobbyWeapon(f);
  }

  /* السلاح: بنلاقي عظمة الإيد اليمين ونعلّق الموديل عليها (مش على الأرض) */
  function lobbyWeapon(fig) {
    if (!fig || typeof THREE === 'undefined') return;
    try {
      if (LOBBY3D.weapon && LOBBY3D.weapon.parent) LOBBY3D.weapon.parent.remove(LOBBY3D.weapon);
      let hand = null;
      fig.traverse(o => {
        if (hand || !o.isBone) return;
        const n = String(o.name || '').toLowerCase();
        if (/(hand|wrist).*r\b|right.*hand|hand_r|handr/.test(n)) hand = o;
      });
      if (!hand) fig.traverse(o => { if (!hand && o.isBone && /hand/.test(String(o.name || '').toLowerCase())) hand = o; });
      new GLTFLoader().load('assets/wpn/weapons/wpn_akm.glb', g => {
        const m = g.scene;
        m.scale.setScalar(0.62);
        m.position.set(0.16, 1.02, 0.26);
        m.rotation.set(0.12, 0.18, 0.62);
        fig.add(m);          // مربوط بالشخصية: بيتحرك مع النَفَس
        LOBBY3D.weapon = m;
      }, undefined, () => {});
    } catch (e) {}
  }

  /* consumed by: requestAnimationFrame في lobbyShow */
  function lobbyFrame() {
    if (!LOBBY3D.on || !LOBBY3D.renderer) return;
    LOBBY3D.raf = requestAnimationFrame(lobbyFrame);
    LOBBY3D.t += 0.016;
    const t = LOBBY3D.t;
    /* كاميرا على مستوى الصدر/العين — الشخصية كاملة في النص */
    const sway = Math.sin(t * 0.35) * 0.12;
    LOBBY3D.cam.position.set(sway * 0.3, 1.2, 4.5);
    LOBBY3D.cam.lookAt(0, 0.92, 0);
    try { character.update(0.016); } catch (e) {}
    const f = LOBBY3D.fig;
    if (f && f.userData && f.userData.torso) {
      const breath = Math.sin(t * 1.9);
      f.position.y = Math.sin(t * 1.5) * 0.012;
      f.userData.torso.scale.set(1 + breath * 0.02, 1 + breath * 0.035, 1 + breath * 0.02);
      if (f.userData.head) f.userData.head.rotation.y = Math.sin(t * 0.5) * 0.14;
    }
    LOBBY3D.renderer.render(LOBBY3D.scene, LOBBY3D.cam);
  }

  /* consumed by: flow(true) — أول شاشة قبل اختيار الوضع */
  function lobbyShow() {
    if (typeof document === 'undefined' || typeof THREE === 'undefined') return null;
    let box = document.getElementById('modes-lobby3d');
    if (!box) {
      box = document.createElement('div');
      box.id = 'modes-lobby3d';
      box.style.cssText = 'position:fixed;inset:0;z-index:99998;background:#0b0e14;direction:rtl;font-family:Cairo,sans-serif;color:#fff;overflow:hidden';
      const Z = 'z-index:3;';
      const shadow = 'text-shadow:0 2px 6px #000;';

      /* فوق يمين: صندوق المكافآت والعملات */
      const top = lobbyEl('div', 'position:absolute;top:12px;right:14px;display:flex;gap:8px;align-items:center;' + Z);
      const chip = (t) => lobbyEl('div', 'display:flex;align-items:center;gap:6px;min-height:44px;padding:6px 10px;border-radius:9px;background:#00000066;border:1px solid #ffffff2e;font:700 13px Cairo,sans-serif;' + shadow, t);
      top.appendChild(chip('صندوق المكافآت'));
      top.appendChild(chip('عملات ٠'));
      top.appendChild(chip('جواهر ٠'));
      box.appendChild(top);

      /* فوق شمال: إغلاق */
      const close = lobbyEl('div', 'position:absolute;top:12px;left:14px;padding:6px 12px;border-radius:10px;background:#00000066;border:1px solid #ffffff2e;' + Z, '✕');
      close.addEventListener('pointerdown', () => lobbyHide());
      box.appendChild(close);

      /* شمال: قايمة الفريق */
      /* max-height عشان قايمة الفريق ما تدخلش تحت START بعد ما الأزرار كبرت (٥:٠٥) */
      const team = lobbyEl('div', 'position:absolute;top:54px;left:12px;width:212px;bottom:158px;overflow-y:auto;box-sizing:border-box;padding:8px;border-radius:12px;background:#00000055;border:1px solid #ffffff24;' + Z);
      const th = lobbyEl('div', 'display:flex;justify-content:space-between;font:700 13px Cairo,sans-serif;color:#d8b45a;margin-bottom:8px');
      th.appendChild(lobbyEl('div', null, 'الفريق'));
      const hc = lobbyEl('div', null, '١/٤');
      hc.setAttribute('data-team-count', '');
      th.appendChild(hc);
      team.appendChild(th);
      /* اسم اللاعب الحقيقي — هو اللي بيظهر في القايمة بدل أي اسم وهمي */
      const nmIn = document.createElement('input');
      nmIn.value = playerName();
      nmIn.maxLength = 14;
      nmIn.placeholder = 'اسمك';
      nmIn.setAttribute('dir', 'rtl');
      nmIn.style.cssText = 'width:100%;box-sizing:border-box;margin-bottom:6px;padding:4px 8px;border-radius:8px;background:#00000066;border:1px solid #ffffff33;color:#fff;font:600 12px Cairo,sans-serif;direction:rtl;outline:none';
      nmIn.addEventListener('input', () => setPlayerName(nmIn.value));
      team.appendChild(nmIn);
      const rows = lobbyEl('div', 'display:flex;flex-direction:column;gap:4px');
      rows.setAttribute('data-team-rows', '');
      team.appendChild(rows);
      /* اختيار اللون (أحمر/أخضر) */
      const teams = lobbyEl('div', 'display:flex;gap:6px;margin-top:6px');
      TEAM_VISIBLE.forEach(c => {
        const d = lobbyEl('div', 'flex:1;display:flex;align-items:center;justify-content:center;min-height:46px;text-align:center;padding:6px;border-radius:8px;font:700 13px Cairo,sans-serif;background:' + TEAM_COLORS[c] + '33;border:1px solid ' + TEAM_COLORS[c] + ';color:' + TEAM_COLORS[c], TEAM_LABELS[c]);
        d.dataset.team = c;
        d.addEventListener('pointerdown', () => lobbyPickTeam(c));
        teams.appendChild(d);
      });
      team.appendChild(teams);   /* الألوان فوق الأزرار عشان ما تدخلش تحت START */
      const acts = lobbyEl('div', 'display:flex;gap:6px;margin-top:6px');
      /* معيار اللمس ٤٤px على الأقل (قرار علي ٥:٠٥) */
      const act = (t) => lobbyEl('div', 'flex:1;display:flex;align-items:center;justify-content:center;min-height:46px;text-align:center;padding:6px;border-radius:10px;background:#ffffff1c;border:1px solid #ffffff2a;font:700 13px Cairo,sans-serif', t);
      acts.appendChild(act('إضافة صديق'));
      const inv = act('دعوة للفريق');
      inv.style.cursor = 'pointer';
      inv.addEventListener('pointerdown', () => renderRoomPanel());
      acts.appendChild(inv);
      team.appendChild(acts);
      box.appendChild(team);

      /* تحت شمال: START + سطر المود */
      const bl = lobbyEl('div', 'position:absolute;bottom:12px;left:14px;display:flex;flex-direction:column;gap:6px;' + Z);
      const start = lobbyEl('div', 'width:196px;padding:14px 0;text-align:center;border-radius:8px;background:#ffd93d;color:#101010;font:800 26px Cairo,sans-serif;letter-spacing:1px;box-shadow:0 4px 14px #0008', 'START');
      start.addEventListener('pointerdown', () => { LOBBY3D.skip = true; FLOW.step = 2; lobbyHide(); flow(true); });
      bl.appendChild(start);
      const mode = lobbyEl('div', 'display:flex;align-items:center;gap:8px;padding:6px;border-radius:9px;background:#00000066;border:1px solid #ffffff24');
      const thumb = lobbyEl('div', 'width:44px;height:32px;border-radius:5px;background:linear-gradient(135deg,#8a7a56,#5c5138);border:1px solid #ffffff33');
      mode.appendChild(thumb);
      const mt = lobbyEl('div', 'display:flex;flex-direction:column;line-height:1.25');
      mt.appendChild(lobbyEl('div', 'font:800 13px Cairo,sans-serif;color:#fff', LOBBY3D.modeName));
      mt.appendChild(lobbyEl('div', 'font:600 11px Cairo,sans-serif;color:#c9c2b2', LOBBY3D.modeRank));
      /* مفيش وضع مصنّف خالص (قرار علي ٥:٠٠) — السطر فضل «ساحة / غير مصنّف» وبس */
      mode.appendChild(mt);
      bl.appendChild(mode);
      box.appendChild(bl);

      /* تحت يمين: MISSIONS / INVENTORY */
      /* ١٢px فاصل عن سطر المود (قرار علي ٦:٠١) */
      const br = lobbyEl('div', 'position:absolute;bottom:34px;right:16px;display:flex;gap:22px;' + Z);
      br.appendChild(lobbyEl('div', 'font:800 15px Cairo,sans-serif;letter-spacing:1px;' + shadow, 'MISSIONS'));
      br.appendChild(lobbyEl('div', 'font:800 15px Cairo,sans-serif;letter-spacing:1px;' + shadow, 'INVENTORY'));
      box.appendChild(br);

      (document.body || document.documentElement).appendChild(box);
    }
    box.style.display = 'block';
    LOBBY3D.box = box;
    renderLobbyTeam();
    try {
      if (!LOBBY3D.renderer) {
        LOBBY3D.renderer = new THREE.WebGLRenderer({ antialias: true });
        LOBBY3D.renderer.setPixelRatio(Math.min((typeof devicePixelRatio !== 'undefined' ? devicePixelRatio : 1), 2));
        LOBBY3D.renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;z-index:1';
        box.appendChild(LOBBY3D.renderer.domElement);
      }
      LOBBY3D.renderer.setSize(LOBBY3D.w || (typeof window !== 'undefined' ? window.innerWidth : 900),
        LOBBY3D.h || (typeof window !== 'undefined' ? window.innerHeight : 560));
      if (!LOBBY3D.scene) lobbyBuild();
      LOBBY3D.on = true;
      if (!LOBBY3D.raf) lobbyFrame();
    } catch (e) {}
    return box;
  }

  /* consumed by: أزرار اللون في اللوبي — بتضبط FLOW.faction ولوّن دواير الجنود */
  function lobbyPickTeam(id) {
    const team = TEAM_COLORS[id] ? id : 'green';
    LOBBY3D.team = team;
    TEAM_PICK.color = team;
    FLOW.faction = team === 'green' ? 'green' : 'red';
    const col = teamColorOf(team);
    (LOBBY3D.pads || []).forEach((pad, i) => {
      try {
        pad.material.color = new THREE.Color(i === 0 ? col : SQ_COLORS[i % SQ_COLORS.length]);
        pad.material.opacity = i === 0 ? 0.55 : 0.3;
      } catch (e) {}
    });
    try {
      const box = LOBBY3D.box;
      if (box) for (const d of box.querySelectorAll('[data-team]')) {
        const on = d.dataset.team === team;
        d.style.background = (on ? '#ffffff26' : '#ffffff08');
        d.style.fontWeight = on ? '800' : '600';
      }
    } catch (e) {}
    return team;
  }

  function lobbyHide() {
    LOBBY3D.on = false;
    if (LOBBY3D.raf) { try { cancelAnimationFrame(LOBBY3D.raf); } catch (e) {} LOBBY3D.raf = 0; }
    try { const b = document.getElementById('modes-lobby3d'); if (b) b.style.display = 'none'; } catch (e) {}
  }

  const api = {
    version: '1.0',
    MODES, PRESETS, TIMES, TICKET_MAX,
    start, stop, rematch, finish, update,
    state, settings, preview, menu, hudText, scoreboard, recordOf, roster, topKiller, netStats,
    reportKill, reportDeath, reportRespawn, reportShot, reportHit, creditKillDamage,
    setEntities: applyEntities, setMap, setConfig, setTime, setPlayerCount, setTeams,
    spawnPoint, canRespawn, outside, zone: () => S.zone, rulesLines,
    applyWeather, dropAirdrop, startRedZone, spectateTargets, endRound, picker, flow, flowState, flowStart,
    botPlan, friendsList: friendsLoad, friendsRemember, friendsForget, mapScaleFor, mapScale, encodeRules, decodeRules, clampSpeed, lobbyStart, lobbyTick, lobbyStep, lobbyState: () => ({ on: LOBBY.on, left: LOBBY.left, done: LOBBY.done, secs: LOBBY.secs }), flowPlane,
    airstrike, ladderState, ladderAdvance, zoneTimeline, zonePlan: ZONE_PLAN, flare, openCrate, applyNvg, buildMarks, clearMarks, tickMarks, marksDebug: () => ({ mesh: !!MARKS.mesh, phase: S.phase, human: S.humanId, team: (S.players.find(p => p.id === S.humanId) || {}).team, ents: (typeof ctx.entities === 'function' ? (ctx.entities() || []).length : -1), scene: !!sceneOf(), blocks: MARKS.boxes ? MARKS.boxes.length : -1, last: MARKS.last || null }),
    namesState: () => ({ shown: NAMES.pool.filter(e => e.style.display === 'block').length, cam: !!camOf() }),
    marksState: () => ({ count: MARKS.mesh ? MARKS.mesh.count : 0, max: MARKS.max, range: MARK_RANGE }),
    MODE_ORDER, maxPlayersFor, ARENA_CFG,
    points: () => S.points, waves: () => S.waves,
    on, off, destroy,
    botCustomAt, setBotName, setBotVariant, botLook, playerName, setPlayerName, setLobbyRoster, setRoomInfo, roomInfo: () => LOBBY3D.room, renderLobbyTeam, TEAM_COLORS, TEAM_ORDER, TEAM_VISIBLE, teamColorOf, rivalColorOf, teamPick: () => TEAM_PICK.color,
    nametags: (v) => { if (v === 'team' || v === 'all' || v === 'none') NAMETAGS.mode = v; return NAMETAGS.mode; },
    lobby: lobbyShow, lobbyHide, lobbyPlan, lobbyPickTeam, lobby3dState: () => ({ on: LOBBY3D.on, fig: !!LOBBY3D.fig, weapon: !!LOBBY3D.weapon, variant: LOBBY3D.fig && LOBBY3D.fig.userData ? (LOBBY3D.fig.userData.variant || null) : null, t: LOBBY3D.t, camX: LOBBY3D.cam ? +LOBBY3D.cam.position.x.toFixed(2) : 0 }),
    config: () => (S.cfg ? Object.assign({}, S.cfg) : null),
    phase: () => S.phase
  };
  api.__state = S;
  try { pickerButton(); } catch (e) {}
  try { if (typeof window !== 'undefined') window.__MODES = api(); } catch (e) {}
  return api;
}

/* ------------------------------ الصادرات ------------------------------ */
let INST = null;

let CUR = null;    // ٣: آخر instance — أحداث الضرر/الطلقات بتتغذى عليها
let WIRED = false; // ٣: الاشتراك في الأحداث مرة واحدة بس

export function init(ctx) {
  // شريط المود مصدره الوحيد هنا: نضّف أي نسخة قديمة قبل الإنشاء
  if (typeof document !== 'undefined') {
    try {
      const dup = document.querySelectorAll('#modehud');
      for (let i = 0; i < dup.length; i++) if (dup[i].parentNode) dup[i].parentNode.removeChild(dup[i]);
    } catch (e) {}
  }
  INST = create(ctx || {});
  /* ٣: تغذية الأرقام من الأحداث — self-wired عشان مفيش ملف تاني لازم يتلمس */
  CUR = INST;   // آخر نسخة initialized — الأحداث بتتغذى عليها (مش على نسخة قديمة)
  try {
    if (WIRED) throw 0;   // الاشتراك مرة واحدة بس: init بيتنادى أكتر من مرة وكل اشتراك بيضاعف الأرقام
    WIRED = true;
    busOn('hit', (d) => { try { if (d && d.by === 'player' && d.damage > 0 && CUR) CUR.reportHit(d.damage, !!d.head, d.target); } catch (e) {} });
    busOn('shot', (d) => { try { if (CUR) CUR.reportShot(!!(d && d.hit)); } catch (e) {} });
  } catch (e) {}
  // الفريق والإحياء والشات: وحدة تانية على نفس المحرّك (بتشيل نفسها لو حاجة ناقصة)
  try { SQUAD_API = squad.init({ game: SQ_GAME, api: INST }); } catch (e) { if (typeof console !== 'undefined') console.warn('[modes] squad', e); }
  if (ctx && typeof ctx.register === 'function') {
    try { ctx.register('modes', INST); } catch (e) {}
  }
  if (typeof window !== 'undefined' && window) {
    try { window.__MODES = INST; } catch (e) {}
  }
  return INST;
}
export function update(dt, now) {
  if (INST) INST.update(dt, now);
  try { squad.update(dt); } catch (e) {}
}
export function start(cfg) { return INST ? INST.start(cfg) : null; }
export function stop(reason) { return INST ? INST.stop(reason) : null; }
export function state() { return INST ? INST.state() : null; }
export function hudText() { return INST ? INST.hudText() : null; }
export function menu() { return INST ? INST.menu() : null; }
export function roster() { return INST ? INST.roster() : []; }
export function settings() { return INST ? INST.settings() : null; }
export function preview(cfg) { return INST ? INST.preview(cfg) : null; }
export function scoreboard() { return INST ? INST.scoreboard() : []; }
export function topKiller() { return INST ? INST.topKiller() : null; }
export function netStats(id, st) { return INST ? INST.netStats(id, st) : null; }
export function reportKill(a, b, i) { return INST ? INST.reportKill(a, b, i) : null; }
export function reportDeath(v, i) { return INST ? INST.reportDeath(v, i) : null; }
export function reportRespawn(id) { return INST ? INST.reportRespawn(id) : false; }
export function reportShot(hit) { return INST ? INST.reportShot(hit) : null; }
export function setEntities(list) { if (INST) INST.setEntities(list); }
export function rulesLines(cfg) { return INST ? INST.rulesLines(cfg) : []; }
export function setMap(json) { return INST ? INST.setMap(json) : null; }
export function setConfig(patch) { return INST ? INST.setConfig(patch) : null; }
export function setTime(m) { return INST ? INST.setTime(m) : null; }
export function spawnPoint(t, i) { return INST ? INST.spawnPoint(t, i) : { x: 0, z: 0, yaw: 0 }; }
export function canRespawn(t) { return INST ? INST.canRespawn(t) : false; }
export function on(ev, fn) { return INST ? INST.on(ev, fn) : () => {}; }
export function off(ev, fn) { return INST ? INST.off(ev, fn) : null; }
export function zone() { return INST ? INST.zone() : null; }
/* إعداد جاهز لمباراة ساحة زي ببجي أرينا — ٤×٤ على خريطة الساحة، ١٠ دقايق، ٤٠ قتلة.
   البوتات مش جوّاه: اللي بينادي بيحدد botCount/botSide (لاعب لوحده = ٧ بوتات).
   consumed by: — لسه مفيش مستهلك. المنادي الحالي (menu.js) بيشتق الوضع من الخريطة
   (map_classic_falcon = كلاسيك) واللوبي (#modes-flow) افتراضه كلاسيك كمان. */
export const ARENA_CFG = {
  mode: 'arena', map: 'map_arena_saqr', teams: 2, teamCounts: [4, 4], squadSize: 4,
  timeMinutes: 10, scoreLimit: 40, respawn: 'infinite', respawnDelay: 1000
};

export { MODES, PRESETS, TIMES };

export default {
  init, update, start, stop, state, hudText, menu, settings, preview, scoreboard, roster,
  reportKill, reportDeath, reportRespawn, reportShot, setEntities, setMap, setConfig, topKiller, netStats,
  setTime, spawnPoint, canRespawn, on, off, zone, MODES, PRESETS, TIMES
};
