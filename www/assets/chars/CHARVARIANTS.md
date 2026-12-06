# Character variants — 20 skinned GLBs

Branch: `assets-variants`. Files under `www/assets/chars/`.

## What is here

| file | what it is |
| --- | --- |
| `char_01.glb` … `char_20.glb` | 20 standalone character variants, each a full skinned mesh with its own baked colours |
| `tex/` | shared texture set used by all 20 (base / normal / ORM per garment) |
| `variants.json` | the table: id, file, team, height, build, headwear, beard, gear, family, colours |

Animation clips are **not** in these files. They stay in `char_saqr_base_anims.glb` (18 clips) as approved; the clips are bound to the same 22 joint names, so any variant plays them as-is.

## Skeleton — unchanged

22 joints, same names, same order, same local translations, same inverse bind matrices as `char_saqr_base.glb`:

`hips, spine, spine1, chest, neck, head, shoulder_l, upperarm_l, forearm_l, hand_l, thigh_l, shin_l, foot_l, toe_l, shoulder_r, upperarm_r, forearm_r, hand_r, thigh_r, shin_r, foot_r, toe_r`

No bone was added. `hand_r` is still the weapon grip.

## Materials — identical names on every variant

Every variant has the same material names; only the baked `baseColorFactor` differs. Tris for `char_01` (the others are 19.2k–20.7k depending on gear):

| material | tris | what it is |
| --- | --- | --- |
| skin | 10034 | body |
| face | 3530 | head skin + painted face |
| white | 160 | eye whites |
| iris | 84 | iris |
| pupil | 20 | pupil |
| shirt | 899 | under-shirt |
| jacket | 1651 | jacket + sleeves |
| pants | 1023 | trousers + thigh pockets |
| boots | 759 | boots |
| gloves | 620 | gloves (palm, 4 fingers, thumb, knuckle, cuff) |
| cap | 311 | cap + brim |
| team | 340 | team colour: chest band, cap band, armband, shoulder patch |
| beard | 318 | beard (jaw + chin) |
| vest | 276 | plate carrier |
| strap | 272 | shoulder straps, waist strap, pouch closures |
| pouch | 84 | pouches |
| buckle | 60 | buckles + goggles |

Variants with `headwear: hair` drop the `cap` primitive; variants with `gear: backpack/satchel/belt` swap `vest`/`pouch` for `pack`/`satchel` primitives. Materials that a variant does not use are simply absent — nothing is renamed.

## Colour space

glTF `baseColorFactor` is **linear**. The hex values in `variants.json` are sRGB and were converted before being written into the GLB, so a viewer that respects glTF shows the hex as written. If you re-tint at runtime (`material.color = new THREE.Color(hex)`), that is correct as-is: three.js converts sRGB hex to linear itself.

## Team colour

`team` is baked per variant: `char_01`–`char_10` blue `#1F6FE0`, `char_11`–`char_20` red `#D03028`. The band is a closed ring of even width around the chest plus a band round the cap, the armband and the shoulder patch, so it reads at 740×360 and on a dark ground.

## Spread across the 20

Four colour families (desert, tan, urban, black), five head/beard/gear combinations per family, heights 1.72–1.88 m, builds slim/regular/heavy. Headwear: cap, hair, ghutra (with or without litham). Beard: short, full, goatee, none. Gear: vest, backpack, satchel, belt.

## Known limitation

The head is the weak part: the beard sits as a band around the jaw and neck and the cap brim can read as a bar from the side. Silhouette and clothing are correct; the face is not yet a soldier's face. This applies to all 20 equally.
