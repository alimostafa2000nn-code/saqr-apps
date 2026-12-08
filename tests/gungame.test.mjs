// اختبارات gungame.js: تدرّج الأسلحة، الترقية بالقتلة، الفوز بآخر سلاح، السكوب الافتراضي.
//   node tests/gungame.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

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
globalThis.location = { search: '' };

/* __T وهمي: بيسجّل السلاح اللي اتطلب وتخزينه */
const equipped = [];
globalThis.__T = {
  W: { def: { mag: 30 }, mag: 0, reserve: 0, reloading: 1 },
  setWeapon: async (id) => { equipped.push(id); __T.W.def = { mag: 30 }; return id; },
};

const G = await import('../src/modules/gungame.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS ' + m)) : (fail++, console.log('FAIL ' + m)); };

// ١) التدرّج: ١٢ سلاح، من الأسهل للأصعب
ok(G.LADDER.length === 12, 'ladder has 12 weapons (' + G.LADDER.length + ')');
ok(G.LADDER[0].id === 'p92' && G.LADDER[1].id === 'p1911', 'starts with pistols');
ok(G.LADDER[G.LADDER.length - 1].id === 'awm', 'ends with the sniper (AWM)');
const ids = G.LADDER.map(e => e.id);
ok(new Set(ids).size === ids.length, 'no duplicate weapon in the ladder');

// ٢) السكوب الافتراضي زي ببجي: حديد للمسدس، ريد دوت للـSMG/AR، ٤× للـDMR، ٨× للسنايبر
ok(G.LADDER[0].optic === null && G.LADDER[1].optic === null, 'pistols: iron sights (no optic)');
ok(['uzi', 'ump45', 'vector', 'm416', 'scar_l', 'm762'].every(id => G.LADDER.find(e => e.id === id).optic === 'red_dot'),
  'SMG + AR: red dot by default');
ok(['mini14', 'sks'].every(id => G.LADDER.find(e => e.id === id).optic === 'scope_4x'), 'DMR: 4x scope');
ok(['kar98k', 'awm'].every(id => G.LADDER.find(e => e.id === id).optic === 'scope_8x'), 'sniper: 8x scope');

// ٢ب) كل سلاح في التدرّج موجود فعلاً في جدول أسلحة اللعبة (ده اللي كسر الجولة قبل كده:
//     mp5k وakm كانوا في المانيفست بس مش في WEAPONS، فtakeWeapon كان بيرجّع السلاح الافتراضي)
const { WEAPONS } = await import('../src/data.js');
const missing = G.LADDER.filter(e => !WEAPONS[e.id]).map(e => e.id);
ok(missing.length === 0, 'every ladder weapon exists in WEAPONS' + (missing.length ? ' — missing: ' + missing.join(',') : ''));

// ٣) قبل البدء: مش شغال
ok(G.state().active === false, 'inactive before start()');

// ٤) البدء بيدي أول سلاح ويملي الذخيرة
G.start();
await new Promise(r => setTimeout(r, 10));
let st = G.state();
ok(st.active === true && st.step === 0, 'start() begins at step 0');
ok(equipped[0] === 'p92', 'first weapon handed out: ' + equipped[0]);
ok(__T.W.mag === 30 && __T.W.reserve >= 30, 'ammo refilled on start (mag ' + __T.W.mag + ')');

// ٥) قتلة لاعب = ترقية، وقتلة بوت = مفيش
const before = G.state().step;
G.advance(); await new Promise(r => setTimeout(r, 10));
st = G.state();
ok(st.step === before + 1, 'advance() moves to the next weapon');
ok(st.kills === 1, 'kill counted');
ok(equipped[equipped.length - 1] === G.LADDER[1].id, 'next weapon handed out: ' + equipped[equipped.length - 1]);

// ٦) حدث 'kill' من اللاعب بيرقّي، ومن البوت لأ
const { emit } = await import('../src/shared.js');
const s2 = G.state().step;
emit('kill', { killer: 'bot-3', victim: 'player' });
await new Promise(r => setTimeout(r, 5));
ok(G.state().step === s2, 'a bot kill does not advance the ladder');
emit('kill', { killer: 'player', victim: 'bot-3' });
await new Promise(r => setTimeout(r, 10));
ok(G.state().step === s2 + 1, 'a player kill advances the ladder through the event');

// ٧) آخر سلاح = فوز، وبعدها مفيش ترقية
while (G.state().step < G.LADDER.length - 1 && !G.state().done) { G.advance(); await new Promise(r => setTimeout(r, 5)); }
st = G.state();
ok(st.done === true && st.step === G.LADDER.length - 1, 'reaching the last weapon finishes the ladder');
const atEnd = G.state().step;
G.advance();
ok(G.state().step === atEnd, 'no advance after the ladder is finished');

// ٨) الحالة فيها اسم السلاح الحالي واللي بعده (للشريط على الشاشة)
G.stop(); G.start(); await new Promise(r => setTimeout(r, 10));
st = G.state();
ok(st.name === 'P92' && st.next === 'P1911', 'state carries current + next weapon names (' + st.name + ' → ' + st.next + ')');
ok(G.badge && typeof G.badge === 'function', 'badge element exposed');

console.log('\n' + pass + ' pass, ' + fail + ' fail');
process.exit(fail ? 1 : 0);
