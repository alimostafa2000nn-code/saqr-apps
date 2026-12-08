# CREDITS — بيئة `www/assets/models/env/`

## الترخيص: **CC0 1.0 — موثّق لكل أصل على حدة**

كل الملفات دي من **tevy.dev**، والترخيص مكتوب على صفحة كل موديل: **License CC0 1.0**.
(نفس مصدر الأسلحة في `www/assets/models/weapons/`.)

| الملف | النوع | المقاس الحقيقي | مثلثات | الحجم (قبل التصدير الـfloat → بعده) | صفحة الأصل |
|---|---|---|---|---|---|
| `warehouse.glb` | مبنى | 42.2 × 10.63 × 29.65 م | 13,974 | 0.87 → 1.29 MB | https://tevy.dev/models/warehouse |
| `aircraft_hangar.glb` | مبنى | 61.8 × 18.74 × 53 م | 19,548 | 0.96 → 1.56 MB | https://tevy.dev/models/aircraft-hangar |
| `factory_hall.glb` | مبنى | 25.3 × 12.4 × 46.35 م | 30,082 | 1.47 → 2.35 MB | https://tevy.dev/models/factory-hall |
| `abandoned_warehouse_interior.glb` | مبنى داخلي | 20.49 × 9.6 × 30.2 م | 14,866 | 1.13 → 1.68 MB | https://tevy.dev/models/abandoned-warehouse |
| `car_workshop.glb` | مبنى | 16.95 × 7.98 × 14.59 م | 24,168 | 1.38 → 2.04 MB | https://tevy.dev/models/workshop-building |
| `military_guard_tower.glb` | عسكري | 15.28 × 10.5 × 5.8 م | 15,209 | 1.02 → 1.42 MB | https://tevy.dev/models/military-guard-tower |
| `container_stack_20ft_three_high.glb` | حاويات | 5.28 × 7.81 × 6.11 م | 5,242 | 1.01 → 1.18 MB | https://tevy.dev/models/container-stack-20-ft-three-high |
| `container_stack_40ft_two_high.glb` | حاويات | 5.28 × 5.2 × 12.24 م | 4,905 | 1.0 → 1.15 MB | https://tevy.dev/models/container-stack-40-ft-two-high |
| `sandbag_wall_straight.glb` | تحصينات | 2.15 × 1.17 × 0.68 م | 3,242 | 0.55 → 0.62 MB | https://tevy.dev/models/sandbag-wall-straight |
| `razor_wire_pickets.glb` | تحصينات | 3.91 × 1.1 × 1.01 م | 2,531 | 0.35 → 0.41 MB | https://tevy.dev/models/razor-wire-on-pickets |
| `camo_net_poles.glb` | تحصينات | 6.21 × 2.56 × 5.83 م | 2,884 | 0.16 → 0.2 MB | https://tevy.dev/models/camouflage-net-on-poles |
| `concrete_barricade.glb` | حاجز | 1.74 × 0.91 × 1.1 م | 233 | 0.07 → 0.07 MB | https://tevy.dev/models/concrete-block-barricade |
| `dumpster.glb` | بروب | 1.43 × 1.27 × 1.07 م | 4,976 | 0.18 → 0.26 MB | https://tevy.dev/models/dumpster |
| `steel_pallet_rack.glb` | بروب | 8.7 × 5 × 1.5 م | 13,290 | 0.86 → 1.27 MB | https://tevy.dev/models/steel-pallet-rack |
| `rubble_heap_large.glb` | حطام | 9.6 × 3.07 × 9.22 م | 5,983 | 0.87 → 1.05 MB | https://tevy.dev/models/rubble-heap-large |
| `burn_barrel.glb` | بروب | 1.08 × 1.15 × 1.1 م | 690 | 0.07 → 0.08 MB | https://tevy.dev/models/burn-barrel |

**الإجمالي: 11.95 ميجا → 16.63 ميجا** بعد إزالة الـquantization.

## التصدير: بدون `KHR_mesh_quantization`

الأصول الأصلية من tevy بتيجي مضغوطة بـ**KTX2 + meshopt + `KHR_mesh_quantization`**، وده بيكسر
`mergeGeometries()` في three.js (سمات Int16/Uint16 مختلطة مع Float32، والدمج بيرفض يدمج الـuv).

الملفات هنا **متصدّرة تاني بسمات Float32 خام** (`POSITION`, `NORMAL`, `TEXCOORD_0` و`COLOR_0` لو موجود):

- `extensionsUsed` فاضي تماماً، ومفيش `KHR_mesh_quantization` ولا `EXT_meshopt_compression` ولا `KHR_texture_basisu`.
- **نفس المسارات ونفس الأسماء بالظبط** زي النسخة القديمة.
- **نفس عدد المثلثات** لكل ملف (اتأكدنا واحد واحد).
- **نفس الـbbox بالمتر** لكل ملف (اتقاس من الريندر قبل وبعد، مطابق لآخر منزلتين).
- الخرائط مدمجة JPEG: base color و emissive جودة 82، normal و metallicRoughness جودة 88 بدون chroma subsampling.

الفرق الوحيد هو الحجم: +4.68 ميجا مقابل إن الملفات بقت قابلة للدمج في mesh واحد.

## LOD

كل الملفات **LOD1**. اتقارن بـLOD0 على نفس الكاميرا والفرق مش باين على مسافة اللعب، فأخدنا LOD1.
لو احتجت LOD0 لأي مبنى فهو موجود عند tevy على نفس صفحته.

## ملاحظات للمستوى

- كل المقاسات **بالمتر الحقيقي**.
- `abandoned_warehouse_interior` **داخلي جاهز** — مش محتاج تفرشه.
- `warehouse` فيه أبواب رول متحركة بأسماء عُقد (`shutter_*`, `door_*`).
- `container_stack_*` ستاكات جاهزة — مش حاويات فردية.
- `camo_net_poles` و`concrete_barricade` رخاص جداً (١٦٠ و٧٠ كيلو) — يتكرروا براحتهم.
- **الزجاج:** الأصل بيستخدم `KHR_materials_transmission` لبعض الشبابيك، والتصدير لـGLB عادي مابياخدش
  الامتداد ده، فالشبابيك خامة عادية. لو ظهرت مشكلة في اللعبة تتحل يدوي في المادة.
