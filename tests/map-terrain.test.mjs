// ٩٣٧: الساحة بس اللي بتاخد نجيلة وضباب ترابي. البلدة (map_classic_falcon) أرضيتها
// وألوانها وضبابها زي ما هم بالظبط — ده اللي الوالد طلبه صريح.
import { isSahaMap, groundLook, fogMixFor, mapIdFromGlobals, SAHA_OVERLAY, SAND_LOOK, GRASS_LOOK, SAND_HAZE, SAHA_FOG_MIX } from '../src/modules/mapterrain.js';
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

// التوصيل
import { readFileSync } from 'node:fs';
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
ok(/groundLook\(\(j && \(j\.id/.test(W) && /kind, g\.id\)/.test(W), 'worldart بياخد لوك الأرض من id الخريطة ومن id الأرضية');
ok(/sat: _gl\.sat, tint: _gl\.tint/.test(W), 'المادة بتاخد الأرقام من اللوك مش أرقام ثابتة');
ok(/mapIdFromGlobals\(window\)/.test(L) && /fogMixFor\(_mid\)/.test(L) && /S\.scene\.fog\.color\.lerp\(_sandHaze, _mix\)/.test(L), 'lighting بتمزج لون الضباب حسب الخريطة');
console.log('');
console.log(fail ? 'MAP TERRAIN FAILED (' + pass + ' ok, ' + fail + ' fail)' : 'MAP TERRAIN OK (' + pass + ')');
if (fail) process.exitCode = 1;
