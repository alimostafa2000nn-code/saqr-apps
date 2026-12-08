# CREDITS — HDRI + PBR textures (فرع maydan-src)

كل ملف تحت **CC0 1.0 (Public Domain)** من **Poly Haven**، منزّل من الـCDN الرسمي `dl.polyhaven.org`
يوم ٢٠٢٦-١٢-٠٨. نص ترخيص الموقع كما هو على https://polyhaven.com/license :

> "All assets (HDRIs, textures and 3D models) on this site are the original work of Poly Haven staff,
> or artists who willingly and directly donate/sell their work to Poly Haven. Our assets are all
> licensed as CC0 ... You can use our assets for any purpose, including commercial work. You do not
> need to give credit or attribution when using them (although it is appreciated)."

CC0 لا يفرض إسنادًا، لكن الأسماء والمصادر مسجّلة هنا كقاعدة المشروع.

---

## 1. السماء — `www/assets/env/hdri/`

| الملف | الأصل | المصدر | المؤلف | الترخيص | الدقة / الحجم |
|---|---|---|---|---|---|
| `sky.hdr` | Rustig Koppie (Pure Sky) | https://polyhaven.com/a/rustig_koppie_puresky | Greg Zaal (تصوير)، Jarod Guest (تعديل السما) | CC0 1.0 | 2k equirect، 1024×512، Radiance `.hdr`، 3.9 MB |

بديل نهار فاتح كان في الريبو قبل كده: `www/assets/env/sky_desert_2k.hdr` (Syferfontein 18d Clear) — لسه موجود، مفيش حاجة اتشالت.

---

## 2. التكستشرات — `www/assets/env/tex/`

كل مادة = ٣ ملفات JPEG بدقة ١٠٢٤×١٠٢٤ (seamless، منزّلة كما هي من المصدر بدون أي تعديل):
`<name>_color.jpg` (albedo, sRGB) + `<name>_normal.jpg` (OpenGL normal, linear) + `<name>_rough.jpg` (roughness, linear).

| الاسم (slug) | الأصل | المصدر | المؤلف | الترخيص | الحجم (٣ ملفات) |
|---|---|---|---|---|---|
| `sand_01` | Sand 01 | https://polyhaven.com/a/sand_01 | Rob Tuytel | CC0 1.0 | 1.5 MB |
| `cracked_red_ground` | Cracked Red Ground | https://polyhaven.com/a/cracked_red_ground | Amal Kumar | CC0 1.0 | 2.3 MB |
| `concrete_wall_006` | Concrete Wall 006 | https://polyhaven.com/a/concrete_wall_006 | Dario Barresi (معالجة)، Charlotte Baglioni (تصوير) | CC0 1.0 | 2.2 MB |
| `rusty_corrugated_iron` | Rusty Corrugated Iron | https://polyhaven.com/a/rusty_corrugated_iron | Charlotte Baglioni | CC0 1.0 | 1.5 MB |
| `wood_planks_dirt` | Wood Planks Dirt | https://polyhaven.com/a/wood_planks_dirt | Rob Tuytel | CC0 1.0 | 1.9 MB |
| `red_brick_pavers` | Red Brick Pavers | https://polyhaven.com/a/red_brick_pavers | Amal Kumar | CC0 1.0 | 1.4 MB |

إجمالي التكستشرات: ١٠٫٨ ميجا في ١٨ ملف.

---

## للمهندس — إزاي تتركّب

```js
const m = new THREE.MeshStandardMaterial({ roughness: 1.0, metalness: 0.0 });
const tl = new THREE.TextureLoader();
m.map = tl.load('assets/env/tex/sand_01_color.jpg');
m.map.colorSpace = THREE.SRGBColorSpace;
m.normalMap = tl.load('assets/env/tex/sand_01_normal.jpg');      // NoColorSpace
m.roughnessMap = tl.load('assets/env/tex/sand_01_rough.jpg');   // NoColorSpace
[m.map, m.normalMap, m.roughnessMap].forEach(t => {
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(سطح_بالمتر / مقياس_التكرار, نفس_القيمة);
  t.anisotropy = 4;
});
```

- الحجم الحقيقي للتكرار لكل مادة موجود في `www/assets/env/MATERIALS.md` (مثلاً sand_01 = ١٫٥م × ١٫٥م).
- `roughnessMap` بياخد مكان `roughness` الرقمي: سيب `roughness = 1.0`.
- الـHDRI: `new RGBELoader().load('assets/env/hdri/sky.hdr', t => { t.mapping = THREE.EquirectangularReflectionMapping; scene.background = t; scene.environment = t; })` — الـ`RGBELoader` مستخدم بالفعل في `src/main.js`.
- نسخ 2k من التكستشرات الستة موجودة عندي لو احتجتوا جودة أعلى (حوالي ٣٦ ميجا لكل الستة).
