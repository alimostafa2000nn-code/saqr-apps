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
  voiceOn: true, botVoice: true, stepsOn: true, fxOn: true,
  planeAt: -1, chuteArmed: false, lastY: 0, lastLandT: 0,
  settingsAt: 0, lastCallout: new Map(), stats: { botShots: 0, whizz: 0, steps: 0, callouts: 0, engines: 0 },
};

const BOT_WPN = ['m416', 'akm', 'ump45', 'm762', 'scarl', 'm249', 's686', 'kar98k'];
function botWeapon(b, i) { return b.wpn || b.weapon || BOT_WPN[(i + (b.name ? b.name.length : 0)) % BOT_WPN.length]; }

function readSettings() {
  try {
    const raw = localStorage.getItem('maydan_settings_v1');
    if (!raw) return;
    const s = JSON.parse(raw) || {};
    const snd = s.sound || {};
    if (typeof snd.fx === 'boolean') S.fxOn = snd.fx;
    if (typeof snd.steps === 'boolean') S.stepsOn = snd.steps;
    if (typeof snd.ambient === 'boolean' && !snd.ambient) A.setBusVolume('amb', 0);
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
  const gain = gainFor(sp.dist, { ref: 5, max: 140 });
  const open = openness(game.boxes, b.m.position.x, b.m.position.z);
  A.sfx.fire(botWeapon(b, i), false, null, {
    pan: sp.pan * 0.9, lp: lpFor(sp.dist, sp.front), delay: delayFor(sp.dist),
    echo: open * 0.55, bus: 'fx',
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
    try {
      if (A.warmAll) {
        const pr = A.warmAll(A.WARM_MATCH || A.WARM_ALL || [], { concurrency: 4 });
        S.warmPromise = pr;
        // وعد جاهز للمهندس: await window.__AUDIO_READY قبل ما شاشة التحميل تقفل
        // (سطر واحد في main.js — دلوقتي التسخين مش متستنى، فاللعبة بتفتح والصوت لسه بيفك)
        try { window.__AUDIO_READY = pr; } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
    // تسخين الواجهة في وقت فراغ بعد ما الماتش يبدأ (أو بعد ٢٠ ثانية لو مفيش ماتش)
    const warmUiLater = () => {
      if (S.uiWarmed) return;
      S.uiWarmed = true;
      const go = () => { try { if (A.warmAll) A.warmAll(A.WARM_UI || [], { concurrency: 1 }); } catch (e) {} };
      if (typeof requestIdleCallback === 'function') requestIdleCallback(go, { timeout: 4000 });
      else setTimeout(go, 1200);
    };
    S.uiTimer = setTimeout(warmUiLater, 20000);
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
    S.ready = true;
  },
  update(dt, now) {
    S.t += dt;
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

export const __test = { spatial, gainFor, lpFor, delayFor, openness, zoneTick, botWeapon, S };
export default { spatial, gainFor, lpFor, delayFor, openness, zoneTick };
