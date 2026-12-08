// ٨٩٨: تلوينة المبنى كانت بتتحسب وتتبعت لـpush وبتترمي (c مش مستخدم) — يعني كل مباني النوع
// الواحد كانوا لون واحد. التيست هنا بيقيس العامل اللي بيوصل للشيدر فعلًا من نفس دالة الكود.
import { readFileSync } from 'node:fs';
import * as W from '../src/modules/world.js';
import * as THREE from 'three';
const src = readFileSync(new URL('../src/modules/world.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/* ---- ١) الدالة نفسها: التلوينة بتعدّي ---- */
const half = { r: 0.5, g: 0.5, b: 0.5 };
ok(JSON.stringify(W.vertexTintRGB(1, half)) === JSON.stringify([0.5, 0.5, 0.5]), 'vertexTintRGB(1, 0.5) = 0.5 (التلوينة بتتضرب)');
ok(JSON.stringify(W.vertexTintRGB(1, null)) === JSON.stringify([1, 1, 1]), 'من غير تلوينة = ١ (مفيش غمق زيادة)');
ok(JSON.stringify(W.vertexTintRGB(0.78, null)) === JSON.stringify([0.78, 0.78, 0.78]), 'الغمق لوحده لسه شغال (0.78)');

/* ---- ٢) مباني نوع واحد من البالتة الحقيقية: مش كلهم نفس اللون ---- */
const PAL = W.PLASTER_PALETTE;
ok(PAL.length === 6, 'البالتة ٦ ألوان: ' + PAL.length);
const THREE_C = W.vertexTintRGB;   // نفس مسار الكود
const tints = [];
for (let i = 0; i < 12; i++) {
  const hex = PAL[(i * 5) % PAL.length];              // نفس قاعدة dressBuildings
  const cc = new THREE.Color(hex);            // نفس تحويل الكود (sRGB → خطي)
  const c = { r: cc.r * W.PLASTER_NORM, g: cc.g * W.PLASTER_NORM, b: cc.b * W.PLASTER_NORM };
  tints.push({ i, hex: '#' + hex.toString(16).padStart(6, '0'), v: THREE_C(1, c) });
}
const Ls = tints.map(t => lum(t.v));
const distinct = new Set(tints.map(t => t.hex)).size;
const minL = Math.min(...Ls), maxL = Math.max(...Ls), ratio = maxL / minL;
console.log('   الألوان الـ١٢ (نوع واحد):', tints.map(t => t.hex).join(' '));
console.log('   لمعان العامل: أدنى ' + minL.toFixed(3) + ' أقصى ' + maxL.toFixed(3) + ' نسبة ' + ratio.toFixed(2) + '×، ألوان مميزة ' + distinct);
ok(distinct === 6, '٦ ألوان مميزة في ١٢ مبني (' + distinct + ')');
ok(new Set(Ls.map(l => l.toFixed(4))).size > 1, 'اللمعان مش متساوي بين المباني (مفيش ضرب في واحد)');
ok(ratio > 1.10, 'انتشار اللمعان أكبر من ١٫١٠× (' + ratio.toFixed(2) + '×)');
const meanL = Ls.reduce((a, b) => a + b, 0) / Ls.length;
console.log('   متوسط العامل بعد التطبيع: ' + meanL.toFixed(3));
ok(Math.abs(meanL - 1) < 0.02, 'متوسط العامل = ١٫٠ (البلد مش بتغمق: ' + meanL.toFixed(3) + ')');
ok(tints[0].hex !== tints[1].hex && tints[1].hex !== tints[2].hex, 'مبنيين ورا بعض مستحيل نفس اللون');

/* ---- ٣) حراس الكود: التلوينة بتوصل للفيرتكس، ومش بتتحط في wcol كمان ---- */
ok(/const tv = vertexTintRGB\(_b, tint\);/.test(src), 'push بيحسب العامل من vertexTintRGB(_b, tint)');
ok(/col\[i \* 3\] = _f \* tv\[0\];/.test(src), 'اللون النهائي = معامل التظليل × العامل');
ok(/const push = \(kind, geo, pos, ry, color, sx, sy, shade, mtile, tint\) =>/.test(src), 'push ليه باراميتر tint');
ok(/function addBox\(ctx, batch, o, col, solid = true, kind = 'default', shade, tint\)/.test(src), 'addBox بينقل tint');
ok(/addBox\(ctx, batch, o, wcol, o\.solid !== false, o\.material \|\| 'stone', o\.shade, wt\);/.test(src), 'dressBuildings بتبعت wt كتلوينة لوحدها');
ok(!/col\[i \* 3\] = _v \* c\.r/.test(src) && !/new THREE\.Color\(color\)/.test(src.split('function boxBatch')[1].split('return { map, push }')[0]), 'مفيش مسار تاني بيضرب اللون (c اتشال)');
ok(/const wt = tintAt\(j, o\.position\[0\], o\.position\[2\]\);/.test(src), 'wt بتيجي من tintAt');

if (fail) process.exitCode = 1;
console.log(fail ? ('\n' + fail + ' FAIL') : '\nكل ' + pass + ' تأكيد عدّوا');
