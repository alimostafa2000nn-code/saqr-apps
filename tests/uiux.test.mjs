// اختبارات وحدة الواجهة والتحكم من غير متصفح: تصويت اللوبي + نصوص الوحدة.
// شغّله من جذر الريبو: node tests/uiux.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
import fs from 'node:fs';

/* ---------- شيم صغير للتخزين والـDOM ---------- */
const store = {};
globalThis.localStorage = {
  getItem: k => (store[k] === undefined ? null : store[k]),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; },
};
globalThis.window = globalThis;
const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '',
  classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  appendChild() {}, addEventListener() {}, removeEventListener() {},
  querySelector: () => null, querySelectorAll: () => [],
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
});
globalThis.document = {
  createElement: mkEl, getElementById: () => null, querySelector: () => null,
  querySelectorAll: () => [], addEventListener() {},
  head: { appendChild() {} }, body: { appendChild() {}, classList: { toggle() {} } },
  documentElement: { classList: { toggle() {}, contains() { return false; } } },
};
globalThis.addEventListener = () => {};
globalThis.CustomEvent = class { constructor(t, o) { this.type = t; this.detail = o && o.detail; } };
globalThis.dispatchEvent = () => true;

const { __voteTest } = await import('../src/modules/menu.js');
const STR = JSON.parse(fs.readFileSync(new URL('../www/assets/i18n/strings_uiux.json', import.meta.url), 'utf8'));

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- النصوص ---------- */
const ak = Object.keys(STR.ar).sort(), ek = Object.keys(STR.en).sort();
ok(ak.length === ek.length && ak.every((k, i) => k === ek[i]), 'كل مفتاح عربي ليه نفس المفتاح بالإنجليزي');
ok(Array.isArray(STR.ar.news_items) && STR.ar.news_items.length > 0, 'الجديد في النسخة فيه بنود بالعربي');
ok(Array.isArray(STR.en.news_items) && STR.en.news_items.length === STR.ar.news_items.length, 'نفس عدد البنود بالإنجليزي');
const need = ['tab_gfx', 'tab_sound', 'tab_ctrl', 'tab_acct', 'settings_sens_g', 'settings_sens_s', 'settings_lefty', 'settings_hud', 'menu_quick', 'menu_news', 'lobby_vote', 'lobby_vote_note'];
ok(need.every(k => STR.ar[k] && STR.en[k]), 'كل مفاتيح الشاشات الجديدة موجودة بالعربي والإنجليزي');
ok(need.every(k => String(STR.ar[k]).trim().length > 2), 'مفيش نص عربي فاضي');

/* ---------- تصويت اللوبي ---------- */
const sum = a => a.reduce((x, y) => x + y, 0);
const v = __voteTest.init();
ok(Array.isArray(v.modes) && v.modes.length === 3, 'التصويت على 3 أوضاع');
ok(v.modes.includes('mode_classic') && v.modes.includes('mode_arena') && v.modes.includes('mode_control'), 'الأوضاع التلاتة هي الكلاسيك والساحة والسيطرة');
ok(sum(v.mBot) >= 1, 'أصوات البوتات على الوضع متسجلة');
ok(v.maps.length >= 1, 'فيه خرائط للتصويت على الوضع الفايز');
ok(v.pBot.length === v.maps.length, 'كل خريطة ليها عدّاد أصوات');
ok(__voteTest.modeId() === v.modes[__voteTest.winner(v.mBot, v.myM)], 'الوضع الفايز = صاحب أعلى أصوات');
ok(v.maps.indexOf(__voteTest.mapId()) >= 0, 'الخريطة الفايزة من الخرايط المعروضة');
ok(__voteTest.tally(3, 10).length === 3 && sum(__voteTest.tally(3, 10)) === 10, 'عدّاد الأصوات بيوزّع كل الأصوات');
ok(__voteTest.winner([1, 5, 2], 0) === 1, 'الفايز بياخد أعلى عدّاد');
ok(__voteTest.winner([1, 1, 1], 2) === 2, 'صوت اللاعب بيكسر التعادل');
ok(__voteTest.winner([0, 0], 1) === 1, 'لو مفيش أصوات، صوت اللاعب هو اللي بيحدد');

console.log('\n' + (fail === 0 ? 'ALL UIUX TESTS PASSED' : 'FAILURES: ' + fail) + ' (' + pass + ' passed)');
process.exit(fail ? 1 : 0);
