// ٩٣٨: أصوات الخطو كانت بتتقلب لأن Shift بقى هرولة. الحارس على القرار نفسه.
import { readFileSync } from 'node:fs';
import { isRunning, RUN_SPEED } from '../src/modules/runstate.js';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(isRunning({ sprint: 1 }, {}) === true, 'P.sprint=1 → جري');
ok(isRunning({ sprint: 0 }, { ShiftLeft: true }) === false, 'P.sprint=0 مع Shift مضغوط → هرولة (Shift مابيغلبش)');
ok(isRunning({ v: 6.0 }, {}) === true, 'سرعة ٦٫٠ → جري');
ok(isRunning({ v: 4.8 }, { ShiftLeft: true }) === false, 'سرعة ٤٫٨ (هرولة) مع Shift → هرولة');
ok(isRunning({ v: { x: 0, z: 6.1 } }, {}) === true, 'متجه سرعة بطول ٦٫١ → جري');
ok(isRunning({}, { ShiftRight: true }) === true, 'احتياطي: Shift لما مفيش sprint ولا سرعة');
ok(isRunning(null, null) === false, 'من غير لاعب → هرولة');
ok(RUN_SPEED > 4.8 && RUN_SPEED < 6.0, 'حد الجري بين الهرولة والجري: ' + RUN_SPEED);

const S = readFileSync(new URL('../src/modules/surfacesfx.js', import.meta.url), 'utf8');
ok(/isRunning\(P, game\.keys\)/.test(S), 'surfacesfx بيسأل isRunning');
ok(!/keys\.Shift(Left|Right)/.test(S), 'surfacesfx مابقاش يقرا Shift بنفسه');
console.log('');
console.log(fail ? 'RUNSTATE FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'RUNSTATE OK (' + pass + ')');
if (fail) process.exitCode = 1;
