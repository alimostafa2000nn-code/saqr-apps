# Maydan Saqr - map layout format

خمس ملفات تخطيط، واحد لكل مود. الفورمات واحد في الخمسة، والمهندس يحمّل الملف زي ما هو من غير تخمين.

## Files

| file | mode | size (m) | buildings | cover | flags |
| --- | --- | --- | --- | --- | --- |
| map_classic_falcon.json | classic | 900 x 900 | 30 | 51 | 0 |
| map_arena_yard.json | arena | 120 x 120 | 5 | 16 | 0 |
| map_control_fort.json | control | 420 x 420 | 10 | 26 | 3 |
| map_tdm_ridge.json | team deathmatch | 260 x 260 | 7 | 20 | 0 |
| map_training_ground.json | training | 150 x 150 | 2 | 9 | 0 |

Classic and Control are the big maps. Arena and Training are the small ones, and TDM sits between them.

## Coordinates

- Units are meters. No scaling needed.
- `x` is east, `z` is north, `y` is up. The origin is the center of the map, so `bounds.min` is the south-west corner.
- A box is `position: [x, y, z]`, `size: [width, height, depth]`, `rotation_y: degrees`.
- `position` is the center of the box footprint, sitting on its bottom face. A building with `position.y = 0` stands on the ground. To raise something, set `y` to the height of the surface under it.
- `size` is the full width, height and depth, not half extents. A 10 x 6 x 8 building occupies 10 m along local x, 6 m up, 8 m along local z.
- `rotation_y` is in degrees, clockwise seen from above. `0` means the box depth runs along `+z`. Only y rotation is used, so every box is an OBB with a vertical axis.

## Top-level keys

Every map file has the same keys, in the same order:

- `meta` - `map_id`, `mode_id`, `name_ar`, `name_en`, `format` (`maydan-saqr-map-layout/1`), plus the unit and anchor rules written out.
- `bounds` - `size_m: [width, depth]`, `min`, `max`, `hard_wall` (invisible wall around the play area), `ceiling_m`.
- `ground` - flat slabs. `type: "ground"`, `material` is one of `sand`, `dirt_road`, `paving`, `concrete`, `metal`. A slab at negative `y` is a sunken floor, used for the tunnel floor in the Classic map.
- `areas` - named zones for the mini map, spawn logic and bot navigation: `id`, `name_ar`, `name_en`, `center: [x, z]`, `size: [width, depth]`, `kind`. The Classic map uses the same 12 place ids as the text file (`zone_town_center` covers `place_town_center`).
- `buildings` - enterable or blocking structures: `floors`, `material`, `roof` (false means the top is open, used for plateaus and wreckage).
- `walls` - standalone walls: perimeter, valley rock walls, lane dividers, compound walls. Same box shape, `material` only.
- `cover` - waist-high and chest-high objects that block shots and movement: `type` is `sandbag`, `crate`, `rock`, `stone`, `concrete`, `metal`, `wood`, `stall`.
- `trees` - `type` (`palm`, `dead_tree`), `position`, `height_m`, `canopy_m`, `trunk_m`. Trunk collides, canopy does not.
- `tall_grass` - concealment patches: `position`, `size: [width, height, depth]`. Blocks sight, not movement, not bullets.
- `spawns` - `team_a`, `team_b` (each with `position` and `rotation_y`, facing the map), and `solo_drop_zones` (`position` at drop altitude, `radius_m`) used by Classic.
- `loot_points` - `position`, `tier` (`common`, `rare`), `kind` (`crate`, `ground`).
- `control_flags` - only the Control map fills this: `label` (Arabic letter), `position`, `capture_radius_m`, `owner: "neutral"`.
- `safe_zones` - `type: "safe"` areas (map edge, team bases, training line) with a radius. Anything outside the map edge zone is out of bounds.
- `vehicle_spawns` - `type` (`pickup`, `buggy`), `position`, `rotation_y`.
- `routes` - suggested vehicle paths as `[x, z]` pairs, for bots and for checking that a route is drivable.
- `notes` - short Arabic lines about how the map plays. Not for display.

## Loading

1. Read `bounds.size_m`, build the ground plane and the invisible wall.
2. Load `ground`, then `buildings` and `walls` as static colliders. Every box is one collider with its `rotation_y`.
3. Load `cover` as static colliders with the same box rule.
4. Load `trees` (trunk only) and `tall_grass` (no collision, sight blocker only).
5. Place spawn points and loot points at their `position`, using `rotation_y` for facing.
6. Build the navigation mesh from the union of the ground slabs minus the footprints of `buildings`, `walls` and `cover`.
7. For Control, read `control_flags` and use `capture_radius_m`.

## Rules the layouts follow

- Daylight only. No night variant, no dynamic sun.
- No fixed player count is baked in. Spawn arrays are points, not slots: take as many as the lobby needs and recycle them. Classic ships 6 team points per side and 8 drop zones for a 24 bot match.
- Maps scale by area, not by lobby size: the small maps stay small and hold fewer bots, the big maps hold the full 24.
- The layouts are hand-authored starting points for greyboxing. Materials are names, not assets, and every structure is a box on purpose so it can be replaced one for one with art later.

## v2 — dense towns (map_classic_falcon.json, map_control_fort.json)

Same schema, same field names, same material names as v1. Only the content changed.

- **map_classic_falcon.json** (900×900): 1174 عنصر — 176 مبني، 315 حائط، 306 غطا، 155 نخلة، 105 نقطة غنيمة، 46 عشب، 14 أرضية، 17 منطقة، 16 سبان، 10 عربيات، 4 طرق، 3 مناطق آمنة.
  - البلدة: شبكة ٨×٦ خلية ٤٦ متر، مجمعات مسوّرة ٣٤×٣٤ ببوابة ٤ متر و٢-٣ بيوت جوّاها، شوارع ١٢ متر وأزقة ٣-٤ متر.
  - ٦ ساحات (٤ جوه البلدة + سوق + ساحة الحي الشرقي)، حي شرقي ٨ مجمعات، ٩ عزب ريفية، ٨ حوائط نخل، بئر، محطة طريق، ٤ بلوكات أنفاق، حطام طيارة، نقطة حراسة، سد بقمرين وممر.
- **map_control_fort.json** (420×420): 626 عنصر — 102 مبني، 216 حائط، 163 غطا، 28 نخلة، 56 نقطة غنيمة، 12 أرضية، 8 مناطق، 3 نقط، 12 سبان، 5 عربيات، 2 طريق، 3 مناطق آمنة.
  - نفس أسلوب البلدة الكثيفة حوالين النقط أ/ب/ج، وقاعدتين مسوّرتين على الطرفين.
- **ids**: مسمّاة بنفس أنماط الموديلات (`perim_*`, `town_b_*`, `town_house_row_*`, `side_house_*`, `corner_cover_*`, `lane_cover_*`, `fuel_pump_*`, `market_stall_*`, `iron_peak_*`, `palm_*`, `veh_*`, `well_*`, `wreck_*`, `tunnel_bunker_*`, `*canopy*`, `*checkpoint*`, `*tower*`, `*walkway*`) — ٩٥٧ من ٩٦٢ عنصر في الكلاسيك و٥١٢ من ٥١٤ في السيطرة بيتطابقوا مع مانيفستات الموديلات.
- معاينات: `plan-classic-v2.png` و`plan-control-v2.png` (مسقط أفقي).

## v3 — irregular towns (الحالي)

نفس الـschema ونفس أسماء المواد. البلدة بقت غير منتظمة: خلايا ٣٠-٧٠ متر (السيطرة ٣٠-٦٢)، شوارع ٨-١٤ متر، شارع رئيسي مايل، حارات مسدودة، ساحات وأراضي فاضية وجنينات نخل، صفوف بيوت متلاصقة وعمارات، ودوران مباني ٥-١٥ درجة.

- **map_classic_falcon.json**: ٨٩٧ عنصر — ١٤٩ مبني، ١٦٦ حائط، ١٦٢ غطا، ٢٠٥ نخلة، ٩٨ غنيمة، ٤٠ عشب، ١٨ أرضية، ١٧ منطقة، ١٦ سبان، ١١ عربية.
- **map_control_fort.json**: ٤٥٢ عنصر — ٨٨ مبني، ١٣٠ حائط، ٦٨ غطا، ٥٣ نخلة، ٥١ غنيمة، ١٢ عشب، ١١ أرضية، ٨ مناطق، ٣ نقط، ١٢ سبان، ٥ عربيات.
- مولد الخرايط: `build_maps_v3.py` (بيستورد المساعدات من `build_maps_v2.py`). معاينات: `plan-classic-v3.png`, `plan-control-v3.png`.
- فحص آلي: مفيش id مكرر، مفيش مبني بره الحدود، مفيش تداخل (غير dam_walkway/dam_tower_* على dam_wall وهو مقصود)، ومفيش عربية/سبان/نقطة جوّه مبنى.

## باقي الأوضاع (نفس صيغة v3)

| الملف | الوضع | الحجم | عناصر | مباني | حوائط | غطا | نخل | غنيمة |
|---|---|---|---|---|---|---|---|---|
| map_arena_yard.json | mode_arena | 250×250 | 330 | 68 | 95 | 48 | 37 | 38 |
| map_tdm_ridge.json | mode_team_deathmatch | 500×500 | 416 | 91 | 142 | 69 | 18 | 53 |
| map_training_ground.json | mode_training | 300×300 | 117 | 14 | 12 | 34 | 6 | 12 |
| map_domination_oasis.json | mode_domination (جديد) | 600×600 | 673 | 94 | 129 | 118 | 164 | 82 |

- المولد: `build_maps_v4.py` (بيستخدم مساعدات `build_maps_v3.py`).
- التيم ديث ماتش مبني بالنص والمرايا على المحور X (توازن كامل)، وفيه ٣ مسارات وقاعدتين على ٤٤٠ متر.
- التدريب: خط رمي جنوب، أهداف ٢٥/٥٠/١٠٠ متر بالنص + حيطتين جانبيتين لكل مسافة، مصطبة رمل ورا ١٠٠ متر، مضمار حركة، ساحة بوتات، رصيف أسلحة.
- الدومينيشن: نقط أ/ب/ج على ١٦٠/٠/١٦٠، قاعدتين مسوّرتين، بلدة غير منتظمة.
- معاينات: `plan-arena_yard.png`, `plan-tdm_ridge.png`, `plan-training_ground.png`, `plan-domination_oasis.png`.
- فحص آلي للأربعة: مفيش id مكرر، مفيش خارج الحدود، مفيش تداخل، ومفيش سبان/عربية/نقطة جوّه مبنى.

## طبقة الديكور (decor)

ستة ملفات في `decor/`، واحد لكل خريطة، بنفس صيغة الخرايط (`format: maydan-saqr-map-layout/1`). كل ملف فيه `meta.map_id` = معرّف الخريطة + `_decor`، ونفس `bounds` ونفس `mode_id`، وكل المصفوفات فاضية ما عدا `decor`. المولّد: `build_decor.py`، والمعاينات: `decor/plan-*-decor.png` و`decor/decor-sheet.png`.

كل عنصر في `decor` فيه خمس خانات بس: `id`, `type`, `position [x, y, z]`, `size [العرض، الارتفاع، العمق]` بالمتر، و`rotation_y` بالدرجات. الأصل في نص قاعدة البروب على الأرض (`y` = 0)، والبروب اللي على السطح `y` = ارتفاع سقف المبنى.

| الملف | الخريطة | الوضع | عدد البروب |
|---|---|---|---|
| map_classic_falcon_decor.json | وادي الصقر | mode_classic | ٥٠٣ |
| map_control_fort_decor.json | حصن الوادي | mode_control | ٢٦١ |
| map_arena_yard_decor.json | الحوش | mode_arena | ٢٤٠ |
| map_tdm_ridge_decor.json | التبة الغربية | mode_team_deathmatch | ٢١٨ |
| map_training_ground_decor.json | ميدان التدريب | mode_training | ٦٣ |
| map_domination_oasis_decor.json | واحة النقط | mode_control | ٣٢٨ |

- **العربيات**: واقفة على جنب الشارع (٤-٥ متر من نص الطريق) بدوران موازي للطريق، مش في النص. المحروقة في مواقع القتال (حطام الطيارة في الكلاسيك، النقطة ب في السيطرة والدومينيشن، نص الحوش).
- **أبراج الكهرباء**: خط واحد لكل خريطة على نفس `z` ونفس الارتفاع (٤×١٨×٤)، المسافة بينهم ٦٠-٨٠ متر، والبرج بيتزحزح شوية على نفس الخط لو مكانه واقع في طريق أو مبنى.
- **الأسطح**: التكييفات وتانكات المية والدش على أسطح المباني بس، بارتفاع سقف كل مبنى.
- **الحطام والغطا**: أكياس رمل في زوايا الشوارع ومداخل المباني والتقاطعات، وطوب وبلوكات وكفرات وصناديق في الأركان.
- **الكشك واللافتات والنيون**: جوّه البلدة والمناطق المأهولة بس، مش في الخلا.
- **الإحساس**: الحوش مزدحم (٢٤٠ بروب في ٢٥٠ متر)، التبة مفتوحة (٢١٨ في ٥٠٠ متر)، التدريب منظّم (٦٣ بروب في صفوف منتظمة).
- **فحص آلي**: مفيش id مكرر، مفيش بروب بره الحدود، مفيش بروب جوّه سبان أو على نقطة غنيمة أو ساد الطريق، ومفيش بروب متداخل مع مبني.
- **خانة `meta.prop_types`**: كل نوع بروب بمقاسه وبمعرّف الموديل اللي موجود بالفعل (`mdl_pickup`, `mdl_wood_crate`, `mdl_sandbag_stack`, `mdl_shop_stall`, `mdl_concrete_barrier`)، والباقي `model: null` لسه محتاج موديل.

## النسخ البديلة (b) — تخطيط تاني لكل خريطة

ستة ملفات `map_*_b.json` بنفس حجم ووضع الخريطة الأصلية ونفس صيغة v3، لكن بتخطيط مختلف. المولّد: `build_maps_variants.py`، ومعايناتها `plan-*_b.png`. الديكور بتاعها في `decor/map_*_b_decor.json` ومولّده `build_decor_b.py`.

| الملف | الخريطة | الوضع | الحجم | عناصر | مباني | حوائط | غطا | غنيمة | ديكور |
|---|---|---|---|---|---|---|---|---|---|
| map_classic_falcon_b.json | وادي الصقر | mode_classic | 900×900 | ٨٧٠ | ١٦٧ | ١٩١ | ١٦٨ | ١٠١ | ٥٠٢ |
| map_control_fort_b.json | حصن الوادي | mode_control | 420×420 | ٤١٨ | ٨٤ | ١٠٣ | ٧٧ | ٥٤ | ٢٥٥ |
| map_arena_yard_b.json | الحوش | mode_arena | 250×250 | ٣٠٨ | ٦١ | ٨٠ | ٦٣ | ٤٤ | ٢٥٠ |
| map_tdm_ridge_b.json | التبة الغربية | mode_team_deathmatch | 500×500 | ٥٥٢ | ١٢٥ | ١٥٢ | ١٢٤ | ٧٢ | ٢٥٥ |
| map_training_ground_b.json | ميدان التدريب | mode_training | 300×300 | ١١٦ | ١٤ | ١٢ | ٣١ | ١٢ | ٦٠ |
| map_domination_oasis_b.json | واحة النقط | mode_control | 600×600 | ٦٢٤ | ١١٣ | ١٢٤ | ١٣٨ | ٩٣ | ٤٠٧ |

**إيه اللي اتغيّر في كل خريطة:**
- **الكلاسيك ب**: البلدة اتنقلت غرب والنص، الطريق الرئيسي بقى شمال-جنوب على الشرق، السد في الجنوب الغربي، جبل الحديدة في الجنوب الشرقي، مزرعة النخل في الشمال الشرقي، وحطام الطيارة في الشمال الغربي. السبانات في الزوايا المتقابلة (شمال غرب وجنوب شرق).
- **السيطرة ب**: المحور اتلفّ ٩٠ درجة — القاعدتين شمال وجنوب والنقط أ شمال و ب نص و ج جنوب. المسافة من أي قاعدة للنقط التلاتة: ٨٤ / ١٨٤ / ٢٨٤ متر للفريقين بالظبط.
- **الحوش ب**: أزقة قطرية بتقطع الخريطة على شكل X، وحوشين في الزوايا المتقابلة بدل حوش واحد في النص، والسبانات في الركنين الشمال غربي والجنوب شرقي.
- **التبة ب**: مسارين قطريين بيتقابلوا في قلعة مسوّرة في النص، ومسار أوسط مستقيم، والبلدة بقت حي شمالي وحي جنوبي متماثلين بالمراية على المحور X. المسافة بين القاعدتين ٤٤٨ متر.
- **التدريب ب**: خط الرمي على الغرب والأهداف شرقه على ٢٥ و٥٠ و١٠٠ متر، مضمار الحركة في الشمال الشرقي، وساحة البوتات في الجنوب الغربي.
- **الدومينيشن ب**: النقط على محور مايل — أ جنوب غرب و ب وسط و ج شمال شرق — والقاعدتين على نفس المحور. المسافة من أي قاعدة للنقط: ١١٠ / ٢٩٣ / ٤٧٧ متر للفريقين بالظبط.

**الفحص الآلي على الستة:** مفيش id مكرر، مفيش حاجة بره الحدود، مفيش تداخل مباني، ومفيش سبان/عربية/نقطة جوّه أي هندسة. وديكور الستة كمان عدّى: مفيش بروب جوّه سبان ولا على غنيمة ولا على نقطة ولا ساد طريق.
