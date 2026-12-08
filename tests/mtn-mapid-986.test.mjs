// ٩٨٦: جبال الأفق بتتبني بمعرّف الخريطة المحمّلة (S.json) مش بمعرّف البلدة اللي في الجلوبالز،
// وبتتبني تاني لما الخريطة تتغيّر. ده باج حقيقي: الساحة كانت بتاخد حلقة البلدة.
import { readFileSync } from 'node:fs';
import { mtnLookFor, isSahaExact, isSahaMap } from '../src/modules/mapterrain.js';
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const midLine = (src.match(/const _mid = .*;/) || [''])[0];
ok(/S\.json/.test(midLine), '_mid بيقرا S.json: ' + midLine.slice(0, 110));
ok(midLine.indexOf('S.json') < (midLine.indexOf('S.mapId') >>> 0 === 0 ? Infinity : midLine.indexOf('S.mapId')),
  'S.json قبل S.mapId في الترتيب');
ok(/mapIdFromGlobals\(window\)/.test(midLine) && midLine.indexOf('mapIdFromGlobals') > midLine.indexOf('S.mapId'),
  'الجلوبالز آخر حلقة (بتفضل غلط بعد ما الماتش يبدأ)');

ok(/if \(S\.mountains && \(_mid \? S\.mtnMapId === _mid : true\)\) return S\.mountains;/.test(src),
  'حراسة: نفس الخريطة = مفيش إعادة بناء');
ok(/S\.mtnMapId = _mid;/.test(src), 'المعرّف اللي اتبنت بيه بيتخزّن');
const rebuild = (src.match(/if \(S\.mountains && S\.scene\) horizonMountains\(0\);/g) || []).length;
ok(rebuild === 1, 'إعادة البناء بعد تحميل الخريطة موجودة مرة واحدة: ' + rebuild);

// سلوك الموديول: لوك الساحة مختلف عن البلدة، والساحة بالاسم بالظبط بس
const saha = mtnLookFor('map_arena_saha'), town = mtnLookFor('map_classic_falcon');
console.log('   saha=' + JSON.stringify(saha) + '  town=' + JSON.stringify(town));
ok(saha.hMul <= town.hMul && saha.opacity <= town.opacity, 'الساحة جبال أوطى/أبهت من البلدة');
ok(saha.hMul !== town.hMul || saha.opacity !== town.opacity, 'فيه فرق فعلي — الحلقة مش واحدة للاتنين');
ok(isSahaExact('map_arena_saha') && !isSahaExact('map_arena_yard') && isSahaMap('map_arena_yard'),
  'الساحة بالاسم بالظبط (yard مش داخل)');

console.log('\n' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
