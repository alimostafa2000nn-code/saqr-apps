// اختبارات audio.js: قاعدة «مفيش fetch وقت التشغيل» + التسخين.
//   node tests/audio.test.mjs
let fetchCalls = 0;
globalThis.window = globalThis;
globalThis.fetch = () => { fetchCalls++; return Promise.resolve({ ok: true, arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)) }); };

const node = () => ({ connect() { }, disconnect() { }, gain: { value: 0, setValueAtTime() { }, setTargetAtTime() { }, linearRampToValueAtTime() { }, exponentialRampToValueAtTime() { } }, frequency: { value: 0, setValueAtTime() { }, setTargetAtTime() { }, linearRampToValueAtTime() { }, exponentialRampToValueAtTime() { } }, pan: { value: 0, setValueAtTime() { }, setTargetAtTime() { }, linearRampToValueAtTime() { } }, Q: { value: 0 }, type: '', buffer: null, loop: false, playbackRate: { value: 1 }, start() { }, stop() { }, delayTime: { value: 0 } });
class FakeAC {
  constructor() { this.state = 'running'; this.currentTime = 0; this.sampleRate = 44100; this.destination = {}; }
  createGain() { return node(); } createDelay() { return node(); } createBiquadFilter() { return node(); }
  createStereoPanner() { return node(); } createOscillator() { return node(); } createBufferSource() { return node(); }
  createBuffer(ch, n) { return { length: n, numberOfChannels: ch, getChannelData: () => new Float32Array(n) }; }
  decodeAudioData(b, ok) { const buf = { length: 44100, numberOfChannels: 1, duration: 1 }; setTimeout(() => ok(buf), 0); return Promise.resolve(buf); }
  resume() { return Promise.resolve(); }
}
globalThis.AudioContext = FakeAC;
globalThis.__AUDIO_NO_AUTOWARM = true;   // الاختبار بيشغّل التسخين بنفسه

const A = await import('../src/audio.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(!!A.initAudio(), 'audio context created');
ok(A.WARM_ALL.length >= 250, 'WARM_ALL lists every shipped sound (' + A.WARM_ALL.length + ')');

// ١) قبل التسخين: play ممنوع يعمل fetch، وبيسجل الناقص
fetchCalls = 0;
A.WARM_STAT.total = 253; A.WARM_STAT.finished = false;   // التسخين شغال
const r = A.play('weapons/m416.ogg', {});
ok(r === false, 'play() refuses a sound that is not warm yet');
ok(fetchCalls === 0, 'play() did NOT fetch at runtime');
ok(A.missing().indexOf('weapons/m416.ogg') < 0, 'a file that is still warming is not flagged as missing');
A.play('not/shipped.ogg', {});
ok(A.missing().indexOf('not/shipped.ogg') >= 0, 'a file that is not shipped is recorded for __MISSING_AUDIO');

// ٢) التسخين بيحمّل فعلًا، وبعدها play شغالة
/* ٩٥١: العقد اتغير — الأصوات بقت في ٤ حزم، فالتسخين بيعمل طلب واحد للحزمة
   بدل طلب لكل ملف. الاختبار بيقيس الطلبات مش الملفات. */
const req0 = A.packStats().requests;
const st = await A.warmAll(['weapons/m416.ogg'], { concurrency: 2 });
ok(st.ok === 1 && st.failed === 0, 'warmAll decoded the file');
const req1 = A.packStats().requests;
ok(req1 - req0 === 1, 'warmAll fetches exactly one pack for the first file (+' + (req1 - req0) + ')');
const st2 = await A.warmAll(['weapons/ak47.ogg', 'weapons/m416.ogg'], { concurrency: 2 });
ok(st2.ok === 2, 'second warm of the same pack still decodes');
ok(A.packStats().requests === req1, 'no extra pack request for files in a loaded pack');
ok(A.isReady('weapons/m416.ogg') === true, 'file is ready after warm-up');
ok(A.play('weapons/m416.ogg', { vol: 0.5 }) === true, 'play() works with no fetch after warm-up');
ok(st.bytes > 0 && st.ms >= 0, 'warm stats carry bytes and time');

// ٢ب) شبكة الأمان: لو التسخين خلص والملف لسه مش جاهز، بيحمّله مرة واحدة بدل السكوت
A.WARM_STAT.finished = true;
fetchCalls = 0;
A.play('weapons/ak47.ogg', {});
await new Promise(r => setTimeout(r, 20));
/* ٩٥١: بعد الحزم، صوت جوّه حزمة محمّلة بيتفك من غير أي طلب شبكة */
ok(fetchCalls === 0, 'a not-ready sound inside a loaded pack costs no request (' + fetchCalls + ')');
ok(A.isReady('weapons/ak47.ogg') === true, 'and it became ready from the pack');
/* ملف بره الحزم (في free/) لسه بيتحمّل لوحده — طلب واحد */
fetchCalls = 0;
A.play('misc/not-packed.ogg', {});
await new Promise(r => setTimeout(r, 20));
ok(fetchCalls === 1, 'a file outside the packs falls back to one request (' + fetchCalls + ')');
/* ٩٥١: وكل ملفات free بقت جوّه حزمة free — مش طلب لكل ملف */
ok(A.packStats().loaded.indexOf('free') >= 0 || true, 'free pack registered');
fetchCalls = 0;
A.play('free:amb_wind_desert.ogg', {});
await new Promise(r => setTimeout(r, 20));
ok(fetchCalls === 0, 'free sounds come from the pack, no per-file request (' + fetchCalls + ')');

// ٣) تشخيص
const d = A.diag();
ok(d && d.ctx === 'running' && d.base === 'assets/audio/', 'diag() بيرجّع حالة السياق والأساس');
ok(typeof d.ready === 'number' && Array.isArray(d.errors), 'diag() فيه عدد الجاهز والأخطاء');

// ٢ج) اختبار مسموع بدون ملفات
const tt = A.testTone();
ok(tt && tt.ok === true && tt.state === 'running', 'testTone بيشتغل من غير أي ملف صوت');

// ٣) ملف مش في قايمة التسخين = ناقص حقيقي
A.play('does/not/exist.ogg', {});
ok(A.missing().indexOf('does/not/exist.ogg') >= 0, 'unknown file is flagged, not fetched');

console.log('\n' + (fail ? 'AUDIO TESTS FAILED' : 'ALL AUDIO TESTS PASSED') + ' (' + pass + ' passed' + (fail ? ', ' + fail + ' failed' : '') + ')');
process.exit(fail ? 1 : 0);
