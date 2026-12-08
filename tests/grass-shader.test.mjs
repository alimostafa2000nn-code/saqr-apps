// ٩٤٠: النجيلة لازم تتركّب من لومينانس الخريطة بتدرّج أخضر، مش ضرب الرمل في tint (ده بيطلع زيتي).
import { readFileSync } from 'node:fs';
const G = readFileSync(new URL('../src/modules/grounddetail.js', import.meta.url), 'utf8');
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
ok(/uniform float uGrass;/.test(G), 'الشيدر فيه uGrass');
ok(/vec3 gGrass = mix\( uGreenLo, uGreenHi, clamp\( gL \* 1\.7, 0\.0, 1\.0 \) \);/.test(G), 'التدرّج الأخضر مبني على لومينانس gL');
ok(/gCol = mix\( gCol, gGrass, uGrass \);/.test(G), 'النجيلة بتحل محل نتيجة الرمل (مش بتتضرب فيها)');
ok(/uGrass: \{ value: o\.grass \? 1 : 0 \}/.test(G), 'uniform بيتظبط من خيار grass');
const lo = G.match(/uGreenLo: \{ value: new THREE\.Color\((0x[0-9a-f]{6})\) \}/);
const hi = G.match(/uGreenHi: \{ value: new THREE\.Color\((0x[0-9a-f]{6})\) \}/);
ok(!!lo && !!hi, 'اللونين موجودين');
if (lo && hi) {
  const rgb = (h) => [parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), parseInt(h.slice(6, 8), 16)];
  const a = rgb(lo[1]), b = rgb(hi[1]);
  ok(a[1] > a[0] && a[1] > a[2], 'الغامق أخضر: [' + a.join(',') + ']');
  ok(b[1] > b[0] && b[1] > b[2] && b[1] > a[1], 'الفاتح أخضر وأفتح: [' + b.join(',') + ']');
  ok(b[0] - b[2] < 60 && a[0] - a[2] < 40, 'مفيش صفرة زايدة (R−B صغير)');
}
ok(/grass: _gl\.look === 'grass'/.test(W), 'worldart بيبعت grass للساحة بس');
console.log('');
console.log(fail ? 'GRASS SHADER FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'GRASS SHADER OK (' + pass + ')');
if (fail) process.exitCode = 1;
