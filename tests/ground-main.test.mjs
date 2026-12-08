// حارس أرضية اللعب ground_main: خريطة الرمل لومينانس + تلوين باهت، من غير لون دافي فوقها
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(!/color:\s*kind === 'dirt_road' \? 0xa88b5f/.test(src) && !/color:\s*0xc2a878/.test(src),
  'مفيش لون رمل دافي قديم على المادة (0xc2a878 / 0xa88b5f)');
// 937: the numbers moved out of worldart into mapterrain.groundLook(mapId, kind).
const { groundLook } = await import('../src/modules/mapterrain.js');
const L = 0.320;
const sand = groundLook('map_classic_falcon', 'sand');
ok(sand.look === 'sand', 'town look is sand: ' + sand.look);
ok(sand.sat <= 0.3, 'sat <= 0.3: ' + sand.sat);
ok(Array.isArray(sand.tint) && sand.tint.length === 3, 'tint 3 channels');
const alb = sand.tint.map(v => +(v * L).toFixed(3));
ok(alb[0] - alb[2] < 0.20, 'R-B linear = ' + (alb[0] - alb[2]).toFixed(3) + ' < 0.20');
ok(alb[0] > 0.48 && alb[2] > 0.34, 'albedo light: ' + alb.join('/'));
const grass = groundLook('map_arena_saha', 'sand');
ok(grass.look === 'grass', 'saha look is grass: ' + grass.look);
const galb = grass.tint.map(v => +(v * L).toFixed(3));
ok(galb[1] > 2 * galb[0] && galb[1] > 2 * galb[2], 'grass is green: ' + galb.join('/'));
console.log('');
console.log(fail === 0 ? 'GROUND-MAIN OK (' + pass + ' passed)' : 'GROUND-MAIN FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
