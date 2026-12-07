# فرع characters-v2 — الشخصيات: كروت 3D + سكن ليلي/مدينة

**القاعدة:** `38c62f0` (vc31) · **الفرع:** `characters-v2`

## الاقتراحات اللي في الفرع
1. **كروت شاشة الشخصيات بقت render حقيقي للـ3D** (مش رسمة 2D): نص الجسم (راس + كتفين)، زاوية ٣/٤، خلفية غامقة `#14171c`، إضاءة زي القايمة + rim بلون الفريق. الـ60 صورة (٢٠ شخصية × ٣ سكنات) اتولدت مرة واحدة وقت البناء ومخزّنة في `www/assets/chars/cards/<id>-<skin>.jpg` (٣٢٠×٣٢٠، ~٦٦٠ كيلو للكل)، فمفيش أي render وقت اللعب. لو صورة مش موجودة، الكارت بيرجع للرسمة الـ2D القديمة (fallback).
2. **السكن الليلي والمدينة بقوا مختلفين فعلاً:** الليلي بقى تكستشرات عائلة جديدة (`tex/night/`) منزوعة التشبع ومضروبة في ٠.٤٥ ومزحّفة للأزرق + تلوين غامق؛ المدينة على تكستشرات `urban` بتلوين رمادي محايد. الفرق بين الصحراوي والليلي بقى يبان من غير ما تقرا الاسم.
3. **السكن بيتطبق على الجسم كله** مش على العتاد بس (تلوين المواد + تبديل تكستشرات العائلة جوه `make`).

## ملفات الفرع (بتاعتي)
- `src/modules/chargear.js` — مولّد العتاد (غطا راس / لحية / سترات وشنط وأحزمة / أشرطة الفريق)، مربوط بالريج بوزن صلب.
- `src/modules/charselect.js` — الكروت بالصور + صف السكن (٣ أزرار) + `selectedSkin()`.
- `www/assets/chars/variants.json` — ٢٠ شخصية: اسم، تيم، طول/عرض، غطا راس، لحية، عتاد، و٣ سكنات (tint + colors).
- `www/assets/chars/humanoid/tex/night/` — ٣ تكستشرات جديدة (body/equip/helmet).
- `www/assets/chars/cards/` — ٦٠ كارت jpg.
- `www/assets/i18n/strings_characters.json` — نصوص شاشة الشخصيات والسكنات.
- `tests/chargear.test.mjs` — ١٨ اختبار.

## ملفات مش بتاعتي — محتاجة المهندس
`patches/characters.patch` فيه diff لـ:
- `src/modules/character.js` — استيراد chargear، فهرس العظام، `skinOf`/`paintVariant(sc,v,skin)`، `swapFamilyTextures(sc,v,skin)` + `night` في `FAM_DIR`، `applyHeadFlags` (إخفاء الخوذة/القناع/النظارة حسب طقم الشخصية)، `attachGear`/`gearFor`/`setTeam`، `hscale`/`wscale` جوه `make`، و`bodyH` في `userData`.
- `src/modules/bots.js` — لون كابسولة البوت من السكن الافتراضي + `chars.setTeam` في `applyTeamBand`.
- `src/main.js` — سطر واحد: تمرير `skin: charselect.selectedSkin()` في `ensurePlayerModel` + تخطي تصحيح الطول لما `userData.bodyH` موجود.

**من غير الباتش ده الأصول والكروت مش هيبانوا في اللعب** (chargear مش هيتحمّل، والسكن مش هيتطبق على الجسم).

`www/game.bundle.js` **ملمستوش** — المهندس بيعمله build.

## التخزين
- السكن لكل شخصية: `localStorage.maydan_characters_v1` = `{ "<char_id>": "night" }`.
- الشخصية المختارة: نفس المفتاح القديم `maydan_char_v1` (موجود قبل كده، مش غيرته).

## إزاي تختبر
```
node tests/chargear.test.mjs     # ALL CHARGEAR TESTS PASSED (18 passed)
node tests/firstrun.test.mjs     # ALL FIRST-RUN TESTS PASSED (19 passed)
node tests/vehicles.test.mjs     # ALL VEHICLE TESTS PASSED (22 passed)
```
في اللعبة: افتح شاشة الشخصيات → كل كارت لازم يبان render 3D (لو شفت رسمة 2D يبقى الصورة مش متحمّلة) → دوس «ليلي» أو «مدينة» → الكروت بتتغير والألوان بتغمق فورًا → اختار شخصية وابدأ ماتش، اللاعب لازم يلبس نفس السكن.

## صور
- `patches/preview-row.png` — العشرين جانب بعض على خلفية محايدة (سكن صحراوي).
- `patches/preview-cards.png` — الكروت (٦ صحراوي + ٣ ليلي) مكبّرة.

## ملاحظة على النصوص
`www/assets/i18n/strings_characters.json` فيه نصوص شاشة الشخصيات والسكنات. الكود حاليًا بيستخدم قاموس صغير جوه `charselect.js` (عربي/إنجليزي) كـfallback، فالشاشة شغالة من غيره. ربط الملف بمحمّل النصوص محتاج سطر في `strings.js`/`shared.js` — مش من ملفاتي، فمطلوب من المهندس لو عايز الملف هو المصدر الوحيد.

## تحديث (كاش المواد)
- `make()` بقت تعمل clone من **مشهد ملون واحد لكل (تنويعة، سكن)** — ٦٠ مشهد بدل ~١٢ مادة لكل بوت (~٢٤٠ مادة لـ٢٠ بوت). الفرق في `patches/characters.patch` (`paintedScene` + `paintedCache`).
- `setTeam` مبقتش تلمس مواد مشتركة: بتعمل clone لمواد الفريق بس، فاللون مش بيتسرّب بين البوتس.
