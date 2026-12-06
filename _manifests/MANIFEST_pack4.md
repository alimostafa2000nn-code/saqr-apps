# Audio pack 4 manifest: vehicle sounds (ميدان صقر)

Format: OGG Vorbis, 44.1 kHz, mono. Peak about -3 dBFS measured after decode. No music, no added reverb.

Licence: every source page was fetched on 2026-12-06 and showed CC0 1.0, so no attribution is required.

Caveat: Freesound only served me the 128 kbps MP3 preview of each sound, so every file here is a second lossy generation.

Caveat: I cannot listen to audio. Segments were chosen from waveforms, spectrograms, block levels and measured engine fundamental frequency (f0).

Level note: files are peak-normalised, not loudness-normalised. car_engine_idle_loop sits about 5-6 dB louder in RMS than the accel stages, so level-match the engine layers in game (RMS column below).


## Files

| file | ch | dur (s) | peak dBFS | RMS dBFS | source | note |
|---|---|---|---|---|---|---|
| assets/audio/vehicles/car_engine_idle_loop.ogg | 1 | 5.60 | -3.0 | -10.9 | fs433584 | steady idle loop, exterior near-exhaust recording; measured f0 steady at 47-48 Hz |
| assets/audio/vehicles/car_engine_accel_low.ogg | 1 | 3.80 | -3.0 | -18.2 | fs402825 | stage 1 of one continuous acceleration, f0 about 104-110 Hz |
| assets/audio/vehicles/car_engine_accel_mid.ogg | 1 | 3.80 | -3.7 | -16.2 | fs402825 | stage 2 of the same acceleration, f0 about 113-130 Hz |
| assets/audio/vehicles/car_engine_accel_high.ogg | 1 | 3.80 | -3.3 | -16.5 | fs402825 | stage 3 of the same acceleration, f0 about 136-145 Hz |
| assets/audio/vehicles/car_engine_decel.ogg | 1 | 8.50 | -2.6 | -16.9 | fs402825 | engine braking, f0 falling 128 -> 90 Hz |
| assets/audio/vehicles/car_tire_squeal.ogg | 1 | 2.00 | -3.3 | -15.0 | fs850041 | continuous brake squeal; the source author rates his recording low quality |
| assets/audio/vehicles/car_tire_dirt_loop.ogg | 1 | 4.20 | -2.9 | -16.9 | fs529225 | tires rolling on a gravel/dirt shoulder, seamless loop |
| assets/audio/vehicles/car_tire_asphalt_loop.ogg | 1 | 4.00 | -3.0 | -18.9 | fs591079 | tires rolling on asphalt, seamless loop |
| assets/audio/vehicles/car_door_open.ogg | 1 | 0.45 | -3.5 | -24.3 | fs387983 | car door opening: latch click and swing |
| assets/audio/vehicles/car_door_close.ogg | 1 | 0.50 | -3.1 | -25.3 | fs387983 | car door closing thunk |
| assets/audio/vehicles/car_trunk_open.ogg | 1 | 0.80 | -3.0 | -19.8 | fs380724 | trunk lid lifting: latch release and gas-strut whoosh |
| assets/audio/vehicles/car_trunk_close.ogg | 1 | 0.55 | -2.9 | -18.4 | fs380724 | trunk lid slam |
| assets/audio/vehicles/car_horn.ogg | 1 | 0.90 | -3.0 | -15.7 | fs545015 | two short honks; a single honk is the first 0.33 s if you want one |
| assets/audio/vehicles/car_crash_light.ogg | 1 | 0.54 | -2.8 | -15.6 | fs151624 | DESIGNED: light metal clank, built by the source author, not a recorded crash |
| assets/audio/vehicles/car_crash_medium.ogg | 1 | 1.60 | -3.3 | -22.7 | fs420356 | DESIGNED: medium crash, built by the source author, not a recorded crash |
| assets/audio/vehicles/car_crash_heavy.ogg | 1 | 3.40 | -2.8 | -27.0 | fs237375 | DESIGNED: heavy crash with debris tail, foley-built by the source author |
| assets/audio/vehicles/bike_engine_idle_loop.ogg | 1 | 5.60 | -3.4 | -17.7 | fs362940 | Honda CB400 idle, seamless loop |
| assets/audio/vehicles/bike_engine_accel.ogg | 1 | 3.30 | -3.0 | -17.8 | fs156203 | motorbike accelerating away in a street |

## Sources

| id | title | author | url | licence |
|---|---|---|---|---|
| fs433584 | Car Starting and Accelerating by jackthemurray | jackthemurray | https://freesound.org/people/jackthemurray/sounds/433584/ | CC0 1.0 |
| fs402825 | 1978 Chrysler Newport Mopar Exterior Driving recorded by Muffler by ch | chainsaw_dinner_party | https://freesound.org/people/chainsaw_dinner_party/sounds/402825/ | CC0 1.0 |
| fs850041 | tire-squeal by JeffPearson | JeffPearson | https://freesound.org/people/JeffPearson/sounds/850041/ | CC0 1.0 |
| fs529225 | Car Tires Start and Stop on Gravel Shoulder.wav by UnplugTheFridge | UnplugTheFridge | https://freesound.org/people/UnplugTheFridge/sounds/529225/ | CC0 1.0 |
| fs591079 | Car rolling on asphalt .wav by orlandorizo | orlandorizo | https://freesound.org/people/orlandorizo/sounds/591079/ | CC0 1.0 |
| fs387983 | Car Door Open and Close 01.wav by DCPoke | DCPoke | https://freesound.org/people/DCPoke/sounds/387983/ | CC0 1.0 |
| fs380724 | 08_Renault_duster_Trunk_close_open.wav by semenov_nick | semenov_nick | https://freesound.org/people/semenov_nick/sounds/380724/ | CC0 1.0 |
| fs545015 | Car Horn sound by Legnalegna55 | Legnalegna55 | https://freesound.org/people/Legnalegna55/sounds/545015/ | CC0 1.0 |
| fs151624 | Clank Car Crash Collision by qubodup | qubodup | https://freesound.org/people/qubodup/sounds/151624/ | CC0 1.0 |
| fs420356 | Crash.wav by CogFireStudios | CogFireStudios | https://freesound.org/people/CogFireStudios/sounds/420356/ | CC0 1.0 |
| fs237375 | Car Crash by squareal | squareal | https://freesound.org/people/squareal/sounds/237375/ | CC0 1.0 |
| fs362940 | ignition, engine start, idle, stop, motorcycle, bike, CB400 vtec 3 by  | AlexanderChe | https://freesound.org/people/AlexanderChe/sounds/362940/ | CC0 1.0 |
| fs156203 | motorbike-acceleration_2.wav by Lau7 | Lau7 | https://freesound.org/people/Lau7/sounds/156203/ | CC0 1.0 |
