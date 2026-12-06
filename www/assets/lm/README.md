# معالم الميدان — Landmark structures

٦ مجسمات GLB للمعالم، تُحمَّل كموديل واحد لكل معلم وتُوزَّع في الماب.

## Conventions
- Units: metres, real-world scale (do not rescale).
- Up: `+Y`. Forward: `-Z`. Origin: base centre, `y = 0` = ground plane.
- Materials: `lm_*` (concrete, plaster, metal, rust, wood, paint, dark, glass, green, red, stripe).
- Textures are embedded in the GLB (base color only, tile 2.0 m). No skinning, no animation.
- Names are ASCII lowercase (`lm_water_tower` ...).

## Files
| file | height | footprint (m) | tris | KB |
| --- | --- | --- | --- | --- |
| lm_water_tower.glb | 12.2 | 5.40 x 5.40 | 1360 | 114 |
| lm_minaret.glb | 20.5 | 3.50 x 3.50 | 1438 | 122 |
| lm_comm_mast.glb | 30.3 | 3.80 x 3.80 | 1992 | 148 |
| lm_ruin_house.glb | 7.0 | 10.93 x 8.47 | 1644 | 142 |
| lm_fuel_station.glb | 6.0 | 16.62 x 12.00 | 1512 | 160 |
| lm_checkpoint.glb | 5.9 | 12.40 x 5.50 | 2584 | 236 |

`landmarks_manifest.json` carries per-file bytes, triangles, vertices, embedded image count, bbox, height and footprint.
