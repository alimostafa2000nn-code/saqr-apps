# CREDITS — أسلحة `www/assets/models/weapons/`

## حالة الترخيص: **غير موثّقة** — مسجّلة هنا بالحقيقة زي ما هي

علي اختار `assault_rifle.glb` ليكون سلاح اللعبة الأساسي، **وهو عارف إن مصدره مش موثّق**. الملف ده
مش هنقول عليه CC0 ولا أي ترخيص تاني لحد ما حد يجيب اللينك اللي اتنزّل منه.

### اللي اتأكدنا منه

| البند | النتيجة |
|---|---|
| الكوميت اللي ضاف الملف | `7822e43` — "اصول: حزمة موديلات وخامات CC0 (نخل/شخصية/كليبات/٦ بنادق بخامات/٤ خامات) — غير موصولة بالكود" |
| تاريخ الكوميت | ٧ ديسمبر ٢٠٢٦ |
| كاتب الكوميت | Instinct Agent |
| sha256 للملف | `7cfcd64a8b82a64a8fe5a4d422a1ceb60a5c83abdd1ec3aa0eada3c0b1a4e8d2` |
| حجم الملف | 1.94 MB · 49,828 مثلث |
| ملفات التوثيق في الريبو | مفيش `README`/`credits`/`LICENSE`/`THIRD-PARTY` جوه `www/assets/models/`، و`ASSETS_LICENSE.md` مش بيذكر المجلد ده |
| تاريخ الكوميتات (بما فيه `--follow` و`-S`) | كوميت واحد بس ضاف الملف، مفيش أي أثر لمصدر أو لينك |
| metadata جوه الـGLB | `asset.generator = "glTF-Transform v4.5.1"`، `asset.version = 2.0`. **مفيش `copyright`، مفيش `extras`** على الـasset ولا الـnodes ولا الـmeshes |
| أسماء جوه الملف | السين "Assault Rifle"؛ العقود `assault-rifle`, `magazine/black`, `bolt/steel`, `stock/black`؛ الخامات `black`, `steel`, `gunmetal`؛ صور مدمجة `metal_normal`, `metal_rough` |

**الخلاصة:** الكوميت بيدّعي إن الحزمة CC0، لكن مفيش ربط بين الملف ده واسم مؤلف أو رابط مصدر أو نص
ترخيص. يعني: المصدر **غير موثّق**. لو حد لقى اللينك الأصلي بعدين، يتحدّث الجدول ده فورًا.

### الملفات التانية في نفس المجلد

`assault_rifle_loot_spawn.glb`, `battle_rifle.glb`, `bullpup_rifle.glb`, `marksman_rifle.glb`,
`standard_assault_rifle.glb` — كلهم من نفس الكوميت `7822e43` وبنفس الحالة: **ترخيص غير موثّق**.

---

## تكستشر السلاح — `www/assets/wpn/tex/`

| الملف | الأصل | المصدر | المؤلف | الترخيص | الحجم |
|---|---|---|---|---|---|
| `metal_plate_02_albedo.jpg` | Metal Plate 02 (خريطة اللون بس) | https://polyhaven.com/a/metal_plate_02 | Poly Haven | CC0 1.0 | 611 KB |

الترخيص من https://polyhaven.com/license : كل أصول Poly Haven بترخيص CC0، استخدام تجاري بدون إسناد.

### إزاي يتركّب على `assault_rifle.glb`

الموديل فيه `TEXCOORD_0` على كل الـprimitives، وفيه **خرائط normal وroughness مدمجة جوه الـGLB**
(`metal_normal`, `metal_rough`). **قرار علي: نستخدم الخرائط المدمجة زي ما هي، ونضيف خريطة اللون بس** —
مش بنغطي تفاصيل الموديل.

```js
const m = new THREE.MeshStandardMaterial({
  map:          albedo,        // assets/wpn/tex/metal_plate_02_albedo.jpg
  color:        0x9aa2aa,      // تنت معدني رمادي فاتح؛ لو غامق على الشاشة: 0xa8b0b8
  metalness:    1.0,
  roughness:    1.0,           // الخشونة جاية من خريطة الموديل المدمجة
});
albedo.colorSpace = THREE.SRGBColorSpace;
albedo.wrapS = albedo.wrapT = THREE.RepeatWrapping;
albedo.flipY = false;          // شرط glTF
// repeat = (1,1): الـUV مضروب على الموديل، مش box projection
```

ملاحظة: الموديل نفسه مبيحملش خريطة لون، فالخامات اللي جواه (`black`/`steel`/`gunmetal`) بتطلع
رمادي فلات — عشان كده محتاج `map` + `color`.
