// ٩١٩ج: النوع غير المسجّل في SURF كان بيقع على 'default' (حجر باهت) في صمت تام.
// القاعدة: يصرخ مرة واحدة لكل نوع، باسم النوع، ويفضل يرجع default. النوع المسجّل مايصرخش.
const ctx = new Proxy({}, { get: () => () => ctx, set: () => true });
const cv = () => ({ width: 1, height: 1, style: {}, getContext: () => ctx, toDataURL: () => 'data:,', addEventListener() {}, removeEventListener() {}, dispatchEvent() {}, setAttribute() {}, complete: true, naturalWidth: 1, naturalHeight: 1 });
globalThis.Image = cv;
globalThis.document = { createElement: cv, createElementNS: cv, getElementById: () => null, querySelector: () => null,
  querySelectorAll: () => [], body: { appendChild() {}, style: {} }, documentElement: { style: {} }, addEventListener() {} };
globalThis.window = globalThis; globalThis.self = globalThis;
if (!globalThis.navigator) globalThis.navigator = { userAgent: 'node' };

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

let mod = null;
try { mod = await import('../src/modules/lighting.js'); }
catch (e) { console.log('IMPORT FAIL', String(e.message).slice(0, 240)); }

if (mod && mod.normKind) {
  const warns = [];
  const realWarn = console.warn;
  console.warn = (...a) => warns.push(a.join(' '));
  mod.resetKindWarns();

  const r1 = mod.normKind('kind_nobody_registered', null);
  ok(r1 === 'default', 'النوع المجهول بيرجع default (السلوك القديم ماتغيّرش)');
  ok(warns.length === 1, 'صرخ مرة واحدة (warns=' + warns.length + ')');
  ok(/kind_nobody_registered/.test(warns[0] || ''), 'الصرخة فيها اسم النوع نفسه');

  mod.normKind('kind_nobody_registered', null);
  mod.normKind('kind_nobody_registered', null);
  ok(warns.length === 1, 'نفس النوع مايصرخش تاني (warns=' + warns.length + ')');

  const known = mod.normKind('default', null);
  ok(known === 'default' && warns.length === 1, 'النوع المسجّل مابيصرخش');

  mod.normKind('kind_second_unknown', null);
  ok(warns.length === 2, 'نوع مجهول تاني بيصرخ بتاعه هو كمان');
  ok(mod.kindWarns().length === 2, 'القائمة فيها النوعين (' + mod.kindWarns().join(',') + ')');

  console.warn = realWarn;
} else {
  ok(false, 'normKind مش متصدّر من lighting.js');
}
console.log((fail ? 'RED ' : 'GREEN ') + pass + '/' + (pass + fail));
process.exit(fail ? 1 : 0);
