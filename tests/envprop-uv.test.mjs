// ٩٨١: أصول البيئة اللي prims بتاعتها من غير TEXCOORD_0 كانت بتاخد uv كله أصفار
// (texel واحد) فبتترسم بلون مسطّح واحد مهما كانت خامتها. الحارسة دي بتقفل الباب ده:
// لازم box projection حقيقي، ولازم تكسيل التكستشر يبقى Repeat مش Clamp.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(!/new THREE\.Float32BufferAttribute\(new Float32Array\(g\.attributes\.position\.count \* 2\), 2\)/.test(src),
  'مفيش uv أصفار بدل الـUV الناقص');
ok(/if \(!g\.attributes\.uv \|\| _noMap\) _boxUV\(g, ENV_UV_TILE\);/.test(src),
  'الـprim اللي من غير UV (أو خامته بلا map) بياخد box projection');
const tile = +(src.match(/const ENV_UV_TILE = ([\d.]+);/) || [])[1];
ok(tile > 0.5 && tile < 6, 'مقاس التكسيل بالمتر معقول: ' + tile);
ok(/if \(ay >= ax && ay >= az\) \{ u = p\.getX\(i\); v = p\.getZ\(i\); \}/.test(src),
  'السطح الأفقي بياخد X/Z');
ok(/else if \(ax >= az\) \{ u = p\.getZ\(i\); v = p\.getY\(i\); \}/.test(src),
  'الحيطة على المحور X بياخد Z/Y');
ok(/else \{ u = p\.getX\(i\); v = p\.getY\(i\); \}/.test(src),
  'الحيطة على المحور Z بياخد X/Y');
ok(/uv\[i \* 2\] = u \/ tile; uv\[i \* 2 \+ 1\] = v \/ tile;/.test(src),
  'الإحداثي مقسوم على مقاس التكسيل (بالمتر الحقيقي)');
ok(/_mm\.map\.wrapS !== THREE\.RepeatWrapping/.test(src) && /_mm\.map\.wrapS = _mm\.map\.wrapT = THREE\.RepeatWrapping/.test(src),
  'تكستشر الأصل بيتظبط Repeat عشان التكسيل ميتلزقش عند الحواف');
ok(/const _mm = o\.material;/.test(src), 'الإصلاح متطبّق على مادة الـprim نفسه');

console.log('');
console.log(fail ? ('ENVPROP UV FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('ENVPROP UV OK (' + pass + ' passed)'));
if (fail) process.exitCode = 1;
