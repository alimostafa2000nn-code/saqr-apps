// tests/audiodiag.test.mjs — نصوص التشخيص اللي بتظهر في شاشة الإعدادات
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS ' + m)) : (fail++, console.log('FAIL ' + m)); };

globalThis.window = globalThis;
globalThis.document = { querySelector: () => null, createElement: () => ({ style: {}, addEventListener() { }, appendChild() { } }) };
globalThis.AudioContext = class { constructor() { this.state = 'running'; this.currentTime = 0; this.sampleRate = 44100; this.destination = {}; } createGain() { return { connect() { }, gain: { value: 0 } }; } createDelay() { return { connect() { } }; } resume() { return Promise.resolve(); } };

const M = await import('../src/modules/audiodiag.js');
const L = M.diagLines;

ok(typeof L === 'function', 'diagLines موجودة');

const base = { ctx: 'running', muted: false, warm: { ok: 243, total: 243, failed: 0 }, missing: [], errors: [] };
const l1 = L(base);
ok(l1[0].indexOf('شغال') >= 0, 'سياق شغال → «حالة الصوت: شغال»');
ok(l1[1].indexOf('٢٤٣') >= 0 && l1[1].indexOf('٠') >= 0, 'العدد بيتكتب بالأرقام العربية');

const l2 = L({ ...base, muted: true });
ok(l2[0].indexOf('مقفول من الإعدادات') >= 0, 'muted → «الصوت مقفول من الإعدادات»');

const l3 = L({ ...base, ctx: 'suspended' });
ok(l3[0].indexOf('دوس على أي مكان') >= 0, 'suspended → نص واضح للمستخدم يدوس');

const l4 = L({ ...base, ctx: 'none' });
ok(l4[0].indexOf('ماشتغلش') >= 0, 'ctx=none → رسالة إن الصوت ماشتغلش');

const l5 = L({ ...base, warm: { ok: 200, total: 243, failed: 43 } });
ok(l5[1].indexOf('٤٣') >= 0, 'الملفات الفاشلة بتظهر');

const l6 = L({ ...base, missing: ['weapons/x.ogg'] });
ok(l6.some(x => x.indexOf('ملفات ناقصة') >= 0), 'الملفات الناقصة بتظهر');

const l7 = L({ ...base, errors: [{ where: 'resume', msg: 'NotAllowedError' }] });
ok(l7.some(x => x.indexOf('آخر خطأ') >= 0 && x.indexOf('NotAllowedError') >= 0), 'آخر خطأ بيتعرض');

ok(L(null)[0].indexOf('مش متاح') >= 0, 'من غير بيانات → رسالة مفهومة');

console.log('');
if (fail) { console.log('AUDIODIAG TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)'); process.exit(1); }
console.log('ALL AUDIODIAG TESTS PASSED (' + pass + ' passed)');
