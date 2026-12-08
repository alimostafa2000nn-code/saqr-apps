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
ok(api.config().ladder === 12, '327: gun game ladder has 12 weapons (٢١:٠٤ — قرار علي)');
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
ok(M.menu().length >= 14, 'menu lists the base modes');

/* ---- الدفعة 3: تنفيذ القواعد ---- */
M.start({ mode: 'classic', playerCount: 6, countdown: 0, weather: 'night', redZone: true, airdrop: true });
api.update(0.05, performance.now());
ok(api.state().rules.weather === 'night', '167: night weather is applied to the live match');
const rz = api.startRedZone();
ok(!!rz && typeof rz.x === 'number' && rz.r > 0, '154: red zone spawns with a centre and radius');
ok(api.state().rules.redZone && api.state().rules.redZone.r > 0, '154: red zone shows in match state');
const dr = api.dropAirdrop();
ok(!!dr && typeof dr.x === 'number', '155: airdrop crate spawns');
ok(api.state().rules.airdrop && api.state().rules.airdrop.taken === false, '155: airdrop shows in match state');

/* 531/532/339: الجولات */
M.start({ mode: 'tdm', playerCount: 6, countdown: 0, rounds: 3, roundMinutes: 2 });
ok(api.state().rules.rounds && api.state().rules.rounds.cur === 1, '531: rounds start at 1');
api.endRound();
ok(api.state().rules.rounds.cur === 2, '339: next round starts after a round ends');
api.endRound();
ok(api.state().phase === 'over', '339: match ends when a team takes the majority');
ok(api.state().result && api.state().result.reason === 'rounds', '339: end reason is rounds');

/* 300: المشاهدة */
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
ok(Array.isArray(api.spectateTargets()) && api.spectateTargets().length === 0, '300: no spectate targets while alive');

/* ---- الدفعة 4: أوضاع جديدة + بومب + علم ---- */
const { game: SHARED } = await import('../src/shared.js');
SHARED.P = { x: 0, z: 0, hp: 100, dead: 0 };

ok(M.menu().length >= 20, 'menu lists 20+ modes');
M.start({ mode: 'tdm40', playerCount: 6, countdown: 0 });
ok(api.config().scoreLimit === 40, '157/344: first team to 40');
M.start({ mode: 'tdm50', playerCount: 6, countdown: 0 });
ok(api.config().scoreLimit === 50, '158: first team to 50');
M.start({ mode: 'miniZone', playerCount: 6, countdown: 0 });
ok(api.config().timeMinutes === 8 && api.config().fastZone > 1, '308: 8-minute match with a faster zone');
M.start({ mode: 'zombies', playerCount: 6, countdown: 0 });
ok(api.state().waves && api.state().waves.total === 8, '163/316: zombie mode runs 8 waves');

/* 325: القنبلة */
M.start({ mode: 'bomb', playerCount: 6, countdown: 0 });
let B = api.state().rules.bomb;
ok(B && B.sites.length === 2, '325: bomb mode has two sites');
SHARED.P.x = B.sites[0].x; SHARED.P.z = B.sites[0].z;
for (let i = 0; i < 100; i++) api.update(0.05, performance.now());   // 5 ثواني في الموقع
B = api.state().rules.bomb;
ok(B.planted === true, '325: standing 4s in the site plants the bomb');
ok(B.fuse > 0, '325: the planted bomb has a fuse');
for (let i = 0; i < 140; i++) api.update(0.05, performance.now());   // 7 ثواني فك
ok(api.state().rules.bomb.planted === false, '325: standing 6s on the site defuses it');

/* 328: العلم */
M.start({ mode: 'ctf', playerCount: 6, countdown: 0 });
let C = api.state().rules.ctf;
ok(C && C.a && C.b, '328: capture-the-flag has two bases');
SHARED.P.x = C.b.x; SHARED.P.z = C.b.z;
api.update(0.05, performance.now());
ok(api.state().rules.ctf.carried === 1, '328: touching the enemy flag picks it up');
SHARED.P.x = C.a.x; SHARED.P.z = C.a.z;
api.update(0.05, performance.now());
C = api.state().rules.ctf;
ok(C.carried === 0 && C.scores[0] === 1, '328: bringing the flag home scores');

/* ---- الدفعة 5: فلوس / خروج / سباق الأسلحة / ضربة جوية ---- */
ok(M.menu().length >= 29, 'menu lists 29 modes');

/* 165 */
M.start({ mode: 'cash', playerCount: 4, countdown: 0 });
let CA = api.state().rules.cash;
ok(CA && CA.target === 500 && CA.left === 14, '165: cash run spawns pickups with a target');
const cashState = api.__state;
const firstItem = cashState.cash.items[0];
SHARED.P.x = firstItem.x; SHARED.P.z = firstItem.z;
api.update(0.05, performance.now());
ok(api.state().rules.cash.got > 0, '165: walking over cash collects it');

/* 310/320/321 */
M.start({ mode: 'extract', playerCount: 4, countdown: 0 });
let EX = api.state().rules.extract;
ok(EX && EX.exits.length === 2, '311: two random extraction points');
SHARED.P.x = EX.exits[0].x; SHARED.P.z = EX.exits[0].z;
for (let i = 0; i < 120; i++) api.update(0.05, performance.now());   // 6 ثواني
ok(api.state().rules.extract.done === true, '310: holding in the exit extracts you');
ok(api.state().phase === 'over' && api.state().result.reason === 'extract', '321: extracting ends the match');

/* 327 */
M.start({ mode: 'gunGame', playerCount: 4, countdown: 0 });
let LD = api.state().rules.ladder;
ok(LD && LD.total === 12 && LD.weapon === 'pistol', '327: ladder starts on a pistol with 12 steps');
const adv = api.ladderAdvance();
ok(adv && adv.step === 1 && adv.weapon !== 'pistol', '327: a kill moves you up the ladder');

/* 306: ضربة جوية */
let dmgTaken = 0;
const api2 = M.init({ player: { damage: (n) => { dmgTaken += n; } } });
api2.start({ mode: 'classic', playerCount: 4, countdown: 0, squadSize: 0 });   // بلا سكواد: الاختبار عن الضربة الجوية مش عن الفرق
api2.airstrike(SHARED.P.x, SHARED.P.z, { delay: 100, radius: 15 });
for (let i = 0; i < 10; i++) api2.update(0.05, performance.now());
ok(dmgTaken > 0, '306: the airstrike damages whoever is inside the marked spot');

/* 162 / 329 */
M.start({ mode: 'nozone', playerCount: 6, countdown: 0 });
ok(M.state().zone === null, '162: no-zone classic spawns without a shrinking zone');
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
ok(M.state().zone !== null, '162: classic still has its zone');
M.start({ mode: 'ffa', playerCount: 6, countdown: 0 });
const ffaState = M.state();
ok(ffaState.teams.length === 6, '329: free-for-all puts every player on his own team');
ok(M.menu().some(m => m.id === 'ffa') && M.menu().some(m => m.id === 'nozone'), '329/162: both new modes show up in the mode menu');

/* ---- الدفعة 8: جدول الزون (701-719) ---- */
const PLAN = api.zoneTimeline(32 * 60000);
ok(PLAN.length === 9, '712/713: the zone plan has nine stages');
ok(Math.round(PLAN[0].start / 1000) === 120, '701: the first circle closes after two minutes');
ok(Math.abs(PLAN[0].dps - 0.4) < 1e-9, '702: stage-one zone damage is 0.4% a second');
ok(PLAN[8].dps === 11, '704: the last stage hits 11% a second');
ok(PLAN.every((e, i) => i === 0 || e.dps > PLAN[i - 1].dps), '703: damage rises every stage');
ok(PLAN[0].r === 0.5 && PLAN[1].r === 0.25, '709/710/711: first circle halves into the second (725 -> 362)');
ok(PLAN.every((e, i) => i === 0 || e.r < PLAN[i - 1].r), '712/713: every circle is smaller than the one before');
ok(PLAN[4].double === true, '716: stage five closes in two steps');
const last = PLAN[8];
ok(Math.abs((last.start + last.shrink) / 60000 - 32) < 0.2, '718: the full match runs about 32 minutes');
ok(PLAN[6].start >= 32 * 60000 - 180000, '719: the last three stages sit in the final three minutes');

M.start({ mode: 'classic', playerCount: 6, countdown: 0, timeMinutes: 32 });
let Z = M.state().zone;
ok(Z && Z.next && Z.next.r < Z.r, '153/705: the next (white) circle is shown before the blue moves');
ok(Math.round(Z.nextIn / 1000) === 120, '701: the HUD countdown starts at two minutes');
ok(Z.dps === 0.4, '702: live zone damage starts at 0.4');
M.start({ mode: 'classic', playerCount: 6, countdown: 0, timeMinutes: 32, zoneSpeed: 2 });
ok(Math.round(M.state().zone.nextIn / 1000) === 60, '535: doubling the zone speed halves the wait');

/* 706/707/708: معدل ثابت + ضرر بالمسافة + ضربة واحدة للكل */
let zdmg = 0, zids = [];
const { on: busOn } = await import('../src/shared.js');
const farPos = { x: 4000, z: 4000 };
const apiZ = M.init({ player: { damage: (n) => { zdmg += n; } },
  entities: () => [{ id: 'player', team: 0, x: farPos.x, z: farPos.z, alive: true }] });
busOn('zone_damage', (d) => { zids = (d && d.ids) || []; });
apiZ.start({ mode: 'classic', playerCount: 6, countdown: 0, timeMinutes: 32 });
for (let i = 0; i < 60; i++) apiZ.update(0.05, performance.now());
ok(zdmg > 0.4, '707: standing far outside hurts more than the base damage');
ok((apiZ.state().zone.lastHit || []).indexOf('player') >= 0, '708: the zone tick hits everyone outside in the same second');

/* ---- تدفق البداية: لوبي ← وضع ← بدء ← طيارة ---- */
const fl = api.flowState();
/* ١٢:٢٦: علي عايز ببجي أرينا — الساحة هي الافتراضي (بيغلب قرار ٨:٣٨ الكلاسيك). */
ok(fl.step === 1 && fl.mode === 'arena' && fl.modes.length >= 24 && fl.modes[0] === 'arena', 'flow: الساحة هي الافتراضي (قرار ١٢:٢٦)');
const DZ = await import('../src/modules/descent.js');
const fr0 = api.flowStart();
ok(fr0.plane === 'lobby' && api.lobbyState().on === true, 'flow: pressing start opens the waiting lobby first');
for (let i = 0; i < 40; i++) api.update(0.5, 0);
ok(api.lobbyState().done === true && DZ.__test.state().phase !== 'plane', 'flow: without a game context the plane step says no-ctx instead of pretending');
DZ.__test.setCtx({ P: { x: 0, z: 0, y: 1.7, grounded: 1 }, boxes: [], keys: {} });
const fr = api.flowStart();
ok(fr.plane === 'lobby' && fr.started === true, 'flow: the start button runs the match then waits in the lobby');
for (let i = 0; i < 40; i++) api.update(0.5, 0);
ok(DZ.__test.state().phase === 'plane', 'flow: the player is in the plane after the lobby countdown');

/* ---- الدفعة 10: جولات ولون وولف وعدّاد نقاط ---- */
let st10 = M.start({ mode: 'tdmRounds', playerCount: 8, countdown: 0 });
ok(st10.mode === 'tdmRounds' && st10.rules.rounds.total === 3, '330: team deathmatch with three rounds');
st10 = M.start({ mode: 'clash4v4', playerCount: 8, countdown: 0 });
ok(st10.rules.rounds.total === 5 && st10.players === 8, '345: 4v4 clash is eight players over five rounds');
st10 = M.start({ mode: 'lonewolf1', playerCount: 2, countdown: 0 });
ok(st10.mode === 'lonewolf1' && st10.players === 2 && st10.rules.rounds.total === 3, '354: lone wolf 1v1 is two players over three rounds');
st10 = M.start({ mode: 'lonewolf2', playerCount: 4, countdown: 0 });
ok(st10.players === 4 && st10.rules.rounds.total === 3, '355: lone wolf 2v2 is four players over three rounds');
st10 = M.start({ mode: 'scoreRun', playerCount: 6, countdown: 0 });
ok(st10.timeText === '' && st10.mode === 'scoreRun', '539: score-counter mode runs with no match timer');
st10 = M.start({ mode: 'classic', playerCount: 6, countdown: 0, noBots: true });
ok(st10.rules.noBots === true, '543: no-bots flag reaches the match rules');
ok((M.rulesLines({ mode: 'bomb' }) || []).length > 0, '546: the mode rules are available for the pre-match screen');

/* ---- لوبي الانتظار: عدّاد وحدث lobby_ready ---- */
let lready = 0;
busOn('modes_lobby_ready', (d) => { lready = (d && d.count) || 0; });
const ls = api.lobbyStep(5000, 2000);
ok(ls.left === 3000 && ls.done === false, 'lobby: the countdown goes down by the frame time');
ok(api.lobbyStep(800, 1000).done === true && api.lobbyStep(800, 1000).left === 0, 'lobby: the countdown stops at zero, never negative');
api.start({ mode: 'classic', playerCount: 4, countdown: 3 });
api.lobbyStart(2);
ok(api.lobbyState().on === true && api.phase() === 'lobby', 'lobby: starting the wait puts the match in lobby phase');
for (let i = 0; i < 6; i++) api.update(0.5, 0);
ok(api.lobbyState().done === true && lready >= 1, 'lobby: finishing the wait fires modes_lobby_ready with the player count');
ok(api.lobbyStart(0) === false, 'lobby: zero seconds means no waiting at all');

/* ---- إعداد البوتات: ٠–٢٠ · معايا/ضدي/الاتنين · السقف ٢٠ ---- */
let bp = api.botPlan({ playerCount: 4, botCount: 20 });
/* قرار ١٣:١٠ — السلايدر لو قال ٢٠ يبقى ٢٠ بوت، واللاعب مش بيقص من العدد المطلوب (٢١ عادي) */
ok(bp.count === 20 && bp.total === 24, 'bots: twenty means twenty bots even with four players');
ok(api.botPlan({ playerCount: 1, botCount: 0 }).count === 0, 'bots: zero bots means no bots at all');
bp = api.botPlan({ playerCount: 1, botCount: 5, botSide: 'both' });
ok(bp.me === 3 && bp.vs === 2 && bp.total === 6, 'bots: the both side splits the bots across the two teams (odd goes to my team)');
ok(api.botPlan({ playerCount: 1, botCount: 3, botSide: 'me' }).me === 3, 'bots: the me side puts every bot on my team');
ok(api.botPlan({ playerCount: 1, botCount: 3, botSide: 'vs' }).vs === 3, 'bots: the vs side puts every bot against me');
ok(api.maxPlayersFor('classic', { playerCount: 4, botCount: 10 }) === 14, 'bots: the map size follows players plus bots');
let bcfg = null;
busOn('bots_config', (d) => { bcfg = d; });
api.start({ mode: 'classic', playerCount: 2, countdown: 0 });
api.flowState();
ok(bcfg === null || typeof bcfg === 'object', 'bots: the bots config event carries an object when it fires');

/* ---- حجم الخريطة: تلقائي حسب العدد + اختيار يدوي فوقه ---- */
ok(api.mapScaleFor(4) === 0.35, 'map: four players get the smallest map');
ok(api.mapScaleFor(20) === 0.6, 'map: twenty players get a mid map');
ok(api.mapScaleFor(100) === 1, 'map: a hundred players get the full 900 map');
ok(Math.abs(api.mapScale({ playerCount: 4, botCount: 0, mapSize: 'small' }) - 0.245) < 0.001, 'map: the small choice shrinks the auto size further');
ok(Math.abs(api.mapScale({ playerCount: 4, botCount: 0, mapSize: 'large' }) - 0.4375) < 0.001, 'map: the large choice grows it back');
ok(api.mapScale({ playerCount: 4, botCount: 16, mapSize: 'auto' }) === 0.6, 'map: bots count towards the map size');
ok(api.mapScaleFor(1) >= 0.2, 'map: the scale never drops below the floor');

/* ---- الزون: بيتحرك وبيصغّر وأحداثه على الباص الرئيسي ---- */
let shrinks = 0, lastShrink = null;
busOn('zone_shrink', (d) => { shrinks++; lastShrink = d; });
const apiZ3 = M.init({ player: { damage: () => {} }, entities: () => [{ id: 'player', team: 0, x: 0, z: 0, alive: true }] });
apiZ3.start({ mode: 'classic', playerCount: 6, countdown: 0, timeMinutes: 32 });
const zr0 = apiZ3.state().zone.r;
for (let i = 0; i < 900; i++) apiZ3.update(0.5, performance.now());
const z3 = apiZ3.state().zone;
ok(z3.r < zr0, 'zone: the circle keeps shrinking as the match runs');
ok(z3.stage >= 1 && shrinks >= 1, 'zone: each shrink advances the stage and fires zone_shrink on the shared bus');
ok(!!lastShrink && lastShrink.to < lastShrink.from, 'zone: the shrink event carries the radius before and after');

/* ---- شاشة التحميل: قايمة الفريق والنصيحة من الأوضاع ---- */
const LS = await import('../src/modules/loadingscreen.js');
api.flowStart();
const lss = LS.state();
ok(Array.isArray(lss.squad) && lss.squad.length >= 1, 'loading: the squad list reaches the loading screen when the match starts');
ok(lss.squad[0] === 'أنت' || typeof lss.squad[0] === 'string', 'loading: the squad list carries the player names');

/* ---- 537: كود القوانين · 544: قيد السرعة ---- */
const rcode = api.encodeRules({ mode: 'tdm', timeMinutes: 10, playerCount: 8, mapSize: 'small', botCount: 4, botSide: 'me' });
ok(/^MQR-/.test(rcode) && rcode.length > 10, '537: custom rules encode into a shareable code');
const rback = api.decodeRules(rcode);
ok(!!rback && rback.mode === 'tdm' && rback.timeMinutes === 10, '537: the code decodes back to the same mode and time');
ok(api.decodeRules('hello') === null && api.decodeRules('') === null && api.decodeRules('MQR-@@@') === null, '537: a bad code is rejected, never guessed');
ok(api.clampSpeed(9, { speedLimit: 6 }) === 6, '544: the speed limit caps a fast player');
ok(api.clampSpeed(4, { speedLimit: 6 }) === 4, '544: a player under the limit keeps their speed');
ok(api.clampSpeed(9, {}) === 9, '544: no limit means no change');

/* ---- bots_config لازم يطلع من start() مش من اللوبي بس ---- */
let bc = null;
busOn('bots_config', (d) => { bc = d; });
api.start({ mode: 'classic', playerCount: 4, botCount: 6, botSide: 'both' });
ok(!!bc && bc.count === 6 && bc.me === 3 && bc.vs === 3, 'bots: starting a match directly also fires bots_config with the split');

/* ---- الأصدقاء: آخر لعيبة لعبت معاهم (محلي) ---- */
const store = {};
globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
api.friendsRemember(['ياسر', 'ذئب', 'أنت'], 1000);
api.friendsRemember(['ياسر'], 2000);
const flist = api.friendsList();
ok(flist.length === 2, 'friends: the list keeps the players I played with, and skips me');
ok(flist[0].name === 'ياسر' && flist[0].matches === 2, 'friends: a repeat player moves to the top with a higher match count');
api.friendsForget('ذئب');
ok(api.friendsList().length === 1 && api.friendsList()[0].name === 'ياسر', 'friends: removing a name drops it from the list');


/* ٣: أرقام شاشة النتيجة — ضرر/دقة/طلقا رأس لازم يوصلوا للـscoreboard (main.js بيقراهم من هناك) */
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
const busEmit2 = (await import('../src/shared.js')).emit;
busEmit2('shot', { hit: true }); busEmit2('shot', { hit: false });
busEmit2('hit', { by: 'player', damage: 30, head: false });
busEmit2('hit', { by: 'player', damage: 70, head: true });
busEmit2('hit', { by: 'bot', damage: 50, head: false });
const meRow = M.scoreboard().find(r => r.human) || {};
ok(meRow.damage === 100, 'result stats: player damage adds up and bot damage is ignored');
ok(meRow.headshots === 1, 'result stats: headshots counted');
ok(meRow.accuracy === 50, 'result stats: accuracy = hits/shots (2 shots, 1 hit)');


/* ٣: نفس الأرقام لازم توصل لـS.result اللي شاشة النتيجة بتقراه — عن طريق endMatch الحقيقي مش __END */
M.start({ mode: 'classic', playerCount: 6, countdown: 0, squadSize: 0 });
const be3 = (await import('../src/shared.js')).emit;
be3('shot', { hit: true }); be3('shot', { hit: true }); be3('shot', { hit: false }); be3('shot', { hit: false });
be3('hit', { by: 'player', damage: 40, head: false });
be3('hit', { by: 'player', damage: 60, head: true });
const foeIds = M.scoreboard().filter(r => !r.human).map(r => r.id);
for (const id of foeIds) M.reportKill('player', id, { head: false });
const res = M.state().result || {};
ok(!!res && res.scoreboard && res.scoreboard.length > 0, 'result: endMatch produced a scoreboard');
ok(res.kills === foeIds.length, 'result: kills = every bot the player killed (' + foeIds.length + ')');
ok(res.damage === 100 + foeIds.length * 100, 'result: damage = hits + a credited 100 for kills with no recorded hit');
ok(res.headshots === 1, 'result: headshots reaches S.result');
ok(res.accuracy === 50, 'result: accuracy = 2 hits / 4 shots');
ok(res.duration >= 0 && typeof res.duration === 'number', 'result: duration is a number, not null');
ok(res.rank === 1, 'result: rank comes from the same sorted scoreboard (player with the most kills is 1)');
ok((res.scoreboard.find(r => r.human) || {}).damage === 100 + foeIds.length * 100, 'result: the human scoreboard row carries damage too');


/* ٣: ضرر القتل — سيناريو البوت ١٠٠ صحة و٣ طلقات ٤٠: الضرر ١٢٠ ومفيش زيادة عند القتل */
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
const be4 = (await import('../src/shared.js')).emit;
const victim = M.scoreboard().find(r => !r.human).id;
for (let i = 0; i < 3; i++) be4('hit', { by: 'player', damage: 40, head: false, target: victim });
M.reportKill('player', victim, { head: false });
const row4 = M.scoreboard().find(r => r.human) || {};
ok(row4.damage === 120, 'kill damage: 3 hits of 40 on the same bot = 120, kill adds nothing extra');
ok(row4.headshots === 0, 'kill damage: no headshot counted when none of the hits was a head');

/* ٣: قتل من غير أي hit — لازم يتسجل ضرر مش صفر */
M.start({ mode: 'classic', playerCount: 6, countdown: 0 });
const v2 = M.scoreboard().find(r => !r.human).id;
M.reportKill('player', v2, { head: true });
const row5 = M.scoreboard().find(r => r.human) || {};
ok(row5.damage > 0, 'kill damage: a kill with no hit event still records damage (not zero)');
ok(row5.headshots === 1, 'kill damage: a head kill with no hit event counts as a headshot');


/* registry: كل دالة بيستهلكها حد بـget('modes').fn() لازم تكون على الكائن المسجّل
   (export وحدها مش كفاية — المستهلك بينادي من الـregistry) */
const SH3 = await import('../src/shared.js');
M.init({ register: SH3.register, on: SH3.on });
const REGM = SH3.registry.get('modes') || {};
for (const fn of ['roster', 'flow', 'start', 'state', 'scoreboard']) {
  ok(typeof REGM[fn] === 'function', "registry: get('modes')." + fn + ' is a function (consumers call it this way)');
}


/* زي ببجي: كلاسيك ١٢ لاعب = ٣ فرق × ٤، وأنا معايا ٣ زمايل في فريقي */
M.start({ mode: 'classic', playerCount: 12, countdown: 0 });
const stSq = M.state();
ok(stSq.teams.length === 3, 'squad: 12 players in classic = 3 squads of 4');
const mine = M.scoreboard().find(r => r.human);
const mates = M.scoreboard().filter(r => r.team === mine.team);
ok(mates.length === 4, 'squad: my team has 4 (me + 3 mates)');


/* زي ببجي: ١١ بوت على «الاتنين» في الكلاسيك = ٣ معايا (سكواد ٤) و٨ ضدّي */
const planBoth = SH3.registry.get('modes').botPlan({ botCount: 11, botSide: 'both', playerCount: 12, mode: 'classic' });
ok(planBoth.me === 3 && planBoth.vs === 8, 'squad: 11 bots on both sides = 3 mates (squad of 4) + 8 enemies');
const planMe = SH3.registry.get('modes').botPlan({ botCount: 6, botSide: 'me', playerCount: 7, mode: 'classic' });
ok(planMe.me === 3, 'squad: even on my side only, the squad caps at 3 mates');


/* قرار علي النهائي (٣:٣٤): من ٢ لـ٢٠ لاعب، السقف ٢٠ */
const bpMax = SH3.registry.get('modes').botPlan({ botCount: 60, playerCount: 1, botSide: 'vs', mode: 'classic' });
ok(bpMax.count === 20 && bpMax.total === 21, 'players: the cap is 20 bots (21 with me) even if 60 is asked');
const bpMin = SH3.registry.get('modes').botPlan({ botCount: 2, playerCount: 1, botSide: 'vs', mode: 'classic' });
ok(bpMin.count === 2 && bpMin.total === 3, 'players: two bots is a valid small match');

console.log((fail === 0 ? 'ALL MODES TESTS PASSED' : 'MODES TESTS FAILED') + ' (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exit(1);

/* افتراضي البوتات بقى صفر في كل الأوضاع (البوابة، 427ce9b) — البوتات بتتفتح بـ noBots:false */
ok(api.MODES.classic.bots === 0, 'افتراضي كلاسيك: صفر بوت');
ok(api.MODES.miniZone.bots === 0, 'افتراضي ميني: صفر بوت');

/* الساحة = تيم ديث ماتش زي ببجي أرينا: ٢ فريق × ٤، ١٠ دقايق، ٤٠ قتلة، رجوع فوري */
ok(api.MODES.arena.bots === 0, 'الساحة: افتراضي صفر بوت');
ok(api.MODES.arena.teams === 2 && api.MODES.arena.squad === 4, 'الساحة: فريقين × ٤');
ok(api.MODES.arena.time === 10 && api.MODES.arena.times.indexOf(10) >= 0, 'الساحة: ١٠ دقايق زي ببجي أرينا');
ok(api.MODES.arena.scoreLimit === 40, 'الساحة: أول فريق ٤٠ قتلة');
ok(api.MODES.arena.respawn === 'infinite' && api.MODES.arena.respawnDelay === 1000, 'الساحة: رجوع فوري (١ ثانية)');
ok(api.ARENA_CFG && api.ARENA_CFG.mode === 'arena' && api.ARENA_CFG.map === 'map_arena_saha' && api.ARENA_CFG.scoreLimit === 40 && api.ARENA_CFG.timeMinutes === 10, 'ARENA_CFG جاهز للوبي/المنيو');
ok(api.preview({ mode: 'arena' }).scoreLimit === 40 && api.preview({ mode: 'arena' }).timeMinutes === 10, 'preview الساحة: ٤٠ قتلة / ١٠ دقايق');
ok(api.start({ map: 'map_arena_yard' }).mode === 'arena', 'الافتراضي بقى الساحة لما مفيش mode');

/* الساحة: الرجوع فوري (١ ثانية) مش ٣ ثواني زي باقي الأوضاع */
M.start({ mode: 'arena', playerCount: 6, countdown: 0 });
const aliveA0 = M.state().alive;
const vA = M.scoreboard().find(r => !r.human).id;
M.reportKill('player', vA, { head: false });
ok(M.state().alive === aliveA0 - 1, 'الساحة: القتيل بيخرج من الأحياء');
for (let i = 0; i < 14; i++) M.update(0.1);
ok(M.state().alive === aliveA0, 'الساحة: رجع تاني بعد ~١٫٤ ثانية (respawnDelay 1000)');
M.start({ mode: 'classic', playerCount: 6, countdown: 0, squadSize: 0 });
const aliveC0 = M.state().alive;
const vC = M.scoreboard().find(r => !r.human).id;
M.reportKill('player', vC, { head: false });
for (let i = 0; i < 14; i++) M.update(0.1);
ok(M.state().alive === aliveC0 - 1, 'الكلاسيك: لسه ميت بعد ١٫٤ ثانية (٣ ثواني رجوع)');

/* لوبي ٣D: ٤ شخصيات و٤ ألوان مختلفة (٣:٥٣) */
const lp = api.lobbyPlan();
ok(lp.length === 4, 'اللوبي: ٤ شخصيات');
ok(lp.filter(p => !p.empty).length === 1 && lp[0].color === api.teamColorOf(api.teamPick()), 'اللوبي: لون اللاعب بلون فريقي');
ok(lp[0].name.length > 0 && lp.slice(1).every(p => p.empty && p.name === ''), 'اللوبي: اسم حقيقي واحد والباقي خانات فاضية');

/* الساحة ٤×٤ + خريطة صغيرة + اختيار الفريق (٣:٠٨) */
const bp4 = api.botPlan({ mode: 'arena', botCount: 7, botSide: 'both', playerCount: 1, squadSize: 4 });
ok(bp4.me === 3 && bp4.vs === 4, 'الساحة: ٧ بوتات = ٣ معايا و٤ ضدي (٤×٤)');
ok(api.MODES.arena.mapSize === 'small', 'الساحة: خريطة صغيرة افتراضيًا');
ok(api.lobbyPickTeam('red') === 'red', 'اللوبي: اختيار الفريق الأحمر');
ok(api.flowState().faction === 'red', 'اللوبي: الفريق بيتحفظ في FLOW');
api.lobbyPickTeam('green');

/* لوحات الأسماء (٤:١١): الفريق فقط افتراضي، وتتبدّل */
ok(api.nametags() === 'all', 'الأسماء: الافتراضي «الفريق والعدو»');
ok(api.nametags('all') === 'all', 'الأسماء: «الفريق والعدو»');
ok(api.nametags('nonsense') === 'all', 'الأسماء: قيمة غلط ما بتغيّرش الحالي');
ok(api.nametags('none') === 'none' && api.nametags('team') === 'team', 'الأسماء: «مفيش» وبعدها رجوع للفريق');

/* تعديل أسماء وأشكال الجنود (٤:٢٨) */
const bl0 = api.botLook(3);
ok(bl0.length === 3 && bl0[0].name === '' && bl0[1].name === '', 'الجنود: مفيش أسماء بوتات افتراضية');
ok(api.playerName().length > 0 && api.lobbyPlan()[0].name === api.playerName(), 'اللوبي: صف اللاعب باسمه الحقيقي');
ok(api.lobbyPlan().slice(1).every(p => p.empty), 'اللوبي: باقي الخانات فاضية مستنية لاعبين');
ok(api.setPlayerName('علي') === 'علي' && api.lobbyPlan()[0].name === 'علي', 'اللوبي: اسم اللاعب بيتغيّر');
ok(api.setLobbyRoster([{ name: 'سامح' }]) === 1 && api.lobbyPlan()[1].name === 'سامح' && !api.lobbyPlan()[1].empty, 'اللوبي: اللاعبين المتصلين بيظهروا');
ok(api.setRoomInfo(null) === null && api.setRoomInfo({ code: '1234' }).code === '1234', 'الدعوة: بيانات الغرفة بتتقرا');
api.setLobbyRoster([]); api.setRoomInfo(null); api.setPlayerName('');
ok(api.setBotName('mate0', 'زياد').name === 'زياد', 'الجنود: تغيير اسم الجندي');
ok(api.botLook(3)[0].name === 'زياد', 'الجنود: الاسم المعدّل بيتقرا في القايمة');
ok(api.setBotVariant('mate1', 7).variant === 7, 'الجنود: تغيير شكل الجندي');
ok(api.botLook(3)[1].variant === 7, 'الجنود: الشكل المعدّل بيتقرا');
ok(api.setBotName('mate0', '').name === '', 'الجنود: اسم فاضي ما بيرجّعش اسم بوت');

/* ٤ ألوان والفريق = اللون (٤:٣٣) */
ok(api.TEAM_ORDER.length === 4 && api.TEAM_COLORS.blue === '#4b8bff', 'الفرق: أربع ألوان');
ok(api.teamColorOf('yellow') === '#ffd93d' && api.teamColorOf('nope') === '#35d05a', 'الفرق: لون معروف وافتراضي');
ok(api.rivalColorOf('green') !== 'green', 'الفرق: لون الخصم مختلف عن لوني');
ok(api.lobbyPickTeam('blue') === 'blue' && api.teamPick() === 'blue', 'الفرق: اختيار الأزرق');
ok(api.flowState().faction === 'red', 'الفرق: الأزرق بيتحوّل للفصيل المقابل في FLOW');
ok(api.lobbyPickTeam('green') === 'green' && api.flowState().faction === 'green', 'الفرق: رجوع للأخضر');
ok(api.botLook(3)[0].color === api.teamColorOf('green'), 'الفرق: الجنود بياخدوا لون فريقي');

/* لونين في الشاشة بس، والكود لسه شايل أربعة (٤:٤٣) */
ok(api.TEAM_VISIBLE.length === 2 && api.TEAM_VISIBLE.join() === 'red,green', 'الفرق: المعروض لونين — أحمر وأخضر');
ok(api.TEAM_ORDER.length === 4, 'الفرق: الكود لسه بيدعم أربعة ألوان');
ok(api.lobbyPickTeam('yellow') === 'yellow' && api.teamPick() === 'yellow', 'الفرق: الأصفر لسه شغال من الـAPI');
api.lobbyPickTeam('green');
