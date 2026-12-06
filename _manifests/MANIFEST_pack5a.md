# ميدان صقر — حزمة الصوت 5 — الدفعة أ (محيط + معارك بعيدة)

تاريخ البناء: 2026-12-06. كل الملفات OGG Vorbis، 44.1 kHz. المحيط ستيريو، المعارك مونو. كل المستويات مقاسة بعد فك الترميز (decode) لا قبلها.

## الملفات

| # | الملف | قنوات | مدة | Peak dBFS | RMS dBFS | المصدر | ملاحظات |
|---|-------|-------|-----|-----------|----------|--------|---------|
| 1 | `ambience/amb_wind_desert_light_loop.ogg` | ستيريو | 12.00 ث | -3.0 | -15.0 | 454361 | light desert wind, steady field recording; 12 s seamless loop |
| 2 | `ambience/amb_wind_strong_loop.ogg` | ستيريو | 12.00 ث | -2.9 | -19.8 | 459981 | strong wind; 12 s seamless loop; limiter applied to tame one gust transient |
| 3 | `ambience/amb_night_loop.ogg` | ستيريو | 12.00 ث | -3.5 | -17.7 | 482687 | night insects with distant dogs and traffic; 12 s seamless loop |
| 4 | `ambience/amb_market_loop.ogg` | ستيريو | 12.00 ث | -3.0 | -16.3 | 559874 | daytime street market with crowd; 12 s seamless loop; limiter applied to tame one loud peak |
| 5 | `ambience/amb_interior_loop.ogg` | ستيريو | 12.00 ث | -2.7 | -16.8 | 644990 | closed-room tone with faint outside; 12 s seamless loop |
| 6 | `battle/distant_gunfire_1.ogg` | مونو | 1.30 ث | -3.0 | -30.5 | 842326 | single distant shot, real field recording |
| 7 | `battle/distant_gunfire_2.ogg` | مونو | 1.30 ث | -3.0 | -31.5 | 842326 | second single distant shot, same recording |
| 8 | `battle/distant_gunfire_3.ogg` | مونو | 2.20 ث | -2.9 | -23.8 | 855244 | distant burst of fire, real recording from US military footage |
| 9 | `battle/distant_explosion_1.ogg` | مونو | 3.40 ث | -2.9 | -16.5 | 320788 | single distant explosion with rumble |
| 10 | `battle/distant_explosion_2.ogg` | مونو | 3.70 ث | -2.8 | -18.0 | 320788 | second distant explosion, different character |
| 11 | `battle/helicopter_distant_loop.ogg` | مونو | 11.30 ث | -2.9 | -16.3 | 637600 | distant police helicopter hovering; 11.5 s seamless loop |
| 12 | `battle/distant_battle_loop.ogg` | مونو | 12.00 ث | -3.0 | -21.5 | 454361, 842326, 855244, 320788 | ASSEMBLED: real desert-wind bed with real distant shots and one distant explosion placed inside, low-passed and pitched down to sit far away; 12 s loop |

المقاس على الملف النهائي المفكوك، بعد التطبيع إلى −3 dBFS تقريبًا. الفرق في RMS بين الملفات طبيعي: التطبيع على القمة مش على الجهارة، فلازم يوازن المهندس الجهارة داخل اللعبة.

## المصادر والترخيص

كل مصدر من Freesound، رخصة CC0 1.0 (public domain). تم فحص الترخيص وإعادة قراءته بتاريخ 2026-12-06.

| ID | المؤلف | العنوان | الرابط | الترخيص |
|----|--------|---------|--------|---------|
| 454361 | kyles | wind light desert day steady eerie with crickets | https://freesound.org/s/454361/ | CC0 1.0 |
| 459981 | florianreichelt | Strong Wind | https://freesound.org/s/459981/ | CC0 1.0 |
| 482687 | SukritSen | Night time crickets, distant dogs and traffic ambience | https://freesound.org/s/482687/ | CC0 1.0 |
| 559874 | nicotep | ramallah_Market.wav | https://freesound.org/s/559874/ | CC0 1.0 |
| 644990 | seventhsamurai | Early morning Interior room tone + exterior natural ambience | https://freesound.org/s/644990/ | CC0 1.0 |
| 842326 | iainmccurdy | Distant Gunfire | https://freesound.org/s/842326/ | CC0 1.0 |
| 855244 | qubodup | Distant Gunfire 3 | https://freesound.org/s/855244/ | CC0 1.0 |
| 320788 | Kostrava | distant explosions | https://freesound.org/s/320788/ | CC0 1.0 |
| 637600 | kyles | helicopter police flying hovering over protest7 distant no echo | https://freesound.org/s/637600/ | CC0 1.0 |

وصف كل مصدر كما نشره صاحبه:

- **454361** (kyles): field recording, light steady desert wind with distant crickets
- **459981** (florianreichelt): field recording, strong gusting wind
- **482687** (SukritSen): field recording, suburban Indian night
- **559874** (nicotep): field recording, daytime market in Ramallah
- **644990** (seventhsamurai): recorded inside a closed room early morning
- **842326** (iainmccurdy): real distant rifle shots, Provence France
- **855244** (qubodup): extracted from real military training footage
- **320788** (Kostrava): real distant explosions
- **637600** (kyles): real distant helicopter recording

## حدود ومعاينة

- أنا مبشوفش ولا بسمع الملفات؛ التأكد من الشكل الموجي والطيف (spectrogram) والمقاسات، مش من السمع.
- كل المصادر نزلت كـ MP3 معاينة 128 kbps من Freesound (النسخة الأصلية مش متاحة للتحميل المباشر)، فالملفات دي جيل ضغط تاني. مسموع في الطيف إن الحد الأعلى للترددات حوالي 16 kHz، وده طبيعي ومش مشكلة لأصوات محيط.
- `amb_wind_desert_light_loop`: نقطة الوصل (loop seam) هي الأكبر في الحزمة (0.395 مقابل p99.9 = 0.764)، يعني القفزة أقل من التغير الطبيعي في الضوضاء، بس ممكن تسمع نقرة خفيفة جدًا لو الملف بيلف كتير. لو ظهرت، حل بسيط في اللعبة: crossfade قصير 20 ms عند نقطة اللف.
- `amb_wind_strong_loop`: فيه هدوتين طبيعيتين في التسجيل الأصلي (حوالي 3.5–5 ث و9.5–11 ث). مش عيب، بس معناه إن اللف مش متساوي الشدة.
- `amb_wind_strong_loop` و`amb_market_loop`: اتطبق عليهم limiter خفيف عشان قمة واحدة عالية كانت بتخلي الجهارة واطية جدًا (crest نزل من 23.5 و19 إلى ~13 dB). ده تعديل مستوى مش تغيير صوت.
- `amb_interior_loop`: فيه نغمة رفيعة حوالي 6.4 kHz، غالبًا صوت خارجي (طيور/ضفادع) في التسجيل الأصلي. مسموعة كخط في الطيف، حوالي 8 dB فوق اللي حواليها.
- `distant_battle_loop`: ملف **مُركّب** (مش تسجيل واحد): سرير ريح حقيقي + طلقات بعيدة حقيقية + انفجار بعيد حقيقي، مع low-pass وpitch −2 عشان يبان بعيد. ده اللي بيدّي شكل معركة مستمرة بدل طلقات متفرقة.
- `distant_gunfire_1/2/3`: طلقات مفردة حقيقية. RMS واطي (−30) لأن القمة حادة والذيل طويل؛ ارفع الجهارة في اللعبة.
- مفيش أي موسيقى ولا نغمات في الحزمة كلها.
