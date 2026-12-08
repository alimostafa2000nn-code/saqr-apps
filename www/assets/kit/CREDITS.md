# Arena kit - credits and licences

All files in this folder come from one pack. Everything below was read from the
source page, not from memory.

## Source

- Pack: **Warehouse Asset Pack**
- Author: **Oxygen3D** (itch.io account `oxygen3d`)
- Page: https://oxygen3d.itch.io/warehouse-asset-pack
- Licence: **CC0 1.0 Universal** (public domain dedication) - stated on the page and
  in the download listing: https://creativecommons.org/publicdomain/zero/1.0/
- Original download contained: `.blend`, `.fbx`, `.obj` + one 2K texture set
  (basecolor / metalness / normal / roughness). Downloaded 2026-12-08, archive 13.4 MB.

## What is in this folder

| File | What it is |
| --- | --- |
| `warehouse_kit.glb` | all 32 pieces of the pack in one glTF binary, one shared 2K PBR material |
| `warehouse_kit_manifest.json` | every piece: name, real size in metres, triangle count, bounds |

The GLB was converted from the pack's OBJ on 2026-12-08 because three.js cannot
load OBJ+MTL without a converter. Conversion notes:

- one material kept for the whole pack (the atlas is the same for all pieces), plus a
  second plain material for the lamp's bulb part;
- basecolor and normal converted from PNG to JPEG (2K, unchanged pixels other than
  JPEG compression); metalness + roughness packed into one glTF metallicRoughness
  texture (G = roughness, B = metalness, R = 1);
- UV origin flipped to glTF convention (v' = 1 - v);
- every node keeps the name it had in the source file (`SM_Wall_Type_1_001`, ...) so
  code can pick pieces by name;
- double-sided materials on, because four of the wall types are single-sided planes
  with zero thickness in the source.

## Pieces

| Node | Size (W x H x D) | Triangles |
| --- | --- | --- |
| `SM_Slate_001` | 3.10 x 3.10 x 3.00 m | 56 |
| `SM_Roof_001` | 3.00 x 0.15 x 7.00 m | 10 |
| `SM_Fence_Type_1_001` | 0.06 x 0.80 x 3.00 m | 320 |
| `SM_Wheel_Chock_001` | 0.20 x 0.08 x 2.00 m | 338 |
| `SM_Pallet_001` | 1.40 x 0.15 x 2.00 m | 240 |
| `SM_Box_001` | 0.45 x 0.40 x 0.65 m | 68 |
| `SM_Wrap_Dispenser_Type_1_001` | 0.12 x 0.89 x 1.46 m | 32 |
| `SM_Fortan_001` | 0.16 x 0.15 x 0.30 m | 12 |
| `SM_Pump_Truck_001` | 2.32 x 0.82 x 1.03 m | 1872 |
| `SM_Clean_Wall_Type_1_001` | 0.00 x 3.00 x 3.00 m | 2 |
| `SM_Wall_Type_1_001` | 0.33 x 3.00 x 3.00 m | 22 |
| `SM_Wall_Type_2_001` | 0.48 x 3.00 x 3.00 m | 42 |
| `SM_Floor_Type_1_001` | 3.00 x 0.00 x 3.00 m | 2 |
| `SM_Floor_Type_2_001` | 3.00 x 0.38 x 3.00 m | 10 |
| `SM_Floor_Type_3_001` | 3.00 x 0.38 x 3.00 m | 6 |
| `SM_Wall_Type_3_001` | 0.50 x 3.00 x 3.00 m | 74 |
| `SM_Wall_Type_4_001` | 0.50 x 3.00 x 3.00 m | 139 |
| `SM_Gate_Wall_001` | 0.38 x 4.38 x 6.00 m | 218 |
| `SM_Clean_Wall_Type_2_001` | 0.00 x 2.00 x 3.00 m | 2 |
| `SM_Clean_Wall_Type_3_001` | 0.00 x 3.00 x 2.00 m | 2 |
| `SM_Clean_Wall_Type_4_001` | 0.00 x 3.00 x 3.00 m | 1 |
| `SM_Gate_001` | 0.13 x 3.36 x 4.27 m | 316 |
| `SM_Rack_001` | 0.73 x 2.00 x 2.53 m | 236 |
| `SM_Lattice_Floor_001` | 3.00 x 0.15 x 3.00 m | 416 |
| `SM_Barrel_001` | 0.85 x 1.20 x 0.85 m | 572 |
| `SM_Ladder_001` | 4.50 x 3.23 x 2.50 m | 132 |
| `SM_Lamp_001` | 0.76 x 4.00 x 0.76 m | 346 |
| `SM_Window_001` | 0.19 x 2.50 x 6.00 m | 52 |
| `SM_Beam_Type_1_001` | 0.30 x 3.00 x 0.50 m | 64 |
| `SM_Beam_Type_2_001` | 0.30 x 3.00 x 0.75 m | 34 |
| `SM_Wrap_Dispenser_Type_2_001` | 0.12 x 1.29 x 1.46 m | 40 |
| `SM_Fence_Type_2_001` | 0.06 x 0.80 x 1.50 m | 320 |

Nothing in this folder was modified in shape. No piece was merged, decimated or
re-textured.
