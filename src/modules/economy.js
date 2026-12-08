// economy.js — الاقتصاد والتقدم: خبرة ومستوى، عملة، إحصائيات، سجل مباريات، مهام، مكافآت.
// وحدة مستقلة: بتسجّل نفسها، بتقرا من ctx (P/W/bots) وبتشتغل من غير باقي الوحدات.
// التخزين: localStorage['maydan_economy_v1'] فقط. النصوص: www/assets/i18n/strings_economy.json.
import * as ICO from '../ui/icons.js';
import { register, EV, on, emit, AD, clamp, hash } from '../shared.js';
import { WEAPONS } from '../data.js';
import * as modesMod from './modes.js';
import { W as WEAP, takeWeapon, giveAmmo } from './weapons.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import STR from '../../www/assets/i18n/strings_economy.json' with { type: 'json' };
import CAT from '../../www/assets/economy/catalog.json' with { type: 'json' };
import CHARS from '../../www/assets/chars/variants.json' with { type: 'json' };
import { paintVariant, make as makeChar, forget as forgetChar } from './character.js';   // نفس مسار اللعبة: تلوين + تكستشرات العائلة + وش نضيف
import { build as buildWpnMesh, glbKeyFor } from './wpnmesh.js';   // ميشات الأسلحة الحقيقية (assets/wpn)
import { count as invCount, removeItem as invRemove } from './lootinv.js';   // مكونات C4 من شنطة الماتش

/* ============================== ثوابت ============================== */
/* مفتاح الاقتصاد (قرار علي ٥:٠٠): الأسلحة ببلاش في كل الأوضاع.
   الكود كله موجود زي ما هو — الفلاج ده بس بيمنع الدفع. رجّعها بـtrue لو طلب. */
export let ECONOMY_ENABLED = false;
/* للاختبارات: تشغيل/قفل الاقتصاد من غير تعديل الكود */
export function setEconomyEnabled(v) { ECONOMY_ENABLED = !!v; return ECONOMY_ENABLED; }

export const CFG = {
  xpBase: 300, xpStep: 150, maxLevel: 50,
  matchXp: 40, winXp: 60, killXp: 25, headXp: 5, minuteXp: 5, minuteXpMax: 30,
  matchCoins: 20, winCoins: 40, killCoins: 10,
  firstWinXp: 100, firstWinCoins: 150,
  loginCoins: [50, 60, 70, 80, 90, 100, 150],
  historyMax: 20,
  boxRarity: { common: 60, rare: 30, epic: 10 },
  assistPoints: 8,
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
const n = v => String(Math.round(Number(v) || 0));   // أرقام لاتينية في الـHUD (قرار ٥:١٢)
const nd = (v, d) => AD((Number(v) || 0).toFixed(d == null ? 2 : d));

/* ============================== تخزين ============================== */
function blank() {
  return {
    v: 1,
    xp: 0, level: 1, coins: 0,
    stats: { matches: 0, wins: 0, kills: 0, deaths: 0, damage: 0, shots: 0, hits: 0, headshots: 0, playMs: 0, bestKills: 0, flawless: 0, assists: 0 },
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
    rivals: [],
    prefs: { autoBuy: true },
  };
}

function merge(base, got) {
  if (!got || typeof got !== 'object') return base;
  for (const k of Object.keys(got)) {
    const g = got[k], b = base[k];
    if (b === undefined) { base[k] = g; continue; }          // مفاتيح مفتوحة (إنجازات، أسلحة، مقتنيات)
    // ملف محفوظ باظ أو من نسخة قديمة مايقدرش يحوّل مصفوفة لـnull أو لكائن، ولا رقم لنص
    if (Array.isArray(b)) { if (Array.isArray(g)) base[k] = g; continue; }
    if (b && typeof b === 'object') { if (g && typeof g === 'object' && !Array.isArray(g)) base[k] = merge(b, g); continue; }
    if (typeof b === typeof g && g !== null) base[k] = g;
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
  if (!NO_SHOP) emit('economy_season', { tier: t, coins: SEASON.coins, drop });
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
    if (!NO_SHOP) emit('economy_claim', { id, coins: m.coins, xp: m.xp, levels: ups });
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
  if (!NO_SHOP) emit('economy_daily', { streak: P.login.streak, coins });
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
  // سكنات التحديات بتتفتح بالقتل بس — الصندوق مينفعش يدّيها، وإلا اللاعب بيخسر
  // مكافأة القتل اللي كان المفروض يستلمها عند الحد.
  const drop = ITEMS.filter(i => !i.challenge && !i.hide);
  let pool = drop.filter(i => i.rarity === rar);
  if (!pool.length) pool = drop;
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
  if (!NO_SHOP) emit('economy_box', { id: it.id, rarity: it.rarity, dup });
  return { item: it, dup };
}

export function shopToday() {
  const seed = hash('shop' + dayKey());
  const base = ITEMS.filter(i => !i.seasonal && !i.challenge && !i.hide);   // سكنات التحديات بتتفتح باللعب مش بالشرا
  const arr = base.slice();
  const r = (function (x) { let s0 = x >>> 0 || 1; return () => { s0 = (s0 * 1103515245 + 12345) & 0x7fffffff; return s0 / 0x7fffffff; }; })(seed);
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
  return arr.slice(0, 6);
}

export function buyItem(id) {
  if (!ECONOMY_ENABLED) return { ok: false, why: 'disabled' };   /* مفيش شراء — بيرجع كائن، مش رمي */
  const it = itemById(id);
  if (!it) return { ok: false, why: 'missing' };
  if ((P.unlocks[it.type] || []).indexOf(id) >= 0) return { ok: false, why: 'owned' };
  if (P.coins < it.price) return { ok: false, why: 'coins' };
  unlockItem(id);          // الحاجة الأول، بعدين الخصم: لو التطبيق قفل في النص اللاعب مايخسرش عملة
  addCoins(-it.price);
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
  if (it.type === 'outfit') applyLook();   // ٥٥٠: اللبس المدفوع بيغيّر شكل الموديل
  return true;
}
export function owned(type) { return (P.unlocks[type] || []).slice(); }

/* ============================== شكل الشخصية (٥٥٠ · ٥٦٠) ==============================
   اللعبة فيها ٢٠ شخصية × ٣ سكنات (desert / night / city) في www/assets/chars/variants.json،
   واللاعب بيغيّرهم من شاشة الشخصيات. اللي كان ناقص إن اللبس اللي بيتشرى من المتجر
   مكانش بيعمل أي حاجة على الموديل. هنا بنربط الاتنين: اللبس المدفوع بيبعت السكن
   لموديل اللاعب على حدث character:skin، والاختيار بيتبعت تاني لو الموديل اتبنى من جديد
   (موت / رسبون). لو الحدث لسه مش في الفرع، مفيش حاجة بتحصل ومفيش كراش.
*/
// اللبس اللي ليه لون مقابل في variants.json بس. «لبس أحمر» ملهوش سكن أحمر، فاتشال من البيع.
const LOOK_SKIN = { out_sand: 'desert', out_night: 'night', out_season_desert: 'desert' };
const LOOK_AR = { desert: 'صحراوي', night: 'ليلي', city: 'مدينة' };
const MODEL = { playerId: null, pending: false, sent: 0 };

export function lookSkin() {
  const id = P && P.equip ? P.equip.outfit : null;
  return (id && LOOK_SKIN[id]) || 'desert';
}
function playerObj() {
  try {
    return (typeof window !== 'undefined' && typeof window.__PMODEL === 'function') ? (window.__PMODEL() || null) : null;
  } catch (e) { return null; }
}
// بيبعت السكن للموديل. بيرجّع {sent, skin}. لو مش عارفين مين موديل اللاعب، مبنبعتش
// خالص (مش هنلوّن البوتات بالغلط) — بنستنى أول character:built يقولنا مين هو.
export function applyLook() {
  const skin = lookSkin();
  const o = playerObj();
  // المستهلك الوحيد للحدث (chargear.js) بياخد d.obj أو d.model — مش بيقرا id خالص.
  // فلو مفيش موديل في إيدينا، بنستنى بدل ما نبعت نداء محدش هيرد عليه.
  if (!o) { MODEL.pending = true; return { sent: false, skin }; }
  MODEL.pending = false;
  MODEL.sent++;
  try { emit('character:skin', { obj: o, skin }); } catch (e) {}
  return { sent: true, skin };
}
// ٥٦١: الشارة بتتحط على موديل اللاعب بس. main.js بيسجّل الموديل بعد الحدث بشوية،
// فبنحاول كذا مرة بدل ما نقارن p.obj باللي في إيدينا وقت الحدث (كانت بترجع فاضي).
export function ensureBadge(force) {
  const o = playerObj();
  if (!o) return false;
  let has = false;
  try { o.traverse(x => { if (!has && x.name === 'eco_shoulder_badge') has = true; }); } catch (e) {}
  if (has && !force) return true;
  try { applyBadge(o); return true; } catch (e) { return false; }
}

function onCharacterBuilt(p) {
  if (!p || !p.id) return;
  const o = playerObj();
  if (o && p.obj === o) MODEL.playerId = p.id;      // ده موديل اللاعب، مش بوت
  // الشارة: بنحاول على طول وبعد لحظة وبعد نص ثانية (الموديل بيتسجّل في main.js بعد الحدث)
  // موديل اللاعب بيتسجّل في main.js بعد الحدث (وبعد تحميل الجلب)، فبنحاول كذا مرة
  [0, 250, 700, 1500].forEach(ms => { try { setTimeout(() => { try { ensureBadge(); } catch (e) {} }, ms); } catch (e) {} });
  if (p.skin && p.skin === lookSkin()) { MODEL.pending = false; return; }   // لابس الصح، مفيش لوب
  if (MODEL.playerId && p.id === MODEL.playerId) applyLook();
}

/* ============================== سجل المباريات ============================== */
function pushHistory(row) {
  if (!Array.isArray(P.history)) P.history = [];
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
  const assists = Math.max(0, Math.round(L.assists || 0));
  const flawless = deaths === 0 && kills > 0;
  const rows = Array.isArray(r.scoreboard) ? r.scoreboard : [];
  const rank = Math.max(0, rows.findIndex(x => x && x.human) + 1);
  const mode = r.mode || L.mode || '';
  const map = L.map || '';

  // خبرة وعملة
  let xp = CFG.matchXp + kills * CFG.killXp + hs * CFG.headXp + (win ? CFG.winXp : 0)
    + Math.min(CFG.minuteXpMax, Math.round(dur / 60) * CFG.minuteXp);
  let coins = CFG.matchCoins + kills * CFG.killCoins + (win ? CFG.winCoins : 0) + Math.max(0, Math.round(L.bonusCoins || 0));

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
  st.assists = (st.assists || 0) + assists;
  st.shots += shots; st.hits += hits; st.headshots += hs;
  st.playMs += dur * 1000;
  st.bestKills = Math.max(st.bestKills || 0, kills);
  if (flawless) st.flawless = (st.flawless || 0) + 1;

  // تقدّم المهام
  const metrics = {
    matches: 1, wins: win ? 1 : 0, kills, deaths, headshots: hs, damage: dmg, assists,
    flawless: flawless ? 1 : 0,
  };
  const wk = (L.weaponKills || {});
  const newSkins = [];
  for (const id in wk) {
    metrics['weapon:' + id] = (metrics['weapon:' + id] || 0) + wk[id];
    const w = WEAPONS[id];
    if (w) {
      const cls = weaponClass(w);
      metrics['class:' + cls] = (metrics['class:' + cls] || 0) + wk[id];
    }
    const wp = P.weapons[id] || (P.weapons[id] = { kills: 0, level: 1 });
    const hadKills = wp.kills;
    wp.kills += wk[id];
    const nl = 1 + Math.floor(wp.kills / 10);
    if (nl > wp.level) { wp.level = nl; emit('economy_wpnlevel', { id, level: nl }); }
    // (٢٨١ + ٥٤٨) سكن بيتفتح بعدد قتلات بالسلاح نفسه
    for (const sk of ITEMS) {
      if (sk.weapon !== id || !sk.challenge) continue;
      if (hadKills < sk.challenge.kills && wp.kills >= sk.challenge.kills && unlockItem(sk.id)) newSkins.push(sk);
    }
  }
  const doneDaily = bump(P.missions.daily, metrics);
  const doneWeekly = bump(P.missions.weekly, metrics);

  // صندوق مكافأة آخر المباراة (حاجة شكلية) بيتفتح على طول
  const drop = openBox(hash(String(Date.now()) + ':' + kills + ':' + dur) >>> 0);

  const levels = addXp(xp);
  addCoins(coins);

  // نقاط الرتبة (محلي، مفيش سيرفر)
  const rankBefore = rankOf(P.points).name;
  P.points = Math.max(0, (P.points || 0) + (win ? 25 : -5) + kills * 3);
  const rankAfter = rankOf(P.points).name;
  const rankUp = rankBefore !== rankAfter ? rankAfter : null;
  // الموسم: خبرة المسار المجاني
  P.season.xp = (P.season.xp || 0) + xp;
  P.season.tier = seasonTier(P.season.xp);

  const row = {
    at: Date.now(), mode, map, win, rank, kills, deaths, damage: dmg, assists,
    acc: Math.round(acc * 100), hs, dur, xp, coins, leftMoney: Math.max(0, Math.round(L.leftMoney || 0)),
  };
  pushHistory(row);
  const lastForAch = { kills, deaths, hs, win, damage: dmg };
  const ach = checkAch(lastForAch);
  save();

  refreshChip();   // المستوى والعملة بيتغيروا هنا، والشريط كان بيفضل على القيمة القديمة
  const summary = {
    xp, coins, levels, level: P.level, firstWin, drop, flawless, rank, win,
    assists, leftMoney: Math.max(0, Math.round(L.leftMoney || 0)), matchCoins: Math.max(0, Math.round(L.bonusCoins || 0)),
    rankUp, points: P.points,
    skins: newSkins,
    missionsDone: doneDaily.concat(doneWeekly), row, ach,
    rankName: rankOf(P.points).name, seasonTier: P.season.tier,
  };
  emit('economy_match', summary);
  return summary;
}

/* ============================== اقتصاد الماتش (428-446) ============================== */
export const MATCH = {
  start: 1000, cap: 9000, buySeconds: 12,
  kill: 300, head: 50, death: -200, survival: 100, survivalEvery: 60,
  winBonus: 500, lossBonus: 200, secondBonus: 350, thirdBonus: 250,
  coinPer: 100, coinCap: 60, assist: 120,
  prices: { armor: 500, medkit: 300, ammo: 150, cover: 400 },
  armorHp: 50, heal: 50, ammoBox: 60, sellRate: 0.5,
  loot: { common: 60, rare: 150, epic: 350 },
  buyList: ['m416', 'ump45', 'm24', 'm249', 's686', 'p92'],
};

// ٦٢٦: تصنيع C4 — شحنة واحدة = ٢ بطارية + ١ بارود + ٢٥٠ فلوس.
// الشحنة بتعمل ٤٢٠ ضرر في ١٥م (grenades.js) = قتلة مؤكدة؛ قتلة واحدة بتدفع ٣٠٠،
// فأي سعر فوق ٦٠٠ كان هيخلي مفيش حد يشتريها.
export const C4RECIPE = { battery: 2, gunpowder: 1, money: 250 };
/* ٦٢٦ + طلب «مفيش فلوس»: من غير متجر مفيش تصنيع C4، فالشحنات بتبقى مجانية في أول الماتش.
   grenades.js بيقرا M.c4 كعدّاد الشحنات، فمن غير الرقم ده الشحنة كانت هتختفي من اللعب. */
export const FREE_C4 = 2;

// علي (٦:٢٣ م): «مش حابب السلاح بفلوس» — مفيش شراء ولا عملة في المسار الأساسي.
// الكود كله لسه موجود ومتست (يقدر يرجع بتغيير السطر ده)، بس مفيش حاجة بتتنادى منه
// جوّه اللعب: لا شيت «اشتري قبل ما تنزل»، ولا شريحة عملة، ولا عدّاد.
export let NO_SHOP = true;
export function setNoShop(v) { NO_SHOP = !!v; return NO_SHOP; }
export function noShop() { return NO_SHOP; }

export const CONTRACTS = [
  { id: 'c_kill3', m: 'kills', goal: 3, money: 400, name: 'اقتل ٣ في الجولة' },
  { id: 'c_dmg300', m: 'damage', goal: 300, money: 300, name: 'اعمل ٣٠٠ ضرر' },
  { id: 'c_hs2', m: 'headshots', goal: 2, money: 500, name: '٢ هيدشوت' },
];

const M = {
  on: false, money: 0, armor: 0, c4: 0, buyUntil: 0, buyPending: 0, spent: 0, earned: 0,
  lastBuy: [], contract: null, contractProg: 0, survAcc: 0, lootSeen: new Map(), lootLen: -1, lootAt: 0,
};

export function weaponPrice(id) {
  if (!ECONOMY_ENABLED) return 0;          /* ببلاش — مفيش شراء */
  const w = WEAPONS[id];
  const tier = w ? w.tier : 1;
  return [200, 500, 800, 1200][clamp(tier | 0, 0, 3)];
}
export function matchMoney() { return { money: M.money, armor: M.armor, cap: MATCH.cap, contract: M.contract ? { id: M.contract.id, name: M.contract.name, prog: M.contractProg, goal: M.contract.goal, money: M.contract.money } : null }; }

function matchAdd(n0) {
  const before = M.money;
  M.money = clamp(M.money + n0, 0, MATCH.cap);
  if (M.money > before) M.earned += M.money - before;
  return M.money - before;
}

export function startMatchEconomy() {
  M.on = true; M.money = MATCH.start; M.armor = 0; M.c4 = 0; M.spent = 0; M.earned = 0;
  M.lastBuy = []; M.contractProg = 0; M.survAcc = 0; M.lootSeen.clear();
  M.contract = CONTRACTS[Math.floor(Math.random() * CONTRACTS.length)];
  const st = modesState();
  const auto = !P.prefs || P.prefs.autoBuy !== false;
  M.buyPending = 0;
  if (NO_SHOP) { M.c4 = FREE_C4; refreshChip(); return; }   // كل حاجة متاحة من أول الماتش — مفيش شرا
  if (!st || st.mode !== 'training') {
    if (!auto) refreshChip();      // اللاعب قافل الفتح التلقائي: الشيت بيتفتح بالضغط على الشريط
    else if (st && st.mode === 'classic') {
      // الكلاسيك بيبدأ بطيارة ونزول — الشيت بيغطي ٦٤% من الشاشة فوق الجويستيك وزرار الضرب،
      // فبنستنى الهبوط وبعدها بنفتحه (والعدّاد الـ١٢ ثانية بيبدأ من هنا مش من بدء الماتش).
      M.buyPending = 1;
      refreshChip();
    } else if (arenaNoBuy()) {
      // الساحة بتشتري من شاشة العدة (٥ ثواني قبل النزول) — شيت «اشتري قبل ما تنزل»
      // هنا مكرر وبيغطي ٦٤% من الشاشة أول ما اللاعب يوصل. الشريط بيفضل يفتحه بضغطة.
      refreshChip();
    } else openBuy('start');
  }

}
export function endMatchEconomy(win, rank) {
  if (!M.on) return null;
  const r = Math.max(0, Math.round(rank || 0));
  // الفلوس بتتحدد بالنتيجة: الأول أكتر، والتالت برضه أحسن من الخسارة العادية
  const bonus = r === 1 ? MATCH.winBonus : r === 2 ? MATCH.secondBonus : r === 3 ? MATCH.thirdBonus
    : (win ? MATCH.winBonus : MATCH.lossBonus);
  matchAdd(bonus);
  const left = M.money;
  const coins = Math.min(MATCH.coinCap, Math.floor(left / MATCH.coinPer));   // الباقي بيتحول عملة، مش بيضيع
  M.on = false;
  M.buyUntil = 0;
  M.buyPending = 0;
  hideBuy();
  return { bonus, left, coins };
}
function contractTick(metric, amount) {
  if (!M.on || !M.contract || M.contract.m !== metric) return;
  M.contractProg = Math.min(M.contract.goal, M.contractProg + (amount || 1));
  if (M.contractProg >= M.contract.goal) {
    matchAdd(M.contract.money);
    toastMsg(tr('contract_done', 'العقد خلص') + ': +' + n(M.contract.money));
    M.contract = null; M.contractProg = 0;
    renderBuy();
  }
}

export function buy(key) {
  if (!M.on) return { ok: false, why: 'no_match' };
  if (key === 'sell') return sellGear();
  let price = 0, label = '';
  if (key.indexOf('w:') === 0) { const id = key.slice(2); price = weaponPrice(id); label = (WEAPONS[id] || { ar: id }).ar; }
  else if (key === 'armor') { price = MATCH.prices.armor; label = tr('i_armor', 'درع'); }
  else if (key === 'med') { price = MATCH.prices.medkit; label = tr('i_med', 'إسعاف'); }
  else if (key === 'ammo') { price = MATCH.prices.ammo; label = tr('i_ammo', 'ذخيرة'); }
  else if (key === 'cover') { price = MATCH.prices.cover; label = tr('i_cover', 'حاجز'); }
  else return { ok: false, why: 'bad_key' };
  if (!ECONOMY_ENABLED) price = 0;        /* كل حاجة ببلاش — الشراء بيمشي بس بالسعر صفر */
  if (M.money < price) { toastMsg(tr('no_money_toast', 'الفلوس مش كفاية') + ' · ' + tr('need_more', 'ناقص') + ' ' + n(price - M.money)); return { ok: false, why: 'money' }; }
  if (key === 'med') {
    const P0 = CTX && CTX.P;
    if (!P0 || P0.dead || (P0.hp || 0) >= 100) { toastMsg(tr('no_need', 'مش محتاجه')); return { ok: false, why: 'full' }; }
  }
  if (key === 'armor' && M.armor >= MATCH.armorHp) { toastMsg(tr('no_need', 'مش محتاجه')); return { ok: false, why: 'full' }; }

  // تطبيق الحاجة
  if (key.indexOf('w:') === 0) {
    try { takeWeapon(key.slice(2)); } catch (e) { return { ok: false, why: 'weapon' }; }
  } else if (key === 'armor') {
    M.armor = MATCH.armorHp;
  } else if (key === 'med') {
    const P0 = CTX && CTX.P; if (P0) P0.hp = Math.min(100, (P0.hp || 0) + MATCH.heal);
  } else if (key === 'ammo') {
    const tp = (WEAP.def && WEAP.def.ammo) || '5.56';
    try { giveAmmo(tp, MATCH.ammoBox); } catch (e) {}
  } else if (key === 'cover') {
    // لو الحاجز ماتحطّش فعلاً (مفيش مشهد ولا شبكة تصادم) مفيش دفع
    if (!deployCover()) { toastMsg(tr('no_place', 'مش عارف أحطه هنا')); return { ok: false, why: 'no_place' }; }
  }
  matchAdd(-price);
  M.spent += price;
  M.lastBuy = M.lastBuy.concat([key]).slice(-4);
  emit('economy_buy_match', { key, price });
  renderBuy(); refreshChip();
  toastMsg(label + ' · -' + n(price));
  return { ok: true, price };
}

function sellGear() {
  if (!WEAP.slots) return { ok: false, why: 'empty' };
  const slot = WEAP.slot, id = WEAP.slots[slot];
  if (!id) return { ok: false, why: 'empty' };
  const back = Math.floor(weaponPrice(id) * MATCH.sellRate);
  const otherSlot = 1 - slot, other = WEAP.slots[otherSlot];
  WEAP.slots[slot] = null;
  WEAP.mags[slot] = 0;
  matchAdd(back);
  // لازم السلاح يتشال من الإيد فعلاً، وإلا اللاعب يفضل يضرب سلاح اتباع
  try {
    if (other) {
      WEAP.slot = otherSlot;
      WEAP.slots[otherSlot] = null;
      takeWeapon(other);
    } else {
      takeWeapon('p92');
    }
  } catch (e) {}
  renderBuy(); refreshChip();
  toastMsg(tr('sold', 'اتبيع') + ': +' + n(back));
  return { ok: true, price: back };
}

export function repeatLoadout() {
  if (!M.on || !M.lastBuy.length) return { ok: false, why: 'empty' };
  const list = M.lastBuy.slice();
  M.lastBuy = [];
  let done = 0;
  for (const k of list) { const r = buy(k); if (r.ok) done++; }
  return { ok: done > 0, count: done };
}

function deployCover() {
  const ctx = CTX;
  if (!ctx) return false;
  const P0 = ctx.P || { x: 0, z: 0, yaw: 0 };
  const d = 2.4;
  const x = (P0.x || 0) + Math.sin(P0.yaw || 0) * d, z = (P0.z || 0) + Math.cos(P0.yaw || 0) * d;
  const box = { x, z, w: 2.2, d: 0.5, r: (P0.yaw || 0), h: 1.1, k: 'sand' };
  let placed = false;
  if (Array.isArray(ctx.boxes)) { ctx.boxes.push(box); placed = true; }   // التصادم: شبكة spatial بتتبني تاني لما المصفوفة تتغير
  try {
    if (ctx.scene && ctx.scene.add) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 0.5), new THREE.MeshPhongMaterial({ color: 0x9a8a63 }));
      m.position.set(x, 0.55, z); m.rotation.y = P0.yaw || 0;
      m.castShadow = true; m.receiveShadow = true;
      m.userData.kind = 'sand';
      ctx.scene.add(m);
      if (Array.isArray(ctx.worldMeshes)) ctx.worldMeshes.push(m);
      placed = true;
    }
  } catch (e) {}
  if (placed) emit('economy_cover', { x, z });
  return placed;
}

/* ============================== متابعة المباراة ============================== */
const live = {
  on: false, kills: 0, deaths: 0, damage: 0, hits: 0, shots: 0, headshots: 0,
  weaponKills: {}, flawless: true, t0: 0, hitAt: {}, dmgTo: {}, assists: 0, lastMag: 0, lastWid: '', lastResult: null, map: '', mode: '',
};
let prevAlive = [];

function resetLiveImpl() {
  live.on = false; live.kills = 0; live.deaths = 0; live.damage = 0; live.hits = 0; live.shots = 0;
  live.headshots = 0; live.weaponKills = {}; live.flawless = true; live.hitAt = {}; live.dmgTo = {}; live.assists = 0; live.lastMag = 0; live.lastWid = '';
  prevAlive = [];
}
function startLive(map, mode) {
  resetLiveImpl();
  live.on = true; live.t0 = Date.now(); live.map = map || ''; live.mode = mode || '';
  startMatchEconomy();
  refreshChip();
}

let CTX = null;
let stateCache = null, stateAt = 0;
let STATE_OVERRIDE = null;   // تستات بس: تثبيت حالة الأوضاع من غير تشغيل ماتش
function modesState() {
  if (STATE_OVERRIDE) return STATE_OVERRIDE;
  const t = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (stateCache && t - stateAt < 250) return stateCache;   // state() بيبني مصفوفات كل نداء، فبنكاش 4 مرات/ثانية
  stateAt = t;
  try { stateCache = modesMod.state ? modesMod.state() : null; } catch (e) { stateCache = null; }
  return stateCache;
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
    const mag = W.mag | 0, wid = W.id || '';
    // التبديل بيغيّر حجم المخزن (٣٠ → ٥)، وده كان بيتحسب طلقات مضايعة ويهبد الدقة
    if (live.lastWid === wid && live.lastMag && mag < live.lastMag) live.shots += live.lastMag - mag;
    live.lastWid = wid;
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
        if (M.on) { matchAdd(MATCH.kill); contractTick('kills', 1); refreshChip(); }
        emit('economy_kill', { kills: live.kills, weapon: wid });
      } else if ((live.dmgTo[i] || 0) > 0) {
        // ضربته وماتش بضربتي: مساعدة. الدعم بقى ليه مكافأة
        live.assists += 1;
        P.points = Math.max(0, (P.points || 0) + CFG.assistPoints);
        if (M.on) { matchAdd(MATCH.assist); refreshChip(); }
        toastMsg(tr('assist_toast', 'مساعدة') + ' · +' + n(MATCH.assist));
        save();
        emit('economy_assist', { assists: live.assists });
      }
      live.dmgTo[i] = 0; live.hitAt[i] = 0;
    }
    prevAlive[i] = a;
  }

  // اقتصاد الماتش: بقاء، لوت، وقت الشرا
  if (M.on) {
    const P0 = ctx.P;
    if (P0 && !P0.dead) {
      M.survAcc += dt || 0;
      if (M.survAcc >= MATCH.survivalEvery) { M.survAcc = 0; matchAdd(MATCH.survival); refreshChip(); }
    }
    // قيمة اللوت بالندرة: اللي بيتشال وانت جنبه بيتحول فلوس
    const arr = ctx.loot || [];
    if (arr.length === M.lootLen && Date.now() - (M.lootAt || 0) < 1000) {
      // مفيش تغيير في عدد قطع اللوت، مش محتاجين نعيد بناء الخريطة كل فريم
    } else {
    M.lootLen = arr.length; M.lootAt = Date.now();
    const seen = new Map();
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i]; if (!it || !it.m || !it.m.position) continue;
      seen.set(it, { x: it.m.position.x, z: it.m.position.z, tier: it.tier || 'common' });
    }
    if (M.lootSeen.size) {
      for (const [it, info] of M.lootSeen) {
        if (seen.has(it)) continue;
        if (!P0) break;
        const dd = Math.hypot((P0.x || 0) - info.x, (P0.z || 0) - info.z);
        if (dd < 4.5) {
          const v = MATCH.loot[info.tier] || MATCH.loot.common;
          matchAdd(v);
          toastMsg(tr('loot_value', 'قيمة اللوت') + ': +' + n(v));
          refreshChip();
        }
      }
    }
    M.lootSeen = seen;
    }
    // شيت الشراء المؤجّل (كلاسيك): بيتفتح أول ما اللاعب يلمس الأرض
    if (M.buyPending && ctx.P && ctx.P.grounded) { M.buyPending = 0; if (!arenaNoBuy()) openBuy('land'); }
    if (M.buyUntil && Date.now() > M.buyUntil) { M.buyUntil = 0; hideBuy(); }
    if (M.buyUntil) renderBuyTimer();
  }

  const st = modesState();
  if (st) {
    /* الماتش خلص ⇒ شيت «اشتري قبل ما تنزل» لازم يقفل ويفضل مقفول، مش يفتح فوق شاشة النتيجة.
       كان بيفتح تاني بعد ما الشيت بيتقفل لأن buyPending/buyUntil بيفضلوا شغالين والطور لسه مش idle. */
    if (st.phase !== 'live') {
      if (M.buyPending) M.buyPending = 0;
      if (M.buyUntil) M.buyUntil = 0;
      if (buyEl && buyEl.classList.contains('on')) hideBuy();
    }
    if (st.phase === 'live' && !live.on) startLive(live.map, st.mode);
    if (st.phase === 'idle' && live.on) { resetLiveImpl(); endMatchEconomy(false); }
    if (st.phase === 'over' && st.result && st.result !== live.lastResult) {
      live.lastResult = st.result;
      const L = {
        kills: live.kills, deaths: live.deaths, damage: live.damage, hits: live.hits,
        shots: live.shots, headshots: live.headshots, weaponKills: live.weaponKills,
        flawless: live.flawless, map: live.map, mode: st.mode || live.mode,
        duration: Math.round((Date.now() - live.t0) / 1000),
      };
      const rows0 = Array.isArray(st.result && st.result.scoreboard) ? st.result.scoreboard : [];
      const place = Math.max(0, rows0.findIndex(x => x && x.human) + 1);
      const pay = endMatchEconomy(!!(st.result && !st.result.draw && st.result.winner === 0), place);
      if (pay) { L.bonusCoins = pay.coins; L.leftMoney = pay.left; L.place = place; }
      const sum = recordMatch(st.result, L);
      showSummary(sum);
      resetLiveImpl();
    }
  }
}


/* ============================== معاينة قبل الشراء ============================== */
let prevEl = null;

function ensurePrev() {
  if (typeof document === 'undefined') return null;
  if (prevEl) return prevEl;
  injectCss();
  const d = document.createElement('div');
  d.id = 'eco-prev';
  d.addEventListener('click', e => {
    const raw = e.target; if (!raw) return;
    const t = (raw.closest && raw.closest('[data-prevbuy],[data-prevclose]')) || raw;
    if (!t || !t.dataset) return;
    if (t.dataset.prevclose) { hidePreview(); return; }
    if (t.dataset.prevbuy) {
      const r = buyItem(t.dataset.prevbuy);
      toastMsg(r.ok ? tr('bought', 'اتشرى') : (r.why === 'owned' ? tr('already_owned', 'عندك أصلاً') : tr('no_coins', 'العملة مش كفاية')));
      renderPanel(); refreshChip();
      showPreview(t.dataset.prevbuy);   // المعاينة تتحدّث لحالة «عندك»
    }
  });
  for (const ev of ['touchstart', 'mousedown', 'pointerdown']) d.addEventListener(ev, e => e.stopPropagation(), { passive: true });
  document.body.appendChild(d);
  prevEl = d;
  return d;
}

export function showPreview(id) {
  const it = itemById(id);
  if (!it) return false;
  const el2 = ensurePrev();
  if (!el2) return false;
  const has = (P.unlocks[it.type] || []).indexOf(id) >= 0;
  el2.innerHTML = '<div class="pcard">' +
    '<div class="pbig">' + iconOf(it.type, it.color) + '</div>' +
    '<div class="pname">' + it.name + '</div>' +
    '<div class="k">' + tr('r_' + it.rarity, it.rarity) + ' · ' + tr('t_' + it.type, it.type) + '</div>' +
    '<div class="pnote">' + tr('cosmetic_only', 'شكل بس، مفيش أي تأثير على اللعب') + '</div>' +
    '<div class="prow">' +
    (has ? '<span class="done">' + tr('owned', 'عندك') + '</span>'
      : '<button class="btn' + (P.coins >= it.price ? '' : ' off') + '" data-prevbuy="' + it.id + '">' + n(it.price) + ' ' + ICO.coin + '</button>') +
    '<button class="btn off" data-prevclose="1">' + tr('close', 'قفل') + '</button></div>' +
    '</div>';
  el2.classList.add('on');
  return true;
}
export function hidePreview() { if (prevEl) prevEl.classList.remove('on'); }

/* ============================== شاشة الشرا ============================== */
let buyEl = null;

function buyRow(key, label, price, sub) {
  const can = M.money >= price;
  return '<div class="brow"><div class="bl"><div>' + label + '</div>' + (sub ? '<div class="k">' + sub + '</div>' : '') + '</div>' +
    '<button class="bbtn' + (can ? '' : ' off') + '" data-buy="' + key + '">' + moneyTxt(price) + '</button></div>';
}

function loadoutStrip() {
  const W = WEAP || {};
  const slots = Array.isArray(W.slots) ? W.slots : [];
  const mags = Array.isArray(W.mags) ? W.mags : [];
  const parts = [];
  for (let i = 0; i < 2; i++) {
    const id = slots[i];
    if (id) {
      const w = WEAPONS[id] || { ar: id, mag: 0 };
      parts.push('<span class="lo-it' + (W.slot === i ? ' cur' : '') + '">' + w.ar + ' · ' + n(mags[i] || 0) + '/' + n(w.mag || 0) + '</span>');
    } else {
      parts.push('<span class="lo-it off">' + tr('empty_slot', 'فاضي') + '</span>');
    }
  }
  const arm = M.armor > 0 ? (shieldIco() + n(M.armor) + '/' + n(MATCH.armorHp)) : tr('no_armor', 'مفيش درع');
  return '<div class="bload"><span class="bloadk">' + tr('carry', 'اللي معاك') + '</span>' + parts.join('') +
    '<span class="lo-it">' + arm + '</span></div>';
}

function cheapestPrice() {
  let low = Infinity;
  for (const id of MATCH.buyList) low = Math.min(low, weaponPrice(id));
  for (const k of ['armor', 'medkit', 'ammo', 'cover']) low = Math.min(low, MATCH.prices[k]);
  return low === Infinity ? 0 : low;
}

// أول ماتش للاعب: لو معاه أقل من أرخص حاجة، لازم يعرف ليه كل الأزرار مقفولة وإيه يعمل
function poorLine() {
  const low = cheapestPrice();
  if (!low || M.money >= low) return '';
  return '<div class="bpoor">' + tr('poor_line', 'معاك') + ' ' + moneyTxt(M.money) + ' · ' + tr('poor_hint', 'أرخص حاجة بـ') + ' ' +
    moneyTxt(low) + ' — ' + tr('poor_how', 'اقتل حد أو خلّص عقد وارجع للشيت') + '</div>';
}

/* ٤٣٦: الفريق بيتفق قبل الشراء — الشاشة بتدي أرقام واضحة بدل الكلام:
   الفريق معاه كام، يكفي كام سلاح أو كام درع، وهل انت تقدر تجيب الاتنين مع بعض.
   مفيش تصويت ولا بوتات بتوافق — دي أرقام بس، والقرار قرار اللاعب. */
export function teamPlan(mine, team, rifle, armor) {
  const m = Math.max(0, Math.round(+mine || 0));
  const tm = Math.max(0, Math.round(+team || 0));
  const r = Math.max(1, Math.round(+rifle || 1));
  const a = Math.max(1, Math.round(+armor || 1));
  return {
    mine: m, team: tm, rifle: r, armor: a,
    teamRifles: Math.floor(tm / r), teamArmors: Math.floor(tm / a),
    both: r + a, canBoth: m >= r + a, canRifle: m >= r, canArmor: m >= a,
  };
}

function teamPlanHtml(team) {
  // أرخص سلاح أساسي (من غير المسدسات) — ده اللي الفريق بيحسب بيه فعلاً
  const ids = MATCH.buyList.filter(id => weaponClass(WEAPONS[id] || {}) !== 'pistol');
  const raw = (ids.length ? ids : MATCH.buyList).reduce((min, id) => Math.min(min, weaponPrice(id)), Infinity);
  const prim = isFinite(raw) ? raw : MATCH.prices.armor;
  const pl = teamPlan(M.money, team, prim, MATCH.prices.armor);
  return '<div class="bplan">' +
    '<div>' + tr('plan_team', 'الفريق') + ': ' + moneyTxt(pl.team) + ' · ' + tr('plan_prim', 'أساسي') + ' ' + n(pl.rifle) +
      ' → ' + tr('plan_fits', 'يكفي') + ' ' + n(pl.teamRifles) + ' · ' + tr('plan_armor', 'درع') + ' ' + n(pl.armor) +
      ' → ' + tr('plan_fits', 'يكفي') + ' ' + n(pl.teamArmors) + '</div>' +
    '<div>' + tr('plan_you', 'انت') + ': ' + tr('plan_both', 'أساسي + درع') + ' = ' + n(pl.both) + ' → ' +
    (pl.canBoth ? '<b class="ok">' + tr('plan_yes', 'تكفي') + '</b>' : '<b class="no">' + tr('plan_no', 'مش تكفي') + '</b>') + '</div>' +
    '</div>';
}

function c4Stock() {
  let b = 0, g = 0;
  try { b = invCount('battery'); g = invCount('gunpowder'); } catch (e) {}
  return { b, g };
}
function c4Ready() {
  const st = c4Stock();
  return st.b >= C4RECIPE.battery && st.g >= C4RECIPE.gunpowder && M.money >= C4RECIPE.money;
}
// ٦٢٦: التصنيع نفسه — بياخد المكونات من شنطة الماتش والفلوس من فلوس الماتش
export function craftC4() {
  if (!M.on) return { ok: false, why: 'no_match' };
  const st = c4Stock();
  if (st.b < C4RECIPE.battery || st.g < C4RECIPE.gunpowder) return { ok: false, why: 'materials', have: st };
  if (M.money < (ECONOMY_ENABLED ? C4RECIPE.money : 0)) return { ok: false, why: 'money' };
  try { invRemove('battery', C4RECIPE.battery); invRemove('gunpowder', C4RECIPE.gunpowder); } catch (e) { return { ok: false, why: 'inventory' }; }
  M.money -= C4RECIPE.money; M.spent += C4RECIPE.money;
  M.c4 = (M.c4 || 0) + 1;
  toastMsg(tr('c4_crafted', 'شحنة C4 جاهزة') + ' · ' + n(M.c4));
  renderBuy(); refreshChip();
  return { ok: true, charges: M.c4 };
}

function buyBody() {
  const st = modesState();
  const team = M.money + 800 * ((st && st.players ? Math.max(0, st.players - 1) : 0) > 0 ? 1 : 0);
  let html = '<div class="bhead"><div class="ttl">' + tr('buy_title', 'اشترِ قبل ما تنزل') + '</div>' +
    '<div class="bmon"><span class="k">' + tr('your_money', 'فلوسك') + '</span> ' + moneyTxt(M.money) +
    (M.armor > 0 ? ' · ' + shieldIco() + n(M.armor) : '') + '</div></div>' +
    '<div class="bbar"><i style="width:100%"></i></div>';
  html += '<div class="bbody">';
  if (M.contract) {
    html += '<div class="bcon">' + tr('contract', 'عقد') + ': ' + M.contract.name + ' · ' + n(M.contractProg) + '/' + n(M.contract.goal) +
      ' → +' + moneyTxt(M.contract.money) + '</div>';
  }
  html += loadoutStrip();
  html += poorLine();
  html += teamPlanHtml(team);
  html += '<div class="bgrid">';
  for (const id of MATCH.buyList) {
    const w = WEAPONS[id] || { ar: id };
    html += buyRow('w:' + id, w.ar, weaponPrice(id), tr('c_' + weaponClass(w), w.ar));
  }
  html += buyRow('armor', tr('i_armor', 'درع'), MATCH.prices.armor, '+' + n(MATCH.armorHp) + ' حماية');
  html += buyRow('med', tr('i_med', 'إسعاف'), MATCH.prices.medkit, '+' + n(MATCH.heal) + ' صحة');
  html += buyRow('ammo', tr('i_ammo', 'ذخيرة'), MATCH.prices.ammo, '+' + n(MATCH.ammoBox) + ' طلقة');
  html += buyRow('cover', tr('i_cover', 'حاجز'), MATCH.prices.cover, tr('i_cover_sub', 'بيتحط قدامك'));
  const st4 = c4Stock();
  const ok4 = c4Ready();
  html += '<div class="brow"><div class="bl"><div>' + tr('i_c4', 'C4 (تصنيع)') + '</div>' +
    '<div class="k">' + tr('c4_mats', '٢ بطارية + ١ بارود') + ' · ' + tr('c4_have', 'عندك') + ' ' + n(st4.b) + '/' + n(C4RECIPE.battery) +
    ' + ' + n(st4.g) + '/' + n(C4RECIPE.gunpowder) + (M.c4 ? ' · ' + tr('c4_charges', 'شحنات') + ' ' + n(M.c4) : '') + '</div></div>' +
    '<button class="bbtn' + (ok4 ? '' : ' off') + '" data-craft="c4">' + moneyTxt(C4RECIPE.money) + '</button></div>';
  html += '</div>';
  html += '</div>';
  html += '<div class="bsticky"><div class="bfoot"><button class="bbtn" data-buy="sell">' + tr('sell', 'بيع اللي في إيدك') + '</button>' +
    '<button class="bbtn" data-last="1">' + tr('last_loadout', 'آخر تشكيلة') + '</button>' +
    '<button class="bbtn go" data-closebuy="1">' + tr('done', 'خلصت') + '</button></div>' +
    '<div class="bteam">' + tr('team_money', 'فلوس الفريق') + ': ' + moneyTxt(team) +
    ' · <span class="bauto" data-autobuy="1">' + (P.prefs && P.prefs.autoBuy === false ? tr('auto_off', 'الشيت بيفتح بضغطة') : tr('auto_off_btn', 'متفتحش لوحدي')) + '</span></div></div>';
  return html;
}

function ensureBuy() {
  if (typeof document === 'undefined') return null;
  if (buyEl) return buyEl;
  injectCss();
  const d = document.createElement('div');
  d.id = 'eco-buy';
  d.addEventListener('click', e => {
    const raw = e.target; if (!raw) return;
    const t = (raw.closest && raw.closest('[data-buy],[data-last],[data-closebuy],[data-autobuy],[data-craft]')) || raw;
    if (!t || !t.dataset) return;
    if (t.dataset.autobuy) {
      P.prefs = P.prefs || {};
      P.prefs.autoBuy = P.prefs.autoBuy === false;
      save();
      toastMsg(P.prefs.autoBuy ? tr('auto_on', 'الشيت هيفتح لوحده') : tr('auto_off', 'الشيت بيفتح بضغطة'));
      renderBuy();
      return;
    }
    if (t.dataset.craft) { craftC4(); }
    else if (t.dataset.buy) { buy(t.dataset.buy); }
    else if (t.dataset.last) { repeatLoadout(); }
    else if (t.dataset.closebuy) { M.buyUntil = 0; hideBuy(); }
  });
  for (const ev of ['touchstart', 'mousedown', 'pointerdown']) d.addEventListener(ev, e => e.stopPropagation(), { passive: true });
  document.body.appendChild(d);
  buyEl = d;
  return d;
}

/* وضع الساحة (٢٠٠×٢٠٠): مفيش مرحلة شراء — اللاعب بيختار سلاحه في شاشة العدة قبل الولادة.
   شيت «اشتري قبل ما تنزل» كان بيقفز في وشه أول ما يلمس الأرض. */
function arenaNoBuy() {
  /* modesState() محصّنة (try/catch + كاش ٢٥٠ms) — النداء جوّه tick، فأي رمي بيوقّف الاقتصاد */
  const st = modesState();
  return !!(st && st.mode === 'arena');
}

/* الشيت ممنوع يغطّي اللعب: يفتح بس في نافذة النزول (أول ١٢ ثانية من الماتش)
   أو وقت الإحياء، ومرة واحدة في الماتش. بعد كده الضغط على الشريحة يفتح البانل العادي.
   (شكوى علي: الشيت كان فاتح فوق ماتش شغال والعدّاد ٣:٥٩) */
let _buyMatch = null, _buyOnce = false;
function buyAllowed(reason) {
  let st = null; try { st = modesState(); } catch (e) {}
  if (!st || st.phase === 'idle') return true;          // مش في ماتش
  if (st.phase === 'over') return false;                 // شاشة النتيجة
  const key = String(st.mode || '') + ':' + (st.map || '');
  if (key !== _buyMatch) { _buyMatch = key; _buyOnce = false; }
  /* الفتح التلقائي (بداية الماتش/النزول) ملغي خالص — قرار علي: الشيت ما يغطّيش اللعب.
     يفتح بس لما اللاعب يطلبه بنفسه (الشريحة) مرة في الماتش، أو وقت الإحياء. */
  if (reason === 'respawn') return true;
  if (reason === 'start' || reason === 'land') return false;
  if (_buyOnce) return false;
  let dead = false; try { dead = !!(CTX && CTX.P && CTX.P.dead); } catch (e) {}
  return dead || reason === 'chip';
}
export function openBuy(reason) {
  if (NO_SHOP) return false;    // مفيش شيت شرا في اللعب
  if (!M.on) return false;
  if (!buyAllowed(reason)) return false;
  if (reason !== 'respawn') _buyOnce = true;
  const el2 = ensureBuy();
  if (!el2) return false;
  M.buyUntil = Date.now() + MATCH.buySeconds * 1000;
  el2.classList.add('on');
  renderBuy();
  renderBuyTimer();
  refreshChip();
  return true;
}
export function hideBuy() { if (buyEl) buyEl.classList.remove('on'); refreshChip(); }
export function renderBuy() { const b = ensureBuy(); if (b && b.classList.contains('on')) b.innerHTML = buyBody(); }
function renderBuyTimer() {
  const b = buyEl; if (!b) return;
  const left = Math.max(0, M.buyUntil - Date.now()) / 1000;
  const bar = b.querySelector('.bbar i');
  if (bar) bar.style.width = Math.round((left / MATCH.buySeconds) * 100) + '%';
  const mon = b.querySelector('.bmon');
  if (mon) mon.innerHTML = '<span class="k">' + tr('your_money', 'فلوسك') + '</span> ' + moneyTxt(M.money) +
    (M.armor > 0 ? ' · ' + shieldIco() + n(M.armor) : '') + ' · ' + n(left) + 'ث';
}

/* ============================== واجهة ============================== */
let el = { root: null, chip: null, sum: null, tab: 'progress' };
let cssDone = false;

function injectCss() {
  if (cssDone || typeof document === 'undefined') return;
  cssDone = true;
  const st = document.createElement('style');
  st.textContent = `
#eco-chip{position:fixed;left:8px;top:2px;z-index:8;display:flex;align-items:center;gap:5px;
 background:#0009;border:1px solid #fff5;border-radius:16px;color:#fff;font:600 12px 'Cairo',sans-serif;
 padding:3px 9px;direction:rtl;cursor:pointer;user-select:none}
#eco-chip .lv{color:#d8b45a}
#eco-emote{position:fixed;left:132px;top:92px;z-index:8;width:34px;height:34px;border-radius:50%;
 background:#0009;border:1px solid #fff5;display:none;align-items:center;justify-content:center;cursor:pointer}
#eco-emote.on{display:flex}
#eco-emote .ico{width:20px;height:20px}
#eco-bub{position:fixed;left:52px;top:96px;z-index:9;background:#0d1116ee;border:1px solid #d8b45a99;border-radius:14px;
 padding:5px 9px;display:none;align-items:center;gap:6px;color:#ffe9b0;font:700 12px 'Cairo',sans-serif;direction:rtl}
#eco-bub.on{display:flex}
#eco-bub .ico{width:22px;height:22px}
#eco-bub::after{content:'';position:absolute;left:-7px;top:50%;margin-top:-5px;width:0;height:0;
 border:5px solid transparent;border-right-color:#d8b45a99}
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
#eco-panel .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#eco-panel .chip{padding:6px 11px;border-radius:12px;background:#ffffff10;border:1px solid #ffffff26;font-size:12.5px}
#eco-panel .chip.on{background:#d8b45a33;border-color:#d8b45a;color:#ffe9b0}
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
#eco-panel .ico{width:26px;height:26px;flex:0 0 auto;opacity:.95}
#eco-buy .mico,.mico{width:15px;height:15px;vertical-align:-2px;flex:0 0 auto}
.mval{font-weight:700}
#eco-panel .rin{width:100%;box-sizing:border-box;margin-top:6px;padding:8px 10px;border-radius:10px;
 background:#ffffff12;border:1px solid #ffffff26;color:#f2eee2;font:inherit;font-size:14px}
#eco-panel .card.on{border-color:#d8b45a;background:#d8b45a12}
#eco-panel .ach{border-color:#ffffff1f}
#eco-panel .ach.on{border-color:#d8b45a;background:#d8b45a14}
#eco-panel .ach.on .nm{color:#f3d98d}
#eco-panel .ach .nm{font-weight:700}
#eco-panel .tag{padding:2px 8px;border-radius:10px;font-size:12px}
#eco-panel .tag.on{background:#2f6b3a;color:#c9f5cf}
#eco-panel .tag.off{background:#ffffff14;color:#ffffff77}
#eco-buy{position:fixed;left:0;right:0;bottom:0;z-index:38;display:none;flex-direction:column;
 background:#0b0d10f2;border-top:1px solid #d8b45a66;padding:10px 12px 0;color:#f2eee2;
 font-family:'Cairo',sans-serif;direction:rtl;max-height:64%;overflow:hidden}
#eco-buy .bbody{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch}
#eco-buy.on{display:flex}
#eco-buy .bhead{display:flex;align-items:center;justify-content:space-between;gap:8px}
#eco-buy .ttl{font-size:16px;font-weight:700}
#eco-buy .bmon{font-size:15px;color:#d8b45a;font-weight:700}
#eco-buy .bbar{height:5px;border-radius:4px;background:#ffffff1f;overflow:hidden;margin:8px 0}
#eco-buy .bbar i{display:block;height:100%;background:#d8b45a;transition:width .2s linear}
#eco-buy .bplan{margin:6px 0 8px;padding:7px 10px;border-radius:11px;background:#ffffff0d;border:1px solid #ffffff1f;
 font-size:12px;line-height:1.7;color:#cfc7b4}
.bplan b.ok{color:#8fd18f;font-weight:700}
.bplan b.no{color:#e08b7a;font-weight:700}
.bcon{background:#d8b45a1a;border:1px solid #d8b45a55;border-radius:10px;padding:6px 10px;font-size:12px;margin-bottom:8px}
#eco-buy .bpoor{background:#e0a33a1f;border:1px solid #e0a33a66;border-radius:10px;padding:6px 10px;
 font-size:12px;margin-bottom:8px;max-width:760px;margin-left:auto;margin-right:auto}
#eco-buy .bload{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-size:12px}
#eco-buy .bloadk{opacity:.6}
#eco-buy .lo-it{background:#ffffff14;border:1px solid #ffffff26;border-radius:8px;padding:3px 8px;white-space:nowrap}
#eco-buy .lo-it.cur{border-color:#d8b45a;color:#f3d98d}
#eco-buy .lo-it.off{opacity:.45}
#eco-buy .bgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:760px;margin:0 auto;width:100%}
#eco-buy .bhead,#eco-buy .bbar,#eco-buy .bcon,#eco-buy .bload{max-width:760px;margin-left:auto;margin-right:auto;width:100%}
#eco-buy .bsticky{flex:0 0 auto;background:#0b0d10;border-top:1px solid #ffffff14;
 padding:8px 0 14px;margin-top:6px;max-width:760px;margin-left:auto;margin-right:auto;width:100%}
@media (min-width:900px){
 #eco-buy{max-height:76%}
 #eco-buy .bgrid{grid-template-columns:1fr 1fr 1fr;max-width:980px}
 #eco-buy .bhead,#eco-buy .bbar,#eco-buy .bcon,#eco-buy .bload,#eco-buy .bpoor,#eco-buy .bsticky{max-width:980px}
}
#eco-buy .bauto{text-decoration:underline;cursor:pointer}
#eco-buy .bteam{font-size:12px;opacity:.65;text-align:center;margin-top:6px}
#eco-buy .bfoot .bbtn.go{background:#d8b45a;color:#1a1a1a;border-color:#d8b45a}
#eco-buy .brow{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#ffffff0d;
 border:1px solid #ffffff1f;border-radius:12px;padding:7px 10px}
#eco-buy .bl{font-size:14px;min-width:0}
#eco-buy .bl .k{font-size:11px;opacity:.6}
#eco-buy .bbtn{flex:0 0 auto;padding:6px 10px;border-radius:10px;background:#d8b45a;color:#1a1a1a;
 font-weight:700;font-size:12px;border:0}
#eco-buy .bbtn.off{background:#ffffff1a;color:#ffffff9e;border:1px solid #ffffff26}
#eco-buy .bfoot{display:flex;gap:6px}
#eco-buy .bfoot .bbtn{flex:1 1 0;background:#ffffff14;color:#f2eee2;border:1px solid #ffffff2e}
#eco-prev{position:fixed;inset:0;z-index:52;display:none;align-items:center;justify-content:center;
 background:#000000b8;font-family:'Cairo',sans-serif;direction:rtl}
#eco-prev.on{display:flex}
#eco-prev .pcard{background:#101317;border:1px solid #d8b45a77;border-radius:18px;padding:18px 22px;
 text-align:center;color:#f2eee2;min-width:240px;max-width:86vw}
#eco-prev .pbig{display:flex;align-items:center;justify-content:center;height:120px}
#eco-prev .pbig svg{width:104px;height:104px}
#eco-prev .pname{font-size:18px;font-weight:700;margin-top:6px}
#eco-prev .pnote{font-size:12px;opacity:.65;margin-top:8px}
#eco-prev .prow{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:14px}
#eco-prev .btn{padding:8px 16px;border-radius:12px;background:#d8b45a;color:#1a1a1a;font-weight:700;
 font-size:14px;border:0;font-family:'Cairo',sans-serif}
#eco-prev .btn.off{background:#ffffff1a;color:#ffffff9e;border:1px solid #ffffff2e}
#eco-prev .done{color:#7ed07e;font-weight:700;font-size:14px}
#eco-sum{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:46;display:none;
 background:#0b0b0bf2;border:1px solid #d8b45a88;border-radius:16px;padding:14px 22px;color:#fff;
 font-family:'Cairo',sans-serif;direction:rtl;min-width:260px;max-width:min(86vw,420px);text-align:center;
 box-shadow:0 10px 30px #0008}
#eco-sum .res{font-size:22px;font-weight:700;margin-bottom:2px}
#eco-sum .res.win{color:#7ed07e}
#eco-sum .res.lose{color:#e07a6a}
#eco-sum .sc{font-size:13px;opacity:.8;margin-bottom:8px}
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
  b.addEventListener('click', () => { if (M.on) { if (openBuy('chip')) return; } openPanel(); });
  document.body.appendChild(b);
  el.chip = b;
  return b;
}

function chipText() {
  /* «مفيش فلوس» (علي ٦:٢٣): مفيش عدّاد عملة في الـHUD خالص — المستوى بس */
  if (NO_SHOP) return '<span class="lv">' + tr('chip_level', 'مستوى') + ' ' + n(P.level) + '</span>';
  if (M.on) return bagIco() + '<span class="lv">' + moneyTxt(M.money) + '</span>' + (M.armor > 0 ? '<span>·</span><span>' + shieldIco() + n(M.armor) + '</span>' : '');
  return '<span class="lv">' + tr('chip_level', 'مستوى') + ' ' + n(P.level) + '</span><span>·</span><span class="lv">' + moneyTxt(P.coins) + '</span>';
}
function refreshChip() {
  const c = mkChip();
  if (c) {
    if (NO_SHOP) { c.style.display = 'none'; refreshEmote(); return; }   // مفيش شريحة عملة ولا عدّاد — لا في اللوبي ولا في الماتش
    c.style.display = '';
    c.innerHTML = chipText();
  }
  refreshEmote();
}

/* ============================== حاجات الفرق التانية بتقراها ==============================
   ‎٢٨٦: مستوى السلاح (كل ١٠ قتلات). فريق الأسلحة بيقفل المرفقات على الرقم ده.
   ‎٥٥٢: لون العربية المتنركب من المتجر. فريق العربيات بيستخدمه وقت بناء العربية.
   الدالتين مقروءة بس — مفيش أي كتابة في ملفاتهم. */
export function weaponLevel(id) {
  const w = (P && P.weapons) ? P.weapons[id] : null;
  return w && w.level ? (w.level | 0) : 1;
}
export function chutePaint() {
  const id = P && P.equip ? P.equip.chute : null;
  if (!id) return null;
  const it = itemById(id);
  const c = it && it.color ? String(it.color) : '';
  if (!/^#[0-9a-fA-F]{6}$/.test(c)) return null;
  return parseInt(c.slice(1), 16);
}
export function vehiclePaint() {
  const id = P && P.equip ? P.equip.vehicle : null;
  if (!id) return null;
  const it = itemById(id);
  const c = it && it.color ? String(it.color) : '';
  if (!/^#[0-9a-fA-F]{6}$/.test(c)) return null;
  return parseInt(c.slice(1), 16);
}

/* ============================== شارة الكتف (٥٦١) ==============================
   شارة صغيرة على عظمة shoulder_r — ميش واحد متربط بالعظمة، وزن ١، في مساحة الموديل
   زي ما فريق الشخصيات بيعمل عتاده. مبنلمسش character.js ولا chargear.js: بنضيف
   الميش كابن للعظمة على موديل اللاعب من هنا، وبنشيله قبل أي إضافة جديدة.
   المكان بيتحسب في مساحة الموديل (مش مساحة العظمة) عشان يبان على الكتف مهما كانت
   العظمة ملفوفة إزاي. */
const BADGE = { mesh: null, owner: null, bone: null };
// فلاج بصري بس: الشارة بتتبني وبتتربط بالعظمة وبياناتها زي ما هي، بس مش بتترسم.
// رجّعها بـ true عشان تظهر تاني — سطر واحد.
const BADGE_VISIBLE = false;
const BADGE_SIZE = [0.008, 0.052, 0.075];   // متر: ٥.٢ × ٧.٥ سم، سُمك ٨ مم — الوش لبره
const BADGE_OFF = [-0.189, 0.002, 0];       // من أصل عظمة shoulder_r لكاب الكتف الظاهر
const BADGE_TILT = -0.10;                   // ميل ٦° بس، عشان تلتصق بالقماش مش تطفو

/* رسمة الشارة على canvas: خلفية كحلي، إطار بلون التميمة، وصقر بسيط في النص.
   بلا صورة خارجية وبلا مكتبة — canvas ٢د بس. */
function badgeTexture(colorHex) {
  if (typeof document === 'undefined') return null;
  let c = null;
  try { c = document.createElement('canvas'); } catch (e) { return null; }
  if (!c || typeof c.getContext !== 'function') return null;   // بيئة بلا canvas (تستات نود)
  c.width = 180; c.height = 128;                              // نفس نسبة وش اللوحة
  const g = c.getContext('2d');
  if (!g) return null;
  const hex = '#' + ('000000' + (colorHex >>> 0).toString(16)).slice(-6);
  g.fillStyle = '#101720';
  g.fillRect(0, 0, 180, 128);
  const grd = g.createLinearGradient(0, 0, 0, 128);
  grd.addColorStop(0, 'rgba(255,255,255,0.12)');
  grd.addColorStop(0.55, 'rgba(255,255,255,0.00)');
  grd.addColorStop(1, 'rgba(0,0,0,0.40)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 180, 128);
  g.strokeStyle = hex; g.lineWidth = 7; g.strokeRect(8, 8, 164, 112);
  g.strokeStyle = 'rgba(255,255,255,0.20)'; g.lineWidth = 1; g.strokeRect(16, 16, 148, 96);
  // صقر بجناحين مفتوحين
  g.fillStyle = hex;
  g.beginPath();
  g.moveTo(90, 24);                        // الراس
  g.lineTo(101, 36);
  g.lineTo(152, 42);                       // الجناح اليمين
  g.bezierCurveTo(134, 62, 112, 76, 100, 80);
  g.lineTo(96, 106);                       // الجسم
  g.lineTo(90, 97);
  g.lineTo(84, 106);
  g.lineTo(80, 80);
  g.bezierCurveTo(68, 76, 46, 62, 28, 42); // الجناح الشمال
  g.lineTo(79, 36);
  g.closePath();
  g.fill();
  g.beginPath();                           // منقار
  g.moveTo(90, 24); g.lineTo(84, 15); g.lineTo(95, 20); g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.9)';   // عين
  g.beginPath(); g.arc(93, 31, 2.6, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  try { t.anisotropy = 4; } catch (e) {}
  return t;
}

function badgeBone(obj) {
  let b = null;
  try { b = obj.getObjectByName ? obj.getObjectByName('shoulder_r') : null; } catch (e) { b = null; }
  if (!b) {
    try {
      obj.traverse(o => { if (!b && o.isBone && o.name === 'shoulder_r') b = o; });
    } catch (e) {}
  }
  return b;
}

function badgeColor(obj) {
  const it = P && P.equip ? itemById(P.equip.frame) : null;
  const hex = it && /^#[0-9a-fA-F]{6}$/.test(String(it.color)) ? it.color : null;
  if (hex) return parseInt(hex.slice(1), 16);
  const team = obj && obj.userData ? obj.userData.teamColor : null;
  return (typeof team === 'number' && isFinite(team)) ? team : 0xd8b45a;
}

export function applyBadge(obj) {
  if (!obj || typeof THREE === 'undefined') return { ok: false, why: 'no-obj' };
  const bone = badgeBone(obj);
  if (!bone) return { ok: false, why: 'no-bone' };
  try {
    if (BADGE.mesh && BADGE.mesh.parent) BADGE.mesh.parent.remove(BADGE.mesh);
    if (BADGE.mesh && BADGE.mesh.geometry) BADGE.mesh.geometry.dispose();
    if (BADGE.mesh) {
      BADGE.mesh.traverse(x => {
        if (x.material) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); }
        if (x.geometry) x.geometry.dispose();
      });
    }
  } catch (e) {}
  const geo = new THREE.BoxGeometry(BADGE_SIZE[0], BADGE_SIZE[1], BADGE_SIZE[2]);
  const col = badgeColor(obj);
  const mat = new THREE.MeshStandardMaterial({ color: 0x0e141d, roughness: 0.95, metalness: 0.02 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'eco_shoulder_badge';
  mesh.visible = BADGE_VISIBLE;
  try { obj.updateMatrixWorld(true); } catch (e) {}
  // أصل shoulder_r جوّه الصدر (على ٥ سم من العمود الفقري)، فبنتحرك منه لكاب الكتف
  // في مساحة الموديل، وبعدها نحوّل النقطة لمساحة العظمة عشان الشارة تفضل مربوطة بيها.
  const bWorld = new THREE.Vector3();
  bone.getWorldPosition(bWorld);
  const inModel = obj.worldToLocal(bWorld.clone());
  inModel.x += BADGE_OFF[0];
  inModel.y += BADGE_OFF[1];
  inModel.z += BADGE_OFF[2];
  const target = obj.localToWorld(inModel.clone());
  bone.worldToLocal(target);
  mesh.position.copy(target);
  mesh.rotation.z = BADGE_TILT;
  const tex = badgeTexture(col);
  if (tex) {
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(BADGE_SIZE[2] * 0.98, BADGE_SIZE[1] * 0.98),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0.05 })
    );
    face.name = 'eco_shoulder_badge_face';
    face.visible = BADGE_VISIBLE;
    face.rotation.y = -Math.PI / 2;                       // الوش لبره (-X)
    face.position.x = -BADGE_SIZE[0] / 2 - 0.0004;
    mesh.add(face);
  }
  bone.add(mesh);
  BADGE.mesh = mesh; BADGE.owner = obj; BADGE.bone = bone;
  return { ok: true, bone: bone.name, color: col, art: !!tex };
}

/* ============================== إيموت بلا كلام (٥٥٤) ==============================
   اللعبة مفيهاش كليب إيموت ولا حدث بيشغّل أنيميشن على موديل معيّن، فالإيموت هنا
   أيقونة مرسومة تطلع جنب شريط اللاعب ثانيتين — من غير كلام ومن غير ما نلمس
   character.js. لو حد ضاف كليب بعدين، السطر اللي بيبعت economy_emote جاهز له.
*/
const EMOTE_MS = 2000;
let emoteT = 0;

export function emoteItem() {
  const id = P && P.equip ? P.equip.emote : null;
  if (!id) return null;
  return (P.unlocks.emote || []).indexOf(id) >= 0 ? itemById(id) : null;
}

function mkEmote() {
  if (typeof document === 'undefined') return null;
  if (!el.emote) {
    const b = document.createElement('div');
    b.id = 'eco-emote';
    b.addEventListener('click', () => { playEmote(); });
    document.body.appendChild(b);
    el.emote = b;
    const bub = document.createElement('div');
    bub.id = 'eco-bub';
    document.body.appendChild(bub);
    el.bub = bub;
  }
  return { btn: el.emote, bub: el.bub };
}

export function playEmote() {
  const it = emoteItem();
  if (!it || !M.on) return false;
  const m = mkEmote();
  if (!m) return false;
  m.bub.innerHTML = iconOf('emote', it.color || '#ffe9b0');
  m.bub.classList.add('on');
  emoteT = Date.now() + EMOTE_MS;
  try { playEmoteOn(playerObj()); } catch (e) {}   // الرقصة على الموديل لو موجود
  emit('economy_emote', { id: it.id });
  return true;
}

/* ============================== رقصة على الموديل (٥٥٤ في اللوبي) ==============================
   اللعبة مفيهاش كليب رقص في الأصول (١٨ كليب كلهم حركة/قتال)، فبنعمل الرقصة بالعضم نفسه:
   نرفع الإيدين ونهزّ الحوض والصدر ٢.٦ ثانية وبعدها نرجّع كل عظمة زي ما كانت.
   أي فريق عنده موديل (اللوبي مثلاً) بينادي `__ECO.playEmoteOn(model)` وخلاص. */
const DANCE_MS = 5600;                      // لوب ٥.٦ ثانية
const DANCE_BONES = ['hips', 'spine', 'chest', 'head', 'upperarm_l', 'upperarm_r', 'forearm_l', 'forearm_r', 'thigh_l', 'thigh_r', 'shin_l', 'shin_r'];
/* ٨ وقفات مختلفة، ٧٠٠ مللي لكل واحدة: إيد فوق / إيد على الجنب / إيدين قدام / إيدين على الصدر /
   إيدين فوق V / إيدين تحت مع هزة كتف. مع تمايل حوض يمين وشمال وثني ركب ونقل وزن. */
const POSES = [
  { aL: -1.30, aR: 1.30, yL: 0, yR: 0, fL: 0.15, fR: -0.15, sy: 0, sx: 0, hy: 0, hx: 0, tl: 0.05, tr: 0.05, sl: 0.08, sr: 0.08, dx: 0, dy: 0 },
  { aL: -1.10, aR: -1.50, yL: 0, yR: 0, fL: 0.35, fR: -0.70, sy: -0.32, sx: 0.04, hy: -0.24, hx: 0.05, tl: 0.38, tr: -0.12, sl: 0.55, sr: 0.05, dx: -0.10, dy: 0.03 },
  { aL: 0.10, aR: -0.10, yL: 0, yR: 0, fL: 1.20, fR: -1.20, sy: 0, sx: -0.04, hy: 0, hx: 0.10, tl: 0.14, tr: 0.14, sl: 0.22, sr: 0.22, dx: 0, dy: 0.07 },
  { aL: 1.50, aR: 1.10, yL: 0, yR: 0, fL: 0.70, fR: -0.35, sy: 0.32, sx: 0.04, hy: 0.24, hx: 0.05, tl: -0.12, tr: 0.38, sl: 0.05, sr: 0.55, dx: 0.10, dy: 0.03 },
  { aL: -0.45, aR: 0.45, yL: -0.95, yR: 0.95, fL: 1.30, fR: -1.30, sy: 0, sx: 0.14, hy: 0, hx: -0.12, tl: 0.22, tr: 0.22, sl: 0.30, sr: 0.30, dx: 0, dy: 0.04 },
  { aL: 0.15, aR: -0.15, yL: -1.15, yR: 1.15, fL: 1.75, fR: -1.75, sy: 0.14, sx: -0.06, hy: -0.12, hx: 0.08, tl: 0.10, tr: 0.10, sl: 0.16, sr: 0.16, dx: -0.06, dy: 0 },
  { aL: 1.55, aR: -1.55, yL: 0, yR: 0, fL: 0.25, fR: -0.25, sy: 0, sx: -0.10, hy: 0, hx: -0.18, tl: 0.26, tr: 0.26, sl: 0.42, sr: 0.42, dx: 0, dy: 0.10 },
  { aL: -1.25, aR: 1.25, yL: -0.25, yR: 0.25, fL: 0.55, fR: -0.55, sy: -0.18, sx: 0.03, hy: 0.16, hx: 0.04, tl: -0.10, tr: 0.34, sl: 0.04, sr: 0.50, dx: 0.11, dy: 0.02 }
];
const DANCE = { obj: null, t0: 0, timer: 0, saved: [], loop: true, bones: null };

function danceBones(obj) {
  const found = {};
  try {
    obj.traverse(o => { if (o.isBone && DANCE_BONES.indexOf(o.name) >= 0 && !found[o.name]) found[o.name] = o; });
  } catch (e) {}
  return found;
}

export function stopEmote() {
  if (DANCE.timer) { try { clearTimeout(DANCE.timer); } catch (e) {} DANCE.timer = 0; }
  for (const s of DANCE.saved) {
    try { s.bone.quaternion.copy(s.q); s.bone.position.copy(s.p); } catch (e) {}
  }
  DANCE.saved = []; DANCE.obj = null; DANCE.bones = null;
  return true;
}

const lerp = (a, b, u) => a + (b - a) * u;
const ease = u => u * u * (3 - 2 * u);

export function playEmoteOn(obj, opts) {
  if (!obj) return { ok: false, why: 'no-obj' };
  if (typeof THREE === 'undefined') return { ok: false, why: 'no-three' };
  const b = danceBones(obj);
  const names = Object.keys(b);
  if (!names.length) return { ok: false, why: 'no-bones' };
  stopEmote();
  DANCE.saved = names.map(n => ({ bone: b[n], q: b[n].quaternion.clone(), p: b[n].position.clone() }));
  DANCE.obj = obj; DANCE.bones = b; DANCE.t0 = Date.now();
  DANCE.loop = !(opts && opts.loop === false);
  const q = new THREE.Quaternion(), ax = new THREE.Vector3();
  const turn = (bone, axis, a) => {
    if (!bone || !a) return;
    ax.set(axis === 'x' ? 1 : 0, axis === 'y' ? 1 : 0, axis === 'z' ? 1 : 0);
    q.setFromAxisAngle(ax, a);
    bone.quaternion.multiply(q);
  };
  const base = {};
  for (const s of DANCE.saved) base[s.bone.name] = s.q;
  const pose = (bone, k) => {
    if (!bone) return;
    bone.quaternion.copy(base[bone.name]);
    turn(bone, 'z', k.az || 0); turn(bone, 'y', k.ay || 0); turn(bone, 'x', k.ax || 0);
  };
  const step = () => {
    if (!DANCE.obj) return;
    let t = (Date.now() - DANCE.t0) / 1000;
    if (t * 1000 >= DANCE_MS) {
      if (!DANCE.loop) { stopEmote(); return; }
      t = t % (DANCE_MS / 1000);
    }
    const per = (DANCE_MS / 1000) / POSES.length;
    const i = Math.floor(t / per) % POSES.length;
    const j = (i + 1) % POSES.length;
    const u = ease((t % per) / per);
    const A = POSES[i], B = POSES[j];
    const g = k => lerp(A[k] || 0, B[k] || 0, u);
    pose(b.upperarm_l, { az: g('aL'), ay: g('yL') });
    pose(b.upperarm_r, { az: g('aR'), ay: g('yR') });
    pose(b.forearm_l, { ay: g('fL') });
    pose(b.forearm_r, { ay: g('fR') });
    pose(b.spine, { ay: g('sy'), ax: g('sx') });
    pose(b.chest, { ay: -g('sy') * 0.5 });
    pose(b.head, { ay: g('hy'), ax: g('hx') });
    pose(b.thigh_l, { ax: g('tl') });
    pose(b.thigh_r, { ax: g('tr') });
    pose(b.shin_l, { ax: g('sl') });
    pose(b.shin_r, { ax: g('sr') });
    if (b.hips) {
      const hp = (DANCE.saved.find(s => s.bone === b.hips) || {}).p || b.hips.position;
      b.hips.position.set(hp.x + g('dx'), hp.y + g('dy'), hp.z);
    }
    DANCE.timer = setTimeout(step, 16);
  };
  step();
  return { ok: true, ms: DANCE_MS, bones: names.length, poses: POSES.length, loop: DANCE.loop };
}

// اللوبي: فريق الأوضاع بيطلق `lobby_ready` مع { count }. الموديل ممكن ييجي مع الحدث
// ({ model }) أو يتسجّل مرة واحدة بـ `__ECO.setLobbyModel(obj)`.
const LOBBY = { model: null, events: 0 };

export function setLobbyModel(obj) {
  LOBBY.model = obj || null;
  return !!LOBBY.model;
}

export function lobbyReady(d) {
  LOBBY.events++;
  const m = (d && (d.model || d.obj)) || LOBBY.model || playerObj();
  if (!m) return { ok: false, why: 'no-model' };
  try { return playEmoteOn(m); } catch (e) { return { ok: false, why: 'error' }; }
}


/* ============================== معاينة ٣د للقطعة (شاشة اللبس) ==============================
   موديل صغير جوّه الشاشة بلبس القطعة، بدل أيقونة. نفس موديل اللعبة (variants/char_01.glb)
   ونفس لون اللبس من الكتالوج. بيتقفل بالضغط على أي حتة برّه. */
const PREV = { root: null, renderer: null, scene: null, cam: null, obj: null, raf: 0, spin: 0, dbg: 0 };

export function closeModelPreview() {
  if (PREV.raf) { try { cancelAnimationFrame(PREV.raf); } catch (e) {} PREV.raf = 0; }
  // الرندرر بيفضل عايش (سياق واحد للبرنامج كله) — بنفصل الكانفس بس
  try { const c = PREV.renderer && PREV.renderer.domElement; if (c && c.parentNode) c.parentNode.removeChild(c); } catch (e) {}
  try { const st = document.getElementById('eco-mprev'); if (st && st.parentNode) st.parentNode.removeChild(st); } catch (e) {}
  try { if (PREV.obj) forgetChar(PREV.obj); } catch (e) {}   // من غير كده الموديل يفضل في قايمة تحريك اللعبة
  try { if (PREV.root && PREV.root.parent) PREV.root.parent.removeChild(PREV.root); } catch (e) {}
  PREV.root = null; PREV.scene = null; PREV.cam = null; PREV.obj = null;
  return true;
}

export function openModelPreview(itemId) {
  if (typeof document === 'undefined' || typeof THREE === 'undefined') return false;
  const it = itemId ? itemById(itemId) : null;
  if (!it) return false;
  closeModelPreview();
  const wrap = document.createElement('div');
  wrap.id = 'eco-mprev';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:60;background:#000000b8;display:flex;align-items:center;justify-content:center;direction:rtl';
  const box = document.createElement('div');
  box.style.cssText = 'position:relative;width:min(86vw,340px);background:#141821;border:1px solid #ffffff2a;border-radius:18px;padding:10px 10px 12px';
  const ttl = document.createElement('div');
  ttl.style.cssText = 'font:700 15px Cairo,sans-serif;color:#fff;text-align:center;margin-bottom:6px';
  ttl.textContent = it.name || '';
  const holder = document.createElement('div');
  holder.style.cssText = 'width:100%;height:300px;border-radius:12px;overflow:hidden;background:#0f131b';
  const note = document.createElement('div');
  note.style.cssText = 'font:600 12px Cairo,sans-serif;color:#cfc7b4;text-align:center;margin-top:8px';
  note.textContent = tr('shape_only', 'شكل بس');
  const x = document.createElement('div');
  x.textContent = '✕';
  x.style.cssText = 'position:absolute;left:10px;top:8px;width:30px;height:30px;border-radius:50%;background:#ffffff1a;color:#fff;display:flex;align-items:center;justify-content:center;font:700 15px Cairo,sans-serif';
  box.appendChild(ttl); box.appendChild(holder); box.appendChild(note); box.appendChild(x);
  wrap.appendChild(box);
  document.body.appendChild(wrap);
  PREV.root = wrap;
  // رندرر واحد بيتعاد استخدامه: كل فتح جديد كان بيعمل سياق WebGL جديد، والفتح التاني
  // كان بيرجع كادر فاضي (محدودية سياقات المتصفح). بنعمل سياق واحد وننقل الكانفس.
  let renderer = PREV.renderer;
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    PREV.renderer = renderer;
  }
  // index.html عنده قاعدة عامة `canvas{position:fixed;inset:0;width:100%;height:100%}` — من
  // غير التصفير ده كان كنفس المعاينة بيتمدّد على الشاشة كلها ويغطي اللعبة.
  renderer.domElement.style.cssText = 'position:relative;inset:auto;left:auto;top:auto;width:100%;height:100%;display:block';
  if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
  holder.appendChild(renderer.domElement);
  const hw = holder.clientWidth || 300, hh = holder.clientHeight || 300;
  renderer.setSize(hw, hh, false);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x33405a, 2.4));
  const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(1.4, 2.6, 2.2); scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0xffffff, 0.9); dl2.position.set(-2, 1.2, -1.6); scene.add(dl2);
  const cam = new THREE.PerspectiveCamera(30, (hw || 300) / (hh || 300), 0.01, 50);
  PREV.scene = scene; PREV.cam = cam; PREV.dbg = 0;
  const skinId = LOOK_SKIN[it.id] || 'desert';
  const list = (CHARS && CHARS.variants) || [];
  const api = charApi();
  const cur = api && api.selected ? api.selected() : null;
  const vObj = list.find(x => x.id === (cur && cur.id)) || list[0] || null;
  // المعاينة بتبني الموديل بنفس دالة اللعبة (make) — يعني نفس التلوين ونفس تكستشرات
  // العائلة ونفس الوش النضيف (face_clean) اللي اللاعب شايفه في الميدان، مش تقليد ليها.
  const frame = (root, kind) => {
    scene.add(root);
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const halfH = Math.tan((cam.fov * Math.PI / 180) / 2);
    const halfW = halfH * (cam.aspect || 1);
    if (kind === 'weapon') {
      // السلاح ممدود على Z (الماسورة على -Z) — كاميرا على المحور الأفقي = بروفايل جانبي،
      // والمسافة من الـbounding box عشان كل سلاح يملأ ~٧٠% من عرض الكادر بنفس الحجم.
      const L = Math.max(size.z, 0.1);
      cam.position.set(c.x + L / (1.4 * halfW), c.y + size.y * 0.12, c.z);
      cam.lookAt(c.x, c.y, c.z);
    } else if (kind === 'object' || kind === 'vehicle') {
      // مركبة/مظلة: زاوية ٣/٤ والمسافة من أطول بُعد. المركبة بتتقرب أكتر عشان
      // تملأ ~٧٠% من الكادر (العربية في ٣/٤ بتاخد عرض أقل من طولها الحقيقي).
      const R = Math.max(size.x, size.y, size.z, 0.2);
      const fill = kind === 'vehicle' ? 1.9 : 1.25;
      const dist = R / (fill * Math.min(halfW, halfH));
      cam.position.set(c.x + dist * 0.5, c.y + R * 0.5, c.z + dist * 0.8);
      cam.lookAt(c.x, c.y, c.z);
    } else {
      const dist = (size.y * 1.04 / 2) / halfH * 1.10;
      cam.position.set(c.x, c.y + size.y * 0.04, c.z + dist);
      cam.lookAt(c.x, c.y + size.y * 0.02, c.z);
    }
    cam.updateProjectionMatrix();
    PREV.obj = root;
    PREV.spin = 0;
    const amp = kind === 'weapon' ? 0.22 : kind === 'char' ? 0.55 : 0.35;
    const step = kind === 'weapon' ? 0.010 : 0.012;
    const tick = () => {
      if (!PREV.obj) return;
      PREV.spin += step;
      PREV.obj.rotation.y = Math.sin(PREV.spin) * amp;
      renderer.render(scene, cam);
      PREV.raf = requestAnimationFrame(tick);
    };
    tick();
  };
  // مظلة المعاينة: نفس شكل كانوبي descent.js (قبة + شريط أبيض + ٦ حبال) بلون السكن
  const buildChute = color => {
    const g = new THREE.Group();
    const can = new THREE.Mesh(new THREE.SphereGeometry(4.2, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.44),
      new THREE.MeshLambertMaterial({ color: new THREE.Color(color), side: THREE.DoubleSide, emissive: 0x221100, emissiveIntensity: 0.6 }));
    g.add(can);
    const stripe = new THREE.Mesh(new THREE.SphereGeometry(4.22, 16, 3, 0, Math.PI * 2, Math.PI * 0.10, Math.PI * 0.10),
      new THREE.MeshLambertMaterial({ color: 0xf3f3f3, side: THREE.DoubleSide }));
    g.add(stripe);
    const lm = new THREE.LineBasicMaterial({ color: 0x333333 });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(a) * 3.6, -0.4, Math.sin(a) * 3.6),
        new THREE.Vector3(0, -4.6, 0)]), lm));
    }
    return g;
  };
  // المظلة: نفس شكل الكانوبي بتاع descent.js بلون السكن
  if (it.type === 'chute') {
    frame(buildChute(it.color || '#ff7a1a'), 'object');
    return true;
  }
  // المركبات: ميش البيك أب الحقيقي من assets/veh بلون الدهان
  if (it.type === 'vehicle') {
    const vtint = new THREE.Color(it.color || '#c2a878');
    new GLTFLoader().load('assets/veh/pickup.glb', gl => {
      const g = gl.scene;
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const out = mats.map(m => { if (!m) return m; const c2 = m.clone(); c2.color = (m.color ? m.color.clone() : new THREE.Color(0xffffff)).lerp(vtint, 0.75); c2.needsUpdate = true; return c2; });
        o.material = Array.isArray(o.material) ? out : out[0];
      });
      frame(g, 'vehicle');
    }, undefined, () => {});
    return true;
  }
  // الأسلحة: ميش حقيقي من assets/wpn + لون السكن. الأسلحة العامة (wpn_sand…) بتعرض رشاش أساسي.
  if (it.type === 'weapon') {
    const wid = it.weapon || 'm416';
    const tint = new THREE.Color(it.color || '#c8a76a').lerp(new THREE.Color(0xffffff), 0.45);
    const put = () => {
      if (!PREV.root) return;                 // اتقفل قبل ما الميش يجهز
      let g = null;
      try { g = buildWpnMesh(wid); } catch (e) { g = null; }
      if (!g) return;
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const out = mats.map(m => { if (!m) return m; const c2 = m.clone(); c2.color = tint.clone(); c2.needsUpdate = true; return c2; });
        o.material = Array.isArray(o.material) ? out : out[0];
      });
      frame(g, 'weapon');
    };
    // بنحمّل ميش السلاح لوحده من assets/wpn (مش preload بتاع wpnmesh — دي بتحمّل ٤١ سلاح)
    const key = glbKeyFor(wid) || wid;
    new GLTFLoader().load('assets/wpn/weapons/wpn_' + key + '.glb', gl => {
      const g = gl.scene;
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const out = mats.map(m => { if (!m) return m; const c2 = m.clone(); c2.color = tint.clone(); c2.needsUpdate = true; return c2; });
        o.material = Array.isArray(o.material) ? out : out[0];
      });
      frame(g, 'weapon');
    }, undefined, () => { try { put(); } catch (e) {} });   // مفيش GLB → الميش الإجرائي من wpnmesh
  } else {
    const idx = Math.max(0, list.findIndex(x => vObj && x.id === vObj.id));
    let root = null;
    try { root = makeChar(idx, { skin: skinId, height: 1.75 }); } catch (e) { root = null; }
    if (root) { frame(root, 'char'); }
    else {
      // لو الموديلات لسه مش جاهزة (make بترجع null قبل التحميل) — نفس المسار القديم كاحتياطي
      new GLTFLoader().load('assets/chars/humanoid/variants/char_01.glb', g => {
        const r = g.scene;
        if (vObj) { try { paintVariant(r, vObj, skinId); } catch (e) {} }
        frame(r, 'char');
      }, undefined, () => {});
    }
  }
  wrap.addEventListener('click', e => {
    if (e.target === wrap || e.target === x) closeModelPreview();
  });
  return true;
}

function refreshEmote() {
  const it = emoteItem();
  const m = mkEmote();
  if (!m) return;
  m.btn.innerHTML = it ? iconOf('emote', it.color || '#ffe9b0') : '';
  if (M.on && it) m.btn.classList.add('on'); else m.btn.classList.remove('on');
  if (!M.on && m.bub) m.bub.classList.remove('on');
}

const ICON = {
  weapon: '<path d="M1.4 9.6h3.9l1.6-1.6h9.1l1.5 1.6h6.1v2.7h-6.6l-1 1.7H12v3.6H9.3v-3.6H5.9l-1.6 2.2H1.4z"/>',
  outfit: '<path d="M9 3h6l4 3-2 3.5-2-1V21H9V8.5L7 9.5 5 6z"/>',
  helmet: '<path d="M12 3.5c4.4 0 8 3.6 8 8V15h-3.2v-3.5a4.8 4.8 0 0 0-9.6 0V15H4v-3.5c0-4.4 3.6-8 8-8z"/><path d="M4.5 16.5h15V19h-15z"/>',
  vehicle: '<path d="M2.5 12.5 5 7h14l2.5 5.5v4.5h-2.4a2.4 2.4 0 0 0-4.8 0H9.7a2.4 2.4 0 0 0-4.8 0H2.5z"/>',
  frame: '<path fill-rule="evenodd" d="M3 3h18v18H3zm2.5 2.5v13h13v-13z"/>',
  title: '<path d="M4 3h16v7l-4.5 3.5L20 17v4H4v-4l4.5-3.5L4 10z"/>',
  emote: '<path d="M7.5 13.5V5.2a1.7 1.7 0 0 1 3.4 0v6.3h.9V4a1.7 1.7 0 0 1 3.4 0v7.5h.9V6a1.7 1.7 0 0 1 3.4 0v9.2A6.3 6.3 0 0 1 13.2 21h-1A6.3 6.3 0 0 1 6 14.7v-1.2z"/>',
  chute: '<path d="M12 3c-4.6 0-8.4 3.4-9 7.8h6.2L12 21l2.8-10.2H21C20.4 6.4 16.6 3 12 3z"/>',
};
function iconOf(type, color) {
  const d = ICON[type] || ICON.frame;
  return '<svg class="ico" viewBox="0 0 24 24" fill="' + (color || '#cfc7b4') + '" aria-hidden="true">' + d + '</svg>';
}

function coinIco() {
  return '<svg class="mico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#d8b45a" stroke-width="2"/>' +
    '<path d="M9 9.5h6M9 12h6M12 9.5v6" stroke="#d8b45a" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
}
function bagIco() {
  return '<svg class="mico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z" fill="none" stroke="#d8b45a" stroke-width="2"/>' +
    '<path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="#d8b45a" stroke-width="2"/></svg>';
}
function shieldIco() {
  return '<svg class="mico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 2.6v6.2c0 4.3-2.9 7.4-7 9.2-4.1-1.8-7-4.9-7-9.2V5.6z" fill="none" stroke="#9fc6e8" stroke-width="2"/></svg>';
}
function moneyTxt(v) { return '<span class="mval">' + n(v) + '</span>' + coinIco(); }

function statLine(k, v) { return '<div><div class="k">' + k + '</div><div class="v">' + v + '</div></div>'; }

function accPct() {
  const s = P.stats;
  return s.shots > 0 ? Math.round(clamp(s.hits / s.shots, 0, 1) * 100) : 0;
}

function rankBar() {
  const r = rankOf(P.points);
  if (!r.next) return '<div class="bar"><i style="width:100%"></i></div>';
  const span = Math.max(1, r.next - r.min);
  const pct = Math.round(clamp((P.points - r.min) / span, 0, 1) * 100);
  return '<div class="bar"><i style="width:' + pct + '%"></i></div>';
}

function tabProgress() {
  const need = xpForLevel(P.level), have = xpInLevel(P.xp);
  const pct = Math.round(clamp(have / need, 0, 1) * 100);
  const s = P.stats;
  const winPct = s.matches ? Math.round((s.wins / s.matches) * 100) : 0;
  return '' +
    '<div class="card"><div class="row"><div><div class="k">' + tr('lvl', 'المستوى') + '</div>' +
    '<div class="v" style="font-size:26px">' + n(P.level) + '</div></div>' +
    '<div style="text-align:left"><div class="k">' + tr('coins', 'العملة') + '</div><div class="v">' + n(P.coins) + ' ' + ICO.coin + '</div></div></div>' +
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
    statLine(tr('assists', 'مساعدات'), n(s.assists || 0)) +
    statLine(tr('best', 'أفضل مباراة'), n(s.bestKills) + ' ' + tr('kills', 'قتلات')) +
    '</div></div>' +
    '<div class="card"><div class="row"><b>' + tr('rank', 'الرتبة') + '</b><span class="k" style="color:' + rankOf(P.points).color + '">' +
    rankOf(P.points).name + '</span></div>' + rankBar() +
    '<div class="k" style="margin-top:6px">' + n(P.points) + ' ' + tr('points', 'نقطة') +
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
    '<div class="k" style="margin-top:6px">' + n(m.coins) + ' ' + ICO.coin + ' · ' + n(m.xp) + ' ' + tr('xp', 'خبرة') + '</div></div>';
}

function tabShop() {
  const shop = shopToday();
  const owned = it => (P.unlocks[it.type] || []).indexOf(it.id) >= 0;
  const rows = shop.map(it => {
    const has = owned(it);
    const can = P.coins >= it.price;
    return '<div class="card"><div class="row"><div class="item">' +
      iconOf(it.type, it.color) +
      '<div><div>' + it.name + (it.seasonal ? ' <span class="k">(' + tr('seasonal', 'موسمي') + ')</span>' : '') + '</div>' +
      '<div class="k">' + tr('r_' + it.rarity, it.rarity) + ' · ' + tr('t_' + it.type, it.type) + '</div></div></div>' +
      (has ? '<span class="done">' + tr('owned', 'عندك') + '</span>'
        : '<button class="btn' + (can ? '' : ' off') + '" data-buy="' + it.id + '">' + n(it.price) + ' ' + ICO.coin + '</button>') +
      '</div>' +
      '<div class="row" style="margin-top:6px"><button class="btn off" data-prev="' + it.id + '">' + tr('preview', 'معاينة') + '</button>' +
      '<span class="k">' + tr('cosmetic_only', 'شكل بس، مفيش أي تأثير على اللعب') + '</span></div></div>';
  }).join('');
  const skins = ITEMS.filter(i => i.type === 'weapon').length;
  return '<div class="card"><div class="row"><b>' + tr('shop', 'المتجر') + '</b><span class="k">' + n(P.coins) + ' ' + ICO.coin + '</span></div>' +
    '<div class="k" style="margin-top:4px">' + tr('shop_hint', 'بيتغير كل يوم. كله بعملة اللعب، مفيش فلوس حقيقية.') + '</div></div>' +
    rows +
    '<div class="card"><div class="row"><span>' + tr('wpn_skins', 'سكنات سلاح متاحة') + '</span><b>' + n(skins) + '</b></div></div>' +
    '<div class="card"><div class="row"><b>' + tr('box_odds', 'نسب الصندوق') + '</b><span class="k">' + tr('box_free', 'مجاني، مش بيتشرى') + '</span></div>' +
    '<div class="k" style="margin-top:6px">' + tr('box_odds_line', 'شائع ٦٠٪ · نادر ٣٠٪ · ملحمي ١٠٪ — صندوق واحد بعد كل مباراة، ومفيش أي شرا بفلوس حقيقية.') + '</div></div>';
}

function tabAch() {
  const list = ACH.map(a => {
    const has = !!P.ach[a.id];
    const hidden = a.hidden && !has;
    return '<div class="card ach' + (has ? ' on' : '') + '"><div class="row"><div class="nm">' +
      (hidden ? tr('hidden_name', '؟؟؟') : a.name) + '</div>' +
      '<span class="tag ' + (has ? 'on' : 'off') + '">' + (has ? '✓ ' + tr('unlocked', 'اتفتحت') : tr('locked', 'مقفولة')) + '</span>' +
      '</div><div class="k" style="margin-top:4px">' +
      (hidden ? tr('hidden_desc', 'إنجاز مخفي، اعمله وهو بيتفتح') : a.desc) + ' · ' + n(a.coins) + ' ' + ICO.coin + '</div></div>';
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
        : (done ? '<button class="btn" data-season="' + t + '">' + tr('claim', 'استلم') + ' ' + n(SEASON.coins) + ' ' + ICO.coin + '</button>'
          : '<span class="miss">' + n(t * SEASON.step) + ' ' + tr('xp', 'خبرة') + '</span>')) + '</div></div>';
  }
  return '<div class="card"><div class="row"><b>' + tr('season', 'باس الموسم') + '</b><span class="k">' + tr('tier', 'مستوى') + ' ' + n(tier) + '</span></div>' +
    '<div class="k" style="margin-top:4px">' + tr('season_hint', 'مسار مجاني بالخبرة بس. مفيش مسار مدفوع في لعبة أوفلاين.') + '</div>' +
    '<div class="k" style="margin-top:2px">' + tr('season_free_only', 'كل المكافآت بتتفتح باللعب — مفيش حاجة بتتباع بفلوس حقيقية.') + '</div>' +
    '<div class="bar"><i style="width:' + Math.round(((P.season.xp % SEASON.step) / SEASON.step) * 100) + '%"></i></div></div>' + rows;
}

// اللي قتلاته عدّت الحد قبل ما الميزة تتولد (أو ملف قديم) لازم ياخد سكناته، مش تفضل مقفولة للأبد
function ensureChallengeSkins() {
  let got = 0;
  for (const wid of Object.keys(P.weapons || {})) {
    const kills = (P.weapons[wid] || {}).kills || 0;
    if (!kills) continue;
    for (const sk of ITEMS) {
      if (sk.weapon !== wid || !sk.challenge) continue;
      if (kills < sk.challenge.kills) continue;
      if ((P.unlocks.weapon || []).indexOf(sk.id) >= 0) continue;
      if (unlockItem(sk.id)) got++;
    }
  }
  return got;
}

export function weaponChallenges() {
  ensureChallengeSkins();
  const out = [];
  for (const wid of Object.keys(P.weapons || {})) {
    const kills = (P.weapons[wid] || {}).kills || 0;
    const skins = ITEMS.filter(i => i.weapon === wid && i.challenge)
      .sort((a, b) => a.challenge.kills - b.challenge.kills)
      .map(i => ({ id: i.id, name: i.name, kills: i.challenge.kills, color: i.color, owned: (P.unlocks.weapon || []).indexOf(i.id) >= 0 }));
    if (!skins.length) continue;
    const next = skins.filter(s => !s.owned)[0] || null;
    out.push({ weapon: wid, ar: (WEAPONS[wid] || { ar: wid }).ar, kills, skins, next });
  }
  out.sort((a, b) => b.kills - a.kills);
  return out;
}

function tabChallenges() {
  const list = weaponChallenges();
  if (!list.length) return '<div class="card">' + tr('no_challenges', 'لسه مفيش قتلات بأي سلاح، العب ماتش وهتلاقي تحديات هنا.') + '</div>';
  return '<div class="card"><div class="row"><b>' + tr('tab_challenges', 'تحديات الأسلحة') + '</b><span class="k">' +
    tr('challenges_hint', 'كل سلاح بيفتح سكنات بعدد قتلاته، شكل بس') + '</span></div></div>' +
    list.map(w => {
      const nx = w.next;
      const pct = nx ? Math.round(Math.min(1, w.kills / nx.kills) * 100) : 100;
      return '<div class="card"><div class="row"><div>' + w.ar + '</div><span class="k">' + n(w.kills) + ' ' + tr('kills', 'قتلات') + '</span></div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="k" style="margin-top:6px">' +
        (nx ? tr('next_skin', 'السكن الجاي') + ': ' + nx.name + ' · ' + tr('at_kills', 'عند') + ' ' + n(nx.kills) + ' (' + tr('left_n', 'باقي') + ' ' + n(Math.max(0, nx.kills - w.kills)) + ')'
           : tr('all_skins', 'كل السكنات اتفتحت')) +
        '</div></div>';
    }).join('');
}

function nextSkinLine(id) {
  const sk = ITEMS.filter(i => i.weapon === id && i.challenge)
    .sort((a, b) => a.challenge.kills - b.challenge.kills)
    .filter(i => (P.unlocks.weapon || []).indexOf(i.id) < 0)[0];
  if (!sk) return '';
  return '<div class="k" style="margin-top:2px">' + tr('unlocks_skin', 'بيفتح سكن') + ': ' + sk.name + ' · ' + tr('at_kills', 'عند') + ' ' + n(sk.challenge.kills) + '</div>';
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
      '<div class="k" style="margin-top:6px">' + n(w.kills) + ' ' + tr('kills', 'قتلات') + ' · ' + tr('next_lvl', 'باقي') + ' ' + n(next) + '</div>' +
      nextSkinLine(id) + '</div>';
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

/* ٥٦٠: تخصيص بسيط — غطا الراس والعتاد من نفس تنويعات اللعبة (٢٠ شكل).
   بنستخدم window.__CHAR اللي charselect.js بينشره، فالتغيير بيتبني على الموديل
   على طول (main.js بيسمع charselect_change وبيعيد بناء موديل اللاعب).
   مفيش كتابة في أي مفتاح حفظ مش بتاعي: التغيير بيتحفظ في ملف اللاعب بتاع charselect. */
const HEAD_AR = { helmet: 'خوذة', helmet_bare: 'خوذة مفتوحة', cap: 'كاب', boonie: 'قبعة', beret: 'بيريه',
  shemagh: 'شماغ', shemagh_litham: 'شماغ بلثام', turban: 'عمامة' };
const GEAR_AR = { vest: 'درع صدر', chestrig: 'حمالة', pack: 'شنطة ظهر', satchel: 'شنطة جنب',
  belt: 'حزام', bandolier: 'باندولير' };
const LOOKS = { list: (CHARS && CHARS.variants) || [] };

// اللعبة فيها ١٧ تركيبة من ٤٨ (٨ غطا × ٦ عتاد)، فمش كل اختيار موجود.
// اللي اللاعب داس عليه هو اللي بيكسب، والتاني بيقرب له.
// primary نص ('head'/'gear')، مش بوليان — متبعتش true.
export function pickVariantId(list, want, currentId, primary) {
  const L = Array.isArray(list) ? list : [];
  if (!L.length) return null;
  const w = want || {};
  let best = null, bs = -1;
  for (const v of L) {
    const hitH = v.head === w.head ? 1 : 0, hitG = v.gear === w.gear ? 1 : 0;
    const sc = primary === 'gear' ? hitG * 2 + hitH : hitH * 2 + hitG;
    if (sc > bs) { bs = sc; best = v; }
  }
  if (best && bs > 0) return best.id;
  return currentId || L[0].id;
}

function charApi() {
  try { return (typeof window !== 'undefined' && window.__CHAR) ? window.__CHAR : null; } catch (e) { return null; }
}


export function setLook(part, value) {
  if (!LOOKS.list.length) return false;
  const api = charApi();
  const cur = (api && api.selected) ? api.selected() : null;
  const curId = (cur && cur.id) ? cur.id : null;
  const curV = LOOKS.list.find(v => v.id === curId) || {};
  const want = {
    head: part === 'head' ? value : curV.head,
    gear: part === 'gear' ? value : curV.gear,
  };
  const id = pickVariantId(LOOKS.list, want, curId, part);
  if (!id) return false;
  P.look = { head: want.head || null, gear: want.gear || null };
  save();
  if (api && typeof api.setCharacter === 'function') { try { api.setCharacter(id); } catch (e) {} }
  return id;
}

function lookCard() {
  const api = charApi();
  const cur = (api && api.selected) ? api.selected() : null;
  const curV = LOOKS.list.find(v => cur && v.id === cur.id) || null;
  const head = (curV && curV.head) || (P.look && P.look.head) || null;
  const gear = (curV && curV.gear) || (P.look && P.look.gear) || null;
  const outfitId = P.equip && P.equip.outfit;
  const it = outfitId ? itemById(outfitId) : null;
  let slots = '';
  if (LOOKS.list.length) {
    const heads = [], gears = [];
    for (const v of LOOKS.list) {
      if (v.head && heads.indexOf(v.head) < 0) heads.push(v.head);
      if (v.gear && gears.indexOf(v.gear) < 0) gears.push(v.gear);
    }
    slots = '<div class="k" style="margin-top:8px">' + tr('look_head', 'غطا الراس') + '</div><div class="chips">' +
      heads.map(h => lookChip('head', h, head, HEAD_AR[h] || h)).join('') + '</div>' +
      '<div class="k" style="margin-top:6px">' + tr('look_gear', 'العتاد') + '</div><div class="chips">' +
      gears.map(g => lookChip('gear', g, gear, GEAR_AR[g] || g)).join('') + '</div>';
  }
  return '<div class="card"><div class="row"><b>' + tr('look_title', 'شكلك في الماتش') + '</b><span class="k">' +
    (it ? it.name : tr('look_plain', 'اللبس الافتراضي')) + '</span></div>' +
    slots +
    '<div class="k" style="margin-top:6px">' + tr('look_skin', 'السكن') + ': ' + (LOOK_AR[lookSkin()] || lookSkin()) + '</div>' +
    '<button class="btn" data-openchar="1" style="margin-top:8px;width:100%">' + tr('look_change', 'غيّر شكلك') + '</button>' +
    '<div class="k" style="margin-top:6px">' + tr('look_hint', 'غطا الراس والعتاد بيتغيروا من هنا على طول. اللون من شاشة الشخصيات.') + '</div></div>';
}

function lookChip(part, val, cur, label) {
  return '<div class="chip' + (val === cur ? ' on' : '') + '" data-look="' + part + ':' + val + '">' + label + '</div>';
}

function tabItems() {
  // قرار ٩:٠١ — مفيش عربيات في اللعبة، فقسم «دهان عربية» اتشال من المتجر
  const types = ['weapon', 'outfit', 'helmet', 'chute', 'frame', 'title', 'emote'];
  const names = {
    weapon: tr('t_weapon', 'سكن سلاح'), outfit: tr('t_outfit', 'لبس'), helmet: tr('t_helmet', 'خوذة'),
    chute: tr('t_chute', 'مظلة'), frame: tr('t_frame', 'إطار'), title: tr('t_title', 'لقب'),
    emote: tr('t_emote', 'إيموت'),
  };
  let out = lookCard();
  for (const tp of types) {
    const ids = owned(tp);
    if (!ids.length) continue;
    out += '<div class="card"><b>' + names[tp] + '</b>' +
      ids.map(id => {
        const it = itemById(id);
        if (!it) return '';
        const on = P.equip[tp] === id;
        return '<div class="row" style="margin-top:8px"><div class="item">' +
          iconOf(it.type, it.color) + '<span>' + it.name + '</span></div>' +
          (on ? '<span class="done">' + tr('equipped', 'مِركّب') + '</span>'
            : '<button class="btn" data-equip="' + id + '">' + tr('equip', 'ركّب') + '</button>') + '</div>';
      }).join('') + '</div>';
  }
  if (!out) out = '<div class="card"><b>' + tr('nothing', 'لسه مفيش حاجة') + '</b><div class="k" style="margin-top:6px">' +
    tr('nothing_hint', 'صندوق آخر المباراة بيدي حاجة شكلية.') + '</div></div>';
  return out + '<div class="card"><div class="row"><span>' + tr('boxes', 'صناديق اتفتحت') + '</span><b>' + n(P.boxes) + '</b></div></div>';
}

function rivalScore(r) {
  const kd = (r.deaths || 0) > 0 ? (r.kills || 0) / r.deaths : (r.kills || 0);
  return Math.round(kd * 100 + (r.acc || 0));
}

function myScore() {
  const s = P.stats;
  const kd = s.deaths > 0 ? s.kills / s.deaths : s.kills;
  return Math.round(kd * 100 + accPct());
}

export function addRival(name, kills, deaths, acc) {
  const nm = String(name || '').trim().slice(0, 14);
  if (!nm) return { ok: false, why: 'name' };
  const k = Math.max(0, Math.round(+kills || 0)), d = Math.max(0, Math.round(+deaths || 0));
  const a = clamp(Math.round(+acc || 0), 0, 100);
  if (!k && !d) return { ok: false, why: 'numbers' };
  P.rivals = (Array.isArray(P.rivals) ? P.rivals : []).filter(r => r.name !== nm);
  P.rivals.push({ name: nm, kills: k, deaths: d, acc: a, at: Date.now() });
  P.rivals = P.rivals.slice(-3);      // ٣ أصحاب كفاية على نفس الجهاز
  save();
  return { ok: true };
}
export function removeRival(name) {
  P.rivals = (Array.isArray(P.rivals) ? P.rivals : []).filter(r => r.name !== name);
  save();
  return true;
}

function tabFriends() {
  const rivals = Array.isArray(P.rivals) ? P.rivals : [];
  const me = { name: tr('you', 'إنت'), kills: P.stats.kills, deaths: P.stats.deaths, acc: accPct(), me: true };
  const all = [me].concat(rivals).sort((a, b) => rivalScore(b) - rivalScore(a));
  const rows = all.map((r, i) => {
    const kd = (r.deaths || 0) > 0 ? nd(r.kills / r.deaths, 2) : n(r.kills);
    return '<div class="card' + (r.me ? ' on' : '') + '"><div class="row"><div>' + n(i + 1) + '. ' + r.name + '</div>' +
      (r.me ? '<span class="done">' + tr('you', 'إنت') + '</span>'
        : '<button class="btn off" data-delrival="' + r.name + '">' + tr('remove', 'شيل') + '</button>') + '</div>' +
      '<div class="k" style="margin-top:4px">' + n(r.kills) + ' ' + tr('kills', 'قتلات') + ' · ' + n(r.deaths) + ' ' + tr('deaths', 'موت') +
      ' · ' + tr('kd', 'قتل/موت') + ' ' + kd + ' · ' + tr('acc', 'دقة') + ' ' + n(r.acc) + '٪</div></div>';
  }).join('');
  const cmp = rivals.map(r => {
    const dk = P.stats.kills - r.kills, da = accPct() - r.acc;
    const arrow = v => (v > 0 ? '<span style="color:#7ed07e">▲ ' + n(Math.abs(v)) + '</span>' : v < 0 ? '<span style="color:#e07a6a">▼ ' + n(Math.abs(v)) + '</span>' : '<span class="k">=</span>');
    return '<div class="card"><div class="row"><div>' + tr('vs', 'ضد') + ' ' + r.name + '</div><span class="k">' + tr('kills', 'قتلات') + ' ' + arrow(dk) + ' · ' + tr('acc', 'دقة') + ' ' + arrow(da) + '</span></div></div>';
  }).join('');
  return '<div class="card"><div class="row"><b>' + tr('tab_friends', 'الأصحاب') + '</b><span class="k">' +
    tr('friends_hint', 'أرقام على نفس الجهاز، من غير أي حساب أو إنترنت') + '</span></div></div>' + rows + cmp +
    '<div class="card"><div class="row"><b>' + tr('add_rival', 'ضيف صاحبك') + '</b></div>' +
    '<input class="rin" id="eco-rival-name" maxlength="14" placeholder="' + tr('rival_name', 'اسم صاحبك') + '">' +
    '<div class="grid" style="margin-top:6px">' +
    '<input class="rin" id="eco-rival-kills" inputmode="numeric" placeholder="' + tr('kills', 'قتلات') + '">' +
    '<input class="rin" id="eco-rival-deaths" inputmode="numeric" placeholder="' + tr('deaths', 'موت') + '">' +
    '<input class="rin" id="eco-rival-acc" inputmode="numeric" placeholder="' + tr('acc', 'دقة') + '٪">' +
    '</div><button class="btn" data-addrival="1" style="margin-top:8px">' + tr('add', 'ضيف') + '</button></div>';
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
      '<div class="k" style="margin-top:4px">+' + n(h.xp) + ' ' + tr('xp', 'خبرة') + ' · +' + n(h.coins) + ' ' + ICO.coin + '</div></div>';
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
  if (tab === 'challenges') return tabChallenges();
  if (tab === 'friends') return tabFriends();
  return tabProgress();
}

function renderPanel() {
  if (!el.root) return;
  const tabs = [['progress', tr('tab_progress', 'التقدم')], ['missions', tr('tab_missions', 'المهام')],
    ['shop', tr('tab_shop', 'المتجر')], ['ach', tr('tab_ach', 'الإنجازات')], ['season', tr('tab_season', 'الموسم')],
    ['weapons', tr('tab_weapons', 'الأسلحة')], ['challenges', tr('tab_challenges', 'تحديات الأسلحة')],
    ['friends', tr('tab_friends', 'الأصحاب')],
    ['items', tr('tab_items', 'المقتنيات')], ['history', tr('tab_history', 'السجل')]];
  const head = '<div class="top"><div class="ttl">' + tr('title', 'التقدم والاقتصاد') + '</div>' +
    '<div class="x" data-close="1">✕</div></div>' +
    '<div class="tabs">' + tabs.map(t => '<div class="tab' + (el.tab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</div>').join('') + '</div>';
  el.root.innerHTML = head + '<div class="body">' + bodyFor(el.tab) + '</div>';
  try {
    const on = el.root.querySelector && el.root.querySelector('.tab.on');
    if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  } catch (e) {}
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
  const raw = e.target;
  if (!raw) return;
  const hit = raw.closest ? raw.closest('[data-close],[data-tab],[data-claim],[data-equip],[data-buy],[data-prev],[data-season],[data-addrival],[data-delrival],[data-openchar],[data-look]') : null;
  const t = hit || raw;
  if (!t || !t.dataset) return;
  if (t.dataset.close) { closePanel(); return; }
  if (t.dataset.look) {
    const p = String(t.dataset.look).split(':');
    const id = setLook(p[0], p.slice(1).join(':'));
    if (id) { toastMsg(tr('look_saved', 'اتغيّر شكلك')); renderPanel(); }
    return;
  }
  if (t.dataset.openchar) { try { emit('charselect_open', {}); } catch (e) {} closePanel(); return; }
  if (t.dataset.tab) { el.tab = t.dataset.tab; renderPanel(); return; }
  if (t.dataset.prev) { openModelPreview(t.dataset.prev); return; }   // معاينة ٣د للقطعة
  if (t.dataset.claim) {
    const r = claimMission(t.dataset.claim);
    if (r && r.ok) toastMsg(tr('claimed_toast', 'استلمت') + ' ' + n(r.coins));
    renderPanel(); refreshChip(); return;
  }
  if (t.dataset.buy) {
    const r = buyItem(t.dataset.buy);
    toastMsg(r.ok ? tr('bought', 'اتشرى')
      : (r.why === 'owned' ? tr('already_owned', 'عندك أصلاً') : tr('no_coins', 'العملة مش كفاية')));
    renderPanel(); refreshChip(); return;
  }
  if (t.dataset.prev) { showPreview(t.dataset.prev); return; }
  if (t.dataset.addrival) {
    const g = id => { const e2 = el.root.querySelector && el.root.querySelector('#' + id); return e2 ? e2.value : ''; };
    const r = addRival(g('eco-rival-name'), g('eco-rival-kills'), g('eco-rival-deaths'), g('eco-rival-acc'));
    toastMsg(r.ok ? tr('rival_added', 'اتضاف') : tr('rival_bad', 'اكتب الاسم والأرقام'));
    renderPanel(); return;
  }
  if (t.dataset.delrival) { removeRival(t.dataset.delrival); renderPanel(); return; }
  if (t.dataset.season) {
    const r = claimSeason(+t.dataset.season);
    if (r.ok) toastMsg(tr('claimed_toast', 'استلمت') + ' ' + n(r.coins));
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
    t.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#0b0b0beb;' +
      'border:1px solid #ffffff40;border-radius:14px;padding:8px 16px;color:#fff;font:600 14px Cairo,sans-serif;direction:rtl;display:none;z-index:48';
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
  const r0 = sum.row || {};
  const res = sum.win ? tr('you_won', 'فوز') : (sum.draw ? tr('draw', 'تعادل') : tr('you_lost', 'خسارة'));
  lines.push('<div class="res ' + (sum.win ? 'win' : 'lose') + '">' + res + '</div>');
  if (r0.kills != null) lines.push('<div class="sc">' + n(r0.kills) + ' ' + tr('kills', 'قتلات') + ' · ' + n(r0.deaths || 0) + ' ' + tr('deaths', 'موت') +
    (sum.rank > 0 ? ' · ' + tr('rank_n', 'ترتيب') + ' ' + n(sum.rank) : '') + '</div>');
  lines.push('<div class="big">+' + n(sum.xp) + ' ' + tr('xp', 'خبرة') + ' · +' + n(sum.coins) + ' ' + ICO.coin + '</div>');
  if (sum.rankUp) lines.push('<div class="l">' + tr('rank_up', 'طلعت رتبة') + ': ' + sum.rankUp + '</div>');
  for (const sk of (sum.skins || [])) lines.push('<div class="l">' + tr('new_skin', 'سكن جديد') + ': ' + sk.name + '</div>');
  if (sum.leftMoney) lines.push('<div class="l">' + tr('left_money', 'فلوس الماتش') + ': ' + n(sum.leftMoney) + ' → +' + n(sum.matchCoins || 0) + ' ' + ICO.coin + '</div>');
  if (sum.assists) lines.push('<div class="l">' + tr('assists', 'مساعدات') + ': ' + n(sum.assists) + '</div>');
  if (sum.firstWin) lines.push('<div class="l">' + tr('first_win', 'أول فوز النهاردة، بونص زيادة') + '</div>');
  if (sum.levels && sum.levels.length) lines.push('<div class="l">' + tr('level_up', 'طلعت مستوى') + ' ' + n(sum.level) + '</div>');
  if (sum.drop && sum.drop.item) lines.push('<div class="l">' + tr('box_drop', 'من الصندوق:') + ' ' + sum.drop.item.name +
    (sum.drop.dup ? ' (' + tr('dup', 'مكرر، اتحول عملة') + ')' : '') + '</div>');
  if (sum.missionsDone && sum.missionsDone.length) lines.push('<div class="l">' + tr('missions_done', 'مهام خلصت، استلمها من تاب المهام') + '</div>');
  lines.push('<div class="close" data-close="1">' + tr('tap_close', 'اضغط للإغلاق') + '</div>');
  el.sum.innerHTML = lines.join('');
  el.sum.classList.add('on');
  if (sumT) clearTimeout(sumT);
  sumT = setTimeout(hideSummary, 9000);   // ماتش ورا ماتش: المؤقت القديم مايقفلش الكارت الجديد
}
let sumT = 0;
function hideSummary() { if (el.sum) el.sum.classList.remove('on'); if (sumT) { clearTimeout(sumT); sumT = 0; } }

/* ============================== واجهة للاختبار ============================== */
export const __test = {
  CFG, blank, merge, dayKey, weekKey, xpForLevel, levelOf, xpInLevel,
  get profile() { return P; },
  setLooks(list) { LOOKS.list = Array.isArray(list) ? list : []; return LOOKS.list.length; },
  setModesState(v) { STATE_OVERRIDE = v || null; return STATE_OVERRIDE; },
  setNoShop, noShop,
  setCtx(c) { CTX = c || null; return CTX; },
  setProfile(p) { P = merge(blank(), p || {}); P.level = levelOf(P.xp); save(); return P; },
  reset() { P = blank(); save(); refreshChip(); return P; },
  recordMatch, live, resetLive: resetLiveImpl, tick, missionList, claimMission, dailyLogin, openBox,
  unlockItem, equipItem, owned, itemById, weaponClass,
  MATCH, M, teamPlan, startMatchEconomy, endMatchEconomy, buy, repeatLoadout, openBuy, hideBuy, weaponPrice, matchMoney,
  loadoutStrip, buyBody, cheapestPrice, ITEMS, WEAP,
};

/* ============================== تسجيل الوحدة ============================== */
register('economy', {
  init(ctx) {
    CTX = ctx || null;
    P = read();
    on('character:built', onCharacterBuilt);
    on('lobby_ready', lobbyReady);   // ٥٥٤: الرقصة في اللوبي
    on('match_start', () => { try { stopEmote(); } catch (e) {} });   // خرج من اللوبي = الرقصة تقف
    P.level = levelOf(P.xp);
    ensureMissions();
    ensureChallengeSkins();   // ملف قديم أو قتلات عدّت الحد قبل الميزة
    const d = dailyLogin();
    if (typeof document !== 'undefined') { injectCss(); refreshChip(); }
    if (d.newDay && !NO_SHOP) setTimeout(() => toastMsg(tr('daily_toast', 'مكافأة اليوم') + ': ' + n(d.coins) + ' (يوم ' + n(d.streak) + ')'), 1200);
    try {
      const g = (typeof globalThis !== 'undefined') ? globalThis : null;
      if (g) g.__ECO = {
        profile: () => JSON.parse(JSON.stringify(P)),
        open: openPanel, close: closePanel, summary: showSummary,
        buy, repeatLoadout, openBuy, hideBuy, money: matchMoney, startMatchEconomy, endMatchEconomy,
        missions: missionList, claim: claimMission,
        recordMatch, tick, resetLive,
        state: () => ({
          level: P.level, xp: P.xp, coins: P.coins, matches: P.stats.matches,
          history: P.history.length, missions: P.missions.daily.length + P.missions.weekly.length,
          boxes: P.boxes, c4: M.c4, live: { kills: live.kills, shots: live.shots, hits: live.hits, on: live.on },
        }),
        weaponClass,
        look: applyLook, lookSkin, emote: playEmote, emoteItem, setLook, pickVariantId,
        weaponLevel, vehiclePaint, chutePaint, applyBadge, ensureBadge, playEmoteOn, stopEmote, setLobbyModel, lobbyReady, openModelPreview, closeModelPreview,
        craftC4, C4RECIPE, c4: () => M.c4, noShop, NO_SHOP,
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
    if (emoteT && Date.now() > emoteT) {
      emoteT = 0;
      if (el.bub) el.bub.classList.remove('on');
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
  if (M.on) { contractTick('damage', dmg); if (d.head) { contractTick('headshots', 1); matchAdd(MATCH.head); } }
  const m = /^bot(\d+)$/.exec(String(d.target || ''));
  if (m) {
    const bi = +m[1];
    live.hitAt[bi] = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    live.dmgTo[bi] = (live.dmgTo[bi] || 0) + dmg;   // ضرر مسجّل عشان المساعدة تتحسب
  }
});
on(EV.PLAYER_HIT, d => {
  if (!M.on || M.armor <= 0) return;
  const P0 = CTX && CTX.P;
  if (P0 && P0.dead) return;            // الضربة القاتلة بتوصل بعد الموت، فالدرع مبيحييش حد
  const dmg = Number(d && d.damage) || 0;
  const absorb = Math.min(M.armor, Math.ceil(dmg * 0.5));
  if (absorb <= 0) return;
  M.armor -= absorb;
  if (P0) P0.hp = Math.min(100, (P0.hp || 0) + absorb);
  refreshChip();
});
on(EV.PLAYER_DEATH, () => {
  live.deaths += 1; live.flawless = false;
  if (M.on) { matchAdd(MATCH.death); refreshChip(); }
});
on(EV.MATCH_START, d => {
  if (d && d.respawn && M.on) openBuy('respawn');
});
// ٦٢٦: C4 بتتحط من شريط القنابل — grenades.js بينده placeC4 وبيطلق c4_placed.
// الشحنة اللي بتتحط بتتخصم من عدّاد الماتش، ومبتنزلش تحت الصفر.
on('c4_placed', d => {
  if (!M.on) return;
  if (d && d.team && d.team !== 'player') return;
  if (M.c4 > 0) M.c4 -= 1;
  refreshChip();
});

// الهبوط في الكلاسيك: الشيت المؤجّل بيتفتح هنا (الحدث من descent.js)
on('descent_land', () => {
  if (M.buyPending) { M.buyPending = 0; if (!arenaNoBuy()) openBuy('land'); }
});
