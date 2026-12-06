"""Weapon attachments for Meidan Saqr: suppressor, compensator, foregrip,
angled grip, extended magazine, stock.

Authored in millimetres, exported in metres.  +Y up, -Z forward (muzzle).
Origin = the part's mounting interface:
  rail items      rail top surface, centred (y = 0 sits on the rail)
  muzzle devices  thread shoulder on the bore axis
  magazine        magwell opening plane
  stock           receiver rear interface
"""
import math
import os

import numpy as np

import gltfkit as gk
from gltfkit import box, lathe, loft, rot, xform

RAIL_W = 21.2

MAT = {
    "mat_suppressor_body_cerakote_black": dict(
        baseColorFactor=[0.085, 0.086, 0.090, 1.0], metallicFactor=0.28, roughnessFactor=0.62),
    "mat_suppressor_collar_steel": dict(
        baseColorFactor=[0.115, 0.118, 0.126, 1.0], metallicFactor=0.55, roughnessFactor=0.38),
    "mat_muzzle_brake_steel_blued": dict(
        baseColorFactor=[0.100, 0.104, 0.118, 1.0], metallicFactor=0.62, roughnessFactor=0.33),
    "mat_grip_polymer_black": dict(
        baseColorFactor=[0.072, 0.073, 0.078, 1.0], metallicFactor=0.0, roughnessFactor=0.78),
    "mat_grip_rubber_overmould": dict(
        baseColorFactor=[0.048, 0.049, 0.052, 1.0], metallicFactor=0.0, roughnessFactor=0.94),
    "mat_rail_clamp_blued_steel": dict(
        baseColorFactor=[0.105, 0.110, 0.125, 1.0], metallicFactor=0.62, roughnessFactor=0.34),
    "mat_magazine_body_steel_black": dict(
        baseColorFactor=[0.080, 0.082, 0.090, 1.0], metallicFactor=0.42, roughnessFactor=0.52),
    "mat_magazine_floorplate_polymer": dict(
        baseColorFactor=[0.062, 0.063, 0.067, 1.0], metallicFactor=0.0, roughnessFactor=0.82),
    "mat_stock_polymer_black": dict(
        baseColorFactor=[0.076, 0.077, 0.082, 1.0], metallicFactor=0.0, roughnessFactor=0.74),
    "mat_buttpad_rubber": dict(
        baseColorFactor=[0.042, 0.043, 0.046, 1.0], metallicFactor=0.0, roughnessFactor=0.95),
}


def rrect(hx, hz, y, ch=7.0, cz=0.0):
    """8-point rounded rectangle in the XZ plane at height y."""
    return [
        (hx, y, cz + hz - ch), (hx - ch, y, cz + hz), (-hx + ch, y, cz + hz),
        (-hx, y, cz + hz - ch), (-hx, y, cz - hz + ch), (-hx + ch, y, cz - hz),
        (hx - ch, y, cz - hz), (hx, y, cz - hz + ch),
    ]


def build_suppressor():
    parts = []
    prof = [
        (10.5, 0.0), (20.0, 0.0), (20.0, -6.0), (17.5, -9.0),
        (17.5, -166.0), (19.5, -169.0), (19.5, -175.0), (11.0, -175.0),
    ]
    parts.append(lathe(prof, seg=14, mat="mat_suppressor_body_cerakote_black", name="can_body"))
    parts.append(lathe([(21.2, -4.0), (21.2, -18.0)], seg=14,
                       mat="mat_suppressor_collar_steel", name="rear_collar"))
    parts.append(lathe([(20.6, -158.0), (20.6, -168.0)], seg=14,
                       mat="mat_suppressor_collar_steel", name="front_collar"))
    return parts


def build_compensator():
    parts = []
    parts.append(lathe([(13.0, 0.0), (13.0, -62.0)], seg=14,
                       mat="mat_muzzle_brake_steel_blued", name="brake_core"))
    parts.append(lathe([(15.0, 2.0), (15.0, -9.0)], seg=12,
                       mat="mat_muzzle_brake_steel_blued", name="thread_collar"))
    for i, z in enumerate((-14.0, -30.0, -46.0)):
        parts.append(lathe([(16.0, z), (16.0, z - 6.0)], seg=12,
                           mat="mat_muzzle_brake_steel_blued", name="baffle_%d" % i))
    return parts


def build_foregrip():
    parts = []
    parts.append(box((RAIL_W, 15.0, 34.0), (0.0, 0.0, 0.0),
                     mat="mat_rail_clamp_blued_steel", name="rail_clamp"))
    prof = [
        (15.0, 0.0), (15.0, 7.0), (13.5, 11.0), (11.0, 19.0), (13.5, 25.0),
        (11.0, 33.0), (13.5, 39.0), (13.5, 72.0), (15.0, 78.0), (15.0, 94.0),
        (12.5, 100.0), (12.5, 105.0),
    ]
    grip = lathe(prof, seg=12, mat="mat_grip_rubber_overmould", name="grip_body")
    xform(grip, R=rot("x", 90.0), t=(0.0, -7.0, 0.0))
    parts.append(grip)
    parts.append(box((18.0, 6.0, 22.0), (0.0, -110.0, 0.0),
                     mat="mat_grip_polymer_black", name="grip_endcap"))
    return parts


def build_angled_grip():
    """Angled foregrip: 68 mm drop, 32 mm forward sweep, rubber underside pad."""
    parts = []
    parts.append(box((RAIL_W, 14.0, 44.0), (0.0, 0.0, 0.0),
                     mat="mat_rail_clamp_blued_steel", name="rail_clamp"))
    rings = [
        rrect(14.0, 17.0, -6.0, ch=6.5, cz=0.0),
        rrect(13.5, 17.0, -26.0, ch=6.5, cz=-8.0),
        rrect(12.5, 15.0, -50.0, ch=6.0, cz=-20.0),
        rrect(11.0, 11.0, -68.0, ch=5.0, cz=-32.0),
    ]
    parts.append(loft(rings, mat="mat_grip_polymer_black", name="grip_body"))
    return parts


def build_extended_mag():
    """Curved extended magazine: 34 mm wide, 230 mm long, 44 mm forward curve."""
    parts = []
    stations = [(0.0, 0.0, 0.0), (-45.0, -3.0, 3.0), (-90.0, -9.0, 7.0),
                (-135.0, -18.0, 12.0), (-180.0, -30.0, 18.0), (-226.0, -44.0, 24.0)]
    rings = []
    for i, (y, z, ang) in enumerate(stations):
        hx = 17.0 - 0.35 * i
        hz = 36.0 - 0.4 * i
        pts = rrect(hx, hz, 0.0, ch=8.0, cz=0.0)
        R = rot("x", -ang)
        ring = []
        for (x, _, zz) in pts:
            v = np.array([x, 0.0, zz]) @ R.T
            ring.append((v[0], y + v[1], z + v[2]))
        rings.append(ring)
    parts.append(loft(rings, mat="mat_magazine_body_steel_black", name="mag_body"))

    # stamped side ribs
    for i, y in enumerate((-40.0, -95.0, -150.0, -200.0)):
        z = -0.0009 * y * y - 0.06 * (-y)
        rib = box((2.2, 46.0, 5.0), (16.4, y, z), mat="mat_magazine_body_steel_black",
                  name="rib_%d" % i)
        parts.append(rib)
        parts.append(box((2.2, 46.0, 5.0), (-16.4, y, z), mat="mat_magazine_body_steel_black",
                         name="rib_l_%d" % i))

    floor = box((32.0, 8.0, 70.0), (0.0, -230.0, -45.5),
                mat="mat_magazine_floorplate_polymer", name="floorplate")
    gk.rot_about(floor, rot("x", -24.0), (0.0, -230.0, -45.5))
    parts.append(floor)
    parts.append(box((26.0, 12.0, 10.0), (0.0, -16.0, 36.0),
                     mat="mat_magazine_body_steel_black", name="mag_catch"))
    return parts


def build_stock():
    """Polymer buttstock: 262 mm, cheek riser, rubber buttpad, buffer tube."""
    parts = []
    poly = [
        (14.0, 0.0), (14.0, 55.0), (8.0, 140.0), (-2.0, 200.0), (-24.0, 246.0),
        (-74.0, 258.0), (-100.0, 244.0), (-92.0, 196.0), (-58.0, 120.0),
        (-34.0, 44.0), (-34.0, 0.0),
    ]
    parts.append(gk.extrude_poly(poly, axis="x", a0=-24.0, a1=24.0, taper=0.86,
                                 mat="mat_stock_polymer_black", name="stock_body",
                                 center=(0.0, 110.0)))
    pad = box((31.0, 56.0, 13.0), (0.0, -52.0, 254.0),
              mat="mat_buttpad_rubber", name="buttpad")
    gk.rot_about(pad, rot("x", 8.0), (0.0, -52.0, 254.0))
    parts.append(pad)
    parts.append(box((27.0, 13.0, 96.0), (0.0, 8.0, 118.0),
                     mat="mat_stock_polymer_black", name="cheek_riser"))
    parts.append(lathe([(14.0, -8.0), (14.0, 30.0)], seg=10,
                       mat="mat_stock_polymer_black", name="buffer_tube"))
    return parts


ATTACHMENTS = [
    dict(id="att_suppressor", build=build_suppressor, interface="muzzle_thread",
         desc="38 mm x 175 mm suppressor, 5/8-24 thread shoulder at origin"),
    dict(id="att_compensator", build=build_compensator, interface="muzzle_thread",
         desc="3-baffle muzzle brake, 62 mm, thread shoulder at origin"),
    dict(id="att_foregrip", build=build_foregrip, interface="rail",
         desc="vertical foregrip, 105 mm drop, Picatinny clamp at origin"),
    dict(id="att_angled_grip", build=build_angled_grip, interface="rail",
         desc="angled foregrip, 60 mm drop, Picatinny clamp at origin"),
    dict(id="att_extended_mag", build=build_extended_mag, interface="magwell",
         desc="curved 40-round style extended magazine, 230 mm, magwell plane at origin"),
    dict(id="att_stock", build=build_stock, interface="receiver_rear",
         desc="polymer buttstock with cheek riser, 262 mm, receiver interface at origin"),
]


def build_all(outdir):
    os.makedirs(outdir, exist_ok=True)
    rows = []
    for spec in ATTACHMENTS:
        parts = spec["build"]()
        tris = sum(p.tris for p in parts)
        assert tris < 400, "%s over budget: %d" % (spec["id"], tris)
        path = os.path.join(outdir, spec["id"] + ".glb")
        info = gk.export_glb(path, parts, MAT, spec["id"])
        allpos = np.vstack([p.pos for p in parts]) * 0.001
        rows.append(dict(
            id=spec["id"], file=os.path.basename(path), triangles=tris,
            mount_interface=spec["interface"], description=spec["desc"],
            materials=info["materials"], bytes=info["bytes"],
            bounds_m=dict(min=[round(float(v), 4) for v in allpos.min(axis=0)],
                          max=[round(float(v), 4) for v in allpos.max(axis=0)]),
        ))
        print("%-18s tris=%3d  %.1f KB" % (spec["id"], tris, info["bytes"] / 1024.0))
    return rows


if __name__ == "__main__":
    build_all("/downloads/meidan_saqr_optics/attachments")
