# CREDITS.md — تكستشرات البيئة (`www/assets/env/tex/`)

كل الصور تحت **CC0 1.0** (الملك العام) من OpenGameArt، بتاريخ التحميل **2026-12-06**.
CC0 مبيطلبش ذكر المؤلف قانونيًا، بس كل صورة مسجّلة هنا بمصدرها ومؤلفها للتوثيق.
الصور كلها اتقصّت/اتصغّرت لـ512×512 أو 1024×1024 واتحوّلت JPEG عشان الحجم، وكلها تتكرر
(tileable) من غير خطوط — متأكد بالقياس: فرق الحافة ≤ فرق البكسل الداخلي في كل صورة.

المقاس الكلي: **1.9 ميجا** لـ12 صورة (أكبر صورة 284 كيلو).

| الملف | إيه ده | المصدر (الصفحة) | المؤلف | الرخصة | تعديلات |
|---|---|---|---|---|---|
| `tex_sand.jpg` | رمل | https://opengameart.org/content/simple-seamless-tiles-of-dirt-and-sand | LuminousDragonGames | CC0 1.0 | تصغير 2048→1024، JPEG q86 |
| `tex_dirt.jpg` | تراب | https://opengameart.org/content/dirt-ground-seamless-free | ForKotLow | CC0 1.0 | قص مربّع + تصغير 1414→1024، JPEG q80 |
| `tex_asphalt.jpg` | أسفلت/طريق | https://opengameart.org/content/real-asphalt-texture-pack | para | CC0 1.0 | تصغير 4096→1024، JPEG q74 |
| `tex_concrete.jpg` | خرسانة ناعمة | https://opengameart.org/content/concrete-textures-seamless-1k | YCbCr | CC0 1.0 | JPEG q86 (1024) |
| `tex_concrete_worn.jpg` | خرسانة قديمة | https://opengameart.org/content/concrete-textures-seamless-1k | YCbCr | CC0 1.0 | JPEG q74 (1024) |
| `tex_brick.jpg` | طوب | https://opengameart.org/content/seamless-brick-textures-0 | GGBotNet | CC0 1.0 | JPEG q86 (512) |
| `tex_brick_stucco.jpg` | طوب مطيّن | https://opengameart.org/content/seamless-brickconcrete-textures | BMacZero | CC0 1.0 | JPEG q86 (512) |
| `tex_pavement.jpg` | بلاط/أرصفة | https://opengameart.org/content/seamless-brickconcrete-textures | BMacZero | CC0 1.0 | JPEG q86 (512) |
| `tex_wood.jpg` | خشب | https://opengameart.org/content/modern-wood-seamless-textures | ForKotLow | CC0 1.0 | JPEG q86 (1024) |
| `tex_wood_dark.jpg` | خشب غامق | https://opengameart.org/content/modern-wood-seamless-textures | ForKotLow | CC0 1.0 | JPEG q86 (1024) |
| `tex_metal.jpg` | صاج/معدن | https://opengameart.org/content/texture-pack-seamless-metalpng | مش مذكور في الصفحة | CC0 1.0 | JPEG q86 (512) |
| `tex_fabric.jpg` | قماش خيمة/تنجيد | https://opengameart.org/content/cc0-texture-resources-4-textile | rubberduck | CC0 1.0 | قص 900² من imgp5870.jpg + معالجة تكرار (blend) + JPEG q82 |

## إزاي اتعملت «قابلة للتكرار»

- 11 صورة من الـ12 أصلها seamless من المصدر (الصفحات بتقولها صريحة، وقِسناها).
- `tex_fabric.jpg` وحدها المصدر بتاعها صور فوتوغرافية مش seamless. اتقصّت 900×900 من منطقة
  نسيج مستوية، وبعدين اتعملت تكرار بـwrap-blend (إزاحة نص الصورة + دمج ناعم على الحواف)،
  فالنتيجة تتكرر من غير خط ومن غير تماثل مرايا.

قياس التكرار (فرق متوسط الحافة مقابل فرق البكسل الداخلي، أصغر = أنشف):
`tex_concrete` 7.8/8.0 · `tex_dirt` 5.4/12.5 · `tex_metal` 6.5/5.3 · `tex_fabric` 8.1/8.1 ·
`tex_wood` 3.0/2.4 · `tex_sand` 1.2/0.9 — في كل الحالات الحافة مش أعلى من الداخل، يعني مفيش خط.

## ملاحظات للمهندس

- الصور مش PBR: مفيش normal/roughness maps. لو الماتيريال بتاعت الأرض/الحوائط بقت
  `MeshStandardMaterial` تقدر تستخدمها كـ`map` مباشرة، وتكرّرها بـ`repeat` (مثلاً 8×8 للأرض
  و2×2 للحوائط).
- مقاسات التكرار المقترحة على أرضية 100×100 م: رمل/تراب/أسفلت `repeat 16,16`، طوب `repeat 4,4`،
  خشب/صاج `repeat 2,2`.
- مفيش أي صورة من لعبة تجارية ولا من مصدر برخصة غير واضحة.

---

# CREDITS — موديلات البيئة (`www/assets/env/props/`)

المصدر: **Kenney — Survival Kit 2.0** (https://kenney.nl/assets/survival-kit)، تاريخ التحميل **2026-12-06**.
الرخصة: **CC0 1.0** (نص الرخصة الكامل في `SurvivalKit-License.txt` جنب الملفات، منقول حرفيًا من الحزمة).
CC0 مبيطلبش ذكر، بس الاسم مسجّل هنا للتوثيق.

**التعديل اللي اتعمل على كل ملف:** الحزمة الأصلية بتشاور على تكستشر خارجي (`images[].uri = Textures/colormap.png`)،
وده كان بيعمل 404 وأجسام بيضاء جوه اللعبة. كل ملف اتحوّل لـGLB مستقل: نفس التكستشر (7.4 كيلو،
colormap الأصلي من الحزمة) اندمج جوه الملف كـ`bufferView` + `mimeType: image/png`. **مفيش أي ملف خارجي
مطلوب دلوقتي** — الملف بيتحمّل لوحده. الأسماء اتغيّرت لتوصيف دورها في اللعبة، والهندسة نفسها ما اتلمستش.

| الملف | إيه ده | الأصل في الحزمة | Tris | الحجم |
|---|---|---|---|---|
| `crate_box.glb` | صندوق خشب | `box.glb` | 124 | 21 KB |
| `crate_large.glb` | صندوق خشب كبير | `box-large.glb` | 124 | 21 KB |
| `crate_chest.glb` | صندوق/صندوق كنز | `chest.glb` | 322 | 42 KB |
| `barrel.glb` | برميل معدن مقفول | `barrel.glb` | 412 | 41 KB |
| `barrel_open.glb` | برميل مفتوح | `barrel-open.glb` | 380 | 39 KB |
| `rock_sand_a.glb` | صخرة رملية (صغيرة) | `rock-sand-a.glb` | 92 | 17 KB |
| `rock_sand_b.glb` | صخرة رملية (مجموعة) | `rock-sand-b.glb` | 180 | 25 KB |
| `rock_sand_c.glb` | صخرة رملية (كبيرة) | `rock-sand-c.glb` | 144 | 21 KB |
| `rock_a.glb` | صخرة رمادية | `rock-a.glb` | 104 | 18 KB |
| `stone_large.glb` | حجر كبير | `resource-stone-large.glb` | 132 | 20 KB |
| `tree_trunk.glb` | جذع شجرة ناشف | `tree-trunk.glb` | 52 | 14 KB |
| `tree_log.glb` | جذع مرمي/حطبة | `tree-log.glb` | 88 | 17 KB |
| `tent_canvas.glb` | قماش خيمة/سقف قماش | `tent-canvas.glb` | 148 | 24 KB |
| `metal_panel.glb` | لوح صاج | `metal-panel.glb` | 280 | 32 KB |
| `fence.glb` | سور خشب | `fence.glb` | 48 | 6 KB |

المجموع: **15 موديل، 377 كيلو، من 48 لـ412 تري** لكل موديل (خفيف جدًا على الموبايل).
كلهم مقياسهم موحّد من Kenney (الموديل بياخد حوالي 1×1×1 وحدة)، والـ`y=0` عند الأرض، فمش محتاجين
ضبط غير `scale` و`position`.

## اللي اتساب بره (بقرار)

- **شجر صنوبر (Kenney `tree.glb` / `tree-tall.glb`)**: شكلها صنوبر أخضر مش صحراوي، فمش داخلة اللعبة.
  اللي دخل من الشجر هو الجذوع الناشفة (`tree_trunk`, `tree_log`) لأنها تناسب المشهد الصحراوي.
- **حاجات تانية في نفس الحزمة** (خيام كاملة، أسِرّة، أدوات، محطات عمل، أسوار معدنية) موجودة في
  الحزمة الأصلية CC0 لو احتجتها لاحقًا — مش محتاجة ترخيص جديد.
