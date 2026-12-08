// حارس أرضية اللعب ground_main: خريطة الرمل لومينانس + تلوين باهت، من غير لون دافي فوقها
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(!/color:\s*kind === 'dirt_road' \? 0xa88b5f/.test(src) && !/color:\s*0xc2a878/.test(src),
  'مفيش لون رمل دافي قديم على المادة (0xc2a878 / 0xa88b5f)');
const m = src.match(/sat:\s*([\d.]+),\s*tint:\s*\[([\d.,\s]+)\]/);
ok(!!m, 'نداء sandGround بيمرّر sat و tint');
if (m) {
  const sat = parseFloat(m[1]);
  const t = m[2].split(',').map(Number).filter(n => !isNaN(n));
  const L = 0.320;                       // لومينانس خريطة الرمل في الفضاء الخطّي
  const alb = t.map(v => +(v * L).toFixed(3));
  ok(sat <= 0.3, 'الخريطة بلا تشبّع: sat=' + sat);
  ok(t.length === 3, 'tint ٣ قنوات');
  ok(alb[0] - alb[2] < 0.20, 'R−B خطّي = ' + +(alb[0] - alb[2]).toFixed(3) + ' < 0.20');
  ok(alb[0] > 0.48 && alb[2] > 0.34, 'ألابيدو فاتح: ' + alb.join('/'));
  // الطريق الترابي: أغمق من الرمل بس محايد (R−B مش أكبر من الرمل)
  const c = src.match(/color:\s*kind === 'dirt_road' \? (0x[0-9a-fA-F]{6}) : (0x[0-9a-fA-F]{6})/);
  ok(!!c, 'لون الرمل أبيض والطريق رمادي محايد');
  if (c) {
    ok(parseInt(c[2].slice(2), 16) === 0xffffff, 'رمل ground_main لونه أبيض: ' + c[2]);
    const d = parseInt(c[1].slice(2), 16);
    const dr = (d >> 16) & 255, db = d & 255;
    ok(dr - db <= 26, 'الطريق محايد مش برتقالي: R−B = ' + (dr - db));
  }
}
console.log('');
console.log(fail === 0 ? 'GROUND-MAIN OK (' + pass + ' passed)' : 'GROUND-MAIN FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
