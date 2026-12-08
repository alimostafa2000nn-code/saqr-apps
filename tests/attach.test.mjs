// اختبارات attach.js: مفتاح تشغيل/إطفاء الليزر + حفظه في localStorage.
// شغّله من جذر الريبو: node tests/attach.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم صغير للـDOM والتخزين (attach.js بيبني شاشة) ---------- */
const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '',
  classList: { add() { }, remove() { }, toggle() { } },
  appendChild() { }, addEventListener() { }, removeEventListener() { }, insertBefore() { },
  querySelector: () => mkEl(), querySelectorAll: () => [], setAttribute() { },
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
  getContext: () => ({ createRadialGradient: () => ({ addColorStop() { } }), fillRect() { }, fillStyle: '' }),
});
globalThis.document = {
  createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
const LS = new Map();
globalThis.localStorage = {
  getItem: k => (LS.has(k) ? LS.get(k) : null),
  setItem: (k, v) => LS.set(k, String(v)),
  removeItem: k => LS.delete(k),
};

const { get } = await import('../src/shared.js');
const A = await import('../src/modules/attach.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS ' + m)) : (fail++, console.log('FAIL ' + m)); };

// ١) الليزر شغال افتراضيًا لأي سلاح لسه مفيش له اختيار محفوظ
ok(A.laserOn('m416') === true, 'laser defaults to on for a weapon with no saved state');

// ٢) الإطفاء بيتحفظ تحت مفتاح مستقل عن مفتاح المرفقات
ok(A.setLaserOn('m416', false) === false, 'setLaserOn(false) turns the laser off');
ok(A.laserOn('m416') === false, 'laserOn() reports off after setLaserOn(false)');
const raw = JSON.parse(LS.get('maydan_laser_on') || '{}');
ok(raw && raw.by && raw.by.m416 === false, 'off state is persisted in maydan_laser_on');
ok(LS.get('maydan_attach_v1') === undefined, 'laser state does not touch the attachments key');

// ٣) التبديل بيرجع الحالة الجديدة
ok(A.toggleLaserOn('m416') === true, 'toggleLaserOn flips off -> on');
ok(A.toggleLaserOn('m416') === false, 'toggleLaserOn flips on -> off');

// ٤) الحالة لكل سلاح لوحده
ok(A.laserOn('akm') === true, 'other weapons keep their own default (on)');
ok(A.setLaserOn('akm', false) === false && A.laserOn('m416') === false && A.laserOn('akm') === false,
  'each weapon keeps its own switch');

// ٥) معرّف فاضي ميضربش حاجة
ok(A.setLaserOn('', true) === false, 'setLaserOn rejects an empty weapon id');

// ٦) الواجهة البرمجية بتعرض المفتاح بره (get('attach') / __ATTACH)
const api = get('attach') || globalThis.__ATTACH || null;
ok(!!api && typeof api.laserOn === 'function' && typeof api.setLaserOn === 'function'
  && typeof api.toggleLaserOn === 'function',
  'attach API exposes laserOn / setLaserOn / toggleLaserOn');

// ٧) مرفق الليزر نفسه لسه في خانته (الشعاع بيظهر بس لما يكون متركب)
ok(api && typeof api.get === 'function', 'attach API still exposes get(id) for the fitted check');


// ٨) صفر أقفال: مفيش أي مرفق مقفول بأي مستوى ولا أي قتلات مطلوبة
const slots = ['optic', 'muzzle', 'mag', 'grip', 'stock', 'laser', 'light'];
ok(slots.every(sl => A.isLocked('m416', sl) === false), 'no slot is locked on a fresh weapon (zero locks)');
ok(slots.every(sl => A.slotReq(sl) === 1), 'every slot requires level 1 (nothing gated)');
ok(slots.every(sl => A.killsLeft('m416', sl) === 0), 'no kills are required for any slot');
ok(A.setLaserOn('m416', true) && A.isLocked('m416', 'laser') === false, 'laser stays unlocked with the switch on');

console.log('\n' + pass + ' pass, ' + fail + ' fail');
process.exit(fail ? 1 : 0);   // attach.js بيسيب مؤقتات شغالة، فبنقفل العملية صريح
