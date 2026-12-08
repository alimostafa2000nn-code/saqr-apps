// حارس نورمالز جسم العربية: بتتعاد من الهندسة بعد bakeList
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/vehicles.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const i = src.indexOf("m.name = 'veh_body'");
ok(i > 0, 'ميش veh_body اتلقى');
const before = src.slice(Math.max(0, i - 700), i);
ok(/if \(gBody\) \{[\s\S]{0,300}computeVertexNormals\(\)/.test(before), 'computeVertexNormals قبل إنشاء الميش');
ok(/try \{ gBody\.computeVertexNormals\(\); \} catch \(e\) \{\}/.test(src), 'محمية بـtry/catch');
ok(before.indexOf('computeVertexNormals') < before.indexOf('new THREE.Mesh('), 'الحساب قبل الميش مش بعده');
ok(/const gBody = bakeList\(src, bodyMeshes\)/.test(src), 'gBody لسه بيتعمل من bakeList');
console.log('');
console.log(fail === 0 ? 'VEH NORMALS OK (' + pass + ' passed)' : 'VEH NORMALS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
