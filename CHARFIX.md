# texture fix for char_saqr_base.glb

The GLB shipped with `images[].uri` pointing at sibling PNGs that were never copied next to it, so three.js 404'd all 19 of them (one console warning per image, 19 total) and every material fell back to a flat `baseColorFactor`.

`pipeline/embed_tex.py` re-packs the PNGs into the GLB binary chunk (`images[].bufferView` + `mimeType: image/png`, no external `uri`), so the file is self-contained.

| file | before | after |
|---|---|---|
| `char_saqr_base.glb` | 475,888 B, 19 missing textures | 855,264 B, 0 missing |
| `char_saqr_base_anims.glb` (18 clips) | 901,872 B, 19 missing textures | 1,281,276 B, 0 missing |

Texture budget: normal maps 128 px, base colour + ORM 256 px (mobile, gameplay distance).

## Base colour and the runtime tint

`character.js` applies the `variants.json` hex as `material.color`, i.e. a multiply over the base colour texture. To keep that multiply honest:

* `shemagh`, `jacket`, `pants` base maps are neutralised (each channel divided by its mean, detail kept) so `hex x map ~= hex`. Otherwise the baked olive/khaki would multiply with the variant hex and come out nearly black.
* `skin`, `face`, `cotton`, `leather_black` are not in `TINT_KEYS`, so their base maps are embedded with their real colours. Before this fix those materials had no texture and rendered pure white.

## verify

`three@0.187.0` + `GLTFLoader` in headless Chrome, served over http, counting 404s and console warnings:

* before: 19 failed `*.png` requests, 38 texture-related console events, `textureSlots: 0`
* after: 0 failed png requests, 0 texture-related console events, `textureSlots: 28`
