// audio.js — كل أصوات حرب صقر من ملفات محلية (assets/audio). مفيش أي طلب نت.
//
// زيادة على النسخة الأولى (كلها متوافقة للخلف — main.js بينادي نفس الأسماء):
//   • buses: fx / ui / voice / amb / music — كل قناة ليها gain لوحدها (٢٠٤، ٢٤٧، ٥٩٦).
//   • play(p,{lp,pan,delay,echo,bus}) — playF: بان وفلاتر وتأخير وصدى (٢٠٢، ٢٣٤، ٢٣٥، ٢٣٦، ٨٠٧).
//   • echo: شبكة تأخير واحدة بتتغذى من fx، والوحدة audiofx بتحدد شدتها حسب انفتاح المكان (٢٣٥).
//   • synth(): أصوات متولّدة — صفير الرصاصة، رفض الحقيبة، نغمة الحاجة النادرة، الفوز، تحذير الدايرة،
//     الطيارة، المظلة، صفير الإشارة، نداء البوت، ومحرّك العربية (١٠٣، ٢٤١، ٤٦٢، ٢٤٤، ١٤٨، ٢٤٦، ٢٤٥، ٢٤٠، ٢٤٢، ٢٠٣، ٥٢٨، ٧٣٨).
//   • engine(): محرّك بطبقات (رعشة + هارمونيك + سحب هوا) بيتغير بالسرعة والمسافة.
//
// مفيش موسيقى: البند ١٠٤ في REQS.md (طلب علي) "مفيش موسيقى في اللعبة خالص". اقتراح ٢٣٨/٢٣٩
// بيتعارضوا مع الطلب ده، فمتسابين للتقرير ومش متعملين هنا.
const BASE = 'assets/audio/';
// ٩٤٤: بعض الأصول (صوت الباب) موجودة في assets/free/audio بس. 'free:door_open.ogg'
// بيتحوّل للمسار ده، عشان play() تفضل شغالة على نفس الجدول والتسخين.
const FREE_BASE = 'assets/free/audio/';
import { PACKS, packOf } from './audio-packs.js';

function resolvePath(p) { return String(p).indexOf('free:') === 0 ? FREE_BASE + String(p).slice(5) : BASE + p; }

// ---------- سجل أخطاء الصوت (بيظهر في __AUDIO_DIAG) ----------
const ERRORS = [];
function logErr(where, e) {
  const msg = String((e && e.message) || e || '');
  try { ERRORS.push({ at: Date.now(), where, msg }); if (ERRORS.length > 40) ERRORS.shift(); } catch (_) {}
  try { (window.__ERRORS = window.__ERRORS || []).push({ at: Date.now(), where: 'audio:' + where, msg }); } catch (_) {}
  try { console.warn('[audio]', where, msg); } catch (_) {}
}
let ctx = null, master = null, muted = false;
const cache = new Map();
let BUS = null, ECHO = null, NOISE = null;

const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);

export function initAudio() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { ctx = new AC(); } catch (e) { return null; }
  master = ctx.createGain(); master.gain.value = 0.85; master.connect(ctx.destination);
  const mk = v => { const g = ctx.createGain(); g.gain.value = v; g.connect(master); return g; };
  BUS = { fx: mk(1), ui: mk(0.9), voice: mk(1), amb: mk(0.8), music: mk(0.0) };
  // شبكة الصدى: مدخل -> تأخير -> تغذية راجعة -> wet على قناة fx
  const din = ctx.createGain(); din.gain.value = 0;
  const dl = ctx.createDelay(0.7); dl.delayTime.value = 0.21;
  const fb = ctx.createGain(); fb.gain.value = 0.34;
  const wet = ctx.createGain(); wet.gain.value = 0.5;
  din.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(BUS.fx);
  ECHO = { in: din, delay: dl, fb, wet };
  try { ctx.addEventListener('statechange', () => { if (ctx.state === 'running') flushPending(); }); } catch (e) { /* ignore */ }
  armResume();
  // التسخين بيبدأ من هنا لوحده — مش مستني أي وحدة تانية تناديه.
  // (لو audiofx مش متستورد في البيلد، الصوت كان بيبقى صامت تماماً؛ ده اللي بيمنع التكرار)
  try { startWarm(); } catch (e) { logErr('startWarm', e); }
  /* ٩٥١: أصوات الواجهة (حزمة واحدة ٩٣ كيلو) بتتحمّل قبل الماتش — مش جوّه اللعب. */
  try { preload(WARM_UI); } catch (e) { /* ignore */ }
  /* ٩٥١: حزمة free بتتحمّل بدري كمان — أصوات audio_free كانت ١٥٦ طلب في الماتش. */
  try { preloadFreePack(); } catch (e) { /* ignore */ }
  return ctx;
}

// محاولة فك القفل على كل لمسة/ضغطة لحد ما الحالة تبقى running — مش مرة واحدة بس.
let armed = false, resumeTimer = null;
function armResume() {
  if (armed) return;
  armed = true;
  const tryIt = () => {
    // لو السياق لسه مااتعملش (يعني أول لمسة حصلت قبل ما main.js يربط مستمعيه)،
    // بنعمله هنا — إحنا جوه اللمسة نفسها، فالسياق بيبدأ running مش suspended.
    if (!ctx) { try { initAudio(); } catch (e) { logErr('initInGesture', e); } }
    if (!ctx) return;
    if (ctx.state === 'running') { flushPending(); try { ambientStart(); } catch (e) { } if (resumeTimer) { clearInterval(resumeTimer); resumeTimer = null; } return; }
    try {
      const pr = ctx.resume();
      if (pr && pr.catch) pr.catch(e => logErr('resume', e));
    } catch (e) { logErr('resume', e); }
  };
  try {
    const evs = ['pointerdown', 'touchstart', 'touchend', 'mousedown', 'click', 'keydown'];
    for (const ev of evs) window.addEventListener(ev, tryIt, { passive: true, capture: true });
    document.addEventListener('visibilitychange', tryIt);
    /* ٩٤١: تطبيق الأندرويد بيبعت 'maydan_resume' من onResume (MainActivity)، ومحدش كان سامعه
       في الصوت — يعني لو الصوت اتوقف والتطبيق رجع، اللعبة تفضل صامتة لحد ما اللاعب يلمس. */
    window.addEventListener('maydan_resume', tryIt);
    window.addEventListener('pageshow', tryIt);
    window.addEventListener('focus', tryIt);
    resumeTimer = setInterval(tryIt, 1500);
  } catch (e) { logErr('armResume', e); }
}
export function resumeAudio() { if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {}); }
let masterVol = 1;
export function setMuted(m) { muted = !!m; if (master) master.gain.value = m ? 0 : 0.85; }
// ٥٥١: مستوى الصوت العام — المسار الوحيد الصح لسلايدر الصوت.
// settings.js عنده توغلات (on/fx/steps/ambient) بس مفيش سلايدر؛ لو اتضاف:
//   setSetting('sound.volume', v)  +  A.setMasterVolume(v)  في نفس المكان.
export function setMasterVolume(v) {
  const g = clamp01(v);
  masterVol = g;
  if (master) master.gain.value = muted ? 0 : g * 0.85;
  return g;
}
export function getMasterVolume() { return masterVol; }
export function isMuted() { return muted; }
export function getCtx() { return initAudio(); }
export function buses() { initAudio(); return BUS; }
export function setBusVolume(name, v) { if (!initAudio() || !BUS[name]) return false; BUS[name].gain.value = clamp01(v); return true; }
export function busVolume(name) { return BUS && BUS[name] ? BUS[name].gain.value : 1; }
export function setEcho(v) { if (!initAudio() || !ECHO) return false; ECHO.in.gain.value = clamp01(v); return true; }
export function getEcho() { return ECHO ? ECHO.in.gain.value : 0; }
export function setEchoTime(s) { if (!ECHO) return false; ECHO.delay.delayTime.value = Math.max(0.02, Math.min(0.69, s)); return true; }

// ---------- التحميل والتسخين ----------
// قاعدة (المدير، ١١:٠٦): play() ممنوع تعمل fetch وقت التشغيل. الملف لازم يكون متحمّل قبل الماتش،
// والناقص يتسجل في __MISSING_AUDIO ويسكت — الصوت الناقص أرحم من تجميد.
// ٥٥٥: المصادر الشغالة — عشان نقدر نوقف كل الصوت بنهاية الماتش.
// (audio_free.js:384 stopAll كان صفر نداء، وaudio.js مفيهاش stopAll أصلاً)
const ACTIVE = new Set();
export function stopAll(fade = 0.12) {
  if (!ctx) return false;
  PENDING.length = 0;
  const now = ctx.currentTime;
  let n = 0;
  for (const s of ACTIVE) {
    try { s.stop(now + Math.max(0, fade)); n++; } catch (e) { /* اتوقف قبل كده */ }
  }
  ACTIVE.clear();
  return n > 0;
}
export function activeCount() { return ACTIVE.size; }

export const READY = new Map();      // الاسم -> AudioBuffer جاهز (ساعة التشغيل بتقرا منه بس)
const MISSING = [];
function noteMissing(p) {
  if (MISSING.indexOf(p) >= 0) return;
  MISSING.push(p);
  try { (window.__MISSING_AUDIO = window.__MISSING_AUDIO || []).push(p); } catch (e) { /* ignore */ }
}
export function missing() { return MISSING.slice(); }
export function isReady(p) { return READY.has(p); }
export function readyCount() { return READY.size; }

// كل الأصوات أحادية (mono) بعد الفك: أصوات المؤثرات مالهاش داعي ستيريو، والستيريو بياخد
// ضعف الرام. البانينج في المشغل بيشتغل على المونو زي ما هو (أحسن كمان).
function toMono(buf) {
  if (!buf || buf.numberOfChannels < 2) return buf;
  try {
    const n = buf.numberOfChannels, len = buf.length;
    const out = ctx.createBuffer(1, len, buf.sampleRate);
    const o = out.getChannelData(0);
    for (let c = 0; c < n; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) o[i] += d[i] / n;
    }
    return out;
  } catch (e) { return buf; }
}

/* ٩٥١: الحزم — كل مجموعة أصوات في ملف واحد، والفهرس جوّه الباندل (مفيش طلب زيادة).
   كل حزمة = طلب شبكة واحد بدل عشرات؛ البايتات بتتقطّع محليًا وكل ملف بيتفك لوحده. */
const PACKBUF = new Map(), PACKPR = new Map();
let PACK_REQ = 0;
export function packStats() {
  return { requests: PACK_REQ, loaded: [...PACKBUF.keys()], bytes: [...PACKBUF.values()].reduce((n, b) => n + b.length, 0) };
}
function ensurePack(g) {
  /* ٩٥١: مفتاح للمقارنة/الطوارئ — __AUDIO_NO_PACKS بيرجّع التحميل القديم (ملف ملف) */
  try { if (typeof window !== 'undefined' && window.__AUDIO_NO_PACKS) return Promise.resolve(null); } catch (e) { /* ignore */ }
  if (PACKBUF.has(g)) return Promise.resolve(PACKBUF.get(g));
  if (PACKPR.has(g)) return PACKPR.get(g);
  const P = PACKS[g];
  if (!P) return Promise.resolve(null);
  PACK_REQ++;
  const pr = fetch(resolvePath(P.url.replace(/^assets\/audio\//, '')))
    .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(0)))
    .then(b => { const u = new Uint8Array(b); PACKBUF.set(g, u); return u; })
    .catch(e => { logErr('pack:' + g, e); return null; });
  PACKPR.set(g, pr);
  return pr;
}
/* ٩٥١: بدل ما كل ملف free يبقى طلب شبكة لوحده (audio_free بيعمل new Audio لكل صوت)،
   بنقطّع الملف من الحزمة وندّي المتصفح blob URL محلي — نفس التشغيل، صفر طلبات. */
const BLOBURL = new Map();
export function packBlobUrl(key) {
  const g = packOf(key);
  if (!g) return null;
  const u = PACKBUF.get(g);
  if (!u) { ensurePack(g); return null; }
  if (BLOBURL.has(key)) return BLOBURL.get(key);
  try {
    const e = PACKS[g].files[key];
    if (!e) return null;
    const blob = new Blob([u.slice(e[0], e[0] + e[1])], { type: 'audio/ogg' });
    const bu = URL.createObjectURL(blob);
    BLOBURL.set(key, bu);
    return bu;
  } catch (err) { return null; }
}
export function preloadFreePack() { return ensurePack('free'); }

function decodeSlice(u, g, p) {
  const e = PACKS[g].files[p];
  if (!e) return Promise.reject(0);
  const slice = u.slice(e[0], e[0] + e[1]);
  return new Promise((res, rej) => ctx.decodeAudioData(slice.buffer, res, rej));
}
function fetchOne(p) {
  return fetch(resolvePath(p))
    .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(0)))
    .then(b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)));
}

function load(p) {
  if (!ctx) return Promise.resolve(null);
  if (cache.has(p)) return cache.get(p);
  const g = packOf(p);
  const pr = (g ? ensurePack(g).then(u => (u ? decodeSlice(u, g, p) : Promise.reject(0))) : Promise.reject(0))
    .catch(() => fetchOne(p))          // شبكة أمان: أي ملف مش في حزمة (أو حزمة فشلت) بيتحمّل لوحده
    .then(buf => { buf = toMono(buf); if (buf) READY.set(p, buf); return buf; })
    .catch(() => null);
  cache.set(p, pr);
  return pr;
}
export function preload(list) { if (!initAudio()) return; for (const p of list) load(p); }

// التسخين: بيفك ضغط كل الأصوات على دفعات (concurrency) عشان مفيش تجميد في أول طلقة.
export const WARM_STAT = { total: 0, done: 0, ok: 0, failed: 0, bytes: 0, ms: 0, finished: false };
export function warmAll(list, { concurrency = 4, onProgress } = {}) {
  if (!initAudio()) return Promise.resolve(WARM_STAT);
  const now = () => (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  const t0 = now();
  const files = (list || []).filter(Boolean);
  WARM_STAT.total = files.length; WARM_STAT.done = 0; WARM_STAT.ok = 0; WARM_STAT.failed = 0;
  WARM_STAT.bytes = 0; WARM_STAT.ms = 0; WARM_STAT.finished = false;
  let i = 0;
  const worker = () => new Promise(res => {
    const next = () => {
      if (i >= files.length) return res();
      const p = files[i++];
      load(p).then(buf => {
        WARM_STAT.done++;
        if (buf) { WARM_STAT.ok++; WARM_STAT.bytes += buf.length * 4 * (buf.numberOfChannels || 1); }
        else WARM_STAT.failed++;
        if (onProgress) { try { onProgress(WARM_STAT); } catch (e) { /* ignore */ } }
        next();
      });
    };
    next();
  });
  const n = Math.max(1, Math.min(concurrency | 0 || 4, files.length || 1));
  return Promise.all(Array.from({ length: n }, worker)).then(() => {
    WARM_STAT.ms = Math.round(now() - t0);
    WARM_STAT.finished = true;
    try { window.__AUDIO_WARM = WARM_STAT; } catch (e) { /* ignore */ }
    return WARM_STAT;
  });
}

// ---------- شبكة أمان التحميل ----------
let fbInflight = 0, fbTotal = 0;
const FB_MAX_INFLIGHT = 2, FB_MAX_TOTAL = 40;
function fallbackLoad(p, opts) {
  if (fbTotal >= FB_MAX_TOTAL || fbInflight >= FB_MAX_INFLIGHT) return false;
  if (cache.has(p) && READY.has(p)) return false;
  fbTotal++; fbInflight++;
  load(p).then(buf => {
    fbInflight--;
    if (buf) { try { play(p, opts); } catch (e) { logErr('fallbackPlay', e); } }
  }).catch(e => { fbInflight--; logErr('fallbackLoad', e); });
  return true;
}

// التسخين بيبدأ مرة واحدة بس، سواء من هنا أو من audiofx
let warmStarted = false;
export function startWarm(list) {
  if (warmStarted || !ctx) return false;
  try { if (typeof window !== 'undefined' && window.__AUDIO_NO_AUTOWARM) return false; } catch (e) { /* ignore */ }
  warmStarted = true;
  warmAll(list || WARM_MATCH, { concurrency: 3 });
  return true;
}

// ---------- تشخيص ----------
export function diag() {
  return {
    proto: (typeof location !== 'undefined' ? location.protocol : '?'),
    base: BASE,
    ctx: ctx ? ctx.state : 'none',
    sampleRate: ctx ? ctx.sampleRate : null,
    time: ctx ? +ctx.currentTime.toFixed(2) : null,
    muted: !!muted,
    ready: READY.size,
    warm: { total: WARM_STAT.total, ok: WARM_STAT.ok, failed: WARM_STAT.failed, finished: WARM_STAT.finished, ms: WARM_STAT.ms },
    missing: MISSING.slice(0, 12),
    packs: packStats(),
    fallbackLoads: fbTotal,
    errors: ERRORS.slice(-6),
  };
}
try { if (typeof window !== 'undefined') { window.__AUDIO_DIAG = diag; window.__AUDIO_PACKS = packStats; window.__AUDIO_PACK_BLOB = packBlobUrl; } } catch (e) { /* ignore */ }


// ---------- اختبار مسموع بدون أي ملفات ----------
// بيفرّق بين مشكلتين: (أ) السياق نفسه ميّت/مقفول  (ب) السياق شغال والملفات هي المشكلة.
export function testTone(freq = 660, dur = 0.45) {
  const c = initAudio();
  if (!c) return { ok: false, why: 'no-ctx' };
  try {
    const t = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.5, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
    return { ok: true, state: c.state, at: +t.toFixed(2), freq };
  } catch (e) { logErr('testTone', e); return { ok: false, why: String((e && e.message) || e) }; }
}
try {
  if (typeof window !== 'undefined') {
    window.__AUDIO_TEST = testTone;
    // ٩٤٤-٩٤٧: مفاتيح قياس للفريق (مكاني / محيطي / خطوات / اصطدام)
    window.__AUDIO_PLAYAT = playAt;
    window.__AUDIO_SETLISTENER = setListener;
    window.__AUDIO_LISTENER = listenerState;
    window.__AMBIENT_ON = ambientOn;
    window.__AMBIENT_LEVEL = ambientLevel;
    window.__AUDIO_AMBIENT_START = ambientStart;
    window.__AMBIENT_PLACE = ambientPlace;
    window.__CASING_TEST = () => { try { casingDrop(1); return true; } catch (e) { return false; } };
    window.__AMBIENT_PLACE_GET = ambientPlaceGet;
    window.__AUDIO_SYNTH = synth;
    // __AUDIO_TEST_LOOP(true) — صفير كل ٢ ثانية لحد ما تقفله؛ بيشتغل من غير أي ملف صوت
    window.__AUDIO_TEST_LOOP = (on) => {
      if (window.__ATL) { clearInterval(window.__ATL); window.__ATL = null; }
      if (on) window.__ATL = setInterval(() => testTone(660, 0.2), 2000);
      return !!window.__ATL;
    };
  }
} catch (e) { /* ignore */ }

function noiseBuffer() {
  if (NOISE || !ctx) return NOISE;
  const n = Math.floor(ctx.sampleRate * 1.0);
  NOISE = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = NOISE.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return NOISE;
}

// ---------------------------------------------------------------------------
// ٥٨٠ — تنظيف عُقد الصوت (ده سبب تعليق اللعبة بعد شوية لعب)
// ---------------------------------------------------------------------------
// كل صوت بيعمل ٢-٥ عُقد (source/gain/filter/panner/echo) وبيوصّلهم بالـdestination.
// قبل كده مكانش في الملف كله ولا `disconnect()` ولا `onended`: العُقدة بعد ما تخلص
// بتفضل موصولة، ومحرك الصوت بيعيد زيارتها كل ١٢٨ سامبل للأبد. ماتش ١٠ دقايق = آلاف العُقد.
// الحل: كل صوت بيتسجّل، وأول ما يخلص (`onended`) أو تعدّي مدته (`pruneVoices`) بيتفصل
// بالكامل، وكمان سقف للأصوات المتزامنة عشان مايتراكمش لو `onended` ماجاش لأي سبب.
const MAX_VOICES = 28;
const LIVE = [];   // الأصوات الشغالة دلوقتي: { src, nodes, until, done }
function finishVoice(e) {
  if (!e || e.done) return;
  e.done = true;
  const i = LIVE.indexOf(e);
  if (i >= 0) LIVE.splice(i, 1);
  for (const n of e.nodes) { try { n.disconnect(); } catch (err) { /* ignore */ } }
}
function pruneVoices() {
  if (!LIVE.length) return;
  const now = ctx ? ctx.currentTime : 0;
  for (let i = LIVE.length - 1; i >= 0; i--) { const e = LIVE[i]; if (!e.done && now >= e.until) finishVoice(e); }
}
function trackVoice(src, nodes, until) {
  const e = { src, nodes, until, done: false };
  LIVE.push(e);
  try { src.onended = () => finishVoice(e); } catch (err) { /* ignore */ }
  return e;
}
export function liveVoices() { pruneVoices(); return LIVE.length; }
export function voicesStat() { pruneVoices(); return { live: LIVE.length, max: MAX_VOICES }; }


// ٩٤٤: جدول الخطوات — أسماء الملفات اللي موجودة فعلًا على القرص (٣ نسخ مشي + ٣ جري).
const STEP_FILES = {
  sand:      { walk: ['step_sand_walk_1.ogg', 'step_sand_walk_2.ogg', 'step_sand_walk_3.ogg'],
               run:  ['step_sand_run_1.ogg', 'step_sand_run_2.ogg', 'step_sand_run_3.ogg'] },
  dirt:      { walk: ['step_dirt_walk_1.ogg', 'step_dirt_walk_2.ogg', 'step_dirt_walk_3.ogg'],
               run:  ['step_dirt_run_1.ogg', 'step_dirt_run_2.ogg', 'step_dirt_run_3.ogg'] },
  concrete:  { walk: ['step_concrete_walk_1.ogg', 'step_concrete_walk_2.ogg', 'step_concrete_walk_3.ogg'],
               run:  ['step_concrete_run_1.ogg', 'step_concrete_run_2.ogg', 'step_concrete_run_3.ogg'] },
  metal:     { walk: ['step_metal_walk_1.ogg', 'step_metal_walk_2.ogg', 'step_metal_walk_3.ogg'],
               run:  ['step_metal_run_1.ogg', 'step_metal_run_2.ogg', 'step_metal_run_3.ogg'] },
  wood:      { walk: ['step_wood_walk_1.ogg', 'step_wood_walk_2.ogg', 'step_wood_walk_3.ogg'],
               run:  ['step_wood_run_1.ogg', 'step_wood_run_2.ogg', 'step_wood_run_3.ogg'] },
  grass:     { walk: ['step_grass_walk_1.ogg', 'step_grass_walk_2.ogg', 'step_grass_walk_3.ogg'],
               run:  ['step_grass_run_1.ogg', 'step_grass_run_2.ogg', 'step_grass_run_3.ogg'] },
  tallgrass: { walk: ['step_tallgrass_walk_1.ogg', 'step_tallgrass_walk_2.ogg', 'step_tallgrass_walk_3.ogg'],
               run:  ['step_tallgrass_run_1.ogg', 'step_tallgrass_run_2.ogg', 'step_tallgrass_run_3.ogg'] },
};
const STEP_PLAIN = {
  gravel: ['step_gravel_1.ogg', 'step_gravel_2.ogg', 'step_gravel_3.ogg'],
  asphalt: ['step_asphalt_1.ogg', 'step_asphalt_2.ogg', 'step_asphalt_3.ogg'],
  concrete: ['step_concrete_1.ogg', 'step_concrete_2.ogg', 'step_concrete_3.ogg'],
  metal: ['step_metal_1.ogg', 'step_metal_2.ogg', 'step_metal_3.ogg'],
  wood: ['step_wood_1.ogg', 'step_wood_2.ogg', 'step_wood_3.ogg'],
  sand: ['step_sand_1.ogg', 'step_sand_2.ogg', 'step_sand_3.ogg'],
};
// الخامة اللي كل سطح بيلبسها
const STEP_FAM = { sand: 'sand', dirt: 'dirt', concrete: 'concrete', metal: 'metal', wood: 'wood',
  grass: 'grass', tallgrass: 'tallgrass', gravel: 'gravel', asphalt: 'asphalt' };
// طابع كل خامة: فلتر + رنة/حفرة
const STEP_CHAR = {
  metal:    { lp: 0,    ring: { f: [1180, 1420, 1660], dur: 0.16, vol: 0.55, type: 'triangle' } },
  wood:     { lp: 2600, ring: { f: [180, 220, 260],    dur: 0.09, vol: 0.60, type: 'sine' } },
  sand:     { lp: 1500 },
  dirt:     { lp: 1700 },
  concrete: { lp: 6000 },
  gravel:   { lp: 4200 },
  asphalt:  { lp: 3800 },
  grass:    { lp: 2400 },
  tallgrass:{ lp: 2200 },
};
const STEP_LAST = new Map();

// play: نفس السلوك القديم + بان/فلاتر/تأخير/صدى/قناة.
// ٩٤١: على الأندرويد السياق بيتعمل suspended قبل أول لمسة. قبل كده كل صوت كان بيتعمل
// ويبدأ على سياق مقفول = بيتضيع للأبد، واللعبة بترجع true كأنه اشتغل. بقى بيتحفظ في طابور
// صغير وبيتنفّذ أول ما السياق يوصل running (أول لمسة).
const PENDING = [];
const PENDING_MAX = 12;
export function pendingCount() { return PENDING.length; }
function flushPending() {
  if (!ctx || ctx.state !== 'running' || !PENDING.length) return 0;
  const q = PENDING.splice(0, PENDING.length);
  for (const it of q) { try { playNow(it.p, it.o); } catch (e) { logErr('flush', e); } }
  return q.length;
}
export function play(p, opts = {}) {
  if (!ctx || muted) return false;
  if (ctx.state !== 'running') {
    try { const pr = ctx.resume(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { /* ignore */ }
    if (PENDING.length >= PENDING_MAX) PENDING.shift();
    PENDING.push({ p, o: opts });
    return true;
  }
  return playNow(p, opts);
}
function playNow(p, { vol = 1, rate = 1, pan = 0, delay = 0, bus = 'fx', lp = 0, echo = 0, attack = 0, at = null } = {}) {
  if (!ctx || muted) return false;
  pruneVoices();
  // سقف الأصوات الحية: بنفصل أقدم صوت بدل ما نرمي الصوت الجديد (مفيش صوت بيضيع، والعُقد بتفضل محدودة)
  while (LIVE.length >= MAX_VOICES) finishVoice(LIVE[0]);
  const buf = READY.get(p);
  if (!buf) {
    // ممنوع fetch وقت التشغيل. لو الملف في قايمة التسخين فهو في الطريق (لسه بيتفك) —
    // مش ناقص، فمش بنسجله؛ لو مش في القايمة خالص ده ملف ناقص فعلًا وبيتسجل.
    if (!WARMED.has(p)) noteMissing(p);
    // شبكة أمان: بدل السكوت الكامل لو التسخين اتأخر أو ماشتغلش، بنحمّل الملف مرة واحدة
    // بسقف صارم (٢ في نفس الوقت، ٤٠ في الجلسة) وبعدها بنشغّله.
    // شبكة الأمان بتشتغل بس لو التسخين مش شغال (مابدأش أو خلص) — أثناء التسخين
    // بنسكت زي الأصل، عشان مفيش فك على المين ثريد وسط الماتش.
    const warming = !!(WARM_STAT.total && !WARM_STAT.finished);
    if (!warming) fallbackLoad(p, arguments[1] || {});
    return false;
  }
  PLAYLOG.push(p);
  if (PLAYLOG.length > 400) PLAYLOG.shift();
  {
    const t0 = ctx.currentTime + Math.max(0, delay);
    const s = ctx.createBufferSource(); s.buffer = buf;
    s.playbackRate.value = rate;
    const g = ctx.createGain();
    if (attack > 0) { g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + attack); }
    else g.gain.value = vol;
    const nodes = [s, g];
    let node = s;
    if (lp && ctx.createBiquadFilter) {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.7;
      node.connect(f); node = f; nodes.push(f);
    }
    node.connect(g);
    let out = g;
    if (at) {
      // ٩٤٧: مكاني — الاتجاه والمسافة بيتحسبوا من موضع المستمع، مش pan يدوي
      const pn = makePanner(at);
      if (pn) { g.connect(pn); out = pn; nodes.push(pn); }
    } else if (pan && ctx.createStereoPanner) {
      const pn = ctx.createStereoPanner(); pn.pan.value = Math.max(-1, Math.min(1, pan));
      g.connect(pn); out = pn; nodes.push(pn);
    }
    const b = (BUS && BUS[bus]) || master;
    out.connect(b);
    if (echo > 0 && ECHO) { const sg = ctx.createGain(); sg.gain.value = echo; out.connect(sg); sg.connect(ECHO.in); nodes.push(sg); }
    const dur = (buf.duration || 0.5) / Math.max(0.01, Math.abs(rate)) + 0.15;
    trackVoice(s, nodes, t0 + dur);
    s.start(t0);
    ACTIVE.add(s);
    s.onended = () => { ACTIVE.delete(s); };
  }
  return true;
}

// ---------- أصوات متولّدة ----------
function beep(t0, f, dur, { type = 'sine', vol = 0.3, pan = 0, bus = 'ui', glide = 0 } = {}) {
  if (!ctx) return;
  pruneVoices(); while (LIVE.length >= MAX_VOICES) finishVoice(LIVE[0]);
  const A = ctx, o = A.createOscillator(), g = A.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, glide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), t0 + Math.min(0.012, dur * 0.2));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  const nodes = [o, g];
  let out = g;
  if (CURRENT_AT) { const pn = makePanner(CURRENT_AT); if (pn) { g.connect(pn); out = pn; nodes.push(pn); } }
  else if (pan && A.createStereoPanner) { const pn = A.createStereoPanner(); pn.pan.value = pan; g.connect(pn); out = pn; nodes.push(pn); }
  o.connect(g); out.connect((BUS && BUS[bus]) || master);
  trackVoice(o, nodes, t0 + dur + 0.25);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function burst(t0, dur, { f = 1200, q = 0.8, type = 'bandpass', vol = 0.3, pan = 0, bus = 'fx', sweepTo = 0, attack = 0.004 } = {}) {
  if (!ctx) return;
  pruneVoices(); while (LIVE.length >= MAX_VOICES) finishVoice(LIVE[0]);
  const A = ctx, src = A.createBufferSource(), f1 = A.createBiquadFilter(), g = A.createGain();
  src.buffer = noiseBuffer(); src.loop = true;
  f1.type = type; f1.frequency.setValueAtTime(f, t0); f1.Q.value = q;
  if (sweepTo) f1.frequency.exponentialRampToValueAtTime(Math.max(60, sweepTo), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(Math.max(0.001, vol), t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  const nodes = [src, f1, g];
  let out = g;
  if (CURRENT_AT) { const pn = makePanner(CURRENT_AT); if (pn) { g.connect(pn); out = pn; nodes.push(pn); } }
  else if (pan && A.createStereoPanner) { const pn = A.createStereoPanner(); pn.pan.value = pan; g.connect(pn); out = pn; nodes.push(pn); }
  src.connect(f1); f1.connect(g); out.connect((BUS && BUS[bus]) || master);
  trackVoice(src, nodes, t0 + dur + 0.25);
  src.start(t0); src.stop(t0 + dur + 0.02);
}

export const SYNTH = {
  // ٢٣٦ — صفير رصاصة بتعدي جنبك
  whizz(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime + (o.delay || 0), pan = o.pan || 0;
    burst(t, 0.17, { f: 3400, sweepTo: 620, q: 2.4, vol: 0.30 * (o.vol ?? 1), pan, bus: 'fx' });
    beep(t, 2600, 0.14, { type: 'sine', vol: 0.06 * (o.vol ?? 1), pan, bus: 'fx', glide: 900 });
    return true;
  },
  // ٢٤٤ — الحقيبة مليانة: نغمة رفض قصيرة
  deny(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    beep(t, 300, 0.09, { type: 'square', vol: 0.16 });
    beep(t + 0.1, 220, 0.12, { type: 'square', vol: 0.16 });
    return true;
  },
  // ١٤٨ — الحاجة النادرة
  rare(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    [880, 1174, 1568].forEach((f, i) => beep(t + i * 0.075, f, 0.22, { type: 'triangle', vol: 0.13 }));
    burst(t, 0.4, { f: 5200, q: 1.2, vol: 0.05, type: 'highpass' });
    return true;
  },
  // ٢٤٦ — الفوز / الخسارة
  win(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    [523, 659, 784, 1046].forEach((f, i) => beep(t + i * 0.12, f, 0.34, { type: 'triangle', vol: 0.17 }));
    return true;
  },
  lose(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    [440, 349, 262].forEach((f, i) => beep(t + i * 0.16, f, 0.4, { type: 'sine', vol: 0.16 }));
    return true;
  },
  // ٢٤٥ — تحذير قبل قفل الدايرة
  zone(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    for (let i = 0; i < 3; i++) beep(t + i * 0.19, 700, 0.11, { type: 'square', vol: 0.12 });
    return true;
  },
  // ٢٤٠ — طيارة الأردروب بتعدي فوق
  plane(o = {}) {
    if (!initAudio() || muted) return false;
    const dur = o.dur || 11, t = ctx.currentTime + (o.delay || 0);
    const A = ctx, src = A.createBufferSource(), f1 = A.createBiquadFilter(), g = A.createGain();
    src.buffer = noiseBuffer(); src.loop = true;
    f1.type = 'lowpass'; f1.frequency.setValueAtTime(280, t); f1.Q.value = 0.6;
    f1.frequency.linearRampToValueAtTime(620, t + dur * 0.5);
    f1.frequency.linearRampToValueAtTime(240, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.30, t + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.22, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const pn0 = A.createStereoPanner ? A.createStereoPanner() : null;
    let out = g;
    if (pn0) {
      pn0.pan.setValueAtTime(-0.85, t);
      pn0.pan.linearRampToValueAtTime(0.85, t + dur); g.connect(pn0); out = pn0;
    }
    src.connect(f1); f1.connect(g); out.connect((BUS && BUS.amb) || master);
    trackVoice(src, [src, f1, g].concat(pn0 ? [pn0] : []), t + dur + 0.3);
    src.start(t); src.stop(t + dur + 0.05);
    const o1 = A.createOscillator(), og = A.createGain();
    o1.type = 'sawtooth'; o1.frequency.setValueAtTime(58, t); o1.frequency.linearRampToValueAtTime(74, t + dur * 0.5);
    o1.frequency.linearRampToValueAtTime(52, t + dur);
    og.gain.setValueAtTime(0.0001, t); og.gain.linearRampToValueAtTime(0.05, t + dur * 0.3);
    og.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.connect(og); og.connect((BUS && BUS.amb) || master); trackVoice(o1, [o1, og], t + dur + 0.3); o1.start(t); o1.stop(t + dur + 0.05);
    return true;
  },
  // ٢٤٢ — قماش المظلة وقت الفتح
  chute(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    burst(t, 0.16, { f: 900, q: 0.7, vol: 0.26, type: 'bandpass', sweepTo: 420 });
    burst(t + 0.14, 0.22, { f: 700, q: 0.7, vol: 0.20, type: 'bandpass', sweepTo: 300 });
    burst(t + 0.32, 0.30, { f: 520, q: 0.6, vol: 0.14, type: 'bandpass', sweepTo: 240 });
    return true;
  },
  // ٢٠٣ — إشارة قصيرة بين اللاعبين (صفير / تصفيق) — أوفلاين، مفيش مايك
  whistle(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    beep(t, 2100, 0.13, { type: 'sine', vol: 0.14, glide: 2400 });
    beep(t + 0.16, 2300, 0.16, { type: 'sine', vol: 0.13, glide: 1900 });
    return true;
  },
  clap(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime;
    for (let i = 0; i < 3; i++) burst(t + i * 0.055, 0.05, { f: 2200, q: 0.9, vol: 0.16, type: 'bandpass' });
    return true;
  },
  // ٥٢٨ — نداء البوت لما يرصدك (نبرة صوت قصيرة، مش كلام)
  callout(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime + (o.delay || 0), pan = o.pan || 0, v = o.vol ?? 1;
    const A = ctx, o1 = A.createOscillator(), g = A.createGain(), f1 = A.createBiquadFilter();
    o1.type = 'sawtooth';
    o1.frequency.setValueAtTime(150, t); o1.frequency.linearRampToValueAtTime(196, t + 0.12);
    o1.frequency.linearRampToValueAtTime(132, t + 0.32);
    f1.type = 'bandpass'; f1.frequency.value = 780; f1.Q.value = 3.2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.22 * v, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    let out = g;
    if (A.createStereoPanner) { const pn = A.createStereoPanner(); pn.pan.value = pan; g.connect(pn); out = pn; }
    o1.connect(f1); f1.connect(g); out.connect((BUS && BUS.voice) || master);
    o1.start(t); o1.stop(t + 0.36);
    return true;
  },
  // ٧٣٨ — ذيل مميز لأسلحة الصندوق (AWM / Groza / M249)
  crateTail(o = {}) {
    if (!initAudio() || muted) return false;
    const t = ctx.currentTime + (o.delay || 0), pan = o.pan || 0;
    beep(t, 92, 0.42, { type: 'sine', vol: 0.16 * (o.vol ?? 1), glide: 48, pan, bus: 'fx' });
    burst(t + 0.02, 0.5, { f: 900, q: 0.5, vol: 0.10 * (o.vol ?? 1), pan, sweepTo: 200 });
    return true;
  },
};

let CURRENT_AT = null;   // ٩٤٧: موقع الصوت المتولّد الحالي (بيتقرا في beep/burst)
export function synth(kind, o) {
  const f = SYNTH[kind];
  if (!f) return false;
  const prev = CURRENT_AT;
  CURRENT_AT = (o && o.at) || null;
  try { return f(o); } finally { CURRENT_AT = prev; }
}

// ---------- محرّك العربية: طبقات بتزيد مع السرعة ----------
export function engine(opts = {}) {
  if (!initAudio()) return null;
  const A = ctx;
  const out = A.createGain(); out.gain.value = 0;
  const pan = A.createStereoPanner ? A.createStereoPanner() : null;
  const lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; lp.Q.value = 0.8;
  if (pan) { lp.connect(out); out.connect(pan); pan.connect(BUS.fx); } else { lp.connect(out); out.connect(BUS.fx); }
  const o1 = A.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 44;
  const g1 = A.createGain(); g1.gain.value = 0.20; o1.connect(g1); g1.connect(lp);
  const o2 = A.createOscillator(); o2.type = 'square'; o2.frequency.value = 88;
  const g2 = A.createGain(); g2.gain.value = 0.06; o2.connect(g2); g2.connect(lp);
  const ns = A.createBufferSource(); ns.buffer = noiseBuffer(); ns.loop = true;
  const nf = A.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1500; nf.Q.value = 0.7;
  const ng = A.createGain(); ng.gain.value = 0.03;
  ns.connect(nf); nf.connect(ng); ng.connect(lp);
  o1.start(); o2.start(); ns.start();
  let dead = false;
  return {
    set(speed01, gain01, panv) {
      if (dead) return;
      const s = Math.max(0, Math.min(1, speed01 || 0));
      const f = 40 + s * 118;
      o1.frequency.setTargetAtTime(f, A.currentTime, 0.08);
      o2.frequency.setTargetAtTime(f * 2.02, A.currentTime, 0.08);
      nf.frequency.setTargetAtTime(1200 + s * 1400, A.currentTime, 0.1);
      lp.frequency.setTargetAtTime(500 + s * 1300, A.currentTime, 0.1);
      g1.gain.setTargetAtTime(0.16 + s * 0.16, A.currentTime, 0.1);
      ng.gain.setTargetAtTime(0.02 + s * 0.05, A.currentTime, 0.1);
      out.gain.setTargetAtTime(Math.max(0, Math.min(1, gain01 || 0)) * 0.55, A.currentTime, 0.08);
      if (pan && panv != null) pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, panv)), A.currentTime, 0.08);
    },
    stop() {
      if (dead) return; dead = true;
      try {
        out.gain.setTargetAtTime(0, A.currentTime, 0.05);
        const t = A.currentTime + 0.3;
        o1.stop(t); o2.stop(t); ns.stop(t);
        // ٥٨٠: المحرك بيفضل موصول بالـdestination بعد الإيقاف لو مافيش فصل
        trackVoice(ns, [o1, o2, ns, g1, g2, nf, ng, out, lp].concat(pan ? [pan] : []), t + 0.3);
      } catch (e) { /* ignore */ }
    },
    get dead() { return dead; },
  };
}

// ---------------- weapon sound map ----------------
// 66 sounds ship in assets/audio/weapons; the primitives and the few ids whose
// audio name differs are mapped here (Beryl M762 -> beryl, Kar98k -> kar98, ...).
const WSFX = {
  rifle: 'm16a4', smg: 'mp5k', shotgun: 's686', sniper: 'm24', pistol: 'p92', lmg: 'm249',
  knife: 'machete', m762: 'beryl', scar_l: 'scarl', kar98k: 'kar98', pp19: 'bizon',
  r1895: 'r45', sawed_off: 's1897', qbz: 'qbu',
  // أسلحة البوتات (bots.js:317 BOT_GUNS) اللي ملهاش ملف صوت في weapons/ — أقرب صوت متاح
  // بنفس العيار، عشان مفيش بوت يضرب في صمت
  g36c: 'm416', mk47: 'beryl', p90: 'mp5k',
};
const CLASS = {
  rifle: 'rifle', m416: 'rifle', m16a4: 'rifle', scar_l: 'rifle', qbz: 'rifle', aug: 'rifle',
  m762: 'rifle', groza: 'rifle', smg: 'smg', ump45: 'smg', uzi: 'smg', vector: 'smg',
  pp19: 'smg', tommy: 'smg', lmg: 'lmg', m249: 'lmg', dp28: 'lmg', sniper: 'sniper',
  sks: 'sniper', mini14: 'sniper', mk14: 'sniper', kar98k: 'sniper', m24: 'sniper', awm: 'sniper',
  shotgun: 'shotgun', s686: 'shotgun', sawed_off: 'shotgun',
  pistol: 'pistol', p92: 'pistol', p1911: 'pistol', deagle: 'pistol', r1895: 'pistol',
  knife: 'pistol', grenade: 'pistol',
};
export function weaponClass(id) { return CLASS[id] || 'rifle'; }
const CRATE_WPN = { awm: 1, groza: 1, m249: 1, mk14: 1 };

// مسار الطلقة لكل سلاح: لو اللعبة بعتت ملف جاهز بنستخدمه، وإلا اسم السلاح في weapons/
export function firePath(id, file) {
  const raw = typeof id === 'string' ? id : (id && typeof id.id === 'string' ? id.id : '');
  if (file) return file;
  // القنبلة مش طلقة: صوتها الانفجار، مش ملف في weapons/
  if (raw === 'grenade') return 'explosions/explosion_1.ogg';
  return 'weapons/' + (WSFX[raw] || raw || 'm416') + '.ogg';
}
export function reloadPath(id, quick, file) {
  if (file) return file;
  return 'handling/' + weaponClass(id) + '_reload_' + (quick ? 'quick' : 'full') + '.ogg';
}
export function swapPath(id) { return 'handling/' + weaponClass(id) + '_swap.ogg'; }
export function adsPath(id, on) { return 'handling/' + weaponClass(id) + '_ads_' + (on ? 'in' : 'out') + '.ogg'; }

// سجل آخر الأصوات اللي اشتغلت فعلًا (مسار الملف) — عشان نقيس: كل سلاح بينادي ملف إيه
const PLAYLOG = [];
export function playLog(clear) { const out = PLAYLOG.slice(); if (clear) PLAYLOG.length = 0; return out; }
try { if (typeof window !== 'undefined') window.__PLAYLOG = playLog; } catch (e) { /* ignore */ }


// ---------------------------------------------------------------------------
// ٩٤٥ — اصطدام الرصاصة بالخامة (طلب علي)
// ---------------------------------------------------------------------------
const IMPACT = {
  metal:    { f: 'impacts/bullet_metal.ogg',    ring: { f: [1780, 2140, 2460], dur: 0.18, vol: 0.5, type: 'triangle' } },
  wood:     { f: 'impacts/bullet_wood.ogg',     ring: { f: [190, 230, 270],    dur: 0.07, vol: 0.5, type: 'sine' } },
  concrete: { f: 'impacts/bullet_concrete.ogg', debris: { f: 2400, q: 0.9, dur: 0.20, vol: 0.30 } },
  stone:    { f: 'impacts/bullet_concrete.ogg', debris: { f: 2100, q: 0.9, dur: 0.22, vol: 0.32 } },
  sand:     { f: 'impacts/bullet_sand.ogg',     lp: 1300 },
  dirt:     { f: 'impacts/bullet_dirt.ogg',     lp: 1500 },
  glass:    { f: 'impacts/impact_glass.ogg',    debris: { f: 3800, q: 1.2, dur: 0.16, vol: 0.22 } },
  water:    { f: 'impacts/impact_ground.ogg',   lp: 900 },
  default:  { f: 'impacts/impact_ground.ogg' },
};
export function playImpact(material, opts = {}) {
  if (!initAudio() || muted) return false;
  const m = String(material || 'default').toLowerCase();
  const d = IMPACT[m] || IMPACT.default;
  const o = opts || {};
  const rate = (o.rate || 1) * (0.94 + Math.random() * 0.12);
  const vol = (o.vol == null ? 0.85 : o.vol) * (0.88 + Math.random() * 0.24);
  const ok = play(d.f, { vol, rate, pan: o.pan || 0, lp: o.lp || d.lp || 0, bus: o.bus || 'fx', delay: o.delay || 0 });
  if (!ok || !ctx) return ok;
  try {
    const t = ctx.currentTime + (o.delay || 0);
    if (d.ring) beep(t, d.ring.f[Math.floor(Math.random() * d.ring.f.length)] * rate, d.ring.dur,
      { type: d.ring.type, vol: d.ring.vol * vol, pan: o.pan || 0, bus: o.bus || 'fx' });
    if (d.debris) burst(t + 0.01, d.debris.dur, { f: d.debris.f * rate, q: d.debris.q, vol: d.debris.vol * vol, pan: o.pan || 0, bus: o.bus || 'fx' });
  } catch (e) { /* ignore */ }
  return true;
}

// ٩٤٤: اسم عام للخطوة (لوكيل الحركة/القتال) — نفس مسار sfx.step
export function playFootstep(material, running = false, opts = {}) { return sfx.step(material, running, opts); }

// ---------------------------------------------------------------------------
// ٩٤٦ — الصوت المحيطي: هوا + طيور بعيدة + صرير معدن/مدينة، كله على قناة amb
// ---------------------------------------------------------------------------
const AMB = { on: false, level: 0.5, wind: null, hum: null, timers: [], birdT: 0, creakT: 0 };
let AMB_PLACE = 'outdoor';   // ٩٤٩: برّه = ريح وطيور · جوّه = ريح مكتومة + همهمة غرفة
export function ambientStart(level) {
  if (!initAudio() || muted) return false;
  if (typeof level === 'number') AMB.level = clamp01(level);
  if (AMB.on) return true;
  AMB.on = true;
  try {
    const n = Math.floor(ctx.sampleRate * 3);
    const b = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = b; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; f.Q.value = 0.6;
    const g = ctx.createGain(); g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect((BUS && BUS.amb) || master);
    src.start(0);
    const lfo = setInterval(() => {
      if (!AMB.on || !ctx) return;
      const t = ctx.currentTime;
      try {
        /* ٩٤٩: الـLFO كان بيرجّع الريح لمستوى الشارع كل ٧ ثواني ويمسح أثر «جوّه».
           بقى بيقرا المكان: جوّه = فلتر ١٥٠ هرتز وثلث المستوى. */
        const inNow = AMB_PLACE === 'indoor';
        f.frequency.setTargetAtTime(inNow ? 150 : 300 + Math.random() * 320, t, 2.5);
        g.gain.setTargetAtTime((inNow ? 0.013 : 0.045) * AMB.level * (0.7 + Math.random() * 0.6), t, 2.0);
      } catch (e) { /* ignore */ }
    }, 7000);
    AMB.wind = { src, f, g }; AMB.timers.push(lfo);
    const bird = () => {
      if (!AMB.on || !ctx) return;
      if (AMB_PLACE === 'indoor') { AMB.birdT = setTimeout(bird, 20000 + Math.random() * 20000); return; }
      try {
        const t = ctx.currentTime, pan = (Math.random() - 0.5) * 1.4;
        const n2 = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n2; i++) beep(t + i * 0.075, 1900 + Math.random() * 1400, 0.05,
          { type: 'sine', vol: 0.02 * AMB.level, pan, bus: 'amb' });
      } catch (e) { /* ignore */ }
      AMB.birdT = setTimeout(bird, 8000 + Math.random() * 14000);
    };
    AMB.birdT = setTimeout(bird, 4000 + Math.random() * 6000);
    const creak = () => {
      if (!AMB.on || !ctx) return;
      try {
        const t = ctx.currentTime, pan = (Math.random() - 0.5) * 1.2;
        burst(t, 0.5, { f: 260 + Math.random() * 240, q: 6, type: 'bandpass', vol: 0.012 * AMB.level, pan, bus: 'amb', sweepTo: 180 });
      } catch (e) { /* ignore */ }
      AMB.creakT = setTimeout(creak, 15000 + Math.random() * 30000);
    };
    AMB.creakT = setTimeout(creak, 12000 + Math.random() * 15000);
    if (AMB_PLACE === 'indoor') startHum();
  } catch (e) { logErr('ambientStart', e); AMB.on = false; return false; }
  return true;
}
export function ambientStop() {
  AMB.on = false;
  stopHum();
  for (const t of AMB.timers) { try { clearInterval(t); } catch (e) { } }
  AMB.timers = [];
  if (AMB.birdT) { try { clearTimeout(AMB.birdT); } catch (e) { } AMB.birdT = 0; }
  if (AMB.creakT) { try { clearTimeout(AMB.creakT); } catch (e) { } AMB.creakT = 0; }
  if (AMB.wind) {
    try { AMB.wind.g.gain.setTargetAtTime(0, ctx.currentTime, 0.4); AMB.wind.src.stop(ctx.currentTime + 2); } catch (e) { }
    AMB.wind = null;
  }
  return true;
}
export function ambientLevel(v) {
  AMB.level = clamp01(v);
  if (AMB.wind && ctx) {
    try { AMB.wind.g.gain.setTargetAtTime((AMB_PLACE === 'indoor' ? 0.013 : 0.045) * AMB.level, ctx.currentTime, 0.5); } catch (e) { }
  }
  if (AMB.hum && ctx) { try { AMB.hum.g.gain.setTargetAtTime(0.009 * AMB.level, ctx.currentTime, 0.5); } catch (e) { } }
  return AMB.level;
}
export function ambientOn() { return AMB.on; }

/* ٩٤٩ (طلب علي): الطبقة المحيطية بتتغير حسب المكان.
   برّه = ريح عالية + طيور · جوّه مبنى = ريح مكتومة (lowpass ١٥٠ هرتز) + همهمة غرفة، والطيور تقف.
   مش مكانية: بتروح على BUS.amb مباشرة، فمش بتتحرك مع الكاميرا. */
function startHum() {
  if (AMB.hum || !ctx) return;
  try {
    const t = ctx.currentTime;
    const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 68;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 137;
    const g = ctx.createGain(); g.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
    o1.connect(g); o2.connect(g); g.connect(lp); lp.connect((BUS && BUS.amb) || master);
    o1.start(t); o2.start(t);
    g.gain.setTargetAtTime(0.009 * AMB.level, t, 1.2);
    AMB.hum = { o1, o2, g, lp };
  } catch (e) { logErr('startHum', e); }
}
function stopHum() {
  if (!AMB.hum) return;
  const h = AMB.hum; AMB.hum = null;
  try {
    const t = ctx ? ctx.currentTime : 0;
    h.g.gain.setTargetAtTime(0, t, 0.4);
    h.o1.stop(t + 1.6); h.o2.stop(t + 1.6);
  } catch (e) { /* ignore */ }
}
export function ambientPlace(place) {
  const p = place === 'indoor' ? 'indoor' : 'outdoor';
  if (p === AMB_PLACE) return AMB_PLACE;
  AMB_PLACE = p;
  try {
    const t = ctx ? ctx.currentTime : 0;
    if (AMB.wind && ctx) {
      AMB.wind.f.frequency.setTargetAtTime(p === 'indoor' ? 150 : 420, t, 0.8);
      AMB.wind.g.gain.setTargetAtTime((p === 'indoor' ? 0.013 : 0.045) * AMB.level, t, 0.8);
    }
    if (p === 'indoor') { if (AMB.on) startHum(); } else stopHum();
  } catch (e) { /* ignore */ }
  return AMB_PLACE;
}
export function ambientPlaceGet() { return AMB_PLACE; }



// ---------------------------------------------------------------------------
// ٩٤٧ (طلب علي): الصوت مكاني — PannerNode بـHRTF، والمستمع بيتحرك مع الكاميرا.
// الأصوات اللي مش مكانية (واجهة/سلاحك) تفضل على play() العادي.
// ---------------------------------------------------------------------------
let LISTENER = null;
function listenerNode() {
  if (!ctx) return null;
  if (!LISTENER) LISTENER = ctx.listener || null;
  return LISTENER;
}
/** setListener({x,y,z}, {x,y,z}=قدام, {x,y,z}=فوق) — بينادي كل فريم من main/audiofx */
let LAST_LISTENER = null;   // ٩٤٨: آخر قيمة اتبعتت، للفحص (قراية AudioParam.value مش موثوقة وقت الأتمتة)
export function setListener(pos, forward, up) {
  const L = listenerNode();
  if (!L || !pos) return false;
  const t = ctx.currentTime;
  const p = pos || { x: 0, y: 0, z: 0 };
  const f = forward || { x: 0, y: 0, z: -1 };
  const u = up || { x: 0, y: 1, z: 0 };
  try {
    if (L.positionX) {
      L.positionX.setTargetAtTime(p.x, t, 0.02); L.positionY.setTargetAtTime(p.y, t, 0.02); L.positionZ.setTargetAtTime(p.z, t, 0.02);
      L.forwardX.setTargetAtTime(f.x, t, 0.02); L.forwardY.setTargetAtTime(f.y, t, 0.02); L.forwardZ.setTargetAtTime(f.z, t, 0.02);
      L.upX.setTargetAtTime(u.x, t, 0.02); L.upY.setTargetAtTime(u.y, t, 0.02); L.upZ.setTargetAtTime(u.z, t, 0.02);
    } else {
      L.setPosition(p.x, p.y, p.z); L.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z);
    }
    LAST_LISTENER = { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), fx: +f.x.toFixed(3), fy: +f.y.toFixed(3), fz: +f.z.toFixed(3) };
    return true;
  } catch (e) { logErr('setListener', e); return false; }
}
export function listenerState() {
  if (LAST_LISTENER) return Object.assign({}, LAST_LISTENER);
  const L = listenerNode();
  if (!L) return null;
  try {
    /* ٩٤٨: بنرجّع الاتجاه كمان عشان نقدر نتحقق إن اللف ١٨٠° بيتنقل للمستمع */
    return L.positionX ? {
      x: +L.positionX.value.toFixed(2), y: +L.positionY.value.toFixed(2), z: +L.positionZ.value.toFixed(2),
      fx: +L.forwardX.value.toFixed(3), fy: +L.forwardY.value.toFixed(3), fz: +L.forwardZ.value.toFixed(3),
    }
      : { x: null, legacy: true };
  } catch (e) { return null; }
}
/** panner جاهز لنقطة في العالم */
export function makePanner(at, opts = {}) {
  if (!ctx || !ctx.createPanner) return null;
  const p = ctx.createPanner();
  try {
    p.panningModel = opts.hrtf === false ? 'equalpower' : 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = opts.ref == null ? 4 : opts.ref;
    p.maxDistance = opts.max == null ? 180 : opts.max;
    p.rolloffFactor = opts.rolloff == null ? 1.1 : opts.rolloff;
    if (p.positionX) {
      p.positionX.value = at.x; p.positionY.value = at.y || 0; p.positionZ.value = at.z;
    } else { p.setPosition(at.x, at.y || 0, at.z); }
  } catch (e) { /* ignore */ }
  return p;
}
/** يشغّل صوت من نقطة في العالم. نفس باراميترات play() + at */
export function playAt(p, at, opts = {}) {
  if (!at) return play(p, opts);
  return play(p, Object.assign({}, opts, { at }));
}

/* ٩٤٩: صوت الفارغة وهي بتقع — مكانه عند رجل اللاعب، مش عند الكاميرا.
   مش بنستخدم عيّنة جديدة: نقرتين معدنيّتين قصيرتين (bandpass عالي) بعد الطلقة بشوية. */
function casingDrop(volMul) {
  if (!ctx || muted) return;
  const vol = (volMul == null ? 1 : volMul);
  const L = LAST_LISTENER;
  const at = L ? { x: L.x + (Math.random() - 0.5) * 0.8, y: Math.max(0.08, L.y - 1.35), z: L.z + (Math.random() - 0.5) * 0.8 } : null;
  const t0 = ctx.currentTime + 0.34 + Math.random() * 0.24;
  const tick = (t, f, v) => {
    const prev = CURRENT_AT; CURRENT_AT = at;
    try { burst(t, 0.05, { f, q: 9, type: 'bandpass', vol: v * vol, pan: (Math.random() - 0.5) * 0.5, bus: 'fx', sweepTo: Math.round(f * 0.7) }); }
    catch (e) { /* ignore */ } finally { CURRENT_AT = prev; }
  };
  tick(t0, 4200 + Math.random() * 1400, 0.05);
  tick(t0 + 0.09 + Math.random() * 0.12, 3300 + Math.random() * 1200, 0.028);
}

export const sfx = {
  fire(id, suppressed, file, extra) {
    // حرس: لو وصل أوبجكت بدل id ميبنيش [object Object].ogg
    const raw = typeof id === 'string' ? id : (id && typeof id.id === 'string' ? id.id : '');
    const c = weaponClass(id);
    const pan = (extra && extra.pan) || (Math.random() - .5) * .12;
    const o = extra || {};
    /* ٩٠٤ب (بوابة الدمج): o.vol كان بيتوصل من botShot وبيترمي هنا — الدالة كانت بتحدد الصوت من
       صنف السلاح بس، فنيران بوت على ١٤٠م كانت بنفس صوت اللي على ٥م. المسافة بقت بتضرب في الأساس.
       ملاحظة مفتوحة: 0.0357 × 0.95 = ٣٫٤٪ من السوية الكاملة على ١٤٠م — على سبيكر موبايل ده ممكن
       يبقى سكوت مش بُعد. المنحنى: 1.0 عند ٥م · 0.25 عند ٢٠ · 0.111 عند ٤٥ · 0.0625 عند ٨٠.
       هل ٣٠-٦٠م لسه مسموعة؟ ده ودن على الجهاز، مش رقم. */
    /* ٩٤١: كان بيدوّر على suppressed/suppressed_shot_1.ogg — الملف ده مش موجود خالص في
       assets/audio/suppressed (الموجود: shot_suppressed_rifle.ogg و shot_suppressed_pistol.ogg)،
       يعني كل ضربة بسلاح مكتّم كانت صامتة تمامًا. */
    if (suppressed) {
      play('suppressed/shot_suppressed_' + (c === 'pistol' ? 'pistol' : 'rifle') + '.ogg', { vol: .8 * (o.vol ?? 1), pan, bus: o.bus || 'fx', lp: o.lp || 0, delay: o.delay || 0 });
      if (!o.at) casingDrop(.8 * (o.vol ?? 1));
      return;
    }
    play(firePath(raw, file), {
      vol: (c === 'pistol' ? .75 : .95) * (o.vol ?? 1), rate: .97 + Math.random() * .06, pan,
      bus: o.bus || 'fx', lp: o.lp || 0, delay: o.delay || 0, echo: o.echo || 0,
    });
    if (!o.at) casingDrop(.9 * (o.vol ?? 1));   // ٩٤٩: الفارغة بتقع بعد الطلقة
    // ٧٣٨: أسلحة الصندوق ليها ذيل مميز — اللاعب بيعرف من الصوت إن اللي قدامه شايل سلاح صندوق
    if (CRATE_WPN[id]) synth('crateTail', { pan, delay: (o.delay || 0) + 0.02, vol: o.vol ?? 1 });
  },
  // ٩٤١: rifle_bolt_release.ogg مش موجود — الموجود handling/dry_fire.ogg
  dryFire() { play('handling/dry_fire.ogg', { vol: .5 }); },
  reload(id, quick, file) { play(reloadPath(id, quick, file), { vol: .85 }); },
  swap(id) { play(swapPath(id), { vol: .7 }); },
  ads(id, on) { play(adsPath(id, on), { vol: .55 }); },
  /* ٩٤٤ (طلب علي): صوت الخطوة بيتغير بالخامة — معدن رنان، خشب أجوف، رمل مكتوم، خرسانة حادة.
     الأصوات كلها من المكتبة الموجودة في assets/audio/footsteps (مفيش أصل جديد)، والتنويع
     من ٣ نسخ لكل خامة + عشوائية في السرعة والصوت، والنسخة ما بتتكررش ورا بعضها. */
  step(surface, running, extra) {
    const s = SURF[surface] || 'concrete';
    const o = extra || {};
    const fam = STEP_FAM[s] || 'concrete';
    const mode = running ? 'run' : 'walk';
    const key = fam + '|' + mode;
    const list = STEP_FILES[fam] && STEP_FILES[fam][mode];
    let f = null;
    if (list && list.length) {
      let i = Math.floor(Math.random() * list.length);
      if (list.length > 1 && STEP_LAST.get(key) === i) i = (i + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
      STEP_LAST.set(key, i);
      f = 'footsteps/' + list[i];
    } else {
      // خامة ليها نسخ مشي/جري بس، أو نسخة واحدة
      const plain = STEP_PLAIN[fam] || STEP_PLAIN.concrete;
      f = 'footsteps/' + plain[Math.floor(Math.random() * plain.length)];
    }
    const ch = STEP_CHAR[fam] || {};
    const jitter = 0.94 + Math.random() * 0.12;
    const vol = (running ? .55 : .35) * (o.vol == null ? 1 : o.vol) * (0.88 + Math.random() * 0.24);
    const ok = play(f, { vol, rate: jitter * (running ? 1.06 : 1), pan: o.pan || 0,
      lp: o.lp || ch.lp || 0, bus: o.bus || 'fx', delay: o.delay || 0 });
    // جسم الصوت: رنة المعدن وحفرة الخشب بتتضاف كطبقة رقيقة فوق العينة
    if (ok && ch.ring && ctx) {
      try {
        const t = ctx.currentTime + (o.delay || 0);
        beep(t, ch.ring.f[Math.floor(Math.random() * ch.ring.f.length)] * jitter, ch.ring.dur,
          { type: ch.ring.type, vol: ch.ring.vol * (running ? 1.1 : 1) * vol, pan: o.pan || 0, bus: o.bus || 'fx' });
      } catch (e) { /* ignore */ }
    }
    return ok;
  },
  /* ٩٤٥ (طلب علي): ضربة الرصاصة على الخامة. */
  impact(material, extra) { return playImpact(material, extra); },
  /* ٩٤٤: الباب — جاهزة لوكيل الخرايط. sfx.door('open'|'close', {vol,pan,lp,delay,rate}).
     بترجع true لو الصوت اتشغّل. لو الملف لسه بيتحمّل بترجع false من غير ما ترمي. */
  door(kind, extra) {
    const o = extra || {};
    const k = String(kind || 'open').toLowerCase();
    const f = k === 'close' ? 'free:door_close.ogg' : 'free:door_open.ogg';
    return play(f, { vol: (o.vol == null ? .75 : o.vol), rate: (o.rate || 1) * (0.96 + Math.random() * 0.08),
      pan: o.pan || 0, lp: o.lp || 0, bus: o.bus || 'fx', delay: o.delay || 0 });
  },
  hit(head) { play('hitmarkers/' + (head ? 'hit_headshot' : 'hit_body') + '.ogg', { vol: .8, bus: 'ui' }); },
  kill() { play('hitmarkers/kill_confirm.ogg', { vol: .8, bus: 'ui' }); },
  bullet(surface) { const m = { sand: 'sand', dirt: 'dirt', wood: 'wood', metal: 'metal', rock: 'concrete' }[surface] || 'concrete'; play('impacts/bullet_' + m + '.ogg', { vol: .5 }); },
  ui(name) { play('ui/ui_' + (name || 'click') + '.ogg', { vol: .5, bus: 'ui' }); },
  loot(open) { play('loot/crate_' + (open ? 'open' : 'close') + '.ogg', { vol: .7 }); },
  death() { play('ui/death_cue.ogg', { vol: .8, bus: 'ui' }); },
};
// مفتاح تشخيص: من الكونسول/القياس نقدر نطلب صوت سلاح معيّن ونشوف الملف اللي اشتغل
try { if (typeof window !== 'undefined') { window.__SFX = sfx; window.__PLAYLOG = playLog; } } catch (e) { /* ignore */ }
const SURF = { sand: 'sand', dirt: 'dirt', mud_brick: 'concrete', concrete: 'concrete', stone: 'gravel',
  rock: 'gravel', metal: 'metal', wood: 'wood', paving: 'asphalt', asphalt: 'asphalt',
  gravel: 'gravel', grass: 'grass', tallgrass: 'tallgrass', glass: 'concrete' };


// كل الأصوات اللي ممكن تتعزف في ماتش — ٢٥٣ ملف (٢.٦ ميجا على القرص، ~٢٦ ميجا بعد فك الضغط).
// audiofx بينادي warmAll(WARM_ALL) في init، قبل أول ماتش.
export const WARM_ALL = [
  'explosions/explosion_1.ogg',
  'footsteps/asphalt_run.ogg',
  'footsteps/asphalt_stop.ogg',
  'footsteps/asphalt_walk.ogg',
  'footsteps/concrete_run.ogg',
  'footsteps/concrete_stop.ogg',
  'footsteps/concrete_walk.ogg',
  'footsteps/gravel_run.ogg',
  'footsteps/gravel_stop.ogg',
  'footsteps/gravel_walk.ogg',
  'footsteps/metal_run.ogg',
  'footsteps/metal_stop.ogg',
  'footsteps/metal_walk.ogg',
  'footsteps/sand_run.ogg',
  'footsteps/sand_stop.ogg',
  'footsteps/sand_walk.ogg',
  'footsteps/step_asphalt_1.ogg',
  'footsteps/step_asphalt_2.ogg',
  'footsteps/step_asphalt_3.ogg',
  'footsteps/step_concrete_1.ogg',
  'footsteps/step_concrete_2.ogg',
  'footsteps/step_concrete_3.ogg',
  'footsteps/step_concrete_run_1.ogg',
  'footsteps/step_concrete_run_2.ogg',
  'footsteps/step_concrete_run_3.ogg',
  'footsteps/step_concrete_walk_1.ogg',
  'footsteps/step_concrete_walk_2.ogg',
  'footsteps/step_concrete_walk_3.ogg',
  'footsteps/step_dirt_run_1.ogg',
  'footsteps/step_dirt_run_2.ogg',
  'footsteps/step_dirt_run_3.ogg',
  'footsteps/step_dirt_walk_1.ogg',
  'footsteps/step_dirt_walk_2.ogg',
  'footsteps/step_dirt_walk_3.ogg',
  'footsteps/step_grass.ogg',
  'footsteps/step_grass_run_1.ogg',
  'footsteps/step_grass_run_2.ogg',
  'footsteps/step_grass_run_3.ogg',
  'footsteps/step_grass_walk_1.ogg',
  'footsteps/step_grass_walk_2.ogg',
  'footsteps/step_grass_walk_3.ogg',
  'footsteps/step_gravel_1.ogg',
  'footsteps/step_gravel_2.ogg',
  'footsteps/step_gravel_3.ogg',
  'footsteps/step_metal.ogg',
  'footsteps/step_metal_1.ogg',
  'footsteps/step_metal_2.ogg',
  'footsteps/step_metal_3.ogg',
  'footsteps/step_metal_run_1.ogg',
  'footsteps/step_metal_run_2.ogg',
  'footsteps/step_metal_run_3.ogg',
  'footsteps/step_metal_walk_1.ogg',
  'footsteps/step_metal_walk_2.ogg',
  'footsteps/step_metal_walk_3.ogg',
  'footsteps/step_sand.ogg',
  'footsteps/step_sand_1.ogg',
  'footsteps/step_sand_2.ogg',
  'footsteps/step_sand_3.ogg',
  'footsteps/step_sand_run_1.ogg',
  'footsteps/step_sand_run_2.ogg',
  'footsteps/step_sand_run_3.ogg',
  'footsteps/step_sand_walk_1.ogg',
  'footsteps/step_sand_walk_2.ogg',
  'footsteps/step_sand_walk_3.ogg',
  'footsteps/step_tallgrass_run_1.ogg',
  'footsteps/step_tallgrass_run_2.ogg',
  'footsteps/step_tallgrass_run_3.ogg',
  'footsteps/step_tallgrass_walk_1.ogg',
  'footsteps/step_tallgrass_walk_2.ogg',
  'footsteps/step_tallgrass_walk_3.ogg',
  'footsteps/step_wood.ogg',
  'footsteps/step_wood_1.ogg',
  'footsteps/step_wood_2.ogg',
  'footsteps/step_wood_3.ogg',
  'footsteps/step_wood_run_1.ogg',
  'footsteps/step_wood_run_2.ogg',
  'footsteps/step_wood_run_3.ogg',
  'footsteps/step_wood_walk_1.ogg',
  'footsteps/step_wood_walk_2.ogg',
  'footsteps/step_wood_walk_3.ogg',
  'footsteps/water_run.ogg',
  'footsteps/water_stop.ogg',
  'footsteps/water_walk.ogg',
  'footsteps/wood_run.ogg',
  'footsteps/wood_stop.ogg',
  'footsteps/wood_walk.ogg',
  'handling/bolt_catch.ogg',
  'handling/charge_rifle.ogg',
  'handling/charge_sniper.ogg',
  'handling/dry_fire.ogg',
  'handling/equip_pistol.ogg',
  'handling/equip_rifle.ogg',
  'handling/firemode_switch.ogg',
  'handling/hmg_reload_full.ogg',
  'handling/lmg_ads_in.ogg',
  'handling/lmg_ads_out.ogg',
  'handling/lmg_reload_full.ogg',
  'handling/lmg_reload_quick.ogg',
  'handling/lmg_swap.ogg',
  'handling/mag_in_rifle.ogg',
  'handling/mag_out_rifle.ogg',
  'handling/pistol_ads_in.ogg',
  'handling/pistol_ads_out.ogg',
  'handling/pistol_bolt.ogg',
  'handling/pistol_mag_in.ogg',
  'handling/pistol_mag_out.ogg',
  'handling/pistol_mag_slap.ogg',
  'handling/pistol_reload_full.ogg',
  'handling/pistol_reload_quick.ogg',
  'handling/pistol_swap.ogg',
  'handling/rifle_ads_in.ogg',
  'handling/rifle_ads_out.ogg',
  'handling/rifle_bolt.ogg',
  'handling/rifle_mag_in.ogg',
  'handling/rifle_mag_out.ogg',
  'handling/rifle_mag_slap.ogg',
  'handling/rifle_reload_full.ogg',
  'handling/rifle_reload_quick.ogg',
  'handling/rifle_swap.ogg',
  'handling/scope_click.ogg',
  'handling/scope_in.ogg',
  'handling/scope_out.ogg',
  'handling/shotgun_ads_in.ogg',
  'handling/shotgun_ads_out.ogg',
  'handling/shotgun_bolt.ogg',
  'handling/shotgun_mag_in.ogg',
  'handling/shotgun_mag_out.ogg',
  'handling/shotgun_mag_slap.ogg',
  'handling/shotgun_reload_full.ogg',
  'handling/shotgun_reload_quick.ogg',
  'handling/shotgun_swap.ogg',
  'handling/smg_ads_in.ogg',
  'handling/smg_ads_out.ogg',
  'handling/smg_bolt.ogg',
  'handling/smg_mag_in.ogg',
  'handling/smg_mag_out.ogg',
  'handling/smg_mag_slap.ogg',
  'handling/smg_reload_full.ogg',
  'handling/smg_reload_quick.ogg',
  'handling/smg_swap.ogg',
  'handling/sniper_ads_in.ogg',
  'handling/sniper_ads_out.ogg',
  'handling/sniper_bolt.ogg',
  'handling/sniper_mag_in.ogg',
  'handling/sniper_mag_out.ogg',
  'handling/sniper_mag_slap.ogg',
  'handling/sniper_reload_full.ogg',
  'handling/sniper_reload_quick.ogg',
  'handling/sniper_swap.ogg',
  'handling/swap_in.ogg',
  'handling/swap_out.ogg',
  'handling/tact_reload_chamber.ogg',
  'handling/tact_reload_mag_in.ogg',
  'handling/tact_reload_mag_out.ogg',
  'hitmarkers/hit_body.ogg',
  'hitmarkers/hit_headshot.ogg',
  'hitmarkers/kill_confirm.ogg',
  'hitmarkers/revive.ogg',
  'impacts/body_fall.ogg',
  'impacts/bullet_body_1.ogg',
  'impacts/bullet_body_2.ogg',
  'impacts/bullet_concrete.ogg',
  'impacts/bullet_dirt.ogg',
  'impacts/bullet_metal.ogg',
  'impacts/bullet_sand.ogg',
  'impacts/bullet_wood.ogg',
  'impacts/hit_arm.ogg',
  'impacts/hit_leg.ogg',
  'impacts/impact_glass.ogg',
  'impacts/impact_ground.ogg',
  'impacts/impact_metal.ogg',
  'impacts/impact_wall.ogg',
  'impacts/impact_wood.ogg',
  'loot/crate_close.ogg',
  'loot/crate_open.ogg',
  'suppressed/shot_suppressed_pistol.ogg',
  'suppressed/shot_suppressed_rifle.ogg',
  'ui/death_cue.ogg',
  'ui/team_ping.ogg',
  'ui/ui_back.ogg',
  'ui/ui_click.ogg',
  'ui/ui_confirm.ogg',
  'ui/ui_deny.ogg',
  'ui/ui_menu_close.ogg',
  'ui/ui_menu_open.ogg',
  'ui/ui_slider.ogg',
  'ui/ui_tab.ogg',
  'weapons/akm.ogg',
  'weapons/akm_supp.ogg',
  'weapons/aug.ogg',
  'weapons/aug_supp.ogg',
  'weapons/awm.ogg',
  'weapons/awm_supp.ogg',
  'weapons/beryl.ogg',
  'weapons/beryl_supp.ogg',
  'weapons/bizon.ogg',
  'weapons/bizon_supp.ogg',
  'weapons/crowbar.ogg',
  'weapons/deagle.ogg',
  'weapons/deagle_supp.ogg',
  'weapons/dp28.ogg',
  'weapons/dp28_supp.ogg',
  'weapons/groza.ogg',
  'weapons/groza_supp.ogg',
  'weapons/kar98.ogg',
  'weapons/kar98_supp.ogg',
  'weapons/m16a4.ogg',
  'weapons/m16a4_supp.ogg',
  'weapons/m24.ogg',
  'weapons/m249.ogg',
  'weapons/m249_supp.ogg',
  'weapons/m24_supp.ogg',
  'weapons/m416.ogg',
  'weapons/m416_supp.ogg',
  'weapons/machete.ogg',
  'weapons/mg3.ogg',
  'weapons/mg3_supp.ogg',
  'weapons/mini14.ogg',
  'weapons/mini14_supp.ogg',
  'weapons/mk14.ogg',
  'weapons/mk14_supp.ogg',
  'weapons/mosin.ogg',
  'weapons/mosin_supp.ogg',
  'weapons/mp5k.ogg',
  'weapons/mp5k_supp.ogg',
  'weapons/p18c.ogg',
  'weapons/p18c_supp.ogg',
  'weapons/p1911.ogg',
  'weapons/p1911_supp.ogg',
  'weapons/p92.ogg',
  'weapons/p92_supp.ogg',
  'weapons/pan.ogg',
  'weapons/qbu.ogg',
  'weapons/qbu_supp.ogg',
  'weapons/r45.ogg',
  'weapons/r45_supp.ogg',
  'weapons/s12k.ogg',
  'weapons/s1897.ogg',
  'weapons/s686.ogg',
  'weapons/scarl.ogg',
  'weapons/scarl_supp.ogg',
  'weapons/sks.ogg',
  'weapons/sks_supp.ogg',
  'weapons/slr.ogg',
  'weapons/slr_supp.ogg',
  'weapons/tommy.ogg',
  'weapons/tommy_supp.ogg',
  'weapons/ump45.ogg',
  'weapons/ump45_supp.ogg',
  'weapons/uzi.ogg',
  'weapons/uzi_supp.ogg',
  'weapons/vector.ogg',
  'weapons/vector_supp.ogg'
];
// تقسيم (المدير، ١١:١١): أصوات الماتش بس بتتسخّن قبل اللعب. الواجهة مش مستعجلة
// (مفيش قتال في القوائم)، فبتتسخّن بعد ما الماتش يبدأ في وقت فراغ — توفير رام على جهاز ضعيف.
export const WARM_MATCH = WARM_ALL.filter(p => p.indexOf('ui/') !== 0);
export const WARM_UI = WARM_ALL.filter(p => p.indexOf('ui/') === 0).concat(['free:door_open.ogg', 'free:door_close.ogg']);


const WARMED = new Set(WARM_ALL);

// preload the sounds the first minute of play needs
export const WARM = ['ui/ui_click.ogg', 'ui/ui_confirm.ogg', 'hitmarkers/hit_body.ogg',
  'hitmarkers/hit_headshot.ogg', 'hitmarkers/kill_confirm.ogg',
  'footsteps/step_concrete_1.ogg', 'footsteps/step_concrete_2.ogg', 'footsteps/step_concrete_3.ogg',
  'footsteps/sand_walk.ogg', 'footsteps/sand_run.ogg',
  'footsteps/step_metal_1.ogg', 'footsteps/step_gravel_1.ogg', 'footsteps/step_asphalt_1.ogg',
  'footsteps/step_wood_walk_1.ogg', 'impacts/bullet_concrete.ogg', 'impacts/bullet_sand.ogg',
  'loot/crate_open.ogg', 'loot/crate_close.ogg', 'ui/death_cue.ogg',
  'handling/rifle_reload_full.ogg', 'handling/rifle_swap.ogg', 'handling/rifle_ads_in.ogg',
  'handling/rifle_ads_out.ogg', 'handling/smg_reload_full.ogg', 'handling/pistol_reload_full.ogg',
  'handling/sniper_reload_full.ogg', 'handling/shotgun_reload_full.ogg', 'handling/lmg_reload_full.ogg',
  'weapons/m416.ogg', 'weapons/mp5k.ogg', 'weapons/s686.ogg', 'weapons/p92.ogg', 'weapons/m24.ogg', 'weapons/m249.ogg'];

// المستمعين بيتحطوا وقت تحميل الموديول نفسه، مش جوه initAudio:
// main.js بيربط unlockAudio بـ{once:true}، فلو أول لمسة حصلت قبل ما السكريبت يخلص،
// unlockAudio بيضيع للأبد والسياق مااتعملش خالص = صمت تام. ده مش هيحصل هنا.
try { if (typeof window !== 'undefined') armResume(); } catch (e) { /* ignore */ }
