"""Render the gear/HUD icon set + review board."""
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, "/downloads/saqr-midan-identity/src")
import gear  # noqa: E402
import logos  # noqa: E402

ROOT = Path("/downloads/saqr-midan-gear")
SVG = ROOT / "svg"
PNG = ROOT / "png"
TMP = Path("/tmp/gearbuild")
for d in (SVG, PNG, TMP):
    d.mkdir(parents=True, exist_ok=True)

AR = "Noto Kufi Arabic"
FONTB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

ITEMS = []
for k, ar in [("red_dot", "نقطة حمراء"), ("scope_2x", "منظار ٢×"),
              ("scope_4x", "منظار ٤×"), ("scope_8x", "منظار ٨×")]:
    ITEMS.append(("scopes", k, ar, lambda k=k: gear.scope(k)))
for k, ar in [("suppressor", "كاتم صوت"), ("compensator", "كومبنسيتر"),
              ("foregrip", "مقبض أمامي"), ("ext_mag", "مخزن ممتد")]:
    ITEMS.append(("attachments", k, ar, None))
for k, ar in [("bandage", "ضمادة"), ("first_aid", "طقم إسعاف"),
              ("painkiller", "مسكن"), ("energy_drink", "مشروب طاقة")]:
    ITEMS.append(("healing", k, ar, None))
for lv in (1, 2, 3):
    ITEMS.append(("armor", f"vest_{lv}", f"درع {lv}", None))
for lv in (1, 2, 3):
    ITEMS.append(("armor", f"helmet_{lv}", f"خوذة {lv}", None))
for lv in (1, 2, 3):
    ITEMS.append(("armor", f"backpack_{lv}", f"شنطة {lv}", None))
for k, ar in [("frag", "قنبلة يدوية"), ("smoke", "دخان"), ("flash", "فلاش"),
              ("molotov", "مولوتوف"), ("mine", "لغم")]:
    ITEMS.append(("grenades", k, ar, None))
for k, ar in [("ammo_9mm", "ذخيرة ٩مم"), ("ammo_556", "ذخيرة ٥.٥٦"),
              ("ammo_762", "ذخيرة ٧.٦٢"), ("ammo_300", "ذخيرة ٣٠٠ قناص"),
              ("ammo_12g", "ذخيرة شوزن"), ("ammo_45acp", "ذخيرة ٤٥")]:
    ITEMS.append(("ammo", k, ar, None))
for k, ar in [("hud_health", "صحة"), ("hud_armor", "درع"), ("hud_stamina", "ستامينا"),
              ("hud_compass", "بوصلة"), ("hud_hit", "علامة إصابة")]:
    ITEMS.append(("hud", k, ar, None))


def body_for(group, key, fn):
    if fn:
        return fn()
    if group == "attachments":
        return {"suppressor": gear.suppressor, "compensator": gear.compensator,
                "foregrip": gear.foregrip, "ext_mag": gear.ext_mag}[key]()
    if group == "healing":
        return {"bandage": gear.bandage, "first_aid": gear.first_aid,
                "painkiller": gear.painkiller, "energy_drink": gear.energy_drink}[key]()
    if group == "armor":
        kind, lv = key.rsplit("_", 1)
        return {"vest": gear.vest, "helmet": gear.helmet,
                "backpack": gear.backpack}[kind](int(lv))
    if group == "grenades":
        return {"frag": gear.frag, "smoke": gear.smoke, "flash": gear.flash,
                "molotov": gear.molotov, "mine": gear.mine}[key]()
    if group == "ammo":
        return gear.ammo(key)
    return gear.hud(key)


def ar_png(text, px, color, weight=700, pad=30):
    w = int(px * len(text) * 1.5) + pad * 2
    h = int(px * 2.7) + pad
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
           f'viewBox="0 0 {w} {h}"><text x="{w/2}" y="{h*0.72}" text-anchor="middle" '
           f'font-family="{AR}" font-size="{px}" font-weight="{weight}" '
           f'fill="{color}">{text}</text></svg>')
    im = logos.render(svg, TMP / "ar.png", w, h)
    return im.crop(im.getchannel("A").getbbox())


def paste_ar(base, text, x, y, px, color, weight=700, center=None):
    im = ar_png(text, px, color, weight)
    if center is not None:
        x = center - im.width // 2
    base.paste(im, (x, y), im)


def render_all():
    for group, key, ar, fn in ITEMS:
        body = body_for(group, key, fn)
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" '
               'viewBox="0 0 128 128">%s%s</svg>' % (gear.DEFS, body))
        p = SVG / f"{key}.svg"
        p.write_text(svg)
        subprocess.run(["magick", "-background", "none", "-density", "300", str(p),
                        "-resize", "256x256", "-strip", str(PNG / f"{key}.png")],
                       check=True, capture_output=True)
    return len(ITEMS)


def board():
    groups = ["scopes", "attachments", "healing", "armor", "grenades", "ammo", "hud"]
    titles = {"scopes": "مشاهد", "attachments": "إضافات", "healing": "علاج",
              "armor": "دروع وخوذ وشنط", "grenades": "قنابل", "ammo": "ذخيرة",
              "hud": "أيقونات HUD"}
    cols, cw, ch = 6, 300, 300
    rows = sum((len([i for i in ITEMS if i[0] == g]) + cols - 1) // cols for g in groups)
    H = 150 + rows * ch + 60 * len(groups) + 40
    im = Image.new("RGB", (cols * cw + 88, H), (13, 10, 8))
    d = ImageDraw.Draw(im)
    f_t = ImageFont.truetype(FONTB, 46)
    d.text((44, 24), "MIDAN SAQR", font=f_t, fill=(233, 214, 176))
    lw = d.textlength("MIDAN SAQR", font=f_t)
    paste_ar(im, "ميدان صقر", 44 + int(lw) + 40, 16, 48, "#E9D6B0")
    paste_ar(im, f"أيقونات الشنطة والمعدات — {len(ITEMS)} أيقونة، ٢٥٦×٢٥٦ شفاف",
             44, 92, 24, "#9E8A6C", weight=500)
    y = 150
    for g in groups:
        items = [i for i in ITEMS if i[0] == g]
        paste_ar(im, titles[g], 44, y, 26, "#D6B06A")
        d.line([(44 + 190, y + 20), (im.width - 44, y + 20)], fill=(58, 46, 32), width=1)
        y += 48
        for i, (_, key, ar, _fn) in enumerate(items):
            x = 44 + (i % cols) * cw
            yy = y + (i // cols) * ch
            ic = Image.open(PNG / f"{key}.png").convert("RGBA").resize((150, 150),
                                                                      Image.LANCZOS)
            im.paste(ic, (x + (cw - 150) // 2, yy + 14), ic)
            paste_ar(im, ar, x, yy + 176, 18, "#C9B696", center=x + cw // 2)
        y += ((len(items) + cols - 1) // cols) * ch + 12
    out = ROOT / "board_gear.png"
    im.crop((0, 0, im.width, y + 20)).save(out)
    return out


if __name__ == "__main__":
    n = render_all()
    print("rendered", n)
    b = board()
    print(b, Image.open(b).size)