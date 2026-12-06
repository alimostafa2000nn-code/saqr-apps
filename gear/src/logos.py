"""Build the ميدان صقر logo concepts.

Outputs fixed-size canvases with a transparent background:
  logo<n>_<kind>_horizontal.png   1200 x 400
  logo<n>_<kind>_square.png        800 x 800
"""
import math
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

OUT = Path("/downloads/saqr-midan-identity")
TMP = Path("/tmp/logo")
TMP.mkdir(parents=True, exist_ok=True)

SAND_STOPS = ('<stop offset="0" stop-color="#F4E0B4"/>'
              '<stop offset="0.42" stop-color="#DDB87C"/>'
              '<stop offset="1" stop-color="#A87C3C"/>')
BRASS_STOPS = ('<stop offset="0" stop-color="#E8CC96"/>'
               '<stop offset="0.5" stop-color="#C39A57"/>'
               '<stop offset="1" stop-color="#7E5F2C"/>')

FONT = "Noto Kufi Arabic"
WORD = "ميدان صقر"
SS = 2  # supersample factor


def render(svg_text, out, w, h):
    p = TMP / "t.svg"
    p.write_text(svg_text)
    subprocess.run(["magick", "-background", "none", str(p), str(out)], check=True,
                   capture_output=True)
    return Image.open(out).convert("RGBA")


def text_png(text, font_size, fill_stops=SAND_STOPS, weight=700, pad=60, name="text"):
    est_w = int(font_size * len(text) * 1.25) + pad * 2
    est_h = int(font_size * 2.4) + pad * 2
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{est_w}" height="{est_h}" '
           f'viewBox="0 0 {est_w} {est_h}">'
           f'<defs><linearGradient id="f" x1="0" y1="0" x2="0.2" y2="1">{fill_stops}</linearGradient></defs>'
           f'<text x="{est_w / 2}" y="{est_h * 0.70}" text-anchor="middle" '
           f'font-family="{FONT}" font-size="{font_size}" font-weight="{weight}" '
           f'fill="url(#f)">{text}</text></svg>')
    im = render(svg, TMP / f"{name}.png", est_w, est_h)
    bb = im.getchannel("A").getbbox()
    return im.crop(bb)


def stacked(name, size, gap_ratio=0.14):
    a = text_png("ميدان", size, name=f"{name}_w1")
    b = text_png("صقر", size, name=f"{name}_w2")
    gap = int(size * gap_ratio)
    w = max(a.width, b.width)
    out = Image.new("RGBA", (w, a.height + gap + b.height), (0, 0, 0, 0))
    out.alpha_composite(a, ((w - a.width) // 2, 0))
    out.alpha_composite(b, ((w - b.width) // 2, a.height + gap))
    return out


def medallion(size, src=Path("/downloads/icon_c3_raw.png")):
    im = Image.open(src).convert("RGB")
    mask = im.convert("L").point(lambda v: 255 if v > 135 else 0)
    x0, y0, x1, y1 = mask.getbbox()
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    r = max(x1 - x0, y1 - y0) / 2 * 1.015
    box = (int(cx - r), int(cy - r), int(cx + r), int(cy + r))
    crop = im.crop(box).resize((size * 2, size * 2), Image.LANCZOS)
    m = Image.new("L", crop.size, 0)
    ImageDraw.Draw(m).ellipse((0, 0, crop.size[0] - 1, crop.size[1] - 1), fill=255)
    out = crop.convert("RGBA")
    out.putalpha(m.filter(ImageFilter.GaussianBlur(1.5)))
    return out.resize((size, size), Image.LANCZOS)


def rule(w, h, color="#C39A57"):
    im = Image.new("RGBA", (max(w, 2), h), (0, 0, 0, 0))
    ImageDraw.Draw(im).rectangle((0, 0, im.width - 1, h - 1), fill=color)
    return im


def dune_line(width, height, color="#C39A57", thickness=6):
    im = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pts = []
    for i in range(0, width + 1, 2):
        t = i / width
        y = height * 0.66 - math.sin(t * math.pi * 1.15) * height * 0.26
        pts.append((i, y))
    for i in range(len(pts) - 1):
        d.line([pts[i], pts[i + 1]], fill=color, width=thickness)
    return im


def paste_center(canvas, im, cx, cy):
    canvas.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))


def shield_png(w, h, name="shield"):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
           f'viewBox="0 0 {w} {h}">'
           f'<defs><linearGradient id="b" x1="0" y1="0" x2="0.2" y2="1">{BRASS_STOPS}</linearGradient></defs>'
           f'<path d="M10,10 L{w - 10},10 L{w - 10},{h * 0.58} '
           f'C{w - 10},{h * 0.80} {w * 0.70},{h - 14} {w / 2},{h - 6} '
           f'C{w * 0.30},{h - 14} 10,{h * 0.80} 10,{h * 0.58} Z" '
           f'fill="none" stroke="url(#b)" stroke-width="{max(5, int(w * 0.006))}"/></svg>')
    return render(svg, TMP / f"{name}.png", w, h)


# ---------------------------------------------------------------- horizontal
def horizontal(kind, W=2400, H=800):
    c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    if kind == "crest":
        med = medallion(int(H * 0.70))
        left = int(W * 0.04)
        c.alpha_composite(med, (left, (H - med.height) // 2))
        txt = text_png(WORD, int(H * 0.46), name=f"{kind}_h")
        tx = left + med.width + int(W * 0.05)
        paste_center(c, txt, tx + txt.width / 2, H * 0.48)
        c.alpha_composite(rule(txt.width + int(W * 0.02), 5),
                          (tx - int(W * 0.01), int(H * 0.33)))
        c.alpha_composite(rule(int(txt.width * 0.6), 5), (tx, int(H * 0.655)))
    elif kind == "type":
        txt = text_png(WORD, int(H * 0.52), name=f"{kind}_h")
        paste_center(c, txt, W * 0.5, H * 0.44)
        dl = dune_line(int(txt.width * 1.06), int(H * 0.15))
        c.alpha_composite(dl, (int(W * 0.5 - dl.width / 2), int(H * 0.60)))
    else:  # shield
        sh_w, sh_h = int(H * 0.66), int(H * 0.86)
        sh = shield_png(sh_w, sh_h, "sh_h")
        c.alpha_composite(sh, (int(W * 0.04), (H - sh_h) // 2))
        txt = text_png(WORD, int(H * 0.34), name=f"{kind}_h")
        paste_center(c, txt, W * 0.04 + sh_w / 2, H * 0.44)
        med = medallion(int(H * 0.26))
        paste_center(c, med, W * 0.04 + sh_w / 2, H * 0.71)
    return c


# ---------------------------------------------------------------- square
def square(kind, S=1600):
    c = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    if kind == "crest":
        med = medallion(int(S * 0.46))
        c.alpha_composite(med, ((S - med.width) // 2, int(S * 0.055)))
        txt = stacked(f"{kind}_s", int(S * 0.155))
        paste_center(c, txt, S * 0.5, S * 0.72)
        c.alpha_composite(rule(int(txt.width * 1.1), 5),
                          (int(S * 0.5 - txt.width * 0.55), int(S * 0.925)))
    elif kind == "type":
        txt = stacked(f"{kind}_s", int(S * 0.20))
        paste_center(c, txt, S * 0.5, S * 0.38)
        dl = dune_line(int(txt.width * 1.05), int(S * 0.085))
        c.alpha_composite(dl, (int(S * 0.5 - dl.width / 2), int(S * 0.62)))
    else:  # shield
        sh_w, sh_h = int(S * 0.74), int(S * 0.86)
        sh = shield_png(sh_w, sh_h, "sh_s")
        c.alpha_composite(sh, (int((S - sh_w) / 2), int(S * 0.06)))
        txt = stacked(f"{kind}_s", int(S * 0.125))
        paste_center(c, txt, S * 0.5, S * 0.41)
        med = medallion(int(S * 0.26))
        paste_center(c, med, S * 0.5, S * 0.72)
    return c


if __name__ == "__main__":
    for kind, num in (("crest", 1), ("type", 2), ("shield", 3)):
        h = horizontal(kind).resize((1200, 400), Image.LANCZOS)
        h.save(OUT / "logos" / f"logo{num}_{kind}_horizontal.png", optimize=True)
        s = square(kind).resize((800, 800), Image.LANCZOS)
        s.save(OUT / "logos" / f"logo{num}_{kind}_square.png", optimize=True)
        print(kind, h.size, s.size)
