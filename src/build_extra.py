"""Rank badges + locked variants for modes and maps; updates manifest and boards."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import ranks as R, badges as B, logos
import screens as S

TMP = Path("/tmp/giextra"); TMP.mkdir(parents=True, exist_ok=True)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def rsvg(svg_text, out, w):
    p = TMP / "_t.svg"; p.write_text(svg_text)
    subprocess.run(["magick", "-background", "none", "-density", "600", str(p),
                    "-resize", f"{w}x{w}", "-strip", str(out)], check=True, capture_output=True)

def ar(text, px, color, weight=700):
    w = int(px * len(text) * 1.5) + 80; h = int(px * 2.7) + 40
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}">'
           f'<text x="{w/2}" y="{h*0.72}" text-anchor="middle" font-family="Noto Kufi Arabic" '
           f'font-size="{px}" font-weight="{weight}" fill="{color}">{text}</text></svg>')
    im = logos.render(svg, TMP / "ar.png", w, h)
    return im.crop(im.getchannel("A").getbbox())

# ---------------------------------------------------------------- ranks
def do_ranks():
    out = []
    for rid, name, spec in R.RANKS:
        svg = R.svg(spec)
        (ROOT / "svg" / f"{rid}.svg").write_text(svg)
        rsvg(svg, ROOT / "png/ranks" / f"{rid}.png", 256)
        Image.open(ROOT / "png/ranks" / f"{rid}.png").convert("RGBA").resize((64, 64), Image.LANCZOS).save(
            ROOT / "64/ranks" / f"{rid}.png")
        out.append({"id": rid, "group": "ranks", "name_ar": name, "file": f"png/ranks/{rid}.png",
                    "file_64": f"64/ranks/{rid}.png", "proposed": False})
    return out

# ---------------------------------------------------------------- lock glyph
def lock_svg():
    e = [f'<path d="M46,64 L46,48 Q46,24 64,24 Q82,24 82,48 L82,64" fill="none" stroke="#0B1013" stroke-width="16" stroke-linecap="round"/>',
         f'<path d="M46,64 L46,48 Q46,24 64,24 Q82,24 82,48 L82,64" fill="none" stroke="#B7C0C5" stroke-width="9" stroke-linecap="round"/>',
         '<rect x="30" y="62" width="68" height="48" rx="9" fill="#9AA5AB" stroke="#0B1013" stroke-width="4"/>',
         '<rect x="36" y="68" width="56" height="10" rx="5" fill="#C7D0D4" opacity="0.6"/>',
         '<circle cx="64" cy="84" r="7" fill="#2A3238"/>',
         '<rect x="61" y="86" width="6" height="14" rx="3" fill="#2A3238"/>']
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">'
            f'{"".join(e)}</svg>')

def do_locked(groups=("modes", "maps")):
    rsvg(lock_svg(), TMP / "lock.png", 512)
    lock = Image.open(TMP / "lock.png").convert("RGBA")
    out = []
    for g in groups:
        for p in sorted((ROOT / "png" / g).glob("icon_*.png")):
            if p.stem.endswith("_locked"):
                continue
            im = Image.open(p).convert("RGBA")
            # grey it down
            grey = im.convert("LA").convert("RGBA")
            grey.putalpha(im.getchannel("A"))
            base = Image.blend(im, grey, 0.85)
            scrim = Image.new("RGBA", im.size, (12, 14, 16, 110))
            base = Image.alpha_composite(base, Image.composite(scrim, Image.new("RGBA", im.size, (0, 0, 0, 0)),
                                                               im.getchannel("A")))
            lk = lock.resize((int(im.width * 0.46), int(im.height * 0.46)), Image.LANCZOS)
            base.alpha_composite(lk, ((im.width - lk.width) // 2, int(im.height * 0.30)))
            dst = ROOT / "png" / g / f"{p.stem}_locked.png"
            base.save(dst)
            base.resize((64, 64), Image.LANCZOS).save(ROOT / "64" / g / f"{p.stem}_locked.png")
            out.append({"id": p.stem.replace("icon_", "") + "_locked", "group": g,
                        "locked": True, "of": p.stem.replace("icon_", ""),
                        "file": f"png/{g}/{p.stem}_locked.png", "file_64": f"64/{g}/{p.stem}_locked.png",
                        "proposed": True})
    return out

# ---------------------------------------------------------------- boards
def board_ranks():
    cols, cw, ch = 10, 220, 250
    b = Image.new("RGB", (cols * cw + 60, 120 + 2 * ch), (22, 24, 26))
    t = ar("شارات الرتب — ٢٠ رتبة بالترتيب", 34, "#D6B06A"); b.paste(t, (30, 26), t)
    f = ImageFont.truetype(FONT, 17)
    d = ImageDraw.Draw(b)
    for i, (rid, name, spec) in enumerate(R.RANKS):
        x = 30 + (i % cols) * cw; y = 100 + (i // cols) * ch
        ic = Image.open(ROOT / "png/ranks" / f"{rid}.png").convert("RGBA").resize((180, 180), Image.LANCZOS)
        b.paste(ic, (x + 20, y), ic)
        lbl = ar(name, 19, "#F0E2C0")
        b.paste(lbl, (x + 110 - lbl.width // 2, y + 184), lbl)
        d.text((x + 110, y + 216), f"{i+1}", font=f, fill=(150, 158, 164), anchor="ma")
    b.save(ROOT / "boards" / "board_ranks.png")

def board_locked(locked):
    items = [it for it in locked]
    cols, cw, ch = 6, 240, 250
    rows = (len(items) + cols - 1) // cols
    b = Image.new("RGB", (cols * cw + 60, 120 + rows * ch), (22, 24, 26))
    t = ar("نسخ مقفولة — أوضاع وخرائط", 34, "#D6B06A"); b.paste(t, (30, 26), t)
    f = ImageFont.truetype(FONT, 14)
    d = ImageDraw.Draw(b)
    for i, it in enumerate(items):
        x = 30 + (i % cols) * cw; y = 100 + (i // cols) * ch
        ic = Image.open(ROOT / it["file"]).convert("RGBA").resize((180, 180), Image.LANCZOS)
        b.paste(ic, (x + 20, y), ic)
        d.text((x + 110, y + 190), it["id"], font=f, fill=(230, 214, 176), anchor="ma")
    b.save(ROOT / "boards" / "board_locked.png")

def main():
    for d in ("png/ranks", "64/ranks"):
        (ROOT / d).mkdir(parents=True, exist_ok=True)
    m = json.loads((ROOT / "manifest.json").read_text())
    items = [it for it in m["items"] if it["group"] != "ranks" and not it.get("locked")]
    ranks = do_ranks()
    locked = do_locked()
    m["items"] = items + ranks + locked
    m["count"] = len(m["items"])
    m["counts"] = {"weapons": 33, "items": 2, "modes": 5, "maps": 6, "ranks": 20, "locked": len(locked)}
    (ROOT / "manifest.json").write_text(json.dumps(m, ensure_ascii=False, indent=2))
    board_ranks(); board_locked(locked)
    print("ranks", len(ranks), "locked", len(locked), "total", m["count"])

if __name__ == "__main__":
    main()
