"""Builds the optic (scope) models for Meidan Saqr.

Authored in millimetres, exported in metres.  +Y up, -Z forward (muzzle),
origin = rail-mount interface (rail top surface, centred).
"""
import math
import os

import numpy as np

import gltfkit as gk
from gltfkit import box, lathe, rot, xform

# ------------------------------------------------------------------ materials
# PBR metallic-roughness, solid colours only.  No textures, no emissive,
# no baked lighting, no vertex colours.
MAT = {
    "mat_scope_body_anodized_black": dict(
        baseColorFactor=[0.078, 0.081, 0.088, 1.0], metallicFactor=0.30, roughnessFactor=0.55),
    "mat_scope_ring_hardcoat_black": dict(
        baseColorFactor=[0.064, 0.066, 0.072, 1.0], metallicFactor=0.38, roughnessFactor=0.44),
    "mat_turret_cap_black_polymer": dict(
        baseColorFactor=[0.098, 0.100, 0.107, 1.0], metallicFactor=0.0, roughnessFactor=0.70),
    "mat_mag_ring_knurled_rubber": dict(
        baseColorFactor=[0.050, 0.051, 0.055, 1.0], metallicFactor=0.0, roughnessFactor=0.93),
    "mat_lens_objective_coated_blue": dict(
        baseColorFactor=[0.018, 0.052, 0.090, 1.0], metallicFactor=0.0, roughnessFactor=0.07),
    "mat_lens_ocular_coated_violet": dict(
        baseColorFactor=[0.040, 0.030, 0.075, 1.0], metallicFactor=0.0, roughnessFactor=0.09),
    "mat_lens_holographic_glass": dict(
        baseColorFactor=[0.020, 0.040, 0.055, 1.0], metallicFactor=0.0, roughnessFactor=0.06),
    "mat_rail_clamp_blued_steel": dict(
        baseColorFactor=[0.105, 0.110, 0.125, 1.0], metallicFactor=0.62, roughnessFactor=0.34),
    "mat_rubber_armor_black": dict(
        baseColorFactor=[0.045, 0.046, 0.049, 1.0], metallicFactor=0.0, roughnessFactor=0.95),
}

TUBE_R = 15.0        # 30 mm main tube
AXIS_Y = 34.0        # bore/optic centre height above the rail (1.34 in)
RAIL_W = 21.2        # Picatinny top width


# --------------------------------------------------------------- rifle scopes
def build_rifle_scope(mag, length, r_obj, r_ocu, side_focus=False, seg=12):
    parts = []
    zr, zf = length / 2.0, -length / 2.0
    ay = AXIS_Y

    prof = [
        (r_ocu - 4.5, zr),
        (r_ocu, zr),
        (r_ocu, zr - 38.0),
        (r_ocu - 2.5, zr - 43.0),
        (r_ocu - 0.5, zr - 45.0),
        (r_ocu + 1.2, zr - 50.0),
        (r_ocu + 1.2, zr - 62.0),
        (TUBE_R + 0.8, zr - 68.0),
        (TUBE_R, zr - 73.0),
        (TUBE_R, zf + 58.0),
        (r_obj - 5.0, zf + 30.0),
        (r_obj, zf + 16.0),
        (r_obj, zf + 2.0),
        (r_obj - 5.0, zf),
    ]
    parts.append(xform(lathe(prof, seg=seg, mat="mat_scope_body_anodized_black",
                             name="tube", close_start=True, close_end=True),
                       t=(0.0, ay, 0.0)))

    # eyepiece + objective glass
    parts.append(xform(lathe([(r_ocu - 4.5, zr + 0.2), (r_ocu - 4.5, zr - 1.6)], seg=10,
                             mat="mat_lens_ocular_coated_violet", name="lens_ocular",
                             close_start=False), t=(0.0, ay, 0.0)))
    parts.append(xform(lathe([(r_obj - 4.5, zf - 0.2), (r_obj - 4.5, zf + 1.6)], seg=10,
                             mat="mat_lens_objective_coated_blue", name="lens_objective",
                             close_start=False), t=(0.0, ay, 0.0)))

    # magnification ring grip (rubber) sitting on the ring groove
    parts.append(xform(lathe([(r_ocu + 1.9, zr - 50.5), (r_ocu + 1.9, zr - 61.5)], seg=seg,
                             mat="mat_mag_ring_knurled_rubber", name="mag_ring_grip"),
                       t=(0.0, ay, 0.0)))
    # throw lever
    parts.append(box((9.0, 7.0, 9.0), (0.0, ay + r_ocu + 3.0, zr - 56.0),
                     mat="mat_turret_cap_black_polymer", name="throw_lever"))

    # turrets
    z_t = zr - (108.0 if length >= 280 else 92.0)
    tprof = [(7.0, 0.0), (7.0, 9.0), (5.5, 12.5)]
    elev = lathe(tprof, seg=8, mat="mat_turret_cap_black_polymer", name="turret_elevation")
    xform(elev, R=rot("x", -90.0), t=(0.0, ay + TUBE_R - 3.0, z_t))
    parts.append(elev)
    wind = lathe(tprof, seg=8, mat="mat_turret_cap_black_polymer", name="turret_windage")
    xform(wind, R=rot("y", 90.0), t=(TUBE_R - 3.0, ay, z_t))
    parts.append(wind)
    if side_focus:
        sf = lathe([(11.0, 0.0), (11.0, 9.0), (9.5, 10.5)], seg=8,
                   mat="mat_turret_cap_black_polymer", name="turret_side_focus")
        xform(sf, R=rot("y", -90.0), t=(-(TUBE_R - 3.0), ay, zf + 92.0))
        parts.append(sf)

    # two-piece mount: base plate + two clamp rings
    r_ring = TUBE_R + 5.0
    base_h = ay - r_ring
    z_a = zf + 62.0
    z_b = zr - 104.0
    if z_b - z_a < 60.0:                     # compact scopes: single-piece cantilever
        z_a, z_b = zf + 48.0, zf + 108.0
    base_len = (z_b - z_a) + 26.0
    parts.append(box((RAIL_W, base_h, base_len), (0.0, base_h / 2.0, (z_a + z_b) / 2.0),
                     mat="mat_rail_clamp_blued_steel", name="mount_base"))
    parts.append(box((RAIL_W - 3.0, 6.0, base_len - 16.0),
                     (0.0, base_h + 3.0, (z_a + z_b) / 2.0),
                     mat="mat_scope_ring_hardcoat_black", name="mount_stem"))
    for i, z in enumerate((z_a, z_b)):
        parts.append(xform(lathe([(TUBE_R + 1.0, z + 6.5), (r_ring, z + 6.5),
                                  (r_ring, z - 6.5), (TUBE_R + 1.0, z - 6.5)], seg=8,
                                 mat="mat_scope_ring_hardcoat_black", name="ring_%d" % i),
                           t=(0.0, ay, 0.0)))
        parts.append(box((RAIL_W - 2.0, 7.0, 9.0), (0.0, ay - r_ring + 3.0, z),
                         mat="mat_scope_ring_hardcoat_black", name="ring_screw_%d" % i))
    return parts


# ------------------------------------------------------------------- red dot
def build_red_dot(seg=14):
    parts = []
    ay = 33.0
    zr, zf = 33.0, -33.0
    prof = [
        (12.0, zr), (17.0, zr), (17.0, zr - 4.0), (15.5, zr - 6.5),
        (15.5, zf + 6.5), (17.0, zf + 4.0), (17.0, zf), (12.0, zf),
    ]
    parts.append(xform(lathe(prof, seg=seg, mat="mat_scope_body_anodized_black", name="body"),
                       t=(0.0, ay, 0.0)))
    parts.append(xform(lathe([(11.5, zr + 0.2), (11.5, zr - 1.4)], seg=seg,
                             mat="mat_lens_ocular_coated_violet", name="lens_rear"),
                       t=(0.0, ay, 0.0)))
    parts.append(xform(lathe([(11.5, zf - 0.2), (11.5, zf + 1.4)], seg=seg,
                             mat="mat_lens_objective_coated_blue", name="lens_front"),
                       t=(0.0, ay, 0.0)))

    # integral mount: clamp block + riser
    parts.append(box((RAIL_W, 16.0, 48.0), (0.0, 8.0, 0.0),
                     mat="mat_rail_clamp_blued_steel", name="mount_clamp"))
    parts.append(box((15.0, 6.0, 34.0), (0.0, 16.0, 0.0),
                     mat="mat_scope_ring_hardcoat_black", name="mount_riser"))

    for sx, tag in ((-1, "clamp_bolt_left"), (1, "clamp_bolt_right")):
        b = lathe([(3.0, 0.0), (3.0, 2.0)], seg=8, mat="mat_rail_clamp_blued_steel", name=tag)
        xform(b, R=rot("y", sx * 90.0), t=(sx * (RAIL_W / 2.0), 6.0, 0.0))
        parts.append(b)

    tprof = [(6.0, 0.0), (6.0, 6.0), (5.0, 7.2), (5.0, 9.0)]
    elev = lathe(tprof, seg=8, mat="mat_turret_cap_black_polymer", name="turret_elevation")
    xform(elev, R=rot("x", -90.0), t=(0.0, ay + 15.5, -4.0))
    parts.append(elev)
    wind = lathe(tprof, seg=8, mat="mat_turret_cap_black_polymer", name="turret_windage")
    xform(wind, R=rot("y", 90.0), t=(15.5, ay, -4.0))
    parts.append(wind)
    bat = lathe([(7.5, 0.0), (7.5, 5.0)], seg=10, mat="mat_turret_cap_black_polymer",
                name="battery_cap")
    xform(bat, R=rot("y", -90.0), t=(-15.5, ay, -4.0))
    parts.append(bat)
    return parts


# --------------------------------------------------------------- holographic
def build_holo():
    """EOTech-style holographic sight: open hood tunnel, glass inside, rear controls."""
    parts = []
    # mount clamp (Picatinny, 21.2 mm top)
    parts.append(box((RAIL_W + 9.0, 13.0, 96.0), (0.0, 6.5, 0.0),
                     mat="mat_rail_clamp_blued_steel", name="mount_clamp"))
    for sx, tag in ((-1, "clamp_bolt_left"), (1, "clamp_bolt_right")):
        b = lathe([(3.2, 0.0), (3.2, 2.2)], seg=8, mat="mat_rail_clamp_blued_steel", name=tag)
        xform(b, R=rot("y", sx * 90.0), t=(sx * (RAIL_W / 2.0 + 4.5), 6.5, 0.0))
        parts.append(b)

    # one-piece body casting, same width as the hood
    parts.append(box((55.0, 29.0, 96.0), (0.0, 27.5, 0.0),
                     mat="mat_scope_body_anodized_black", name="body"))

    # hood: rectangular tunnel, open front and back
    oz0, oz1 = -48.0, -6.0
    oy0, oy1 = 47.0, 76.0            # opening
    ozc, oyc = (oz0 + oz1) / 2.0, (oy0 + oy1) / 2.0
    olen = oz1 - oz0
    parts.append(box((55.0, 6.0, olen), (0.0, oy1 + 3.0, ozc),
                     mat="mat_scope_body_anodized_black", name="hood_top"))
    parts.append(box((55.0, 8.0, olen), (0.0, oy0 - 3.0, ozc),
                     mat="mat_scope_body_anodized_black", name="hood_bottom"))
    for sx, tag in ((-1, "hood_left"), (1, "hood_right")):
        parts.append(box((7.0, oy1 - oy0, olen), (sx * 24.0, oyc, ozc),
                         mat="mat_scope_body_anodized_black", name=tag))
    for sx, tag in ((-1, "hood_armour_left"), (1, "hood_armour_right")):
        parts.append(box((2.0, 18.0, 14.0), (sx * 27.0, oyc, ozc),
                         mat="mat_rubber_armor_black", name=tag))

    # holographic combiner glass, inset from the frame, tilted 8 deg
    gz = ozc + 2.0
    glass = box((34.0, 24.0, 1.8), (0.0, oyc, gz),
                mat="mat_lens_holographic_glass", name="holographic_glass")
    gk.rot_about(glass, rot("x", -8.0), (0.0, oyc, gz))
    parts.append(glass)

    # rear control housing + buttons
    parts.append(box((40.0, 18.0, 18.0), (0.0, 28.0, 44.0),
                     mat="mat_scope_body_anodized_black", name="control_housing"))
    parts.append(box((11.0, 7.0, 6.0), (-9.0, 37.5, 42.0),
                     mat="mat_turret_cap_black_polymer", name="button_down"))
    parts.append(box((11.0, 7.0, 6.0), (9.0, 37.5, 42.0),
                     mat="mat_turret_cap_black_polymer", name="button_up"))
    bat = lathe([(8.0, 0.0), (8.0, 5.5)], seg=10, mat="mat_turret_cap_black_polymer",
                name="battery_cap")
    xform(bat, R=rot("y", -90.0), t=(-23.0, 26.0, 18.0))
    parts.append(bat)
    for sx, tag in ((-1, "screw_windage"), (1, "screw_elevation")):
        sc = lathe([(4.5, 0.0), (4.5, 2.5)], seg=8, mat="mat_rail_clamp_blued_steel", name=tag)
        xform(sc, R=rot("y", sx * 90.0), t=(sx * 23.0, 24.0, 4.0))
        parts.append(sc)
    return parts


# ---------------------------------------------------------------- definitions
SCOPES = [
    dict(id="scope_red_dot", build=lambda: build_red_dot(), zoom=1.0,
         label="red dot", desc="30 mm tube reflex sight, 66 mm body, integral rail clamp"),
    dict(id="scope_holo", build=lambda: build_holo(), zoom=1.0,
         label="holographic", desc="55 mm hood holographic sight, 74 mm footprint"),
    dict(id="scope_2x", build=lambda: build_rifle_scope(2.0, 212.0, 17.0, 18.0), zoom=2.0,
         label="2x", desc="compact 2x20 riflescope, 212 mm"),
    dict(id="scope_3x", build=lambda: build_rifle_scope(3.0, 240.0, 18.0, 18.5), zoom=3.0,
         label="3x", desc="3x36 riflescope, 240 mm"),
    dict(id="scope_4x", build=lambda: build_rifle_scope(4.0, 300.0, 20.0, 19.0), zoom=4.0,
         label="4x", desc="4x40 riflescope, 300 mm"),
    dict(id="scope_6x", build=lambda: build_rifle_scope(6.0, 330.0, 21.0, 20.0, True), zoom=6.0,
         label="6x", desc="6x42 riflescope with side focus, 330 mm"),
    dict(id="scope_8x", build=lambda: build_rifle_scope(8.0, 362.0, 25.0, 21.0, True), zoom=8.0,
         label="8x", desc="8x50 riflescope with side focus, 362 mm"),
]


def build_all(outdir):
    os.makedirs(outdir, exist_ok=True)
    rows = []
    for spec in SCOPES:
        parts = spec["build"]()
        tris = sum(p.tris for p in parts)
        assert tris < 800, "%s over budget: %d" % (spec["id"], tris)
        path = os.path.join(outdir, spec["id"] + ".glb")
        info = gk.export_glb(path, parts, MAT, spec["id"])
        allpos = np.vstack([p.pos for p in parts]) * 0.001
        rows.append(dict(
            id=spec["id"], file=os.path.basename(path), triangles=tris,
            zoom_factor=spec["zoom"], label=spec["label"], description=spec["desc"],
            materials=info["materials"], bytes=info["bytes"],
            bounds_m=dict(min=[round(float(v), 4) for v in allpos.min(axis=0)],
                          max=[round(float(v), 4) for v in allpos.max(axis=0)]),
        ))
        print("%-14s tris=%3d  %.1f KB" % (spec["id"], tris, info["bytes"] / 1024.0))
    return rows


if __name__ == "__main__":
    import json
    base = "/downloads/meidan_saqr_optics"
    rows = build_all(os.path.join(base, "scopes"))
    with open("/tmp/scopes_rows.json", "w") as f:
        json.dump(rows, f, indent=2)
    print("total tris", sum(r["triangles"] for r in rows))
