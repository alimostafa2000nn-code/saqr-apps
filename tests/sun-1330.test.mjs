// ٩١٩: الساعة ١٣:٣٠ — الأرقام اللي القرار اتبني عليها، مربوطة بالموديل مش بالذاكرة.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const h = src.match(/hour: ([\d.]+), cycleMin: 0, hour0: ([\d.]+)/);
ok(!!h, 'ساعة البداية موجودة');
if (h) {
  const hour = +h[1];
  ok(hour === 13.5, 'الساعة ١٣:٣٠ بالظبط: ' + hour);
  ok(+h[1] === +h[2], 'hour == hour0');
  const el = 62 * Math.sin(Math.PI * (hour - 6) / 12);
  ok(Math.abs(el - 57.3) < 0.2, 'ارتفاع الشمس = ' + el.toFixed(1) + '° (المتوقع ٥٧.٣)');
  const sh = 6.8 / Math.tan(el * Math.PI / 180);
  ok(Math.abs(sh - 4.37) < 0.06, 'ظل حيطة ٦.٨م = ' + sh.toFixed(2) + 'م (المتوقع ٤.٣٧)');
  ok(Math.abs(sh / 6.8 - 0.643) < 0.01, 'الظل = ' + (sh / 6.8 * 100).toFixed(0) + '٪ من ارتفاع الحيطة (المتوقع ٦٤٪)');
  const lit = 8.5 - sh;
  ok(Math.abs(lit - 4.13) < 0.08, 'الشارع ٨.٥م: ' + lit.toFixed(2) + 'م مضيء في النص (المتوقع ٤.١٣)');
  // dayK = 1 يعني مسار النهار الكامل في applyAtmos (مفيش دفء غروب ثابت)
  const y = Math.sin(el * Math.PI / 180);
  const dayK = Math.min(1, Math.max(0, (y - 0.35) / 0.35));
  ok(dayK === 1, 'dayK = 1 (قبة النهار كاملة، مش ٠.٢٢ زي ١٦:٢٤): ' + dayK);
}
console.log('');
console.log(fail === 0 ? 'SUN 13:30 OK (' + pass + ' passed)' : 'SUN 13:30 FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
