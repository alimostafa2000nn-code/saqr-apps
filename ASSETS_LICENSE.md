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

## 6. Fonts and HUD icons — `www/assets/free/fonts/` و `www/assets/free/icons/`

### 6.1 الخط — Cairo

| File | Contents | Author | Source (URL) | License | Size | Modifications |
|---|---|---|---|---|---|---|
| `Cairo-Regular-ar.woff2` | weight 400 · Arabic block + Arabic-Indic digits | The Cairo Project Authors | https://fonts.google.com/specimen/Cairo | SIL OFL 1.1 | 13.1 KB | variable font instantiated to weight 400 |
| `Cairo-Bold-ar.woff2` | weight 700 · Arabic block + Arabic-Indic digits | The Cairo Project Authors | https://fonts.google.com/specimen/Cairo | SIL OFL 1.1 | 13.7 KB | variable font instantiated to weight 700 |
| `Cairo-Regular-latin.woff2` | weight 400 · Latin + Western digits + symbols | The Cairo Project Authors | https://fonts.google.com/specimen/Cairo | SIL OFL 1.1 | 14.8 KB | variable font instantiated to weight 400 |
| `Cairo-Bold-latin.woff2` | weight 700 · Latin + Western digits + symbols | The Cairo Project Authors | https://fonts.google.com/specimen/Cairo | SIL OFL 1.1 | 14.9 KB | variable font instantiated to weight 700 |
| `fonts.css` | `@font-face` rules with `unicode-range` | — | — | — | 1.9 KB | written for this project |
| `OFL.txt` | full license text | The Cairo Project Authors | https://raw.githubusercontent.com/google/fonts/main/ofl/cairo/OFL.txt | SIL OFL 1.1 | 4.4 KB | none, copied verbatim |

Copyright line from `OFL.txt`: "Copyright 2009 The Cairo Project Authors".

How the files were made: the two Google-hosted woff2 subsets (Arabic and Latin) were fetched from
`fonts.gstatic.com` through the CSS served for `https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap`,
then the variable font inside each subset was instanced to weight 400 and 700 with fontTools
(`instantiateVariableFont`). Subsetting was not redone, so the original `unicode-range` coverage is
kept and nothing was dropped from the glyph set. Only the weight axis was frozen.

Coverage verified from the binary cmap:

- `Cairo-Regular-ar.woff2` / `Cairo-Bold-ar.woff2`: ٠١٢٣٤٥٦٧٨٩ all present (302 codepoints), Arabic
  letters present, Western digits absent.
- `Cairo-Regular-latin.woff2` / `Cairo-Bold-latin.woff2`: 0123456789 all present (217 codepoints),
  Western letters and punctuation present, Arabic absent.

The two subsets are separate `@font-face` rules with disjoint `unicode-range`, so the browser picks
the right file per character: Arabic text and ٠-٩ come from the `-ar` files, Latin text and 0-9 from
the `-latin` files, and mixed strings like `الذخيرة ٣٠ / 30` render both kinds of digit correctly in
one line. RTL is handled by the layout (`dir="rtl"`), the font itself is direction-neutral.
Total added: **56.4 KB** for the four woff2 files.

License: **SIL Open Font License 1.1**, which allows use, embedding and redistribution in a game,
commercial included, as long as the font is not sold on its own and the copyright/license notice
travels with it. `OFL.txt` sits next to the files in the repo for that reason. No credit is
required in the About screen, but the author name is recorded here anyway.

### 6.2 أيقونات الـHUD

Hand-drawn for this project (no third-party source), so they carry no license obligation. Style
matches the current HUD: single-colour silhouette, `fill="currentColor"`, 24×24 `viewBox`, drawn to
read at 20–28 px, and they inherit the text colour so they follow the existing light-on-dark UI.

| File | Icon | Size |
|---|---|---|
| `icon_weapon.svg` | سلاح (بندقية من الجنب) | 281 B |
| `icon_ammo.svg` | ذخيرة (٣ رصاصات) | 299 B |
| `icon_health.svg` | صحة (صليب) | 211 B |
| `icon_map.svg` | خريطة (مطوية) | 253 B |
| `icon_grenade.svg` | قنبلة يدوية | 376 B |
| `icon_vehicle.svg` | عربة | 371 B |
| `icons.svg` | sprite: الستة كـ`<symbol id="icon_...">` في ملف واحد | 1.4 KB |

Total added: **3.1 KB** for all seven files.

Modifications: none — these are original files written for ميدان صقر, date 2026-12-06.

### 6.3 التحميل offline (للمهندس)

Both are local files with no network request at runtime:

```html
<link rel="stylesheet" href="assets/free/fonts/fonts.css">
```

```css
body { font-family: 'Cairo', sans-serif; }
```

For the icons, either copy the six SVGs into `www/assets/free/icons/` and use
`<img src="assets/free/icons/icon_weapon.svg" class="hud-icon">` with
`.hud-icon { width: 24px; height: 24px; filter: invert(1); }` on the dark UI, or inline
`icons.svg` once at the top of `index.html` and write
`<svg class="hud-icon"><use href="#icon_weapon"/></svg>` (no `filter` needed there, the sprite
inherits `currentColor`). The sprite route is one HTTP request for all six icons and lets them take
the HUD text colour directly.

## Weapon shot sounds — `www/assets/audio/weapons/` (66 files) — source NOT documented

The 66 per-weapon shot `.ogg` files in `www/assets/audio/weapons/` (plus `*_supp` variants) and the
`handling/` and `impacts/` sets under `www/assets/audio/` were added in commit `310b8b8`
("stage9: sound engine wired … 252 ogg in APK"). **Their source library and licence are not
recorded anywhere in this repository.** They are NOT the files described in section 2 above (those
live in `www/assets/free/audio/` and are the documented CC0 Free Firearm Sound Library cuts).

Status: unverified. Do not describe these files as CC0, public domain, or covered by any licence
until someone confirms where they came from. They are kept in place because they are what the game
currently plays and because per-weapon variety depends on them.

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

## Sky HDRI
- `www/assets/env/sky_desert_2k.hdr` — "Syferfontein 18d Clear (Pure Sky)" by Greg Zaal / Jarod Guest, Poly Haven, CC0 (public domain).
  Source: https://polyhaven.com/a/syferfontein_18d_clear_puresky

---

# CREDITS — PBR wall materials + small props (ميدان صقر)

Source for every file: **Poly Haven** (polyhaven.com), downloaded from the official CDN (dl.polyhaven.org) at 1k resolution.
License: **CC0 1.0** on every file — public domain, no attribution required. Credited anyway, per the project rule.
License text: https://polyhaven.com/license

## Walls — tiling PBR materials (3 maps each: Diffuse + OpenGL normal + ARM)

| Material | Folder | Source page | Author | License | Tile size (real world) |
|---|---|---|---|---|---|
| Mud brick (طوب لبني) | walls/clay_block_wall/ | https://polyhaven.com/a/clay_block_wall | Poly Haven | CC0 1.0 | 2.00 × 2.00 m |
| Mud render / plaster (محارة) | walls/clay_plaster/ | https://polyhaven.com/a/clay_plaster | Poly Haven | CC0 1.0 | 2.00 × 2.00 m |
| Cement / concrete (أسمنت) | walls/concrete_wall_007/ | https://polyhaven.com/a/concrete_wall_007 | Poly Haven | CC0 1.0 | 2.16 × 2.16 m |

ARM map channels: R = ambient occlusion, G = roughness, B = metalness.

## Props — glTF 2.0, PBR, 1k textures, each in its own self-contained folder

| Prop | Folder | Source page | Author | License | Triangles | Real size |
|---|---|---|---|---|---|---|
| Clay storage jar | props/ceramic_pot/ | https://polyhaven.com/a/ceramic_pot | Poly Haven | CC0 1.0 | 3,592 | 65 × 50 × 37 cm |
| Small clay pot | props/planter_pot_clay/ | https://polyhaven.com/a/planter_pot_clay | Poly Haven | CC0 1.0 | 3,080 | 27 × 26 × 22 cm |
| Red painted steel drum, worn, with a hazard sticker | props/barrel_01/ | https://polyhaven.com/a/Barrel_01 | Poly Haven | CC0 1.0 | 2,682 | 56 cm Ø × 88 cm |
| Blue plastic barrel (plastic, not steel) | props/barrel_02/ | https://polyhaven.com/a/Barrel_02 | Poly Haven | CC0 1.0 | 2,688 | 49 cm Ø × 88 cm |
| Blue painted steel drum | props/barrel_03/ | https://polyhaven.com/a/barrel_03 | Poly Haven | CC0 1.0 | 1,473 | 63 cm Ø × 93 cm |
| Old tyre | props/old_tyre/ | https://polyhaven.com/a/old_tyre | Poly Haven | CC0 1.0 | 2,880 | 60 cm Ø × 16.5 cm |
| Cement / sand sack | props/cement_bag/ | https://polyhaven.com/a/cement_bag | Poly Haven | CC0 1.0 | 844 | 46 × 70 × 18 cm |

Total: 7 props, 17,239 triangles.

## Modifications

1. **JPEG re-encode, no resampling.** Every texture was re-encoded from the official 1k JPEG:
   diffuse and ARM at quality 82 (4:2:0), normal maps at quality 92 (4:4:4) to avoid banding.
   Resolution, framing and colour are untouched. Checked against the originals on a 100 % crop:
   indistinguishable. The set went from 18.9 MB to 6.1 MB.
2. **cement_bag diffuse rebuilt without the printed branding** (props/cement_bag/textures/cement_bag_diff_1k.jpg).
   The original sack carries a manufacturer's logo and product text. It was replaced with a plain sack
   surface: a warm kraft base colour, the original's low-frequency crease and fold shading, and a fine
   procedural weave. **The normal and ARM maps are the original untouched ones**, so the surface detail
   (wrinkles, sheen, roughness) is still the real photographed material.
   Reason: the game is a first-party app and carries no third-party branding.
   Untouched original available on request.

File names and glTF-internal paths are unchanged, so every prop folder loads as-is.
