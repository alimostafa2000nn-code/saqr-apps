// state() على S.cfg = null — node tests/modes-state.test.mjs
// الباج: modes.js:1515 noBots كان بيقرا S.cfg.noBots من غير حارس،
// و main.js بينادي modes.state() في أول startMatch قبل _mstart (S.cfg لسه null).
// الدرس: `x() || {}` مش حارس — بيمسك undefined مش throw جوه الدالة.
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const M = await import('../src/modules/modes.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const api = M.init({});

/* 1) الحالة الحقيقية: مفيش startMatch لسه، S.cfg = null */
let threw = null, s = null;
try { s = api.state(); } catch (e) { threw = e; }
ok(!threw, 'state() على cfg=null مابيرميش' + (threw ? ' — رمى: ' + threw.message : ''));
ok(s && typeof s === 'object', 'state() على cfg=null بترجع كائن');
ok(s && s.rules && s.rules.noBots === false, 'noBots=false على cfg=null');
ok(s && s.rules && s.rules.nvg === false, 'nvg=false على cfg=null');
ok(s && s.rules && s.rules.hardcore === false, 'hardcore=false على cfg=null');
ok(s && s.rules && s.rules.weaponClass === null, 'weaponClass=null على cfg=null');
ok(s && s.timeText === '', 'timeText فاضية على cfg=null');
ok(s && typeof s.phase === 'string', 'phase نص قبل أي ماتش — القيمة: ' + (s && s.phase));
ok(s && s.mode === null, 'mode=null قبل أي ماتش');
ok(s && Array.isArray(s.players) === false && typeof s.players === 'number', 'players رقم');

/* 2) نفس النداء بعد startMatch عادي — القيم لسه صح */
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
const a = api.state();
ok(a.rules.noBots === true, 'ماتش عادي من غير noBots صريح = بوتات مطفية (افتراضي البوابة)');
ok(a.rules.nvg === false, 'nvg=false في ماتش عادي');

/* 3) والقيمة بتتقرا لما تتحط */
M.start({ mode: 'classic', playerCount: 6, countdown: 0, noBots: true });
ok(api.state().rules.noBots === true, 'noBots=true لما بتتحط');

console.log(`\n${pass} pass · ${fail} fail`);
if (fail) process.exit(1);
