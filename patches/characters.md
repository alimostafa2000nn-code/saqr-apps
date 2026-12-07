# characters.patch — خط الجسم الواحد + تنويع العشرين شخصية

بيتطبّق على الملف الممنوع عليّا (بس مش على chargear.js — ده ملف وحدتي ومتسلّم في الكوميت نفسه).

الملفات: `src/modules/character.js` بس. (`main.js` و`bots.js` بقوا في الأساس خلاص — مفيش فيهم حاجة ناقصة.)

## اللي بيعمله
1. **character.js** — طبقة وش نضيفة: `applyCleanHead` (يستبدل أطلس الوش بـ`tex/face_clean.jpg` بدل الأطلس القديم اللي كان بيطلع بقع)، و`addFaceShell` (قشرة شعاعية منسوخة من ميش الراس، k=1.055) كأساس لتغطيات الوش، و`paintedScene` (كاش مادة لكل تنويعة/سكن — 60 مشهد بدل ~240 مادة)، و`setTeam` من غير ما يلمس مواد مشتركة.

## التطبيق
    git apply patches/characters.patch

## التستات
`tests/firstrun.test.mjs` 19/19 · `tests/vehicles.test.mjs` 22/22 · `tests/chargear.test.mjs` 20/20
