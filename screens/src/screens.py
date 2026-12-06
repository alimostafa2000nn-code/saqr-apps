"""ميدان صقر — end/transition screens: loading plates, result banners, event + UI icons.

Loading plates are photographic (generated), composited with a readable lower band.
Banners and icons are vector, same steel/brass language as the rest of the pack.
"""
import math

STEEL = "url(#steel)"
STEEL_D = "url(#steelD)"
BRASS = "url(#brass)"
BRASS_D = "url(#brassD)"
DK = "#101619"
OUT = "#0B1013"
HI = "#EDF2F4"
GOLD = "#C9A24B"

DEFS = """<defs>
<linearGradient id="steel" x1="0" y1="0" x2="0.06" y2="1">
 <stop offset="0" stop-color="#DCE4E8"/><stop offset="0.5" stop-color="#BCC8CE"/>
 <stop offset="1" stop-color="#8B989F"/></linearGradient>
<linearGradient id="steelD" x1="0" y1="0" x2="0.06" y2="1">
 <stop offset="0" stop-color="#A6B2B8"/><stop offset="1" stop-color="#66737A"/></linearGradient>
<linearGradient id="brass" x1="0" y1="0" x2="0.2" y2="1">
 <stop offset="0" stop-color="#EBD08C"/><stop offset="0.45" stop-color="#C6A257"/>
 <stop offset="1" stop-color="#8A6A2A"/></linearGradient>
<linearGradient id="brassD" x1="0" y1="0" x2="0.2" y2="1">
 <stop offset="0" stop-color="#B4914F"/><stop offset="1" stop-color="#6E5624"/></linearGradient>
<linearGradient id="bgV" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#0B0E10"/><stop offset="0.55" stop-color="#141210"/>
 <stop offset="1" stop-color="#0A0C0D"/></linearGradient>
<linearGradient id="bgD" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#090B0C"/><stop offset="0.6" stop-color="#0F0F10"/>
 <stop offset="1" stop-color="#08090A"/></linearGradient>
<radialGradient id="glowV" cx="0.5" cy="0.5" r="0.5">
 <stop offset="0" stop-color="#C9A24B" stop-opacity="0.30"/>
 <stop offset="0.45" stop-color="#B4914F" stop-opacity="0.10"/>
 <stop offset="1" stop-color="#B4914F" stop-opacity="0"/></radialGradient>
<radialGradient id="glowD" cx="0.5" cy="0.5" r="0.5">
 <stop offset="0" stop-color="#8E7038" stop-opacity="0.16"/>
 <stop offset="1" stop-color="#8E7038" stop-opacity="0"/></radialGradient>
</defs>"""

# ---------------------------------------------------------------- helpers


def poly(pts, f=STEEL, sw=0, op=None):
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"
    o = f'<path d="{d}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}" stroke-linejoin="round"'
    if op is not None:
        o += f' opacity="{op}"'
    return o + "/>"


def path(d, f=STEEL, sw=0, op=None, cap="round"):
    o = f'<path d="{d}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="{cap}"'
    if op is not None:
        o += f' opacity="{op}"'
    return o + "/>"


def line(pts, color=DK, sw=2, op=None, cap="round"):
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    o = (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" '
         f'stroke-linecap="{cap}" stroke-linejoin="round"')
    if op is not None:
        o += f' opacity="{op}"'
    return o + "/>"


def circ(cx, cy, r, f=STEEL, sw=0, op=None):
    o = f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{f}"'
    if sw:
        o += f' stroke="{OUT}" stroke-width="{sw}"'
    if op is not None:
        o += f' opacity="{op}"'
    return o + "/>"


def star(cx, cy, r, f=BRASS, sw=0, rot=-90, points=5, inner=0.44, op=None):
    pts = []
    for i in range(points * 2):
        a = math.radians(rot + i * 180.0 / points)
        rr = r if i % 2 == 0 else r * inner
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return poly(pts, f, sw, op)


def leaf_ring(cx, cy, r, n, fill, sw=0, a0=100, a1=260, side=1, rx=26, ry=9, droop=0):
    """Leaves placed along an arc (side=-1 mirrors)."""
    out = []
    for i in range(n):
        t = a0 + (a1 - a0) * i / max(1, n - 1)
        a = math.radians(t)
        x = cx + side * r * math.cos(a)
        y = cy + r * math.sin(a)
        ang = (t - 90) * side + 14 * side + droop
        out.append(
            f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx}" ry="{ry}" '
            f'transform="rotate({ang:.1f} {x:.1f} {y:.1f})" fill="{fill}"'
            + (f' stroke="{OUT}" stroke-width="{sw}"' if sw else "") + "/>")
    return "".join(out)


def rays(cx, cy, r0, r1, n, fill, op, spread=360, a0=0):
    out = []
    for i in range(n):
        a = math.radians(a0 + spread * i / n)
        w = math.radians(1.1)
        p = [(cx + r0 * math.cos(a - w), cy + r0 * math.sin(a - w)),
             (cx + r1 * math.cos(a), cy + r1 * math.sin(a)),
             (cx + r0 * math.cos(a + w), cy + r0 * math.sin(a + w))]
        out.append(poly(p, fill, 0, op))
    return "".join(out)


# ---------------------------------------------------------------- banners
def banner(victory=True, with_text=True):
    W, H = 1920, 600
    cx, cy = W / 2, 250
    e = [f'<rect x="0" y="0" width="{W}" height="{H}" fill="url(#bg{"V" if victory else "D"})"/>',
         f'<ellipse cx="{cx}" cy="{cy}" rx="760" ry="420" fill="url(#glow{"V" if victory else "D"})"/>']

    if victory:
        e.append(rays(cx, cy, 120, 620, 22, "#C9A24B", 0.055))
        e.append(circ(cx, cy, 132, "none", 0))
        e.append(f'<circle cx="{cx}" cy="{cy}" r="132" fill="none" stroke="url(#brass)" stroke-width="7"/>')
        e.append(f'<circle cx="{cx}" cy="{cy}" r="118" fill="none" stroke="#C9A24B" stroke-width="2" opacity="0.45"/>')
        e.append(leaf_ring(cx, cy, 160, 9, BRASS_D, 0, 118, 242, 1, 30, 11))
        e.append(leaf_ring(cx, cy, 160, 9, BRASS_D, 0, 118, 242, -1, 30, 11))
        e.append(star(cx, cy - 6, 62, BRASS, 3))
        e.append(path(f"M{cx-54},{cy+56} L{cx},{cy+30} L{cx+54},{cy+56}",
                      "none", 6, 1))
        e.append(path(f"M{cx-54},{cy+84} L{cx},{cy+58} L{cx+54},{cy+84}",
                      "none", 6, 1))
        word, wcol = "النصر", BRASS
    else:
        e.append(rays(cx, cy, 120, 560, 18, "#8E7038", 0.035))
        for a0, a1 in ((150, 205), (215, 268), (285, 330), (25, 78), (95, 140)):
            e.append(f'<path d="M{cx + 132*math.cos(math.radians(a0)):.1f},'
                     f'{cy + 132*math.sin(math.radians(a0)):.1f} '
                     f'A132,132 0 0 1 {cx + 132*math.cos(math.radians(a1)):.1f},'
                     f'{cy + 132*math.sin(math.radians(a1)):.1f}" '
                     f'fill="none" stroke="url(#brassD)" stroke-width="7" stroke-linecap="round"/>')
        e.append(leaf_ring(cx, cy, 158, 8, BRASS_D, 0, 60, 178, 1, 28, 10, droop=-42))
        e.append(leaf_ring(cx, cy, 158, 8, BRASS_D, 0, 60, 178, -1, 28, 10, droop=42))
        e.append(f'<g transform="rotate(-18 {cx} {cy})">{star(cx, cy - 4, 54, BRASS_D, 3)}</g>')
        e.append(path(f"M{cx-96},{cy+118} L{cx-18},{cy+96} L{cx+6},{cy+128} L{cx+44},{cy+92}",
                      "none", 4, 0.55, cap="butt"))
        word, wcol = "الهزيمة", STEEL_D

    if with_text:
        e.append('<text x="%d" y="%d" text-anchor="middle" font-family="Noto Kufi Arabic" '
                 'font-size="34" font-weight="500" fill="#8E7B5C" letter-spacing="14">'
                 'MIDAN SAQR</text>' % (cx, 552))
        e.append(f'<text x="{cx}" y="474" text-anchor="middle" font-family="Noto Kufi Arabic" '
                 f'font-size="132" font-weight="700" fill="{wcol}" stroke="{OUT}" '
                 f'stroke-width="2">' + word + "</text>")
        e.append(line([(cx - 620, 470), (cx - 400, 470)], "#7C6130", 2, 0.8))
        e.append(line([(cx + 400, 470), (cx + 620, 470)], "#7C6130", 2, 0.8))
    e.append(f'<rect x="0" y="{H-6}" width="{W}" height="6" fill="#B4914F" opacity="0.25"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" '
            'viewBox="0 0 %d %d">%s%s</svg>' % (W, H, W, H, DEFS, "".join(e)))


# ---------------------------------------------------------------- event icons
def ev_kill():
    e = [path("M64,20 Q100,20 100,56 Q100,74 92,84 L92,96 Q92,104 84,104 L44,104 "
              "Q36,104 36,96 L36,84 Q28,74 28,56 Q28,20 64,20 Z", STEEL, 3),
         path("M40,60 Q48,50 58,60 Q48,70 40,60 Z", DK, 0),
         path("M70,60 Q80,50 88,60 Q80,70 70,60 Z", DK, 0),
         poly([(64,66), (58,78), (70,78)], DK),
         line([(44,86), (84,86)], DK, 3),
         line([(54,86), (54,100)], DK, 3),
         line([(64,86), (64,100)], DK, 3),
         line([(74,86), (74,100)], DK, 3)]
    return "".join(e)


def ev_headshot():
    e = [path("M46,26 Q76,18 88,40 Q96,54 90,68 L96,76 L88,80 L86,96 "
              "Q84,110 70,110 L52,110 Q42,110 42,100 L42,74 Q36,58 46,26 Z", STEEL, 3),
         circ(62, 62, 4.5, DK, 0),
         line([(58, 96), (78, 96)], DK, 3)]
    e.append(circ(44, 52, 12, "none", 0))
    e.append('<circle cx="44" cy="52" r="11" fill="none" stroke="%s" stroke-width="4"/>' % GOLD)
    for a in (0, 90, 180, 270):
        x = 44 + 17 * math.cos(math.radians(a))
        y = 52 + 17 * math.sin(math.radians(a))
        e.append(line([(44 + 11 * math.cos(math.radians(a)), 52 + 11 * math.sin(math.radians(a))),
                       (x, y)], GOLD, 4))
    e.append(circ(44, 52, 3.4, GOLD, 0))
    return "".join(e)


def ev_knife():
    e = [poly([(96, 24), (100, 34), (58, 84), (46, 76)], STEEL, 3),
         poly([(46, 76), (58, 84), (52, 92), (42, 84)], STEEL_D, 2),
         poly([(40, 84), (48, 92), (32, 108), (24, 100)], BRASS, 3),
         line([(34, 94), (42, 102)], DK, 2),
         line([(30, 98), (38, 106)], DK, 2),
         line([(94, 30), (56, 80)], HI, 2, 0.7)]
    return "".join(e)


def ev_grenade():
    e = [path("M46,46 Q64,38 82,46 L86,92 Q64,108 42,92 Z", STEEL, 3),
         path("M56,30 L72,30 L74,42 L54,42 Z", STEEL_D, 2),
         path("M74,32 Q88,30 90,44 L82,46 Q80,38 74,40 Z", STEEL_D, 2),
         circ(90, 50, 6, "none", 3.4)]
    for i in range(3):
        e.append(line([(46, 58 + i * 13), (84, 58 + i * 13)], DK, 2.2))
    for i in range(3):
        e.append(line([(52 + i * 12, 50), (52 + i * 12, 96)], DK, 2.2))
    return "".join(e)


def ev_fall():
    e = [line([(40, 24), (40, 40)], BRASS, 4),
         line([(52, 16), (52, 34)], BRASS, 4),
         line([(64, 22), (64, 38)], BRASS, 4),
         circ(66, 62, 11, STEEL, 3),
         path("M62,74 L58,96 L48,116", STEEL, 9),
         path("M60,86 L76,96 L84,112", STEEL, 8),
         path("M58,80 L42,88", STEEL, 7)]
    return "".join(e)


def ev_heal():
    e = [path("M64,22 Q98,22 98,56 Q98,86 64,110 Q30,86 30,56 Q30,22 64,22 Z", STEEL_D, 3),
         '<rect x="56" y="42" width="16" height="44" rx="3" fill="%s"/>' % BRASS,
         '<rect x="42" y="56" width="44" height="16" rx="3" fill="%s"/>' % BRASS,
         line([(34, 84), (46, 84), (52, 74), (60, 92), (68, 78), (76, 84), (94, 84)],
              "#EAF0F2", 3)]
    return "".join(e)


# ---------------------------------------------------------------- UI icons
def ui_replay():
    r = 40
    a0, a1 = -60, 250
    x0, y0 = 64 + r * math.cos(math.radians(a0)), 64 + r * math.sin(math.radians(a0))
    x1, y1 = 64 + r * math.cos(math.radians(a1)), 64 + r * math.sin(math.radians(a1))
    e = [f'<path d="M{x0:.1f},{y0:.1f} A{r},{r} 0 1 1 {x1:.1f},{y1:.1f}" fill="none" '
         f'stroke="{STEEL}" stroke-width="14" stroke-linecap="round"/>',
         f'<path d="M{x0:.1f},{y0:.1f} A{r},{r} 0 1 1 {x1:.1f},{y1:.1f}" fill="none" '
         f'stroke="{OUT}" stroke-width="18" stroke-linecap="round" opacity="0.35"/>',
         f'<path d="M{x0:.1f},{y0:.1f} A{r},{r} 0 1 1 {x1:.1f},{y1:.1f}" fill="none" '
         f'stroke="{STEEL}" stroke-width="14" stroke-linecap="round"/>',
         poly([(x1 - 4, y1 - 18), (x1 + 22, y1 + 2), (x1 - 4, y1 + 22)], BRASS, 2.5),
         circ(64, 64, 6, BRASS, 0)]
    return "".join(e)


def ui_exit():
    e = [path("M56,20 L30,20 L30,108 L56,108", "none", 0),
         f'<path d="M56,20 L30,20 L30,108 L56,108" fill="none" stroke="{STEEL}" '
         f'stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
         f'<path d="M56,20 L30,20 L30,108 L56,108" fill="none" stroke="{OUT}" '
         f'stroke-width="15" stroke-linecap="round" stroke-linejoin="round" opacity="0.3"/>',
         f'<path d="M56,20 L30,20 L30,108 L56,108" fill="none" stroke="{STEEL}" '
         f'stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
         '<rect x="56" y="52" width="34" height="24" rx="4" fill="%s"/>' % BRASS,
         poly([(92, 44), (112, 64), (92, 84)], BRASS, 2.5),
         line([(58, 64), (86, 64)], "#2A3338", 5)]
    return "".join(e)


def ui_next():
    e = [poly([(30, 34), (58, 64), (30, 94)], STEEL, 3),
         poly([(58, 34), (86, 64), (58, 94)], STEEL, 3),
         '<rect x="90" y="32" width="12" height="64" rx="5" fill="%s"/>' % BRASS]
    return "".join(e)


def icon_svg(body, size=256, vb=128):
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" '
            'viewBox="0 0 %d %d">%s%s</svg>' % (size, size, vb, vb, DEFS, body))
