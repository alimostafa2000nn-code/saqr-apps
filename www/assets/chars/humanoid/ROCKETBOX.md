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

## Status
The mesh loads in the game at 1.80 m, feet on the ground, and plays all 18
clips. Open issue: in the standing `aim` stance the arms come up too high and
the hands sit at the face instead of at the shoulder — the clip was authored for
the previous, shorter-armed mesh. Weighting on the arm chain is the first thing
to check.
