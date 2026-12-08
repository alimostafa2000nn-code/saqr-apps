# CREDITS — تكستشرات الأرض `www/assets/textures/ground/`

## الترخيص: **CC0 1.0 — موثّق**

كل المواد من **ambientCG**، وكلها CC0 (https://ambientcg.com/license — "All assets on ambientCG are licensed under CC0").
الاستخدام التجاري مسموح بدون إسناد؛ الإسناد هنا للتوثيق.

| المجلد | الأصل | الترخيص | النوع | الدقة | الحجم |
|---|---|---|---|---|---|
| `sand_desert_01/` | https://ambientcg.com/view?id=Ground093C | CC0 1.0 | رمل صحراوي ناعم بتموّجات | 2048² | 1.49 MB |
| `sand_wavy_02/` | https://ambientcg.com/view?id=Ground097 | CC0 1.0 | رمل جاف بموجات ريح | 2048² | 1.23 MB |
| `dirt_dry_01/` | https://ambientcg.com/view?id=Ground104 | CC0 1.0 | تراب/طين جاف متفتّت | 2048² | 3.71 MB |
| `gravel_fine_01/` | https://ambientcg.com/view?id=Gravel043 | CC0 1.0 | حصى ناعم | 2048² | 3.99 MB |
| `road_dirt_01/` | https://ambientcg.com/view?id=Ground081 | CC0 1.0 | طريق ترابي بحصى مدكوك | 2048² | 3.40 MB |

## الملفات في كل مجلد

- `color.jpg` — اللون (sRGB). ده اللي بيتحط في `map`.
- `normal.jpg` — خريطة الـnormal بصيغة **OpenGL** (اللي three.js بيستخدمها). متستخدمش نسخة الـDX.
- `rough.jpg` — الخشونة (linear، رمادي). تتحط في `roughnessMap` مع `roughness = 1.0`.
- مفيش خريطة AO أو displacement في التسليم — الـAO جاي من الإضاءة، والـdisplacement تقيل على الموبايل.

## إزاي تتركّب في three.js

- المادة tileable: `wrapS = wrapT = RepeatWrapping`، و`repeat` حسب مساحة الأرض بالمتر (مثلاً الأرض ٦٠×٦٠ م
  والتكستشر بتمثل ٤ م → `repeat.set(15,15)`).
- التكستشر مأخوذة من مسح حقيقي، فمفيش seams — بس لازم نفس الـ`repeat` على التلات خرائط بالظبط.
- `anisotropy` على أقصى قيمة يدعمها الجهاز عشان الأرض بتبان بميل في الكاميرا.
- الـnormal محتاج `normalScale = (1,1)` كبداية؛ لو الحبيبات بانت قوية قوي على الموبايل نزّلها لـ٠٫٧.

بصمات الملفات:

```
a4c5a40b063177a28d18c996eb8672c1c4cc9adb5726caee851354ae00f4c030  dirt_dry_01/color.jpg
8de2b2196f359ac044071395d0535ba1ccccbbc44c8a00cc3c37101245856370  dirt_dry_01/normal.jpg
5b300949114de06269b483f565c82978706552eda9a9acf0712042ac89c85f27  dirt_dry_01/rough.jpg
e180a3f8e892a750ce92c6273c6675f41a7533a9bfe79e9ee36e501861df144d  gravel_fine_01/color.jpg
fd2652c046e5538f3aec1bc916f0121441488ed4dccf77d2ccf010b145d783fe  gravel_fine_01/normal.jpg
c402bf99a40f77143ec8b736261e9e6f8cc6014c6608bc47b805cafce5fc99f7  gravel_fine_01/rough.jpg
992948bbe71fc8cf4c111492592b5aa6b54b10b08f1296fa8ae94350558a08d5  road_dirt_01/color.jpg
c7acda0dc65c33a97ed8bb28521bb8f1c93aced6cf237ab2bd0288756303c9c0  road_dirt_01/normal.jpg
5a228df4313c1ba9e2829b46136fb8fa251db53b716eec5451b59fbc7e857b68  road_dirt_01/rough.jpg
82e70759464f64a77307788dac97696e96a11e226a3069167704c8dadaeb761c  sand_desert_01/color.jpg
2b9fcb7229ccdb9b7fb64f5e782848d842db3a61f64f2e092c152df2c1b00865  sand_desert_01/normal.jpg
fc7844a85832c798b681f6172872d84583530f5f22cd431c7ec843d0fae48002  sand_desert_01/rough.jpg
f9296b463cf212c328c62e68f44febe557a2c424a87e443e9336adf648b4b190  sand_wavy_02/color.jpg
6098cb52c705f0a25650608d5467f6d97cf05a4e8cd9d3cd0a640d6331230525  sand_wavy_02/normal.jpg
0d9bf8c047f09965fda73ba1bc32cf256e6ece3e71a2f7d2c88deb56e77a3559  sand_wavy_02/rough.jpg
```

**ملاحظة:** المواد دي ٢ك كاملة عشان طلبت "٢٠٤٨ أو أكتر". لو الموبايل زنق في الذاكرة، أنسب حل هو نسخة ١ك
للأرض البعيدة (mipmaps بتعمل ده تلقائي، بس التحميل نفسه هو التكلفة) — أقدر أطلّع نسخة ١ك لكل مادة لو احتجت.
