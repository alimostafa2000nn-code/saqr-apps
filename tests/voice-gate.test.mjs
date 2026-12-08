// ٩٤٨: أزرار الصوت في الواجهة (window.__VOICE) لازم تتطبّق على المايك والسماعة
import { readFileSync } from 'node:fs';
const SRC = readFileSync(new URL('../src/net/voice.js', import.meta.url), 'utf8');
globalThis.window = {};
const { voiceGate, createEar } = await import('../src/net/voice.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const set = v => { globalThis.window.__VOICE = v; };

set(undefined);
let g = voiceGate();
ok(g.mic === true && g.spk === true, 'من غير __VOICE: المايك والسماعة شغالين');
set({ mic: 0, spk: 1, all: 0 }); g = voiceGate();
ok(g.mic === false && g.spk === true, 'mic:0 = المايك مقفول والسماعة شغالة');
set({ mic: 1, spk: 0, all: 0 }); g = voiceGate();
ok(g.mic === true && g.spk === false, 'spk:0 = السماعة مقفولة والمايك شغال');
set({ mic: 0, spk: 0, all: 1 }); g = voiceGate();
ok(g.mic === false && g.spk === false && g.all === true, 'all:1 = الاتنين مقفولين');
set({ mic: 1, spk: 1, all: 0 }); g = voiceGate();
ok(g.mic === true && g.spk === true, 'الرجوع لـ١/١/٠ بيفتح تاني');

// السماعة: play() بترجع ٠ والكتم شغال
const ear = createEar();
const B64 = 'AAAA';
set({ mic: 1, spk: 0, all: 0 });
ok(ear.play('p', B64) === 0, 'spk:0 → ear.play بترجع ٠');
set({ mic: 0, spk: 0, all: 1 });
ok(ear.play('p', B64) === 0, 'all:1 → ear.play بترجع ٠');
ok(ear.stats().played === 0, 'مفيش أي باكدج اتشغّل والكتم شغال');

// الكود نفسه: البوابة موجودة في المسارين
ok(/if \(talking && running && voiceGate\(\)\.mic\)/.test(SRC), 'بوابة المايك على إرسال الفريمات');
ok(/if \(muted \|\| !b64 \|\| !voiceGate\(\)\.spk\) return 0;/.test(SRC), 'بوابة السماعة في ear.play');
ok(/gateTimer = setInterval\(/.test(SRC), 'متابعة كل ٢٥٠ مللي بتقفل مسار المايك نفسه');
ok(/window\.__VOICE_GATE = voiceGate/.test(SRC), 'هوك __VOICE_GATE للفحص من البراوزر');
console.log(fail ? 'FAILED ' + fail : 'ALL OK ' + pass);
process.exit(fail ? 1 : 0);
