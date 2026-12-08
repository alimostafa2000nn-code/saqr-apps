// ٩٨٦: حرّاس gradeLook — توازن أبيض بارد + تشبّع ٠٫٦٦. القاعدة: أي تغيير في معادلة لون
// لازم يتحدّث حرّاسها في نفس الكوميت، والتست بيمسك لو النسخة اللي في التست اختلفت عن الشادر.
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const rep = readFileSync(new URL('./horizon-luminance.test.mjs', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const wb = (main.match(/c\*=vec3\((\d\.\d+),(\d\.\d+),(\d\.\d+)\);/) || []).slice(1).map(Number);
ok(wb.length === 3, 'توازن أبيض في main.js: ' + JSON.stringify(wb));
ok(wb[0] === 0.94 && wb[1] === 1.00 && wb[2] === 1.06, 'التوازن ٠٫٩٤ / ١٫٠٠ / ١٫٠٦ (بارد): ' + JSON.stringify(wb));

const sm = main.match(/c=mix\(vec3\(l\),c,\(1\.0\+0\.10\*m\)\*([\d.]+)\);/);
const K = sm ? +sm[1] : NaN;
ok(K === 0.66, 'معامل التشبّع ٠٫٦٦ (مقروء: ' + K + ')');
ok(K > 0.60 && K <= 0.70, 'المعامل جوّه النطاق المسموح (٠٫٦٠، ٠٫٧٠]: ' + K);
ok(K <= 1, 'التشبّع مش بيتضخّم فوق ١ — الـgrade بيقلّل مش بيزوّد: ' + K);

// الحارس اللي في horizon-luminance بيعيد نفس المعادلة — لو الشادر اتغيّر وسابه، التست ده بيقع
const rwb = rep.match(/x \* \[(\d\.\d+), ?(\d\.\d+), ?(\d\.\d+)\]\[i\]/);
ok(!!rwb && +rwb[1] === wb[0] && +rwb[2] === wb[1] && +rwb[3] === wb[2],
  'نسخة horizon-luminance بنفس التوازن: ' + (rwb ? [rwb[1], rwb[2], rwb[3]].join('/') : 'مش موجودة'));
const rk = +(rep.match(/l \+ \(x - l\) \* k \* ([0-9.]+)/) || [])[1];
ok(rk === K, 'ونفس معامل التشبّع في النسخة: ' + rk);

// سلوك: خطوة التشبّع بتقيس الكروما حوالين نفس اللمينانس — الرمل الدافي بيفضل دافي
// (إشارة R−B ما بتتقلبش، والفرق بيتقلّص بنسبة المعامل بالظبط)
const l_of = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const sat = (c, k) => { const l = l_of(c); return c.map(x => l + (x - l) * k); };
const sand = [0.66, 0.55, 0.42];
const g0 = sand[0] - sand[2], g1 = sat(sand, 0.66)[0] - sat(sand, 0.66)[2];
ok(g1 > 0, 'الرمل فضل دافي بعد التشبّع: R−B = ' + g1.toFixed(4));
ok(Math.abs(g1 - g0 * 0.66) < 1e-12, 'الفرق R−B اتقلّص بنسبة المعامل بالظبط: ' + g0.toFixed(4) + ' ← ' + g1.toFixed(4));
const chroma = (c) => Math.max(...c) - Math.min(...c);
ok(chroma(sat(sand, 0.60)) < chroma(sat(sand, 0.66)) && chroma(sat(sand, 0.66)) < chroma(sand),
  'التشبّع بيزيد مع المعامل ويفضل أقل من الأصل: ' + chroma(sat(sand, 0.60)).toFixed(4) + ' < ' + chroma(sat(sand, 0.66)).toFixed(4) + ' < ' + chroma(sand).toFixed(4));

console.log('\n' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
