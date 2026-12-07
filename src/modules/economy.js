// economy.js — الاقتصاد والتقدم: خبرة ومستوى، عملة، إحصائيات، سجل مباريات، مهام، مكافآت.
// وحدة مستقلة: بتسجّل نفسها، بتقرا من ctx (P/W/bots) وبتشتغل من غير باقي الوحدات.
// التخزين: localStorage['maydan_economy_v1'] فقط. النصوص: www/assets/i18n/strings_economy.json.
import { register, EV, on, emit, AD, clamp, hash } from '../shared.js';
import { WEAPONS } from '../data.js';
import * as modesMod from './modes.js';
import STR from '../../www/assets/i18n/strings_economy.json';
import CAT from '../../www/assets/economy/catalog.json';

/* ============================== ثوابت ============================== */
export const CFG = {
  xpBase: 300, xpStep: 150, maxLevel: 50,
  matchXp: 40, winXp: 60, killXp: 25, headXp: 5, minuteXp: 5, minuteXpMax: 30,
  matchCoins: 20, winCoins: 40, killCoins: 10,
  firstWinXp: 100, firstWinCoins: 150,
  loginCoins: [50, 60, 70, 80, 90, 100, 150],
  historyMax: 20,
  boxRarity: { common: 60, rare: 30, epic: 10 },
};

export const RANKS = [
  { min: 0, name: 'برونزي', color: '#a9714b' },
  { min: 600, name: 'فضي', color: '#b9c0c6' },
  { min: 1400, name: 'ذهبي', color: '#d8b45a' },
  { min: 2600, name: 'بلاتيني', color: '#7fc8c8' },
  { min: 4200, name: 'دايموند', color: '#7aa8ff' },
  { min: 6500, name: 'كونكرور', color: '#e0703f' },
];
export const SEASON = { id: 'S1', step: 500, max: 20, coins: 100, itemTiers: [5, 10, 15, 20] };

export const ACH = [
  { id: 'a_first_blood', name: 'أول دم', desc: 'أول قتلة', coins: 50, chk: s => s.kills >= 1 },
  { id: 'a_10k', name: '١٠ قتلات', desc: 'اقتل ١٠', coins: 80, chk: s => s.kills >= 10 },
  { id: 'a_50k', name: '٥٠ قتلة', desc: 'اقتل ٥٠', coins: 150, chk: s => s.kills >= 50 },
  { id: 'a_100k', name: '١٠٠ قتلة', desc: 'اقتل ١٠٠', coins: 250, chk: s => s.kills >= 100 },
  { id: 'a_first_win', name: 'أول فوز', desc: 'اكسب مباراة', coins: 100, chk: s => s.wins >= 1 },
  { id: 'a_10wins', name: '١٠ انتصارات', desc: 'اكسب ١٠', coins: 250, chk: s => s.wins >= 10 },
  { id: 'a_flawless', name: 'بلا موت', desc: 'ماتش من غير موت', coins: 120, chk: s => s.flawless >= 1 },
  { id: 'a_hs25', name: '٢٥ هيدشوت', desc: '٢٥ إصابة راس', coins: 120, chk: s => s.headshots >= 25 },
  { id: 'a_best7', name: 'سبعة في مباراة', desc: '٧ قتلات في مباراة', coins: 150, chk: s => s.bestKills >= 7 },
  { id: 'a_dmg1000', name: 'ألف ضرر', desc: '١٠٠٠ ضرر', coins: 100, chk: s => s.damage >= 1000 },
  { id: 'a_h_life3', name: 'تلاتة في حياة', desc: 'مخفي', hidden: true, coins: 180, chk: (s, last) => !!last && last.kills >= 3 && last.deaths === 0 },
  { id: 'a_h_hs5', name: 'خمس رؤوس', desc: 'مخفي', hidden: true, coins: 180, chk: (s, last) => !!last && last.hs >= 5 },
  { id: 'a_h_win10k', name: 'فوز بعافية', desc: 'مخفي', hidden: true, coins: 200, chk: (s, last) => !!last && last.win && last.kills >= 10 },
];

const LS = 'maydan_economy_v1';
const S = STR || {};
const ITEMS = (CAT && CAT.items) || [];

/* ============================== نصوص ============================== */
function tr(key, fallback, vars) {
  let s = S[key];
  if (s == null) s = fallback != null ? fallback : key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
  return s;
}
const n = v => AD(Math.round(Number(v) || 0));
const nd = (v, d) => AD((Number(v) || 0).toFixed(d == null ? 2 : d));

/* ============================== تخزين ============================== */
function blank() {
  return {
    v: 1,
    xp: 0, level: 1, coins: 0,
    stats: { matches: 0, wins: 0, kills: 0, deaths: 0, damage: 0, shots: 0, hits: 0, headshots: 0, playMs: 0, bestKills: 0, flawless: 0 },
    history: [],
    missions: { day: '', daily: [], week: '', weekly: [] },
    ach: {},
    weapons: {},
    unlocks: { weapon: [], outfit: [], frame: [], title: [], emote: [], vehicle: [], helmet: [] },
    equip: { weapon: '', outfit: '', frame: '', title: '', emote: '', vehicle: '', helmet: '' },
    login: { streak: 0, lastDay: '', day: 0 },
    daily: { firstWinDay: '', boxes: 0 },
    boxes: 0,
    season: { id: 'S1', xp: 0, tier: 1, claimed: [] },
    points: 0,
  };
}

function merge(base, got) {
  if (!got || typeof got !== 'object') return base;
  for (const k in base) {
    if (!(k in got)) continue;
    const b = base[k], g = got[k];
    if (b && typeof b === 'object' && !Array.isArray(b) && g && typeof g === 'object' && !Array.isArray(g)) base[k] = merge(b, g);
    else if (Array.isArray(b) && Array.isArray(g)) base[k] = g;
    else if (typeof b === typeof g || (typeof b === 'number' && typeof g === 'number')) base[k] = g;
  }
  return base;
}

let P = blank();

function read() {
  try {
    const raw = (typeof localStorage !== 'undefined') && localStorage.getItem(LS);
    if (!raw) return blank();
    return merge(blank(), JSON.parse(raw));
  } catch (e) { return blank(); }
}
function save() {
  try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) {}
}

/* ============================== وقت ============================== */
function dayKey(d) {
  const t = d || new Date();
  const p = x => (x < 10 ? '0' : '') + x;
  return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate());
}
function weekKey(d) {
  const t = d ? new Date(d) : new Date();
  const u = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
  const day = u.getUTCDay() || 7;
  u.setUTCDate(u.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(u.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((u - y0) / 86400000 + 1) / 7);
  return u.getUTCFullYear() + '-W' + (w < 10 ? '0' : '') + w;
}
function yesterdayKey() {
  const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d);
}

/* ============================== مستوى وخبرة ============================== */
export function xpForLevel(level) { return CFG.xpBase + CFG.xpStep * (Math.max(1, level) - 1); }
export function levelOf(xp) {
  let lv = 1, rest = Math.max(0, xp | 0);
  while (lv < CFG.maxLevel && rest >= xpForLevel(lv)) { rest -= xpForLevel(lv); lv++; }
  return lv;
}
export function xpInLevel(xp) {
  let lv = 1, rest = Math.max(0, xp | 0);
  while (lv < CFG.maxLevel && rest >= xpForLevel(lv)) { rest -= xpForLevel(lv); lv++; }
  return rest;
}

function addXp(amount) {
  const a = Math.max(0, Math.round(amount || 0));
  if (!a) return [];
  const before = levelOf(P.xp);
  P.xp += a;
  P.level = levelOf(P.xp);
  const ups = [];
  for (let l = before + 1; l <= P.level; l++) ups.push(l);
  if (ups.length) { save(); emit('economy_level', { level: P.level, gained: ups }); }
  return ups;
}
function addCoins(amount) {
  const a = Math.round(amount || 0);
  if (!a) return 0;
  P.coins = Math.max(0, P.coins + a);
  save();
  return a;
}

/* ============================== رتب وموسم ============================== */
export function rankOf(points) {
  const p = Math.max(0, Math.round(points || 0));
  let r = RANKS[0], next = null;
  for (let i = 0; i < RANKS.length; i++) { if (p >= RANKS[i].min) { r = RANKS[i]; next = RANKS[i + 1] || null; } }
  return { name: r.name, color: r.color, min: r.min, next: next ? next.min : 0 };
}
export function seasonTier(xp) { return Math.min(SEASON.max, 1 + Math.floor(Math.max(0, xp || 0) / SEASON.step)); }

function checkAch(last) {
  const got = [];
  for (const a of ACH) {
    if (P.ach[a.id]) continue;
    let ok = false;
    try { ok = !!a.chk(P.stats, last); } catch (e) { ok = false; }
    if (ok) { P.ach[a.id] = Date.now(); addCoins(a.coins); got.push(a.id); }
  }
  return got;
}

export function claimSeason(tier) {
  const t = Math.round(tier || 0);
  const cur = seasonTier(P.season.xp);
  if (t < 1 || t > cur) return { ok: false };
  if ((P.season.claimed || []).indexOf(t) >= 0) return { ok: false };
  P.season.claimed = (P.season.claimed || []).concat([t]);
  addCoins(SEASON.coins);
  let drop = null;
  if (SEASON.itemTiers.indexOf(t) >= 0) drop = openBox(hash('season' + t));
  save();
  emit('economy_season', { tier: t, coins: SEASON.coins, drop });
  return { ok: true, coins: SEASON.coins, drop };
}

/* ============================== مهام ============================== */
const DAILY_POOL = [
  { id: 'd_play', metric: 'matches', goal: 1, coins: 60, xp: 40 },
  { id: 'd_kill5', metric: 'kills', goal: 5, coins: 80, xp: 50 },
  { id: 'd_win1', metric: 'wins', goal: 1, coins: 100, xp: 60 },
  { id: 'd_hs3', metric: 'headshots', goal: 3, coins: 70, xp: 45 },
  { id: 'd_dmg600', metric: 'damage', goal: 600, coins: 70, xp: 45 },
  { id: 'd_flawless', metric: 'flawless', goal: 1, coins: 120, xp: 70 },
  { id: 'd_ar', metric: 'weapon:m416', goal: 3, coins: 90, xp: 55 },
  { id: 'd_smg', metric: 'class:smg', goal: 3, coins: 90, xp: 55 },
  { id: 'd_sniper', metric: 'class:sniper', goal: 2, coins: 90, xp: 55 },
];
const WEEKLY_POOL = [
  { id: 'w_play5', metric: 'matches', goal: 5, coins: 200, xp: 150 },
  { id: 'w_kill20', metric: 'kills', goal: 20, coins: 250, xp: 180 },
  { id: 'w_win3', metric: 'wins', goal: 3, coins: 300, xp: 220 },
  { id: 'w_hs15', metric: 'headshots', goal: 15, coins: 220, xp: 160 },
  { id: 'w_dmg3000', metric: 'damage', goal: 3000, coins: 220, xp: 160 },
  { id: 'w_wpn10', metric: 'weapon:m416', goal: 10, coins: 260, xp: 190 },
];

function roll(pool, seed, count) {
  const arr = pool.slice();
  const r = (function (s) { let x = s >>> 0 || 1; return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; })(seed);
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
  return arr.slice(0, count).map(m => ({ id: m.id, metric: m.metric, goal: m.goal, coins: m.coins, xp: m.xp, prog: 0, claimed: false }));
}

function ensureMissions() {
  const today = dayKey(), week = weekKey();
  let changed = false;
  if (P.missions.day !== today) {
    P.missions.day = today;
    P.missions.daily = roll(DAILY_POOL, hash('d' + today), 3);
    changed = true;
  }
  if (P.missions.week !== week) {
    P.missions.week = week;
    P.missions.weekly = roll(WEEKLY_POOL, hash('w' + week), 3);
    changed = true;
  }
  if (changed) save();
}

function bump(list, metrics) {
  const done = [];
  for (const m of list) {
    if (m.claimed) continue;
    const before = m.prog;
    const add = Number(metrics[m.metric]) || 0;
    if (add > 0) m.prog = Math.min(m.goal, m.prog + add);
    if (before < m.goal && m.prog >= m.goal) done.push(m.id);
  }
  return done;
}

export function resetLive() { resetLiveImpl(); }
export function liveState() { return JSON.parse(JSON.stringify(live)); }
export function tickLive(dt, now) { tick(dt, now); }

export function missionList() {
  ensureMissions();
  return { daily: P.missions.daily.map(m => Object.assign({}, m)), weekly: P.missions.weekly.map(m => Object.assign({}, m)) };
}

export function claimMission(id) {
  ensureMissions();
  for (const list of [P.missions.daily, P.missions.weekly]) {
    const m = list.find(x => x.id === id);
    if (!m || m.claimed || m.prog < m.goal) continue;
    m.claimed = true;
    addCoins(m.coins);
    const ups = addXp(m.xp);
    save();
    emit('economy_claim', { id, coins: m.coins, xp: m.xp, levels: ups });
    return { ok: true, coins: m.coins, xp: m.xp, levels: ups };
  }
  return { ok: false };
}

/* ============================== مكافآت يومية ============================== */
export function dailyLogin() {
  const today = dayKey();
  if (P.login.lastDay === today) return { newDay: false, coins: 0, streak: P.login.streak };
  const cont = P.login.lastDay === yesterdayKey();
  P.login.streak = cont ? Math.min(7, (P.login.streak || 0) + 1) : 1;
  P.login.lastDay = today;
  const coins = CFG.loginCoins[P.login.streak - 1] || CFG.loginCoins[0];
  addCoins(coins);
  addXp(20);
  save();
  emit('economy_daily', { streak: P.login.streak, coins });
  return { newDay: true, coins, streak: P.login.streak };
}

function firstWinToday() { return P.daily.firstWinDay === dayKey(); }

/* ============================== الصناديق والمقتنيات ============================== */
export function weaponClass(w) {
  if (!w) return 'ar';
  if (w.pellets) return 'shotgun';
  if (w.tier === 0) return 'pistol';
  if (w.mag >= 60) return 'lmg';
  if (!w.auto && (w.ammo === '300' || w.dmg >= 55)) return 'sniper';
  if (w.rpm >= 800) return 'smg';
  return 'ar';
}

export function itemById(id) { return ITEMS.find(i => i.id === id) || null; }

function pickRarity(seed) {
  const r = (function (s) { let x = s >>> 0 || 7; return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; })(seed);
  const v = r() * 100;
  if (v < CFG.boxRarity.epic) return 'epic';
  if (v < CFG.boxRarity.epic + CFG.boxRarity.rare) return 'rare';
  return 'common';
}

export function openBox(seed) {
  const rar = pickRarity((seed == null ? Date.now() : seed) ^ 0x9e37);
  let pool = ITEMS.filter(i => i.rarity === rar);
  if (!pool.length) pool = ITEMS.slice();
  const owned = id => (P.unlocks[itemById(id) ? itemById(id).type : ''] || []).indexOf(id) >= 0;
  const fresh = pool.filter(i => !owned(i.id));
  const list = fresh.length ? fresh : pool;
  const it = list[Math.floor(((seed == null ? Date.now() : seed) >>> 3) % list.length)] || list[0];
  if (!it) return null;
  const dup = owned(it.id);
  if (!dup) {
    const type = it.type;
    if (!Array.isArray(P.unlocks[type])) P.unlocks[type] = [];
    P.unlocks[type].push(it.id);
  } else {
    addCoins(40);   // مكرر = عملة بدل الحاجة
  }
  P.boxes = (P.boxes || 0) + 1;   // عدّاد الصناديق اللي اتفتحت
  save();
  emit('economy_box', { id: it.id, rarity: it.rarity, dup });
  return { item: it, dup };
}

export function shopToday() {
  const seed = hash('shop' + dayKey());
  const base = ITEMS.filter(i => !i.seasonal);
  const arr = base.slice();
  const r = (function (x) { let s0 = x >>> 0 || 1; return () => { s0 = (s0 * 1103515245 + 12345) & 0x7fffffff; return s0 / 0x7fffffff; }; })(seed);
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
  return arr.slice(0, 6);
}

export function buyItem(id) {
  const it = itemById(id);
  if (!it) return { ok: false, why: 'missing' };
  if ((P.unlocks[it.type] || []).indexOf(id) >= 0) return { ok: false, why: 'owned' };
  if (P.coins < it.price) return { ok: false, why: 'coins' };
  addCoins(-it.price);
  unlockItem(id);
  save();
  emit('economy_buy', { id });
  return { ok: true, item: it };
}

export function unlockItem(id) {
  const it = itemById(id);
  if (!it) return false;
  if (!Array.isArray(P.unlocks[it.type])) P.unlocks[it.type] = [];
  if (P.unlocks[it.type].indexOf(id) >= 0) return false;
  P.unlocks[it.type].push(id);
  save();
  return true;
}
export function equipItem(id) {
  const it = itemById(id);
  if (!it) return false;
  if ((P.unlocks[it.type] || []).indexOf(id) < 0) return false;
  P.equip[it.type] = id;
  save();
  emit('economy_equip', { type: it.type, id });
  return true;
}
export function owned(type) { return (P.unlocks[type] || []).slice(); }

/* ============================== سجل المباريات ============================== */
function pushHistory(row) {
  P.history.unshift(row);
  if (P.history.length > CFG.historyMax) P.history.length = CFG.historyMax;
}

/* ============================== تسجيل مباراة ============================== */
export function recordMatch(res, live) {
  const r = res || {};
  const L = live || {};
  ensureMissions();
  const win = !r.draw && r.winner === 0;
  const kills = Math.max(0, Math.round(L.kills || 0));
  const deaths = Math.max(0, Math.round(L.deaths || 0));
  const hs = Math.max(0, Math.round(L.headshots || 0));
  const dmg = Math.max(0, Math.round(L.damage || 0));
  const shots = Math.max(0, Math.round(L.shots || 0));
  const hits = Math.max(0, Math.round(L.hits || 0));
  const dur = Math.max(0, Math.round(r.duration != null ? r.duration : (L.duration || 0)));
  const acc = shots > 0 ? clamp(hits / shots, 0, 1) : 0;
  const flawless = deaths === 0 && kills > 0;
  const rows = Array.isArray(r.scoreboard) ? r.scoreboard : [];
  const rank = Math.max(0, rows.findIndex(x => x && x.human) + 1);
  const mode = r.mode || L.mode || '';
  const map = L.map || '';

  // خبرة وعملة
  let xp = CFG.matchXp + kills * CFG.killXp + hs * CFG.headXp + (win ? CFG.winXp : 0)
    + Math.min(CFG.minuteXpMax, Math.round(dur / 60) * CFG.minuteXp);
  let coins = CFG.matchCoins + kills * CFG.killCoins + (win ? CFG.winCoins : 0);

  // أول فوز في اليوم
  let firstWin = false;
  if (win && !firstWinToday()) {
    firstWin = true;
    P.daily.firstWinDay = dayKey();
    xp += CFG.firstWinXp;
    coins += CFG.firstWinCoins;
  }

  // الإحصائيات
  const st = P.stats;
  st.matches += 1;
  if (win) st.wins += 1;
  st.kills += kills; st.deaths += deaths; st.damage += dmg;
  st.shots += shots; st.hits += hits; st.headshots += hs;
  st.playMs += dur * 1000;
  st.bestKills = Math.max(st.bestKills || 0, kills);
  if (flawless) st.flawless = (st.flawless || 0) + 1;

  // تقدّم المهام
  const metrics = {
    matches: 1, wins: win ? 1 : 0, kills, deaths, headshots: hs, damage: dmg,
    flawless: flawless ? 1 : 0,
  };
  const wk = (L.weaponKills || {});
  for (const id in wk) {
    metrics['weapon:' + id] = (metrics['weapon:' + id] || 0) + wk[id];
    const w = WEAPONS[id];
    if (w) {
      const cls = weaponClass(w);
      metrics['class:' + cls] = (metrics['class:' + cls] || 0) + wk[id];
    }
    const wp = P.weapons[id] || (P.weapons[id] = { kills: 0, level: 1 });
    wp.kills += wk[id];
    const nl = 1 + Math.floor(wp.kills / 10);
    if (nl > wp.level) { wp.level = nl; emit('economy_wpnlevel', { id, level: nl }); }
  }
  const doneDaily = bump(P.missions.daily, metrics);
  const doneWeekly = bump(P.missions.weekly, metrics);

  // صندوق مكافأة آخر المباراة (حاجة شكلية) بيتفتح على طول
  P.boxes = (P.boxes || 0) + 1;
  const drop = openBox(hash(String(Date.now()) + ':' + kills + ':' + dur) >>> 0);

  const levels = addXp(xp);
  addCoins(coins);

  // نقاط الرتبة (محلي، مفيش سيرفر)
  P.points = Math.max(0, (P.points || 0) + (win ? 25 : -5) + kills * 3);
  // الموسم: خبرة المسار المجاني
  P.season.xp = (P.season.xp || 0) + xp;
  P.season.tier = seasonTier(P.season.xp);

  const row = {
    at: Date.now(), mode, map, win, rank, kills, deaths, damage: dmg,
    acc: Math.round(acc * 100), hs, dur, xp, coins,
  };
  pushHistory(row);
  const lastForAch = { kills, deaths, hs, win, damage: dmg };
  const ach = checkAch(lastForAch);
  save();

  const summary = {
    xp, coins, levels, level: P.level, firstWin, drop, flawless, rank, win,
    missionsDone: doneDaily.concat(doneWeekly), row, ach,
    rankName: rankOf(P.points).name, seasonTier: P.season.tier,
  };
  emit('economy_match', summary);
  return summary;
}

/* ============================== متابعة المباراة ============================== */
const live = {
  on: false, kills: 0, deaths: 0, damage: 0, hits: 0, shots: 0, headshots: 0,
  weaponKills: {}, flawless: true, t0: 0, hitAt: {}, lastMag: 0, lastResult: null, map: '', mode: '',
};
let prevAlive = [];

function resetLiveImpl() {
  live.on = false; live.kills = 0; live.deaths = 0; live.damage = 0; live.hits = 0; live.shots = 0;
  live.headshots = 0; live.weaponKills = {}; live.flawless = true; live.hitAt = {}; live.lastMag = 0;
  prevAlive = [];
}
function startLive(map, mode) {
  resetLiveImpl();
  live.on = true; live.t0 = Date.now(); live.map = map || ''; live.mode = mode || '';
}

let CTX = null;
function modesState() {
  try { return modesMod.state ? modesMod.state() : null; } catch (e) { return null; }
}

function botAlive(b) {
  if (!b) return false;
  if (b.alive === false) return false;
  if (b.m && b.m.visible === false) return false;
  return true;
}

function tick(dt, now) {
  const ctx = CTX;
  if (!ctx) return;
  const W = ctx.W;
  if (W && typeof W.mag === 'number') {
    const mag = W.mag | 0;
    if (live.lastMag && mag < live.lastMag) live.shots += live.lastMag - mag;
    live.lastMag = mag;
  }
  const bots = ctx.bots || [];
  for (let i = 0; i < bots.length; i++) {
    const a = botAlive(bots[i]);
    const was = prevAlive[i];
    if (was === true && a === false) {
      const t = live.hitAt[i] || 0;
      if (now - t < 8000) {
        live.kills += 1;
        const wid = (W && W.id) || 'unknown';
        live.weaponKills[wid] = (live.weaponKills[wid] || 0) + 1;
        emit('economy_kill', { kills: live.kills, weapon: wid });
      }
    }
    prevAlive[i] = a;
  }

  const st = modesState();
  if (st) {
    if (st.phase === 'live' && !live.on) startLive(live.map, st.mode);
    if (st.phase === 'idle' && live.on) resetLiveImpl();
    if (st.phase === 'over' && st.result && st.result !== live.lastResult) {
      live.lastResult = st.result;
      const L = {
        kills: live.kills, deaths: live.deaths, damage: live.damage, hits: live.hits,
        shots: live.shots, headshots: live.headshots, weaponKills: live.weaponKills,
        flawless: live.flawless, map: live.map, mode: st.mode || live.mode,
        duration: Math.round((Date.now() - live.t0) / 1000),
      };
      const sum = recordMatch(st.result, L);
      showSummary(sum);
      resetLiveImpl();
    }
  }
}

/* ============================== واجهة ============================== */
let el = { root: null, chip: null, sum: null, tab: 'progress' };
let cssDone = false;

function injectCss() {
  if (cssDone || typeof document === 'undefined') return;
  cssDone = true;
  const st = document.createElement('style');
  st.textContent = `
#eco-chip{position:fixed;left:10px;top:54px;z-index:8;display:flex;align-items:center;gap:6px;
 background:#0009;border:1px solid #fff5;border-radius:18px;color:#fff;font:600 13px 'Cairo',sans-serif;
 padding:5px 10px;direction:rtl;cursor:pointer;user-select:none}
#eco-chip .lv{color:#d8b45a}
#eco-panel{position:fixed;inset:0;z-index:45;display:none;flex-direction:column;background:#0d0f12f4;
 color:#f2eee2;font-family:'Cairo',sans-serif;direction:rtl}
#eco-panel.on{display:flex}
#eco-panel .top{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 8px}
#eco-panel .ttl{font-size:20px;font-weight:700}
#eco-panel .x{width:34px;height:34px;border-radius:50%;background:#ffffff1a;border:1px solid #ffffff40;
 display:flex;align-items:center;justify-content:center;font-size:18px}
#eco-panel .tabs{display:flex;gap:6px;padding:0 12px 10px;overflow-x:auto}
#eco-panel .tab{flex:0 0 auto;padding:8px 14px;border-radius:14px;background:#ffffff12;border:1px solid #ffffff26;font-size:14px}
#eco-panel .tab.on{background:#d8b45a33;border-color:#d8b45a}
#eco-panel .body{flex:1;overflow-y:auto;padding:0 14px 24px}
#eco-panel .card{background:#ffffff0d;border:1px solid #ffffff1f;border-radius:14px;padding:10px 13px;margin-bottom:9px}
#eco-panel .row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:22px}
#eco-panel .grid>div{text-align:right;min-width:0}
#eco-panel .bar{height:8px;border-radius:6px;background:#ffffff1f;overflow:hidden;margin-top:8px}
#eco-panel .bar i{display:block;height:100%;background:#d8b45a}
#eco-panel .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#eco-panel .k{opacity:.65;font-size:12px}
#eco-panel .v{font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#eco-panel .btn{padding:7px 14px;border-radius:12px;background:#d8b45a;color:#1a1a1a;font-weight:700;font-size:13px;border:0}
#eco-panel .btn.off{background:#ffffff1a;color:#ffffff77}
#eco-panel .done{color:#7ed07e;font-size:12px}
#eco-panel .miss{opacity:.55;font-size:12px}
#eco-panel .item{display:flex;align-items:center;gap:10px;min-width:0}
#eco-panel .btn{flex:0 0 auto}
#eco-panel .sw{width:26px;height:26px;border-radius:8px;border:1px solid #ffffff40}
#eco-sum{position:fixed;left:50%;top:72px;transform:translateX(-50%);z-index:46;display:none;
 background:#0b0b0beb;border:1px solid #d8b45a88;border-radius:16px;padding:12px 16px;color:#fff;
 font-family:'Cairo',sans-serif;direction:rtl;min-width:220px;text-align:center}
#eco-sum.on{display:block}
#eco-sum .big{font-size:17px;font-weight:700;color:#d8b45a}
#eco-sum .l{font-size:13px;opacity:.9;margin-top:4px}
#eco-sum .close{margin-top:8px;font-size:12px;opacity:.6}
`;
  try { (document.head || document.body).appendChild(st); } catch (e) {}
}

function mkChip() {
  if (el.chip || typeof document === 'undefined') return el.chip;
  const b = document.createElement('div');
  b.id = 'eco-chip';
  b.addEventListener('click', () => openPanel());
  document.body.appendChild(b);
  el.chip = b;
  return b;
}

function chipText() {
  return '<span class="lv">' + tr('chip_level', 'مستوى') + ' ' + n(P.level) + '</span><span>·</span><span>' + n(P.coins) + ' 🪙</span>';
}
function refreshChip() {
  const c = mkChip();
  if (c) c.innerHTML = chipText();
}

function statLine(k, v) { return '<div><div class="k">' + k + '</div><div class="v">' + v + '</div></div>'; }

function accPct() {
  const s = P.stats;
  return s.shots > 0 ? Math.round(clamp(s.hits / s.shots, 0, 1) * 100) : 0;
}

function tabProgress() {
  const need = xpForLevel(P.level), have = xpInLevel(P.xp);
  const pct = Math.round(clamp(have / need, 0, 1) * 100);
  const s = P.stats;
  const winPct = s.matches ? Math.round((s.wins / s.matches) * 100) : 0;
  return '' +
    '<div class="card"><div class="row"><div><div class="k">' + tr('lvl', 'المستوى') + '</div>' +
    '<div class="v" style="font-size:26px">' + n(P.level) + '</div></div>' +
    '<div style="text-align:left"><div class="k">' + tr('coins', 'العملة') + '</div><div class="v">' + n(P.coins) + ' 🪙</div></div></div>' +
    '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
    '<div class="k" style="margin-top:6px">' + n(have) + ' / ' + n(need) + ' ' + tr('xp', 'خبرة') + '</div></div>' +
    '<div class="card"><div class="row"><b>' + tr('stats', 'إحصائياتي') + '</b><span class="k">' +
    tr('matches_n', 'مباريات') + ' ' + n(s.matches) + '</span></div>' +
    '<div class="grid" style="margin-top:10px">' +
    statLine(tr('wins', 'فوز'), n(s.wins) + ' (' + n(winPct) + '٪)') +
    statLine(tr('kills', 'قتلات'), n(s.kills)) +
    statLine(tr('deaths', 'موت'), n(s.deaths)) +
    statLine(tr('kd', 'قتل/موت'), s.deaths ? nd(s.kills / s.deaths, 2) : n(s.kills)) +
    statLine(tr('damage', 'ضرر'), n(s.damage)) +
    statLine(tr('acc', 'دقة'), n(accPct()) + '٪') +
    statLine(tr('hs', 'هيدشوت'), n(s.headshots)) +
    statLine(tr('best', 'أفضل مباراة'), n(s.bestKills) + ' ' + tr('kills', 'قتلات')) +
    '</div></div>' +
    '<div class="card"><div class="row"><b>' + tr('rank', 'الرتبة') + '</b><span class="k" style="color:' + rankOf(P.points).color + '">' +
    rankOf(P.points).name + '</span></div><div class="k" style="margin-top:6px">' + n(P.points) + ' ' + tr('points', 'نقطة') +
    (rankOf(P.points).next ? (' · ' + tr('next_rank', 'باقي') + ' ' + n(Math.max(0, rankOf(P.points).next - P.points))) : '') + '</div></div>' +
    '<div class="card"><div class="row"><b>' + tr('login', 'مكافأة الدخول') + '</b><span class="k">' +
    n(P.login.streak) + '/٧</span></div>' +
    '<div class="k" style="margin-top:6px">' + tr('login_hint', 'كل يوم بتدخل فيه بتاخد عملة، واليوم السابع أكبر.') + '</div></div>';
}

function missionRow(m) {
  const pct = Math.round(clamp(m.prog / m.goal, 0, 1) * 100);
  const ready = m.prog >= m.goal;
  const btn = m.claimed
    ? '<span class="done">' + tr('claimed', 'اتاخدت') + '</span>'
    : (ready ? '<button class="btn" data-claim="' + m.id + '">' + tr('claim', 'استلم') + '</button>'
      : '<span class="miss">' + n(m.prog) + '/' + n(m.goal) + '</span>');
  return '<div class="card"><div class="row"><div>' + tr(m.id, m.id) + '</div>' + btn + '</div>' +
    '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
    '<div class="k" style="margin-top:6px">' + n(m.coins) + ' 🪙 · ' + n(m.xp) + ' ' + tr('xp', 'خبرة') + '</div></div>';
}

function tabShop() {
  const shop = shopToday();
  const owned = it => (P.unlocks[it.type] || []).indexOf(it.id) >= 0;
  const rows = shop.map(it => {
    const has = owned(it);
    const can = P.coins >= it.price;
    return '<div class="card"><div class="row"><div class="item">' +
      '<span class="sw" style="background:' + (it.color || '#888') + '"></span>' +
      '<div><div>' + it.name + (it.seasonal ? ' <span class="k">(' + tr('seasonal', 'موسمي') + ')</span>' : '') + '</div>' +
      '<div class="k">' + tr('r_' + it.rarity, it.rarity) + ' · ' + tr('t_' + it.type, it.type) + '</div></div></div>' +
      (has ? '<span class="done">' + tr('owned', 'عندك') + '</span>'
        : '<button class="btn' + (can ? '' : ' off') + '" data-buy="' + it.id + '">' + n(it.price) + ' 🪙</button>') +
      '</div>' +
      '<div class="row" style="margin-top:6px"><button class="btn off" data-prev="' + it.id + '">' + tr('preview', 'معاينة') + '</button>' +
      '<span class="k">' + tr('cosmetic_only', 'شكل بس، مفيش أي تأثير على اللعب') + '</span></div></div>';
  }).join('');
  const skins = ITEMS.filter(i => i.type === 'weapon').length;
  return '<div class="card"><div class="row"><b>' + tr('shop', 'المتجر') + '</b><span class="k">' + n(P.coins) + ' 🪙</span></div>' +
    '<div class="k" style="margin-top:4px">' + tr('shop_hint', 'بيتغير كل يوم. كله بعملة اللعب، مفيش فلوس حقيقية.') + '</div></div>' +
    rows +
    '<div class="card"><div class="row"><span>' + tr('wpn_skins', 'سكنات سلاح متاحة') + '</span><b>' + n(skins) + '</b></div></div>';
}

function tabAch() {
  const list = ACH.map(a => {
    const has = !!P.ach[a.id];
    const hidden = a.hidden && !has;
    return '<div class="card"><div class="row"><div>' +
      (hidden ? tr('hidden_name', '؟؟؟') : a.name) + '</div>' +
      (has ? '<span class="done">' + tr('unlocked', 'اتفتحت') + '</span>' : '<span class="miss">' + tr('locked', 'مقفولة') + '</span>') +
      '</div><div class="k" style="margin-top:4px">' +
      (hidden ? tr('hidden_desc', 'إنجاز مخفي، اعمله وهو بيتفتح') : a.desc) + ' · ' + n(a.coins) + ' 🪙</div></div>';
  }).join('');
  const got = ACH.filter(a => P.ach[a.id]).length;
  return '<div class="card"><div class="row"><b>' + tr('ach', 'الإنجازات') + '</b><span class="k">' + n(got) + '/' + n(ACH.length) + '</span></div></div>' + list;
}

function tabSeason() {
  const tier = seasonTier(P.season.xp);
  const claimed = P.season.claimed || [];
  let rows = '';
  for (let t = 1; t <= Math.min(SEASON.max, tier + 2); t++) {
    const done = t <= tier;
    const got = claimed.indexOf(t) >= 0;
    const item = SEASON.itemTiers.indexOf(t) >= 0;
    rows += '<div class="card"><div class="row"><div>' + tr('tier', 'مستوى') + ' ' + n(t) + (item ? ' · ' + tr('box', 'صندوق') : '') + '</div>' +
      (got ? '<span class="done">' + tr('claimed', 'اتاخدت') + '</span>'
        : (done ? '<button class="btn" data-season="' + t + '">' + tr('claim', 'استلم') + ' ' + n(SEASON.coins) + ' 🪙</button>'
          : '<span class="miss">' + n(t * SEASON.step) + ' ' + tr('xp', 'خبرة') + '</span>')) + '</div></div>';
  }
  return '<div class="card"><div class="row"><b>' + tr('season', 'باس الموسم') + '</b><span class="k">' + tr('tier', 'مستوى') + ' ' + n(tier) + '</span></div>' +
    '<div class="k" style="margin-top:4px">' + tr('season_hint', 'مسار مجاني بالخبرة بس. مفيش مسار مدفوع في لعبة أوفلاين.') + '</div>' +
    '<div class="bar"><i style="width:' + Math.round(((P.season.xp % SEASON.step) / SEASON.step) * 100) + '%"></i></div></div>' + rows;
}

function tabWeapons() {
  const ids = Object.keys(P.weapons || {});
  if (!ids.length) return '<div class="card">' + tr('no_wpn', 'لسه مفيش قتلات بأي سلاح.') + '</div>';
  ids.sort((a, b) => (P.weapons[b].kills || 0) - (P.weapons[a].kills || 0));
  return ids.map(id => {
    const w = P.weapons[id];
    const def = WEAPONS[id] || { ar: id };
    const next = 10 - (w.kills % 10);
    return '<div class="card"><div class="row"><div>' + (def.ar || id) + '</div><span class="k">' + tr('lvl', 'المستوى') + ' ' + n(w.level) + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.round(((w.kills % 10) / 10) * 100) + '%"></i></div>' +
      '<div class="k" style="margin-top:6px">' + n(w.kills) + ' ' + tr('kills', 'قتلات') + ' · ' + tr('next_lvl', 'باقي') + ' ' + n(next) + '</div></div>';
  }).join('');
}

function tabMissions() {
  const L = missionList();
  return '<div class="card"><b>' + tr('daily', 'مهام اليوم') + '</b><div class="k" style="margin-top:4px">' +
    tr('reset_daily', 'بتتغير كل يوم') + '</div></div>' +
    L.daily.map(missionRow).join('') +
    '<div class="card"><b>' + tr('weekly', 'مهام الأسبوع') + '</b><div class="k" style="margin-top:4px">' +
    tr('reset_weekly', 'بتتغير كل أسبوع') + '</div></div>' +
    L.weekly.map(missionRow).join('');
}

function tabItems() {
  const types = ['weapon', 'outfit', 'helmet', 'vehicle', 'frame', 'title', 'emote'];
  const names = {
    weapon: tr('t_weapon', 'سكن سلاح'), outfit: tr('t_outfit', 'لبس'), helmet: tr('t_helmet', 'خوذة'),
    vehicle: tr('t_vehicle', 'دهان عربية'), frame: tr('t_frame', 'إطار'), title: tr('t_title', 'لقب'),
    emote: tr('t_emote', 'إيموت'),
  };
  let out = '';
  for (const tp of types) {
    const ids = owned(tp);
    if (!ids.length) continue;
    out += '<div class="card"><b>' + names[tp] + '</b>' +
      ids.map(id => {
        const it = itemById(id);
        if (!it) return '';
        const on = P.equip[tp] === id;
        return '<div class="row" style="margin-top:8px"><div class="item">' +
          '<span class="sw" style="background:' + (it.color || '#888') + '"></span><span>' + it.name + '</span></div>' +
          (on ? '<span class="done">' + tr('equipped', 'مِركّب') + '</span>'
            : '<button class="btn" data-equip="' + id + '">' + tr('equip', 'ركّب') + '</button>') + '</div>';
      }).join('') + '</div>';
  }
  if (!out) out = '<div class="card"><b>' + tr('nothing', 'لسه مفيش حاجة') + '</b><div class="k" style="margin-top:6px">' +
    tr('nothing_hint', 'صندوق آخر المباراة بيدي حاجة شكلية.') + '</div></div>';
  return out + '<div class="card"><div class="row"><span>' + tr('boxes', 'صناديق اتفتحت') + '</span><b>' + n(P.boxes) + '</b></div></div>';
}

function tabHistory() {
  if (!P.history.length) return '<div class="card">' + tr('no_history', 'لسه مفيش مباريات مسجّلة.') + '</div>';
  return P.history.map((h, i) => {
    const d = new Date(h.at);
    const when = dayKey(d);
    const res = h.win ? tr('win', 'فوز') : (h.rank === 1 ? tr('first', 'الأول') : tr('loss', 'خسارة'));
    return '<div class="card"><div class="row"><b>' + tr('m' + (i + 1), 'مباراة') + ' ' + n(P.stats.matches - i) + '</b>' +
      '<span class="k">' + when + '</span></div>' +
      '<div class="row" style="margin-top:6px"><span>' + res + '</span>' +
      '<span>' + n(h.kills) + ' ' + tr('kills', 'قتلات') + ' · ' + n(h.deaths) + ' ' + tr('deaths', 'موت') +
      ' · ' + n(h.acc) + '٪</span></div>' +
      '<div class="k" style="margin-top:4px">+' + n(h.xp) + ' ' + tr('xp', 'خبرة') + ' · +' + n(h.coins) + ' 🪙</div></div>';
  }).join('');
}

function bodyFor(tab) {
  if (tab === 'missions') return tabMissions();
  if (tab === 'shop') return tabShop();
  if (tab === 'ach') return tabAch();
  if (tab === 'season') return tabSeason();
  if (tab === 'weapons') return tabWeapons();
  if (tab === 'items') return tabItems();
  if (tab === 'history') return tabHistory();
  return tabProgress();
}

function renderPanel() {
  if (!el.root) return;
  const tabs = [['progress', tr('tab_progress', 'التقدم')], ['missions', tr('tab_missions', 'المهام')],
    ['shop', tr('tab_shop', 'المتجر')], ['ach', tr('tab_ach', 'الإنجازات')], ['season', tr('tab_season', 'الموسم')],
    ['weapons', tr('tab_weapons', 'الأسلحة')], ['items', tr('tab_items', 'المقتنيات')], ['history', tr('tab_history', 'السجل')]];
  const head = '<div class="top"><div class="ttl">' + tr('title', 'التقدم والاقتصاد') + '</div>' +
    '<div class="x" data-close="1">✕</div></div>' +
    '<div class="tabs">' + tabs.map(t => '<div class="tab' + (el.tab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</div>').join('') + '</div>';
  el.root.innerHTML = head + '<div class="body">' + bodyFor(el.tab) + '</div>';
}

export function openPanel(tab) {
  if (typeof document === 'undefined') return false;
  injectCss();
  if (!el.root) {
    const r = document.createElement('div');
    r.id = 'eco-panel';
    r.addEventListener('click', onPanelClick);
    for (const ev of ['touchstart', 'mousedown', 'pointerdown']) {
      r.addEventListener(ev, e => e.stopPropagation(), { passive: true });
    }
    document.body.appendChild(r);
    el.root = r;
  }
  if (tab) el.tab = tab;
  ensureMissions();
  dailyLogin();
  renderPanel();
  el.root.classList.add('on');
  refreshChip();
  if (el.chip) el.chip.style.display = 'none';
  return true;
}
export function closePanel() {
  if (el.root) el.root.classList.remove('on');
  if (el.chip) el.chip.style.display = '';
}

function onPanelClick(e) {
  const t = e.target;
  if (!t || !t.dataset) return;
  if (t.dataset.close) { closePanel(); return; }
  if (t.dataset.tab) { el.tab = t.dataset.tab; renderPanel(); return; }
  if (t.dataset.claim) {
    const r = claimMission(t.dataset.claim);
    if (r && r.ok) toastMsg(tr('claimed_toast', 'استلمت') + ' ' + n(r.coins) + ' 🪙');
    renderPanel(); refreshChip(); return;
  }
  if (t.dataset.buy) {
    const r = buyItem(t.dataset.buy);
    toastMsg(r.ok ? tr('bought', 'اتشرى') : tr('no_coins', 'العملة مش كفاية'));
    renderPanel(); refreshChip(); return;
  }
  if (t.dataset.prev) {
    const it = itemById(t.dataset.prev);
    if (it) toastMsg(tr('preview', 'معاينة') + ': ' + it.name);
    return;
  }
  if (t.dataset.season) {
    const r = claimSeason(+t.dataset.season);
    if (r.ok) toastMsg(tr('claimed_toast', 'استلمت') + ' ' + n(r.coins) + ' 🪙');
    renderPanel(); refreshChip(); return;
  }
  if (t.dataset.equip) {
    if (equipItem(t.dataset.equip)) toastMsg(tr('equipped_toast', 'اتركّب'));
    renderPanel(); return;
  }
}

let toastT = 0;
function toastMsg(msg) {
  if (typeof document === 'undefined') return;
  let t = document.getElementById('eco-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'eco-toast';
    t.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:47;background:#0b0b0beb;' +
      'border:1px solid #ffffff40;border-radius:14px;padding:8px 16px;color:#fff;font:600 14px Cairo,sans-serif;direction:rtl;display:none';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = 'block';
  toastT = Date.now() + 2200;
}

function showSummary(sum) {
  if (typeof document === 'undefined' || !sum) return;
  injectCss();
  if (!el.sum) {
    const d = document.createElement('div');
    d.id = 'eco-sum';
    d.addEventListener('click', e => { if (e.target && e.target.dataset && e.target.dataset.close) hideSummary(); });
    document.body.appendChild(d);
    el.sum = d;
  }
  const lines = [];
  lines.push('<div class="big">+' + n(sum.xp) + ' ' + tr('xp', 'خبرة') + ' · +' + n(sum.coins) + ' 🪙</div>');
  if (sum.firstWin) lines.push('<div class="l">' + tr('first_win', 'أول فوز النهاردة، بونص زيادة') + '</div>');
  if (sum.levels && sum.levels.length) lines.push('<div class="l">' + tr('level_up', 'طلعت مستوى') + ' ' + n(sum.level) + '</div>');
  if (sum.drop && sum.drop.item) lines.push('<div class="l">' + tr('box_drop', 'من الصندوق:') + ' ' + sum.drop.item.name +
    (sum.drop.dup ? ' (' + tr('dup', 'مكرر، اتحول عملة') + ')' : '') + '</div>');
  if (sum.missionsDone && sum.missionsDone.length) lines.push('<div class="l">' + tr('missions_done', 'مهام خلصت، استلمها من تاب المهام') + '</div>');
  lines.push('<div class="close" data-close="1">' + tr('tap_close', 'اضغط للإغلاق') + '</div>');
  el.sum.innerHTML = lines.join('');
  el.sum.classList.add('on');
  setTimeout(hideSummary, 9000);
}
function hideSummary() { if (el.sum) el.sum.classList.remove('on'); }

/* ============================== واجهة للاختبار ============================== */
export const __test = {
  CFG, blank, merge, dayKey, weekKey, xpForLevel, levelOf, xpInLevel,
  get profile() { return P; },
  setProfile(p) { P = merge(blank(), p || {}); P.level = levelOf(P.xp); save(); return P; },
  reset() { P = blank(); save(); refreshChip(); return P; },
  recordMatch, live, resetLive: resetLiveImpl, tick, missionList, claimMission, dailyLogin, openBox,
  unlockItem, equipItem, owned, itemById, weaponClass,
};

/* ============================== تسجيل الوحدة ============================== */
register('economy', {
  init(ctx) {
    CTX = ctx || null;
    P = read();
    P.level = levelOf(P.xp);
    ensureMissions();
    const d = dailyLogin();
    if (typeof document !== 'undefined') { injectCss(); refreshChip(); }
    if (d.newDay) setTimeout(() => toastMsg(tr('daily_toast', 'مكافأة اليوم') + ': ' + n(d.coins) + ' 🪙 (يوم ' + n(d.streak) + ')'), 1200);
    try {
      const g = (typeof globalThis !== 'undefined') ? globalThis : null;
      if (g) g.__ECO = {
        profile: () => JSON.parse(JSON.stringify(P)),
        open: openPanel, close: closePanel, summary: showSummary,
        missions: missionList, claim: claimMission,
        recordMatch, tick, resetLive,
        state: () => ({
          level: P.level, xp: P.xp, coins: P.coins, matches: P.stats.matches,
          history: P.history.length, missions: P.missions.daily.length + P.missions.weekly.length,
          boxes: P.boxes, live: { kills: live.kills, shots: live.shots, hits: live.hits, on: live.on },
        }),
        weaponClass,
        test: __test,
      };
    } catch (e) {}
  },
  update(dt, now) {
    tick(dt, now);
    if (toastT && Date.now() > toastT) {
      toastT = 0;
      const t = (typeof document !== 'undefined') ? document.getElementById('eco-toast') : null;
      if (t) t.style.display = 'none';
    }
  },
});

/* ============================== الأحداث ============================== */
on(EV.HIT, d => {
  if (!d) return;
  const dmg = Number(d.damage) || 0;
  live.damage += dmg;
  live.hits += 1;
  if (d.head) live.headshots += 1;
  const m = /^bot(\d+)$/.exec(String(d.target || ''));
  if (m) live.hitAt[+m[1]] = (typeof performance !== 'undefined' ? performance.now() : Date.now());
});
on(EV.PLAYER_DEATH, () => { live.deaths += 1; live.flawless = false; });
