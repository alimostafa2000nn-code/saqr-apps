# ASSETS_LICENSE.md — ميدان صقر · أصول مجانية مرخّصة

Every file below was downloaded on **2026-12-06** from one of the approved free sources
(Poly Pizza, OpenGameArt, Kenney). No asset from PUBG, Free Fire or any other commercial game is
included. Each license is recorded exactly as the source page states it. Tri counts are measured
from the actual GLB geometry.

**Attribution requirement (CC BY material):** the in-game "About" screen must show the author name
and the source URL for every CC BY row below. CC0 rows need no credit but are listed anyway.

---

## 1. Weapons — `www/assets/free/models/`

| File | Asset name | Author | Source (URL) | License | Tris | Modifications |
|---|---|---|---|---|---|---|
| `wpn_ar_akm.glb` | AKM | J-Toastie | https://poly.pizza/m/ZBBoDqAn0A | CC BY 3.0 | 5,247 | none (downloaded as GLB) |
| `wpn_sniper.glb` | Sniper Rifle | J-Toastie | https://poly.pizza/m/vGAzj2Of5M | CC BY 3.0 | 4,963 | none |
| `wpn_smg_mpx.glb` | MPX | austincford | https://poly.pizza/m/p7sAqeuUWR | CC BY 3.0 | 6,869 | none |
| `wpn_shotgun_mossberg.glb` | Mossberg 590A1 | J-Toastie | https://poly.pizza/m/eAh1oHY32T | CC BY 3.0 | 2,138 | none |
| `wpn_pistol_glock.glb` | Glock | J-Toastie | https://poly.pizza/m/q3lsX3tSta | CC BY 3.0 | 5,105 | none |
| `wpn_lmg_machinegun.glb` | Machine Gun | Harrison1 | https://opengameart.org/content/machine-gun | CC0 1.0 | 7,121 | FBX → GLB conversion (three.js GLTFExporter), no mesh edits |

All-CC0 fallbacks for the same slots (kept in the branch, not used in the build):

| File | Asset name | Author | Source (URL) | License | Tris |
|---|---|---|---|---|---|
| `alt_cc0_ar_rifle_assault_east.glb` | Rifle Assault East | Pichuliru | https://poly.pizza/m/xrJfQgAuDL | CC0 1.0 | 3,271 |
| `alt_cc0_sniper_rifle_west.glb` | Sniper Rifle West | Pichuliru | https://poly.pizza/m/kwJawENuvA | CC0 1.0 | 3,208 |
| `alt_cc0_smg_full_east.glb` | Smg Full East | Pichuliru | https://poly.pizza/m/0SC1d2gERM | CC0 1.0 | 2,143 |
| `alt_cc0_shotgun_auto_west.glb` | Shotgun Auto West | Pichuliru | https://poly.pizza/m/f0USjc13vj | CC0 1.0 | 1,540 |
| `alt_cc0_pistol_full_east.glb` | Pistol Full East | Pichuliru | https://poly.pizza/m/pNHeIJFHcQ | CC0 1.0 | 1,204 |

---

## 2. Weapon sounds — `www/assets/free/audio/`

Source library: **The Free Firearm Sound Library** by Ben Jaszczak, et al. (submitted by bart),
https://opengameart.org/content/the-free-firearm-sound-library — **CC0 1.0**.
Each file below was cut to a single shot from the library's recording for that weapon: first
transient located with silence detection, 0.25 s fade-out applied, converted to mono 44.1 kHz OGG
Vorbis (q5), loudness-normalised to -16 LUFS. No pitch or content edits except where stated.

| File | Library recording (weapon) | Duration | Modifications |
|---|---|---|---|
| `wpn_ar_shot_1.ogg` | AK-47 · `C_27P.wav` | 1.6 s | single shot cut, fade, OGG |
| `wpn_ar_shot_2.ogg` | AK-47 · `C_29P.wav` | 1.6 s | single shot cut, fade, OGG |
| `wpn_sniper_shot_1.ogg` | Tikka · `W_24P.wav` | 2.4 s | single shot cut, fade, OGG |
| `wpn_sniper_shot_2.ogg` | Mosin Nagant · `M_21P.wav` | 2.4 s | single shot cut, fade, OGG |
| `wpn_smg_shot_1.ogg` | Carl Gustav M45 · `G_24P.wav` | 1.2 s | single shot cut, fade, OGG |
| `wpn_smg_shot_2.ogg` | PPSh · `P_22P.wav` | 1.2 s | single shot cut, fade, OGG |
| `wpn_shotgun_shot_1.ogg` | Mossberg · `N_30P.wav` | 2.0 s | single shot cut, fade, OGG |
| `wpn_pistol_shot_3.ogg` | 1911 · `A_34P.wav` | 1.4 s | single shot cut, fade, OGG |
| `wpn_lmg_shot.ogg` | AK-47 · `C_34P.wav` | 2.9 s | cut, **pitch lowered 14%** (asetrate 0.86) and longer tail to read as a heavier weapon, fade, OGG |

Older placeholder shots still in the folder, from a different CC0 pack:

| File | Original asset name | Author | Source (URL) | License | Modifications |
|---|---|---|---|---|---|
| `wpn_shotgun_shot_2.ogg` | Black Powder.wav (Gunshots) | kurt | https://opengameart.org/content/gunshots | CC0 1.0 | WAV → OGG, renamed |
| `wpn_pistol_shot_1.ogg` | 22 Pistol.wav (Gunshots) | kurt | https://opengameart.org/content/gunshots | CC0 1.0 | WAV → OGG, renamed |
| `wpn_pistol_shot_2.ogg` | 22 Magnum.wav (Gunshots) | kurt | https://opengameart.org/content/gunshots | CC0 1.0 | WAV → OGG, renamed |

---

## 3. Reload, movement, impact, explosion — `www/assets/free/audio/`

| File | Original asset name | Author | Source (URL) | License | Modifications |
|---|---|---|---|---|---|
| `wpn_reload_rifle.ogg` | assaultriflereload1_0.wav (Gun reload sounds) | SpringySpringo | https://opengameart.org/content/gun-reload-sounds | CC0 1.0 | WAV → OGG, renamed |
| `wpn_reload_generic.ogg` | gunreload1.wav (Gun reload sounds) | SpringySpringo | https://opengameart.org/content/gun-reload-sounds | CC0 1.0 | WAV → OGG, renamed |
| `wpn_shotgun_cock.ogg` | shotguncock_0.wav (Gun reload sounds) | SpringySpringo | https://opengameart.org/content/gun-reload-sounds | CC0 1.0 | WAV → OGG, renamed |
| `step_sand_1.ogg` … `step_sand_6.ogg` | Fantozzi-SandL1/L2/L3/R1/R2/R3.ogg | Fantozzi (submitted by qubodup) | https://opengameart.org/content/fantozzis-footsteps-grasssand-stone | CC0 1.0 | renamed only |
| `sfx_explosion.mp3` | Chunky Explosion.mp3 | Joth | https://opengameart.org/content/chunky-explosion | CC0 1.0 | renamed only |
| `sfx_hit_1.ogg` … `sfx_hit_4.ogg` | hit_01…hit_04.ogg (100 CC0 SFX) | rubberduck | https://opengameart.org/content/100-cc0-sfx | CC0 1.0 | renamed only |

---

## 4. Interface sounds — `www/assets/free/audio/`

Source: **Interface Sounds (1.0)** by Kenney, https://kenney.nl/assets/interface-sounds — **CC0 1.0**.
The pack's own license file ships next to these files as
`KENNEY_InterfaceSounds_License.txt` (unmodified).

| File | Original file | Modifications |
|---|---|---|
| `ui_click_1.ogg` | click_001.ogg | renamed only |
| `ui_click_2.ogg` | click_002.ogg | renamed only |
| `ui_click_3.ogg` | click_003.ogg | renamed only |
| `ui_select.ogg` | select_001.ogg | renamed only |
| `ui_open.ogg` | maximize_001.ogg | renamed only |
| `ui_close.ogg` | minimize_009.ogg | renamed only |
| `ui_notify.ogg` | confirmation_001.ogg | renamed only |
| `ui_error.ogg` | error_006.ogg | renamed only |
| `ui_toggle.ogg` | toggle_001.ogg | renamed only |

---

## 5. Ambience, concrete steps, doors, death, round start — `www/assets/free/audio/`

All CC0 1.0 from OpenGameArt. Loops were built by crossfading the tail of a window back into
the audio just before the window start, so the loop point matches in level and has no click
(measured head/tail level difference: wind 1.2 dB, insects 0.1 dB, nature 2.2 dB).

| File | Original asset name | Author | Source (URL) | License | Length | Modifications |
|---|---|---|---|---|---|---|
| `amb_wind_desert.ogg` | wind background noise 2.wav | Bashar3A | https://opengameart.org/content/mild-wind-background-noise | CC0 1.0 | 20.0 s loop | window from 2.69 s, 2 s crossfade loop seam, high-pass 60 Hz + compressor to even out gusts, mono, OGG q3 |
| `amb_night_insects.ogg` | crickets_1.mp3 | Wolfgang_ | https://opengameart.org/content/crickets-ambient-noise-loopable | CC0 1.0 | 10.5 s loop | window from 1.0 s, 1.5 s crossfade, mono, OGG q3 |
| `amb_nature_day.ogg` | amb_morning.ogg | Kresiek The Furry | https://opengameart.org/content/amb-morning-sounds-perfect-loop | CC0 1.0 | 24.0 s loop | window from 8.0 s, 2 s crossfade, mono, OGG q3 |
| `sfx_round_start.ogg` | alarm.ogg (Short alarm) | yd | https://opengameart.org/content/short-alarm | CC0 1.0 | 1.7 s | mono, loudness-normalised |
| `sfx_death_1.ogg` | 6_1.mp3 (Hurt / Death sound effect for character) | Badre-Eddine | https://opengameart.org/content/hurt-death-sound-effect-for-character | CC0 1.0 | 4.1 s | the pack's longest file, mono, loudness-normalised |
| `sfx_pain_1.ogg` | 4_1.mp3 (same pack) | Badre-Eddine | https://opengameart.org/content/hurt-death-sound-effect-for-character | CC0 1.0 | 1.4 s | the pack's shortest file, mono, loudness-normalised |
| `step_concrete_1.ogg` | Fantozzi-StoneL1.ogg | Fantozzi (submitted by qubodup) | https://opengameart.org/content/fantozzis-footsteps-grasssand-stone | CC0 1.0 | 0.37 s | trimmed, fade-out, mono |
| `step_concrete_2.ogg` | Fantozzi-StoneR1.ogg | Fantozzi (submitted by qubodup) | same | CC0 1.0 | 0.36 s | trimmed, fade-out, mono |
| `step_concrete_3.ogg` | Fantozzi-StoneL2.ogg | Fantozzi (submitted by qubodup) | same | CC0 1.0 | 0.33 s | trimmed, fade-out, mono |
| `door_open.ogg` | door_open.ogg (100 CC0 SFX) | rubberduck | https://opengameart.org/content/100-cc0-sfx | CC0 1.0 | 0.45 s | renamed, mono |
| `door_close.ogg` | door_close_01.ogg (100 CC0 SFX) | rubberduck | https://opengameart.org/content/100-cc0-sfx | CC0 1.0 | 0.50 s | renamed, mono |

Note on the two character sounds: the source pack ships 11 files with no labels, so the longest
was mapped to death and the shortest to pain by length. If either sounds wrong in game, swap the
file names — the license rows stay the same.

Reload sounds were already covered by three files (`wpn_reload_rifle`, `wpn_reload_generic`,
`wpn_shotgun_cock`), so nothing was added there.

Added size: **0.55 MB** for the eleven files above (target was under 3 MB).

---

## Not included / open items

- **No modern CC0 LMG under 5,000 tris exists in the approved sources.** The Harrison1 model used
  here is 7,121 tris; the only low-poly CC0 alternative found (MG08/15 by aaronw,
  https://opengameart.org/content/ww1-mg0515-portable-lp, 985 tris) is a WW1 weapon and does not
  fit the modern setting. Automatic decimation was attempted and abandoned: the model is built from
  145 small primitives sharing accessors, and simplifying it produced a larger, worse file.
- **Cartoon desert props were rejected by the owner** and were removed from this branch
  (they remain in git history only). Everything CC0 available for desert props in these sources is
  stylised low-poly, not realistic.
- **Freesound was not used**: downloads need an account token, so nothing from it is included.
