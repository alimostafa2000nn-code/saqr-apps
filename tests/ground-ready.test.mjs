// ٩٤٦: الأرض لازم تكون متلبّسة في أول فريم بعد تبديل الخريطة، مش بعد ١٨٠٠مّ
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// ١) الـid بيتقرا مرة واحدة في أول الدالة
ok(/const _gid = \(j && \(j\.id \|\| \(j\.meta && j\.meta\.map_id\)\)\) \|\| S\.mapId;/.test(src),
  'applyGroundTextures بتقرا id الخريطة مرة واحدة (_gid)');

// ٢) التلبيس idempotent: علامة على المادة نفسها
ok(/m\.material\.userData\.gdKind === kind\s*\n?\s*&& m\.material\.userData\.gdMap === _gid/.test(src),
  'التلبيس بيتخطى الميش المتلبّس بنفس النوع ونفس الخريطة');
ok(/m\.material\.userData\.gdKind = kind; m\.material\.userData\.gdMap = _gid;/.test(src),
  'العلامة بتتكتب على المادة (لو باس الإضاءة بدّلها، العلامة تروح ونعيد)');

// ٣) محاولة كل فريم من أول فريم بعد البناء
const iKick = src.indexOf('requestAnimationFrame(kick)');
const iT1800 = src.indexOf('}, 1800)');
ok(iKick > 0, 'في kick على requestAnimationFrame');
ok(/let dn = 0;\s*\n\s*try \{ dn = applyGroundTextures\(S\.json\); \} catch \(e\) \{\}/.test(src),
  'الـkick بيستدعي applyGroundTextures ويقيس الناتج');
ok(/_kicks < 6 \|\| \(dn === 0 && _kicks < 40\)/.test(src),
  'الـkick بيكرر: ٦ فريمات على الأقل، ولحد ٤٠ فريم لو لسه مفيش تلبيس');
ok(iKick > 0 && iT1800 > 0 && iKick < iT1800, 'الـkick قبل تايمر ١٨٠٠مّ (مش العكس)');

// ٤) شبكة الأمان القديمة لسه موجودة
ok(/}, 1800\)/.test(src) && /}, 5000\)/.test(src), 'تايمرات ١٨٠٠ و٥٠٠٠ لسه كشبكة أمان');

// ٥) مفيش رجوع لـgroundLook بمفتاح مكرر (كان بيكرر نفس التعبير في مكانين)
const dup = (src.match(/groundLook\(\(j && \(j\.id/g) || []).length;
ok(dup === 0, 'مفيش استدعاء groundLook بمفتاح مكرر (' + dup + ')');

// ٦) مراقب تبديل الخريطة: تلبيس فوري من __SCALED_MAP من غير استنى البناء
ok(/const watchMap = \(\) =>/.test(src), 'في مراقب تبديل خريطة (watchMap)');
ok(/id !== _lastMap/.test(src) && /window\.__SCALED_MAP/.test(src), 'المراقب بيقرا __SCALED_MAP عند تغيّر الـid');
const iWatch = src.indexOf('const watchMap = () =>');
const iInit = src.indexOf("register('worldart'");
ok(iWatch > iInit && iInit > 0, 'المراقب مركّب جوّه init بتاع worldart');

console.log(fail ? 'FAILED ' + fail : 'ALL OK ' + pass);
process.exit(fail ? 1 : 0);
