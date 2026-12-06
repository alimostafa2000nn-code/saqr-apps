"""ميدان صقر — in-game weapon silhouettes (v4, slim realistic proportions).

Side profiles on a 256x128 transparent canvas. Light-steel silhouette with
brass accents so it reads on the game's dark HUD.

Scale: 1 px ~= 4 mm, so a 840 mm rifle is ~210 px long and its receiver is
~17 px tall -- slim and horizontal like the real thing, not blocky.
"""
BODY = "url(#b)"
MID = "url(#m)"
HI = "#EDF2F4"
DK = "#0F1518"
BR = "#B4914F"
WD = "url(#w)"
WDH = "#7C5636"
OUT = "#0B1013"
LENS = "#7EA2A7"

DEFS = """<defs>
<linearGradient id="b" x1="0" y1="0" x2="0.03" y2="1">
 <stop offset="0" stop-color="#D6DEE2"/><stop offset="0.5" stop-color="#A6B3B9"/>
 <stop offset="1" stop-color="#67737A"/></linearGradient>
<linearGradient id="m" x1="0" y1="0" x2="0.03" y2="1">
 <stop offset="0" stop-color="#98A5AC"/><stop offset="1" stop-color="#535E65"/></linearGradient>
<linearGradient id="w" x1="0" y1="0" x2="0.03" y2="1">
 <stop offset="0" stop-color="#7E5838"/><stop offset="1" stop-color="#3E2617"/></linearGradient>
</defs>"""

Y0 = 44        # top of receiver
RH = 18        # receiver height
BAR = 50       # barrel top
BT = 7         # barrel thickness
HG_T, HG_H = 45, 15


def r(x, y, w, h, f=BODY, rx=0, sw=1, op=None):
    o = (f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" '
         f'rx="{rx}" fill="{f}"')
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def poly(pts, f=BODY, sw=1, op=None):
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"
    o = f'<path d="{d}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}" stroke-linejoin="round"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def path(d, f=BODY, sw=1, op=None):
    o = f'<path d="{d}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}" stroke-linejoin="round"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def line(pts, color=DK, sw=1.2, cap="butt"):
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" '
            f'stroke-linecap="{cap}" stroke-linejoin="miter"/>')


def circ(cx, cy, rad, f=MID, sw=1):
    o = f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{rad:.1f}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}"'
    return o + "/>"


def teeth(x0, x1, y, h=2.4, gap=6.0):
    out, x = [], x0
    while x < x1 - 2:
        out.append(r(x, y, 2, h, MID, 0, 0.5))
        x += gap
    return "".join(out)


def slots(x0, x1, y, h, n=3):
    if n == 0:
        return ""
    out = []
    span = (x1 - x0) - 4.5 * n
    step = span / (n - 1) if n > 1 else 0
    for i in range(n):
        out.append(r(x0 + i * step, y, 4.5, h, DK, 1.2, 0.75))
    return "".join(out)


# ------------------------------------------------------------------ stock
def stock(kind, sl, wood=False):
    f = WD if wood else MID
    if kind == "none":
        return "", 0
    if kind == "fixed":
        e = [poly([(-sl, 46), (-sl + 5, 44), (0, 44), (0, 62), (-sl + 11, 68),
                   (-sl, 66)], f),
             r(-sl - 2, 44, 6, 24, MID, 1.2),
             line([(-sl + 7, 47.5), (-6, 47.5)], HI, 1.1),
             line([(-sl + 9, 58), (-8, 57)], DK, 1, "round")]
        return "".join(e), -sl - 2
    if kind == "wood":
        e = [path(f"M0,44 L{-sl+9:.1f},46 Q{-sl-2:.1f},50 {-sl-2:.1f},58 "
                  f"L{-sl+4:.1f},68 Q{-sl+12:.1f},71 {-sl+22:.1f},69 L0,64 Z", f),
             r(-sl - 2, 45, 6, 23, MID, 1.2),
             line([(-sl + 10, 48.5), (-6, 47.5)], WDH, 1.3)]
        return "".join(e), -sl - 2
    if kind == "skeleton":
        e = [poly([(-sl, 44), (0, 46), (0, 52), (-sl + 5, 50)], f),
             poly([(-sl + 4, 57), (0, 60), (0, 64), (-sl + 8, 62)], f),
             r(-sl - 1, 43, 5, 23, MID, 1.2)]
        return "".join(e), -sl - 1
    if kind == "folding":
        e = [r(-sl, 43, 5, 25, MID, 1.2),
             line([(-sl + 5, 46), (-2, 46)], MID, 3.2),
             line([(-sl + 5, 62), (-2, 60)], MID, 3.2),
             line([(-sl + 8, 48), (-sl + 20, 58)], MID, 2.0)]
        return "".join(e), -sl - 1
    if kind == "wire":
        e = [r(-sl, 45, sl - 8, 2.8, MID, 0.8, 1),
             r(-sl, 55, sl - 12, 2.6, MID, 0.8, 1),
             r(-sl - 1, 43, 4, 21, MID, 1.2),
             line([(-sl + 13, 47), (-sl + 21, 56)], MID, 2.2)]
        return "".join(e), -sl - 1
    raise ValueError(kind)


# ------------------------------------------------------------------ optic
def optic(kind, x0, top=Y0):
    if kind == "none":
        return ""
    if kind == "iron":
        return (r(x0 + 2, top - 5, 2.8, 6, MID, 0.6)
                + r(x0 + 40, top - 5.5, 2.8, 6.5, MID, 0.6))
    if kind == "handle":
        return (r(x0 + 3, top - 11, 46, 3.6, MID, 1)
                + r(x0 + 3, top - 8, 3.2, 9, MID, 0.6)
                + r(x0 + 46, top - 8, 3.2, 9, MID, 0.6)
                + r(x0 + 16, top - 9.4, 16, 1.6, DK, 0))
    if kind == "reddot":
        return (r(x0 + 3, top - 4, 24, 4.6, MID, 0.6)
                + r(x0 + 7, top - 11.5, 18, 8, BODY, 1.6)
                + r(x0 + 10, top - 9.6, 8, 3.6, LENS, 0.8))
    if kind in ("scope", "scopeL"):
        L = 42 if kind == "scope" else 56
        return (r(x0, top - 3, L, 4, MID, 0.6)
                + r(x0 + 5, top - 12, L - 10, 9, BODY, 3)
                + r(x0 + 8, top - 10, 7, 4.6, LENS, 0.8)
                + r(x0 + L - 15, top - 10, 6, 4.6, LENS, 0.8)
                + r(x0 + L / 2 - 2, top - 14, 5, 2.8, BR, 0.6)
                + r(x0 + 11, top - 6, 3, 3.4, MID, 0.4)
                + r(x0 + L - 16, top - 6, 3, 3.4, MID, 0.4))
    raise ValueError(kind)


# ------------------------------------------------------------------ magazine
def magazine(kind, mx, top=62):
    if kind == "none":
        return ""
    if kind == "curved":
        d = (f"M{mx},62 L{mx+15},62 Q{mx+19},80 {mx+11},100 "
             f"L{mx+1},97 Q{mx+4},80 {mx+1},62 Z")
        return (path(d, MID)
                + line([(mx + 2, 66), (mx + 13, 66)], HI, 1)
                + r(mx + 1, 94, 11, 3, DK, 0.8, 0.6))
    if kind == "straight":
        return (poly([(mx, 62), (mx + 14, 62), (mx + 11, 100), (mx - 1, 99)], MID)
                + r(mx - 1, 93, 13, 3, DK, 0.8, 0.7)
                + line([(mx + 1, 65.5), (mx + 12, 65.5)], HI, 1))
    if kind == "box":
        return (poly([(mx, 62), (mx + 22, 62), (mx + 19, 96), (mx - 2, 96)], MID)
                + r(mx, 91, 19, 3, DK, 0.8, 0.7)
                + line([(mx + 1, 66), (mx + 20, 66)], HI, 1))
    if kind == "drum":
        return (circ(mx + 12, 78, 14, MID)
                + circ(mx + 12, 78, 4.5, BR)
                + line([(mx + 12, 66), (mx + 12, 90)], DK, 0.9))
    if kind == "pan":
        return (circ(mx + 11, 44, 15, MID) + circ(mx + 11, 44, 5, BR)
                + line([(mx + 11, 30), (mx + 11, 58)], DK, 0.9))
    raise ValueError(kind)


# ------------------------------------------------------------------ long gun
def long_gun(o):
    RL = o.get("rec_len", 54)
    SL = o.get("stock_len", 52)
    HG = o.get("hg_len", 50)
    BL = o.get("barrel_len", 50)
    wood = o.get("wood", False)
    e = []

    s, minx = stock(o.get("stock", "fixed"), SL, wood)
    e.append(s)

    # receiver
    e.append(r(0, Y0, RL, RH, BODY, 1.5))
    e.append(r(2, Y0 + 2, RL - 6, 2.4, HI, 0, 0, 0.5))
    e.append(r(RL * 0.5, Y0 + RH - 3, RL * 0.36, 7, BODY, 1))       # magwell
    if o.get("rail", True):
        e.append(r(4, Y0 - 3, RL - 10, 3, MID, 0, 0.8))
        e.append(teeth(6, RL - 12, Y0 - 3, 2, 6.0))
    e.append(r(RL * 0.40, Y0 + 5, 11, 5.5, DK, 0.8, 0.85))           # ejection port
    e.append(r(RL - 12, Y0 + 2, 8, 2.6, MID, 0.5))                   # charging handle

    # grip + trigger guard
    gx = RL * 0.34
    e.append(poly([(gx, 61), (gx + 12, 61), (gx + 5, 88), (gx - 6, 85)], MID))
    e.append(line([(gx + 1, 67), (gx + 8, 67)], DK, 0.9))
    e.append(line([(gx + 15, 61), (gx + 16, 72), (gx + 26, 72), (gx + 27, 61)], MID, 2))

    mkind = o.get("mag", "curved")
    if mkind != "none":
        mx = (-SL * 0.02 - 7) if o.get("bullpup") else (gx + 22)
        e.append(magazine(mkind, mx))

    # handguard
    hx = RL
    if HG:
        e.append(r(hx, HG_T, HG, HG_H, WD if wood else MID, 1.5))
        e.append(r(hx + 2, HG_T + 1.2, HG - 4, 2, HI, 0, 0, 0.45))
        if o.get("vent", True):
            e.append(slots(hx + 5, hx + HG - 5, HG_T + 5, HG_H - 9, 3))
        if o.get("hg_rail", True):
            e.append(r(hx + 2, HG_T - 3, HG - 4, 3, MID, 0, 0.8))
            e.append(teeth(hx + 4, hx + HG - 6, HG_T - 3, 2, 6.0))

    # barrel + gas block
    e.append(r(hx + HG, BAR, BL, BT, BODY, 0, 0.8))
    e.append(r(hx + HG + BL * 0.08, BAR - 3, 6, BT + 3, MID, 0.8))
    if o.get("tube"):
        e.append(r(hx + HG, BAR + 9, BL - 3, 4.5, MID, 0.8))
    if o.get("supp"):
        e.append(r(hx + HG + BL - 5, BAR - 3, 38, BT + 6, BODY, 2.5))
        e.append(r(hx + HG + BL + 1, BAR - 1, 4, BT + 2, HI, 0, 0.5))

    mx0 = hx + HG + BL
    mz = o.get("muzzle", "flash")
    if mz == "brake":
        e.append(r(mx0, BAR - 2.5, 11, BT + 5, BR, 0.8))
        e.append(r(mx0 + 3, BAR, 2, BT, DK, 0))
        e.append(r(mx0 + 7, BAR, 2, BT, DK, 0))
    elif mz == "flash":
        e.append(poly([(mx0, BAR - 1.5), (mx0 + 10, BAR - 1), (mx0 + 10, BAR + BT + 1),
                       (mx0, BAR + BT)], BODY))
        e.append(r(mx0 + 1.5, BAR + 2, 7, 1.6, DK, 0))
    elif mz == "slant":
        e.append(poly([(mx0, BAR - 1.5), (mx0 + 10, BAR + 1.5), (mx0 + 10, BAR + BT + 1),
                       (mx0, BAR + BT + 1)], BODY))
    elif mz == "plain":
        e.append(r(mx0, BAR - 0.8, 3, BT + 1.6, HI, 0))

    if o.get("bipod"):
        lx = hx + HG - 10
        e.append(line([(lx, 58), (lx - 12, 84)], MID, 2.4))
        e.append(line([(lx, 58), (lx + 12, 84)], MID, 2.4))
        e.append(r(lx - 3, 56, 6, 3.6, MID, 0.8))
    if o.get("bolt"):
        bx = RL * 0.56
        e.append(line([(bx, 45), (bx + 9, 35), (bx + 15, 36)], MID, 2.2))
        e.append(circ(bx + 17, 36, 3.2, BR))
    if o.get("pump"):
        e.append(r(hx + HG * 0.26, BAR + 7, 28, 8, WD if wood else MID, 1.5))
        e.append(r(hx + HG * 0.26 + 3, BAR + 9.5, 20, 1.8, DK, 0))
    if o.get("sling"):
        e.append(r(3, 60, 5, 3.6, MID, 0.8))

    e.append(optic(o.get("optic", "iron"), 6, Y0))
    maxx = mx0 + (38 if o.get("supp") else 11)
    return "".join(e), minx, maxx


def double_barrel(o):
    RL = o.get("rec_len", 40)
    SL = o.get("stock_len", 54)
    HG = o.get("hg_len", 24)
    BL = o.get("barrel_len", 62)
    e = [path(f"M0,44 L{-SL+9:.1f},47 Q{-SL-2:.1f},51 {-SL-2:.1f},60 "
              f"L{-SL+4:.1f},69 Q{-SL+13:.1f},72 {-SL+23:.1f},70 L0,65 Z", WD),
         r(-SL - 2, 45, 6, 22, MID, 1.2),
         line([(-SL + 11, 48.5), (-6, 47.5)], WDH, 1.3),
         r(0, Y0, RL, 17, BODY, 1.5),
         r(3, Y0 + 2, RL - 8, 2.2, HI, 0, 0, 0.5),
         r(RL * 0.34, Y0 + 5, 10, 5, DK, 0.8, 0.85),
         poly([(RL * 0.32, 61), (RL * 0.32 + 13, 61), (RL * 0.32 + 8, 88), (RL * 0.32 - 5, 85)], WD),
         line([(RL * 0.32 + 12, 62), (RL * 0.32 + 15, 71), (RL * 0.32 + 24, 71)], WDH, 2),
         r(RL, 46, HG, 13, WD, 1.5),
         r(RL + HG, 48, BL, 5.6, BODY, 0, 0.8),
         r(RL + HG, 55, BL, 5.6, BODY, 0, 0.8),
         r(RL + HG + BL - 3, 46, 7, 16, BR, 0.8),
         r(RL + HG - 4, 44, 5, 3.4, MID, 0.6)]
    return "".join(e), -SL - 2, RL + HG + BL + 5


def pistol(o):
    SL = o.get("slide", 56)
    e = [r(0, 46, SL, 15, BODY, 1.5),
         r(2, 48.5, SL - 8, 2.4, HI, 0, 0, 0.5),
         r(SL - 11, 47, 7, 3.2, DK, 0.8, 0.85),
         poly([(4, 60), (17, 60), (13, 88), (0, 85)], MID),
         line([(6, 66), (14, 66)], DK, 0.9),
         line([(20, 60), (21, 69), (28, 69), (29, 60)], MID, 1.8),
         r(SL - 3, 46, 3, 3.2, HI, 0),
         r(4, 45.5, 2.8, 2.6, HI, 0)]
    if o.get("ext_mag"):
        e.append(r(1, 82, 14, 9, MID, 0.8))
    return "".join(e), 0, SL


def revolver(o):
    e = [r(0, 44, 44, 12, BODY, 1.5),
         circ(16, 58, 12, MID),
         circ(16, 58, 3.4, BR),
         r(14, 46, 4.6, 21, HI, 0.8),
         poly([(3, 56), (20, 56), (17, 86), (0, 83)], WD),
         r(40, 48, 36, 5, BODY, 0, 0.8),
         line([(32, 61), (33, 68), (41, 68)], MID, 1.8),
         r(40, 45, 3.4, 3.6, HI, 0)]
    return "".join(e), 0, 76


def svg(body, minx, maxx):
    w = maxx - minx
    tx = (256 - w) / 2 - minx
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="128" '
            'viewBox="0 0 256 128">%s<g transform="translate(%.1f,18)">%s</g></svg>'
            % (DEFS, tx, body))
