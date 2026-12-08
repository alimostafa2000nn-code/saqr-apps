/* =============================================================================
   adpcm.js — كودك صوت بسيط للميكروفون جوّه اللعبة (IMA ADPCM 4-bit)

   ليه ADPCM ومش WebRTC/Opus؟
   - WebRTC محتاج signaling وسيرفر، وإحنا على هوت سبوت بدون نت.
   - مفيش مكتبات صوت في التطبيق، والـAPK لازم يفضل أوفلاين.
   - ADPCM بيتفك ويتعمله encode بكود عادي (مفيش WASM)، ٤ بت لكل عيّنة:
     ١٦٠٠٠ عيّنة/ث × ٤ بت = ٨ كيلوبايت/ث لكل لاعب (٦٤ كيلوبت/ث).

   كل باكدج = ٢٠ مللي ثانية (٣٢٠ عيّنة) وبيبدأ بـ٤ بايت حالة
   [seq, pred(2), idx] عشان لو باكدج ضاع، اللي بعده يفك لوحده من غير ما الصوت يبوظ.
   ============================================================================= */

const STEP = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45,
  50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230,
  253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963,
  1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327,
  3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442,
  11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794,
  32767,
];
const INDEX = [-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8];

export const RATE = 16000;           // عيّنة/ثانية (كان ٨٠٠٠ — الصوت بقى أوضح)
export const FRAME_SAMPLES = 320;    // ٢٠ مللي ثانية
export const FRAME_BYTES = 4 + FRAME_SAMPLES / 2;   // ١٦٤ بايت

export function newState(pred = 0, idx = 0) { return { pred, idx }; }

function clampPred(v) { return v > 32767 ? 32767 : v < -32768 ? -32768 : v; }
function clampIdx(v) { return v < 0 ? 0 : v > 88 ? 88 : v; }

/* عيّنة → ٤ بت */
export function encodeSample(sample, st) {
  let step = STEP[st.idx];
  let diff = sample - st.pred;
  let nib = 0;
  if (diff < 0) { nib = 8; diff = -diff; }
  let vpdiff = step >> 3;
  if (diff >= step) { nib |= 4; diff -= step; vpdiff += step; }
  step >>= 1;
  if (diff >= step) { nib |= 2; diff -= step; vpdiff += step; }
  step >>= 1;
  if (diff >= step) { nib |= 1; vpdiff += step; }
  if (nib & 8) st.pred = clampPred(st.pred - vpdiff);
  else st.pred = clampPred(st.pred + vpdiff);
  st.idx = clampIdx(st.idx + INDEX[nib]);
  return nib;
}

/* ٤ بت → عيّنة */
export function decodeSample(nib, st) {
  const step = STEP[st.idx];
  let vpdiff = step >> 3;
  if (nib & 1) vpdiff += step >> 2;
  if (nib & 2) vpdiff += step >> 1;
  if (nib & 4) vpdiff += step;
  if (nib & 8) st.pred = clampPred(st.pred - vpdiff);
  else st.pred = clampPred(st.pred + vpdiff);
  st.idx = clampIdx(st.idx + INDEX[nib]);
  return st.pred;
}

/* ١٦٠ عيّنة Int16 → ٨٤ بايت (seq + pred + idx + ٨٠ بايت) */
export function encodeFrame(pcm, seq, state) {
  const out = new Uint8Array(FRAME_BYTES);
  const st = state || newState();
  out[0] = seq & 0xff;
  out[1] = st.pred & 0xff;
  out[2] = (st.pred >> 8) & 0xff;
  out[3] = st.idx & 0xff;
  for (let i = 0; i < FRAME_SAMPLES; i++) {
    const nib = encodeSample(pcm[i] | 0, st);
    if (i & 1) out[4 + (i >> 1)] |= nib << 4;
    else out[4 + (i >> 1)] = nib;
  }
  return out;
}

/* ١٦٤ بايت → ٣٢٠ عيّنة Int16 + الحالة اللي بعدها */
export function decodeFrame(bytes) {
  const pcm = new Int16Array(FRAME_SAMPLES);
  if (!bytes || bytes.length < FRAME_BYTES) return { pcm, seq: -1, state: newState() };
  const seq = bytes[0];
  const st = newState((bytes[1] | (bytes[2] << 8)) << 16 >> 16, bytes[3]);
  for (let i = 0; i < FRAME_SAMPLES; i++) {
    const b = bytes[4 + (i >> 1)];
    const nib = (i & 1) ? (b >> 4) & 0x0f : b & 0x0f;
    pcm[i] = decodeSample(nib, st);
  }
  return { pcm, seq, state: st };
}

/* ---------- تحويل المعدل ----------
   ٤٨٠٠٠/٤٤١٠٠ → ١٦٠٠٠: متوسط بسيط كل خطوة (low-pass بسيط) وبعده أخذ عيّنة.
   مش مثالي، بس بيشيل الـaliasing اللي بيخلّي الصوت يبقى حديد. */
export function downsample(input, fromRate, toRate, outLen) {
  const ratio = fromRate / toRate;
  const n = outLen || Math.floor(input.length / ratio);
  const out = new Int16Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * ratio), b = Math.min(input.length, Math.floor((i + 1) * ratio));
    let sum = 0, c = 0;
    for (let j = a; j < b; j++) { sum += input[j]; c++; }
    const v = c ? sum / c : 0;
    out[i] = v > 32767 ? 32767 : v < -32768 ? -32768 : v | 0;
  }
  return out;
}

/* RMS — لعدّاد مستوى الصوت في الواجهة وللاختبارات */
export function rms(pcm) {
  if (!pcm || !pcm.length) return 0;
  let s = 0;
  for (let i = 0; i < pcm.length; i++) s += pcm[i] * pcm[i];
  return Math.sqrt(s / pcm.length);
}
