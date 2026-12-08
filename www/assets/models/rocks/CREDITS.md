# CREDITS — صخور `www/assets/models/rocks/`

## الترخيص: **CC0 1.0 — موثّق**

كل الصخور دي من **Poly Haven**، والترخيص مكتوب على صفحة الترخيص بتاعتهم: https://polyhaven.com/license
(كل أصول Poly Haven بترخيص CC0، استخدام تجاري بدون إسناد — الإسناد هنا للتوثيق مش شرط).

| الملف | صفحة الأصل | الترخيص | مثلثات | المقاس الحقيقي | GLB | تكستشر |
|---|---|---|---|---|---|---|
| `boulder_01.glb` | https://polyhaven.com/a/boulder_01 | CC0 1.0 | 12,000 | 1.83 × 1.27 × 1.00 م | 2.23 MB | 1k |
| `namaqualand_boulder_04.glb` | https://polyhaven.com/a/namaqualand_boulder_04 | CC0 1.0 | 13,998 | 2.50 × 2.52 × 1.90 م | 1.85 MB | 1k |
| `stone_01.glb` | https://polyhaven.com/a/stone_01 | CC0 1.0 | 11,998 | 0.15 × 0.15 × 0.07 م | 1.24 MB | 512 |
| `rock_07.glb` | https://polyhaven.com/a/rock_07 | CC0 1.0 | 10,000 | 0.32 × 0.17 × 0.14 م | 0.52 MB | 512 |
| `rock_09.glb` | https://polyhaven.com/a/rock_09 | CC0 1.0 | 9,000 | 0.14 × 0.07 × 0.03 م | 0.47 MB | 512 |

## مهم لمصمّم الخريطة: التكبير مجاني

الملفات دي مقياسها بالمتر زي ما هي، لكن **تكبيرها بـ`scale` في three.js مش بيضيف ولا مثلث واحد**.
يعني `boulder_01` (1.83 م) ممكن يتحط ٣–٤ متر بـ`scale = 2.0` من غير أي تكلفة أداء، و`stone_01`
ينفع حجر ٠٫٣–٠٫٥ م بـ`scale = 2–3`. التنويع المطلوب في الخريطة (٨٣ صخرة) يجي من **الدوران العشوائي +
مقياس عشوائي في حدود ±٢٠٪** على ٣–٤ موديلات، مش من موديلات أكتر. الموديلات دي مبنية عشان تتركّب
كـ`InstancedMesh` — نسخة واحدة في الـdraw call مهما كان عدد النسخ.

## إزاي اتحوّلت

1. تنزيل glTF 1k من Poly Haven.
2. **Welding** للرؤوس المكرّرة (المسكانات بتيجي كل مثلث لوحده، فمن غير الـweld المصغّر مش بيعرف يعمل حاجة).
3. تصغير بـ`MeshoptSimplifier` (three.js) — الحد النهائي لكل صخرة هو آخر رقم الشكل لسه ثابت عنده،
   مش رقم مستهدف اتحقّق بالعافية. الفرق بين قبل وبعد **مش بايّن بصرياً** في الشيت اللي اتعمل.
4. إعادة ترميز التكستشر: baseColor + ARM (AO/Rough/Metal) بـJPEG جودة 75، والـnormal بـJPEG جودة 85
   بدون chroma subsampling (عشان الـnormals متتكسرش). 1k للكبيرة و512 للصغيرة.
5. الـUV محفوظة زي ما هي، فالتكستشر بتمشي على الموديل من غير أي تعديل.

بصمات الملفات:

```
d87b8fea8b6cf505c0dd1f8082666167da973d589652cd2378943eee9f6d81a2  boulder_01.glb
f62c21ef2f8f8d56d6a4100239388c1b58506d475a14341d5e3aa337835eac5f  namaqualand_boulder_04.glb
143096f4fa02b148c777f8677e53a8691de47eeb997c020d2356e5c49de7685b  rock_07.glb
8a4c35315c90755763e96205e344adbeef8e703477da962bf2b21f4001e74079  rock_09.glb
f18c33cefa720ac4455f23155b1316099af9ee4216ead50b44c36873a3bec4a8  stone_01.glb
```

**ملاحظة:** كل صخرة جاية بأطلس تكستشر خاص بيها — مفيش أطلس مشترك بين الموديلات (البصمات مختلفة)،
فمتستغربش إن كل ملف شايل خرائطه. الإجمالي ٦٫١ ميجا للخمسة.

---

## الدفعة الثانية — صخور وأجبال الصحراء (٦ أصول)

نفس المصدر ونفس الترخيص: **Poly Haven، CC0 1.0** — https://polyhaven.com/license

| الملف | صفحة الأصل | الترخيص | مثلثات | المقاس الحقيقي | GLB | تكستشر |
|---|---|---|---|---|---|---|
| `mountainside.glb` | https://polyhaven.com/a/mountainside | CC0 1.0 | 120,000 | 10.21 × 10.52 × 5.25 م | 4.07 MB | 512 |
| `namaqualand_cliff_01.glb` | https://polyhaven.com/a/namaqualand_cliff_01 | CC0 1.0 | 94,369 | 8.28 × 4.96 × 4.39 م | 3.25 MB | 1k |
| `rock_face_01.glb` | https://polyhaven.com/a/rock_face_01 | CC0 1.0 | 20,174 | 4.95 × 3.56 × 3.83 م | 1.32 MB | 1k |
| `rock_face_02.glb` | https://polyhaven.com/a/rock_face_02 | CC0 1.0 | 29,565 | 2.71 × 2.47 × 2.13 م | 1.66 MB | 1k |
| `namaqualand_boulders_01.glb` | https://polyhaven.com/a/namaqualand_boulders_01 | CC0 1.0 | 16,058 | 0.36 × 0.25 × 0.55 م | 1.26 MB | 1k |
| `namaqualand_stones_01.glb` | https://polyhaven.com/a/namaqualand_stones_01 | CC0 1.0 | 24,220 | 0.08 × 0.04 × 0.06 م | 1.40 MB | 1k |

**ملاحظتين على الدقة:**

- `mountainside` الأصلي ١٥٣٬٤٧٢ مثلث (5.38 MB). نزّلناه لـ**١٢٠٬٠٠٠** مثلث (4.27 MB على القرص)
  عشان يفضل تحت حد الـ٥ ميجا للأصل الواحد. المقاس بالمتر ما اتغيّرش.
- `namaqualand_boulders_01` و`stones_01` الأصليين ٤٠٬٨٥٠ و٧٠٬١٢٤ مثلث؛ بعد التصغير بقوا
  ١٦٬٠٥٨ و٢٤٬٢٢٠. الفرق مش باين بصرياً لأن الاتنين مجموعات حصى صغيرة بتتشاف من بعيد.

بصمات الملفات:

```
8fae8651b402b9e27d08e452c21485dc7e594699e7fb96c24fec0c96e54d3356  mountainside.glb
44fa6260fcf6cbe60308ffdeef66d4b03c47cda56ccf6907eea493528fc6f073  namaqualand_cliff_01.glb
44d2b3aa00f92ed0c8b69038831894eac1dad7abbc0771f5f2670eb377126fd1  rock_face_01.glb
24eacb0826ba5bd2129d77de785f5465b0e78ffa739bac39c2650f70ae499992  rock_face_02.glb
51c5b5c44405581451859007d7a614739386b022e535fc3b0cc56f05c8cb3176  namaqualand_boulders_01.glb
0ee328cefc395185229d772d2329b140ca50836727d4d23ab0ae009fd5c97cce  namaqualand_stones_01.glb
```

**لوكيل الخرايط:** إزاي تستبدل `map_boulders` بالمجموعة دي — في `INTEGRATION.md` جنبهم في نفس الفولدر.
