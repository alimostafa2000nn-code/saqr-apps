// ٩٤٩: كسر الدرع بينده العينة المخصّصة مرة واحدة عند dur<=0
import { readFileSync } from 'node:fs';
const L = readFileSync(new URL('../src/modules/lootinv.js', import.meta.url), 'utf8');
const A = readFileSync(new URL('../src/modules/audio_free.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(/try \{ af\.armorBreak\(\{ volume: 1 \}\); \} catch \(e\) \{\}/.test(L), 'armorBreakFx بينده af.armorBreak');
ok(!/af\.ui\('toggle'/.test(L), 'اللفّة القديمة (هيتة + كليك) اتشالت من لحظة الكسر');
const blk = L.match(/if \(item\.dur <= 0\) \{[\s\S]{0,200}?\n    \}/);
ok(!!blk && /armorBreakFx\(kind, item\.lvl\)/.test(blk[0]), 'النداء جوّه فرع dur<=0 (مرة واحدة لكل كسر، مش كل ضربة)');
const n = (L.match(/armorBreakFx\(/g) || []).length;
ok(n === 2, 'armorBreakFx معرّفة + منادية مرة واحدة بس (العدد: ' + n + ')');
ok(/export function armorBreak\(opts = \{\}\)/.test(A), 'audio_free بتصدّر armorBreak');
console.log(fail ? 'FAILED ' + fail : 'ALL OK ' + pass);
process.exit(fail ? 1 : 0);
