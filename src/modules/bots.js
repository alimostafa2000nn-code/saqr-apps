// ============================================================================
// حرب صقر — وحدة البوتات | src/modules/bots.js
// ----------------------------------------------------------------------------
// ذكاء البوتات: ٥ مستويات صعوبة، حالات (دورية / توجه لصوت / ساتر / لوت /
// قيادة عربية)، خط نظر حقيقي على تصادم المباني، فرق (عدو أحمر / صديق أخضر)،
// أسماء عربية، والبوتات بتتخانق مع بعض.
//
// الواجهة (PLAN.md، المستوى ٢، بند ٦):
//   init(ctx) -> {spawn(n, level, opts), update(dt, P), list()}
//   ctx = {scene, boxes, world, ballistics, onKill, onPlayerHit, hurt}
//   ctx اختياري إضافي (لو الوحدة موجودة): effects, loot, vehicles, audio,
//   player, toast, mapJson, spawns, bounds
//   كل حاجة اختيارية ما عدا القليل: الوحدة بتشتغل لوحدها لو باقي الوحدات مش موجودة.
//
// ARCH: البوتات — ٥ مستويات (مبتدئ/سهل/متوسط/صعب/خبير — أسماء bot_level_1..5) بجدول كامل، حالات
//   دورية/صوت/ساتر/لوت/عربية، خط نظر OBB على تصادم المباني، فرق أحمر/أخضر،
//   أسماء عربية، قتال بين الفرق، حركة بتصادم ومراوغة.
// REQS: ٦٦ (بوتات لما مفيش لاعبين)، ٦٨ (اسم ولون لكل بوت)، ٦٩/١٥٠ (٥ مستويات)،
//   ٧٠/١٢٧ (تصحيح ٣ -> ٥)، ١٥٨ (أسماء عربية)، ٢٠٩ (أنماط بوتات)،
//   ٤٥ (دورية بعربية)، ٢٩٥ (إظهار/إخفاء الأسماء)، ٣١١ (إحصائيات لكل بوت).
//
// صفر نت: مفيش أي fetch. مفيش مكتبات جديدة: three بس.
// ============================================================================
import * as THREE from 'three';
import { get, register } from '../shared.js';
import { pointBoxes, segmentBoxes } from '../spatial.js';
import * as chars from './character.js';

/* 514: قنبلة على آخر مكان شاف فيه اللاعب — بترجع true بس لو قنبلة اترمت فعلًا.
   ctx.grenadeAt بيرجّع false وهو مش موصول (main.js:1036)، فبنكمل على
   grenades.throwAt ثم الپابليك هوك window.__GREN.throwAt. */
export function nadeAt(b, x, z, ctx, getMod) {
  const team = b && b.team;
  const ga = ctx && ctx.grenadeAt;
  if (typeof ga === 'function') { try { if (ga(x, z, team) === true) return true; } catch (e) {} }
  let gr = null;
  try { gr = getMod ? getMod('grenades') : null; } catch (e) {}
  if (gr && typeof gr.throwAt === 'function') { try { if (gr.throwAt(x, z, team) === true) return true; } catch (e) {} }
  const h = (typeof window !== 'undefined') ? window.__GREN : null;
  if (h && typeof h.throwAt === 'function') { try { return h.throwAt(x, z, team) === true; } catch (e) {} }
  return false;
}

// ---------------------------------------------------------------------------
// ١) جدول الصعوبة — كل مستوى رقمه مختلف في كل خانة
// ---------------------------------------------------------------------------
// react  = زمن رد الفعل (مللي ثانية) قبل أول طلقة بعد ما يشوف الهدف
// err    = خطأ التصويب (راديان، بيتكبر مع المسافة)
// dmg    = الضرر في الطلقة
// rpm    = معدل النار (طلقة/دقيقة)
// spd    = سرعة الحركة (م/ث)
// hp     = الصحة
// range  = مدى الرؤية (متر)
// burst  = طول الرشقة (عدد الطلقات)
// rest   = الراحة بين الرشقات (مللي)
// turn   = سرعة اللف (راديان/ث)
// fov    = زاوية الرؤية (درجة، كاملة)
// hear   = مدى السمع (متر)
// coverSkill = احتمال إنه يروح ساتر (٠..١)
// lootGreed  = مدى انجذابه للوت (متر)
// vehSkill   = احتمال إنه ياخد العربية (٠..١)
// strafeSkill= جودة المراوغة (٠..١)
// moveErr    = عقوبة الدقة وهو بيتحرك (٠..١)
export const DIFF = [
  { key: 'easy', i18nKey: 'bot_level_1', ar: 'مبتدئ',    react: 850, err: 0.085, dmg: 8,  rpm: 260, spd: 2.1, hp: 90,  range: 45,  burst: 3, rest: 950, turn: 2.2, fov: 100, hear: 28, coverSkill: 0.15, lootGreed: 8,  vehSkill: 0.10, strafeSkill: 0.25, moveErr: 0.60 },
  { key: 'normal', i18nKey: 'bot_level_2', ar: 'سهل',   react: 600, err: 0.060, dmg: 10, rpm: 360, spd: 2.7, hp: 100, range: 60,  burst: 4, rest: 750, turn: 3.0, fov: 115, hear: 38, coverSkill: 0.35, lootGreed: 12, vehSkill: 0.30, strafeSkill: 0.40, moveErr: 0.50 },
  { key: 'hard', i18nKey: 'bot_level_3', ar: 'متوسط',    react: 420, err: 0.042, dmg: 12, rpm: 470, spd: 3.2, hp: 110, range: 75,  burst: 5, rest: 600, turn: 3.8, fov: 130, hear: 48, coverSkill: 0.55, lootGreed: 16, vehSkill: 0.50, strafeSkill: 0.55, moveErr: 0.42 },
  { key: 'pro', i18nKey: 'bot_level_4', ar: 'صعب',   react: 300, err: 0.026, dmg: 15, rpm: 560, spd: 3.6, hp: 120, range: 90,  burst: 6, rest: 480, turn: 4.6, fov: 145, hear: 58, coverSkill: 0.75, lootGreed: 20, vehSkill: 0.70, strafeSkill: 0.70, moveErr: 0.35 },
  { key: 'legend', i18nKey: 'bot_level_5', ar: 'خبير', react: 190, err: 0.014, dmg: 17, rpm: 650, spd: 4.0, hp: 140, range: 110, burst: 8, rest: 360, turn: 5.4, fov: 160, hear: 70, coverSkill: 0.90, lootGreed: 24, vehSkill: 0.85, strafeSkill: 0.85, moveErr: 0.28 },
];
export const LEVELS = DIFF.map(d => d.ar);   // مبتدئ/سهل/متوسط/صعب/خبير — من strings_ar.json

// أنماط البوت (REQS ٢٠٩): كل بوت بياخد نمط، والنمط بيغيّر مسافة القتال والرشقة
export const STYLES = {
  aggressive: { ar: 'عدواني', pref: 7,  burstMul: 1.3, coverMul: 0.55, chaseMul: 1.25 },
  cautious:   { ar: 'حذر',   pref: 15, burstMul: 1.0, coverMul: 1.45, chaseMul: 0.85 },
  sniper:     { ar: 'قناص',  pref: 32, burstMul: 0.4, coverMul: 1.20, chaseMul: 0.60 },
};
const STYLE_KEYS = ['aggressive', 'cautious', 'sniper'];

// 522: البوت بيغيّر سلاحه حسب المسافة. مش بنلمس جدول الصعوبة — بنغيّر الميش
// والمدى والضرر ومعدل النار بس، فالسلوك بيتغيّر من غير ما نكسر توازن المستويات.
const BOT_LOADOUT = {
  close: { id: 'shotgun', range: 14,  dmgMul: 1.35, rpmMul: 0.75, burstMul: 0.55 },
  mid:   { id: 'akm',     range: 60,  dmgMul: 1.00, rpmMul: 1.00, burstMul: 1.00 },
  far:   { id: 'mosin',   range: 120, dmgMul: 1.25, rpmMul: 0.45, burstMul: 0.34 },
};
function loadoutFor(dist) {
  return dist <= 12 ? BOT_LOADOUT.close : dist <= 45 ? BOT_LOADOUT.mid : BOT_LOADOUT.far;
}
function wpnRange(b) { return b.wpn ? Math.min(b.d.range, b.wpn.range) : b.d.range; }
function wpnDmg(b) { return b.d.dmg * (b.wpn ? b.wpn.dmgMul : 1); }
function wpnRpm(b) { return b.d.rpm * (b.wpn ? b.wpn.rpmMul : 1); }
function wpnBurst(b) {
  const st = STYLES[b.style] || STYLES.cautious;
  return Math.max(1, Math.round(b.d.burst * (b.wpn ? b.wpn.burstMul : 1) * st.burstMul));
}
// 525: البوت بيستغل تلقيم اللاعب. وحدة الأسلحة مابتـexportش W، فبنقراه من غير ربط جامد.
function playerReloading() {
  try {
    const T = (typeof window !== 'undefined') ? window.__T : null;
    const W = T && T.W;
    return !!(W && W.reloading);
  } catch (e) { return false; }
}
// 515: الدايرة من modes (state().zone). من غير ربط جامد بالوحدة.
function zoneInfo() {
  try { const md = get('modes'); const st = md && md.state ? md.state() : null; return (st && st.zone) || null; } catch (e) { return null; }
}

export const BOT_NAMES = ['فهد', 'صقر', 'نمر', 'ذئب', 'أسد', 'سيف', 'خالد', 'عمر', 'رمزي', 'جبل',
  'شاهين', 'باز', 'ضرغام', 'عقاب', 'حاتم', 'طارق', 'زيد', 'ياسر', 'محمود', 'سليم',
  'غيث', 'مروان', 'بدر', 'ناصر',
  // أسماء حربية زي اللي علي طلبها (النار، وادي النار)
  'النار', 'وادي النار', 'صقر الليل', 'ظل الصحراء', 'سيف الحق', 'ريح الشمال',
  'أسد الوادي', 'برق', 'عاصفة', 'حارس الجبل', 'الشبح', 'ذيب الرمل', 'نجم الصحراء', 'رمح'];

// ---------------------------------------------------------------------------
// ٢) أدوات صغيرة
// ---------------------------------------------------------------------------
const TAU = Math.PI * 2;
const THINK_MS = 110;          // كل بوت بيفكر ٩ مرات في الثانية
let SEED = 20261206;
export function setSeed(n) { SEED = (n >>> 0) || 1; }

/* ٧ ديسمبر — علي ٧:٥٧: «ساحة ببجي والبنوت سلبيين، ما تضربكش». PASSIVE = البوتات أهداف، مش أعداء. */
let PASSIVE = false;
export function setPassive(v) { PASSIVE = !!v; return PASSIVE; }
export function isPassive() { return PASSIVE; }
function rnd() { SEED = (SEED * 1103515245 + 12345) & 0x7fffffff; return SEED / 0x7fffffff; }
function rr(a, b) { return a + rnd() * (b - a); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function angDiff(a, b) { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
function turnToward(cur, want, step) { return cur + clamp(angDiff(cur, want), -step, step); }
function nowMs() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
// ساعة المحاكاة (مللي) — بتتقدم بـ dt مش بساعة الحائط، عشان الاختبار يبقى ثابت
function clk() { return S ? S.t : 0; }
function say(key, fallback, vars) {
  const f = S && S.ctx && typeof S.ctx.t === 'function' ? S.ctx.t : null;
  let s = fallback;
  if (f) { try { const v = f(key, vars); if (v && v !== key) s = v; } catch (e) { /* ignore */ } }
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
  return s;
}

// ---------------------------------------------------------------------------
// ٣) الحالة
// ---------------------------------------------------------------------------
let S = null;   // الحالة النشطة (نسخة واحدة)

const DEF_CFG = {
  enemyShare: 0.5,      // نسبة الأعداء من عدد البوتات
  teams: 2,             // عدد الفرق (٢ = السلوك القديم بالحرف، ٣/٤ = فرق حقيقية)
  look: null,           // دالة (key) → {name, variant} — أسماء وأشكال البوتات من اللوبي
  teamColors: null,     // باليت ألوان الفرق (أرقام hex) — بييجي من modes عن طريق main
  respawnSec: 0,        // ٠ = البوت الميت بيفضل ميت (المود بيقرر)
  friendlyFire: false,
  nameTags: true,
  cover: true,
  loot: true,
  vehicles: false,   // قرار علي ٩:٠١: مفيش عربيات ولا مركبات في اللعبة — التوليد مقفول، الكود زي ما هو
  ownVehicles: true,    // لو مفيش ctx.vehicles: الوحدة بتعمل عربيات من الخريطة
  hear: true,
  ffa: false,           // كل بوت ضد الكل
  maxBots: 40,
  spawnRing: [16, 34],
  buddyRing: [3, 9],
  useMapSpawns: false,  // البوتات تبدأ من نقاط فريق الخريطة بدل حوالين اللاعب
  think: THINK_MS,
};

function makeState(ctx) {
  const boxes = Array.isArray(ctx.boxes) ? ctx.boxes
    : (ctx.world && Array.isArray(ctx.world.boxes)) ? ctx.world.boxes : [];
  const st = {
    ctx,
    scene: ctx.scene || null,
    world: ctx.world || null,
    boxes,
    ballistics: ctx.ballistics || null,
    effects: ctx.effects || null,
    lootApi: ctx.loot || null,
    vehApi: ctx.vehicles || null,
    audio: ctx.audio || null,
    player: ctx.player || null,
    hurt: typeof ctx.hurt === 'function' ? ctx.hurt : null,
    grenadeAt: typeof ctx.grenadeAt === 'function' ? ctx.grenadeAt : null,
    bots: [],
    byMesh: new Map(),
    tagRoot: null,
    level: 1,
    cfg: Object.assign({}, DEF_CFG),
    map: ctx.mapJson || ctx.map || (ctx.world && (ctx.world.mapJson || ctx.world.map)) || null,
    spawns: ctx.spawns || null,
    bounds: 0,
    boxLo: [], boxHi: [],
    vehList: [], vehMode: 'none', vehReady: false,
    kills: 0, deaths: 0, now: 0, t: 0, uid: 0,
    enabled: true,
    stats: { shots: 0, hits: 0 },
    api: null,
  };
  st.bounds = resolveBounds(ctx, st);
  rebuildBoxSets(st);
  if (st.map) { st.spawns = st.spawns || st.map.spawns || null; }
  if (ctx.scene) {
    st.tagRoot = new THREE.Group();
    st.tagRoot.name = 'botTags';
    ctx.scene.add(st.tagRoot);
  }
  return st;
}

function resolveBounds(ctx, st) {
  const num = v => (typeof v === 'number' && v > 0 ? v : null);
  if (num(ctx.bounds)) return ctx.bounds;
  if (ctx.bounds && Array.isArray(ctx.bounds.max)) return Math.min(Math.abs(ctx.bounds.max[0]), Math.abs(ctx.bounds.max[1]));
  const w = st.world || {};
  if (num(w.bound)) return w.bound;
  if (num(w.bounds)) return w.bounds;
  if (w.bounds && Array.isArray(w.bounds.max)) return Math.min(Math.abs(w.bounds.max[0]), Math.abs(w.bounds.max[1]));
  if (st.map && st.map.bounds && Array.isArray(st.map.bounds.max)) return Math.min(Math.abs(st.map.bounds.max[0]), Math.abs(st.map.bounds.max[1]));
  let m = 60;
  for (const b of st.boxes) m = Math.max(m, Math.abs(b.x) + b.w / 2 + 6, Math.abs(b.z) + b.d / 2 + 6);
  return m;
}

function rebuildBoxSets(st) {
  st.boxLo = []; st.boxHi = [];
  for (const b of st.boxes) {
    const h = (b.h === undefined ? 3 : b.h);
    if (h >= 0.8) st.boxLo.push(b);
    if (h >= 1.35) st.boxHi.push(b);
  }
}

// ---------------------------------------------------------------------------
// ٤) التصادم وخط النظر (OBB على تصادم المباني)
// ---------------------------------------------------------------------------
// أعلى سطح مشي تحت البوت — نفس منطق player.js بالظبط (window.__FLOORS من موديول interiors)
const STEP_UP = 0.45;
function floorAt(x, z, feet) {
  const F = window.__FLOORS;
  if (!F || !F.length) return 0;
  let best = 0;
  for (let i = 0; i < F.length; i++) {
    const f = F[i];
    if (f.y > feet + STEP_UP) continue;
    const dx = x - f.x, dz = z - f.z, c = Math.cos(f.r || 0), s = Math.sin(f.r || 0);
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    if (lx <= (f.w || 1) / 2 + 0.2 && lz <= (f.d || 1) / 2 + 0.2 && f.y > best) best = f.y;
  }
  return best;
}

// بوابة المرور: لو الهدف جوّه مجمع والبوت برّه، يعدّي من الباب الأول
function viaDoor(b, tx, tz) {
  const D = window.__DOORS;
  if (!D || !D.length) return null;
  for (let i = 0; i < D.length; i++) {
    const d = D[i];
    const c = Math.cos(d.r || 0), s = Math.sin(d.r || 0);
    const inT = (() => { const dx = tx - d.cx, dz = tz - d.cz; return Math.abs(dx * c - dz * s) < d.w / 2 && Math.abs(dx * s + dz * c) < d.d / 2; })();
    if (!inT) continue;
    const dx = b.x - d.cx, dz = b.z - d.cz;
    const inB = Math.abs(dx * c - dz * s) < d.w / 2 && Math.abs(dx * s + dz * c) < d.d / 2;
    if (inB) return null;                    // البوت جوّه خلاص — يكمّل على طول
    return { x: d.x, z: d.z };               // برّه والهدف جوّه — الباب الأول
  }
  return null;
}

function blocked(x, z, pad) {
  if (Math.abs(x) > S.bounds - 1 || Math.abs(z) > S.bounds - 1) return true;
  const bs = pointBoxes(S.boxes, x, z), p = pad === undefined ? 0.42 : pad;
  for (let i = 0; i < bs.length; i++) {
    const b = bs[i];
    const dx = x - b.x, dz = z - b.z;
    const c = Math.cos(b.r), s = Math.sin(b.r);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + p && Math.abs(lz) < b.d / 2 + p) return true;
  }
  return false;
}

// خط نظر: القطعة (x0,z0)->(x1,z1) بتعدي من غير ما تخبط أي صندوق عالي.
// hMin = أقل ارتفاع بيحجب (1.35 واقف، 0.8 واطي/ساتر).
export function losClear(x0, z0, x1, z1, hMin) {
  if (!S) return true;
  // دخان القنابل بيحجب الرؤية للطرفين (٦٣٤/٨٣٠/٨٩٢) — بيتسأل من grenades.js
  if (typeof window !== 'undefined' && window.__SMOKE_BLOCK && window.__SMOKE_BLOCK(x0, z0, x1, z1)) return false;
  const set = segmentBoxes((hMin === undefined || hMin >= 1.3) ? S.boxHi : S.boxLo, x0, z0, x1, z1);
  for (let i = 0; i < set.length; i++) {
    const b = set[i];
    const c = Math.cos(b.r), s = Math.sin(b.r);
    const ax = (x0 - b.x) * c - (z0 - b.z) * s, az = (x0 - b.x) * s + (z0 - b.z) * c;
    const bx = (x1 - b.x) * c - (z1 - b.z) * s, bz = (x1 - b.x) * s + (z1 - b.z) * c;
    const dx = bx - ax, dz = bz - az, hw = b.w / 2, hd = b.d / 2;
    let t0 = 0, t1 = 1, ok = true;
    if (Math.abs(dx) < 1e-9) { if (ax < -hw || ax > hw) ok = false; }
    else {
      let ra = (-hw - ax) / dx, rb = (hw - ax) / dx;
      if (ra > rb) { const t = ra; ra = rb; rb = t; }
      if (ra > t0) t0 = ra; if (rb < t1) t1 = rb; if (t0 > t1) ok = false;
    }
    if (ok) {
      if (Math.abs(dz) < 1e-9) { if (az < -hd || az > hd) ok = false; }
      else {
        let ra = (-hd - az) / dz, rb = (hd - az) / dz;
        if (ra > rb) { const t = ra; ra = rb; rb = t; }
        if (ra > t0) t0 = ra; if (rb < t1) t1 = rb; if (t0 > t1) ok = false;
      }
    }
    if (ok) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// ٥) الموديل والاسم
// ---------------------------------------------------------------------------
const CAPSULE = new THREE.CapsuleGeometry(0.3, 1.1, 4, 8);
const HEAD_GEO = new THREE.SphereGeometry(0.19, 10, 8);
const GUN_GEO = new THREE.BoxGeometry(0.07, 0.09, 0.62);   // الاحتياطي الإجرائي
const BOT_GUNS = ['akm', 'mk47', 'g36c', 'smg', 'mp5k', 'shotgun', 's1897', 'mosin', 'm24', 'm249', 'mg3', 'p90'];
const FLASH_GEO = new THREE.SphereGeometry(0.09, 6, 5);

// ميش سلاح البوت: wpnmesh.build لو موجود، وإلا الصندوق الإجرائي. ما بيرميش أبدًا.
function botGunMesh(gunId) {
  let wm = null;
  try { wm = (typeof get === 'function') ? get('wpnmesh') : null; } catch (e) { wm = null; }
  if (!wm && typeof window !== 'undefined') wm = window.__WPNMESH || null;
  if (wm && typeof wm.build === 'function') {
    try { const g = wm.build(gunId, { clone: true, proceduralOnly: true }); if (g) return g; } catch (e) { /* بنرجع الإجرائي */ }
  }
  return new THREE.Mesh(GUN_GEO, new THREE.MeshLambertMaterial({ color: 0x24241f }));
}

function teamColor(team) {
  const pal = S.cfg.teamColors;
  if (Array.isArray(pal) && pal.length > 2 && team >= 0 && team < 10) {
    const c = pal[team % pal.length];
    if (typeof c === 'number') return c;
  }
  if (S.cfg.ffa) return team % 2 ? 0xb03426 : 0x8a5a20;
  return team === 1 ? 0xb03426 : 0x2f7a3f;   // عدو أحمر / صديق أخضر
}
function teamAccent(team) {
  const pal = S.cfg.teamColors;
  if (Array.isArray(pal) && pal.length > 2 && team >= 0 && team < 10) {
    const c = pal[team % pal.length];
    if (typeof c === 'number') {
      /* نفس لون الفريق بس أفتح — لمعة الفريق */
      const r = Math.min(255, ((c >> 16) & 255) + 60), g = Math.min(255, ((c >> 8) & 255) + 60), b = Math.min(255, (c & 255) + 60);
      return (r << 16) | (g << 8) | b;
    }
  }
  if (S.cfg.ffa) return 0xd0d0d0;
  return team === 1 ? 0xff6a4a : 0x66d07a;
}

// ---------------------------------------------------------------------------
// ٥ب) جسم البوت: نسخة من تنويعات اللاعب بدل الكبسولة
// ---------------------------------------------------------------------------
// الكبسولة m تفضل هي الجسم اللي بيتحرك وبيتحسب عليه الارتفاع والتصادم زي ما هو
// (syncMesh / floorAt / STAND_Y مش متغيرين)، والموديل بيتركب جواها كطفل وبيتغطى
// لون الكبسولة وبس. يعني الفيزياء والكوليزن زي ما هم بالحرف.
const BOT_FAMILIES = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15]]; // desert / olive / urban — من غير الأسود 16-20
// مسافة لبس الموديل: عند ٤٥ م البوت طوله ١٠ بكسل على ٧٤٠×٣٦٠ (fov ٧٠)، فالكبسولة
// والجندي متطابقين في الصورة تقريبًا. ٤٥/٦٥ هيسستيريسيس عشان مفيش رفرفة على الحد.
const BOT_MODEL_NEAR = 45, BOT_MODEL_FAR = 65;
// لون الكبسولة لما البوت يبقى بعيد: متوسط لون الطقم نفسه (اتقاس من التكستشرات)،
// وراس الكبسولة بلون الفريق — فالتبديل من كبسولة لجندي مش بيغير لون مفاجئ.
// لو عايز الكبسولة بلون الفريق بالكامل زي الأول، خلي القيمة دي true.
const BOT_CAPSULE_TEAM_TINT = false;
const BOT_FAMILY_COLOR = [0x9d8864, 0x6e7551, 0x63655e];   // desert / olive / urban

function botFamily(b) {
  // لون الكبسولة = متوسط لون الزي اللي البوت لابسه فعلًا. بقى مربوط بسكن التنويعة
  // نفسها بدل مجموعة التكستشر القديمة (اللي اتلغت في خط الجسم الواحد).
  let sk = 'desert';
  try { const v = chars.variants()[botVariantIndex(b)]; if (v && v.default_skin) sk = v.default_skin; } catch (e) {}
  return sk === 'night' ? 2 : sk === 'city' ? 1 : 0;
}

function botVariantIndex(b) {
  /* لو اللوبي اختار شكل للبوت ده، هو اللي يمشي */
  if (b && b.variant !== null && b.variant !== undefined && b.variant >= 0) return b.variant | 0;
  // توزيع ثابت (نفس البوت = نفس الشكل) ومخلوط: السكواد مش ٨ نسخ متطابقة،
  // ومفيش حد بياخد الطقم الأسود عشان الخريطة ما تمتليش أشكال سودة.
  const fam = BOT_FAMILIES[(b.id * 7 + b.team * 2) % BOT_FAMILIES.length];
  return fam[(b.id * 3 + b.team) % fam.length] - 1;   // variants.json فهرسته من 0
}

function applyTeamBand(g, team) {
  // mil_team مادة واحدة مشتركة بين كل النسخ، فلازم نسخة لكل بوت قبل تغيير اللون
  const col = new THREE.Color(teamColor(team));
  g.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      if (!m || !/team/i.test(m.name || '')) return m;
      const c = m.clone();
      c.color = col.clone();
      c.needsUpdate = true;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  // قطع العتاد (شريط الدراع/باتش الكتف) ليها مادة الفريق لوحدها
  try { if (chars.setTeam) chars.setTeam(g, teamColor(team)); } catch (e) {}
}

function findHand(g) {
  let hand = null;
  g.traverse(o => { if (!hand && o.isBone && /hand_r/i.test(o.name || '')) hand = o; });
  return hand;
}

let dressWin = 0, dressN = 0;
function dressBudget() {
  // البوتات بتسپون على حلقة ٢٦-٤٠ م، يعني كلهم جوه الحد مرة واحدة —
  // فبنلبّس ٢ في الفريم بالكتير بدل ٨ clones في فريم واحد (هيتش سپون).
  let now = 0;
  try { now = performance.now(); } catch (e) { now = 0; }
  if (now - dressWin > 8) { dressWin = now; dressN = 0; }
  if (dressN >= 2) return false;
  dressN++;
  return true;
}

function dressBot(b) {
  if (!b || !b.m || b._ch) return b && b._ch;
  let ready = false;
  try { ready = !!(chars && chars.ready && chars.ready()); } catch (e) { ready = false; }
  if (!ready) return null;                    // لسه بيتحمل — syncMesh بينده تاني كل فريم
  if (!dressBudget()) return null;            // الفريم ده اتلبّس فيه ٢ خلاص
  let g = null;
  // طقم الفريق: b.color لو المودز حطّه، وإلا ترتيب ثابت على ٤ ألوان
  const _teamCol = b.color || ['green', 'red', 'blue', 'yellow'][((b.team | 0) % 4 + 4) % 4];
  const _enemy = (b.team | 0) === 1;          // فريق ١ = عدو (نفس تقسيمة teamColor)
  try { g = chars.make(botVariantIndex(b), { height: 1.75, teamColor: _teamCol, enemy: _enemy }); } catch (e) { g = null; }
  if (!g) return null;
  g.position.set(0, -STAND_Y, 0);             // رجلين الموديل على الأرض (الكبسولة مركزها STAND_Y)
  g.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = false;                     // ظل الكبسولة هو اللي بيرمي، مش ٨ ميش لكل بوت
    o.receiveShadow = true;
    o.frustumCulled = false;
  });
  applyTeamBand(g, b.team);
  if (b.head) b.head.visible = false;         // كورة الراس القديمة كانت بتطلع من نص الجسم
  const hand = findHand(g);
  if (hand && b.gun) {
    b.gun.position.set(0, 0.02, 0.10);
    b.gun.rotation.set(0, 0, 0);
    hand.add(b.gun);
    if (b.flash) { b.flash.position.set(0, 0.02, 0.42); b.gun.add(b.flash); }
  }
  b.m.add(g);
  b._ch = g;
  // محرك اللعبة بيدير الأرجل لكل الريجز (idle/walk/run من حركة الـroot)، وريج
  // البوت الـroot بتاعه ثابت جوه الكبسولة — فكان هيرجّع الكليب لـidle كل فريم.
  // بنشيل التلاتة من خريطة الريج (الميكسر بيفضل شغال) وبنحتفظ بيهم لصالحنا.
  const rig0 = g.userData && g.userData.rig;
  if (rig0 && rig0.actions) {
    b._clips = { idle: rig0.actions.idle, walk: rig0.actions.walk, run: rig0.actions.run };
    delete rig0.actions.idle; delete rig0.actions.walk; delete rig0.actions.run;
  }
  const mt = b.m.material;
  if (mt) { mt.transparent = true; mt.opacity = 0; mt.depthWrite = false; }
  return g;
}

// 522: تبديل ميش السلاح في الإيد. لو البوت لسه ما اتلبسش، بنحدّث الحقل وخلاص
// (dressBot بيحط الميش في الإيد أول ما الموديل يتبني).
function swapBotGun(b, id) {
  if (!b || b.wpnId === id) return;
  b.wpnId = id;
  if (!b.gun) return;
  const parent = b.gun.parent;
  if (!parent) return;
  const g = botGunMesh(id);
  g.position.copy(b.gun.position);
  g.rotation.copy(b.gun.rotation);
  if (b.flash && b.flash.parent === b.gun) g.add(b.flash);
  parent.remove(b.gun);
  b.gun = g;
  parent.add(g);
}

function botDistance2(b) {
  const p = S && S.player;
  const px = (p && typeof p.x === 'number') ? p.x : 0;
  const pz = (p && typeof p.z === 'number') ? p.z : 0;
  const dx = b.x - px, dz = b.z - pz;
  return dx * dx + dz * dz;
}

function setCapsule(b, on) {
  const mt = b.m && b.m.material;
  if (mt) {
    mt.transparent = !on; mt.opacity = on ? 1 : 0; mt.depthWrite = on;
    if (on) mt.color.setHex(BOT_CAPSULE_TEAM_TINT ? teamColor(b.team) : BOT_FAMILY_COLOR[botFamily(b)]);
    mt.needsUpdate = true;
  }
  if (b.head) {
    b.head.visible = !!on;
    if (on && b.head.material && b.head.material.color) b.head.material.color.setHex(teamColor(b.team));
  }
}

function animateBot(b) {
  const g = b._ch;
  const rig = g && g.userData && g.userData.rig;
  const clips = b._clips;
  if (!rig || !clips) return;
  let want;
  if (b.crouch) want = b.moving ? 'crouch_walk' : 'crouch_idle';
  else if (b.moving) want = (b.d && b.d.spd >= 4.2) ? 'run' : 'walk';
  else want = 'aim';
  const a = (clips[want] || rig.actions[want]);
  if (!a || rig.cur === want) return;
  const prev = clips[rig.cur] || rig.actions[rig.cur];
  try {
    a.reset(); a.setEffectiveWeight(1); a.fadeIn(0.15).play();
    if (prev && prev !== a) prev.fadeOut(0.15);
  } catch (e) {}
  rig.cur = want;
}

function makeTag(name, team) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 72;
  const g2 = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  /* ببجي: علامة صغيرة وشبه شفافة (كانت 2.2×0.62 وصلبة) */
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.72 }));
  sp.scale.set(1.0, 0.28, 1);
  const tag = { canvas: c, g: g2, tex, sprite: sp, pct: -1, name, team };
  drawTag(tag, 1);
  if (S.tagRoot) S.tagRoot.add(sp); else if (S.scene) S.scene.add(sp);
  return tag;
}

function drawTag(tag, pct) {
  if (!tag) return;
  const x = tag.g;
  x.clearRect(0, 0, 256, 72);
  x.globalAlpha = 0.85;
  x.direction = 'rtl';
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  x.font = 'bold 32px sans-serif';
  x.lineWidth = 6;
  x.strokeStyle = 'rgba(0,0,0,.85)';
  x.strokeText(tag.name, 128, 33);
  x.fillStyle = '#fff';
  x.fillText(tag.name, 128, 33);
  x.fillStyle = 'rgba(0,0,0,.6)';
  x.fillRect(38, 46, 180, 12);
  x.fillStyle = '#' + teamAccent(tag.team).toString(16).padStart(6, '0');
  x.fillRect(38, 46, Math.max(0, Math.min(1, pct)) * 180, 12);
  x.globalAlpha = 1;
  tag.pct = pct;
  tag.tex.needsUpdate = true;
}

function makeBot(team, level, style, name, key) {
  /* الاسم والشكل المختارين في اللوبي (طلب علي ٤:٤٠) — قبل أي حاجة */
  let vIdx = null;
  if (S.cfg.look && key) {
    try { const l = S.cfg.look(key); if (l) { if (l.name) name = l.name; if (l.variant !== null && l.variant !== undefined) vIdx = l.variant | 0; } } catch (e) {}
  }
  const lvl = clamp(level === undefined ? S.level : level, 0, DIFF.length - 1);
  const d = DIFF[lvl];
  const bid = S.uid + 1;   // نفس الرقم اللي b.id هياخده تحت
  const col = BOT_CAPSULE_TEAM_TINT ? teamColor(team) : BOT_FAMILY_COLOR[botFamily({ id: bid, team })];
  const m = new THREE.Mesh(CAPSULE, new THREE.MeshLambertMaterial({ color: col }));
  m.castShadow = true;
  m.receiveShadow = true;
  m.userData.kind = 'flesh';
  const head = new THREE.Mesh(HEAD_GEO, new THREE.MeshLambertMaterial({ color: teamColor(team) }));
  head.position.set(0, 0.62, 0);
  head.castShadow = true;
  m.add(head);
  // ميش السلاح: لو فريق الأسلحة نزّل wpnmesh.js (مسجّل 'wpnmesh' أو على window.__WPNMESH)
  // بنستخدمه، وإلا المكعب الإجرائي زي ما هو. مش بنعمل import ثابت للملف: لو لسه مش
  // موجود، الموديول كله بيقع وساعتها عدد البوتات بيبقى صفر. وأي رمي من build بيتلقط هنا.
  const gunId = BOT_GUNS[(S.uid * 7 + team * 3) % BOT_GUNS.length];
  const gun = botGunMesh(gunId);
  gun.position.set(0.24, 0.06, 0.44);
  gun.rotation.x = -0.08;
  m.add(gun);
  const flash = new THREE.Mesh(FLASH_GEO, new THREE.MeshBasicMaterial({ color: 0xffd27a }));
  flash.position.set(0.24, 0.08, 0.8);
  flash.visible = false;
  m.add(flash);
  const b = {
    id: ++S.uid, name: name || 'بوت', team, level: lvl, d, style, variant: vIdx, lookKey: key || null,
    m, head, gun, flash, tag: S.cfg.nameTags ? makeTag(name, team) : null,
    hp: d.hp, max: d.hp, alive: true,
    x: 0, z: 0, yaw: 0, r: 0.42,
    state: 'patrol', stateT: 0,
    wp: null, wpT: 0,
    target: null, targetKind: null, visNow: false, visDist: 0,
    lastSeen: -1e9, seenX: 0, seenZ: 0,
    reactUntil: 0, nextShot: 0, burstLeft: d.burst, restUntil: 0,
    strafeDir: rnd() < 0.5 ? 1 : -1, strafeUntil: 0,
    crouch: false, coverX: 0, coverZ: 0, coverUntil: 0, peekUntil: 0,
    snd: null, invX: 0, invZ: 0,
    suppressUntil: 0, suppressX: 0, suppressZ: 0,
    loot: null, lootX: 0, lootZ: 0, lootCool: 0,
    wpn: BOT_LOADOUT.mid, wpnId: gunId, lastHitBy: null,
    searchN: 0, fleeX: 0, fleeZ: 0, retreatCool: 0, nadeCool: 0, coverHigh: false,
    veh: null, vehT: 0, vehCool: 0,
    thinkAt: 0, moving: false,
    stuckAcc: 0, stuckWin: 0, stuckN: 0, lastX: 0, lastZ: 0,
    kills: 0, deaths: 0, dmgDone: 0, shots: 0, hits: 0,
    deadAt: 0, flashUntil: 0,
  };
  m.userData.bot = b;
  b.x = b.lastX = 0; b.z = b.lastZ = 0;
  if (S.scene) S.scene.add(m);
  S.bots.push(b);
  S.byMesh.set(m, b);
  return b;
}

const STAND_Y = 0.85;   // نص طول الكبسولة (0.3 نصف قطر + 1.1 طول) = البوت واقف على الأرض
function syncMesh(b) {
  const m = b.m;
  // ارتفاع الأرض تحت البوت: سلم/سطح/أرضية — وبيقع لو الأرض اختفت
  const gy = floorAt(b.x, b.z, b.gy || 0);
  b.gy = gy;
  m.position.set(b.x, gy + (b.crouch ? STAND_Y * 0.72 : STAND_Y), b.z);
  m.rotation.y = b.yaw;
  m.scale.set(1, b.crouch ? 0.72 : 1, 1);
  // الموديل: بيتبني مرة واحدة لما البوت يقرب، وبعد كده بيتخفي/يظهر بس —
  // مفيش بناء سكلتون كل مرة يعدي فيها الحد.
  if (!b._ch && botDistance2(b) < BOT_MODEL_NEAR * BOT_MODEL_NEAR) dressBot(b);
  if (b._ch) {
    const near = botDistance2(b) <= BOT_MODEL_FAR * BOT_MODEL_FAR;
    if (b._ch.visible !== near) { b._ch.visible = near; setCapsule(b, !near); }
    if (near) {
      const sy = b.crouch ? 0.72 : 1;
      b._ch.scale.y = 1 / sy;
      b._ch.position.y = -STAND_Y / sy;
      animateBot(b);
    }
  }
}

function removeBot(b) {
  if (b._ch) { try { chars.forget(b._ch); } catch (e) {} b._ch = null; }
  if (S.scene && b.m) S.scene.remove(b.m);
  if (b.tag && b.tag.sprite) {
    if (S.tagRoot) S.tagRoot.remove(b.tag.sprite); else if (S.scene) S.scene.remove(b.tag.sprite);
    if (b.tag.tex && b.tag.tex.dispose) b.tag.tex.dispose();
    if (b.tag.sprite.material && b.tag.sprite.material.dispose) b.tag.sprite.material.dispose();
  }
  S.byMesh.delete(b.m);
}

function botOf(obj) {
  let o = obj;
  for (let i = 0; o && i < 6; i++) {
    if (o.userData && o.userData.bot) return o.userData.bot;
    o = o.parent;
  }
  return null;
}

// ---------------------------------------------------------------------------
// ٦) التوليد والترتيب
// ---------------------------------------------------------------------------
function playerPos() {
  const p = S.player;
  if (p && typeof p.x === 'number') return { x: p.x, z: p.z };
  if (S.spawns && S.spawns.team_a && S.spawns.team_a[0]) {
    const s = S.spawns.team_a[0];
    return { x: s.position[0], z: s.position[2] };
  }
  return { x: 0, z: 0 };
}

const SPAWN_KEYS = ['team_a', 'team_b', 'team_c', 'team_d'];
function teamSpawn(team, i) {
  const sp = S.spawns;
  if (!sp) return null;
  const tk = SPAWN_KEYS[Math.max(0, team | 0) % SPAWN_KEYS.length];
  const list = sp[tk] || sp.team_a || sp.team_b;
  if (!list || !list.length) return null;
  const s = list[i % list.length];
  if (!s || !s.position) return null;
  return { x: s.position[0], z: s.position[2] };
}

function placeBot(b, ox, oz, rMin, rMax, tries) {
  const n = tries || 26;
  for (let i = 0; i < n; i++) {
    const a = rnd() * TAU, r = rr(rMin, rMax);
    const x = ox + Math.sin(a) * r, z = oz + Math.cos(a) * r;
    if (Math.abs(x) > S.bounds - 2 || Math.abs(z) > S.bounds - 2) continue;
    if (blocked(x, z, 0.8)) continue;
    let ok = true;
    for (const o of S.bots) {
      if (o === b || !o.alive) continue;
      if (Math.hypot(o.x - x, o.z - z) < 1.8) { ok = false; break; }
    }
    if (!ok) continue;
    b.x = b.lastX = x; b.z = b.lastZ = z;
    syncMesh(b);
    return true;
  }
  for (let i = 0; i < 40; i++) {
    const x = rr(-S.bounds * 0.85, S.bounds * 0.85), z = rr(-S.bounds * 0.85, S.bounds * 0.85);
    if (blocked(x, z, 0.8)) continue;
    b.x = b.lastX = x; b.z = b.lastZ = z;
    syncMesh(b);
    return true;
  }
  b.x = b.lastX = ox; b.z = b.lastZ = oz;
  syncMesh(b);
  return false;
}

/* ٧٦٠: توزيع البوتات على الخريطة — قطاعات متساوية حوالين المركز.
   كل بوت في قطاعه، مسافة عشوائية ١٥-٤٠٪ من نصف القطر، حد أدنى ١٠٠م من الحرف
   و٨٠م بين أي بوتين. الحلقة حوالين اللاعب بقت وضع تدريب بس (spawnRing صريح). */
const SPREAD_EDGE = 100, SPREAD_MIN = 80;
function sectorSpawn(i, n, bounds, taken) {
  const B = (typeof bounds === 'number' && isFinite(bounds) && bounds > 0) ? bounds : 450;
  const R = Math.max(1, B - SPREAD_EDGE);
  const k = Math.max(1, n | 0);
  const seg = TAU / k;
  const list = Array.isArray(taken) ? taken : [];
  let best = null, bestD = -1;
  for (let t = 0; t < 160; t++) {
    const a = (i % k) * seg + rnd() * seg * 0.6;
    const r = R * (0.15 + rnd() * 0.35);
    let x = Math.sin(a) * r, z = Math.cos(a) * r;
    x = clamp(x, -R, R); z = clamp(z, -R, R);
    let d = Infinity;
    for (const o of list) { if (!o) continue; d = Math.min(d, Math.hypot(o.x - x, o.z - z)); }
    if (d >= SPREAD_MIN) return { x, z, d: Math.round(d) };
    if (d > bestD) { bestD = d; best = { x, z, d: Math.round(d) }; }
  }
  return best || { x: 0, z: 0, d: 0 };
}

// مستوى برقم أو باسم: 3 / 'صعب' / 'pro' / 'bot_level_4'
function levelIndex(l) {
  if (typeof l === 'string') {
    const t = l.trim();
    const i = DIFF.findIndex(d => d.key === t || d.ar === t || d.i18nKey === t || d.key.toLowerCase() === t.toLowerCase());
    if (i >= 0) return i;
    const n = parseInt(t, 10);
    if (!isNaN(n)) return clamp(n, 0, DIFF.length - 1);
    return 1;
  }
  return clamp(l | 0, 0, DIFF.length - 1);
}

function clearAll() {
  if (!S) return;
  for (const b of S.bots.slice()) removeBot(b);
  S.bots.length = 0;
  S.byMesh.clear();
  for (const v of S.vehList) { if (v.mesh && S.scene) S.scene.remove(v.mesh); }
  S.vehList.length = 0;
  S.vehReady = false;
}

function spawnBots(n, level, opts) {
  if (!S) return 0;
  const o = opts || {};
  if (o.level !== undefined) S.level = levelIndex(o.level);
  if (level !== undefined && level !== null) S.level = levelIndex(level);
  if (o.ffa !== undefined) S.cfg.ffa = !!o.ffa;
  if (o.nameTags !== undefined) S.cfg.nameTags = !!o.nameTags;
  if (o.respawnSec !== undefined) S.cfg.respawnSec = +o.respawnSec || 0;
  if (o.enemyShare !== undefined) S.cfg.enemyShare = clamp(+o.enemyShare, 0, 1);
  if (o.teams !== undefined) S.cfg.teams = clamp(o.teams | 0, 1, 4);
  if (o.look !== undefined) S.cfg.look = (typeof o.look === 'function') ? o.look : null;
  if (o.teamColors !== undefined) S.cfg.teamColors = (Array.isArray(o.teamColors) && o.teamColors.length > 2) ? o.teamColors.slice(0, 4) : null;
  if (o.useMapSpawns !== undefined) S.cfg.useMapSpawns = !!o.useMapSpawns;
  clearAll();
  const total = clamp(n | 0, 0, S.cfg.maxBots);
  if (!total) return 0;
  const used = new Set();
  const pick = () => {
    const pool = BOT_NAMES.filter(x => !used.has(x));
    const nm = pool.length ? pool[Math.floor(rnd() * pool.length)] : BOT_NAMES[Math.floor(rnd() * BOT_NAMES.length)];
    used.add(nm);
    return nm;
  };
  const pp = playerPos();
  const ring = S.cfg.spawnRing;
  const buddy = S.cfg.buddyRing;
  /* ٣+ فرق: البوتات بتتوزّع بالتناوب على الفرق، واللاعب فريقه ٠ (اللون اللي اختاره).
     teams=2 بيمشي على المسار القديم بالحرف — السلوك القديم مش بيتغير. */
  const nTeams = clamp(S.cfg.teams | 0, 1, 4);
  if (nTeams > 2) {
    const seen = [0, 0, 0, 0];
    for (let i = 0; i < total; i++) {
      const team = i % nTeams;
      const key = (team === 0 ? 'mate' : 'foe') + seen[team]++;
      const b = makeBot(team, S.level, STYLE_KEYS[Math.floor(rnd() * STYLE_KEYS.length)], pick(), key);
      const sp = S.cfg.useMapSpawns ? teamSpawn(team, i) : null;
      if (sp) { b.x = b.lastX = sp.x; b.z = b.lastZ = sp.z; syncMesh(b); placeBot(b, sp.x, sp.z, 0, 6); }
      else if (S.cfg.spawnRing) placeBot(b, pp.x, pp.z, ring[0], ring[1]);
      else { const sp2 = sectorSpawn(i, total, S.bounds, S.bots); b.x = b.lastX = sp2.x; b.z = b.lastZ = sp2.z; }
      b.yaw = Math.atan2(pp.x - b.x, pp.z - b.z);
      syncMesh(b);
      b.thinkAt = clk() + (i % 3) * 37;
    }
    ensureVehicles();
    return S.bots.length;
  }
  let ne = Math.max(0, Math.round(total * S.cfg.enemyShare));
  if (S.cfg.enemyShare > 0 && ne === 0 && total > 0) ne = 1;   // نسبة أعداء > ٠ يبقى فيه عدو واحد على الأقل
  const nf = Math.max(0, total - ne);
  for (let i = 0; i < ne; i++) {
    const b = makeBot(1, S.level, STYLE_KEYS[Math.floor(rnd() * STYLE_KEYS.length)], pick(), 'foe' + i);
    const sp = S.cfg.useMapSpawns ? teamSpawn(1, i) : null;
    if (sp) { b.x = b.lastX = sp.x; b.z = b.lastZ = sp.z; syncMesh(b); placeBot(b, sp.x, sp.z, 0, 6); }
    else if (S.cfg.spawnRing) placeBot(b, pp.x, pp.z, ring[0], ring[1]);
    else { const sp2 = sectorSpawn(i, ne, S.bounds, S.bots); b.x = b.lastX = sp2.x; b.z = b.lastZ = sp2.z; }
    b.yaw = Math.atan2(pp.x - b.x, pp.z - b.z);
    syncMesh(b);
    b.thinkAt = clk() + (i % 3) * 37;
  }
  for (let i = 0; i < nf; i++) {
    const team = S.cfg.ffa ? 10 + i : 0;
    const b = makeBot(team, S.level, STYLE_KEYS[Math.floor(rnd() * STYLE_KEYS.length)], pick(), 'mate' + i);
    const sp = S.cfg.useMapSpawns ? teamSpawn(0, i) : null;
    if (sp) { b.x = b.lastX = sp.x; b.z = b.lastZ = sp.z; syncMesh(b); placeBot(b, sp.x, sp.z, 0, 6); }
    else placeBot(b, pp.x, pp.z, buddy[0], buddy[1]);
    b.yaw = Math.atan2(pp.x - b.x, pp.z - b.z);
    syncMesh(b);
    b.thinkAt = clk() + (i % 3) * 37;
  }
  ensureVehicles();
  return S.bots.length;
}

// ---------------------------------------------------------------------------
// ٧) العربيات — لو فيه ctx.vehicles بنستخدمه، وإلا بنعمل عربية بسيطة من الخريطة
// ---------------------------------------------------------------------------
function mapVehicleSpawns() {
  const m = S.map;
  const list = m && (m.vehicle_spawns || m.vehicles);
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const v of list) {
    if (!v || !v.position) continue;
    out.push({ id: v.id || ('veh_' + out.length), type: v.type || 'pickup', x: v.position[0], z: v.position[2], yaw: ((v.rotation_y || 0) * Math.PI) / 180 });
  }
  return out;
}

function makeCarMesh(type) {
  const g = new THREE.Group();
  const bodyCol = type === 'buggy' ? 0x6a7a52 : 0x9a7a4a;
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 3.6), new THREE.MeshLambertMaterial({ color: bodyCol }));
  body.position.y = 0.78; body.castShadow = true; body.receiveShadow = true; body.userData.kind = 'metal';
  g.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.66, 1.5), new THREE.MeshLambertMaterial({ color: 0x5f4f30 }));
  cab.position.set(0, 1.4, -0.15); cab.castShadow = true; cab.userData.kind = 'metal';
  g.add(cab);
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 10);
  const wheelMat = new THREE.MeshLambertMaterial({ color: 0x1f1f1c });
  for (const p of [[-0.96, 1.2], [0.96, 1.2], [-0.96, -1.2], [0.96, -1.2]]) {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(p[0], 0.42, p[1]);
    w.castShadow = true;
    g.add(w);
  }
  return g;
}

function ensureVehicles() {
  if (!S || S.vehReady) return;
  S.vehReady = true;
  if (S.vehApi && typeof S.vehApi.nearest === 'function') { S.vehMode = 'api'; return; }
  if (!S.cfg.vehicles || !S.cfg.ownVehicles) { S.vehMode = 'none'; return; }
  const spawns = mapVehicleSpawns();
  for (const sp of spawns) {
    const mesh = makeCarMesh(sp.type);
    mesh.position.set(sp.x, 0, sp.z);
    mesh.rotation.y = sp.yaw;
    if (S.scene) S.scene.add(mesh);
    S.vehList.push({ id: sp.id, type: sp.type, mesh, x: sp.x, z: sp.z, yaw: sp.yaw, speed: 0, driver: null, stuck: 0 });
  }
  S.vehMode = S.vehList.length ? 'own' : 'none';
}

function vehPos(v) {
  if (!v) return null;
  if (typeof v.x === 'number') return { x: v.x, z: v.z };
  if (v.position) return { x: v.position.x, z: v.position.z };
  if (v.mesh && v.mesh.position) return { x: v.mesh.position.x, z: v.mesh.position.z };
  return null;
}

function nearestVehicle(b) {
  if (S.vehMode === 'none') return null;
  if (S.vehMode === 'api') {
    try {
      const v = S.vehApi.nearest(b.x, b.z, 30);
      if (!v) return null;
      if (v.driver) return null;
      return v;
    } catch (e) { return null; }
  }
  let best = null, bd = 30;
  for (const v of S.vehList) {
    if (v.driver) continue;
    const d = Math.hypot(v.x - b.x, v.z - b.z);
    if (d < bd) { bd = d; best = v; }
  }
  return best;
}

// ---------------------------------------------------------------------------
// ٨) الإحساس: الرؤية والسمع
// ---------------------------------------------------------------------------
function isEnemy(b, other) {
  if (!other) return false;
  if (S.cfg.ffa) return true;
  return other.team !== b.team;
}

/* ---------- 415: بدلة التمويه بتقصّر مسافة الكشف ---------- */
// البدلة بتيجي من الأردروب بس (DROP_GEAR في lootinv). التأثير: البوت بيشوفك من مسافة
// أقصر، والأقصر بكتير لو انت قاعد/منبطح وساكن. الجري بيلغي معظم التمويه.
export const GHILLIE = {
  still: 0.40,     // واقف ساكن
  crouch: 0.28,    // قاعد
  prone: 0.18,     // منبطح
  moving: 0.62,    // بيتحرك بالراحة
  run: 0.85,       // بيجري — التمويه مش سحر
};

export function ghillieOn() {
  try {
    const li = get('lootinv');
    const eq = li && li.INV && li.INV.equip;
    return !!(eq && eq.ghillie);
  } catch (e) { return false; }
}

// مضاعف مسافة الكشف للاعب. p: {crouch, prone, speed}
export function concealMul(p, on) {
  if (!on) return 1;
  const spd = Math.abs((p && p.speed) || 0);
  let k = p && p.prone ? GHILLIE.prone : p && p.crouch ? GHILLIE.crouch : GHILLIE.still;
  if (spd > 5) k = GHILLIE.run;
  else if (spd > 0.6) k = Math.max(k, GHILLIE.moving);
  return k;
}

function perceive(b, now, opts) {
  const halfFov = (b.d.fov * Math.PI) / 360;
  const cosHalf = Math.cos(halfFov);
  const fx = Math.sin(b.yaw), fz = Math.cos(b.yaw);
  let best = null, cur = null;
  const ghillie = (opts && opts.ghillie != null) ? opts.ghillie : ghillieOn();
  const consider = (obj, kind, x, z) => {
    const dx = x - b.x, dz = z - b.z;
    const dist = Math.hypot(dx, dz);
    // 415: بدلة التمويه بتقصّر مدى الرؤية للاعب بس
    const rng = kind === 'player' ? b.d.range * concealMul(obj, ghillie) : b.d.range;
    if (dist > rng || dist < 0.4) return;
    const alert = (now - b.lastSeen < 2500) || now < b.suppressUntil || dist < 7;
    if (!alert && (dx * fx + dz * fz) / (dist || 1) < cosHalf) return;   // برة زاوية الرؤية
    if (!losClear(b.x, b.z, x, z, 1.35)) return;                          // ورا حيطة
    const hit = { obj, kind, x, z, dist };
    if (obj === b.target) cur = hit;
    if (!best || dist < best.dist) best = hit;
  };
  const p = S.player;
  if (p && !p.dead && b.team !== 0) consider(p, 'player', p.x, p.z);   // اللاعب فريقه ٠ — أي فريق تاني عدوه
  for (const o of S.bots) {
    if (o === b || !o.alive || !isEnemy(b, o)) continue;
    consider(o, 'bot', o.x, o.z);
  }
  // لو الهدف الحالي لسه باين وقريب من الأقرب، منسيبوش (عشان ميعيدش زمن الرد كل لحظة)
  if (cur && best && cur.dist <= best.dist * 1.3) return cur;
  return best;
}

export function hearShot(x, z, loud, src) {
  if (!S || !S.cfg.hear) return;
  const now = nowMs();
  const L = loud === undefined ? 1 : loud;
  for (const b of S.bots) {
    if (!b.alive || b === src) continue;
    const dist = Math.hypot(x - b.x, z - b.z);
    const r = b.d.hear * L;
    if (dist > r) continue;
    if (dist > r * 0.5 && !losClear(b.x, b.z, x, z, 1.2)) continue;  // الحيطة بتخفت الصوت
    b.snd = { x, z, t: now };
    if (b.state === 'patrol' || b.state === 'loot') {
      b.state = 'investigate'; b.stateT = now;
      b.invX = x; b.invZ = z;
    }
  }
}

export function hearNoise(x, z, radius) {
  if (!S) return;
  const now = clk();
  for (const b of S.bots) {
    if (!b.alive) continue;
    const d = Math.hypot(x - b.x, z - b.z);
    if (d > (radius || 14)) continue;
    b.snd = { x, z, t: now };
    if (b.state === 'patrol') { b.state = 'investigate'; b.stateT = now; b.invX = x; b.invZ = z; }
  }
}

// ---------------------------------------------------------------------------
// ٩) التفكير: اختيار الحالة والهدف
// ---------------------------------------------------------------------------
function newWaypoint(b) {
  const startX = b.x, startZ = b.z;
  for (let i = 0; i < 14; i++) {
    const a = rnd() * TAU, r = rr(18, 45);
    const x = startX + Math.sin(a) * r, z = startZ + Math.cos(a) * r;
    if (Math.abs(x) > S.bounds - 3 || Math.abs(z) > S.bounds - 3) continue;
    if (blocked(x, z, 0.9)) continue;
    if (!losClear(startX, startZ, x, z, 1.4)) continue;   // الطريق مش مسدود
    return { x, z, far: Math.hypot(x - startX, z - startZ) > 40 };
  }
  return { x: startX + rr(-12, 12), z: startZ + rr(-12, 12), far: false };
}

function pickStylePref(b) {
  const st = STYLES[b.style] || STYLES.cautious;
  return st.pref + b.level * 1.6;
}

function findLoot(b) {
  if (!S.cfg.loot) return null;
  const api = S.lootApi;
  let item = null;
  if (api && typeof api.nearest === 'function') {
    try { item = api.nearest({ x: b.x, z: b.z, team: b.team, radius: b.d.lootGreed }); } catch (e) { item = null; }
  } else if (api && Array.isArray(api.items)) {
    let bd = b.d.lootGreed;
    for (const it of api.items) {
      const p = itemPos(it); if (!p) continue;
      const d = Math.hypot(p.x - b.x, p.z - b.z);
      if (d < bd) { bd = d; item = it; }
    }
  }
  if (!item) return null;
  const p = itemPos(item);
  if (!p) return null;
  const d = Math.hypot(p.x - b.x, p.z - b.z);
  if (d > b.d.lootGreed) return null;
  return { item, x: p.x, z: p.z, dist: d };
}

function itemPos(it) {
  if (!it) return null;
  if (typeof it.x === 'number' && typeof it.z === 'number') return { x: it.x, z: it.z };
  if (it.m && it.m.position) return { x: it.m.position.x, z: it.m.position.z };
  if (it.position && typeof it.position.x === 'number') return { x: it.position.x, z: it.position.z };
  if (Array.isArray(it.position)) return { x: it.position[0], z: it.position[2] };
  return null;
}

function chooseCover(b, tx, tz) {
  let best = null, bestScore = -1e9;
  for (let i = 0; i < 16; i++) {
    const a = rnd() * TAU, r = rr(3.5, 11);
    const cx = b.x + Math.sin(a) * r, cz = b.z + Math.cos(a) * r;
    if (Math.abs(cx) > S.bounds - 3 || Math.abs(cz) > S.bounds - 3) continue;
    if (blocked(cx, cz, 0.75)) continue;
    const dT = Math.hypot(cx - tx, cz - tz);
    if (dT < 5 || dT > b.d.range) continue;
    // 520: ساتر عالي (بيحجب الواقف) غير ساتر واطي (بيحجب القاعد بس).
    const standSafe = !losClear(tx, tz, cx, cz, 1.35);     // العدو مش شايف الواقف هنا
    const crouchSafe = !losClear(tx, tz, cx, cz, 0.8);     // ولا القاعد
    const canPeek = losClear(cx, cz, tx, tz, 1.35);        // تقدر تطل منه؟
    const score = (crouchSafe ? 45 : 0) + (standSafe ? 25 : 0) + (canPeek ? 8 : 0)
      - r * 1.1 - Math.abs(dT - 16) * 0.4;
    if (score > bestScore) { bestScore = score; best = { x: cx, z: cz, high: standSafe }; }
  }
  return best;
}

function setState(b, st, now) {
  if (b.state !== st) { b.state = st; b.stateT = now; }
}

function think(b, now) {
  const cand = perceive(b, now);
  b.visNow = !!cand;
  if (cand) {
    // اللاعب مش بوت: بنقارن بالنوع مش بالمرجع (main.js ممكن يبعت كائن جديد)
    const switched = (b.targetKind !== cand.kind) || (cand.kind === 'bot' && b.target !== cand.obj);
    b.target = cand.obj; b.targetKind = cand.kind;
    b.visDist = cand.dist;
    b.seenX = cand.x; b.seenZ = cand.z;
    b.lastSeen = now;
    // 522: بيغيّر سلاحه حسب المسافة اللي شايفك منها
    const w = loadoutFor(cand.dist);
    if (w !== b.wpn) { b.wpn = w; swapBotGun(b, w.id); }
    if (switched) {
      b.searchN = 0;
      b.reactUntil = now + b.d.react;
      b.burstLeft = b.d.burst;
      b.restUntil = 0;
      b.nextShot = Math.max(b.nextShot, now + b.d.react);
    }
  } else {
    if (b.target) {
      const t = b.target;
      const gone = (b.targetKind === 'player' && (!S.player || S.player.dead)) || (b.targetKind === 'bot' && !t.alive);
      if (gone) { b.target = null; b.targetKind = null; }
    }
  }

  // ---- اختيار الحالة ----
  const hpFrac = b.hp / b.max;
  const style = STYLES[b.style] || STYLES.cautious;

  if (b.veh) {
    setState(b, 'vehicle', now);
    // الراكب في كرسي (vehSeat>=1) بيفضل في العربية لحد ٤٠م — السواق بيفضل على ١٨
    const farEnough = !b.visNow || b.visDist > ((b.veh && b.vehSeat >= 1) ? 40 : 18);
    const wp = b.wp;
    const atDest = wp ? Math.hypot(wp.x - b.x, wp.z - b.z) < 12 : true;
    if (!farEnough || atDest || now - b.vehT > 16000 || (b.vehStuck || 0) > 6) {
      leaveVehicle(b);
      setState(b, b.visNow ? 'engage' : 'patrol', now);
    }
    return;
  }

  // 511: لو هو في الساتر ولسه معاه وقت، يفضل فيه (بيطلع يضرب ويرجع) — مش يتلغى كل فكرة
  if (b.state === 'cover' && b.visNow && now < b.coverUntil + 1500) return;

  // 526: صحة قليلة → ينسحب، بدل ما يموت واقف في نص الشارع
  const hpLow = b.hp / b.max;
  if (hpLow < 0.28 && b.visNow && b.target && now > b.retreatCool) {
    b.retreatCool = now + 9000;
    const tx0 = targetX(b.target, b.targetKind), tz0 = targetZ(b.target, b.targetKind);
    const a = Math.atan2(b.x - tx0, b.z - tz0);
    b.fleeX = clamp(b.x + Math.sin(a) * 15, -S.bounds + 2, S.bounds - 2);
    b.fleeZ = clamp(b.z + Math.cos(a) * 15, -S.bounds + 2, S.bounds - 2);
    setState(b, 'retreat', now);
    return;
  }

  // 514: اللاعب متحصّن ومش ظاهر من ٦ ثواني → قنبلة على آخر مكان شافه فيه
  if (b.targetKind === 'player' && !b.visNow && b.target && now - b.lastSeen < 6000 && now > b.nadeCool) {
    const dP = Math.hypot(b.seenX - b.x, b.seenZ - b.z);
    if (dP > 8 && dP < 28) {
      b.nadeCool = now + 12000;
      // 514: ctx.grenadeAt الأول، وبعدها grenades.throwAt ثم window.__GREN.throwAt
      nadeAt(b, b.seenX, b.seenZ, S.ctx, get);
    }
  }

  if (b.visNow) {
    const wantsCover = S.cfg.cover && !b.crouch &&
      (hpFrac < 0.55 || now < b.suppressUntil) &&
      rnd() < b.d.coverSkill * style.coverMul;
    if (wantsCover) {
      const c = chooseCover(b, b.seenX, b.seenZ);
      if (c) {
        b.coverX = c.x; b.coverZ = c.z;
        b.coverHigh = !!c.high;
        b.peekUntil = 0;
        b.coverUntil = now + rr(1400, 2800) * (1.2 - b.d.coverSkill * 0.4);
        setState(b, 'cover', now);
        return;
      }
    }
    setState(b, 'engage', now);
    return;
  }

  if (b.state === 'cover' && now < b.coverUntil) return;
  if (b.state === 'cover' && now >= b.coverUntil) {
    b.crouch = false; syncMesh(b);
    if (b.target && now - b.lastSeen < 4000) { setState(b, 'engage', now); return; }
    setState(b, 'patrol', now);
  }

  if (b.target && now - b.lastSeen < 7000) {
    setState(b, 'investigate', now);
    b.invX = b.seenX; b.invZ = b.seenZ;
    return;
  }
  if (b.snd && now - b.snd.t < 6000) {
    setState(b, 'investigate', now);
    b.invX = b.snd.x; b.invZ = b.snd.z;
    return;
  }

  // عربية قريبة والهدف بعيد
  if (S.cfg.vehicles && now > b.vehCool && rnd() < b.d.vehSkill * 0.5) {
    const wpNow = b.wp;
    const far = !wpNow || Math.hypot(wpNow.x - b.x, wpNow.z - b.z) > 34;
    if (far) {
      const v = nearestVehicle(b);
      if (v) {
        const p = vehPos(v);
        if (p && Math.hypot(p.x - b.x, p.z - b.z) < 30) {
          b.veh = v;
          if (!b.wp) b.wp = newWaypoint(b);
          setState(b, 'vehicle', now);
          b.vehT = now;
          b.vehStuck = 0;
          return;
        }
      }
    }
  }

  // لوت قريب ومفيش خطر
  if (now - b.lastSeen > 4000 && now > b.lootCool) {
    const l = findLoot(b);
    if (l) {
      b.loot = l.item; b.lootX = l.x; b.lootZ = l.z;
      setState(b, 'loot', now);
      return;
    }
  }

  // 515: بره الدايرة؟ الجري ناحيتها أهم من الدورية
  const z = zoneInfo();
  if (z && Math.hypot(z.cx - b.x, z.cz - b.z) > z.r * 0.78) { setState(b, 'zone', now); return; }

  if (b.state !== 'patrol') setState(b, 'patrol', now);
  if (!b.wp || Math.hypot(b.wp.x - b.x, b.wp.z - b.z) < 2.2 || now > b.wpT) {
    b.wp = newWaypoint(b);
    b.wpT = now + rr(6000, 12000);
  }
}

// ---------------------------------------------------------------------------
// ١٠) الحركة: تصادم + انزلاق + تفادي الزحمة + كشف التعليق
// ---------------------------------------------------------------------------
function moveToward(b, tx, tz, dt, mul) {
  const wp = viaDoor(b, tx, tz);
  if (wp) { tx = wp.x; tz = wp.z; }
  const dx = tx - b.x, dz = tz - b.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.06) { b.moving = false; return 0; }
  let ux = dx / dist, uz = dz / dist;
  // تفادي الزحمة: نبعد عن البوتات القريبة
  for (const o of S.bots) {
    if (o === b || !o.alive) continue;
    const ox = b.x - o.x, oz = b.z - o.z;
    const d = Math.hypot(ox, oz);
    if (d > 0.001 && d < 1.6) {
      const k = (1.6 - d) / 1.6;
      ux += (ox / d) * k * 0.9; uz += (oz / d) * k * 0.9;
    }
  }
  const l = Math.hypot(ux, uz) || 1; ux /= l; uz /= l;
  const sp = b.d.spd * (mul === undefined ? 1 : mul) * dt;
  const ox2 = b.x, oz2 = b.z;
  const freeX = !blocked(b.x + ux * sp, b.z, b.r);
  const freeZ = !blocked(b.x, b.z + uz * sp, b.r);
  if (freeX && freeZ) { b.x += ux * sp; b.z += uz * sp; }
  else if (freeX) { b.x += ux * sp; }
  else if (freeZ) { b.z += uz * sp; }
  else { b.stuckAcc += dt * 3; }
  b.x = clamp(b.x, -S.bounds + 1, S.bounds - 1);
  b.z = clamp(b.z, -S.bounds + 1, S.bounds - 1);
  const moved = Math.hypot(b.x - ox2, b.z - oz2);
  b.moving = moved > 1e-4;
  if (b.state !== 'engage' && b.state !== 'cover' && b.moving) {
    b.yaw = turnToward(b.yaw, Math.atan2(ux, uz), b.d.turn * dt * 0.8);
  }
  syncMesh(b);
  return moved;
}

function faceTarget(b, tx, tz, dt) {
  const want = Math.atan2(tx - b.x, tz - b.z);
  b.yaw = turnToward(b.yaw, want, b.d.turn * dt);
  b.m.rotation.y = b.yaw;
}

function trackMotion(b, dt) {
  const moved = Math.hypot(b.x - b.lastX, b.z - b.lastZ);
  b.lastX = b.x; b.lastZ = b.z;
  b.stuckWin += dt;
  b.stuckAcc += moved;
  if (b.stuckWin >= 0.9) {
    const need = b.d.spd * b.stuckWin * 0.22;
    if (b.stuckAcc < need) {
      b.stuckN++;
      b.wp = null; b.wpT = 0;
      b.yaw += (rnd() < 0.5 ? 1 : -1) * 1.1;
      b.strafeDir *= -1;
    } else b.stuckN = 0;
    b.stuckAcc = 0; b.stuckWin = 0;
  }
}

// ---------------------------------------------------------------------------
// ١١) الطلقات
// ---------------------------------------------------------------------------
function muzzleFlash(b) {
  b.flashUntil = clk() + 55;
  if (b.flash) b.flash.visible = true;
  const p = new THREE.Vector3(b.x + Math.sin(b.yaw) * 0.6, b.crouch ? 1.05 : 1.35, b.z + Math.cos(b.yaw) * 0.6);
  const dir = new THREE.Vector3(Math.sin(b.yaw), 0, Math.cos(b.yaw));
  if (S.effects && typeof S.effects.muzzle === 'function') { try { S.effects.muzzle(p, dir); } catch (e) { /* ignore */ } }
}

// احتمال الإصابة: خطأ التصويب زاوية (راديان) والهدف عرضه ~٠.٩م
function erf(x) {
  const sgn = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return sgn * y;
}
function hitChance(err, dist) {
  const halfAngle = Math.atan(0.45 / Math.max(1, dist));
  const sigma = Math.max(1e-4, err);
  return clamp(0.5 * (1 + erf(halfAngle / (sigma * Math.SQRT2))), 0.02, 0.97);
}

function targetX(t, kind) { return kind === 'player' ? (S.player ? S.player.x : 0) : t.x; }
function targetZ(t, kind) { return kind === 'player' ? (S.player ? S.player.z : 0) : t.z; }

function gauss() {
  const u = Math.max(1e-6, rnd()), v = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
}

function shootAt(b, tx, tz, dist, now) {
  if (now < b.reactUntil || now < b.nextShot) return;
  if (b.burstLeft <= 0) {
    if (now < b.restUntil) return;
    b.burstLeft = wpnBurst(b);
  }
  b.nextShot = now + 60000 / wpnRpm(b);
  b.burstLeft--;
  if (b.burstLeft <= 0) b.restUntil = now + b.d.rest;
  b.shots++; S.stats.shots++;
  muzzleFlash(b);
  hearShot(b.x, b.z, 0.55, b);

  const style = STYLES[b.style] || STYLES.cautious;
  let err = b.d.err * (1 + dist / 120);
  if (b.moving) err *= 1 + b.d.moveErr;
  if (b.crouch) err *= 0.85;
  if (style === STYLES.sniper) err *= 0.6;
  if (b.targetKind === 'bot' && b.target && b.target.moving) err *= 1.2;

  const targetIsPlayer = b.targetKind === 'player';
  const tObj = b.target;
  const eye = b.crouch ? 1.05 : 1.55;
  const tEye = targetIsPlayer ? 1.4 : (tObj && tObj.crouch ? 0.9 : 1.45);

  // اتجاه الطلقة: خط للهدف + خطأ تصويب بزاوية (راديان)
  const origin = new THREE.Vector3(b.x, eye, b.z);
  const base = new THREE.Vector3(tx - b.x, tEye - eye, tz - b.z);
  const distV = base.length() || 1;
  base.normalize();
  const up = Math.abs(base.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const u1 = new THREE.Vector3().crossVectors(base, up).normalize();
  const u2 = new THREE.Vector3().crossVectors(base, u1).normalize();
  const off = gauss() * err, az = rnd() * TAU;
  const dir = base.clone()
    .addScaledVector(u1, Math.tan(off) * Math.cos(az))
    .addScaledVector(u2, Math.tan(off) * Math.sin(az))
    .normalize();
  if (S.effects && typeof S.effects.tracer === 'function') {
    try { S.effects.tracer(origin, origin.clone().addScaledVector(dir, distV * 1.15)); } catch (e) { /* ignore */ }
  }

  // مسار حقيقي لو وحدة الباليستكس موجودة (وبوت هدفها بوت) — غير كده هندسة مباشرة
  if (S.ballistics && typeof S.ballistics.castShot === 'function' && !targetIsPlayer) {
    let hits = null;
    try { hits = S.ballistics.castShot(origin, dir, { maxDist: dist * 2 + 12, ignore: [b.m] }); } catch (e) { hits = null; }
    if (Array.isArray(hits) && hits.length) {
      const first = hits[0];
      const hitBot = botOf(first.obj);
      if (hitBot && hitBot === tObj) { applyHit(b, tObj, 'bot', dist); return; }
      if (first.kind === 'world' || hitBot) { impactAt(first.point); return; }
    }
    // مفيش نتيجة مفهومة من الباليستكس: نكمل بالحساب الهندسي
  }
  const halfAngle = Math.atan(0.45 / Math.max(1, distV));
  if (Math.abs(off) <= halfAngle) applyHit(b, tObj, b.targetKind, dist);
  else impactAt(null);
}

function impactAt(point) {
  if (!point) return;
  if (S.effects && typeof S.effects.impact === 'function') {
    try { S.effects.impact(point, new THREE.Vector3(0, 1, 0), 'concrete'); } catch (e) { /* ignore */ }
  }
}

function applyHit(b, target, kind, dist) {
  b.hits++; S.stats.hits++;
  const falloff = dist > 40 ? 0.85 : 1;
  const dmg = Math.round(wpnDmg(b) * falloff);
  b.dmgDone += dmg;
  if (kind === 'player') { noteKiller(b, { dmg, dist, head: false }); hurtPlayer(dmg, b); }
  else hurtBot(target, dmg, b);
}

// اسم ومكان اللي قتلك — شاشة الموت بتقراه (deathscreen.js)
function noteKiller(b, info) {
  try {
    const ds = get('deathscreen');
    if (!ds || !ds.noteKiller) return;
    const wp = b && b.wpn ? (b.wpn.ar || b.wpn.id || b.wpn.name || '') : '';
    ds.noteKiller(b && b.name, b && b.x, b && b.z, {
      weapon: String(wp || ''),
      dmg: info && info.dmg != null ? Math.round(info.dmg) : null,
      dist: info && info.dist != null ? Math.round(info.dist) : null,
      head: !!(info && info.head),
    });
  } catch (e) { /* ignore */ }
}

function hurtPlayer(dmg, from) {
  if (PASSIVE) return;   // البوت سلبي: بيضرب بس مش بيأذي
  const P = S.player;
  if (!P || P.dead) return;
  if (from && sameTeam(from, { team: PLAYER_TEAM })) return;   // ٧٦٠: بوت من فريقي مش بيأذيني
  // ٧٦٠: مكان الضارب — hud.js بيقراه لقوس اتجاه الإصابة (main.js بيسقّط الوسيط التاني)
  try { if (from) { const fp = from.m && from.m.position; const fx = from.x != null ? from.x : (fp ? fp.x : null); const fz = from.z != null ? from.z : (fp ? fp.z : null); if (fx != null && fz != null) window.__PHHITFROM = { x: fx, z: fz }; } } catch (e) {}
  if (typeof S.ctx.hurt === 'function') { try { S.ctx.hurt(dmg, from); return; } catch (e) { /* ignore */ } }
  if (typeof S.ctx.onPlayerHit === 'function') { try { S.ctx.onPlayerHit(dmg, from); return; } catch (e) { /* ignore */ } }
  P.hp = (P.hp || 0) - dmg;
  if (P.hp <= 0) {
    P.hp = 0; P.dead = 1;
    noteKiller(from);
    P.respawnAt = nowMs() + 3000;  // ساعة الحائط: main.js بيقارنها بـ performance.now
    const msg = say('bot_player_down', 'قتلت — إعادة بعد ٣ ثواني');
    if (typeof S.ctx.toast === 'function') { try { S.ctx.toast(msg); } catch (e) { /* ignore */ } }
  }
}

/* ٧٦٠ (طلب علي ٤:٣٣): مفيش صديق بيضرب صديق — الرصاص/الانفجار على الزميل مابيعملش ضرر.
   اللاعب فريقه ٠ (أخضر) زي ما bots.js بيولّد الفرق: ٠ صديق / ١ عدو. */
export const PLAYER_TEAM = 0;
function teamOf(o) { return (o && typeof o.team === 'number') ? o.team : null; }
export function sameTeam(a, b) {
  const ta = teamOf(a), tb = teamOf(b);
  if (ta == null || tb == null) return false;
  if (S.cfg && S.cfg.ffa) return false;      // FFA: كل واحد عدو، مفيش فكرة «زميل»
  return ta === tb;
}

export function damageBot(b, dmg, from) {
  if (!S || !b || !b.alive) return;
  if (from) b.lastHitBy = from;
  hurtBot(b, dmg, from);
}

function hurtBot(victim, dmg, attacker) {
  if (!victim || !victim.alive) return;
  if (attacker && sameTeam(attacker, victim)) return;   // ٧٦٠: زميل — صفر ضرر
  if (attacker) victim.lastHitBy = attacker;   // عشان القتلة تتحسب لصاحبها
  victim.hp -= dmg;
  const now = clk();
  victim.suppressUntil = now + 1800;
  if (attacker && attacker !== victim) {
    victim.suppressX = attacker.x || 0; victim.suppressZ = attacker.z || 0;
    if (attacker.x !== undefined) { victim.snd = { x: attacker.x, z: attacker.z, t: now }; }
    if (!victim.visNow && victim.state !== 'vehicle' && !victim.veh) {
      victim.invX = victim.suppressX; victim.invZ = victim.suppressZ;
      victim.state = 'investigate'; victim.stateT = now;
    }
  }
  if (victim.hp <= 0) killBot(victim, attacker);
}

function killBot(victim, killer) {
  if (!victim.alive) return;
  // ٧٦٠ (علي ٥:٢٢): بركة دم على الأرض مكان البوت — لازم قبل ما الموديل يختفي
  try { const CB = get('combat'); if (CB && CB.bloodOnDeath) CB.bloodOnDeath(victim); } catch (e) {}
  victim.alive = false;
  victim.hp = 0;
  victim.deadAt = clk();
  victim.deaths++;
  victim.m.visible = false;
  victim.crouch = false;
  if (victim.tag && victim.tag.sprite) victim.tag.sprite.visible = false;
  if (victim.veh) leaveVehicle(victim);
  victim.state = 'dead';
  S.deaths++;
  if (killer && killer !== 'player' && killer !== victim) killer.kills++;
  if (killer === 'player') S.kills++; else if (killer) S.kills++;
  const kn = killer === 'player' ? say('bot_you', 'انت') : (killer && killer.name) || '؟';
  const msg = say('bot_kill_feed', '{a} صفّى {b}', { a: kn, b: victim.name });
  if (typeof S.ctx.toast === 'function') { try { S.ctx.toast(msg); } catch (e) { /* ignore */ } }
  if (typeof S.ctx.onKill === 'function') {
    try { S.ctx.onKill(killer === 'player' ? 'player' : killer, victim); } catch (e) { /* ignore */ }
  }
}

function maybeRespawn(b, now) {
  if (!S.cfg.respawnSec) return;
  if (now - b.deadAt < S.cfg.respawnSec * 1000) return;
  b.alive = true;
  b.hp = b.max;
  b.target = null; b.targetKind = null;
  b.visNow = false; b.lastSeen = -1e9; b.snd = null;
  b.crouch = false;
  b.state = 'patrol'; b.stateT = now;
  b.wp = null; b.wpT = 0;
  b.m.visible = true;
  if (b.tag && b.tag.sprite) b.tag.sprite.visible = true;
  const sp = teamSpawn(b.team, b.id) || playerPos();
  placeBot(b, sp.x, sp.z, 4, 14);
  b.yaw = Math.atan2(playerPos().x - b.x, playerPos().z - b.z);
  syncMesh(b);
}

// ---------------------------------------------------------------------------
// ١٢) العربية: ركوب وقيادة ونزول
// ---------------------------------------------------------------------------
function enterVehicle(b, v) {
  if (!v) return false;
  if (S.vehMode === 'api') {
    try {
      if (S.vehApi.enter) S.vehApi.enter(v, b.id);
      v.driver = b;
    } catch (e) { return false; }
  } else {
    if (v.driver) return false;
    v.driver = b;
    v.speed = 0;
  }
  b.veh = v;
  b.vehT = clk();
  b.vehStuck = 0;
  return true;
}

function leaveVehicle(b) {
  const v = b.veh;
  if (!v) return;
  const p = vehPos(v) || { x: b.x, z: b.z };
  if (S.vehMode === 'api') {
    try { if (S.vehApi.exit) S.vehApi.exit(v); } catch (e) { /* ignore */ }
    v.driver = null;
  } else {
    v.driver = null; v.speed = 0;
    // ننزل جنب العربية (يمين، وإلا شمال، وإلا فوقها)
    const rx = Math.cos(b.yaw) * 1.9, rz = -Math.sin(b.yaw) * 1.9;
    if (!blocked(p.x + rx, p.z + rz, 0.5)) { b.x = p.x + rx; b.z = p.z + rz; }
    else if (!blocked(p.x - rx, p.z - rz, 0.5)) { b.x = p.x - rx; b.z = p.z - rz; }
    else { b.x = p.x; b.z = p.z; }
  }
  b.veh = null;
  b.vehDriving = false;
  b.vehCool = clk() + 12000;
  syncMesh(b);
}

function driveVehicle(b, dt, now) {
  const v = b.veh;
  if (!v) return;
  const wp = b.wp || { x: b.x + Math.sin(b.yaw) * 30, z: b.z + Math.cos(b.yaw) * 30 };
  const tx = wp.x, tz = wp.z;

  if (S.vehMode === 'api') {
    let p = null;
    try { p = S.vehApi.pos ? S.vehApi.pos(v) : vehPos(v); } catch (e) { p = vehPos(v); }
    if (p) { b.x = p.x; b.z = p.z; if (typeof p.yaw === 'number') b.yaw = p.yaw; }
    const steer = clamp(angDiff(b.yaw, Math.atan2(tx - b.x, tz - b.z)), -1, 1);
    try { if (S.vehApi.drive) S.vehApi.drive(v, { throttle: 1, steer, dt }); } catch (e) { leaveVehicle(b); }
    syncMesh(b);
    return;
  }

  // عربيتنا: بسيطة لكن حقيقية — تتلف وتتصادم
  const want = Math.atan2(tx - v.x, tz - v.z);
  const turnRate = 1.9;
  v.yaw = turnToward(v.yaw, want, turnRate * dt);
  const off = Math.abs(angDiff(v.yaw, want));
  const targetSpeed = off > 0.9 ? 4 : 13;
  v.speed += (targetSpeed - v.speed) * Math.min(1, dt * 2.2);
  const nx = v.x + Math.sin(v.yaw) * v.speed * dt;
  const nz = v.z + Math.cos(v.yaw) * v.speed * dt;
  if (blocked(nx, nz, 1.5) || Math.abs(nx) > S.bounds - 2 || Math.abs(nz) > S.bounds - 2) {
    v.speed = 0;
    b.vehStuck = (b.vehStuck || 0) + dt;
  } else {
    v.x = nx; v.z = nz;
    b.vehStuck = Math.max(0, (b.vehStuck || 0) - dt * 0.5);
  }
  if (v.mesh) { v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.y = v.yaw; }
  b.x = v.x; b.z = v.z; b.yaw = v.yaw;
  b.m.position.set(v.x, STAND_Y + 0.25, v.z);
  b.m.rotation.y = v.yaw;
}

// ---------------------------------------------------------------------------
// ١٣) الحالات
// ---------------------------------------------------------------------------
function actPatrol(b, dt, now) {
  if (!b.wp) { b.wp = newWaypoint(b); b.wpT = now + rr(6000, 12000); }
  const d = Math.hypot(b.wp.x - b.x, b.wp.z - b.z);
  if (d < 2.2) {
    // وقفة قصيرة ولفة نظر
    b.yaw += (rnd() < 0.5 ? 1 : -1) * 0.9 * dt * 3;
    b.m.rotation.y = b.yaw;
    b.moving = false;
    if (now > b.wpT - 4000) { b.wp = newWaypoint(b); b.wpT = now + rr(6000, 12000); }
    return;
  }
  moveToward(b, b.wp.x, b.wp.z, dt, 0.8);
}

function actInvestigate(b, dt, now) {
  const tx = b.invX, tz = b.invZ;
  const d = Math.hypot(tx - b.x, tz - b.z);
  if (d < 2.5) {
    b.yaw += (rnd() < 0.5 ? 1 : -1) * 1.6 * dt;
    b.m.rotation.y = b.yaw;
    b.moving = false;
    if (now - b.stateT > 2200) {
      // 513: بيدور حوالي آخر مكان شافك فيه قبل ما يستسلم (٣ نقط بس)
      if ((b.searchN || 0) < 3) {
        b.searchN = (b.searchN || 0) + 1;
        const a = rnd() * TAU, r = rr(3, 7);
        b.invX = clamp(b.seenX + Math.sin(a) * r, -S.bounds + 2, S.bounds - 2);
        b.invZ = clamp(b.seenZ + Math.cos(a) * r, -S.bounds + 2, S.bounds - 2);
        b.stateT = now;
        return;
      }
      b.searchN = 0; b.snd = null; b.state = 'patrol'; b.stateT = now; b.wp = null;
    }
    return;
  }
  moveToward(b, tx, tz, dt, 1.05);
}

function actEngage(b, dt, now) {
  const t = b.target;
  if (!t) { b.state = 'patrol'; b.stateT = now; return; }
  const tx = targetX(t, b.targetKind), tz = targetZ(t, b.targetKind);
  const dist = Math.hypot(tx - b.x, tz - b.z);
  faceTarget(b, tx, tz, dt);
  const style = STYLES[b.style] || STYLES.cautious;
  const pref = pickStylePref(b);
  // 525: لو اللاعب بيلقّم، البوت بيزحف عليه بدل ما يستنى
  const rush = b.targetKind === 'player' && playerReloading() && dist < 30;
  if (rush) { b.restUntil = 0; b.nextShot = Math.min(b.nextShot, now); }
  if (b.visNow) {
    if (dist > pref + 4) {
      // 524: في المجموعة كل بوت بياخد جنب مختلف بدل ما يمشوا في خط واحد
      const dx = tx - b.x, dz = tz - b.z, L = Math.hypot(dx, dz) || 1;
      const side = (b.id % 2 ? 1 : -1), off = Math.min(9, 2.5 + (b.id % 5) * 1.7);
      moveToward(b, tx + (-dz / L) * off * side, tz + (dx / L) * off * side, dt,
        style.chaseMul * (rush ? 1.25 : 1));
    }
    else if (dist < pref - 5) moveToward(b, b.x - (tx - b.x), b.z - (tz - b.z), dt, 0.85);
    else {
      // مراوغة: بيتحرك يمين/شمال عشان يصعّب التصويب عليك
      if (now > b.strafeUntil) {
        b.strafeDir *= -1;
        b.strafeUntil = now + rr(450, 1300) * (1.25 - b.d.strafeSkill * 0.5);
      }
      const rx = Math.cos(b.yaw) * b.strafeDir, rz = -Math.sin(b.yaw) * b.strafeDir;
      moveToward(b, b.x + rx * 6, b.z + rz * 6, dt, 0.55 + b.d.strafeSkill * 0.55);
    }
  } else if (now - b.lastSeen < 5000) {
    moveToward(b, b.seenX, b.seenZ, dt, 0.9);
  }
  if (b.visNow && dist <= wpnRange(b) && losClear(b.x, b.z, tx, tz, 1.3)) {
    shootAt(b, tx, tz, dist, now);
  }
}

function actCover(b, dt, now) {
  const t = b.target;
  const tx = t ? targetX(t, b.targetKind) : b.seenX;
  const tz = t ? targetZ(t, b.targetKind) : b.seenZ;
  const d = Math.hypot(b.coverX - b.x, b.coverZ - b.z);
  if (d > 0.9) {
    b.crouch = false;
    moveToward(b, b.coverX, b.coverZ, dt, 1.15);
    return;
  }
  // ساتر واطي: يضرب من القعدة (الوقوف بيكشفه). ساتر عالي: يطلع يطل ويرجع.
  const dist0 = Math.hypot(tx - b.x, tz - b.z);
  if (!b.coverHigh) {
    if (!b.crouch) { b.crouch = true; syncMesh(b); }
    faceTarget(b, tx, tz, dt);
    if (b.visNow && dist0 <= wpnRange(b) && losClear(b.x, b.z, tx, tz, 1.3)) shootAt(b, tx, tz, dist0, now);
    if (now > b.coverUntil + 2500) { b.state = 'engage'; b.stateT = now; }
    return;
  }
  // 511: طلعة قصيرة → رشقة → يرجع يقعد ورا الحيطة
  if (now < b.peekUntil) {
    if (b.crouch) { b.crouch = false; syncMesh(b); }
    faceTarget(b, tx, tz, dt);
    if (b.visNow && dist0 <= wpnRange(b) && losClear(b.x, b.z, tx, tz, 1.3)) shootAt(b, tx, tz, dist0, now);
    return;
  }
  if (!b.crouch) { b.crouch = true; syncMesh(b); }
  if (now > b.coverUntil) {
    if (t && now - b.lastSeen < 3000) {
      b.peekUntil = now + rr(700, 1500);
      b.coverUntil = b.peekUntil + rr(1200, 2600);
    } else {
      b.state = 'engage'; b.stateT = now;
    }
  }
}

// 526: انسحاب — يجري بعيد عن الهدف، وبعد ٣ ثواني أو لما يوصل بيرجع يقاتل
function actRetreat(b, dt, now) {
  const d = Math.hypot(b.fleeX - b.x, b.fleeZ - b.z);
  if (d > 2 && now - b.stateT < 3000) { b.crouch = false; moveToward(b, b.fleeX, b.fleeZ, dt, 1.3); return; }
  b.state = b.visNow ? 'engage' : 'patrol'; b.stateT = now;
}

// 515: الجري ناحية الدايرة
function actZone(b, dt, now) {
  const z = zoneInfo();
  if (!z) { b.state = 'patrol'; b.stateT = now; return; }
  const d = Math.hypot(z.cx - b.x, z.cz - b.z);
  if (d <= z.r * 0.7) { b.state = 'patrol'; b.stateT = now; return; }
  const k = Math.max(0.05, Math.min(1, (d - z.r * 0.6) / (d || 1)));
  moveToward(b, b.x + (z.cx - b.x) * k, b.z + (z.cz - b.z) * k, dt, 1.35);
}

function actLoot(b, dt, now) {
  const d = Math.hypot(b.lootX - b.x, b.lootZ - b.z);
  if (d > 1.6) { moveToward(b, b.lootX, b.lootZ, dt, 1.0); return; }
  const api = S.lootApi;
  const id = b.loot && (b.loot.id !== undefined ? b.loot.id : b.loot);
  if (api && typeof api.take === 'function' && id !== undefined && id !== null) {
    try { api.take(id); } catch (e) { /* ignore */ }
  }
  if (typeof S.ctx.onBotLoot === 'function') { try { S.ctx.onBotLoot(b, b.loot); } catch (e) { /* ignore */ } }
  b.loot = null;
  b.lootCool = now + rr(7000, 14000);   // مش هيلم لوت تاني على طول
  b.state = 'patrol'; b.stateT = now;
  b.wp = null;
}

function actVehicle(b, dt, now) {
  if (!b.veh) { b.state = 'patrol'; b.stateT = now; return; }
  if (!b.wp) b.wp = newWaypoint(b);
  const p = vehPos(b.veh) || { x: b.x, z: b.z };
  const d = Math.hypot(p.x - b.x, p.z - b.z);
  if (d < 3.2 && !b.vehDriving) {
    // وصل جنب العربية — يركب
    if (!enterVehicle(b, b.veh)) { b.veh = null; b.vehCool = now + 8000; b.state = 'patrol'; return; }
    b.vehDriving = true;
    return;
  }
  if (!b.vehDriving) {
    moveToward(b, p.x, p.z, dt, 1.15);
    return;
  }
  driveVehicle(b, dt, now);
}

// ---------------------------------------------------------------------------
// ١٤) الأسماء فوق الرأس + الحلقة الرئيسية
// ---------------------------------------------------------------------------
function updateTags() {
  if (!S) return;
  const P = S.player;
  for (const b of S.bots) {
    const tag = b.tag;
    if (!tag || !tag.sprite) continue;
    /* ببجي: العلامة على العدو القريب بس — ١٠ متر أو أقل */
    const _d2 = P ? ((b.x - P.x) * (b.x - P.x) + (b.z - P.z) * (b.z - P.z)) : 1e9;
    tag.sprite.visible = b.alive && S.cfg.nameTags && _d2 <= 100;
    if (!tag.sprite.visible) continue;
    tag.sprite.position.set(b.x, b.crouch ? 1.75 : 2.15, b.z);   /* نزّلناها مع تصغير العلامة (طلب مين) */
    const pct = Math.max(0, Math.min(1, b.hp / b.max));
    if (Math.abs(pct - tag.pct) > 0.04) drawTag(tag, pct);
  }
}

/* ٩٨٦: ظل بلوب لكل بوت — البوتات كانت castShadow=false (bots.js:447) والبلوب في
   lighting.js بيتحدّث للاعب بس، فكل البوتات كانت بتطير. بلوب بمثلثين لكل بوت بنفس
   خامة بلوب اللاعب (opacity 0.62)، مربوط كطفل في ميش البوت فبيتحرك معاه تلقائي. */
let _bBlobMat = null;
function botBlobMat(){
  if (_bBlobMat) return _bBlobMat;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g2 = cv.getContext('2d');
  const gr = g2.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)');
  gr.addColorStop(0.55, 'rgba(0,0,0,0.42)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
  _bBlobMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, opacity: 0.62 });
  _bBlobMat.polygonOffset = true; _bBlobMat.polygonOffsetFactor = -4; _bBlobMat.polygonOffsetUnits = -4;
  return _bBlobMat;
}
function ensureBotBlob(b){
  if (!b || b._blob || !b.m) return;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), botBlobMat());
  m.rotation.x = -Math.PI / 2; m.renderOrder = 2; m.frustumCulled = false;
  m.position.set(0, -(STAND_Y + 0.25) + 0.03, 0);
  b.m.add(m); b._blob = m;
}
function updateBotBlob(b, cam){
  if (!b || !b.m) return;
  ensureBotBlob(b);
  const bl = b._blob; if (!bl) return;
  let vis = !!b.alive && b.hp > 0;
  if (vis && cam && cam.position) {
    const dx = b.m.position.x - cam.position.x, dz = b.m.position.z - cam.position.z;
    if (dx * dx + dz * dz > 1600) vis = false;      // أبعد من ٤٠ متر: مش باين أصلًا
  }
  if (bl.visible !== vis) bl.visible = vis;
}

function updateState(dt, P) {
  if (!S || !S.enabled) return;
  if (P) S.player = P;
  const d = Math.min(0.05, Math.max(0, dt || 0));
  S.t += d * 1000;
  const now = S.t;
  S.now = now;
  const _cam = (typeof window !== 'undefined' && window.__CAMOBJ) || null;
  for (const b of S.bots) {
    try { updateBotBlob(b, _cam); } catch (e) {}
    // أي خطأ في بوت واحد ما يوقفش اللعبة كلها: بنتلقطه ونكمّل باقي البوتات
    try {
    if (!b.alive) { maybeRespawn(b, now); continue; }
    // ضرر جاي من بره: القتلة تتحسب لآخر اللي ضربه، ولو مفيش مسجّل يبقى اللاعب
    // (طلقات main.js بتنقص hp على طول من غير ما تنادي damageBot)
    if (b.hp <= 0) { killBot(b, b.lastHitBy || 'player'); continue; }
    if (now >= b.thinkAt) {
      b.thinkAt = now + S.cfg.think + (b.id % 3) * 17;
      think(b, now);
    }
    switch (b.state) {
      case 'engage': actEngage(b, d, now); break;
      case 'cover': actCover(b, d, now); break;
      case 'investigate': actInvestigate(b, d, now); break;
      case 'loot': actLoot(b, d, now); break;
      case 'vehicle': actVehicle(b, d, now); break;
      case 'zone': actZone(b, d, now); break;
      case 'retreat': actRetreat(b, d, now); break;
      default: actPatrol(b, d, now); break;
    }
    if (b.flash && b.flash.visible && now > b.flashUntil) b.flash.visible = false;
    trackMotion(b, d);
    } catch (e) {
      if (!b._err) { b._err = 1; console.warn('[bots] تحديث بوت فشل', b.id, e); }
    }
  }
  updateTags();
}

// ---------------------------------------------------------------------------
// ١٥) الواجهة
// ---------------------------------------------------------------------------
export function init(ctx) {
  if (S) { clearAll(); if (S.tagRoot && S.scene) S.scene.remove(S.tagRoot); }
  const c0 = ctx || {};
  // كل مباراة مختلفة: بذرة عشوائية، إلا لو المتصل حب يثبتها للاختبار
  setSeed(c0.seed !== undefined ? c0.seed : ((Date.now() ^ (Math.random() * 0x7fffffff)) >>> 0));
  S = makeState(c0);
  const api = {
    spawn: spawnBots,
    update: (dt, P) => updateState(dt, P),
    list: () => S.bots,
    clear: clearAll,
    stats,
    setLevel: (l) => { S.level = clamp(l | 0, 0, DIFF.length - 1); return S.level; },
    getLevel: () => S.level,
    diff: () => DIFF,
    setConfig: (c) => { Object.assign(S.cfg, c || {}); return S.cfg; },
    config: () => S.cfg,
    setPlayer: (P) => { S.player = P || null; },
    setEnabled: (v) => { S.enabled = !!v; return S.enabled; },
    hearShot: (x, z, loud, src) => hearShot(x, z, loud, src),
    hearNoise: (x, z, r) => hearNoise(x, z, r),
    damageBot: (b, dmg, from) => damageBot(b, dmg, from),
    vehicles: () => S.vehList,
    vehicleMode: () => S.vehMode,
    loadMap: (json) => {
      S.map = json || null;
      if (json && json.spawns) S.spawns = json.spawns;
      S.bounds = resolveBounds(S.ctx, S);
      for (const v of S.vehList) { if (v.mesh && S.scene) S.scene.remove(v.mesh); }
      S.vehList.length = 0; S.vehReady = false;
      ensureVehicles();
      return S.vehList.length;
    },
    losClear: (x0, z0, x1, z1, hMin) => losClear(x0, z0, x1, z1, hMin),
    botOf,
    names: BOT_NAMES,
    DIFF,
    LEVELS,
    STYLES,
    state: () => S,
  };
  S.api = api;
  ensureVehicles();
  return api;
}

// تصديرات على مستوى الملف (عشان main.js ينادي update(dt, now) زي باقي الوحدات)
export function spawn(n, level, opts) { return S ? spawnBots(n, level, opts) : 0; }
export function list() { return S ? S.bots : []; }
// البوت رقم كام زي ما بييجي في الأحداث: target: 'bot3'
export function at(i) { return (S && S.bots) ? (S.bots[i | 0] || null) : null; }
export function clear() { if (S) clearAll(); }
export function stats() {
  if (!S) return { total: 0, alive: 0, kills: 0, deaths: 0, byState: {}, byTeam: {}, vehicles: 0, vehMode: 'none', level: 0, shots: 0, hits: 0 };
  const byState = {}, byTeam = {};
  let alive = 0;
  for (const b of S.bots) {
    if (b.alive) alive++;
    byState[b.state] = (byState[b.state] || 0) + 1;
    byTeam[b.team] = (byTeam[b.team] || 0) + 1;
  }
  return {
    total: S.bots.length, alive, kills: S.kills, deaths: S.deaths,
    byState, byTeam, vehicles: S.vehList.length, vehMode: S.vehMode,
    level: S.level, shots: S.stats.shots, hits: S.stats.hits,
    accuracy: S.stats.shots ? +(S.stats.hits / S.stats.shots).toFixed(2) : 0,
  };
}
// للاختبارات من غير متصفح (tests/bots.test.mjs)
export const __test = {
  loadoutFor, wpnRange, wpnDmg, wpnBurst, zoneInfo, chooseCover, perceive, sectorSpawn, SPREAD_EDGE, SPREAD_MIN,
  state: () => S,
};

export function setLevel(l) { if (S) S.level = clamp(l | 0, 0, DIFF.length - 1); return S ? S.level : 0; }
export function getLevel() { return S ? S.level : 0; }
export function setConfig(c) { if (S) Object.assign(S.cfg, c || {}); }
export function setPlayer(P) { if (S) S.player = P || null; }
export function setEnabled(v) { if (S) S.enabled = !!v; }
export function vehicles() { return S ? S.vehList : []; }
export function update(dt, arg) {
  if (!S) return;
  const P = (arg && typeof arg.x === 'number' && typeof arg.hp === 'number') ? arg : null;
  updateState(dt, P);
}
// مسجّل بالاسم عشان أي موديول يوصله من غير import مباشر
try {
  register('bots', { at, list, spawn, clear, stats, damageBot, hearShot, hearNoise, sameTeam, PLAYER_TEAM,
    setLevel, getLevel, setEnabled, setPlayer, setConfig, vehicles, update, init });
} catch (e) {}

export default init;
