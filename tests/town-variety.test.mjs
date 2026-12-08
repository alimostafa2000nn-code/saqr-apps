// حارس تفاوت البلدة: flatRoof + جمالون/شبابيك/أبواب متغيّرة بالبذرة
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
// ٩١٢: الخطة اتنقلت لدالة نقية (facadePlanFor) — الحارس بيتابع نفس الكود في مكانه الجديد.
const blk = src.slice(src.indexOf('export function facadePlanFor'), src.indexOf('// ٧٥٢: mergeGeometries'));
ok(blk.length > 500, 'بلوك بيوت البلدة اتلقى');
ok(/if \(!b \|\| b\.flatRoof\) return out;/.test(blk), 'البيت المسطح بيرجع خطة فاضية');
ok(blk.indexOf('b.flatRoof') < blk.indexOf("add('roofGable'"), 'التخطّي قبل أي إضافة');
ok(/const pitch = 0\.72 \+ 0\.55 \* R\(\)/.test(blk), 'الجمالون بيتحسب لكل بيت مش مسطّح');
ok(/const bs = \(\(typeof b\.seed === 'number'/.test(blk), 'بذرة البيت من b.seed أو من موضعه');
ok(/const R = rngOf\(bs \|\| 1\)/.test(blk), 'مولّد عشوائي مثبّت بالبذرة');
const pitch = blk.match(/const pitch = ([\d.]+) \+ ([\d.]+) \* R\(\)/);
ok(!!pitch, 'الميل بيتغيّر بالبذرة');
if (pitch) { const a = +pitch[1], b2 = +pitch[2]; ok(a >= 0.6 && a + b2 <= 1.4 && b2 > 0.2, 'مدى الميل ' + a + '..' + (a + b2).toFixed(2)); }
const over = blk.match(/const over = ([\d.]+) \+ ([\d.]+) \* R\(\)/);
ok(!!over, 'البروز بيتغيّر بالبذرة');
ok(/rot \+= Math\.PI \/ 2/.test(blk), 'اتجاه التاج بيتقلب لبعض البيوت');
ok(/const dSide = Math\.min\(3, Math\.floor\(R\(\) \* 4\)\)/.test(blk), 'جهة الباب من البذرة');
ok(/const dIdx = \(si === dSide\) \? Math\.floor\(R\(\) \* n\) : -1/.test(blk), 'مكان الباب على الجهة مش ثابت في النص');
ok(/if \(isLong > 7 && R\(\) < 0\.5\) n = Math\.min\(3, n \+ 1\)/.test(blk), 'عدد الشبابيك بيتغيّر');
ok(/if \(R\(\) < 0\.18\) continue;/.test(blk), 'بعض الفتحات مقفولة');
ok(!/if \(si === 0 && i === 0\)/.test(blk), 'الباب مش مثبّت على أول شباك في أول جهة');
// الباب لسه بيتحط مرة واحدة لكل بيت: dIdx واحد بس لكل بيت
ok((blk.match(/dIdx = /g) || []).length === 1, 'dIdx بيتحسب مرة لكل بيت');
console.log('');
console.log(fail === 0 ? 'TOWN VARIETY OK (' + pass + ' passed)' : 'TOWN VARIETY FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
