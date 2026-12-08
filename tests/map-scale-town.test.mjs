// ٩٣١: خريطة فيها بلدة مابتاخدش مقياس الميني ٦٥م — تحته scaleTiny بتضغط الأحجام وفلتر
// بيوت البلدة بيرجع صفر، فـinteriors بتقع على fallback أقرب ٥ مبانٍ و٣٤ بيت بلا هيكل.
import { readFileSync } from 'node:fs';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const ctx2d = () => new Proxy({}, { get: (t, k) => (k === 'canvas' ? { width: 128, height: 128 } : () => ({ addColorStop() { } })) });
globalThis.document = { createElement: () => ({ getContext: () => ctx2d(), width: 128, height: 128, style: {} }), createElementNS: () => ({ style: {} }), body: { appendChild() { } }, getElementById: () => null, addEventListener() { } };
globalThis.window = globalThis;
const { mapScaleFor, hasTownJson } = await import('../src/modules/world.js');

const town = JSON.parse(readFileSync(new URL('../www/assets/maps/map_classic_falcon.json', import.meta.url), 'utf8'));
const arena = JSON.parse(readFileSync(new URL('../www/assets/maps/map_arena_yard.json', import.meta.url), 'utf8'));
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(hasTownJson(town) === true, 'classic_falcon فيها بلدة');
ok(hasTownJson({ buildings: [] }) === false, 'خريطة فاضية مافيهاش بلدة');
ok(mapScaleFor(1, town) === 0.2222, 'سبان لوحده على خريطة بلدة = ٢٠٠م مش ٦٥م: ' + mapScaleFor(1, town));
ok(mapScaleFor(20, town) === 0.2222, '٢٠ لاعب على خريطة بلدة = ٠٫٢٢٢٢: ' + mapScaleFor(20, town));
ok(mapScaleFor(1, null) === 0.0722, 'من غير json الميني بيفضل زي ما هو: ' + mapScaleFor(1, null));
console.log('   arena: hasTown=' + hasTownJson(arena) + ' scale(1)=' + mapScaleFor(1, arena));
ok(mapScaleFor(1, town) === mapScaleFor(20, town), 'سبان لوحده وسبان ببوتات = نفس المقياس');
console.log('');
console.log(fail === 0 ? 'MAPSCALE OK (' + pass + ' passed)' : 'MAPSCALE FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
