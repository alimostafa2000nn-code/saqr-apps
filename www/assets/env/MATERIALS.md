# MATERIALS.md — PBR materials (فرع `assets-pbr`)

تاريخ التحميل: 2026-12-07. المصدر: **Poly Haven** — كل ملفاتها **CC0 1.0**، استخدام تجاري بدون أي إسناد مطلوب
(https://polyhaven.com/license). مش مأخوذ أي حاجة من لعبة، ومفيش أي ملف مصدره مش واضح.

## الملفات — `www/assets/env/pbr/`

كل مادة 3 خرائط: `_color` (albedo, sRGB) + `_normal` (OpenGL, linear) + `_roughness` (linear).
`1k` = 1024×1024، و`2k` = 2048×2048 للأسطح الكبيرة بس.

| النوع | الوصف | الملفات | صفحة المصدر | المؤلف | الرخصة | التكرار الأصلي | الحجم |
|---|---|---|---|---|---|---|---|
| `sand` | رمل | `mat_sand_color_1k.jpg` (473KB)<br>`mat_sand_normal_1k.jpg` (857KB)<br>`mat_sand_roughness_1k.jpg` (185KB) | https://polyhaven.com/a/sand_01 | Rob Tuytel | CC0 1.0 | 1.5م × 1.5م | 1516 KB |
| `stone` | حجر رملي (طوب حجري) | `mat_stone_color_1k.jpg` (897KB)<br>`mat_stone_normal_1k.jpg` (1113KB)<br>`mat_stone_roughness_1k.jpg` (559KB) | https://polyhaven.com/a/yellow_stone_wall | Sơn Nguyễn | CC0 1.0 | 2م × 2م | 2570 KB |
| `mud_brick` | طوب طيني/أدوبي | `mat_mud_brick_color_1k.jpg` (731KB)<br>`mat_mud_brick_normal_1k.jpg` (1275KB)<br>`mat_mud_brick_roughness_1k.jpg` (333KB) | https://polyhaven.com/a/clay_block_wall | Amal Kumar | CC0 1.0 | 2م × 2م | 2340 KB |
| `concrete` | خرسانة قديمة | `mat_concrete_color_1k.jpg` (751KB)<br>`mat_concrete_normal_1k.jpg` (1167KB)<br>`mat_concrete_roughness_1k.jpg` (249KB)<br>`mat_concrete_color_2k.jpg` (3036KB)<br>`mat_concrete_normal_2k.jpg` (4824KB)<br>`mat_concrete_roughness_2k.jpg` (1076KB) | https://polyhaven.com/a/concrete_wall_006 | Dario Barresi, Charlotte Baglioni | CC0 1.0 | 2م × 2م | 11105 KB |
| `paving` | بلاط/إنترلوك متشقق | `mat_paving_color_1k.jpg` (683KB)<br>`mat_paving_normal_1k.jpg` (687KB)<br>`mat_paving_roughness_1k.jpg` (325KB) | https://polyhaven.com/a/concrete_pavers_02 | Amal Kumar | CC0 1.0 | 2م × 2م | 1696 KB |
| `wood` | خشب قديم | `mat_wood_color_1k.jpg` (896KB)<br>`mat_wood_normal_1k.jpg` (502KB)<br>`mat_wood_roughness_1k.jpg` (510KB) | https://polyhaven.com/a/wood_planks_dirt | Rob Tuytel | CC0 1.0 | 2م × 2م | 1910 KB |
| `metal` | صاج مضلّع مصدّي | `mat_metal_color_1k.jpg` (605KB)<br>`mat_metal_normal_1k.jpg` (616KB)<br>`mat_metal_roughness_1k.jpg` (315KB) | https://polyhaven.com/a/rusty_corrugated_iron | Charlotte Baglioni | CC0 1.0 | 2م × 2م | 1536 KB |
| `rock` | وجه صخري | `mat_rock_color_1k.jpg` (796KB)<br>`mat_rock_normal_1k.jpg` (1118KB)<br>`mat_rock_roughness_1k.jpg` (338KB)<br>`mat_rock_color_2k.jpg` (2910KB)<br>`mat_rock_normal_2k.jpg` (3931KB)<br>`mat_rock_roughness_2k.jpg` (1261KB) | https://polyhaven.com/a/rock_04 | Rob Tuytel | CC0 1.0 | 1.5م × 1.5م | 10355 KB |
| `plaster` | محارة طينية (إضافة) | `mat_plaster_color_1k.jpg` (345KB)<br>`mat_plaster_normal_1k.jpg` (766KB)<br>`mat_plaster_roughness_1k.jpg` (337KB) | https://polyhaven.com/a/clay_plaster | Amal Kumar | CC0 1.0 | 2م × 2م | 1450 KB |

## التعديلات
مفيش أي تعديل على الصور: اتنزّلت JPG من Poly Haven زي ما هي، واتأكد الـMD5 بتاع كل ملف من الـAPI قبل الحفظ.
كل ملف قابل للتكرار (seamless) زي ما هو منزّل من المصدر.

## للمهندس
- three.js: `new THREE.MeshStandardMaterial({ map, normalMap, roughnessMap })`.
- `map.colorSpace = THREE.SRGBColorSpace`، و`normalMap`/`roughnessMap` يفضلوا `NoColorSpace` (linear).
- `wrapS = wrapT = THREE.RepeatWrapping`، و`repeat = (حجم السطح بالمتر) / (مقياس التكرار فوق)`.
- `normalScale` افتراضي (1,1). لو الحواف طالعة قوية على الموبايل، خليها (0.7,0.7).
- `roughness` بيتبص من الـmap، فمتحددش `roughness` رقم كبير مع الـmap (سيبها 1.0).
- `anisotropy = 4` كفاية على الموبايل؛ 8 لو الجهاز قوي.
- الملفات الـ`2k` بديل للـ`1k` لنفس النوع (مش إضافة): لو اللودر بياخد واحد، خد `2k` للأسطح الكبيرة و`1k` للباقي.

## الحجم
الإجمالي: **35.3 ميجا** في 33 ملف (منهم 17.4 ميجا لثلاث مواد بـ2k).
لو الحجم مشكلة على الـAPK، الـ1k لوحده بيغطي كل التسع مواد في 17.9 ميجا.
