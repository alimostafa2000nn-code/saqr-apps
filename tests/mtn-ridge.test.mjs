// ٩٤٥: حلقة جبال الأفق في الساحة كانت بتقرا «قمم منفصلة عايمة»: ودبان الحلقة بين القمم
// كانت بتنزل قريب من خط الأفق، فبين كل قمتين فراغ. قرار الوالد: سلسلة متصلة + كثبان
// منخفضة عريضة بين السور والجبال. الاختبار ده بيقيس الهندسة نفسها (أرقام) مش نص السورس.
import { readFileSync } from 'node:fs';
import { mtnRing, MTN_FADE, MTN_BASE_Y } from '../src/modules/mtnring.js';
import { mtnLookFor, midDunesFor } from '../src/modules/mapterrain.js';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const rng = (seed) => { let s = seed >>> 0 || 1; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; };
/* ٩٨٤: الحلقة بقت ٥ صفوف بدل ٣، فعدد الصفوف بيتقرا من الهندسة نفسها مش رقم مكتوب. */
const tops = (g) => {
  const p = g.attributes.position.array;
  const nRows = Math.max(1, Math.round(g.__rows || 5));
  const nCols = p.length / (3 * nRows), out = [];
  for (let i = 0; i < nCols; i++) out.push(p[(i * nRows + (nRows - 1)) * 3 + 1]);   // صف القمة لكل عمود
  return out;
};
const lay = { r: 280, hMin: 55, hMax: 115, seg: 84, seed: 4411 };

// ١) من غير floor01: السلوك القديم زي ما هو (الوديان بتنزل تحت نص الارتفاع)
const g0 = mtnRing(Object.assign({}, lay), rng(lay.seed));
const t0 = tops(g0);
ok(Math.min(...t0) >= lay.hMin - 1 && Math.min(...t0) <= lay.hMin + 15, 'من غير floor01: الوادي بينزل حوالين hMin (' + Math.min(...t0).toFixed(0) + ' مقابل ' + lay.hMin + ')');

// ٢) مع floor01: مفيش وادي بينزل تحت الأرضية، والسلسلة متصلة
const FLOOR = 0.55;
const g1 = mtnRing(Object.assign({}, lay, { floor01: FLOOR }), rng(lay.seed));
const t1 = tops(g1);
const mn = Math.min(...t1), mx = Math.max(...t1);
ok(mn >= lay.hMax * FLOOR - 0.01, 'مع floor01: أدنى نقطة في السلسلة = ' + mn.toFixed(1) + ' ≥ ' + (lay.hMax * FLOOR).toFixed(1));
ok(mx <= lay.hMax + 0.01, 'مع floor01: أعلى نقطة ما عدتش hMax = ' + mx.toFixed(1));
ok(mn / mx >= 0.5, 'السلسلة متصلة: نسبة الوادي للقمة ' + (mn / mx).toFixed(2) + ' (لازم ≥ ٠٫٥)');
ok(mn > Math.min(...t0) + 3, 'floor01 رفع الوديان ' + (mn - Math.min(...t0)).toFixed(1) + 'م (' + Math.min(...t0).toFixed(0) + ' ← ' + mn.toFixed(0) + ')');
// مفيش فراغ: كل عمودين متجاورين فرقهم أقل من نص الفرق الكلي
let maxStep = 0;
for (let i = 1; i < t1.length; i++) maxStep = Math.max(maxStep, Math.abs(t1[i] - t1[i - 1]));
ok(maxStep < (mx - mn) * 0.5 + 6, 'مفيش هبوط مفاجئ بين عمودين: أقصى فرق ' + maxStep.toFixed(1) + 'م');

// ٣) الصفوف: القاعدة تحت الأرض، والحد العلوي ألفاه صفر (بيدوب في السما)
const p1 = g1.attributes.position.array, c1 = g1.attributes.color.array;
ok(Math.abs(p1[1] - MTN_BASE_Y) < 0.01, 'صف القاعدة على ' + MTN_BASE_Y + 'م');
ok(Math.abs(c1[3] - 1) < 0.001 && Math.abs(c1[19] - 0) < 0.001, 'ألفا القاعدة واحد وألفا القمة صفر (٥ صفوف — التدويب زي ما هو)');
ok(MTN_FADE > 0.15 && MTN_FADE < 0.45, 'MTN_FADE في المدى المسموح (١٥–٤٥٪): ' + MTN_FADE);

// ٤) مين بياخد floor01: الساحة بس
const s = mtnLookFor('map_arena_saha'), t = mtnLookFor('map_classic_falcon');
ok(s.floor01 >= 0.4 && s.floor01 <= 0.75, 'الساحة: floor01 = ' + s.floor01);
ok(t.floor01 === 0, 'البلدة: floor01 = 0 (حلقة زي ما هي)');

// ٥) التوصيل في worldart
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
ok(/floor01: _ml\.floor01/.test(W), 'horizonMountains بيمرّر floor01 للطبقات');
ok(/wa_middunes/.test(W), 'كثبان النص موجودة باسم wa_middunes');
ok(/midDunesFor\(_mid\)/.test(W), 'كثبان النص بتيجي من midDunesFor حسب الخريطة');
ok(midDunesFor('map_arena_saha').length === 2 && midDunesFor('map_classic_falcon').length === 0, 'حلقتين كثبان للساحة وصفر للبلدة');
console.log('');
console.log(fail ? 'MTN RIDGE FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'MTN RIDGE OK (' + pass + ')');
if (fail) process.exitCode = 1;
