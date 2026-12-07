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
ok(typeof code === 'string' && code.indexOf('SQ1-') === 0, 'setup code generated: ' + code);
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

console.log((fail === 0 ? 'ALL SQUAD TESTS PASSED' : 'SQUAD TESTS FAILED') + ' (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exit(1);
