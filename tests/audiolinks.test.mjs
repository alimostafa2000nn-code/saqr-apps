// اختبارات توصيل الصوت (٦٥ حدث + الألم + مستوى الصوت) من غير متصفح:
//   node tests/audiolinks.test.mjs
import { register as registerLoader } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
registerLoader('./json-loader.mjs', import.meta.url);

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '',
  classList: { add() { }, remove() { } },
  appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
});
globalThis.document = {
  createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
globalThis.localStorage = { getItem: () => null, setItem() { }, removeItem() { } };

const afx = await import('../src/modules/audiofx.js');
const A = await import('../src/audio.js');
const { __test: T } = afx;
const LINKS = T.LINKS;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const fresh = () => ({ at: new Map(), voices: [] });

/* ---------- ١) كل حدث طلبه المدير ليه صوت ---------- */
const REQUIRED = {
  modes: ['zone_shrink', 'zone_damage', 'point_capture', 'point_contested', 'wave_spawn', 'wave_cleared',
    'teamkill', 'red_zone', 'red_zone_end', 'red_zone_hit', 'airdrop', 'flare', 'crate_open', 'round_end',
    'bomb_planted', 'bomb_defused', 'bomb_exploded', 'flag_taken', 'flag_scored', 'airstrike_incoming',
    'airstrike_hit', 'cash_pickup', 'ladder_step'],
  vehicles: ['vehicle_bail', 'vehicle_seat', 'vehicle_crash', 'vehicle_flipped', 'vehicle_hit_bot',
    'vehicle_kill', 'vehicle_damage', 'vehicle_explode', 'vehicle_righted', 'vehicle_refuel',
    'vehicle_mantle', 'vehicle_tyre', 'vehicle_board'],
  weapons: ['reload_start', 'reload_end'],
  squad: ['squad_toast', 'squad_down', 'squad_dead', 'squad_revived', 'squad_bot_revived', 'squad_ping',
    'squad_chat', 'squad_balloon'],
  loadingscreen: ['loadingscreen_open', 'loadingscreen_close'],
  economy: ['economy_level', 'economy_season', 'economy_claim', 'economy_daily', 'economy_box', 'economy_buy',
    'economy_equip', 'economy_wpnlevel', 'economy_match', 'economy_buy_match', 'economy_cover',
    'economy_kill', 'economy_assist', 'economy_emote'],
};
let total = 0, missing = [];
for (const group of Object.keys(REQUIRED)) {
  for (const ev of REQUIRED[group]) {
    total++;
    if (!LINKS[ev]) missing.push(ev);
  }
}
ok(missing.length === 0, 'كل الـ' + total + ' حدث ليهم صوت' + (missing.length ? ' — ناقص: ' + missing.join(',') : ''));

/* ---------- ٢) respawn وround_start سايبين للواجهة (قرار المدير) ---------- */
ok(!LINKS.respawn, 'respawn مش صوت (حالة للواجهة)');
ok(!LINKS.round_start, 'round_start مش صوت (حالة للواجهة)');

/* ---------- ٣) كل ملف .ogg مكتوب في الخريطة موجود فعلاً على القرص ---------- */
const files = Object.keys(LINKS).map(k => LINKS[k].f).filter(Boolean);
const bad = [...new Set(files)].filter(f => !existsSync(join(ROOT, 'www/assets/audio', f)));
ok(bad.length === 0, 'كل ملفات الصوت موجودة (' + new Set(files).size + ' ملف)' + (bad.length ? ' — ناقص: ' + bad.join(',') : ''));

/* ---------- ٤) مفيش صوت متولّد مكتوب بالغلط (الاسم لازم يكون في SYNTH) ---------- */
const synthNames = Object.keys(A.SYNTH || {});
const badSynth = Object.keys(LINKS).map(k => LINKS[k].s).filter(Boolean).filter(n => synthNames.indexOf(n) < 0);
ok(badSynth.length === 0, 'أسماء الأصوات المتولّدة كلها موجودة' + (badSynth.length ? ' — غلط: ' + badSynth.join(',') : ''));

/* ---------- ٥) مفيش تكرار: نفس الحدث ٥ مرات بسرعة = صوت واحد ---------- */
let st = fresh();
let plays = 0;
for (let i = 0; i < 5; i++) if (T.linkAllows('crate_open', 1000 + i * 10, st)) plays++;
ok(plays === 1, '٥ مرات سريعة من نفس الحدث = صوت واحد');

/* ---------- ٦) بعد ما الـcooldown يخلص، الصوت يرجع ---------- */
st = fresh();
const first = T.linkAllows('crate_open', 1000, st);
const late = T.linkAllows('crate_open', 1000 + 400, st);
ok(first && late, 'بعد الـcooldown الصوت بيشتغل تاني');

/* ---------- ٧) سقف الأصوات المتزامنة ---------- */
st = fresh();
const names = Object.keys(LINKS);
let allowed = 0;
for (let i = 0; i < 30; i++) if (T.linkAllows(names[i % names.length], 5000 + i, st)) allowed++;
ok(allowed <= afx.LINK_MAX_VOICES, 'سقف الأصوات المتزامنة ' + afx.LINK_MAX_VOICES + ' مش بيتعدى (طلع ' + allowed + ')');

/* ---------- ٨) حدث مش موجود = مفيش صوت ومش بيكسر ---------- */
ok(T.linkAllows('حدث_مش_موجود', 0, fresh()) === false, 'حدث مش معروف = مفيش صوت');

/* ---------- ٩) كل حدث ليه cooldown موجب ---------- */
const badCd = Object.keys(LINKS).filter(k => !(LINKS[k].cd > 0));
ok(badCd.length === 0, 'كل حدث ليه cooldown موجب' + (badCd.length ? ' — غلط: ' + badCd.join(',') : ''));

/* ---------- ١٠) مستوى الصوت العام ---------- */
ok(typeof A.setMasterVolume === 'function', 'setMasterVolume موجود في audio.js');
ok(A.setMasterVolume(0.5) === 0.5 && A.getMasterVolume() === 0.5, 'setMasterVolume بيرجّع ويحفظ القيمة');
ok(A.setMasterVolume(2) === 1 && A.setMasterVolume(-3) === 0, 'setMasterVolume بيسقف بين ٠ و١');

/* ---------- ١١) أجواء الخريطة ---------- */
ok(T.ambFor('desert_day') === 'wind', 'خريطة صحرا = ريح');
ok(T.ambFor('night_city') === 'night', 'خريطة ليل = حشرات');
ok(T.ambFor('city_01') === 'day', 'خريطة مدينة = نهار');
ok(T.ambFor(null) === 'wind', 'خريطة مش معروفة = ريح (الافتراضي)');
ok(['wind', 'night', 'day'].indexOf(T.ambFor('x')) >= 0, 'النتيجة دايمًا من الثلاثة الموجودين');

/* ---------- ١٢) وقف كل الصوت ---------- */
ok(typeof A.stopAll === 'function', 'stopAll موجود في audio.js');
ok(A.stopAll() === false, 'stopAll من غير سياق صوت بيرجع false ومش بيكسر');
ok(typeof A.activeCount === 'function' && A.activeCount() === 0, 'activeCount صفر في الاختبار');

/* ---------- ١٣) عقد الـregistry: اللي shared.js بينادي عليه فعلاً ---------- */
const { registry } = await import('../src/shared.js');
const reg = registry.get('audiofx');
ok(!!reg, 'audiofx مسجّل في الـregistry');
ok(reg && typeof reg.init === 'function', 'registry.get(audiofx).init دالة (shared.js:15 بينادي عليها)');
ok(reg && typeof reg.update === 'function', 'registry.get(audiofx).update دالة (اللوب بينادي عليها)');
const regMissing = ['init', 'update'].filter(k => !reg || typeof reg[k] !== 'function');
ok(regMissing.length === 0, 'كل الدوال اللي المستهلك بيناديها موجودة على كائن الـregistry' + (regMissing.length ? ' — ناقص: ' + regMissing.join(',') : ''));

console.log('');
if (fail) { console.log('AUDIOLINKS TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)'); process.exit(1); }
console.log('ALL AUDIOLINKS TESTS PASSED (' + pass + ' passed)');


process.exit(0);
