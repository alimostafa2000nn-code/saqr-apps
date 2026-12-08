/* =============================================================================
   voice.js — الميكروفون جوّه اللعبة (تسجيل + سماع)

   التسجيل: getUserMedia (بياخد الصوت من مايك الموبايل بعد ما التطبيق يسمح)
            → AudioContext → تقليل المعدل لـ٨ كيلو → ADPCM → باكدج ٢٠ مللي.
   السماع:  ADPCM → عيّنات → AudioBuffer ٨ كيلو → جدولة على طول زمن حقيقي
            مع jitter buffer صغير (٦٠–١٨٠ مللي) عشان الصوت ما يتقطّعش.

   مفيش WebRTC ومفيش مكتبة صوت: كل حاجة كود عادي، شغالة أوفلاين.
   لو المايك مش متاح أو الصوت اتأخر: الصوت بيتقطع/بيقف — اللعبة تكمّل عادي.
   ============================================================================= */

import { RATE, FRAME_SAMPLES, encodeFrame, decodeFrame, downsample, rms, newState } from './adpcm.js';
import { b64enc, b64dec } from './wire.js';


/* ------------------------------------------------------------------ */
/* ٩٤٨ — أزرار الصوت في الواجهة                                        */
/* ------------------------------------------------------------------ */
/* hud بيعمل نشر لـwindow.__VOICE = {mic, spk, all} (١ = شغال، ٠ = مقفول)،
   ومحدش كان بيقراها، فالكتم كان رقم بيتغير وبس. هنا بنقراها وقت كل استخدام
   (مفيش تأخير polling) وبنطبّقها على المايك والسماعة. */
export function voiceGate() {
  let v = null;
  try { v = (typeof window !== 'undefined' && window.__VOICE) ? window.__VOICE : null; } catch (e) { v = null; }
  const all = !!(v && (v.all === 1 || v.all === true));
  const mic = !all && !(v && (v.mic === 0 || v.mic === false));
  const spk = !all && !(v && (v.spk === 0 || v.spk === false));
  return { mic, spk, all };
}
try { if (typeof window !== 'undefined') window.__VOICE_GATE = voiceGate; } catch (e) { /* ignore */ }

/* ٩٥٠: الجسر الحقيقي — أزرار الواجهة (window.__VOICE) بتتحوّل لنداء على __NET
   (mic('off') بيكتم المايك بمسار الصوت، وear('off') بيكتم السماع)، مش فلاج في الكود وبس.
   كل ٢٥٠ مللي، وبيتحرك بس لما الحالة تتغير. */
let BR_LAST = { mic: null, spk: null, mode: null };
function bridgeVoice() {
  try {
    if (typeof window === 'undefined' || !window.__NET) return;
    const N = window.__NET, g = voiceGate();
    if (g.mic !== BR_LAST.mic) {
      BR_LAST.mic = g.mic;
      try {
        const st = N.micState ? N.micState() : null;
        const mode = (st && st.mode) || BR_LAST.mode || 'all';
        BR_LAST.mode = mode;
        if (N.mic) N.mic(g.mic ? mode : 'off');
      } catch (e) { /* ignore */ }
    }
    if (g.spk !== BR_LAST.spk) {
      BR_LAST.spk = g.spk;
      try { if (N.ear) N.ear(g.spk ? 'on' : 'off'); } catch (e) { /* ignore */ }
    }
  } catch (e) { /* ignore */ }
}
try { if (typeof window !== 'undefined' && typeof setInterval === 'function') setInterval(bridgeVoice, 250); } catch (e) { /* ignore */ }

/* ------------------------------------------------------------------ */
/* التسجيل                                                             */
/* ------------------------------------------------------------------ */
export function createMic(opts) {
  const o = opts || {};
  const onFrame = o.onFrame || (() => {});
  const onLevel = o.onLevel || (() => {});
  const onState = o.onState || (() => {});

  let ctx = null, stream = null, node = null, src = null, gateTimer = 0;
  let state = newState();
  let seq = 0;
  let talking = false, running = false, lastTrackStates = [];
  let acc = null, accN = 0, need = FRAME_SAMPLES * 6;
  let frames = 0, dropped = 0, level = 0;

  /* بنجمّع عيّنات بمعدل الجهاز (٤٨ كيلو عادةً)، وأول ما يكمّل ٢٠ مللي
     بننزّلها لـ٨ كيلو ونعملها encode. */
  function push(samples, rate) {
    const r = rate / RATE;
    const want = Math.max(FRAME_SAMPLES, Math.round(FRAME_SAMPLES * r));
    if (!acc || need !== want) { acc = new Int16Array(want); accN = 0; need = want; }
    for (let i = 0; i < samples.length; i++) {
      acc[accN++] = Math.max(-32768, Math.min(32767, Math.round(samples[i] * 32767)));
      if (accN >= need) {
        const small = r > 1.01 ? downsample(acc, rate, RATE, FRAME_SAMPLES) : acc;
        level = rms(small);
        onLevel(level);
        if (talking && running && voiceGate().mic) {
          try { onFrame(encodeFrame(small, seq++ & 0xff, state)); frames++; }
          catch (e) { dropped++; }
        }
        accN = 0;
      }
    }
  }

  return {
    get running() { return running; },
    get talking() { return talking; },
    stats: () => ({ frames, dropped, rate: RATE, level }),
    /* حالات مسارات المايك الحقيقية: 'live' وقت التشغيل و'ended' بعد stop() */
    trackStates: () => (stream ? stream.getTracks().map(t => t.readyState) : lastTrackStates.slice()),
    level: () => level,
    setTalking(v) { talking = !!v; if (!talking) state = newState(); },
    async start() {
      if (running) return { ok: true };
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          onState('unsupported');
          return { ok: false, err: 'unsupported' };
        }
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true, noiseSuppression: true, autoGainControl: true,
            channelCount: 1, sampleRate: 48000,
          },
        });
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
        try { if (ctx.state === 'suspended') await ctx.resume(); } catch (e) {}
        src = ctx.createMediaStreamSource(stream);
        node = ctx.createScriptProcessor ? ctx.createScriptProcessor(2048, 1, 1) : null;
        if (!node) { onState('noscript'); return { ok: false, err: 'noscript' }; }
        node.onaudioprocess = e => {
          if (!running) return;
          try { push(e.inputBuffer.getChannelData(0), ctx.sampleRate); } catch (err) { dropped++; }
        };
        src.connect(node);
        node.connect(ctx.destination);   // لازم عشان الـprocessor يشتغل (مش بيطلع صوت)
        running = true;
        /* ٩٤٨: المايك المقفول من الزرار بيقفل المسار نفسه (مش بس الفريمات) */
        if (gateTimer) clearInterval(gateTimer);
        gateTimer = setInterval(() => {
          try {
            const on = voiceGate().mic;
            if (!stream) return;
            stream.getAudioTracks().forEach(t => { if (t.enabled !== on) t.enabled = on; });
          } catch (e) { /* ignore */ }
        }, 250);
        onState('on');
        return { ok: true };
      } catch (e) {
        onState('denied');
        return { ok: false, err: String((e && e.name) || e) };
      }
    },
    /* بعد ما التطبيق يرجع من الخلفية: لو الـAudioContext اتعلّق، نرجّعه.
       لو المسار نفسه اتقفل، بيرجّع false — واللي بينادي يعمل start() من جديد. */
    resume() {
      try {
        if (!running) return false;
        if (ctx && ctx.state === 'suspended') { ctx.resume(); return true; }
        return !!(stream && stream.getTracks().every(t => t.readyState === 'live'));
      } catch (e) { return false; }
    },
    stop() {
      running = false; talking = false;
      if (gateTimer) { try { clearInterval(gateTimer); } catch (e) { } gateTimer = 0; }
      try { if (stream) { stream.getTracks().forEach(t => t.stop()); lastTrackStates = stream.getTracks().map(t => t.readyState); } } catch (e) {}
      try { if (node) node.disconnect(); } catch (e) {}
      try { if (src) src.disconnect(); } catch (e) {}
      try { if (stream) stream.getTracks().forEach(t => t.stop()); } catch (e) {}
      try { if (ctx) ctx.close(); } catch (e) {}
      node = src = stream = ctx = null;
    },
  };
}

/* ------------------------------------------------------------------ */
/* السماع — لكل لاعب متكلم قناة لوحده                                 */
/* ------------------------------------------------------------------ */
export function createEar() {
  let ctx = null, muted = false;
  const chans = new Map();       // id -> {next, lastSeq, played}
  let played = 0;

  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      try { if (ctx.state === 'suspended') ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  return {
    get muted() { return muted; },
    setMuted(v) { muted = !!v; },
    stats: () => ({ played, chans: chans.size }),
    /* باكدج صوت واصل من لاعب */
    play(id, b64) {
      if (muted || !b64 || !voiceGate().spk) return 0;
      let bytes;
      try { bytes = b64dec(b64); } catch (e) { return 0; }
      const { pcm } = decodeFrame(bytes);
      const c = ac();
      let ch = chans.get(id);
      if (!ch) { ch = { next: 0, lastSeq: -1 }; chans.set(id, ch); }
      const buf = c.createBuffer(1, FRAME_SAMPLES, RATE);
      const data = buf.getChannelData(0);
      for (let i = 0; i < FRAME_SAMPLES; i++) data[i] = pcm[i] / 32768;
      const s = c.createBufferSource();
      s.buffer = buf;
      s.connect(c.destination);
      const now = c.currentTime;
      // تأخير بسيط عشان الشبكة: ٨٠ مللي، ولو اتأخر أكتر من ٣٥٠ نقلب من غير انتظار
      if (!ch.next || ch.next < now + 0.02 || ch.next > now + 0.5) ch.next = now + 0.08;
      try { s.start(ch.next); } catch (e) { return 0; }
      ch.next += FRAME_SAMPLES / RATE;
      played++;
      return 1;
    },
    /* اسم بسيط للاختبار: فك باكدج وبرجّع الـRMS من غير تشغيل */
    peek(b64) {
      try { return rms(decodeFrame(b64dec(b64)).pcm); } catch (e) { return 0; }
    },
    /* نفس الحاجة للسماعة: ترجيع الـAudioContext بعد الخلفية */
    resume() {
      try { if (ctx && ctx.state === 'suspended') { ctx.resume(); return true; } } catch (e) {}
      return !!(ctx && ctx.state === 'running');
    },
    state: () => (ctx ? ctx.state : 'none'),
    close() { try { if (ctx) ctx.close(); } catch (e) {} ctx = null; chans.clear(); },
  };
}

export { RATE, FRAME_SAMPLES };
