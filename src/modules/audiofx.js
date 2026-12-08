// src/modules/audiofx.js — الصوت في المساحة: اتجاه، مسافة، صدى، وتحذيرات.
// -----------------------------------------------------------------------------
// وحدة مستقلة: register('audiofx', {init, update}) — مش بتعدّل أي ملف تاني.
// بتقرا من ctx: {scene, camera, P, boxes, renderer}  — وكلها اختياريّة.
// بتستعمل: audio.js (نفس الفريق) + سطح الأرض من world.js + قايمة البوتات من bots.js
//          (قراءة بس — مفيش أي تعديل على ملفات حد تاني).
//
// الاقتراحات اللي بتغطيها:
//   202 صوت ثلاثي الأبعاد (اتجاه + مسافة + خلف/قدام)
//   234 إطلاق من بعيد (مكتوم وبطيء بحساب سرعة الصوت)
//   235 صدى في الأماكن المفتوحة
//   236 صفير رصاصة بتعدي جنبك
//   240 صوت طيارة الأردروب
//   242 صوت المظلة / الهبوط
//   244 صوت الحقيبة مليانة
//   245 تنبيه قبل قفل الدايرة (٣٠ ثانية)
//   246 صوت الفوز والخسارة
//   148 صوت الحاجة النادرة
//   103 / 241 / 462 صوت الموتور بيتغير بالسرعة وبيتعالى مع القرب
//   528 البوت بيقول جملة لما يرصدك
//   596 كتم صوت البوتات بضغطة (مفتاح N أو __AUDIOFX.setBotVoice)
//   203 صفير/تصفيق كإشارة بين اللاعبين (بدون مايك، أوفلاين)
//   738 أسلحة الصندوق ليها صوت مميز (اتعملت في audio.js: sfx.fire)
//   807 صوت الخطوات جوه البيت بيفرق بين دور ودور (في surfacesfx.js)
//
// مش متعمل: 204 (فصل صوت اللعبة عن المايك) و208 (المايك مقفول افتراضيًا) — مفيش مايك في اللعبة
// خالص، فمفيش حاجة تتفصل. و238/239 (موسيقى) — الطلب ١٠٤ في REQS.md بيقول مفيش موسيقى.

import { register, game, on, EV, clamp } from '../shared.js';
import * as A from '../audio.js';
import { surfaceAt } from './world.js';
import { list as botList } from './bots.js';
import * as AF from './audio_free.js';

// ---------- حسابات المساحة (نقية — بتتختبر من غير صوت) ----------
// اتجاه الكاميرا في main.js: cam.rotation.set(pitch, yaw, 0, 'YXZ')
//   قدام = (-sin yaw, -cos yaw)   يمين = (cos yaw, -sin yaw)
export function spatial(sx, sz, px, pz, yaw) {
  const dx = sx - px, dz = sz - pz;
  const dist = Math.hypot(dx, dz);
  const inv = dist > 1e-4 ? 1 / dist : 0;
  const nx = dx * inv, nz = dz * inv;
  const rx = Math.cos(yaw), rz = -Math.sin(yaw);
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  const pan = clamp(nx * rx + nz * rz, -1, 1);      // +1 يمين، -1 شمال
  const front = nx * fx + nz * fz;                  // +1 قدام، -1 ورا
  return { dist, pan, front, nx, nz };
}

// مسافة -> علو: ١ عند ٤ متر، وبينزل لحد ٠ عند ١٤٠ متر (inverse-ish)
export function gainFor(dist, { ref = 4, max = 140 } = {}) {
  if (!(dist >= 0)) return 0;
  if (dist > max) return 0;
  const g = ref / (ref + Math.max(0, dist - ref));
  return clamp(g, 0, 1);
}

// مسافة + خلف -> فلتر: البعيد مكتوم، واللي ورا ظهرك مكتوم زيادة (ظل الراس)
export function lpFor(dist, front) {
  let lp = 20000;
  if (dist > 8) lp = 20000 * Math.pow(8 / dist, 0.85);   // 40م ~ 5200Hz، 120م ~ 2000Hz
  lp = Math.max(1100, Math.min(20000, lp));
  if (front < -0.2) lp *= 0.62;                          // ورا = أغمق
  return Math.round(lp);
}

// سرعة الصوت: التأخير بالثانية (344 م/ث)
export function delayFor(dist) { return clamp(dist / 344, 0, 0.6); }

// انفتاح المكان: ٠ جوه مبنى، ١ في الخلا. بيعتمد على عدد الصناديق حوالين النقطة.
export function openness(boxes, x, z, r = 22) {
  if (!Array.isArray(boxes) || !boxes.length) return 0.8;
  let n = 0;
  for (const b of boxes) {
    const dx = x - b.x, dz = z - b.z;
    if (dx * dx + dz * dz < r * r) n++;
  }
  return clamp(1 - n / 10, 0.05, 1);
}

// ---------- حالة ----------
const S = {
  ctx: null, t: 0, acc: 0, ready: false,
  botPrev: new Map(), vehPrev: new Map(), engines: [],
  zoneWarnAt: new Map(), lastZoneWarn: -1e9, warnedStage: -1,
  voiceOn: true, botVoice: true, stepsOn: true, fxOn: true, ambOn: true, warmStarted: false,
  planeAt: -1, chuteArmed: false, lastY: 0, lastLandT: 0,
  settingsAt: 0, lastCallout: new Map(), stats: { botShots: 0, whizz: 0, steps: 0, callouts: 0, engines: 0 },
};

const BOT_WPN = ['m416', 'akm', 'ump45', 'm762', 'scarl', 'm249', 's686', 'kar98k'];
function botWeapon(b, i) {
  // ٤٠٤ /assets/audio/weapons/[object Object].ogg: b.wpn عند bots.js:1029 أوبجكت سلاح مش id،
  // فكان المسار بيتبني من الأوبجكت نفسه. لازم نرجّع id نص دايمًا.
  // ٧٤٠: b.wpnId هو السلاح الحقيقي اللي البوت شايله (bots.js:580/451). قبل كده كنا بنقرا
  // b.wpn اللي بيفضل BOT_LOADOUT.mid (akm) — فكل بوت في الماتش كان بيضرب بصوت AKM.
  const real = typeof b.wpnId === 'string' ? b.wpnId : '';
  if (real) return real;
  const w = b.wpn || b.weapon;
  const id = typeof w === 'string' ? w : (w && typeof w.id === 'string' ? w.id : '');
  return id || BOT_WPN[(i + (b.name ? b.name.length : 0)) % BOT_WPN.length];
}

function readSettings() {
  try {
    const raw = localStorage.getItem('maydan_settings_v1');
    if (!raw) return;
    const s = JSON.parse(raw) || {};
    const snd = s.sound || {};
    if (typeof snd.fx === 'boolean') { S.fxOn = snd.fx; A.setBusVolume('fx', snd.fx ? 1 : 0); }
    if (typeof snd.steps === 'boolean') S.stepsOn = snd.steps;
    // ٥٥١: كان بيطفي الأجواء بس ومش بيرجّعها — لو اللاعب شغّلها تاني مفيش صوت
    if (typeof snd.ambient === 'boolean') { S.ambOn = snd.ambient; A.setBusVolume('amb', snd.ambient ? 1 : 0); }
    // ٥٥١: مستوى الصوت العام — لو سلايدر الصوت اتضاف في الإعدادات بيتقرا من هنا
    if (typeof snd.volume === 'number' && A.setMasterVolume) A.setMasterVolume(snd.volume);
  } catch (e) { /* إعدادات مش موجودة = كل حاجة شغالة */ }
}

function P() { return (game && game.P) || null; }
function cam() { return (game && game.camera) || null; }

// مكان اللاعب + اتجاه نظره
function listener() {
  const p = P();
  const c = cam();
  if (c && c.position) return { x: c.position.x, z: c.position.z, yaw: (p ? p.yaw : c.rotation.y) || 0 };
  if (p) return { x: p.x, z: p.z, yaw: p.yaw || 0 };
  return null;
}

// ---------- إطلاق البوتات: اتجاه + مسافة + صدى + صفير ----------
function botShot(b, i, L) {
  if (!S.fxOn) return;
  const sp = spatial(b.m.position.x, b.m.position.z, L.x, L.z, L.yaw);
  if (sp.dist > 140) return;
  /* ٩٠٤: الـgain كان بيتحسب وبيترمي — نيران البوتات ما كانتش بتنقص بالمسافة خالص،
     بوت على ١٣٠ متر كان زيه زي بوت على ٥ متر (بس مكتّم شوية بالـlow-pass). */
  const gain = gainFor(sp.dist, { ref: 5, max: 140 });
  const open = openness(game.boxes, b.m.position.x, b.m.position.z);
  A.sfx.fire(botWeapon(b, i), false, null, {
    pan: sp.pan * 0.9, lp: lpFor(sp.dist, sp.front), delay: delayFor(sp.dist),
    echo: open * 0.55, bus: 'fx', vol: gain,
    // ٩٤٧: مكاني — الصوت بيطلع من نقطة البوت في العالم (PannerNode + HRTF)
    at: { x: b.m.position.x, y: (b.m.position.y || 0) + 1.4, z: b.m.position.z },
  });
  S.stats.botShots++;
  // ٢٣٦: لو البوت بيضرب عليك، الرصاصة بتعدي جنبك — صفير + تأخير وصول الصوت
  const onMe = (b.target === 'P' || b.targetId === 'player' || b.state === 'engage' || b.state === 'attack');
  if (onMe && sp.dist < 55) {
    A.synth('whizz', { pan: sp.pan > 0 ? 0.75 : -0.75, delay: delayFor(sp.dist) * 0.5, vol: clamp(1 - sp.dist / 60, 0.25, 1) });
    S.stats.whizz++;
  }
}

// ---------- خطوات البوتات (٢٠٢): موقع + سطح ----------
function botSteps(L, now) {
  if (!S.stepsOn) return;
  const list = botList() || [];
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (!b || !b.alive || !b.m) { S.botPrev.delete(i); continue; }
    const x = b.m.position.x, z = b.m.position.z;
    const pv = S.botPrev.get(i);
    if (!pv) { S.botPrev.set(i, { x, z, acc: 0 }); continue; }
    const d = Math.hypot(x - pv.x, z - pv.z);
    pv.x = x; pv.z = z;
    if (d <= 0 || d > 6) { pv.acc = 0; continue; }
    pv.acc += d;
    if (pv.acc < 1.7) continue;
    pv.acc = 0;
    const sp = spatial(x, z, L.x, L.z, L.yaw);
    if (sp.dist > 38) continue;
    const surf = surfaceAt(game.boxes || [], 'sand', x, z);
    A.sfx.step(surf, d > 0.06, {
      // ٩٤٧: خطوة البوت من مكانه في العالم
      at: { x, y: 1.3, z },
      vol: gainFor(sp.dist, { ref: 3, max: 40 }) * 0.9,
      pan: sp.pan * 0.9, lp: lpFor(sp.dist, sp.front), delay: delayFor(sp.dist), bus: 'fx',
    });
    S.stats.steps++;
  }
}

// ---------- ٥٢٨: نداء البوت لما يرصدك ----------
const SPOT = { engage: 1, attack: 1, chase: 1, aim: 1, combat: 1 };
function botCallouts(L, now) {
  if (!S.botVoice) return;
  const list = botList() || [];
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (!b || !b.alive || !b.m) continue;
    if (!SPOT[b.state]) continue;
    const key = i;
    const last = S.lastCallout.get(key) || 0;
    if (now - last < 7000) continue;
    const sp = spatial(b.m.position.x, b.m.position.z, L.x, L.z, L.yaw);
    if (sp.dist > 55 || sp.dist < 2) continue;
    S.lastCallout.set(key, now);
    A.synth('callout', { pan: sp.pan * 0.9, vol: gainFor(sp.dist, { ref: 6, max: 55 }), delay: delayFor(sp.dist) });
    S.stats.callouts++;
  }
}

// ---------- ١٠٣ / ٢٤١ / ٤٦٢: محرّك العربيات ----------
function vehicles(L) {
  const V = (typeof window !== 'undefined') && window.__VEH;
  if (!V || !V.state) { stopEngines(); return; }
  let st = null;
  try { st = V.state(); } catch (e) { return; }
  if (!st || !Array.isArray(st.list)) { stopEngines(); return; }
  const near = [];
  for (const v of st.list) {
    const sp = spatial(v.x, v.z, L.x, L.z, L.yaw);
    if (sp.dist > 95) continue;
    near.push({ v, sp });
  }
  near.sort((a, b) => a.sp.dist - b.sp.dist);
  const use = near.slice(0, 3);
  while (S.engines.length < use.length) S.engines.push(A.engine());
  for (let i = 0; i < S.engines.length; i++) {
    const e = S.engines[i];
    if (!e) continue;
    if (i >= use.length) { e.set(0, 0, 0); continue; }
    const { v, sp } = use[i];
    const speed = clamp(Math.abs(v.speed || 0) / 16, 0, 1);
    // العربية بتبان من ~٦٠ متر، والمحرك لازم يتسمع قبلها (٤٦٢)
    const g = gainFor(sp.dist, { ref: 6, max: 95 }) * (0.35 + speed * 0.65);
    e.set(speed, g, sp.pan * 0.85);
  }
  S.stats.engines = use.length;
}
function stopEngines() { for (const e of S.engines) { if (e) e.set(0, 0, 0); } }

// ---------- ٢٤٥: تنبيه قبل قفل الدايرة ----------
// بيرجّع 'warn' لما يبقى فاضل ٣٠ ثانية (أو أقل) على الضيقة، مرة واحدة لكل مرحلة.
export function zoneTick(zone, stageWarned, nextInMs) {
  if (!zone || zone.shrinking) return null;
  if (typeof nextInMs !== 'number' || !isFinite(nextInMs)) return null;
  if (nextInMs <= 0 || nextInMs > 30000) return null;
  if (stageWarned === zone.stage) return null;
  return 'warn';
}

function zone(L) {
  const M = (typeof window !== 'undefined') && window.__MODES;
  if (!M || !M.state) return;
  let st = null;
  try { st = M.state(); } catch (e) { return; }
  const z = st && st.zone;
  if (!z) return;
  const act = zoneTick(z, S.warnedStage, z.nextIn);
  if (act === 'warn') {
    S.warnedStage = z.stage;
    A.synth('zone');
  }
  if (z.shrinking) S.warnedStage = z.stage;      // خلص التحذير، المرحلة الجديدة بتبدأ
}

// ---------- ٢٤٢: المظلة والهبوط ----------
function vertical(L) {
  const p = P();
  if (!p || typeof p.y !== 'number') return;
  const y = p.y;
  if (y > 1.4 && y < S.lastY) S.chuteArmed = true;        // بينزل من فوق
  if (S.chuteArmed && y <= 0.12) {
    S.chuteArmed = false;
    A.synth('chute');
    S.lastLandT = S.t;
  }
  S.lastY = y;
}

// ---------- الشبكة ----------
// ---------- ٥٥٣: أجواء الخريطة ----------
// (المدير) currentAmbience كان صفر قراءة، وكل الخرايط نفس الأجواء. عندنا ٣ ملفات
// أجواء في www/assets/free/audio: ريح صحرا · حشرات ليل · طيور نهار.
export function ambFor(id) {
  const s = String(id == null ? '' : id).toLowerCase();
  if (/night|dark|ليل|ظلام/.test(s)) return 'night';
  if (/desert|sand|dune|صحر|رمل/.test(s)) return 'wind';
  if (/city|urban|town|مدين|حضر/.test(s)) return 'day';
  return 'wind';                     // الافتراضي: اللعبة صحرا
}

// ---------- توصيل الأحداث اللي كانت بتتطلق ومحدش بيسمعها ----------
// (المدير، ١٢:٣٥) تدقيق التوصيلات لقى ٨٢ حدث بيتطلق ومفيش مستمع ليه، منهم ٦٥ في
// modes/vehicles/weapons/squad/loadingscreen/economy. audiofx كان مستمع لأربعة بس
// (MATCH_START · MATCH_END · LOOT_TAKE · SHOT). كل حدث هنا بياخد صوت واحد بس،
// ومفيش تكرار: cooldown لكل حدث + سقف أصوات متزامنة عشان الأداء على جهاز ضعيف.
// s = صوت متولّد من audio.js (synth) · f = ملف .ogg تحت www/assets/audio
export const LINKS = {
  // ---- modes.js (٢٥) ----
  zone_shrink:        { s: 'zone', cd: 3000 },
  zone_damage:        { f: 'impacts/impact_ground.ogg', v: 0.22, r: 0.8, cd: 900 },
  point_capture:      { f: 'ui/ui_confirm.ogg', v: 0.55, cd: 1500 },
  point_contested:    { f: 'ui/ui_deny.ogg', v: 0.40, cd: 2000 },
  point_under_attack: { f: 'ui/team_ping.ogg', v: 0.45, cd: 2500 },
  wave_spawn:         { s: 'callout', cd: 1500 },
  wave_cleared:       { f: 'ui/ui_confirm.ogg', v: 0.60, r: 1.12, cd: 1500 },
  teamkill:           { s: 'deny', cd: 800 },
  red_zone:           { s: 'zone', cd: 4000 },
  red_zone_end:       { f: 'ui/ui_back.ogg', v: 0.45, cd: 2000 },
  red_zone_hit:       { f: 'impacts/bullet_dirt.ogg', v: 0.35, cd: 700 },
  airdrop:            { s: 'plane', cd: 5000 },
  flare:              { s: 'whistle', cd: 1200 },
  crate_open:         { f: 'loot/crate_open.ogg', v: 0.65, cd: 400 },
  airdrop_taken:      { f: 'loot/crate_open.ogg', v: 0.55, r: 0.9, cd: 400 },
  round_end:          { f: 'ui/ui_menu_close.ogg', v: 0.55, cd: 3000 },
  bomb_planted:       { f: 'ui/ui_confirm.ogg', v: 0.50, r: 0.72, cd: 3000 },
  bomb_defused:       { s: 'rare', cd: 3000 },
  bomb_exploded:      { f: 'explosions/explosion_1.ogg', v: 0.85, cd: 3000 },
  flag_taken:         { f: 'ui/team_ping.ogg', v: 0.50, cd: 1200 },
  flag_scored:        { s: 'callout', cd: 1500 },
  cash_pickup:        { f: 'loot/crate_close.ogg', v: 0.30, r: 1.2, cd: 250 },
  airstrike_incoming: { s: 'plane', cd: 6000 },
  airstrike_hit:      { f: 'explosions/explosion_1.ogg', v: 0.70, r: 0.9, cd: 1500 },
  ladder_step:        { f: 'impacts/impact_ground.ogg', v: 0.14, r: 1.4, cd: 320 },
  flow_no_descent:    { f: 'ui/ui_deny.ogg', v: 0.35, cd: 2000 },
  gfx_change:         { f: 'ui/ui_click.ogg', v: 0.30, cd: 200 },
  // ---- vehicles.js (١٣) ----
  vehicle_bail:    { f: 'impacts/body_fall.ogg', v: 0.60, cd: 500 },
  vehicle_seat:    { f: 'ui/ui_click.ogg', v: 0.35, cd: 300 },
  vehicle_crash:   { f: 'impacts/body_fall.ogg', v: 0.70, r: 0.82, cd: 400, by: 'speed' },
  vehicle_flipped: { f: 'impacts/impact_ground.ogg', v: 0.60, r: 0.8, cd: 1200 },
  vehicle_hit_bot: { f: 'impacts/bullet_body_1.ogg', v: 0.45, cd: 250 },
  vehicle_kill:    { f: 'hitmarkers/kill_confirm.ogg', v: 0.60, cd: 400 },
  vehicle_damage:  { f: 'impacts/bullet_metal.ogg', v: 0.35, cd: 180 },
  vehicle_explode: { f: 'explosions/explosion_1.ogg', v: 0.90, cd: 1500 },
  vehicle_righted: { f: 'ui/ui_confirm.ogg', v: 0.40, cd: 800 },
  vehicle_refuel:  { f: 'ui/ui_slider.ogg', v: 0.35, cd: 600 },
  vehicle_mantle:  { f: 'impacts/impact_ground.ogg', v: 0.30, r: 1.2, cd: 500 },
  vehicle_tyre:    { f: 'impacts/bullet_dirt.ogg', v: 0.40, r: 1.1, cd: 400 },
  vehicle_board:   { f: 'ui/ui_click.ogg', v: 0.35, cd: 300 },
  // ---- weapons.js (٢) ----
  reload_start: { f: 'handling/mag_out_rifle.ogg', v: 0.55, cd: 300 },
  reload_end:   { f: 'handling/mag_in_rifle.ogg', v: 0.60, cd: 300 },
  // ---- squad.js (٨) ----
  squad_toast:       { f: 'ui/ui_click.ogg', v: 0.30, cd: 200 },
  squad_down:        { f: 'hitmarkers/hit_body.ogg', v: 0.55, r: 0.85, cd: 600 },
  squad_dead:        { f: 'ui/death_cue.ogg', v: 0.55, cd: 1500 },
  squad_revived:     { f: 'hitmarkers/revive.ogg', v: 0.60, cd: 800 },
  squad_bot_revived: { f: 'hitmarkers/revive.ogg', v: 0.45, r: 1.06, cd: 600 },
  squad_ping:        { f: 'ui/team_ping.ogg', v: 0.55, cd: 700 },
  squad_chat:        { f: 'ui/ui_tab.ogg', v: 0.35, cd: 400 },
  squad_balloon:     { f: 'ui/ui_menu_open.ogg', v: 0.45, cd: 800 },
  // ---- loadingscreen.js (٢) ----
  loadingscreen_open:  { f: 'ui/ui_menu_open.ogg', v: 0.45, cd: 600 },
  loadingscreen_close: { f: 'ui/ui_menu_close.ogg', v: 0.45, cd: 600 },
  // ---- economy.js (١٥) ----
  economy_level:     { s: 'rare', cd: 1200 },
  economy_season:    { f: 'ui/ui_tab.ogg', v: 0.40, cd: 600 },
  economy_claim:     { f: 'ui/ui_confirm.ogg', v: 0.55, cd: 500 },
  economy_daily:     { f: 'ui/ui_confirm.ogg', v: 0.50, r: 1.06, cd: 500 },
  economy_box:       { f: 'loot/crate_open.ogg', v: 0.60, cd: 400 },
  economy_buy:       { f: 'ui/ui_confirm.ogg', v: 0.55, cd: 400 },
  economy_equip:     { f: 'handling/equip_rifle.ogg', v: 0.50, cd: 400 },
  economy_wpnlevel:  { s: 'rare', cd: 1000 },
  economy_match:     { f: 'ui/ui_confirm.ogg', v: 0.50, cd: 500 },
  economy_buy_match: { f: 'ui/ui_confirm.ogg', v: 0.50, cd: 400 },
  economy_cover:     { f: 'ui/ui_back.ogg', v: 0.40, cd: 400 },
  economy_kill:      { f: 'hitmarkers/kill_confirm.ogg', v: 0.55, cd: 400 },
  economy_assist:    { f: 'hitmarkers/hit_body.ogg', v: 0.40, cd: 400 },
  economy_emote:     { f: 'ui/ui_click.ogg', v: 0.35, cd: 300 },
  // مش حدث عام: بيتنادى من مستمع EV.PLAYER_HIT
  player_pain:       { f: 'impacts/hit_arm.ogg', v: 0.4, cd: 220 },
  // مش حدث عام: بيتنادى من مستمع EV.PLAYER_HIT
  player_pain:       { f: 'impacts/hit_arm.ogg', v: 0.4, cd: 220 },
};

// سقف الأصوات: ١٤ صوت في آخر ٢٠٠ مللي — بعد كده بنسكت بدل ما نزحم الصوت.
export const LINK_MAX_VOICES = 14;
export const LINK_VOICE_WINDOW = 200;

const _linkAt = new Map();
const _linkVoices = [];
function linkNow() {
  try { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
  catch (e) { return Date.now(); }
}

// دالة نقية للاختبار: هل ينفع نطلع الصوت ده دلوقتي؟
export function linkAllows(name, now, state) {
  const L = LINKS[name];
  if (!L) return false;
  const st = state || { at: _linkAt, voices: _linkVoices };
  const cd = L.cd == null ? 120 : L.cd;
  const prev = st.at.get(name);
  if (prev != null && now - prev < cd) return false;
  while (st.voices.length && now - st.voices[0] > LINK_VOICE_WINDOW) st.voices.shift();
  if (st.voices.length >= LINK_MAX_VOICES) return false;
  st.at.set(name, now);
  st.voices.push(now);
  return true;
}

function linkFire(name, d) {
  const L = LINKS[name];
  if (!L) return false;
  try {
    if (L.s) return !!A.synth(L.s);
    let vol = L.v == null ? 0.5 : L.v;
    // ٥٤٣: شدة الصوت على حسب السرعة في الخبطات
    if (L.by === 'speed' && d && typeof d.speed === 'number') {
      vol *= clamp(d.speed / 34, 0.3, 1);
    }
    /* ٩٤٧: لو الحدث جاي بموقع (انفجار/قنبلة/عربية)، الصوت بيطلع من نقطته في العالم. */
    let at = null;
    if (d) {
      if (d.at && isFinite(d.at.x)) at = { x: d.at.x, y: d.at.y || 1.2, z: d.at.z };
      else if (isFinite(d.x) && isFinite(d.z)) at = { x: d.x, y: isFinite(d.y) ? d.y : 1.2, z: d.z };
    }
    return !!A.play(L.f, { vol, rate: L.r || 1, bus: 'ui', at });
  } catch (e) { return false; }
}

export function wireGameEvents() {
  const names = Object.keys(LINKS);
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    on(name, d => {
      if (!S.ready) return;
      if (!linkAllows(name, linkNow())) return;
      linkFire(name, d);
    });
  }
  return names.length;
}

register('audiofx', {
  init(ctx) {
    S.ctx = ctx || null;
    S.botPrev.clear(); S.vehPrev.clear(); S.lastCallout.clear();
    S.warnedStage = -1; S.chuteArmed = false;
    readSettings();
    // ٥٦٩ (تسخين الشيدر — للصوت): كل الأصوات بتتفك في init قبل أول ماتش، على دفعات.
    // بعد كده play() مش بتعمل fetch خالص؛ الناقص بيتسجل في __MISSING_AUDIO ويسكت.
    // (المدير، ١١:١١): أصوات الماتش بس في التسخين — ٢٤٣ ملف. الواجهة (١٠ ملفات) بتتسخّن
    // بعد بداية الماتش في وقت فراغ، عشان أول ثانية لعب تبقى أخف على جهاز ضعيف.
    // ٥٥٤ (المدير، ١٢:٥١): الصوت ميمنعش اللعب أبدًا. التسخين بيبدأ بعد أول وقت فراغ،
    // مش أثناء التحميل — عشان على تليفون ضعيف فك ٢٤٣ ملف ميقفلش الخيط الرئيسي.
    // مفيش أي حاجة بتستنى S.warmPromise؛ اللعبة بتفتح والصوت بيلحق نفسه.
    const startWarm = () => {
    // مفتاح تشخيص: window.__AUDIO_NO_WARM = true بيقفل التسخين — للاختبار بس
    if (typeof window !== 'undefined' && window.__AUDIO_NO_WARM) return;
    try {
      if (A.warmAll && !S.warmStarted) {
        S.warmStarted = true;
        const pr = A.warmAll(A.WARM_MATCH || A.WARM_ALL || [], { concurrency: 4 });
        S.warmPromise = pr;
        // وعد جاهز للمهندس: await window.__AUDIO_READY قبل ما شاشة التحميل تقفل
        // (سطر واحد في main.js — دلوقتي التسخين مش متستنى، فاللعبة بتفتح والصوت لسه بيفك)
        try { window.__AUDIO_READY = pr; } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
    };
    try {
      if (typeof requestIdleCallback === 'function') requestIdleCallback(startWarm, { timeout: 3000 });
      else setTimeout(startWarm, 1200);
    } catch (e) { setTimeout(startWarm, 1200); }
    // تسخين الواجهة في وقت فراغ بعد ما الماتش يبدأ (أو بعد ٢٠ ثانية لو مفيش ماتش)
    const warmUiLater = () => {
      if (S.uiWarmed) return;
      S.uiWarmed = true;
      const go = () => { try { if (A.warmAll) A.warmAll(A.WARM_UI || [], { concurrency: 1 }); } catch (e) {} };
      if (typeof requestIdleCallback === 'function') requestIdleCallback(go, { timeout: 4000 });
      else setTimeout(go, 1200);
    };
    S.uiTimer = setTimeout(warmUiLater, 20000);
    // ٥٥٣: أجواء الخريطة — بتتبدل مع الخريطة، وبتقف بنهاية الماتش
    on(EV.MAP_LOADED, d => {
      if (!S.ambOn) return;
      try { AF.ambience(ambFor(d && d.id), { volume: 0.30 }); } catch (e) { /* ignore */ }
    });
    on(EV.MATCH_END, () => {
      try { AF.stopAmbience(900); } catch (e) { /* ignore */ }
      // ٥٥٥: الصوت كان بيكمل بعد نهاية الماتش. بنسيب نغمة الفوز/الخسارة تخلص
      // (٢.٦ ثانية) وبعدها بنقطع كل حاجة — مش فورًا عشان منقطعش النغمة نفسها.
      setTimeout(() => { try { A.stopAll(0.25); } catch (e) { /* ignore */ } }, 2600);
    });
    // ٢٤٠: طيارة عند بداية الماتش
    on(EV.MATCH_START, () => {
      setTimeout(warmUiLater, 3000);
      if (S.t - S.planeAt < 5) return;
      S.planeAt = S.t;
      A.synth('plane');
    });
    // ٢٤٦: نغمة نهاية الماتش
    on(EV.MATCH_END, r => {
      const win = r && !r.draw && r.winner === 0;
      A.synth(win ? 'win' : 'lose');
    });
    // ١٤٨: الحاجة النادرة
    on(EV.LOOT_TAKE, d => {
      const rare = d && (d.rarity >= 3 || d.tier === 'epic' || d.rare);
      if (rare) A.synth('rare');
    });
    // ٥٥٢: صوت الألم لما اللاعب يتضرب (audio_free.js:251 pain كان صفر نداء)
    on(EV.PLAYER_HIT, d => {
      if (!S.fxOn) return;
      const dmg = (d && typeof d.damage === 'number') ? d.damage : 10;
      if (!linkAllows('player_pain', linkNow())) return;
      A.play(dmg >= 35 ? 'impacts/hit_leg.ogg' : 'impacts/hit_arm.ogg', {
        vol: clamp(0.30 + dmg / 120, 0.3, 0.8), rate: 0.92 + Math.random() * 0.1, bus: 'fx',
      });
      if (dmg >= 45) A.synth('deny');
    });
    // ٢٣٥: صدى لإطلاق اللاعب نفسه (الصوت الأساسي بيتشغل من main.js)
    on(EV.SHOT, d => {
      if (!S.fxOn || !d) return;
      const p = P(); if (!p) return;
      const open = openness(game.boxes, p.x, p.z);
      if (open < 0.35) return;
      const w = d.weapon || 'm416';
      A.play('weapons/' + (w === 'awm' ? 'awm' : w) + '.ogg', {
        vol: 0.16 * open, rate: 0.94, delay: 0.19, lp: 1600, echo: 0.25, bus: 'fx',
      });
    });
    // ٥٩٦: كتم صوت البوتات بضغطة
    try {
      window.addEventListener('keydown', e => {
        if (e.code === 'KeyN') { setBotVoice(!S.botVoice); }
        if (e.code === 'KeyV') { A.synth('whistle'); }        // ٢٠٣ إشارة
        if (e.code === 'KeyB') { A.synth('clap'); }
      });
    } catch (e) { /* ignore */ }
    // توصيل الأحداث اللي كانت بتتطلق ومحدش بيسمعها
    try { wireGameEvents(); } catch (e) { /* ignore */ }
    S.ready = true;
  },
  update(dt, now) {
    S.t += dt;
    /* ٩٤٧: المستمع بيتحرك مع الكاميرا كل فريم — من غيره المكاني بيبقى ثابت عند نقطة الصفر. */
    try {
      const c = cam();
      if (c && c.position) {
        const pp = (game && game.P) || {};
        const yaw = (pp.yaw != null ? pp.yaw : c.rotation.y) || 0;
        const pitch = c.rotation.x || 0;
        A.setListener({ x: c.position.x, y: c.position.y, z: c.position.z },
          { x: -Math.sin(yaw) * Math.cos(pitch), y: Math.sin(pitch), z: -Math.cos(yaw) * Math.cos(pitch) },
          { x: 0, y: 1, z: 0 });
      }
    } catch (e) { /* ignore */ }
    /* ٩٤٩: الطبقة المحيطية بتتغير حسب المكان (جوّه/برّه) — مرة واحدة عند التغيير */
    try {
      if (typeof window !== 'undefined' && window.__SURFACEFX && window.__SURFACEFX.placeAt) {
        A.ambientPlace(window.__SURFACEFX.placeAt(P()));
      }
    } catch (e) { /* ignore */ }
    if (!S.ready) return;
    if (now - S.settingsAt > 1500) { S.settingsAt = now; readSettings(); }
    if (S.t - S.acc < 0.1) return;            // ١٠ هرتز كفاية للأصوات
    S.acc = S.t;
    const L = listener();
    if (!L) return;
    try { botSteps(L, S.t * 1000); } catch (e) { /* ignore */ }
    try { botShots2(L); } catch (e) { /* ignore */ }
    try { botCallouts(L, S.t * 1000); } catch (e) { /* ignore */ }
    try { vehicles(L); } catch (e) { /* ignore */ }
    try { zone(L); } catch (e) { /* ignore */ }
    try { vertical(L); } catch (e) { /* ignore */ }
  },
});

// إطلاق البوتات: بنقارن عدّاد الطلقات لكل بوت (bots.js بيزوّد b.shots مع كل طلقة)
function botShots2(L) {
  const list = botList() || [];
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (!b) continue;
    const prev = S.botPrevShots || (S.botPrevShots = new Map());
    const last = prev.get(i) || 0;
    const shots = b.shots || 0;
    prev.set(i, shots);
    if (shots > last && b.m && b.alive) botShot(b, i, L);
  }
}

export function setBotVoice(v) {
  S.botVoice = !!v;
  A.setBusVolume('voice', S.botVoice ? 1 : 0);
  return S.botVoice;
}
export function isBotVoice() { return S.botVoice; }

window.__AUDIOFX = {
  state: () => ({
    botShots: S.stats.botShots, whizz: S.stats.whizz, steps: S.stats.steps,
    callouts: S.stats.callouts, engines: S.stats.engines,
    botVoice: S.botVoice, echo: A.getEcho(), buses: { fx: A.busVolume('fx'), ui: A.busVolume('ui'), voice: A.busVolume('voice'), amb: A.busVolume('amb') },
    ctx: !!A.getCtx(),
    warm: (typeof A.WARM_STAT !== 'undefined') ? {
      total: A.WARM_STAT.total, done: A.WARM_STAT.done, ok: A.WARM_STAT.ok,
      failed: A.WARM_STAT.failed, mb: +(A.WARM_STAT.bytes / 1048576).toFixed(1),
      ms: A.WARM_STAT.ms, finished: A.WARM_STAT.finished,
    } : null,
    ready: A.readyCount ? A.readyCount() : 0,
    missing: A.missing ? A.missing() : [],
  }),
  spatial: (sx, sz, px, pz, yaw) => spatial(sx, sz, px, pz, yaw),
  gainFor, lpFor, delayFor, openness,
  setEcho: v => A.setEcho(v),
  setBotVoice,
  whistle: () => A.synth('whistle'),
  deny: () => A.synth('deny'),
  rare: () => A.synth('rare'),
  plane: () => A.synth('plane'),
  chute: () => A.synth('chute'),
  zone: () => A.synth('zone'),
  win: () => A.synth('win'),
  lose: () => A.synth('lose'),
};

export const __test = { spatial, gainFor, lpFor, delayFor, openness, zoneTick, botWeapon, LINKS, linkAllows, linkFire, ambFor, S };
export default { spatial, gainFor, lpFor, delayFor, openness, zoneTick };
