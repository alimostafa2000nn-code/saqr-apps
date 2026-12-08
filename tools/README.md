# أدوات ميدان صقر

## التصوير — استخدم `tools/shot.mjs` وبس

```
node tools/shot.mjs --map map_arena_saha --weapon akm --pose idle --out /downloads/shot.png --size 960x540
```

بيصوّر **جوّه الصفحة** (`drawImage` من كانفس الـrenderer على كانفس 2D وبعدين `toDataURL`)،
مش `page.screenshot` — فمفيش `Target closed` ولا فريم أسود من برا. فيه بوابة `__MAPLOADED.id`،
استقرار ٨ ثواني بعد `start`، تحقق من السلاح، وضعيات (`idle/run/crouch/prone`)،
ورفض الفريم الفاضي (سواد > ٩٠٪ أو مدى إضاءة < ١٨ = مفيش ملف).

**التصوير واحد في المرة**: اللعبة بتعمل reload، فأي تصوير متزامن بيطلع مشهد نص-built.

## أدوات قديمة (اتسبت في مكانها، مش للاستخدام في الفريمات)

كلها من ٧ ديسمبر، كل واحدة بتكتب اسم ثابت في `/downloads`، ومفيش فيها بوابة خريطة
ولا فحص فريم فاضي ولا تعامل مع الـreload:

| أداة | اللي كانت بتعمله | بديلها |
| --- | --- | --- |
| `shot-arena.mjs`, `one-shot.mjs`, `shoot.mjs` | لقطات لعب/ساحة | `shot.mjs` |
| `shots.mjs`, `shots2.mjs`, `shots3.mjs`, `shots.mjs` (الجذر) | لقطات قائمة/واجهة متتابعة | `shot.mjs --map ... --pose ...` |
| `uishot.mjs`, `cards.mjs`, `heads.mjs`, `one8.mjs` | كروت/وجوه/شاشة اختيار الشخصية | لسه مفيدة لشغل الواجهة (مش فريمات لعب) |
| `mapimg.mjs`, `plan.mjs` | صورة خريطة/بلان من الـJSON | لسه مفيدة (مش تصوير لعب) |
| `houseplan.mjs`, `houseplan-render.mjs` | مسقط أفقي للبيوت من بيانات interiors | لسه مفيدة (رسم بيانات، مش تصوير) |

مفيش حذف: الأدوات القديمة سايبة زي ما هي، والجدول ده بيقول إمتى تستخدم إيه.
