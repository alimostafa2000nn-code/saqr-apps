# قواعد الشغل على ميدان صقر

## www/game.bundle.js ملك البوابة وحدها
`www/game.bundle.js` **ملف مبني**. بيتولّد من `src/` بأمر `sh build.sh` وبس.
أي حد بيعمل commit عليه من غير ما يكون بيبني من `src` بيكسر الشجرة (حصل مرتين: ٨١٥ سطر اتلغوا مرة واحدة).
- **ممنوع** `git checkout <ref> -- www/game.bundle.js`
- **ممنوع** تعديله بالإيد
- لو محتاج تغيير في السلوك: عدّل `src/` وابعت باندل، والبوابة هي اللي بتبني

## الباندلات مش الباتشات
كل تسليم بيجي `git bundle` فيه كوميتات فوق الأساس الرسمي. الباتشات المرفقة بترفض.

## ممنوع grep على الباندل
`build.sh` بيشغّل esbuild بـ`--minify`، فكل أسماء الدوال بتتغيّر. `grep medWire www/game.bundle.js` بيرجّع صفر حتى لو الكود موجود.
- اللي بيفضل باسمه: **`window.__X`** بس
- عايز تعرف إذا كان كودك في الشجرة؟ `grep -rn medWire src/` — على `src` مش على الباندل
- `www/bundle.info` فيه بصمة `src` + كوميت الـHEAD. تست `tests/bundle-fresh.test.mjs` بيفشل لو الباندل أقدم من `src`

## قبل أي تسليم
1. `node --test tests/*.test.mjs` — كله أخضر
2. `sh build.sh`
3. متبعتش `www/game.bundle.js` في الباندل
4. `node tests/bundle-fresh.test.mjs` — لازم يعدّي (الباندل مبني من نفس `src`)

## قياس التشغيل
استخدم `saqr-harness.mjs`: بيستنى `window.__START_MATCH`، بيسمع `page.on('error')`، وبيمسك موت الـrenderer.
- نضّف كروم الزومبي قبل كل تشغيلة
- صفحة واحدة بس
- اقفل المتصفح في `finally`
