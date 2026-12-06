"""Review boards for the final game icon pack."""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import logos

TMP = Path("/tmp/giboard"); TMP.mkdir(parents=True, exist_ok=True)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def ar(text, px, color, weight=700):
    w = int(px * len(text) * 1.5) + 80
    h = int(px * 2.7) + 40
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}">'
           f'<text x="{w/2}" y="{h*0.72}" text-anchor="middle" font-family="Noto Kufi Arabic" '
           f'font-size="{px}" font-weight="{weight}" fill="{color}">{text}</text></svg>')
    im = logos.render(svg, TMP / "ar.png", w, h)
    return im.crop(im.getchannel("A").getbbox())

M = json.load(open(ROOT / "manifest.json"))
by = {}
for it in M["items"]:
    by.setdefault(it["group"], []).append(it)

# ---------------------------------------------------------------- weapons board
cols, cw, ch = 6, 300, 250
weps = by["weapons"]
rows = (len(weps) + cols - 1) // cols
W, H = cols * cw + 60, 120 + rows * ch
b = Image.new("RGB", (W, H), (22, 24, 26))
t = ar("أسلحة اللعبة — ٣٣", 34, "#D6B06A"); b.paste(t, (30, 26), t)
f = ImageFont.truetype(FONT, 20)
d = ImageDraw.Draw(b)
for i, it in enumerate(weps):
    x = 30 + (i % cols) * cw; y = 100 + (i // cols) * ch
    ic = Image.open(ROOT / it["file"]).convert("RGBA").resize((220, 220), Image.LANCZOS)
    b.paste(ic, (x + 20, y), ic)
    d.text((x + cw // 2 - 20, y + 214), it["id"], font=f, fill=(230, 214, 176), anchor="ma")
b.save(ROOT / "boards" / "board_weapons.png")

# ---------------------------------------------------------------- extra board
groups = [("items", "السكين والقنبلة"), ("modes", "أوضاع اللعب"), ("maps", "الخرائط")]
cols, cw, ch = 6, 260, 250
W = cols * cw + 60
H = 110 + sum(120 + ((len(by[g]) + cols - 1) // cols) * ch for g, _ in groups)
b = Image.new("RGB", (W, H), (22, 24, 26))
t = ar("أيقونات إضافية — أوضاع وخرائط", 34, "#D6B06A"); b.paste(t, (30, 26), t)
y = 100
for g, title in groups:
    h = ar(title, 26, "#C9A24B"); b.paste(h, (30, y), h); y += 46
    for i, it in enumerate([x for x in by[g] if x.get("name_ar")]):
        x = 30 + (i % cols) * cw; yy = y + (i // cols) * ch
        ic = Image.open(ROOT / it["file"]).convert("RGBA").resize((190, 190), Image.LANCZOS)
        b.paste(ic, (x + 30, yy), ic)
        lbl = ar(it["name_ar"], 20, "#F0E2C0")
        b.paste(lbl, (x + 125 - lbl.width // 2, yy + 192), lbl)
        d.text((x + 125, yy + 224), it["id"], font=ImageFont.truetype(FONT, 15),
               fill=(150, 158, 164), anchor="ma")
    y += ((len(by[g]) + cols - 1) // cols) * ch + 40
b.crop((0, 0, W, y)).save(ROOT / "boards" / "board_extra.png")
print("ok")
