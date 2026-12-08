// ٩٨٧: whitelist كاسترز الظل — الظل للأجسام اللي ظلها بيفرق بس. ٤٩٦ كاستر من ٧٠٥ ميش
// كانوا بيعملوا ٤٢٠ ألف تراينجل ظل مقابل ٤٤٤ ألف في المشهد كله (٩٤٪ ترسيم مكرر).
import { readFileSync } from 'node:fs';
import { shadowCaster, CAST_MIN_H, CAST_MIN_W } from '../src/modules/shadowrule.js';
const L = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

ok(CAST_MIN_H >= 2.0, 'الحد الأدنى لارتفاع الكاستر ٢م (كان ٠٫٣٥): ' + CAST_MIN_H);
ok(!/CAST_MIN_H = 0\.35/.test(L), 'العتبة القديمة ٠٫٣٥ اتشالت من lighting.js');
ok(/return shadowCaster\(\{/.test(L), 'shouldCast بيسأل القاعدة المشتركة');

ok(shadowCaster({ name: 'char_body|mil_uniform|player' }), 'الشخصية بتعمل ظل');
ok(shadowCaster({ name: 'bot_head|mil_uniform|' }), 'البوت');
ok(shadowCaster({ name: 'veh_body|metal|' }), 'العربية');
ok(shadowCaster({ name: 'env_container_2|steel|' , h: 2.6, w: 2.4 }), 'الكونتينر (٢٫٦م)');
ok(shadowCaster({ name: 'env_wall_3|concrete|', h: 3.2, w: 6.0 }), 'حيطة المبنى');
ok(shadowCaster({ name: 'props_palm_2|bark|', h: 7.0, w: 0.5 }), 'النخلة (اسم صريح رغم إن الجذع رفيع)');

ok(!shadowCaster({ name: 'wa_ground_overlay|sand|', h: 0.1, w: 60 }), 'الأرضية مفيش ظل');
ok(!shadowCaster({ name: 'env_grass_3|grass|', h: 0.4, w: 0.5 }), 'العشب');
ok(!shadowCaster({ name: 'env_bush_1|leaf|', h: 1.1, w: 1.0 }), 'الشجيرة');
ok(!shadowCaster({ name: 'props_pebble_7|rock|', h: 0.15, w: 0.2 }), 'الحصى');
ok(!shadowCaster({ name: 'env_gravel|', h: 0.1, w: 3 }), 'الحصى الكبير');
ok(!shadowCaster({ name: 'in_shelf_2|wood|in_root' }), 'الرف الداخلي');
ok(!shadowCaster({ name: 'in_wall_1|plaster|in_root', h: 3.0, w: 4.0 }), 'الديكور الداخلي (^in_)');
ok(!shadowCaster({ name: 'env_crate_small|wood|', h: 0.6, w: 0.7 }), 'صندوق صغير');
ok(!shadowCaster({ name: 'env_barrel|metal|', h: 0.9, w: 0.6 }), 'برميل');
ok(!shadowCaster({ name: 'char_body|mil|', noShadow: true }), 'userData.noShadow بيمنع');
ok(!shadowCaster({ name: 'env_floor|', h: 0.2, w: 20, noShadow: true }), 'الأرضية بعلامة ground');

console.log('\n' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
