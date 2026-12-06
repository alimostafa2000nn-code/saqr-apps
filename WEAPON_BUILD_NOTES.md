# Weapon build notes

## Done this round: M416 (`wpn_m416_built.glb`)

Rebuilt procedurally in `pipeline/m416.py` (also mirrored on `assets-character`).
Frame follows `wpn_manifest.json` exactly: origin at grip/receiver, forward `-Z`,
up `+Y`, metres, 1:1. Grip and support points are read from the manifest, not guessed:

- `grip_point [0, -0.07, -0.03]`, `grip_axis [0.1763, 0.9795, 0.0979]`, `grip_normal [-1, 0, 0]`
- `support_point [0, 0.03, -0.31]`, `muzzle_point [0, 0.002, -0.47]`

Shape work, per the brief:

1. Every body is a chamfered box (24 verts / 26 faces, 1.6-2.2 mm chamfer). No hard 90 deg corners.
2. Handguard: six chamfered slats with 4.5 mm gaps, so the vents are real geometry.
3. Barrel: tapered cylinder 12 mm at the base to 7.2 mm at the muzzle, plus a wider conical flash hider (13.5 mm).
4. Magazine: eight chamfered segments swept on a 30 deg arc (STANAG).
5. Stock: open frame, buffer tube, 18 mm buttplate, small cheek rest.
6. Pistol grip: raked 15 deg back, tapered.
7. Top rail: 18 teeth.
8. Two-tone: dark polymer body (`poly`), lighter sand handguard (`hg`), steel barrel (`steel`).

Plus rear sight, front sight post, charging handle (left), ejection port.

**Counts:** 2328 tris, 1268 verts, 3 materials, 0 skins.

## Export without a skin

Weapons are not skinned. `cglb2.export_multi` always writes a 22-joint skin, so the
build runs `strip_skin(path)` afterwards (`m416.py`): it loads the GLB JSON, drops
`skins`, drops `skin` from every node, drops `JOINTS_0` / `WEIGHTS_0` from every
primitive, and rewrites the container. Verify with:

```python
import json, struct
b = open('wpn_m416_built.glb', 'rb').read()
ln = struct.unpack('<I', b[12:16])[0]
J = json.loads(b[20:20 + ln])
assert not J.get('skins'), J.get('skins')
```

## Still to do

The other 33 weapons in `build_all.py` are still boxes. Priority order from the brief:
AKM, M762, UMP45, AWM, Kar98k, S686, M249, then the rest.

`pipeline/akm.py` is a first pass on the AKM (chamfered bodies, wooden handguard /
stock / grip, 34 deg curved 7.62 magazine, gas block, front sight tower). 1048 tris,
unskinned export works. It has not been reviewed against the brief yet.

Shared helpers to reuse: `m416.B` (mesh accumulator with per-face material tags),
`m416.chamfer_box`, `m416.cyl`, `m416.strip_skin`, `m416.shot` (3-view preview).

## Related branches

- `assets-character`: character rebuild, viewmodel arms (`viewmodel7.py`), `pipeline/`.
- `assets-weapons`: this file, `wpn_manifest.json`, `vmsrc.tgz`, and the built GLBs.
