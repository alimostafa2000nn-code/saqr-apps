// لوحة حيطان القرية: عائلة واحدة، بلا أحمر مشبع، وكل مادة لسه مميزة
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const block = src.match(/export const MAT = \{[\s\S]*?\n\};/)[0];
const M = {};
for (const m of block.matchAll(/(\w+): (0x[0-9a-fA-F]{6})/g)) M[m[1]] = m[2];
const rgb = (h) => { const v = parseInt(h, 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
const L = (c) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
const sat = (c) => Math.max(...c) - Math.min(...c);
const WALLS = ['mud_brick', 'concrete', 'stone', 'rock', 'wood', 'metal'];
ok(WALLS.every(k => M[k]), 'الست مواد الأساسية موجودة في MAT');
ok(M.mud_brick === '0xd9c9ae', 'mud_brick = 0xd9c9ae (كان 0x8f8074)');
for (const k of WALLS) {
  const c = rgb(M[k]);
  ok(c[0] - c[1] <= 45, k + ': مفيش أحمر طاغي (R−G = ' + (c[0] - c[1]) + ')');
  ok(L(c) >= 80, k + ': لمعان الأساس ≥ ٨٠ (' + L(c) + ')');
}
const ls = WALLS.map(k => L(rgb(M[k])));
ok(Math.max(...ls) - Math.min(...ls) >= 30, 'المدى بين أغمق وأفتح مادة = ' + (Math.max(...ls) - Math.min(...ls)) + ' (لسه مميزين)');
ok(sat(rgb(M.mud_brick)) - sat(rgb(M.concrete)) >= 25, 'طين دافي مقابل خرسانة رمادية: تشبّع ' + sat(rgb(M.mud_brick)) + ' ضد ' + sat(rgb(M.concrete)));
ok(M.sand === '0xa58f66' && M.paving === '0x9d979a' && M.dirt_road === '0xa08f7e', 'مواد الأرض ما اتلمستش (شغل vis-57/58 سليم)');
ok(!/x\.fillStyle='#8d7154'/.test(src) && !/\(181\+v\)/.test(src), 'طوب mud_brick الأحمر القديم اتشال من الكانفس');
ok(/\(200\+v\)\+','\+\(190\+v\)\+','\+\(172\+v\)/.test(src), 'كانفس mud_brick بقى طين فاتح');
// الألابيدو النهائي = كانفس × MAT
const tex = { mud_brick: [200, 190, 172], concrete: [195, 192, 184], stone: [194, 173, 134], rock: [196, 188, 172], wood: [188, 170, 146], metal: [168, 172, 176] };
const before = { mud_brick: [96, 69, 45], concrete: [106, 104, 95], stone: [122, 104, 79], rock: [94, 83, 70], wood: [77, 44, 23], metal: [36, 41, 51] };
for (const k of WALLS) {
  const fin = tex[k].map((v, i) => Math.round(v * rgb(M[k])[i] / 255));
  console.log('   ' + k.padEnd(9) + ' ألابيدو نهائي ' + JSON.stringify(fin) + ' L=' + L(fin) + '  (قبل L=' + L(before[k]) + ')');
  ok(L(fin) > L(before[k]) + 20, k + ': أفتح من قبل بـ' + (L(fin) - L(before[k])) + ' على الأقل');
}
console.log('');
console.log(fail === 0 ? 'WALL PALETTE OK (' + pass + ' passed)' : 'WALL PALETTE FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
