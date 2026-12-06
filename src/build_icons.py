"""ميدان صقر — final game icon pack: 33 weapons + knife/grenade + 5 modes + 6 maps.
256x256 PNG transparent, plus a 64x64 performance copy. Same steel/brass language.
"""
import json, math, subprocess, sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import wlib, wspecs, gear, logos
import screens as S

TMP = Path("/tmp/gibuild"); TMP.mkdir(parents=True, exist_ok=True)

def rsvg(svg_text, out, w, h=None):
    p = TMP / "_t.svg"; p.write_text(svg_text)
    subprocess.run(["magick", "-background", "none", "-density", "600", str(p),
                    "-resize", f"{w}x{h or w}", "-strip", str(out)], check=True, capture_output=True)

def square(src_png, out256, out64, canvas=512):
    im = Image.open(src_png).convert("RGBA")
    if im.width > im.height:
        im = im.resize((canvas, max(1, int(im.height * canvas / im.width))), Image.LANCZOS)
    else:
        im = im.resize((max(1, int(im.width * canvas / im.height)), canvas), Image.LANCZOS)
    c = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))
    c.paste(im, ((canvas - im.width) // 2, (canvas - im.height) // 2), im)
    c.resize((256, 256), Image.LANCZOS).save(out256)
    c.resize((64, 64), Image.LANCZOS).save(out64)

# ---------------------------------------------------------------- weapons
WNAMES = {
 "m416": ("بندقية آلية", "M416", "الموزون"), "akm": ("بندقية آلية", "AKM", "الشرِس"),
 "scar_l": ("بندقية آلية", "SCAR-L", "الخفيف"), "m16a4": ("بندقية آلية", "M16A4", "الثابت"),
 "g36c": ("بندقية آلية", "G36C", "المرن"), "beryl_m762": ("بندقية آلية", "Beryl M762", "الصلب"),
 "qbz95": ("بندقية آلية", "QBZ95", "الشرقي"), "groza": ("بندقية آلية", "Groza", "القريب"),
 "kar98k": ("قناصة", "Kar98k", "العتيق"), "m24": ("قناصة", "M24", "الهادي"),
 "awm": ("قناصة", "AWM", "الثقيل"), "mosin": ("قناصة", "Mosin", "الصياد"),
 "ump45": ("رشاش صغير", "UMP45", "المتين"), "vector": ("رشاش صغير", "Vector", "السريع"),
 "micro_uzi": ("رشاش صغير", "Micro UZI", "اللسعة"), "tommy_gun": ("رشاش صغير", "Tommy Gun", "الأثري"),
 "mp5k": ("رشاش صغير", "MP5K", "الدقيق"), "mini14": ("بندقية قنص خفيفة", "Mini14", "السلس"),
 "sks": ("بندقية قنص خفيفة", "SKS", "المتوسط"), "slr": ("بندقية قنص خفيفة", "SLR", "الضاغط"),
 "vss": ("بندقية قنص خفيفة", "VSS", "الهامس"), "mk14": ("بندقية قنص خفيفة", "Mk14", "الصارم"),
 "m249": ("رشاش متوسط", "M249", "السيل"), "dp28": ("رشاش متوسط", "DP-28", "الطبق"),
 "mg3": ("رشاش متوسط", "MG3", "المنجل"), "s12k": ("شوزن", "S12K", "المتتابع"),
 "s686": ("شوزن", "S686", "التوأم"), "s1897": ("شوزن", "S1897", "المضخة"),
 "dbs": ("شوزن", "DBS", "الدفعة"), "m1911": ("مسدس", "M1911", "الرصين"),
 "p92": ("مسدس", "P92", "السهل"), "p18c": ("مسدس", "P18C", "النبضة"),
 "r1895": ("مسدس", "R1895", "الدائري"),
}

def weapon(wid):
    kind, o = wspecs.SPECS[wid]
    if kind == "long": body, x0, x1 = wlib.long_gun(o)
    elif kind == "double": body, x0, x1 = wlib.double_barrel(o)
    elif kind == "pistol": body, x0, x1 = wlib.pistol(o)
    else: body, x0, x1 = wlib.revolver(o)
    return wlib.svg(body, x0, x1)

# ---------------------------------------------------------------- knife (256x128 space, centre y=64)
def knife_svg():
    e = []
    e.append(wlib.poly([(96, 62), (196, 55), (232, 64), (196, 73), (96, 68)], wlib.BODY, 1.6))
    e.append(wlib.line([(104, 63.5), (222, 64)], "#EDF2F4", 1.2))
    e.append(wlib.poly([(196, 55), (232, 64), (196, 60)], wlib.HI, 0))
    for i in range(6):
        x = 112 + i * 14
        e.append(wlib.poly([(x, 61), (x + 5, 57.5), (x + 9, 61)], wlib.MID, 1))
    e.append(wlib.r(88, 52, 10, 26, wlib.BR, 2, 1.4))
    e.append(wlib.path("M88,56 L40,60 Q28,62 28,66 Q28,70 40,72 L88,74 Z", "#22282C", 1.6))
    for i in range(4):
        e.append(wlib.line([(52 + i * 9, 60), (52 + i * 9, 71)], wlib.BR, 2.2))
    e.append(wlib.circ(32, 66, 5, wlib.BR, 1.4))
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="128" viewBox="0 0 256 128">'
            f'{wlib.DEFS}<g>{"".join(e)}</g></svg>')

# ---------------------------------------------------------------- maps (128 grid)
ST, BR = S.STEEL, S.BRASS
def plate():
    return ('<rect x="6" y="6" width="116" height="116" rx="12" fill="#171D21" stroke="#0B1013" stroke-width="4"/>'
            '<rect x="10" y="10" width="108" height="108" rx="9" fill="none" stroke="url(#steel)" stroke-width="3"/>')

def map_oasis():
    e = [plate(), '<rect x="13" y="13" width="102" height="102" rx="7" fill="#2B2A22"/>']
    e.append(S.path("M34,96 Q26,74 40,62 Q58,50 74,60 Q88,70 82,88 Q76,104 54,102 Q38,101 34,96 Z", "#1F3A38", 2))
    for x, y, s in ((46, 84, 1.0), (66, 76, 0.8), (72, 92, 0.7)):
        e.append(S.line([(x, y), (x - 1, y - 16 * s)], "#3E2617", 3.5))
        for a in (-58, -30, 0, 30, 58):
            c, sn = math.cos(math.radians(a - 90)), math.sin(math.radians(a - 90))
            e.append(S.line([(x - 1, y - 16 * s), (x - 1 + 13 * s * c, y - 16 * s + 11 * s * sn)], BR, 2.4))
    e.append(S.line([(24, 30), (44, 24), (62, 30)], "#C9A24B", 1.6))
    return "".join(e)

def map_port():
    e = [plate(), '<rect x="13" y="13" width="102" height="102" rx="7" fill="#1D2429"/>']
    e.append('<rect x="70" y="13" width="45" height="102" fill="#1B3238"/>')
    for y in (34, 52, 70, 88):
        e.append(S.line([(74, y), (110, y)], "#2C4A52", 2))
    e.append('<rect x="13" y="70" width="60" height="45" fill="#2A2E31"/>')
    e.append(S.poly([(20, 96), (36, 96), (36, 108), (20, 108)], BR, 2))
    e.append(S.poly([(40, 96), (56, 96), (56, 108), (40, 108)], ST, 2))
    e.append(S.line([(30, 74), (30, 40)], ST, 4))
    e.append(S.line([(30, 40), (66, 34)], BR, 3))
    e.append(S.line([(58, 34), (66, 34)], "#0B1013", 2))
    e.append(S.circ(70, 92, 4, "#0B1013", 0))
    return "".join(e)

def map_salt():
    e = [plate(), '<rect x="13" y="13" width="102" height="102" rx="7" fill="#3A3A38"/>']
    e.append(S.circ(90, 32, 11, BR, 2))
    pts = [(18, 74), (40, 62), (58, 74), (78, 60), (110, 72), (110, 108), (18, 108)]
    e.append(S.poly(pts, "#4A4A46", 2))
    for a, b in (((26, 100), (44, 82)), ((52, 104), (70, 86)), ((76, 100), (96, 84)), ((30, 78), (54, 96))):
        e.append(S.line([a, b], "#26262A", 1.8))
    e.append(S.line([(18, 68), (110, 68)], "#26262A", 1.4))
    return "".join(e)

def map_oldquarter():
    e = [plate(), '<rect x="13" y="13" width="102" height="102" rx="7" fill="#262A2C"/>']
    blocks = [(18, 20, 26, 20), (48, 20, 22, 26), (74, 20, 28, 18),
              (18, 44, 20, 24), (42, 50, 24, 20), (70, 42, 30, 22),
              (18, 72, 26, 30), (48, 76, 26, 26), (78, 70, 26, 32)]
    for i, (x, y, w, h) in enumerate(blocks):
        e.append('<rect x="%d" y="%d" width="%d" height="%d" rx="2" fill="%s" stroke="#0B1013" stroke-width="2"/>'
                 % (x, y, w, h, "#333A3E" if i % 2 else "#2C3337"))
    e.append(S.circ(60, 62, 9, BR, 2))
    e.append(S.line([(44, 20), (46, 108)], "#0B1013", 2.4))
    return "".join(e)

def map_pass():
    e = [plate(), '<rect x="13" y="13" width="102" height="102" rx="7" fill="#242A2C"/>']
    e.append(S.poly([(13, 112), (46, 30), (66, 60), (78, 42), (115, 112)], "#3A4247", 2))
    e.append(S.poly([(13, 112), (46, 30), (54, 46), (30, 112)], "#4A545A", 2))
    e.append(S.poly([(78, 42), (115, 112), (96, 112)], "#4A545A", 2))
    e.append(S.path("M58,112 Q70,92 62,80 Q54,68 70,58", BR, 3))
    e.append(S.line([(58, 112), (70, 96)], "#0B1013", 1.2))
    return "".join(e)

def map_refinery():
    e = [plate(), '<rect x="13" y="13" width="102" height="102" rx="7" fill="#20262A"/>']
    for cx in (40, 74):
        e.append(S.circ(cx, 62, 18, "#39424A", 2.5))
        e.append(S.circ(cx, 62, 9, "#2A3238", 1.6))
    e.append(S.line([(56, 62), (58, 62)], ST, 6))
    e.append(S.line([(40, 80), (74, 80)], ST, 4))
    e.append(S.line([(74, 62), (96, 62), (96, 100)], BR, 4))
    e.append(S.line([(96, 40), (96, 100)], "#4A545A", 6))
    e.append(S.line([(92, 40), (100, 40)], BR, 3))
    e.append(S.line([(20, 96), (110, 96)], "#2C3438", 2))
    return "".join(e)

MAPS = [("map_01", "الواحة", "Oasis", map_oasis, False),
        ("map_02", "الميناء", "The Port", map_port, False),
        ("map_03", "السبخة الملحية", "Salt Flat", map_salt, False),
        ("map_04", "الحارة القديمة", "Old Quarter", map_oldquarter, True),
        ("map_05", "الممر الجبلي", "Mountain Pass", map_pass, True),
        ("map_06", "المصفاة", "The Refinery", map_refinery, True)]

# ---------------------------------------------------------------- modes (reuse the approved mode art)
def mode_funcs():
    src = (HERE / "modes.py").read_text().split("\nICONS=")[0]
    g = {}
    exec(compile(src, "modes_part", "exec"), g)
    return [("mode_classic", "كلاسيك", g["classic"]), ("mode_arena", "ساحة", g["arena"]),
            ("mode_control", "سيطرة", g["control"]), ("mode_tdm", "تيم ديث ماتش", g["tdm"]),
            ("mode_training", "تدريب", g["training"])]

# ---------------------------------------------------------------- render
def main():
    items = []
    for wid in wspecs.SPECS:
        cat, en, nick = WNAMES[wid]
        svg = weapon(wid)
        rsvg(svg, TMP / "w.png", 512, 256)
        square(TMP / "w.png", ROOT / "png/weapons" / f"icon_{wid}.png", ROOT / "64/weapons" / f"icon_{wid}.png")
        (ROOT / "svg" / f"icon_{wid}.svg").write_text(svg)
        items.append({"id": wid, "group": "weapons", "category_ar": cat, "name_en": en,
                      "nickname_ar": nick, "file": f"png/weapons/icon_{wid}.png",
                      "file_64": f"64/weapons/icon_{wid}.png", "proposed": False})
    ksvg = knife_svg()
    rsvg(ksvg, TMP / "k.png", 512, 256)
    square(TMP / "k.png", ROOT / "png/items/icon_knife.png", ROOT / "64/items/icon_knife.png")
    (ROOT / "svg" / "icon_knife.svg").write_text(ksvg)
    items.append({"id": "knife", "group": "items", "name_ar": "سكين", "name_en": "Knife",
                  "file": "png/items/icon_knife.png", "file_64": "64/items/icon_knife.png", "proposed": True})
    gsvg = ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128">'
            f'{gear.DEFS}{gear.frag()}</svg>')
    rsvg(gsvg, ROOT / "png/items/icon_grenade.png", 256)
    (ROOT / "svg" / "icon_grenade.svg").write_text(gsvg)
    Image.open(ROOT / "png/items/icon_grenade.png").convert("RGBA").resize((64, 64), Image.LANCZOS).save(
        ROOT / "64/items/icon_grenade.png")
    items.append({"id": "grenade", "group": "items", "name_ar": "قنبلة يدوية", "name_en": "Frag grenade",
                  "file": "png/items/icon_grenade.png", "file_64": "64/items/icon_grenade.png", "proposed": True})
    for mid, ar, fn in mode_funcs():
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128">'
               f'{S.DEFS}{fn()}</svg>')
        rsvg(svg, ROOT / "png/modes" / f"icon_{mid}.png", 256)
        (ROOT / "svg" / f"icon_{mid}.svg").write_text(svg)
        Image.open(ROOT / "png/modes" / f"icon_{mid}.png").convert("RGBA").resize((64, 64), Image.LANCZOS).save(
            ROOT / "64/modes" / f"icon_{mid}.png")
        items.append({"id": mid, "group": "modes", "name_ar": ar, "file": f"png/modes/icon_{mid}.png",
                      "file_64": f"64/modes/icon_{mid}.png", "proposed": True})
    for mid, ar, en, fn, prop in MAPS:
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128">'
               f'{S.DEFS}{fn()}</svg>')
        rsvg(svg, ROOT / "png/maps" / f"icon_{mid}.png", 256)
        (ROOT / "svg" / f"icon_{mid}.svg").write_text(svg)
        Image.open(ROOT / "png/maps" / f"icon_{mid}.png").convert("RGBA").resize((64, 64), Image.LANCZOS).save(
            ROOT / "64/maps" / f"icon_{mid}.png")
        items.append({"id": mid, "group": "maps", "name_ar": ar, "name_en": en,
                      "file": f"png/maps/icon_{mid}.png", "file_64": f"64/maps/icon_{mid}.png", "proposed": prop})
    m = {"pack": "ميدان صقر — أيقونات اللعبة النهائية", "size_256": "256x256", "size_64": "64x64",
         "count": len(items),
         "counts": {"weapons": 33, "items": 2, "modes": 5, "maps": 6},
         "notes": ("weapon ids and names come from maydan-saqr-weapons-and-badges. "
                   "knife/grenade/modes/maps ids are proposed: the data file has no map list and no mode ids. "
                   "map_04, map_05, map_06 are proposed names. Every icon has a 64x64 copy in 64/."),
         "items": items}
    (ROOT / "manifest.json").write_text(json.dumps(m, ensure_ascii=False, indent=2))
    print("items", len(items))

if __name__ == "__main__":
    main()
