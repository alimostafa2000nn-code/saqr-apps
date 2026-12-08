// حارس UV المية: بلاطة مربعة على صندوق البحر بدل شد ٢١:١
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const m = src.match(/t\.repeat\.set\((\d+), (\d+)\);\s*\n\s*const m = new THREE\.MeshStandardMaterial\(\{\s*\n\s*map: t/);
ok(!!m, 'repeat المية اتلقى في waterMat');
if (m) {
  const ru = +m[1], rv = +m[2];
  ok(!(ru === 2 && rv === 12), 'الشد القديم (2,12) اتشال');
  const tu = 200 / ru, tv = 55 / rv;              // صندوق البحر في خريطة الساحل ٢٠٠×٥٥
  const ratio = Math.max(tu, tv) / Math.min(tu, tv);
  ok(ratio < 1.15, 'البلاطة مربعة: ' + tu.toFixed(2) + 'م × ' + tv.toFixed(2) + 'م (نسبة ' + ratio.toFixed(2) + ')');
  ok(tu > 1.5 && tu < 6, 'مقاس البلاطة معقول: ' + tu.toFixed(2) + 'م');
}
console.log('');
console.log(fail === 0 ? 'WATER UV OK (' + pass + ' passed)' : 'WATER UV FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
