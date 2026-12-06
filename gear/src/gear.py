"""ميدان صقر — inventory / gear / HUD icons.

256x256 transparent PNG, same steel-and-brass language as the in-game weapon
icons. Authored on a 128x128 grid, centre (64,64), content inside 12..116.
"""
BODY = "url(#b)"
MID = "url(#m)"
HI = "#EDF2F4"
DK = "#101619"
BR = "#B4914F"
BRD = "#8E7038"
OUT = "#0B1013"
GLASS = "url(#gl)"
RED = "#A6402F"
GREEN = "#6E8C55"

DEFS = """<defs>
<linearGradient id="b" x1="0" y1="0" x2="0.06" y2="1">
 <stop offset="0" stop-color="#DCE4E8"/><stop offset="0.5" stop-color="#BCC8CE"/>
 <stop offset="1" stop-color="#8B989F"/></linearGradient>
<linearGradient id="m" x1="0" y1="0" x2="0.06" y2="1">
 <stop offset="0" stop-color="#A6B2B8"/><stop offset="1" stop-color="#66737A"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="0.3" y2="1">
 <stop offset="0" stop-color="#CFE6EA"/><stop offset="0.5" stop-color="#6E949C"/>
 <stop offset="1" stop-color="#2C464C"/></linearGradient>
<linearGradient id="br" x1="0" y1="0" x2="0.2" y2="1">
 <stop offset="0" stop-color="#E0BC74"/><stop offset="0.5" stop-color="#B4914F"/>
 <stop offset="1" stop-color="#7E6330"/></linearGradient>
</defs>"""


def r(x, y, w, h, f=BODY, rx=0, sw=2, op=None):
    o = (f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" '
         f'rx="{rx}" fill="{f}"')
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def poly(pts, f=BODY, sw=2, op=None):
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"
    o = f'<path d="{d}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}" stroke-linejoin="round"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def path(d, f=BODY, sw=2, op=None):
    o = f'<path d="{d}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}" stroke-linejoin="round"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def circ(cx, cy, rad, f=BODY, sw=2, op=None):
    o = f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{rad:.1f}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}"'
    if op:
        o += f' opacity="{op}"'
    return o + "/>"


def line(pts, color=DK, sw=2, cap="round"):
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" '
            f'stroke-linecap="{cap}" stroke-linejoin="round"/>')


def stripes(x, y, w, n, gap=9, h=5, f=BR):
    out = []
    for i in range(n):
        out.append(r(x, y + i * gap, w, h, f, 2, 1))
    return "".join(out)


# ------------------------------------------------------------------ scopes
def scope(kind):
    """Optics: red dot / 2x / 4x / 8x -- tube grows, objective bell grows."""
    spec = {
        "red_dot": dict(L=52, tube=20, bell=0, turret=0, mount=22),
        "scope_2x": dict(L=64, tube=21, bell=26, turret=8, mount=24),
        "scope_4x": dict(L=80, tube=22, bell=32, turret=11, mount=26),
        "scope_8x": dict(L=96, tube=23, bell=40, turret=13, mount=28),
    }[kind]
    L, T = spec["L"], spec["tube"]
    x0 = 64 - L / 2
    y = 64 - T / 2
    e = []
    # mount rail
    e.append(r(x0 + 8, y + T + 4, L - 16, 9, MID, 2))
    e.append(r(x0 + 6, y + T + 12, 14, 8, MID, 2))
    e.append(r(x0 + L - 22, y + T + 12, 14, 8, MID, 2))
    # tube
    e.append(r(x0, y, L, T, BODY, 4))
    e.append(r(x0 + 3, y + 3, L - 6, 4, HI, 0, 0, 0.55))
    # objective bell
    if spec["bell"]:
        b = spec["bell"]
        e.append(r(x0 + L - 6, 64 - b / 2, 12, b, BODY, 4))
        e.append(circ(x0 + L + 4, 64, b / 2 - 1.5, GLASS, 1.5))
    else:
        e.append(circ(x0 + L - 4, 64, T / 2 - 2, GLASS, 1.5))
    # ocular
    e.append(r(x0 - 5, 64 - T / 2 - 1, 8, T + 2, MID, 3))
    e.append(circ(x0 - 3, 64, T / 2 - 4, DK, 1))
    # turrets
    if spec["turret"]:
        t = spec["turret"]
        e.append(r(64 - t / 2, y - t + 3, t, t + 2, MID, 3))
        e.append(r(64 - t / 2 + 2, y - t + 5, t - 4, 3, HI, 0, 0, 0.6))
        e.append(r(64 - t / 2, y + T - 4, t, t - 2, MID, 3))
    return "".join(e)


# ------------------------------------------------------------------ attachments
def suppressor():
    e = [r(30, 50, 68, 28, BODY, 10),
         r(34, 53, 58, 5, HI, 0, 0, 0.5),
         r(92, 52, 12, 24, MID, 4),
         r(96, 56, 8, 4, DK, 2),
         r(26, 54, 8, 20, MID, 3)]
    for i in range(3):
        e.append(r(40 + i * 16, 62, 10, 3, DK, 1.5))
    return "".join(e)


def compensator():
    e = [r(34, 52, 46, 24, BODY, 6),
         r(38, 55, 38, 4, HI, 0, 0, 0.5),
         r(80, 56, 14, 16, MID, 3),
         r(30, 56, 6, 16, MID, 2)]
    for i in range(3):
        e.append(r(42 + i * 12, 56, 7, 16, DK, 1.5))
    return "".join(e)


def foregrip():
    e = [r(46, 26, 36, 12, MID, 3),
         r(50, 30, 28, 4, HI, 0, 0, 0.5),
         path("M50,36 L78,36 L74,86 Q73,96 64,96 Q55,96 54,86 Z", BODY),
         line([(56, 48), (72, 48)], DK, 2),
         line([(56, 60), (72, 60)], DK, 2),
         line([(57, 72), (71, 72)], DK, 2),
         r(48, 92, 32, 10, MID, 3)]
    return "".join(e)


def ext_mag():
    e = [path("M44,26 L84,26 L84,44 Q84,52 76,52 L52,52 Q44,52 44,44 Z", MID),
         path("M46,52 L82,52 Q88,84 76,104 L58,104 Q46,84 46,52 Z", BODY),
         r(50, 98, 34, 9, BR, 2),
         line([(52, 64), (78, 64)], DK, 2),
         line([(54, 78), (76, 78)], DK, 2)]
    return "".join(e)


# ------------------------------------------------------------------ healing
def bandage():
    e = [r(34, 56, 60, 34, BODY, 16),
         r(38, 60, 52, 8, HI, 0, 0, 0.5),
         circ(94, 73, 17, MID, 2),
         circ(94, 73, 9, DK, 2),
         circ(94, 73, 3.5, BODY, 1),
         r(34, 56, 12, 34, MID, 10)]
    for i in range(2):
        e.append(line([(50 + i * 14, 62), (50 + i * 14, 84)], DK, 2))
    return "".join(e)


def first_aid():
    e = [r(24, 44, 80, 60, BODY, 6),
         r(28, 48, 72, 8, HI, 0, 0, 0.45),
         r(52, 34, 24, 12, MID, 4),
         r(24, 74, 80, 3, DK, 0),
         r(56, 58, 16, 34, BR, 2),
         r(47, 67, 34, 16, BR, 2)]
    return "".join(e)


def painkiller():
    e = [r(42, 34, 44, 14, MID, 3),
         r(44, 36, 40, 4, HI, 0, 0, 0.5),
         r(38, 48, 52, 56, BODY, 6),
         r(44, 60, 40, 34, "#E7E2D6", 3, 2),
         line([(50, 72), (78, 72)], DK, 3),
         line([(50, 82), (70, 82)], DK, 2.4)]
    return "".join(e)


def energy_drink():
    e = [r(42, 30, 44, 72, BODY, 6),
         r(46, 34, 36, 6, HI, 0, 0, 0.45),
         r(42, 30, 44, 8, MID, 4),
         r(42, 52, 44, 22, BR, 0),
         r(54, 40, 6, 5, MID, 1),
         line([(64, 58), (58, 68), (64, 68), (58, 78)], DK, 3)]
    return "".join(e)


# ------------------------------------------------------------------ armour / helmet / bag
def vest(level):
    e = [path("M32,36 L52,30 Q64,38 76,30 L96,36 L92,96 Q64,110 36,96 Z", BODY),
         r(38, 42, 8, 46, MID, 4),
         r(82, 42, 8, 46, MID, 4),
         r(44, 40, 40, 8, MID, 3)]
    if level >= 2:
        e.append(r(46, 56, 16, 18, MID, 3))
        e.append(r(66, 56, 16, 18, MID, 3))
    if level >= 3:
        e.append(r(46, 78, 36, 14, MID, 3))
        e.append(path("M44,30 Q64,20 84,30 L84,38 Q64,30 44,38 Z", MID))
        e.append(r(60, 44, 8, 8, BR, 1))
    e.append(stripes(58, 92 - level * 0, 0, 0))
    # level pips: brass chevrons on the plate
    for i in range(level):
        e.append(path(f"M{52 + i * 12},72 L{58 + i * 12},66 L{64 + i * 12},72",
                      "none", 3))
    return "".join(e)


def helmet(level):
    e = [path("M28,78 Q28,34 64,34 Q100,34 100,78 L96,86 L32,86 Z", BODY),
         path("M32,64 Q34,42 64,42 Q94,42 96,64", "none", 2.4),
         r(30, 80, 68, 8, MID, 4)]
    if level >= 2:
        e.append(r(24, 68, 8, 16, MID, 3))
        e.append(r(96, 68, 8, 16, MID, 3))
        e.append(r(44, 50, 40, 5, HI, 0, 0, 0.5))
    if level >= 3:
        e.append(path("M38,86 L44,98 Q64,104 84,98 L90,86 Z", MID))
        e.append(r(56, 34, 16, 8, MID, 3))
        e.append(r(60, 30, 8, 6, BR, 1))
    for i in range(level):
        e.append(circ(52 + i * 12, 74, 3.4, BR, 1))
    return "".join(e)


def backpack(level):
    w = {1: 44, 2: 56, 3: 64}[level]
    x = 64 - w / 2
    e = [r(x, 34, w, 66, BODY, 10),
         r(x + 4, 38, w - 8, 8, HI, 0, 0, 0.45),
         path(f"M{x+2},58 Q64,50 {x+w-2},58 L{x+w-2},66 Q64,58 {x+2},66 Z", MID),
         r(x + 8, 74, w - 16, 16, MID, 4),
         r(56, 88, 16, 6, BR, 2)]
    if level >= 2:
        e.append(r(x - 8, 52, 10, 34, MID, 4))
        e.append(r(x + w - 2, 52, 10, 34, MID, 4))
    if level >= 3:
        e.append(r(x + 2, 20, w - 4, 14, MID, 6))
        e.append(r(x + 8, 23, w - 16, 4, HI, 0, 0, 0.5))
        e.append(r(46, 94, 36, 10, MID, 4))
    for i in range(level):
        e.append(r(52 + i * 8, 68, 5, 5, BR, 1))
    return "".join(e)


# ------------------------------------------------------------------ grenades
def frag():
    e = [path("M48,44 Q64,36 80,44 L84,86 Q64,100 44,86 Z", BODY),
         r(56, 30, 16, 12, MID, 3),
         path("M70,32 Q84,30 86,44 L80,46 Q78,36 70,38 Z", MID),
         circ(88, 50, 5, "none", 2.6)]
    for i in range(3):
        e.append(line([(46, 56 + i * 12), (82, 56 + i * 12)], DK, 2))
    for i in range(3):
        e.append(line([(52 + i * 12, 48), (52 + i * 12, 88)], DK, 2))
    return "".join(e)


def smoke():
    e = [r(42, 40, 44, 58, BODY, 8),
         r(46, 44, 36, 6, HI, 0, 0, 0.45),
         r(42, 34, 44, 10, MID, 4),
         r(56, 24, 16, 12, MID, 3),
         path("M72,26 Q86,24 88,38 L82,40 Q80,30 72,32 Z", MID),
         r(46, 58, 36, 14, MID, 3)]
    for i in range(3):
        e.append(circ(52 + i * 12, 65, 3, DK, 1))
    return "".join(e)


def flash():
    e = [r(44, 38, 40, 60, BODY, 6),
         r(48, 42, 32, 5, HI, 0, 0, 0.45),
         r(44, 32, 40, 10, MID, 4),
         r(56, 22, 16, 12, MID, 3),
         path("M72,24 Q86,22 88,36 L82,38 Q80,28 72,30 Z", MID),
         r(44, 52, 40, 5, BR, 0),
         r(44, 78, 40, 5, BR, 0),
         r(44, 88, 40, 10, MID, 4)]
    return "".join(e)


def molotov():
    e = [path("M52,58 L76,58 L80,96 Q80,104 72,104 L56,104 Q48,104 48,96 Z", BODY),
         r(56, 44, 16, 16, BODY, 3),
         r(54, 40, 20, 6, MID, 3),
         path("M58,40 Q56,26 70,20", "none", 4),
         path("M68,22 Q78,26 74,36", "none", 3),
         r(50, 74, 28, 14, BR, 0, 0, 0.85)]
    return "".join(e)


def mine():
    e = [circ(64, 74, 30, BODY),
         circ(64, 74, 22, MID),
         circ(64, 74, 8, BR),
         r(56, 30, 16, 12, MID, 3),
         line([(64, 30), (64, 20)], DK, 3),
         circ(64, 18, 4, BR, 2)]
    for i in range(4):
        import math
        a = math.radians(45 + i * 90)
        x, y = 64 + 34 * math.cos(a), 74 + 34 * math.sin(a)
        e.append(line([(64 + 24 * math.cos(a), 74 + 24 * math.sin(a)), (x, y)], MID, 3))
        e.append(circ(x, y, 4, BR, 1.5))
    return "".join(e)


# ------------------------------------------------------------------ ammo
def ammo(kind):
    spec = {
        "ammo_9mm": dict(n=4, w=11, h=40, tip=6, color=BODY),
        "ammo_45acp": dict(n=4, w=13, h=34, tip=6, color=BODY),
        "ammo_556": dict(n=4, w=10, h=54, tip=9, color=BODY),
        "ammo_762": dict(n=4, w=12, h=50, tip=8, color=BODY),
        "ammo_300": dict(n=3, w=13, h=66, tip=11, color=BODY),
        "ammo_12g": dict(n=3, w=18, h=46, tip=0, color=RED),
    }[kind]
    n, w, h, tip = spec["n"], spec["w"], spec["h"], spec["tip"]
    total = n * (w + 6) - 6
    x0 = 64 - total / 2
    e = []
    for i in range(n):
        x = x0 + i * (w + 6)
        y = 64 - h / 2 + (4 if i % 2 else 0)
        if tip:
            e.append(r(x, y + tip, w, h - tip, spec["color"], 2))
            e.append(path(f"M{x},{y + tip + 2} Q{x + w / 2},{y - 6} {x + w},{y + tip + 2} Z",
                          spec["color"], 2))
        else:
            e.append(r(x, y, w, h, spec["color"], 3))
            e.append(r(x, y + h - 14, w, 14, BR, 3))
        e.append(r(x, y + h - 12, w, 12, BR, 2))
        e.append(r(x + 2, y + h - 10, w - 4, 3, HI, 0, 0, 0.5))
    return "".join(e)


# ------------------------------------------------------------------ HUD
def hud(kind):
    if kind == "hud_health":
        return (path("M64,100 Q22,74 22,48 Q22,28 42,28 Q56,28 64,42 "
                     "Q72,28 86,28 Q106,28 106,48 Q106,74 64,100 Z", BODY)
                + r(58, 44, 12, 30, BR, 2) + r(49, 53, 30, 12, BR, 2))
    if kind == "hud_armor":
        return (path("M64,20 L102,34 L102,62 Q102,90 64,106 Q26,90 26,62 L26,34 Z", BODY)
                + path("M64,32 L90,42 L90,62 Q90,82 64,94 Q38,82 38,62 L38,42 Z", MID)
                + r(58, 48, 12, 26, BR, 2) + r(51, 55, 26, 12, BR, 2))
    if kind == "hud_stamina":
        return (path("M72,18 L38,70 L58,70 L50,110 L92,54 L70,54 Z", BODY)
                + path("M68,26 L46,62 L60,62 L56,96", "none", 3))
    if kind == "hud_compass":
        return (circ(64, 64, 40, BODY, 2.4) + circ(64, 64, 31, MID, 2)
                + poly([(64, 34), (72, 64), (64, 76), (56, 64)], BR, 2)
                + line([(64, 24), (64, 30)], DK, 3) + line([(64, 98), (64, 104)], DK, 3)
                + line([(24, 64), (30, 64)], DK, 3) + line([(98, 64), (104, 64)], DK, 3))
    if kind == "hud_hit":
        e = []
        for dx, dy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
            e.append(line([(64 + dx * 12, 64 + dy * 12), (64 + dx * 34, 64 + dy * 34)],
                          BODY, 7))
            e.append(line([(64 + dx * 12, 64 + dy * 12), (64 + dx * 34, 64 + dy * 34)],
                          OUT, 9))
        return "".join(e)
    raise ValueError(kind)
