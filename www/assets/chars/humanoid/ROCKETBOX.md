# Humanoid character — Microsoft Rocketbox Military_Male_01

## Source and licence
Microsoft Rocketbox avatar library, `Assets/Avatars/Professions/Military_Male_01`
from `github.com/microsoft/Microsoft-Rocketbox` (repo licence MIT; the avatar
library is published for free reuse). Nothing here comes from a commercial game.

Files used: `Export/Military_Male_01.fbx` and the matching `Textures/*.tga`.
Both were converted locally; the originals are not committed.

## What is in this folder
| file | what |
| --- | --- |
| `char_rocketbox.glb` | the character, skinned to the game's 22-bone rig, no clips |
| `char_rocketbox_anims.glb` | same file with the game's 18 clips merged in (drop-in replacement for `char_saqr_base_anims.glb`) |
| `tex/` | 4 colour maps (JPEG 1024) + 4 normal maps (PNG 512), 1.8 MB total |

## How it was built
1. FBX imported in Blender 4.5, the A-pose arms rotated to a T-pose (43.93° per
   side about the shoulder joint), deform baked with the depsgraph.
2. Mesh exported to numpy: 7,905 verts / 15,387 tris, de-indexed to 10,739
   verts by UV corner, converted to glTF axes and scaled to 1.80 m with the
   feet at y=0.
3. Skinned to the game's frozen 22-bone rig (`cbody4.skeleton4`) with the same
   distance weighting the previous character used, then written with the same
   GLB exporter, so the 18 existing clips bind unchanged.

Skeleton: unchanged, 22 joints, same names, same order, same bind.

Materials: `body`, `head`, `helmet`, `equipment`, `knife`. Tri counts 5,458 /
3,532 / 1,386 / 4,347 / 664.

## Materials
`mil_body`, `mil_head`, `mil_helmet`, `mil_equip`, `mil_knife`, plus the face cover
`mil_mask` (dark olive wrap over the whole face) and `mil_goggles` (dark band over
the eyes, sits on the helmet). The `mil_` prefix is deliberate: the engine paints
materials by name from variants.json and its fallback table, and the old names
(`body`, `head`, `helmet`) collided with it.

Colours in a GLB are LINEAR: flat colours here are converted sRGB to linear before
being written, or they come out several stops too light.

## Textures
512 colour JPEG + 256 normal PNG, 788 KB total. At 740x360 the character is about
200 px tall, so 1024 was ~5 texels per screen pixel and bought nothing.

The colour maps come in three sets, one per uniform family:

| folder | what | used by |
| --- | --- | --- |
| `tex/` (top level) | desert tan | the base model, variants 01-05, and 16-20 through their dark factor |
| `tex/olive/` | green | variants 06-10 |
| `tex/urban/` | the source UCP grey-green, untouched | variants 11-15, and 16-20 |

The top level is desert on purpose: it is what the base model uses, and the base
model is what the engine clones when a variant has not finished loading. The
fallback soldier therefore reads desert too, not grey.

The source art is UCP, a grey-green digital pattern. A warm `baseColorFactor`
cannot turn grey into tan — a multiply only darkens and tints what is already
there, and multiplying neutral grey by sand gives warm grey. So the desert and
olive sets are the source luminance re-mapped onto a sand and an olive gradient,
which keeps the camo pattern and changes its colour. The four normal maps are
shared by all sets.

The one thing to keep: a material's base colour must point at a `_base.jpg` and
its normal at a `_n.png`. They were checked by walking
`baseColorTexture.index` -> `textures[i].source` -> `images[i].uri` on all 20
files, and by sampling each map at the mesh's own UVs.

## Status
The mesh loads in the game at 1.80 m, feet on the ground, and plays all 18
clips. Open issue: in the standing `aim` stance the arms come up too high and
the hands sit at the face instead of at the shoulder — the clip was authored for
the previous, shorter-armed mesh. Weighting on the arm chain is the first thing
to check.

## 20 variants on this body
`variants/char_01.glb` … `variants/char_20.glb`, plus `variants/variants.json`.

Each is the same body and rig. 01-05 and 06-10 carry their colour in their
texture set with a neutral factor; 11-15 are the untouched grey; 16-20 are the
grey set multiplied down to charcoal:

| family | ids | colour | body / helmet / carrier `baseColorFactor` |
| --- | --- | --- | --- |
| desert | 01-05 | sand, from `tex/` | 1, 1, 1 |
| olive | 06-10 | green, from `tex/olive/` | 1, 1, 1 |
| urban | 11-15 | grey, from `tex/urban/` | 1 / 0.98 / 0.98 |
| black | 16-20 | charcoal, `tex/urban/` x 0.4 | 0.40 / 0.38 / 0.36 |

Team colour is baked per variant in the `mil_team` band across the carrier:
01-10 blue `#1F6FE0`, 11-20 red `#D03028`.

Drop-in: copy `variants/variants.json` over `www/assets/chars/variants.json`. That is
the whole step — nothing is copied into `www/assets/chars/` and the old
`char_01..20.glb` files are never read again.

`variants.json` names its files with the folder in them
(`humanoid/variants/char_01.glb`), because `character.js` resolves them against
`assets/chars/`. The GLBs point at their textures as `../tex/…`, so they resolve to
`www/assets/chars/humanoid/tex/` from where they sit. Do not flatten either path:
if a variant ever lands in `assets/chars/` again it will be the old avatar with
near-zero albedo, which is what the game drew for a day.

The engine also has to leave these materials alone. `paintVariant` in
`src/modules/character.js` paints every material it recognises and falls back to
`#9A9A82` for anything it does not, so it must skip names starting with `mil_`
the way it already skips `skin` and `face`. Without that skip all 20 variants come
out the same olive with a grey team band.
