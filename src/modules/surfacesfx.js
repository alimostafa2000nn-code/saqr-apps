// surfacesfx.js — أصوات الخطوات حسب السطح (رمل / حجر / خرسانة / خشب / معدن).
// الصوت متولّد بـWebAudio جوه الوحدة، فمفيش اعتماد على ملفات خطوات ناقصة.
import { register, game, clamp } from '../shared.js';
import { surfaceAt } from './world.js';
import { isRunning } from './runstate.js';
import { getCtx, sfx as ASFX } from '../audio.js';

// بصمة كل سطح: نوع الفلتر، التردد، Q، مدة الضربة، نغمة جسم اختيارية.
// كل سطح له 3 تنويعات، والتنويع ما بيتكررش ورا بعضه.
const PROFILES = {
  sand:     { type: 'lowpass',  f: [700, 820, 940],     q: 0.7, dur: 0.16, tone: null,           gain: 0.55 },
  stone:    { type: 'bandpass', f: [1500, 1750, 2000],  q: 1.6, dur: 0.07, tone: [180, 0.05],    gain: 0.5 },
  concrete: { type: 'bandpass', f: [2300, 2600, 2900],  q: 1.1, dur: 0.05, tone: [140, 0.04],    gain: 0.5 },
  wood:     { type: 'bandpass', f: [420, 520, 620],     q: 3.0, dur: 0.09, tone: [95, 0.12],     gain: 0.6 },
  metal:    { type: 'highpass', f: [3200, 3700, 4200],  q: 5.0, dur: 0.12, tone: [1250, 0.10],   gain: 0.4 },
};
const ALIAS = { paving: 'stone', rock: 'stone', mud_brick: 'stone', dirt_road: 'sand', default: 'sand' };

// ٩٤٤ (طلب علي): بنشغّل عينات الخطوات الحقيقية من المكتبة بدل النويز المفلتر،
// وكل سطح بيلبس عائلة صوت: معدن/خشب/رمل/خرسانة/حجر.
const FAMILY = { sand: 'sand', stone: 'gravel', concrete: 'concrete', wood: 'wood', metal: 'metal' };
const FLOOR_FAMILY = { upper: 'wood', roof: 'concrete' };

// ٨٠٧ — صوت الخطوة جوه البيت بيفرق بين الدور الأرضي والدور اللي فوق والسطح.
// الأرضية بتاعة الدور الأرضي = بروفايل السطح الأصلي، والدور العلوي خشب/جص أجوف،
// والسطح حجر جاف. اللي بيسمع بيعرف يستنى فين.
const FLOOR_PROFILES = {
  upper: { type: 'bandpass', f: [360, 430, 500], q: 2.8, dur: 0.11, tone: [76, 0.17], gain: 0.52 },
  roof:  { type: 'bandpass', f: [1500, 1720, 1950], q: 1.4, dur: 0.06, tone: [150, 0.05], gain: 0.46 },
};

// الدور من ارتفاع اللاعب: ٠-١.٥ أرضي، ١.٥-٥ دور علوي/سلم، فوق ٥ سطح.
export function floorAt(P) {
  const y = (P && isFinite(P.y)) ? P.y : 0;
  return y > 5 ? 'roof' : (y > 1.5 ? 'upper' : 'ground');
}

let ac = null, noiseBuf = null, noiseCtx = null;
let lastX = null, lastZ = null, acc = 0;
let lastVariant = {};
let enabled = true;
const log = [];            // آخر الأصوات (للاختبار)
const LOG_MAX = 64;

/* ٩٤٩: جوّه مبنى ولا برّه — الدور العلوي = جوّه (سقف فوق دماغك)، الأرضي/السطح = برّه. */
export function placeAt(P) {
  try { return floorAt(P) === 'upper' ? 'indoor' : 'outdoor'; } catch (e) { return 'outdoor'; }
}

export function normalize(surface) {
  const s = String(surface || 'sand').toLowerCase();
  if (PROFILES[s]) return s;
  return ALIAS[s] || 'sand';
}

function ctxAudio() {
  // مشترك واحد بس (المدير، ١١:١١): مفيش AudioContext تاني — بنستخدم اللي audio.js فتحه،
  // فمافيش مشغل صوت تاني ولا noise buffer متكرر ولا تأخير بين الإقلاع وأول خطوة.
  const c = getCtx();
  if (!c) { ac = null; return null; }
  ac = c;
  if (noiseBuf && noiseCtx === c) return c;
  try {
    const n = Math.floor(c.sampleRate * 0.3);
    noiseBuf = c.createBuffer(1, n, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    noiseCtx = c;
  } catch (e) { noiseBuf = null; noiseCtx = null; }
  return c;
}

function pickVariant(surface) {
  const prev = lastVariant[surface];
  let v = Math.floor(Math.random() * 3);
  if (v === prev) v = (v + 1 + Math.floor(Math.random() * 2)) % 3;
  lastVariant[surface] = v;
  return v;
}

// يشغّل خطوة على السطح. بيرجع وصف الصوت (surface, variant) أو false لو ما اتشغلش.
export function step(surface, running = false, vol = 1, floor = 'ground') {
  if (!enabled) return false;
  const s = normalize(surface);
  const fl = FLOOR_PROFILES[floor] ? floor : 'ground';
  const p = fl === 'ground' ? PROFILES[s] : FLOOR_PROFILES[fl];
  const variant = pickVariant(s + '|' + fl);
  const rate = 1 + (Math.random() - 0.5) * 0.12 + (running ? 0.05 : 0) + (fl === 'upper' ? 0.04 : fl === 'roof' ? 0.08 : 0);
  const fam = fl === 'ground' ? (FAMILY[s] || 'sand') : FLOOR_FAMILY[fl];
  const desc = { surface: s, floor: fl, variant, fam, freq: Math.round(p.f[variant] * rate), run: !!running };
  log.push(desc); if (log.length > LOG_MAX) log.shift();
  // ٩٤٤: العينة الحقيقية الأول — بتمر على قناة fx والماستر، فكتم الصوت ومستوى الصوت بيأثروا عليها.
  try {
    if (ASFX && ASFX.step && ASFX.step(fam, !!running, { vol: clamp(vol, 0, 2) })) return desc;
  } catch (e) { /* fallback للنويز */ }
  const a = ctxAudio();
  if (!a) return desc;
  try {
    if (a.state === 'suspended') a.resume().catch(() => {});
    const t = a.currentTime, g = a.createGain(), f = a.createBiquadFilter(), src = a.createBufferSource();
    const peak = clamp(p.gain * vol * (running ? 1.2 : 1), 0, 1);
    src.buffer = noiseBuf; f.type = p.type; f.frequency.value = p.f[variant] * rate; f.Q.value = p.q;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur * (running ? 0.85 : 1));
    src.connect(f); f.connect(g); g.connect(a.destination);
    src.start(t); src.stop(t + p.dur + 0.05);
    if (p.tone) {
      const o = a.createOscillator(), og = a.createGain();
      o.frequency.value = p.tone[0] * rate; o.type = s === 'metal' ? 'triangle' : 'sine';
      og.gain.setValueAtTime(peak * 0.6, t); og.gain.exponentialRampToValueAtTime(0.0001, t + p.tone[1] + 0.03);
      o.connect(og); og.connect(a.destination); o.start(t); o.stop(t + p.tone[1] + 0.05);
    }
  } catch (e) { /* الصوت ما يكسرش اللعبة */ }
  return desc;
}

function groundMat() { return (game && (game.groundMat || (game.W && game.W.groundMat))) || 'sand'; }

function currentSurface(x, z) {
  try {
    const boxes = (game && game.boxes) || [];
    return surfaceAt(boxes, groundMat(), x, z);
  } catch (e) { return 'sand'; }
}

register('surfacesfx', {
  init() { lastX = lastZ = null; acc = 0; lastVariant = {}; },
  update(dt) {
    const P = game && game.P;
    if (!P || P.dead || !isFinite(P.x) || !isFinite(P.z)) { lastX = lastZ = null; return; }
    if (lastX === null) { lastX = P.x; lastZ = P.z; return; }
    const d = Math.hypot(P.x - lastX, P.z - lastZ);
    lastX = P.x; lastZ = P.z;
    if (d <= 0 || d > 5) return;                  // وقف أو انتقال مفاجئ (تيليبورت): ما نعدّش خطوات
    acc += d;
    const run = isRunning(P, game.keys);   // ٩٣٨: sprint/السرعة، مش Shift
    const stride = run ? 2.1 : 1.7;               // نفس طول الخطوة اللي في main.js
    if (acc >= stride) { acc = 0; step(currentSurface(P.x, P.z), run, 1, floorAt(P)); }
  },
});

try { if (typeof window !== 'undefined') window.__SURFACEFX = { step, normalize, floorAt, placeAt, log, PROFILES, FLOOR_PROFILES, FAMILY }; } catch (e) { /* ignore */ }
export const surfacesfx = { step, normalize, floorAt, setEnabled: v => { enabled = !!v; }, log, PROFILES, FLOOR_PROFILES };
export default surfacesfx;
