// اختبارات أصوات السلاح: كل سلاح بينادي ملف طلقة مختلف + إعادة التلقيم + مسارات الـhandling.
//   node tests/weaponsfx.test.mjs
import fs from 'fs';
import path from 'path';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

const AUD = 'www/assets/audio';
const has = p => fs.existsSync(path.join(AUD, p));

// --- ستابات الويب أوديو (زي tests/audio.test.mjs) ---
let fetchCalls = 0;
globalThis.window = globalThis;
globalThis.fetch = () => { fetchCalls++; return Promise.resolve({ ok: true, arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)) }); };
const node = () => ({ connect() { }, disconnect() { }, gain: { value: 0, setValueAtTime() { }, setTargetAtTime() { }, linearRampToValueAtTime() { }, exponentialRampToValueAtTime() { } }, frequency: { value: 0, setValueAtTime() { }, setTargetAtTime() { }, linearRampToValueAtTime() { }, exponentialRampToValueAtTime() { } }, pan: { value: 0, setValueAtTime() { }, setTargetAtTime() { }, linearRampToValueAtTime() { } }, Q: { value: 0 }, type: '', buffer: null, loop: false, playbackRate: { value: 1 }, start() { }, stop() { }, delayTime: { value: 0 } });
class FakeAC {
  constructor() { this.state = 'running'; this.currentTime = 0; this.sampleRate = 44100; this.destination = {}; }
  createGain() { return node(); } createDelay() { return node(); } createBiquadFilter() { return node(); }
  createStereoPanner() { return node(); } createOscillator() { return node(); } createBufferSource() { return node(); }
  createBuffer(ch, n) { return { length: n, numberOfChannels: ch, getChannelData: () => new Float32Array(n) }; }
  decodeAudioData(b, ok) { const buf = { length: 44100, numberOfChannels: 1, duration: 1 }; setTimeout(() => ok(buf), 0); return Promise.resolve(buf); }
  resume() { return Promise.resolve(); }
}
globalThis.AudioContext = FakeAC;
globalThis.__AUDIO_NO_AUTOWARM = true;

const A = await import('../src/audio.js');
const D = await import('../src/data.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const ids = Object.keys(D.WEAPONS);
ok(ids.length >= 30, 'WEAPONS فيه كل أسلحة اللعبة (' + ids.length + ')');

// ١) كل سلاح ليه ملف طلقة موجود على القرص
const missingFire = ids.filter(id => !has(A.firePath(id)));
ok(missingFire.length === 0, 'كل سلاح ملف طلقته موجود: ' + ids.length + ' سلاح' + (missingFire.length ? ' — ناقص: ' + missingFire.join(',') : ''));

// ٢) الأسلحة الحقيقية بتضرب ملفات مختلفة (مش صوت واحد للكل)
const fired = ids.map(id => A.firePath(id));
const uniq = new Set(fired);
ok(uniq.size >= 20, 'عدد ملفات الطلقات المختلفة: ' + uniq.size + ' من ' + ids.length + ' سلاح');
const three = ['m416', 'kar98k', 's686'].map(id => A.firePath(id));
ok(new Set(three).size === 3, '٣ أسلحة = ٣ ملفات: ' + three.join(' | '));
ok(three.every(has), 'التلاتة موجودين فعلًا على القرص');
ok(A.firePath('m762') === 'weapons/beryl.ogg' && A.firePath('kar98k') === 'weapons/kar98.ogg',
  'الأسماء المختلفة بتتحوّل صح (m762→beryl، kar98k→kar98)');
ok(A.firePath('m416', 'weapons/awm.ogg') === 'weapons/awm.ogg', 'ملف جاهز من اللعبة بيغلب الخريطة');
ok(A.firePath({ id: 'uzi' }) === 'weapons/uzi.ogg', 'أوبجكت بدل id ميبنيش [object Object].ogg');
ok(A.firePath('') === 'weapons/m416.ogg', 'id فاضي بيرجع لافتراضي معقول');
ok(A.firePath('grenade') === 'explosions/explosion_1.ogg' && has('explosions/explosion_1.ogg'), 'القنبلة بتضرب صوت الانفجار مش ملف سلاح');

// ٣) إعادة التلقيم: مختلفة بين الفئات، وموجودة
const classes = ['rifle', 'smg', 'lmg', 'sniper', 'shotgun', 'pistol'];
const reloads = classes.map(c => A.reloadPath(c, false));
ok(new Set(reloads).size === 6, '٦ فئات = ٦ أصوات تلقيم مختلفة');
ok(reloads.every(has), 'كل ملفات التلقيم الكامل موجودة');
ok(classes.every(c => has(A.reloadPath(c, true))), 'كل ملفات التلقيم السريع موجودة');
ok(A.reloadPath('m416', false) !== A.reloadPath('m416', true), 'التلقيم السريع مختلف عن الكامل');
ok(classes.every(c => has(A.swapPath(c))), 'كل ملفات تبديل السلاح موجودة');
ok(classes.every(c => has(A.adsPath(c, true)) && has(A.adsPath(c, false))), 'كل ملفات الـADS (in/out) موجودة');

// ٤) سجل التشغيل: بيسجّل الملف اللي اشتغل فعلًا
A.initAudio();
const st = await A.warmAll(['weapons/akm.ogg'], { concurrency: 1 });
ok(st.ok === 1, 'تسخين ملف واحد نجح');
A.playLog(true);
const played = A.play('weapons/akm.ogg', { vol: 0.4 });
ok(played === true, 'الملف اشتغل');
ok(A.playLog().indexOf('weapons/akm.ogg') >= 0, 'السجل فيه مسار الملف اللي اشتغل');
A.playLog(true);
ok(A.playLog().length === 0, 'السجل بيتفرّغ عند الطلب');


// ٥) أسلحة البوتات: كل id في BOT_GUNS (bots.js:317) لازم يطلع صوت موجود — مفيش بوت بيضرب في صمت
const botsSrc = fs.readFileSync('src/modules/bots.js', 'utf8');
const gm = botsSrc.match(/BOT_GUNS\s*=\s*\[([^\]]+)\]/);
ok(!!gm, 'لقينا قايمة أسلحة البوتات في bots.js');
const botGuns = gm ? gm[1].split(',').map(x => x.trim().replace(/['"]/g, '')).filter(Boolean) : [];
ok(botGuns.length >= 10, 'قايمة أسلحة البوتات (' + botGuns.length + ' سلاح)');
const silent = botGuns.filter(id => !has(A.firePath(id)));
ok(silent.length === 0, 'كل سلاح بوت له صوت موجود' + (silent.length ? ' — صامت: ' + silent.join(',') : ''));
const botFiles = new Set(botGuns.map(id => A.firePath(id)));
ok(botFiles.size >= 8, 'أسلحة البوتات بتطلع ' + botFiles.size + ' صوت مختلف');

console.log('\n' + (fail ? 'WEAPON SFX TESTS FAILED' : 'ALL WEAPON SFX TESTS PASSED') + ' (' + pass + ' passed' + (fail ? ', ' + fail + ' failed' : '') + ')');
process.exit(fail ? 1 : 0);
