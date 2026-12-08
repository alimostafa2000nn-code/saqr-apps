// 966د: الساعة الافتراضية بقت ٨٫٦٨ (شمس ٤٠°) بقرار الأب بعد فريمات U57/U46/U40 — الظل بقى باين.
// الأرقام هنا مشتقّة من الساعة اللي في الموديول، والحارس بيقيس الهندسة والتباين مش رقم محفوظ.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const h = src.match(/hour: ([\d.]+), cycleMin: 0, hour0: ([\d.]+)/);
ok(!!h, 'ساعة البداية موجودة');
if (h) {
  const hour = +h[1];
  ok(Math.abs(hour - 8.68) < 0.01, 'الساعة ٨٫٦٨ (شمس ٤٠°): ' + hour);
  ok(+h[1] === +h[2], 'hour == hour0');
  const el = 62 * Math.sin(Math.PI * (hour - 6) / 12);
  ok(el >= 36 && el <= 44, 'ارتفاع الشمس = ' + el.toFixed(1) + '° (النطاق المقبول ٣٦–٤٤)');
  const sh = 6.8 / Math.tan(el * Math.PI / 180);
  ok(sh > 7.5 && sh < 8.7, 'ظل حيطة ٦.٨م = ' + sh.toFixed(2) + 'م (لازم يطول مع الشمس الواطية)');
  ok(sh / 6.8 > 1.0, 'الظل أطول من الحيطة نفسها: ' + (sh / 6.8).toFixed(2) + '×');
  const lit = 8.5 - sh;
  ok(lit > 0 && lit < 1.2, 'الشارع ٨.٥م: ' + lit.toFixed(2) + 'م مضيء — عند ٤٠° الشارع شبه مغطى بالظل (مقصود)');
  const y = Math.sin(el * Math.PI / 180);
  const dayK = Math.min(1, Math.max(0, (y - 0.35) / 0.35));
  ok(dayK > 0.80, 'dayK = ' + dayK.toFixed(2) + ' (قبة النهار لسه شغالة، مش غروب)');
}
console.log('');
console.log(fail === 0 ? 'SUN ANGLE OK (' + pass + ' passed)' : 'SUN ANGLE FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
