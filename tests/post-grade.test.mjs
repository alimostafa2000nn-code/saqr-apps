// الـgrade: باس واحد (مش اتنين)، جراحة الشيدر بتنجح على نسخة three المسطّبة، والمقادير خفيفة
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const out = readFileSync(new URL('../node_modules/three/examples/jsm/shaders/OutputShader.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(/antialias:false/.test(main) && !/antialias:true/.test(main), 'MSAA الميت مقفول (antialias:false)');
ok(/const outPass=new OutputPass\(\)/.test(main), 'OutputPass بقى في متغيّر عشان نزرع فيه');
ok(!/composer\.addPass\(new OutputPass\(\)\)/.test(main), 'مفيش OutputPass تاني بيتضاف — الباس واحد');
ok(/outPass\.uniforms\.uGradeK=\{value:1\.0\}/.test(main), 'uGradeK موجود والافتراضي 1');

// جراحة الشيدر: نفس نقط الربط اللي في main.js لازم تكون موجودة في three المسطّبة
const A = '\t\tvoid main() {';
const B = '\t\t\t\tgl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n\t\t\t#endif\n';
ok(out.indexOf(A) >= 0, 'نقطة الربط الأولى (void main) موجودة في OutputShader 0.187');
ok(out.indexOf(B) >= 0, 'نقطة الربط التانية (sRGBTransferOETF) موجودة');
const patched = out.replace(A, '\t\tuniform float uGradeK;\n' + A).replace(B, B + '\n\t\t\tgl_FragColor.rgb = gradeLook( gl_FragColor.rgb );\n');
ok(patched.indexOf('uniform float uGradeK;') < patched.indexOf('void main() {'), 'التصريح قبل main (مش جوه)');
ok(patched.indexOf('gradeLook( gl_FragColor.rgb )') > patched.indexOf('sRGBTransferOETF'), 'الـgrade بعد تحويل sRGB (مساحة العرض)');
const open = (patched.match(/\{/g) || []).length, close = (patched.match(/\}/g) || []).length;
ok(open === close, 'الأقواس متوازنة بعد الجراحة: ' + open + '/' + close);

// المقادير: لازم تفضل خفيفة
const k = main.match(/\(c-0\.5\)\*([\d.]+)\+0\.5/);
ok(!!k && +k[1] <= 1.10, 'الكونتراست ≤ ١٠٪: ' + (k && k[1]));
const lift = main.match(/vec3\(([\d.]+),([\d.]+),([\d.]+)\)\*\(1\.0-smoothstep/);
ok(!!lift && +lift[1] <= 0.03, 'رفعة الظل ≤ ٣٪: ' + (lift && lift[1]));
const sat = main.match(/1\.0\+([\d.]+)\*m/);
ok(!!sat && +sat[1] <= 0.15, 'تشبّع الميدتون ≤ ١٥٪: ' + (sat && sat[1]));
const split = main.match(/vec3\((\d\.\d+),(\d\.\d+),(\d\.\d+)\),vec3\((\d\.\d+),(\d\.\d+),(\d\.\d+)\)/);
ok(!!split, 'فصل اللون (ظل بارد / هايلايت دافي) موجود');
if (split) ok(Math.max(+split[3] - 1, +split[4] - 1) <= 0.06, 'الفصل ≤ ٦٪ للقناة');
ok(/if\('grade'in o/.test(main), '__VP بيسمح بـ__VP({grade:0}) للمقارنة');

console.log('');
console.log(fail === 0 ? 'POST GRADE OK (' + pass + ' passed)' : 'POST GRADE FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
