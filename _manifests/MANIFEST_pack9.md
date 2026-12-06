# ميدان صقر — حزمة الصوت 9 (محركات، أبواب، مسافات الطلقات، انفجارات، مؤشرات إصابة، جو البلدة)

تاريخ البناء: 2026-12-06. OGG Vorbis 44.1 kHz. المؤثرات مونو، حلقات الجو ستيريو. المستويات مقاسة بعد فك الترميز، صفر clipping، DC متشال. **مفيش أي موسيقى ولا لحن ولا إيقاع في أي ملف.**

## محركات — 3 أنواع × 5 مراحل

| # | الملف | قنوات | مدة | Peak | RMS | المصدر | مكان الاستخدام / ملاحظات |
|---|-------|-------|-----|------|-----|--------|--------------------------|
| 1 | `vehicles/pickup_start.ogg` | مونو | 2.65 ث | -3.0 | -19.7 | 433584 | engine starting and settling into idle |
| 2 | `vehicles/pickup_accel.ogg` | مونو | 3.40 ث | -3.0 | -15.9 | 433584 | accelerating through the gears |
| 3 | `vehicles/pickup_idle_loop.ogg` | مونو | 4.40 ث | -2.8 | -10.0 | 433584 | steady idle, 4.4 s seamless loop |
| 4 | `vehicles/pickup_brake.ogg` | مونو | 2.00 ث | -3.1 | -18.6 | 850041, 433584 | ASSEMBLED: brake squeal with the engine note dropping underneath |
| 5 | `vehicles/pickup_stop.ogg` | مونو | 1.80 ث | -2.9 | -16.5 | 433584 | engine shut off and settling |
| 6 | `vehicles/armored_start.ogg` | مونو | 8.00 ث | -3.5 | -18.0 | 542582 | M1A1 gas turbine spooling up from cold |
| 7 | `vehicles/armored_accel.ogg` | مونو | 6.00 ث | -2.8 | -13.8 | 542582 | turbine powering up under load |
| 8 | `vehicles/armored_idle_loop.ogg` | مونو | 6.20 ث | -2.9 | -13.7 | 542582 | turbine at idle, 6.2 s seamless loop |
| 9 | `vehicles/armored_brake.ogg` | مونو | 2.20 ث | -3.0 | -16.7 | 438121, 542582 | ASSEMBLED: tracks slowing with the turbine note dropping |
| 10 | `vehicles/armored_stop.ogg` | مونو | 6.60 ث | -3.2 | -15.9 | 542582 | ASSEMBLED: turbine winding down with a shut-off clunk |
| 11 | `vehicles/bike_start.ogg` | مونو | 3.90 ث | -2.8 | -23.3 | 362940 | Honda CB400 cranking and settling into idle |
| 12 | `vehicles/bike_accel.ogg` | مونو | 3.30 ث | -2.5 | -17.2 | 156203 | motorbike accelerating away |
| 13 | `vehicles/bike_idle_loop.ogg` | مونو | 3.50 ث | -3.0 | -23.5 | 362940 | bike idling, 3.5 s seamless loop |
| 14 | `vehicles/bike_brake.ogg` | مونو | 1.80 ث | -2.6 | -19.6 | 850041, 362940 | ASSEMBLED: tyre squeal with the engine dropping |
| 15 | `vehicles/bike_stop.ogg` | مونو | 3.60 ث | -3.5 | -27.0 | 362940 | ASSEMBLED: engine winding down with the shut-off click |

## أبواب وبوابات

| # | الملف | قنوات | مدة | Peak | RMS | المصدر | مكان الاستخدام / ملاحظات |
|---|-------|-------|-----|------|-----|--------|--------------------------|
| 1 | `doors/door_open.ogg` | مونو | 0.56 ث | -2.6 | -25.0 | oga-door | wooden door opening |
| 2 | `doors/door_close.ogg` | مونو | 0.39 ث | -3.3 | -20.5 | oga-door | wooden door closing |
| 3 | `doors/door_creak.ogg` | مونو | 3.30 ث | -3.1 | -21.8 | 455324 | heavy door groaning and creaking |
| 4 | `doors/gate_open.ogg` | مونو | 1.60 ث | -2.6 | -26.0 | oga-door | ASSEMBLED: heavy gate swinging open |
| 5 | `doors/gate_close.ogg` | مونو | 1.40 ث | -3.3 | -25.7 | oga-door | ASSEMBLED: heavy gate swinging shut |

## طلقات بثلاث مسافات — 6 فئات × 3

| # | الملف | قنوات | مدة | Peak | RMS | المصدر | مكان الاستخدام / ملاحظات |
|---|-------|-------|-----|------|-----|--------|--------------------------|
| 1 | `distance/rifle_shot_near.ogg` | مونو | 0.89 ث | -2.9 | -25.7 | pack1-akm | the class shot as it sounds next to the player (reference level) |
| 2 | `distance/rifle_shot_mid.ogg` | مونو | 0.95 ث | -10.9 | -35.8 | pack1-akm | DERIVED: low-passed and attenuated 8 dB with one early reflection, for a shot 30-60 m away |
| 3 | `distance/rifle_shot_far.ogg` | مونو | 1.10 ث | -18.8 | -43.3 | pack1-akm | DERIVED: heavily low-passed and attenuated 16 dB with two delayed reflections, for a shot 100 m and further |
| 4 | `distance/smg_shot_near.ogg` | مونو | 0.31 ث | -3.4 | -24.3 | pack1-mp5k | the class shot as it sounds next to the player (reference level) |
| 5 | `distance/smg_shot_mid.ogg` | مونو | 0.37 ث | -11.4 | -34.4 | pack1-mp5k | DERIVED: low-passed and attenuated 8 dB with one early reflection, for a shot 30-60 m away |
| 6 | `distance/smg_shot_far.ogg` | مونو | 0.51 ث | -18.9 | -43.0 | pack1-mp5k | DERIVED: heavily low-passed and attenuated 16 dB with two delayed reflections, for a shot 100 m and further |
| 7 | `distance/shotgun_shot_near.ogg` | مونو | 1.20 ث | -2.7 | -28.8 | pack1-s686 | the class shot as it sounds next to the player (reference level) |
| 8 | `distance/shotgun_shot_mid.ogg` | مونو | 1.26 ث | -11.3 | -37.9 | pack1-s686 | DERIVED: low-passed and attenuated 8 dB with one early reflection, for a shot 30-60 m away |
| 9 | `distance/shotgun_shot_far.ogg` | مونو | 1.40 ث | -19.3 | -45.7 | pack1-s686 | DERIVED: heavily low-passed and attenuated 16 dB with two delayed reflections, for a shot 100 m and further |
| 10 | `distance/sniper_shot_near.ogg` | مونو | 1.90 ث | -3.1 | -28.6 | pack1-awm | the class shot as it sounds next to the player (reference level) |
| 11 | `distance/sniper_shot_mid.ogg` | مونو | 1.96 ث | -10.5 | -37.6 | pack1-awm | DERIVED: low-passed and attenuated 8 dB with one early reflection, for a shot 30-60 m away |
| 12 | `distance/sniper_shot_far.ogg` | مونو | 2.10 ث | -19.2 | -45.5 | pack1-awm | DERIVED: heavily low-passed and attenuated 16 dB with two delayed reflections, for a shot 100 m and further |
| 13 | `distance/pistol_shot_near.ogg` | مونو | 0.44 ث | -3.0 | -24.2 | pack1-p1911 | the class shot as it sounds next to the player (reference level) |
| 14 | `distance/pistol_shot_mid.ogg` | مونو | 0.50 ث | -11.3 | -33.4 | pack1-p1911 | DERIVED: low-passed and attenuated 8 dB with one early reflection, for a shot 30-60 m away |
| 15 | `distance/pistol_shot_far.ogg` | مونو | 0.64 ث | -18.9 | -42.9 | pack1-p1911 | DERIVED: heavily low-passed and attenuated 16 dB with two delayed reflections, for a shot 100 m and further |
| 16 | `distance/hmg_shot_near.ogg` | مونو | 0.94 ث | -2.9 | -27.7 | pack1-m249 | the class shot as it sounds next to the player (reference level) |
| 17 | `distance/hmg_shot_mid.ogg` | مونو | 1.01 ث | -10.8 | -35.1 | pack1-m249 | DERIVED: low-passed and attenuated 8 dB with one early reflection, for a shot 30-60 m away |
| 18 | `distance/hmg_shot_far.ogg` | مونو | 1.15 ث | -19.0 | -43.3 | pack1-m249 | DERIVED: heavily low-passed and attenuated 16 dB with two delayed reflections, for a shot 100 m and further |

## انفجارات

| # | الملف | قنوات | مدة | Peak | RMS | المصدر | مكان الاستخدام / ملاحظات |
|---|-------|-------|-----|------|-----|--------|--------------------------|
| 1 | `explosions/explosion_small.ogg` | مونو | 0.82 ث | -3.2 | -29.9 | 336011 | small sharp blast (recorded firework) |
| 2 | `explosions/explosion_medium.ogg` | مونو | 1.60 ث | -3.2 | -16.2 | 446624 | medium blast with a short debris tail (designed in Adobe Audition) |
| 3 | `explosions/explosion_large.ogg` | مونو | 3.60 ث | -3.1 | -19.5 | 482993 | large blast with a long rumble (designed in Audacity from an 8-bit base) |
| 4 | `explosions/grenade_bounce.ogg` | مونو | 1.20 ث | -2.7 | -33.2 | oga-metal-steps | ASSEMBLED: a metal grenade bouncing on hard ground, five impacts with decreasing energy |

## مؤشرات إصابة

| # | الملف | قنوات | مدة | Peak | RMS | المصدر | مكان الاستخدام / ملاحظات |
|---|-------|-------|-----|------|-----|--------|--------------------------|
| 1 | `hitmarkers/hit_headshot.ogg` | مونو | 0.30 ث | -2.6 | -23.2 | oga-metal-steps | ASSEMBLED: sharp high tick plus a short body, for a headshot |
| 2 | `hitmarkers/hit_body.ogg` | مونو | 0.27 ث | -2.9 | -26.1 | oga-metal-steps | ASSEMBLED: soft mid thud with a small tick, for a normal hit |
| 3 | `hitmarkers/kill_confirm.ogg` | مونو | 0.55 ث | -2.8 | -20.7 | oga-metal-steps | ASSEMBLED: heavy low thud plus a short tick, for a confirmed kill |
| 4 | `hitmarkers/revive.ogg` | مونو | 0.70 ث | -3.2 | -21.1 | synth | SYNTHESISED: a short rising breath of filtered noise and a soft low body, for being revived; no tone |

## حلقات جو البلدة

| # | الملف | قنوات | مدة | Peak | RMS | المصدر | مكان الاستخدام / ملاحظات |
|---|-------|-------|-----|------|-----|--------|--------------------------|
| 1 | `ambience/amb_desert_calm_loop.ogg` | ستيريو | 38.00 ث | -3.0 | -16.0 | 454361 | calm desert: steady light wind, 38 s seamless loop, stereo, no music |
| 2 | `ambience/amb_town_life_loop.ogg` | ستيريو | 32.00 ث | -3.5 | -23.1 | 559874 | town with light life: distant street market softened with a low-pass, 32 s seamless loop, stereo, no music |
| 3 | `ambience/amb_field_loop.ogg` | ستيريو | 43.00 ث | -3.0 | -29.4 | 454361, 842326, 855244, 320788 | mid-field: wind with sparse distant gunfire and one distant explosion, 43 s seamless loop, stereo, no music |

## المصادر والترخيص

كلها CC0 1.0 (public domain)، الترخيص اتفحص على صفحة كل مصدر بتاريخ 2026-12-06.

| ID | المؤلف | العنوان | الرابط | الترخيص |
|----|--------|---------|--------|---------|
| 433584 | jackthemurray | Car Starting and Accelerating | https://freesound.org/s/433584/ | CC0 1.0 |
| 542582 | adr1911 | Start-up Sound - U.S. Army M1A1 Tank - Gas Turbine Engine | https://freesound.org/s/542582/ | CC0 1.0 |
| 438121 | craigsmith | G15-25-M-4 Tank Slow Drive By.wav | https://freesound.org/s/438121/ | CC0 1.0 |
| 362940 | AlexanderC | ignition, engine start, idle, stop, motorcycle, bike, CB400 vtec 3 | https://freesound.org/s/362940/ | CC0 1.0 |
| 156203 | Lau7 | motorbike-acceleration_2.wav | https://freesound.org/s/156203/ | CC0 1.0 |
| 850041 | audible-edge | tire squeal | https://freesound.org/s/850041/ | CC0 1.0 |
| 455324 | rambler52 | Heavy Door Creaking_05.wav | https://freesound.org/s/455324/ | CC0 1.0 |
| 336011 | Rudmer_Rotteveel | Sharp Explosion 4 (of 5) | https://freesound.org/s/336011/ | CC0 1.0 |
| 446624 | IdkMrGarcia | explosion2.wav | https://freesound.org/s/446624/ | CC0 1.0 |
| 482993 | V-ktor | large explosion 1 | https://freesound.org/s/482993/ | CC0 1.0 |
| 454361 | kyles | wind light desert day steady eerie with crickets | https://freesound.org/s/454361/ | CC0 1.0 |
| 559874 | nicotep | ramallah_Market.wav | https://freesound.org/s/559874/ | CC0 1.0 |
| 842326 | iainmccurdy | Distant Gunfire | https://freesound.org/s/842326/ | CC0 1.0 |
| 855244 | qubodup | Distant Gunfire 3 | https://freesound.org/s/855244/ | CC0 1.0 |
| 320788 | Kostrava | distant explosions | https://freesound.org/s/320788/ | CC0 1.0 |
| oga-door | qubodup | Door sounds | https://opengameart.org/content/door-sounds | CC0 1.0 |
| oga-metal-steps | Thimras | Metal footsteps on concrete | https://opengameart.org/content/metal-footsteps-on-concrete | CC0 1.0 |

وصف كل مصدر كما نشره صاحبه:

- **433584** (jackthemurray): car starting, accelerating and shutting off
- **542582** (adr1911): M1A1 gas turbine starting, recorded at a public display
- **438121** (craigsmith): long tank approach, medium speed
- **362940** (AlexanderC): Honda CB400 ignition, start, idle and stop
- **156203** (Lau7): motorbike accelerating away
- **850041** (audible-edge): continuous brake squeal
- **455324** (rambler52): heavy door groaning in a reverberant space
- **336011** (Rudmer_Rotteveel): single firework explosion, recorded
- **446624** (IdkMrGarcia): explosion designed in Adobe Audition
- **482993** (V-ktor): large explosion built in Audacity from an 8-bit base
- **454361** (kyles): light steady desert wind
- **559874** (nicotep): daytime market in Ramallah
- **842326** (iainmccurdy): real distant rifle shots
- **855244** (qubodup): distant gunfire from military footage
- **320788** (Kostrava): real distant explosions

## حدود ومعاينة

- مش بسمع؛ التأكد من الشكل الموجي والطيف والمقاسات، مش من السمع.
- **المحركات**: البيك أب من تسجيل عربية حقيقية، والمدرعة/الدبابة من تسجيل M1A1 حقيقي (توربين غاز)، والموتوسيكل من CB400 حقيقي. المراحل الخمس (تشغيل/تسارع/دوران/فرملة/إيقاف) مش كلها مقاطع متصلة من نفس اللحظة: الفرملة والإيقاف **مُركّبين** في التلاتة (سيرين/ديسيل + توقف المحرك).
- **`armored_stop` و`bike_stop` مُركّبين**: المحرك بينزل تدريجيًا (fade) مع صوت القفل/الطفية في الآخر، لأن تسجيل الإيقاف الأصلي مش موجود كجزء نضيف.
- **المسافات**: `*_shot_near` هي طلقة باكج 1 زي ما هي. `*_shot_mid` و`*_shot_far` **مشتقين** منها: low-pass + انخفاض مستوى (−8 و−16 dB) + انعكاسات متأخرة. مش تسجيلات من مسافة حقيقية. القمة فيهم −11 و−19 dBFS مش −3، وده مقصود عشان المسافة تتسمع.
- **الانفجارات**: الصغير تسجيل حقيقي (ألعاب نارية)، المتوسط والكبير **مصمّمين** من صاحبهم (Adobe Audition / Audacity من أساس 8-bit). مش انفجارات مسجلة.
- **`grenade_bounce` مُركّب** من 5 ضربات معدنية بتتناقص، مش تسجيل ارتداد حقيقي.
- **مؤشرات الإصابة كلها مُصنّعة/مُركّبة** من ضربات معدنية وضوضاء متصفية. مفيش أي نغمة أو لحن، عشان تفضل مؤثرات مش موسيقى.
- **حلقات الجو**: هدوء الصحراء من ريح حقيقية 38 ث، البلدة 32 ث (سوق حقيقي مع low-pass)، نص الميدان 43 ث (ريح + طلقات وانفجار بعيدين حقيقيين). التلاتة ستيريو ولفات مقفولة بـcrossfade.
- **`amb_field_loop` الـRMS بتاعه −29.4** لأن قمته جاية من انفجار بعيد، والفرشة (الريح) واطية. ظبّط مستواه بأذنك جنب `amb_desert_calm_loop` ومتعتمدش على عمود الـRMS في الملف ده.
- **الفرق بين `distance/` و`explosions/`**: طلقات المسافات للبوتات البعيدة، عشان متبقاش بنفس علو اللي جنبك. اربطها بالمسافة في الكود.
- مفيش أي موسيقى ولا لحن ولا نبضات في الحزمة.
