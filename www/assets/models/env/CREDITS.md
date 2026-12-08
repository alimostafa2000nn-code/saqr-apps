# CREDITS — بيئة `www/assets/models/env/`

## الترخيص: **CC0 1.0 — موثّق لكل أصل على حدة**

كل الملفات دي من **tevy.dev**، والترخيص مكتوب على صفحة كل موديل: **License CC0 1.0**.
(نفس مصدر الأسلحة في `www/assets/models/weapons/`.)

| الملف | النوع | المقاس الحقيقي | مثلثات | GLB | صفحة الأصل |
|---|---|---|---|---|---|
| `warehouse.glb` | مبنى | 42.2 × 10.63 × 29.65 م | 13,854 | 0.87 MB | https://tevy.dev/models/warehouse |
| `aircraft_hangar.glb` | مبنى | 61.8 × 18.74 × 53 م | 19,296 | 0.96 MB | https://tevy.dev/models/aircraft-hangar |
| `factory_hall.glb` | مبنى | 25.3 × 12.4 × 46.35 م | 30,082 | 1.47 MB | https://tevy.dev/models/factory-hall |
| `abandoned_warehouse_interior.glb` | مبنى داخلي | 20.49 × 9.6 × 30.2 م | 14,866 | 1.13 MB | https://tevy.dev/models/abandoned-warehouse |
| `car_workshop.glb` | مبنى | 16.95 × 7.98 × 14.6 م | 24,168 | 1.38 MB | https://tevy.dev/models/workshop-building |
| `military_guard_tower.glb` | عسكري | 15.28 × 10.5 × 5.8 م | 15,209 | 1.02 MB | https://tevy.dev/models/military-guard-tower |
| `container_stack_20ft_three_high.glb` | حاويات | 5.28 × 7.81 × 6.11 م | 5,242 | 1.01 MB | https://tevy.dev/models/container-stack-20-ft-three-high |
| `container_stack_40ft_two_high.glb` | حاويات | 5.28 × 5.2 × 12.24 م | 4,905 | 1.0 MB | https://tevy.dev/models/container-stack-40-ft-two-high |
| `sandbag_wall_straight.glb` | تحصينات | 2.15 × 1.17 × 0.67 م | 3,242 | 0.55 MB | https://tevy.dev/models/sandbag-wall-straight |
| `razor_wire_pickets.glb` | تحصينات | 3.91 × 1.1 × 1.01 م | 2,531 | 0.35 MB | https://tevy.dev/models/razor-wire-on-pickets |
| `camo_net_poles.glb` | تحصينات | 6.23 × 2.56 × 5.83 م | 2,884 | 0.16 MB | https://tevy.dev/models/camouflage-net-on-poles |
| `concrete_barricade.glb` | حاجز | 1.75 × 0.91 × 1.11 م | 233 | 0.07 MB | https://tevy.dev/models/concrete-block-barricade |
| `dumpster.glb` | بروب | 1.43 × 1.27 × 1.07 م | 4,976 | 0.18 MB | https://tevy.dev/models/dumpster |
| `steel_pallet_rack.glb` | بروب | 8.7 × 5 × 1.5 م | 13,290 | 0.86 MB | https://tevy.dev/models/steel-pallet-rack |
| `rubble_heap_large.glb` | حطام | 9.6 × 3.07 × 9.25 م | 5,983 | 0.87 MB | https://tevy.dev/models/rubble-heap-large |
| `burn_barrel.glb` | بروب | 1.08 × 1.15 × 1.1 م | 690 | 0.07 MB | https://tevy.dev/models/burn-barrel |

## إزاي اتحوّلت

الأصول الأصلية كانت **KTX2 + meshopt + `KHR_mesh_quantization`**، يعني محتاجة لودر إضافي في اللعبة.
كل ملف هنا اتحوّل لـGLB عادي بخرائط **JPEG** مدمجة: مفيش KTX2، مفيش meshopt، ومفيش أي لودر زيادة.

1. تحميل **LOD1** من tevy (٣ مستويات LOD عندهم: LOD0/LOD1/LOD2).
2. فك الـKTX2 في ثلاثي الأبعاد وإعادة بناء الـnormal map من قناتَي X/Y (الخرائط الأصلية
   ثنائية القناة، والـZ كان لازم يتحسب).
3. تصدير GLB جديد بنفس الهندسة والـUV وكل الخامات (بما فيها الزجاج والانبعاث)، مع الحفاظ على أسماء العُقد.
4. إعادة ترميز الصور: base color و emissive بـJPEG جودة 82، والـnormal و metallicRoughness بـJPEG جودة 88
   بدون chroma subsampling.
5. **تحقق بصري:** كل أصل اترندر من الملف الأصلي ومن الملف المحوّل بنفس الكاميرا والإضاءة، والنتيجة متطابقة.
   عدد المثلثات في الملفين واحد بالظبط.

## LOD

كل الملفات هنا **LOD1** (المستوى الوسط). قارنّاه بـLOD0 على نفس الكاميرا **والفرق مش باين** على مسافة اللعب،
فأخدنا LOD1 لتوفير التكلفة. لو احتجت LOD0 لأي مبنى (لقطة قريبة جداً) فهو موجود عند tevy على نفس الرابط.

| الأصل | LOD1 (هنا) | LOD0 (متاح) |
|---|---|---|
| warehouse | 13,854 | 25,130 |
| aircraft_hangar | 19,296 | 43,770 |
| factory_hall | 30,082 | 58,580 |
| abandoned_warehouse_interior | 14,866 | 24,778 |
| car_workshop | 24,168 | 52,818 |

**الإجمالي: ١١٫٩٥ ميجا** للـ١٦ أصل.

## ملاحظات للمستوى

- كل المقاسات **بالمتر الحقيقي**، والأصل موضوع على الأرض (Z=0) في معظم الملفات.
- `abandoned_warehouse_interior` **داخلي جاهز** — مش محتاج تفرشه.
- `warehouse` فيه أبواب رول متحركة بأسماء عُقد (`shutter_*`, `door_*`).
- `container_stack_*` ستاكات جاهزة — مش حاويات فردية.
- `camo_net_poles` و`concrete_barricade` رخاص جداً (١٦٠ و٧٠ كيلو) — يتكرروا براحتهم.
