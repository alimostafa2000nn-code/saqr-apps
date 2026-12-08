// ٨٨٥: السور السطحي لازم يطابق بصمة المبنى بالظبط مهما كان مقاس الخريطة (M = bounds.max[0]/100)
import { readFileSync } from 'node:fs';
const mod = await import('../src/modules/world.js');
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const parapets = (M, size = [7.6, 3.4, 9.2]) => {
  const j = { bounds: { max: [100 * M, 100 * M] }, buildings: [{ id: 'b', position: [0, 0, 0], size, rotation_y: 0, material: 'concrete' }], walls: [] };
  mod.dressBuildings(j);
  return { all: j.walls.filter(w => !w.det && w.size[1] > 0.8 && w.size[1] < 0.9 && w.material === 'concrete'), j };
};

for (const M of [1, 1.25, 1.5]) {
  const { all } = parapets(M);
  ok(all.length === 4, 'M=' + M + ': أربع حيطان سور: ' + all.length);
  const long = all.filter(w => w.size[0] > 1).map(w => w.size[0]);
  const side = all.filter(w => w.size[2] > 1).map(w => w.size[2]);
  ok(long.every(v => Math.abs(v - 7.6) < 1e-6), 'M=' + M + ': طول السور = عرض المبنى 7.6م (مش ' + (7.6 * M).toFixed(2) + '): ' + long.join(','));
  ok(side.every(v => Math.abs(v - 9.2) < 1e-6), 'M=' + M + ': عمق السور = عمق المبنى 9.2م: ' + side.join(','));
  ok(all.every(w => Math.abs(w.size[2] - 0.22) < 1e-6 || Math.abs(w.size[0] - 0.22) < 1e-6), 'M=' + M + ': سمك السور 0.22م ثابت');
  ok(all.every(w => Math.abs(w.size[1] - 0.85) < 1e-6), 'M=' + M + ': ارتفاع السور 0.85م ثابت');
  ok(all.every(w => Math.abs((w.position[1] - w.size[1] / 2) - 3.4) < 0.01), 'M=' + M + ': قاعدة السور على سطح المبنى بالظبط (3.40م)');
}
// مش بنقيس على السور نفسه إنه M× — بنقيس على أي مبنى تاني إن النسبة ما اتغيّرتش
{
  const a = parapets(1).all.map(w => w.size.join('x')).sort().join('|');
  const b = parapets(1.5).all.map(w => w.size.join('x')).sort().join('|');
  ok(a === b, 'نفس مقاسات السور على M=1 و M=1.5 — يعني مفيش ×M مستخبي');
}
// السور مش تفصيل واجهة (det) — ده سور حقيقي بيفضل على كل المباني
{
  const { all } = parapets(1.25);
  ok(all.every(w => !w.det), 'السور مش معلَّم كتفصيل واجهة (بيفضل على البيوت المسقوفة كمان)');
}
ok(!/put\(0, h \+ S\(ph\) \/ 2/.test(src), 'الصيغة القديمة S(ph)/2 اتشالت من الكود');
ok(/put\(0, h \+ ph \/ 2, d \/ 2 - t \/ 2, W\(w\), W\(ph\), W\(t\), 'concrete'\)/.test(src), 'الصيغة الجديدة W(w)/W(ph)/W(t) موجودة');

console.log('');
console.log(fail === 0 ? 'PARAPET FIT OK (' + pass + ' passed)' : 'PARAPET FIT FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
