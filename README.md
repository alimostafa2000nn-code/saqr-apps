# أسلحة ميدان صقر — حزمة الـglb النهائية (35 سلاح)

فرع منفصل عن `main` و`maydan-src`. الملفات في `weapons/` والبيانات في `wpn_manifest.json`.

## المواصفات

- الوحدات متر، السلاح بحجمه الحقيقي 1:1 (المحرك بيعمل scale).
- الأصل (origin) عند المقبض/المستقبل، الماسورة على −Z، فوق +Y.
- مفيش skins، مفيش `JOINTS_0`، في `TANGENT` على كل الرؤوس (vec4).
- UVs بـbox projection، tile = 0.15 م، من غير textures جوه الـglb.
- أسماء الخامات: `wpn_polymer_black`, `wpn_steel_blued`, `wpn_wood_walnut_dark`, `wpn_grip_rubber`, `wpn_polymer_tan`.

## الـtriangles

- الأسلحة النارية: 2300–3136 لكل سلاح.
- السكينة 792 والقنبلة 1008 (اتفقنا إن ليهم budget أصغر).

## ملاحظات للمهندس

- `wpn_manifest.json` فيه لكل سلاح: الملف، triangles، bytes، length_m، bbox، muzzle_point، والـhip/ads camera presets.
- **الـhip/ads presets جاية من البيلد القديم** — الأبعاد اتغيّرت في التلميع (طول kar98k، مخزن sks، أخمص m762)، فراجعهم قبل ما تعتمدهم.
- السلاح `wpn_akm.glb` مش في الـmanifest الأصلي، هو القالب اللي اتبنى عليه الباقي وموجود هنا كمرجع.
