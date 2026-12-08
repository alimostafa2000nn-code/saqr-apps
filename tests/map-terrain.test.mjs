// ٩٣٧: الساحة بس اللي بتاخد نجيلة وضباب ترابي. البلدة (map_classic_falcon) أرضيتها
// وألوانها وضبابها زي ما هم بالظبط — ده اللي الوالد طلبه صريح.
import { isSahaMap, isSahaExact, groundLook, fogMixFor, mapIdFromGlobals, peaksOnMap, mtnLookFor, groundMeshMatches, SAHA_OVERLAY, SAND_LOOK, GRASS_LOOK, SAND_HAZE, SAHA_FOG_MIX } from '../src/modules/mapterrain.js';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(isSahaMap('map_arena_saha') && isSahaMap('map_arena_yard'), 'خرايط الساحة معروفة');
ok(!isSahaMap('map_classic_falcon') && !isSahaMap('map_valley') && !isSahaMap('') && !isSahaMap(null), 'البلدة وباقي الخرايط مش ساحة');

const g = groundLook('map_arena_saha', 'dirt_road', 'ground_main');
ok(g.look === 'grass', 'أرضية الساحة الأساسية بقت نجيلة حتى لو نوعها dirt_road (map_arena_saha)');
const y = groundLook('map_arena_yard', 'sand', 'ground_main');
ok(y.look === 'grass', 'الحوش (yard) نجيلة برضه');
const town = groundLook('map_classic_falcon', 'dirt_road', 'ground_main');
ok(town.look === 'sand', 'البلدة أرضيتها ما اتلمستش حتى لو ground_main');
ok(SAHA_OVERLAY.opacity >= 0.35 && SAHA_OVERLAY.opacity <= 0.45, 'شفافية الـoverlay في الساحة ' + SAHA_OVERLAY.opacity);
ok(SAHA_OVERLAY.base[1] > SAHA_OVERLAY.base[0] && SAHA_OVERLAY.base[1] > SAHA_OVERLAY.base[2], 'لون الـoverlay الأساسي أخضر');
ok(SAHA_OVERLAY.patch[1] >= SAHA_OVERLAY.patch[2] && SAHA_OVERLAY.patch[0] < SAHA_OVERLAY.base[0], 'البقع ترابية أغمق من النجيلة');
ok(g.tint[1] > g.tint[0] * 2 && g.tint[1] > g.tint[2] * 2, 'الهدف أخضر: G أعلى من R وB بأكتر من الضعف [' + g.tint.join(', ') + ']');
const s = groundLook('map_classic_falcon', 'sand', 'ground_main');
ok(s.look === 'sand', 'أرضية البلدة لسه رمل');
ok(s.tint.join(',') === SAND_LOOK.tint.join(',') && s.sat === SAND_LOOK.sat, 'أرقام رمل البلدة ما اتغيرتش: ' + s.tint.join(',') + ' sat ' + s.sat);
// الطريق الترابي في الساحة يفضل تراب مش نجيلة
const r = groundLook('map_arena_saha', 'dirt_road', 'ground_alley_n');
ok(r.look === 'sand', 'الطريق الترابي في الساحة فاضل تراب');

ok(mapIdFromGlobals({ __MAPLOADED: { id: 'map_arena_saha' } }) === 'map_arena_saha', 'id الخريطة بيتقرا من __MAPLOADED');
ok(mapIdFromGlobals({ __SCALED_MAP: { meta: { map_id: 'map_arena_yard' } } }) === 'map_arena_yard', 'وبتراجع لـ__SCALED_MAP.meta');
ok(mapIdFromGlobals({}) === '', 'مفيش خريطة = سلسلة فاضية');
ok(fogMixFor('map_arena_saha') === SAHA_FOG_MIX && SAHA_FOG_MIX > 0.5, 'الساحة بتاخد هوا ترابي (مزج ' + SAHA_FOG_MIX + ')');
ok(fogMixFor('map_classic_falcon') === 0 && fogMixFor('map_valley') === 0, 'البلدة ضبابها ما اتلمسش (مزج ٠)');
const c = parseInt(SAND_HAZE.toString(16), 16);
const R = (c >> 16) & 255, B = c & 255;
ok(R - B >= 40, 'هوا الصحرا دافي: R−B = ' + (R - B) + ' (الأزرق القديم 0x749bc6 كان −٥٨)');


/* ٩٤٣: «السطح الأبيض» فوق ground_main في الساحة = بلاطة arena_floor اللي arenaRing
   بيحطها فوق الأرضية (world.js:742) وapplyGroundTextures كانت بتكسّرها smoothSand أبيض.
   الفريم أثبتها: إخفاؤها (probe-one hide-8) رجّع النجيلة (115,133,62). */
const af = groundLook('map_arena_saha', 'concrete', 'arena_floor');
ok(af.look === 'grass', 'بلاطة arena_floor في الساحة بقت نجيلة — دي اللي كانت بتعمل السطح الأبيض');
ok(groundLook('map_classic_falcon', 'concrete', 'arena_floor').look === 'sand', 'نفس البلاطة على البلدة ما اتلمستش');

/* ٩٤٣: قرار الوالد — المخاريط والتلال بتاعة props.js تتشال من map_arena_saha بالظبط. */
ok(isSahaExact('map_arena_saha') && !isSahaExact('map_arena_yard'), 'الساحة بالاسم بالظبط، الحوش مش داخل');
ok(peaksOnMap('map_arena_saha', 32) === false, '٤٤ مخروط + ٢٢ تل بيتشالوا من الساحة');
ok(peaksOnMap('map_arena_saha', 400) === false, 'حتى لو نصف الخريطة كبير');
ok(peaksOnMap('map_arena_yard', 32) === true, 'الحوش القديم زي ما هو');
ok(peaksOnMap('map_classic_falcon', 300) === true, 'البلدة زي ما هي');
const ml = mtnLookFor('map_arena_saha');
ok(ml.hMul <= 0.6 && ml.opacity >= 0.6 && ml.opacity <= 0.85, 'جبال الأفق في الساحة: ارتفاع ×' + ml.hMul + ' عتامة ' + ml.opacity);
const mt = mtnLookFor('map_classic_falcon');
ok(mt.hMul === 1 && mt.opacity === 1 && mt.colMul === 1, 'جبال البلدة ما اتلمستش (×1 عتامة ١ لون ×١)');
ok(ml.colMul < 0.8 && ml.colMul > 0.5, 'لون جبال الساحة أغمق ×' + ml.colMul + ' (قرار الوالد)');

// التوصيل
import { readFileSync } from 'node:fs';
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
ok(/const _gid = \(j && \(j\.id \|\| \(j\.meta && j\.meta\.map_id\)\)\) \|\| S\.mapId;/.test(W) && /groundLook\(_gid, kind, g\.id\)/.test(W), 'worldart بياخد لوك الأرض من id الخريطة (مرة واحدة في _gid) ومن id الأرضية');
ok(/sat: _gl\.sat, tint: _gl\.tint/.test(W), 'المادة بتاخد الأرقام من اللوك مش أرقام ثابتة');
ok(/mapIdFromGlobals\(window\)/.test(L) && /fogMixFor\(_mid\)/.test(L) && /litKFor\(_mid\)\.saha \? _sahaHazeC : _sandHaze/.test(L), 'lighting بتمزج لون الضباب حسب الخريطة (الساحة: هوا أحمر مش رملي)');
/* ٩٤٣: بلاطة arena_floor بتتبني PlaneGeometry (المقاس في width/height، مفيش depth)
   ومطابقة applyGroundTextures كانت بتقرا gp.depth بس — يعني البلاطة عمرها ما اتلبست
   خالص وفضلت مادة الخرسانة الافتراضية البيضا. الفريم أثبتها (البكسل 230,218,200). */
ok(groundMeshMatches({ width: 60.8, height: 60.8 }, { size: [60.8, 0.1, 60.8], position: [0, 0.05, 0] }, { x: 0, z: 0 }) === true, 'بلاطة Plane بتتطابق مع مقاس الأرضية (height = المحور z)');
ok(groundMeshMatches({ width: 64, depth: 64 }, { size: [64, 0.4, 64], position: [0, 0, 0] }, { x: 0, z: 0 }) === true, 'صندوق الأرضية لسه بيتطابق');
ok(groundMeshMatches({ width: 60.8, height: 60.8 }, { size: [64, 0.4, 64], position: [0, 0, 0] }, { x: 0, z: 0 }) === false, 'مقاس مختلف ما بيتطابقش');
ok(groundMeshMatches({ width: 60.8, height: 60.8 }, { size: [60.8, 0.1, 60.8], position: [0, 0.05, 0] }, { x: 30, z: 0 }) === false, 'مكان مختلف ما بيتطابقش');
ok(/groundMeshMatches\(x\.geometry && x\.geometry\.parameters, g, x\.position\)/.test(W), 'worldart بيستخدم المطابقة الموحّدة');
/* ٩٤٣: S.mountains كانت بتتبني مرة واحدة على أول خريطة (map_classic_falcon وقت البوت)
   وتتخزن، فخريطة الساحة كانت بتاخد حلقة البلدة بأرقامها القديمة. */
ok(/\(_mid \? S\.mtnMapId === _mid : true\)\) return S\.mountains/.test(W) && /S\.mtnMapId = _mid/.test(W), 'حلقة الجبال بتتبني تاني لو الخريطة اتغيرت');
const P = readFileSync(new URL('../src/modules/props.js', import.meta.url), 'utf8');
ok(/const _mapId = mapIdFromGlobals\(window\)/.test(P) && /peaksOnMap\(_mapId, half\)/.test(P), 'props.js بيسأل mapterrain قبل ما يبني المخاريط');
ok(/mtnLookFor\(_mid\)/.test(W) && /opacity: _ml\.opacity/.test(W) && /hMin: l\.hMin \* _ml\.hMul/.test(W), 'horizonMountains بياخد الارتفاع والعتامة من mtnLookFor');
ok(/kind === 'paving' \|\| kind === 'concrete'\)[\s\S]{0,700}groundLook/.test(W), 'فرع البلاط في worldart بيسأل groundLook قبل ما يكسّر smoothSand');

console.log('');
console.log(fail ? 'MAP TERRAIN FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'MAP TERRAIN OK (' + pass + ')');
if (fail) process.exitCode = 1;
