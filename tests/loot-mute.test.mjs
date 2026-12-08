// اختبارات ألوان اللوت الباهتة — node tests/loot-mute.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const _el = () => ({ getContext: () => null, style: {}, setAttribute() {}, addEventListener() {}, removeEventListener() {}, width: 1, height: 1, src: '' });
globalThis.document = { createElementNS: _el, createElement: _el };
globalThis.HTMLImageElement = function () {};
globalThis.window = globalThis;
const L = await import('../src/modules/lootinv.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const ch = (c) => { const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255; return Math.max(r, g, b) - Math.min(r, g, b); };
const lum = (c) => { const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255; return (r + g + b) / 3; };
for (const [name, src] of [['بنفسجي مستوى ٢', 0x9b6bff], ['بوست سماوي', 0x4fc3f7], ['ذهبي مستوى ٣', 0xe8c060]]) {
  const m = L.mute(src);
  ok(ch(m) <= ch(src) * 0.65, name + ': التشبّع نزل (' + ch(src) + ' → ' + ch(m) + ')');
  ok(lum(m) >= lum(src), name + ': مافيش تغميق (' + Math.round(lum(src)) + ' → ' + Math.round(lum(m)) + ')');
}
ok(L.mute(0x9b6bff) !== L.mute(0x4fc3f7), 'التصنيف لسه بيفرّق بين الأنواع');
console.log('');
console.log(fail === 0 ? 'ALL LOOT-MUTE TESTS PASSED (' + pass + ' passed)' : 'LOOT-MUTE TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
