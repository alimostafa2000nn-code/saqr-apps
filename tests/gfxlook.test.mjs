// اختبارات gfxlook.js من غير متصفح: node tests/gfxlook.test.mjs
const mkEl = () => ({ style: { cssText: '' }, dataset: {}, children: [], textContent: '', innerHTML: '',
  classList: { add() { }, remove() { } }, appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }) });
globalThis.document = { createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { } };
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
globalThis.localStorage = { getItem: () => null, setItem() { } };

const { registry } = await import('../src/shared.js');
const g = await import('../src/modules/gfxlook.js');
const T = g.__test;

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(!!registry.get('gfxlook'), 'gfxlook module registered');
ok(!!globalThis.__LOOK, '__LOOK hook exists');

// ٨ — التدرّج اللوني
ok(T.gradeFor('mid') === 'none', 'التدرّج مقفول افتراضيًا (مفيش فلتر على الكانفس)');
ok(T.gradeFor('mid') === T.gradeFor(undefined), 'unknown quality falls back to mid');

// ٢٢ — الحافة الحمراء
ok(T.vignetteFor(10, 100) < T.vignetteFor(45, 100), 'bigger hit = stronger edge');
ok(T.vignetteFor(0, 20) > 0.08 && T.vignetteFor(0, 20) <= 0.15, 'low hp keeps the edge on, capped at VIG_MAX=0.15');
ok(T.vignetteFor(0, 0) === 0, 'hp=0 من غير ضرر = مفيش حافة (باج الطبقة الحمرا)');
ok(T.vignetteFor(undefined, undefined) === 0, 'hp مش رقم = مفيش حافة');
ok(T.vignetteFor(0, 100) === 0, 'full hp = no edge');
ok(T.vignetteFor(999, 100) <= 0.4 + 1e-9, 'edge is capped at 0.4 so the screen stays readable');

// ٧٩١ — ترتيب مستطيلات الأثر بيلف على البركة
ok(T.printSlot(0, 48) === 0 && T.printSlot(48, 48) === 0 && T.printSlot(49, 48) === 1, 'print pool wraps');

// ٢٤ — مكان التجربة
ok(T.LOOK_SPOT && typeof T.LOOK_SPOT.x === 'number' && typeof T.LOOK_SPOT.yaw === 'number', 'look spot has a fixed position');

// الهوك
const st = globalThis.__LOOK.state();
ok(st.mountains === false || st.mountains === true, 'state reports mountains');
ok(typeof st.prints === 'number' && typeof st.shadows === 'number', 'state reports counters');
ok(typeof globalThis.__LOOK.grade('low') === 'string', 'grade can be switched at runtime');

console.log('\n' + (fail ? 'GFXLOOK TESTS FAILED' : 'ALL GFXLOOK TESTS PASSED') + ' (' + pass + ' passed' + (fail ? ', ' + fail + ' failed' : '') + ')');
process.exit(fail ? 1 : 0);
