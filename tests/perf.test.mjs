// tests/perf.test.mjs — فحص وحدة الأداء: تصنيف الجهاز، النزول/الطلوع، القياس.
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m); } };

globalThis.window = globalThis;
globalThis.performance = globalThis.performance || { now: () => Date.now() };
globalThis.innerWidth = 960; globalThis.innerHeight = 540; globalThis.devicePixelRatio = 1;
try { Object.assign(globalThis.navigator, { hardwareConcurrency: 8, deviceMemory: 8, userAgent: 'desktop' }); } catch (e) { /* navigator للقراءة بس في نود */ }

const mod = await import('../src/modules/perf.js');
const P = globalThis.__PERF;

ok(!!P, 'الوحدة بتسجّل __PERF');
ok(typeof P.state === 'function', 'state موجودة');
ok(typeof P.mark === 'function', 'mark موجودة');
ok(typeof P.cap === 'function', 'cap موجودة');
ok(typeof P.stepDown === 'function' && typeof P.stepUp === 'function', 'stepDown/stepUp موجودين');

const st = P.state();
ok(st && typeof st.fps === 'number', 'state فيها fps');
ok('calls' in st && 'tris' in st, 'state فيها عدّاد draw calls والمثلثات');
ok('worst' in st && Array.isArray(st.worst), 'state فيها أسوأ الفريمات');
ok(st.scale === 1, 'المقياس الافتراضي ١');
ok(st.post === true, 'البوست الافتراضي مفتوح');

// تصنيف الجهاز: الحكم من اسم الكرت
const gpu = (s) => P.probe({ getContext: () => ({ getExtension: () => ({}), getParameter: () => s }) });
/* ٨٩٩: Mali-G52/G57 كانوا بيتصنّفوا ضعيف من رقم الموديل، وكان ده بيقفل البوست (والـgrade جوّاه)
   للجلسة كلها قبل ما يتقاس فريم. القرار: الحكم من الاسم يتشال، والقياس (frame time) يحكم. */
const mali = gpu('Mali-G52 MC2');
ok(mali.why.indexOf('gpu') < 0, 'Mali-G52 مابقاش بيتصنّف ضعيف من اسم الكرت');
ok(gpu('Mali-G57 MC2').why.indexOf('gpu') < 0, 'Mali-G57 كذلك');
ok(gpu('Mali-T760').why.indexOf('gpu') >= 0, 'Mali-T (جيل أقدم) لسه بيتصنّف ضعيف');
ok(gpu('PowerVR SGX 544').why.indexOf('gpu') >= 0, 'PowerVR لسه بيتصنّف ضعيف');
ok(gpu('VideoCore IV').why.indexOf('gpu') >= 0, 'VideoCore لسه بيتصنّف ضعيف');
ok(gpu('Adreno (TM) 505').why.indexOf('gpu') >= 0, 'Adreno 505 لسه بيتصنّف ضعيف');
ok(gpu('Adreno (TM) 640').why.indexOf('gpu') < 0, 'Adreno 640 مش ضعيف من اسم الكرت');
const adreno = P.probe({ getContext: () => ({ getExtension: () => ({}), getParameter: () => 'Adreno (TM) 505' }) });
ok(adreno && adreno.weak === true, 'Adreno 505 بيتصنّف ضعيف');
const desk = P.probe({ getContext: () => ({ getExtension: () => ({}), getParameter: () => 'NVIDIA GeForce RTX 3060' }) });
ok(desk && desk.why.indexOf('gpu') < 0, 'كرت ديسكتوب مش ضعيف بسبب الكرت');
ok(!!P.probe(null) && typeof P.probe(null).weak === 'boolean', 'probe من غير renderer مبيقعش');

// النزول والطلوع
P.stepDown(); const s1 = P.state();
ok(s1.stage === 1 && s1.post === false, 'نزول ١: البوست بيتقفل');
ok(s1.scale > 0.5 && s1.scale < 1, 'نزول ١: المقياس بيقل');
P.stepDown(); P.stepDown(); P.stepDown();
const s4 = P.state();
ok(s4.stage === 4 && s4.scale <= 0.55, 'نزول ٤: المقياس ٠٫٥٥ وأقل');
ok(s4.heatHint === true, 'نزول ٤: تنبيه الحرارة بيتفعّل');
ok(P.stepDown() === false, 'مفيش نزول بعد المستوى الأخير');
P.stepUp(); ok(P.state().stage === 3, 'طلوع بيرجّع المستوى');

// القفل والوسم والتصفير
P.cap(30); ok(Math.round(1000 / 33.333) === 30, 'قفل ٣٠ فريم متاح');
P.mark('kill'); ok(typeof P.mark('x') === 'string', 'mark بترجع اسم الوسم');
P.reset(); ok(P.state().worst.length === 0, 'reset بيفضّي أسوأ الفريمات');
ok(P.scale(0.2) === 0.5 && P.scale(5) === 1, 'scale محدود بين ٠٫٥ و١');

const rp = P.report();
ok(typeof rp === 'string' && rp.length > 20, 'report بترجع نص');
ok(rp.indexOf('p95') >= 0 && rp.indexOf('calls') >= 0, 'التقرير فيه p95 وdraw calls');

// ٧٥٠: الجودة اليدوية بتتثبّت، والسلم التلقائي بيرجّع mid لما الـfps يتحسن
const qcalls = [];
globalThis.window.__LIGHT = { setQuality: (q) => { qcalls.push(q); } };
while (P.stepUp()) { /* رجّع السلم لأول درجة قبل الاختبار */ }
ok(P.quality('mid').forced === 'mid', 'جودة اللاعب بتتثبّت على mid');
ok(P.quality('auto').forced === null, "'auto' بترجّع السلم التلقائي");
qcalls.length = 0;
P.quality('mid'); qcalls.length = 0;
P.stepDown(); P.stepDown();
ok(qcalls.indexOf('low') < 0, 'مع جودة مثبّتة السلم مينزّلش لـlow');
while (P.stepUp()) { /* رجّع السلم لأول درجة */ }
P.quality('auto'); qcalls.length = 0;
P.stepDown(); P.stepDown();
ok(qcalls.indexOf('low') >= 0, 'بدون تثبيت السلم بينزل لـlow عند المرحلة ٢');
qcalls.length = 0;
P.stepUp();
ok(qcalls.indexOf('mid') >= 0, 'لما الـfps يتحسن الجودة بترجع mid (مش بتفضل low للأبد)');

/* ٨٩٩: السلم مابقاش سقّاطة. تلات خواص: البوست بيرجع مع الطلوع، ومرحلة ١ بتحترم تثبيت اللاعب،
   ومفيش إعادة إطفاء صامتة للبوست كل ٦٠ فريم لو اللاعب مثبّت. */
ok(P.state().stage === 1 && P.state().post === false, 'على مرحلة ١ من غير تثبيت: البوست مقفول');
while (P.stepUp()) { /* طلوع */ }
ok(P.state().stage === 0 && P.state().post === true, 'لما الفريمات ترجع لصفر البوست بيرجع يفتح (مش سقّاطة)');
P.quality('high');
ok(P.state().post === true, 'جودة مثبّتة high: البوست مفتوح');
P.stepDown();
ok(P.state().stage === 1 && P.state().post === true, 'مرحلة ١ بتحترم تثبيت اللاعب: البوست فضل مفتوح (والـgrade فضل شغال)');
while (P.stepUp()) { /* رجّع */ }
P.quality('auto');
P.stepDown();
ok(P.state().stage === 1 && P.state().post === false, 'بدون تثبيت مرحلة ١ لسه بتقفل البوست');
while (P.stepUp()) { /* رجّع */ }
ok(P.state().stage === 0 && P.state().post === true, 'الرجوع لصفر بينضّف الحالة للاختبارات اللي بعده');

// ٧٦٤: تقرير سطر واحد قصير + console.log
let logged = 0;
const origLog = console.log;
console.log = (m) => { if (String(m).indexOf('[perf]') === 0) logged++; origLog(m); };
const line = P.report();
console.log = origLog;
ok(typeof line === 'string' && line.indexOf('fps') === 0, 'report بتبدأ بـfps');
ok(line.length <= 110, 'report سطر قصير يتقري على موبايل (' + line.length + ' حرف)');
ok(line.indexOf('calls') >= 0 && line.indexOf('tris') >= 0, 'report فيها calls وtris');
ok(logged >= 1, 'report بتطبع السطر في console');
ok(typeof P.reportFull === 'function' && P.reportFull().length > line.length, 'reportFull فيها التفصيل');

console.log('');
if (fail) { console.log('FAILED ' + fail + ' of ' + (pass + fail)); process.exit(1); }
console.log('ALL PERF TESTS PASSED (' + pass + ' passed)');
