// حارس lighting.js: رمل الـdunes باهت + تدرّج قاعدة — node tests/lighting.test.mjs
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// ١) لون مادة الـdunes باهت مش رملي دافي
const m = src.match(/color:\s*(0x[0-9a-fA-F]{6}),\s*roughness:\s*1\.0,\s*metalness:\s*0/);
ok(!!m, 'مادة الـdunes موجودة بنفس الشكل المتوقع');
if (m) {
  const c = parseInt(m[1].slice(2), 16);
  const R = (c >> 16) & 255, B = c & 255, d = B - R;
  ok(d >= -30 && d <= -20, 'الرمل باهت: B−R = ' + d + ' (المسموح −30 لـ −20)');
}
// ٢) تدرّج القاعدة: أول صف أغمق من آخر صف
const sh = src.match(/const shade = \[([0-9.,\s]+)\]/);
ok(!!sh, 'مصفوفة تدرّج القاعدة موجودة');
if (sh) {
  const a = sh[1].split(',').map(Number).filter(n => !isNaN(n));
  ok(a.length >= 2 && a[0] / a[a.length - 1] < 0.8, 'القاعدة أغمق من الأعلى: ' + a[0] + ' / ' + a[a.length - 1]);
}
ok(/vertexColors:\s*true/.test(src), 'الـdunes بستخدم vertex colors');

// ٣) ٨٥٧: الأرضية بتتقري لومينانس + تتلوّن بهدف باهت — لون المادة نفسه أبيض
const fl = src.match(/sandGround\(\{[^}]*sat:\s*([\d.]+),\s*tint:\s*\[([\d.,\s]+)\]/);
ok(!!fl, 'buildFloor بتمرّر sat و tint');
if (fl) {
  const sat = parseFloat(fl[1]);
  const t = fl[2].split(',').map(Number).filter(n => !isNaN(n));
  ok(t.length === 3, 'tint فيه ٣ قنوات');
  // الهدف: ألابيدو متوسط ≈ (0.76,0.73,0.66) sRGB. اللومينانس الخطّي للخريطة ≈ 0.320.
  const L = 0.320;
  const alb = t.map(v => +(v * L).toFixed(3));
  ok(sat <= 0.3, 'الخريطة اتشالت منها saturation: sat=' + sat);
  ok(alb[0] > 0.50 && alb[0] < 0.58 && alb[2] > 0.36 && alb[2] < 0.42,
    'ألابيدو الأرضية في المدى الباهت: ' + alb.join('/') + ' (خطّي)');
  ok(alb[0] - alb[2] < 0.20, 'الفارق R−B خطّي ' + +(alb[0] - alb[2]).toFixed(3) + ' < 0.20 (مش بنّي مشبع)');
}
// ٤) الكثبان: مفيش خريطة بنية على المادة
ok(!/vertexColors:\s*true,\s*map:/.test(src), 'مفيش map على مادة الكثبان');

console.log('');
console.log(fail === 0 ? 'ALL LIGHTING TESTS PASSED (' + pass + ' passed)' : 'LIGHTING TESTS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
