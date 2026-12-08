// ٩٤٩: عينة كسر الدرع — ٠٫٣–٠٫٥ ثانية، موجودة فعلاً ومسجّلة في المشغّل
import { readFileSync, statSync } from 'node:fs';
const A = readFileSync(new URL('../src/modules/audio_free.js', import.meta.url), 'utf8');
const F = new URL('../www/assets/free/audio/sfx_armor_break.ogg', import.meta.url);
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// مدة الـOGG من granule position بتاع آخر صفحة (44100 هرتز)
const buf = readFileSync(F);
let i = 0, last = -1, pages = 0;
while (i + 27 < buf.length) {
  if (buf.toString('ascii', i, i + 4) !== 'OggS') { i++; continue; }
  const gran = Number(buf.readBigInt64LE(i + 6));
  if (gran > 0) last = gran;
  pages++;
  i += 27 + buf[i + 26];
}
const dur = last / 44100;
console.log('# صفحات', pages, 'مدة', dur.toFixed(3), 'ث', 'حجم', statSync(F).size, 'بايت');
ok(dur >= 0.30 && dur <= 0.50, 'المدة في المدى اللي حدده الوالد ٠٫٣–٠٫٥ث: ' + dur.toFixed(3));
ok(statSync(F).size > 2000, 'الملف مش فاضي: ' + statSync(F).size + ' بايت');
ok(/armorbreak: 'sfx_armor_break\.ogg'/.test(A), 'مسجّل في EXTRA_SOUNDS');
ok(/export function armorBreak\(opts = \{\}\) \{ return oneShot\('armorBreak', opts\); \}/.test(A), 'في export armorBreak()');
ok(/oneShot\(name/.test(A) && /replace\(\/\[_-\]\/g, ''\)/.test(A), 'oneShot بيشيل الشرطة فـ"armorBreak" بتلاقي المفتاح');
// الحجم معقول على الموبايل
ok(statSync(F).size < 40000, 'الحجم صغير (أقل من ٤٠ كيلو)');
console.log(fail ? 'FAILED ' + fail : 'ALL OK ' + pass);
process.exit(fail ? 1 : 0);
