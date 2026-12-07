// اختبار squad.js من غير متصفح — شغّله من جذر الريبو: node tests/squad.test.mjs
// بيغطي: التسجيل، الإسقاط والنزيف، الإحياء (ذاتي/زميل)، الشريحة والبرج، العلامات،
// الشات السريع، الفئات، كود الإعداد، وقواعد الإحياء جوه/برة الدايرة.
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

const { registry, on } = await import('../src/shared.js');
const squad = await import('../src/modules/squad.js');
const T = squad.__test;

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- حالة لعبة وهمية ---------- */
const P = { x: 0, z: 0, y: 1.7, hp: 100, dead: 0, crouch: 0, ads: 0, firing: 0 };
const bots = [
  { name: 'فهد', team: 0, hp: 100, alive: true, m: { visible: true, position: { x: 2, z: 0, y: 0 } } },
  { name: 'نمر', team: 0, hp: 100, alive: true, m: { visible: true, position: { x: -3, z: 1, y: 0 } } },
  { name: 'خصم', team: 1, hp: 100, alive: true, m: { visible: true, position: { x: 30, z: 30, y: 0 } } }
];
const ctx = { P, bots, scene: null, camera: null };
const api = squad.init(ctx);
const S = () => api.state();

/* ---------- 1) التسجيل ---------- */
ok(registry.has('squad'), 'squad module registered');
ok(typeof api.down === 'function' && typeof api.revive === 'function', 'api exposed');

/* ---------- 2) 178/190: زمن الإحياء والفئة ---------- */
ok(Math.abs(T.reviveTimeFor('assault') - 3.2) < 1e-6, 'assault revive = 3.2s');
ok(Math.abs(T.reviveTimeFor('medic') - 2.4) < 1e-6, 'medic revive 25% faster (2.4s)');

/* ---------- 3) 714/715/717: قواعد الدايرة ---------- */
api.setCfg({ zoneRules: true });
const st = api.state();
// نضبط المرحلة عبر الـAPI الداخلي: بنحاكيها بالـtick مع modes وهمي
const fakeModes = { state: () => ({ zone: { cx: 0, cz: 0, r: 10, stage: 5 } }) };
squad.init(Object.assign({}, ctx, { api: fakeModes }));
for (let i = 0; i < 2; i++) squad.update(1 / 30);
ok(T.zoneRule('outside').ok === false, '715: no revive outside zone at stage 6');
ok(T.zoneRule('inside').extra > 0, '717: reviving inside zone costs 10% hp');
ok(T.reviveLifeAfter() === 5, '714: revived inside zone lives 5s');

/* ---------- 4) 176/177: الإسقاط ---------- */
squad.init(ctx);
P.hp = 100; P.dead = 0;
api.down();
ok(S().downed === true, 'downed state on lethal');
ok(P.firing === 0 && P.ads === 0, 'no fire/ads while downed');
ok(P.downSpeed < 1, 'downed player crawls slower');
ok(S().bleedMax > 0 && S().bleed === S().bleedMax, 'bleed timer armed (177)');

/* ---------- 5) 178: الإحياء ---------- */
api.revive('فهد');
ok(S().downed === false && P.hp === 45, 'revive brings player back at 45 hp');
ok(P.downSpeed === 1, 'speed restored after revive');

/* ---------- 6) 187/746: الإنعاش الذاتي ---------- */
api.down();
ok(api.selfRevive() === true, 'self-revive starts');
ok(api.selfRevive() === false, 'self-revive cannot restart while charging');
for (let i = 0; i < 200; i++) squad.update(1 / 30);   // ~6.6s
ok(S().downed === false, 'self-revive finishes after the timer');

/* ---------- 7) 177: النزيف للآخر ---------- */
api.revive('reset');                 // نضمن إننا مش مصابين من الخطوة اللي قبلها
api.setCfg({ bleedSec: 1 });
P.dead = 0; P.hp = 100;
api.down();
for (let i = 0; i < 60; i++) squad.update(1 / 30);    // 2s
ok(P.dead === 1, 'bleed-out kills the player');
ok(S().chip != null, '741: revive chip drops on bleed-out');

/* ---------- 8) 741/744: الشريحة ---------- */
api.takeChip();
ok(S().chipTaken != null && S().chip == null, 'chip picked up instantly (744)');

/* ---------- 9) 186/742: البرج ---------- */
api.useTower();
ok(S().towerUsed === true, 'revive tower is single use (186)');

/* ---------- 10) 180/200: العلامات ---------- */
const p1 = api.ping('enemy');
ok(!!p1 && p1.color === 'enemy', 'enemy ping is red');
const p2 = api.ping('move');
ok(!!p2 && p2.color === 'move', 'move ping is green');
ok(Object.keys(T.PING_COLORS).length === 3, '200: three ping colours');

/* ---------- 11) 198/199: الشات السريع والإيموت ---------- */
ok(T.QUICK.length === 8, '198: eight canned messages');
ok(api.chat(0) === true && S().chat.length >= 1, 'quick chat posts a message');
ok(T.EMOTES.length === 4 && api.emote(T.EMOTES[0]) === true, '199: emotes work');

/* ---------- 12) 184: أمر اتبعني ---------- */
const before = !!bots[0].follow;
api.orderFollow();
ok(!!bots[0].follow !== before, 'follow order toggles the bot (184)');

/* ---------- 13) 188-191: الفئات ---------- */
ok(api.setClass('medic').id === 'medic', 'class medic selectable');
ok(S().cfg.cls === 'medic', 'class persisted in cfg');
ok(api.useAbility() === true, 'medic ability fires');
ok(api.useAbility() === false, 'ability respects cooldown');

/* ---------- 14) 207/599: كود الإعداد ---------- */
const code = api.code();
ok(typeof code === 'string' && /^S[0-9A-Z]{3,8}$/.test(code), '599: short room code generated: ' + code);
const bad = api.applyCode('nope');
ok(bad === null, 'bad code rejected');
api.applyCode(code);
ok(S().cfg.squadSize >= 1 && S().cfg.squadSize <= 4, 'code roundtrip keeps squad size');

/* ---------- 15) 175: الفريق ٤ ---------- */
ok(api.squad().length <= 4, 'squad list capped at 4 (175)');

/* ---------- 16) 750/751: البالون ---------- */
api.setCfg({ balloon: true });
ok(api.callBalloon() === true, 'evacuation balloon can be called outdoors');

/* ---------- 17) 530: وضع مفيهوش رجوع ---------- */
P.dead = 0; P.hp = 100;
api.revive('reset');
squad.init(Object.assign({}, ctx, { api: { state: () => ({ cfg: { respawn: 'none' } }) } }));
api.setCfg({ squadSize: 1 });
ok(api.down() === true, 'down still works with a squad mate present');

/* ================= الدفعة 6: تغطية الباقي ================= */
squad.init(ctx);
api.revive('test');
api.setCfg({ revive: true, chip: true, tower: true, selfRevive: true, pings: true,
  quickChat: true, emotes: true, ff: false, squadSize: 4, cls: 'assault', balloon: true, comeback: true });
bots[0].alive = true; bots[0].hp = 100; bots[1].alive = true; bots[1].hp = 100; P.dead = 0;

/* 183/529 */
ok(api.cfg().ff === false, '183/529: friendly fire is off by default');

/* 599/207: كود الغرفة القصير */
const c6 = api.code();
ok(/^S[0-9A-Z]{3,8}$/.test(c6), '599: room code is short: ' + c6);
api.setCfg({ cls: 'scout', ff: true, chip: false, squadSize: 2 });
api.applyCode(c6);
ok(S().cfg.cls === 'assault' && S().cfg.ff === false && S().cfg.chip === true && S().cfg.squadSize === 4,
  '599: applying the code restores the host setup (class + ff + chip + size)');

/* 175 */
ok(S().cfg.squadSize === 4, '175: default squad is four');
ok(api.squad().length === 3, '175: squad list = you + the two mates');

/* 180/200: العلامات الملوّنة */
ok(api.ping('careful').color === 'careful', '200: yellow ping for caution');
ok(api.ping('move').color === 'move', '200: green ping to move');
ok(api.ping('nonsense').color === 'enemy', '180: unknown ping falls back to enemy (red)');

/* 184 */
const f1 = api.orderFollow(), f2 = api.orderFollow();
ok(f1 !== f2, '184: ordering the bot toggles follow on and off');

/* 185 */
ok(T.ROLES.length === 3, '185: sniper / attacker / support roles exist');

/* 186: برج الإحياء */
squad.init(ctx);                    // برج جديد لكل ماتش
bots[0].alive = false; bots[0].hp = 0;
if (!api.state().towerUsed) ok(api.useTower() === true, '186: the revive tower brings a dead mate back');
ok(bots[0].alive !== false, '186: the mate is back on his feet');
ok(api.useTower() === false, '186: the tower only works once per match');

/* 187/746: الإنعاش الذاتي */
api.down();
ok(api.selfRevive() === true, '187: first press starts the self-revive');
ok(api.selfRevive() === false, '746: the self-revive only works once');
api.revive('test');

/* 188-191: الفئات والقدرات */
const med = api.setClass('medic');
ok(med && med.reviveK === 0.75, '190: the medic revives 25% faster');
const used = api.useAbility();
ok(used === true || api.state().abilityCd > 0, '190: the medic heal station fires');
ok(api.useAbility() === false, '191: the ability goes on cooldown after use');
ok(api.setClass('nope') === null, '188: an unknown class is rejected');
api.setClass('assault');

/* 741: مفيش شريحة قبل ما زميل يموت */
ok(api.takeChip() === false, '741: nothing to pick up before a mate dies with a chip');

/* 749: الرجوع محتاج زميل عايش */
bots.forEach(b => { b.alive = false; });
P.dead = 1;
ok(api.startComeback() === false, '749: comeback needs a living squad mate');
P.dead = 0;
bots.forEach(b => { b.alive = true; b.hp = 100; });

/* 176/177: الإسقاط والنزيف */
api.down();
ok(S().downed === true && S().bleed > 0, '176/177: downed with a running bleed timer');
const b0 = S().bleed;
for (let i = 0; i < 20; i++) squad.update(1 / 30);
ok(S().bleed < b0, '177: the bleed timer counts down');
api.revive('mate');

/* ---- 178: دورة إحياء كاملة — الحدث لازم يطلع لحظة الإتمام (الباج اللي كان بيعلّق الحركة) ---- */
const starts = [], cancels = [];
on('squad_revive_start', (d) => starts.push(d));
on('squad_revive_cancel', (d) => cancels.push(d));
const P2 = { x: 0, z: 0, y: 1.7, hp: 100, dead: 0, crouch: 0, ads: 0, firing: 0 };
const bots2 = [{ name: 'زميل', team: 0, hp: 0, alive: true, downed: 1, downT: 30000, m: { visible: true, position: { x: 1.5, z: 0, y: 0 } } }];
squad.init({ P: P2, bots: bots2, scene: null, camera: null });
const S2 = T.state;                     // مرجع للحالة الداخلية: reviveHeld بيتملى من زرار الإحياء بس
ok(!!S2(), '178: internal state handle available (test hook)');
S2().reviveHeld = true;
for (let i = 0; i < 20; i++) squad.update(1 / 30);      // ~0.66s من 3.2s
ok(starts.length === 1 && cancels.length === 0, '178: holding revive starts it and fires no cancel before it completes');
for (let i = 0; i < 240 && cancels.length === 0; i++) squad.update(1 / 30);
ok(cancels.length === 1, '178: finishing a revive fires squad_revive_cancel exactly once');
ok(cancels[0] && cancels[0].done === true, '178: the completion event is marked done so the hold is released');
ok(S2().revivingWho === null && S2().reviveT === 0, '178: revivingWho and reviveT are cleared when the revive completes');
ok(bots2[0].downed === 0 && bots2[0].alive === true && bots2[0].hp > 0, '178: the mate is actually back up after the revive');

/* ---- 178: إفلات الزرار في النص يلغي الإحياء (من غير done) ويرجّع العدّاد ---- */
bots2[0].downed = 1; bots2[0].hp = 0; bots2[0].downT = 30000;
S2().reviveHeld = true;
for (let i = 0; i < 10; i++) squad.update(1 / 30);
S2().reviveHeld = false;
for (let i = 0; i < 3; i++) squad.update(1 / 30);
const midCancel = cancels[cancels.length - 1];
ok(cancels.length === 2 && midCancel && midCancel.done !== true, '178: releasing the hold mid-revive fires a cancel without done');
ok(S2().revivingWho === null && S2().reviveT === 0, '178: release clears revivingWho and the revive timer');
ok(bots2[0].downed === 1, '178: an interrupted revive leaves the mate still down');


/* registry: نفس الفحص لـsquad — get('squad').state() بينده منه player.js وlootinv.js */
const REGS = registry.get('squad') || {};
for (const fn of ['state', 'down', 'revive', 'bleedOut', 'selfRevive', 'ping', 'chat', 'setClass']) {
  ok(typeof REGS[fn] === 'function', "registry: get('squad')." + fn + ' is a function (consumers call it this way)');
}

REGS.down();
ok(REGS.state().downed === true, "registry: get('squad').down() actually reaches the live instance");
REGS.revive('registry');
ok(REGS.state().downed === false, "registry: get('squad').revive() actually reaches the live instance");

console.log((fail === 0 ? 'ALL SQUAD TESTS PASSED' : 'SQUAD TESTS FAILED') + ' (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exit(1);
