"""Screens pack rebuild: result banners + kill-feed icons + UI icons.
The three photographic loading plates were generated images and are not rebuilt here.
"""
import json, subprocess, sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
S_ROOT = Path("/downloads/saqr-midan-screens")
sys.path.insert(0, str(HERE))
import screens as S
import logos

TMP = Path("/tmp/scr2"); TMP.mkdir(parents=True, exist_ok=True)
for d in ("svg", "banners", "icons", "boards", "loading"):
    (S_ROOT / d).mkdir(parents=True, exist_ok=True)

def rsvg(svg, out, w, h):
    p = TMP / "_s.svg"; p.write_text(svg)
    subprocess.run(["magick", "-background", "none", "-density", "200", str(p),
                    "-resize", f"{w}x{h}", "-strip", str(out)], check=True, capture_output=True)

for k, v in (("victory", True), ("defeat", False)):
    svg = S.banner(v, True)
    (S_ROOT / "svg" / f"banner_{k}.svg").write_text(svg)
    rsvg(svg, S_ROOT / "banners" / f"banner_{k}_1920x600.png", 1920, 600)

ICONS = [("ev_kill", "قتل عادي", S.ev_kill), ("ev_headshot", "هيدشوت", S.ev_headshot),
         ("ev_knife", "سكين", S.ev_knife), ("ev_grenade", "قنبلة", S.ev_grenade),
         ("ev_fall", "سقوط", S.ev_fall), ("ev_heal", "إسعاف", S.ev_heal),
         ("ui_replay", "إعادة اللعب", S.ui_replay), ("ui_exit", "خروج", S.ui_exit),
         ("ui_next", "التالي", S.ui_next)]
for k, ar, fn in ICONS:
    svg = S.icon_svg(fn())
    (S_ROOT / "svg" / f"{k}.svg").write_text(svg)
    rsvg(svg, S_ROOT / "icons" / f"{k}.png", 256, 256)

def ar_txt(text, px, color):
    w = int(px * len(text) * 1.5) + 80; h = int(px * 2.7) + 40
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}">'
           f'<text x="{w/2}" y="{h*0.72}" text-anchor="middle" font-family="Noto Kufi Arabic" '
           f'font-size="{px}" font-weight="700" fill="{color}">{text}</text></svg>')
    im = logos.render(svg, TMP / "ar.png", w, h)
    return im.crop(im.getchannel("A").getbbox())

W, H = 1500, 900
b = Image.new("RGB", (W, H), (22, 24, 26))
t = ar_txt("لافتات وأيقونات النهاية", 32, "#D6B06A"); b.paste(t, (40, 30), t)
for j, k in enumerate(("victory", "defeat")):
    im = Image.open(S_ROOT / "banners" / f"banner_{k}_1920x600.png").convert("RGBA").resize((700, 219), Image.LANCZOS)
    b.paste(im, (40 + j * 720, 100), im)
for i, (k, ar, _) in enumerate(ICONS):
    x = 60 + i * 155; im = Image.open(S_ROOT / "icons" / f"{k}.png").convert("RGBA").resize((120, 120), Image.LANCZOS)
    b.paste(im, (x, 400), im)
    a = ar_txt(ar, 17, "#F0E2C0"); b.paste(a, (x + 60 - a.width // 2, 535), a)
b.crop((0, 0, W, 600)).save(S_ROOT / "boards" / "board_screens.png")

m = {"pack": "ميدان صقر — شاشات الانتقال والنهاية",
     "banners": [{"id": f"banner_{k}", "file": f"banners/banner_{k}_1920x600.png"} for k in ("victory", "defeat")],
     "icons": [{"id": k, "name_ar": ar, "file": f"icons/{k}.png", "size": "256x256", "proposed": True} for k, ar, _ in ICONS],
     "notes": "اللافتتان ١٩٢٠×٦٠٠ بخلفية شفافة وفيهم الكلمة العربية و MIDAN SAQR. شاشات التحميل الـ٣ كانت صور مولّدة ومش موجودة في إعادة البناء دي."}
(S_ROOT / "manifest.json").write_text(json.dumps(m, ensure_ascii=False, indent=2))
print("ok")
