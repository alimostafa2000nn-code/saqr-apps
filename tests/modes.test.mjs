// اختبار إضافات أوضاع اللعب في modes.js — node tests/modes.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const M = await import('../src/modules/modes.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const api = M.init({});

/* 159/160/161/326/332/349/533: تقييد السلاح */
M.start({ mode: 'sniper', playerCount: 6, countdown: 0 });
let c = api.config();
ok(c.weaponClass && c.weaponClass.indexOf('sniper') >= 0, '159: sniper-only mode restricts weapons');
M.start({ mode: 'knife', playerCount: 6, countdown: 0 });
ok(api.config().weaponClass.join() === 'melee', '326: knife-only mode restricts to melee');
M.start({ mode: 'pistol', playerCount: 6, countdown: 0 });
ok(api.config().weaponClass.join() === 'pistol', '161: pistol-only mode');
M.start({ mode: 'shotgun', playerCount: 6, countdown: 0 });
ok(api.config().weaponClass.indexOf('shotgun') >= 0, '160: shotgun mode');

/* 170/318: هاردكور */
M.start({ mode: 'hardcore', playerCount: 6, countdown: 0 });
c = api.config();
ok(c.hardcore === true, '170: hardcore doubles damage');
ok(c.noHud === true, '318: hardcore hides the crosshair/hud');
ok(c.respawn === 'tickets', '170: hardcore keeps a short respawn budget');

/* 327: سباق الأسلحة */
M.start({ mode: 'gunGame', playerCount: 6, countdown: 0 });
ok(api.config().ladder === 8, '327: gun game ladder has 8 weapons');
ok(api.state().mode === 'gunGame', '327: gun game starts');

/* 531/532/339: الجولات */
M.start({ mode: 'tdm', playerCount: 6, countdown: 0, rounds: 5, roundMinutes: 3 });
c = api.config();
ok(c.rounds === 5, '531: round count is configurable');
ok(c.roundMinutes === 3, '532: round time is configurable');
M.start({ mode: 'tdm', playerCount: 6, countdown: 0, rounds: 99 });
ok(api.config().rounds === 9, '531: round count is clamped');

/* 534/319: اللوت */
M.start({ mode: 'classic', playerCount: 6, countdown: 0, lootLevel: 'high' });
ok(api.config().lootLevel === 'high', '534: loot level high');
M.start({ mode: 'classic', playerCount: 6, countdown: 0, lootLevel: 'weird' });
ok(api.config().lootLevel === null, '534: bad loot level ignored');

/* 167/168: الجو */
M.start({ mode: 'classic', playerCount: 6, countdown: 0, weather: 'night' });
ok(api.config().weather === 'night', '167: night mode');
M.start({ mode: 'classic', playerCount: 6, countdown: 0, weather: 'sandstorm' });
ok(api.config().weather === 'sandstorm', '168: sandstorm mode');

/* 154/155/156: ريد زون وأردروب */
M.start({ mode: 'classic', playerCount: 6, countdown: 0, redZone: true, airdrop: true });
c = api.config();
ok(c.redZone === true, '154: red zone toggle');
ok(c.airdrop === true, '155: airdrop toggle');

/* 581/582/290/510: بونص ودروجات البوتات */
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
c = api.config();
ok(c.firstKillBonus && c.lastKillBonus, '581/582: first and last kill bonus on by default');
ok(c.botRamp === true, '510: bot difficulty ramps during the match');
ok(c.easyStart === true, '290: gentle bots for the first matches');

/* 546: شاشة القوانين */
M.start({ mode: 'sniper', playerCount: 6, countdown: 0 });
const L = M.rulesLines();
ok(Array.isArray(L) && L.length >= 5, '546: rules screen has 5+ lines');
ok(L.some(x => x.k === 'rules_weapons'), '546: rules screen lists the weapon restriction');

/* الأوضاع القديمة ما اتكسرتش */
M.start({ mode: 'classic', playerCount: 8, countdown: 0 });
ok(api.state().phase === 'live' && api.state().players === 8, 'classic still starts with 8 players');
ok(M.menu().length === 14, 'menu lists 14 modes');

console.log((fail === 0 ? 'ALL MODES TESTS PASSED' : 'MODES TESTS FAILED') + ' (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exit(1);
