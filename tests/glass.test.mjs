// زجاج واحد: نفس الأرقام في الملفين، ومفيش قيم قديمة
import { readFileSync } from 'node:fs';
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
const I = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const g = W.match(/export const GLASS = \{ base: (0x[0-9A-Fa-f]+), opacity: ([\d.]+), emissive: (0x[0-9A-Fa-f]+), emissiveI: ([\d.]+) \}/);
ok(!!g, 'GLASS معرّف في worldart.js');
ok(/const G = \{ base: (0x8FA9B8), opacity: (0\.55), emissive: (0x22303A), emissiveI: (0\.35) \}/.test(I), 'نفس القيم في interiors.js');
if (g) {
  ok(g[1].toLowerCase() === '0x8fa9b8', 'الأساس 0x8FA9B8 (كان 0x2A3A4A و0xbfe2ee و0x39434f)');
  ok(+g[2] === 0.55, 'الشفافية ٠٫٥٥ (كانت ١٠٠٪ و٠٫٣٢)');
  ok(+g[4] === 0.35, 'الضوء الذاتي ٠٫٣٥ (كان ١٫٠ و٠)');
}
ok(!/0x2A3A4A, \{ kind: 'metal'/.test(W), 'لون مجموعة الشبابيك القديم اتشال');
ok(/const gwinMat = glassMat;/.test(I), 'gwinMat بقى نفس الزجاج (كان تالت شكل)');
ok(!/color: 0xbfe2ee/.test(I), '0xbfe2ee اتشال');
ok(!/color: 0x39434f/.test(I), '0x39434f اتشال');
ok(!/0x33424f/.test(I) && !/0x0b1218/.test(I), 'قيم وكيل الخرايط (0x33424f / 0x0b1218) اتغطّت بالقيم الموحّدة');
ok(/mat\.opacity = GLASS\.opacity/.test(W), 'الشباك بقى شفاف');
const lum = (h) => { const v = parseInt(h, 16); const r=(v>>16)&255, gg=(v>>8)&255, b=v&255; return Math.round(0.2126*r+0.7152*gg+0.0722*b); };
console.log('   لمعان الأساس: قبل worldart ' + lum('2A3A4A') + ' / interiors ' + lum('bfe2ee') + ' → بعد ' + lum('8FA9B8') + ' للاتنين');
console.log('   الضوء الذاتي: قبل ' + lum('39434F') + ' ×١٫٠ → بعد ' + lum('22303A') + ' ×٠٫٣٥');
ok(lum('8FA9B8') > lum('2A3A4A') * 2, 'الأساس بقى أفتح من الشباك الغامق بأكتر من الضعف');
console.log('');
console.log(fail === 0 ? 'GLASS OK (' + pass + ' passed)' : 'GLASS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
