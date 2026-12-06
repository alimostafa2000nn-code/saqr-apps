"""ميدان صقر — 20 rank badges.

256x256 transparent PNG, drawn as a real military badge: a metal plate with an
escalating emblem (chevrons -> bars -> stars -> shield -> laurel -> falcon) and
a metal that climbs steel -> brass -> gold. Same brass/dark identity as the rest
of the pack.
"""
BR = "#B4914F"
DK = "#0F1518"
OUT = "#0B1013"

METALS = {
    "steel": ("#D3DCE1", "#8C9AA1", "#5E6B72"),
    "brass": ("#E3C179", "#B4914F", "#7C6130"),
    "gold": ("#F2D691", "#C9A24B", "#8A6A22"),
    "bronze": ("#D8A171", "#A9713F", "#6E4525"),
    "silver": ("#EFF4F6", "#B9C6CC", "#7C8A91"),
}


def defs():
    out = ["<defs>"]
    for k, (a, b, c) in METALS.items():
        out.append(
            f'<linearGradient id="mt_{k}" x1="0" y1="0" x2="0.25" y2="1">'
            f'<stop offset="0" stop-color="{a}"/><stop offset="0.45" stop-color="{b}"/>'
            f'<stop offset="1" stop-color="{c}"/></linearGradient>'
            f'<linearGradient id="mb_{k}" x1="0" y1="0" x2="0.25" y2="1">'
            f'<stop offset="0" stop-color="{b}"/><stop offset="1" stop-color="{c}"/></linearGradient>')
    out.append('<radialGradient id="plate" cx="0.4" cy="0.25" r="0.9">'
               '<stop offset="0" stop-color="#2C363C"/><stop offset="1" stop-color="#121A1E"/>'
               '</radialGradient>')
    out.append("</defs>")
    return "".join(out)


def metal(k, inner=False):
    return f"url(#{'mb' if inner else 'mt'}_{k})"


def chevron(cx, cy, w, h, th, fill, sw=2.4):
    """Upward chevron (rank stripe)."""
    x0, x1 = cx - w / 2, cx + w / 2
    y0, y1 = cy - h / 2, cy + h / 2
    d = (f"M{x0},{y1} L{cx},{y0} L{x1},{y1} L{x1 - th * 0.9},{y1 + th * 0.75} "
         f"L{cx},{y0 + th * 1.15} L{x0 + th * 0.9},{y1 + th * 0.75} Z")
    return (f'<path d="{d}" fill="{fill}" stroke="{OUT}" stroke-width="{sw}" '
            'stroke-linejoin="round"/>')


def bar(cx, cy, w, h, fill, sw=2.4):
    return (f'<rect x="{cx - w / 2}" y="{cy - h / 2}" width="{w}" height="{h}" rx="{h * 0.28}" '
            f'fill="{fill}" stroke="{OUT}" stroke-width="{sw}"/>')


def star(cx, cy, r, fill, sw=2.2, points=5):
    import math
    pts = []
    for i in range(points * 2):
        a = -math.pi / 2 + i * math.pi / points
        rr = r if i % 2 == 0 else r * 0.44
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"
    return (f'<path d="{d}" fill="{fill}" stroke="{OUT}" stroke-width="{sw}" '
            'stroke-linejoin="round"/>')


def laurel(cx, cy, r, fill, sw=1.8, leaves=7, a0=140, a1=220, side=1):
    """Half wreath of leaves on one side (side=-1 mirrors)."""
    import math
    out = []
    for i in range(leaves):
        t = a0 + (a1 - a0) * i / max(1, leaves - 1)
        a = math.radians(t)
        x = cx + side * r * math.cos(a)
        y = cy + r * math.sin(a) * -1
        ang = (t - 90) * side
        out.append(
            f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="9.5" ry="4.6" '
            f'transform="rotate({ang:.1f} {x:.1f} {y:.1f})" fill="{fill}" '
            f'stroke="{OUT}" stroke-width="{sw}"/>')
    return "".join(out)


def wings(cx, cy, w, fill, sw=2):
    import math
    out = []
    for side in (-1, 1):
        for i in range(5):
            k = i / 4
            x = cx + side * (18 + k * w * 0.5)
            y = cy - 14 + k * 20
            L = 30 - i * 4.2
            ang = side * (-18 - k * 22)
            out.append(
                f'<rect x="{x:.1f}" y="{y:.1f}" width="{L:.1f}" height="7" rx="3.5" '
                f'transform="rotate({ang:.1f} {x:.1f} {y:.1f})" fill="{fill}" '
                f'stroke="{OUT}" stroke-width="{sw}"/>')
    return "".join(out)


def falcon(cx, cy, s, fill, sw=2.2):
    """Stylised falcon head, facing right, geometric."""
    d = (f"M{cx - 26*s:.1f},{cy + 20*s:.1f} "
         f"Q{cx - 30*s:.1f},{cy - 10*s:.1f} {cx - 6*s:.1f},{cy - 20*s:.1f} "
         f"Q{cx + 6*s:.1f},{cy - 24*s:.1f} {cx + 12*s:.1f},{cy - 14*s:.1f} "
         f"L{cx + 30*s:.1f},{cy - 8*s:.1f} L{cx + 14*s:.1f},{cy - 1*s:.1f} "
         f"Q{cx + 16*s:.1f},{cy + 6*s:.1f} {cx + 6*s:.1f},{cy + 8*s:.1f} "
         f"L{cx + 2*s:.1f},{cy + 22*s:.1f} Z")
    eye = (f'<circle cx="{cx + 2*s:.1f}" cy="{cy - 10*s:.1f}" r="{3.4*s:.1f}" '
           f'fill="{DK}"/>')
    return (f'<path d="{d}" fill="{fill}" stroke="{OUT}" stroke-width="{sw}" '
            f'stroke-linejoin="round"/>{eye}')


def plate(cx, cy, r, k, sw=3.4):
    """Rounded hexagon plate."""
    import math
    pts = []
    for i in range(6):
        a = math.radians(60 * i - 90)
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a) * 1.02))
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"
    return (f'<path d="{d}" fill="url(#plate)" stroke="{metal(k)}" stroke-width="{sw}" '
            'stroke-linejoin="round"/>')


def shield(cx, cy, w, h, k, sw=3.2):
    d = (f"M{cx - w/2:.1f},{cy - h/2:.1f} L{cx + w/2:.1f},{cy - h/2:.1f} "
         f"L{cx + w/2:.1f},{cy + h*0.10:.1f} Q{cx + w/2:.1f},{cy + h*0.42:.1f} "
         f"{cx:.1f},{cy + h/2:.1f} Q{cx - w/2:.1f},{cy + h*0.42:.1f} "
         f"{cx - w/2:.1f},{cy + h*0.10:.1f} Z")
    return (f'<path d="{d}" fill="{metal(k)}" stroke="{OUT}" stroke-width="{sw}" '
            'stroke-linejoin="round"/>')
