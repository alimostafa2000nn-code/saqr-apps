# Weapon add-on set — ميدان صقر

Seven GLBs plus `attach_manifest.json`. Nothing here changes the M416, the character or any merged asset: the set is additive.

## Contents
| file | part | tris | size |
|---|---|---|---|
| wpn_pistol_std.glb | service pistol | 2464 | 171.2 KB |
| wpn_pistol_std_mag.glb | pistol magazine (separate mesh, for the reload drop) | 484 | 25.2 KB |
| wpn_knife_cbt.glb | combat knife + sheath (two nodes in one file) | 1436 | 103.7 KB |
| wpn_scope_reddot.glb | red dot sight | 688 | 49.5 KB |
| wpn_scope_4x.glb | 4x scope | 1304 | 63.5 KB |
| wpn_mag_m416_std.glb | M416 30-round magazine | 572 | 16.5 KB |
| wpn_mag_m416_ext.glb | M416 40-round magazine | 1276 | 62.7 KB |

Total 8224 tris, 492 KB.

## Conventions
Metres, 1:1 real size. +Y up, -Z forward (muzzle). Unskinned. Attributes POSITION, NORMAL, TEXCOORD_0, TANGENT. No embedded textures; the six material names are the ones already used by the rifle set (`polymer_black`, `steel_blued`, `grip_rubber`, `steel_polished`, `wood_walnut_dark`, `polymer_tan`). UVs are box-mapped at 0.15 m tile.

## Socket
Everything attaches to the `hand_r` bone as a child group:

    local position [-0.06, 0, 0]
    local rotation euler XYZ [0, 3.14159, 0]
    local scale 1.0

One socket for the pistol, the knife and the rifle with mounts on it. Verified by render on the real `char_saqr_base.glb` rig in `idle` t=0.5, `melee_knife` t=0.30 and `aim` t=0.55. Do not stack another correction on top.

## Mount points
- Scopes: child of `wpn_m416_mesh`. Red dot `[0, 0.041, -0.050]`, 4x `[0, 0.041, -0.075]`, no rotation, scale 1. Origin of both scope files is the underside of the mount foot, so mounting is position only.
- M416 magazines: child of `wpn_m416_mesh`, `[0, -0.039, -0.030]`, no rotation. Both mags share the pivot at the magwell mouth, so one reload animation serves both.
- Pistol magazine: child of `wpn_pistol_std`, `[0, -0.039, 0.030]`. Origin at the magazine mouth, so the drop is a straight -Y translation.
- Knife sheath: second node inside the knife GLB at `[0, 0, -0.012]`. Hide it while the knife is drawn; show it alone as the belt prop.

Full per-file numbers, bounding boxes and material lists are in `attach_manifest.json`.
