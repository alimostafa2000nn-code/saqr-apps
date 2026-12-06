"""Reticle overlays: 512x512 RGBA PNG, transparent background.

No Arabic text anywhere - only Latin digits and the multiplication sign.
Drawn at 4x and downsampled for clean thin lines.
"""
import os

from PIL import Image, ImageDraw, ImageFont

S = 4                      # supersample factor
SZ = 512
FONTB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

RED = (232, 32, 24)
BLACK = (0, 0, 0)


def _canvas():
    im = Image.new("RGBA", (SZ * S, SZ * S), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def _glow(dr, cx, cy, r_core, color, steps=9, rmax=None):
    """Soft bloom behind a lit element."""
    rmax = rmax or r_core * 4.0
    for i in range(steps, 0, -1):
        t = i / steps
        r = r_core + (rmax - r_core) * t
        a = int(52 * (1 - t) ** 2.2)
        if a <= 0:
            continue
        dr.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color + (a,))


def reticle_red_dot():
    im, dr = _canvas()
    c = SZ * S / 2.0
    core = 4.6 * S
    _glow(dr, c, c, core, RED, steps=12, rmax=core * 4.2)
    dr.ellipse([c - core, c - core, c + core, c + core], fill=RED + (255,))
    dr.ellipse([c - core * 0.45, c - core * 0.45, c + core * 0.45, c + core * 0.45],
               fill=(255, 170, 150, 255))
    return im


def reticle_holo():
    im, dr = _canvas()
    c = SZ * S / 2.0
    r = 118.0 * S
    w = 2.6 * S
    # bloom around the ring
    for i in range(10, 0, -1):
        t = i / 10.0
        a = int(34 * (1 - t) ** 2.0)
        if a <= 0:
            continue
        rr = r + t * 7.0 * S
        dr.ellipse([c - rr, c - rr, c + rr, c + rr], outline=RED + (a,), width=int(w * 2.2))
    dr.ellipse([c - r, c - r, c + r, c + r], outline=RED + (255,), width=int(w))
    # 12 o'clock index tick
    dr.line([c, c - r - 10 * S, c, c - r + 12 * S], fill=RED + (255,), width=int(w * 0.9))
    return im


def _num(dr, x, y, txt, size, alpha=215, font=FONT, anchor="mm"):
    f = ImageFont.truetype(font, int(size * S))
    dr.text((x, y), txt, font=f, fill=BLACK + (alpha,), anchor=anchor)


def reticle_scope(mag, ticks=6):
    """Duplex crosshair: fine centre cross, heavy outer posts, mil ladder."""
    im, dr = _canvas()
    c = SZ * S / 2.0
    field = 244.0 * S
    thin = max(1, int(1.9 * S))
    post = int(7.0 * S)
    a_line = 236

    # field-stop ring
    dr.ellipse([c - field, c - field, c + field, c + field],
               outline=BLACK + (150,), width=max(1, int(1.2 * S)))

    # fine cross through the centre
    dr.line([c - field, c, c + field, c], fill=BLACK + (a_line,), width=thin)
    dr.line([c, c - field, c, c + field], fill=BLACK + (a_line,), width=thin)

    # heavy posts (from 58% of the field radius outward)
    p0 = 0.58 * field
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        dr.line([c + dx * p0, c + dy * p0, c + dx * field, c + dy * field],
                fill=BLACK + (a_line,), width=post)

    # mil ladder below centre and windage ticks
    step = 0.115 * field
    for i in range(1, ticks + 1):
        y = c + i * step
        if y > c + p0:
            break
        dr.line([c - 9 * S, y, c + 9 * S, y], fill=BLACK + (a_line,), width=thin)
    for i in range(1, ticks + 1):
        for sgn in (-1, 1):
            x = c + sgn * i * step
            if abs(x - c) > p0:
                break
            dr.line([x, c - 8 * S, x, c + 8 * S], fill=BLACK + (a_line,), width=thin)

    # magnification label, lower left inside the field
    lab = ("%g" % mag) + "\u00d7"
    _num(dr, c - field * 0.52, c + field * 0.60, lab, 40, alpha=230, font=FONTB, anchor="lm")
    return im


SPECS = [
    ("reticle_red_dot", reticle_red_dot, 1.0),
    ("reticle_holo", reticle_holo, 1.0),
    ("reticle_2x", lambda: reticle_scope(2, 4), 2.0),
    ("reticle_3x", lambda: reticle_scope(3, 5), 3.0),
    ("reticle_4x", lambda: reticle_scope(4, 6), 4.0),
    ("reticle_6x", lambda: reticle_scope(6, 7), 6.0),
    ("reticle_8x", lambda: reticle_scope(8, 8), 8.0),
]


def build_all(outdir):
    os.makedirs(outdir, exist_ok=True)
    rows = []
    for name, fn, mag in SPECS:
        im = fn().resize((SZ, SZ), Image.LANCZOS)
        path = os.path.join(outdir, name + ".png")
        im.save(path)
        rows.append(dict(id=name, file=os.path.basename(path), zoom_factor=mag,
                         size=[SZ, SZ], mode="RGBA"))
        print("%-18s %d bytes" % (name, os.path.getsize(path)))
    return rows


if __name__ == "__main__":
    build_all("/downloads/meidan_saqr_optics/reticles")
