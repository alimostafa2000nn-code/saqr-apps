"""Round control buttons: normal + pressed. Authored on a 128 grid."""
import math, subprocess, sys, json
from pathlib import Path
sys.path.insert(0, "/downloads/saqr-midan-screens/src")
sys.path.insert(0, "/downloads/saqr-midan-gear/src")
from screens import DEFS, STEEL, STEEL_D, BRASS, BRASS_D, DK, OUT, poly, path, line, circ
import gear

ROOT = Path("/downloads/saqr-midan-controls")
EXTRA = """<defs>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
 <stop offset="0" stop-color="#F0CF80" stop-opacity="0.55"/>
 <stop offset="0.7" stop-color="#C9A24B" stop-opacity="0.22"/>
 <stop offset="1" stop-color="#C9A24B" stop-opacity="0"/></radialGradient>
<radialGradient id="disc" cx="0.4" cy="0.3" r="0.9">
 <stop offset="0" stop-color="#2A3238"/><stop offset="1" stop-color="#0E1316"/></radialGradient>
<radialGradient id="discP" cx="0.5" cy="0.5" r="0.8">
 <stop offset="0" stop-color="#3A2E18"/><stop offset="1" stop-color="#0A0C0D"/></radialGradient>
</defs>"""

def person(head, pts_list):
    e = [circ(head[0], head[1], head[2], STEEL, 2.5)]
    for d, w in pts_list:
        e.append(f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+4}" stroke-linecap="round" stroke-linejoin="round"/>')
    for d, w in pts_list:
        e.append(f'<path d="{d}" fill="none" stroke="{STEEL}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    return "".join(e)

def ic_fire(big=False):
    e = [f'<circle cx="64" cy="64" r="25" fill="none" stroke="{OUT}" stroke-width="10"/>',
         f'<circle cx="64" cy="64" r="25" fill="none" stroke="{STEEL}" stroke-width="6"/>']
    for a in (0, 90, 180, 270):
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
        p = [(64 + 15 * c, 64 + 15 * s), (64 + 40 * c, 64 + 40 * s)]
        e.append(line(p, OUT, 10)); e.append(line(p, STEEL, 6))
    e.append(circ(64, 64, 7, BRASS, 2.5))
    return "".join(e)

def ic_jump():
    e = []
    for dy in (0, 22):
        pts = f"M34,{70+dy-24} L64,{40+dy-24} L94,{70+dy-24}"
        e.append(f'<path d="{pts}" fill="none" stroke="{OUT}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>')
    for i, dy in enumerate((0, 22)):
        pts = f"M34,{70+dy-24} L64,{40+dy-24} L94,{70+dy-24}"
        e.append(f'<path d="{pts}" fill="none" stroke="{STEEL if i == 0 else BRASS}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>')
    return "".join(e)

def ic_crouch():
    return person((54, 34, 9), [("M54,46 L60,66 L82,66", 11), ("M82,66 L84,92", 10),
                                ("M60,66 L48,90 L64,92", 10), ("M60,52 L78,60", 8)]) + \
        line([(30, 100), (98, 100)], BRASS, 4)

def ic_prone():
    return person((26, 70, 9), [("M38,74 L82,78", 12), ("M82,78 L102,86", 9),
                                ("M44,72 L60,60 L74,60", 8)]) + \
        line([(20, 94), (108, 94)], BRASS, 4)

def ic_sprint():
    e = [person((70, 30, 9), [("M68,42 L60,66 L74,86 L72,104", 11), ("M60,66 L44,80 L36,98", 10),
                              ("M68,46 L86,56 L98,50", 8), ("M66,48 L50,52 L40,66", 8)])]
    for y, x in ((46, 22), (62, 14), (78, 22)):
        e.append(line([(x, y), (x + 14, y)], BRASS, 4))
    return "".join(e)

def ic_grenade():
    return f'<g transform="translate(64 64) scale(0.9) translate(-64 -64)">{gear.frag()}</g>'

def ic_jam():
    e = [circ(64, 70, 6, BRASS, 2), line([(64, 70), (64, 100)], OUT, 11), line([(64, 70), (64, 100)], STEEL, 6)]
    for r in (16, 28, 40):
        for sgn in (-1, 1):
            a0, a1 = (-60, -120) if sgn == 1 else (-120, -60)
            x0, y0 = 64 + r*math.cos(math.radians(-50 if sgn==1 else -130)), 70 + r*math.sin(math.radians(-50 if sgn==1 else -130))
            x1, y1 = 64 + r*math.cos(math.radians(50 if sgn==1 else 130)), 70 + r*math.sin(math.radians(50 if sgn==1 else 130))
            sweep = 1 if sgn == 1 else 0
            d = f"M{x0:.1f},{y0:.1f} A{r},{r} 0 0 {sweep} {x1:.1f},{y1:.1f}"
            e.append(f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="9" stroke-linecap="round"/>')
            e.append(f'<path d="{d}" fill="none" stroke="{STEEL}" stroke-width="5" stroke-linecap="round"/>')
    e.append(line([(30, 28), (98, 100)], OUT, 9)); e.append(line([(30, 28), (98, 100)], BRASS, 5))
    return "".join(e)

def ic_heal():
    return (path("M64,24 Q98,24 98,58 Q98,88 64,106 Q30,88 30,58 Q30,24 64,24 Z", STEEL_D, 3) +
            f'<rect x="55" y="40" width="18" height="48" rx="3" fill="{BRASS}"/>' +
            f'<rect x="40" y="55" width="48" height="18" rx="3" fill="{BRASS}"/>')

def ic_map():
    return (poly([(28, 38), (50, 30), (78, 40), (100, 32), (100, 92), (78, 100), (50, 90), (28, 98)], STEEL, 3) +
            line([(50, 30), (50, 90)], "#4C5A62", 3) + line([(78, 40), (78, 100)], "#4C5A62", 3) +
            path("M64,44 Q80,44 80,60 Q80,72 64,88 Q48,72 48,60 Q48,44 64,44 Z", BRASS, 3) +
            circ(64, 60, 6, DK, 0))

def ic_reload():
    e=[poly([(44,30),(84,30),(84,92),(44,92)],STEEL,3),
       poly([(44,30),(84,30),(84,40),(44,40)],BRASS,2.5),
       line([(52,52),(76,52)],"#4C5A62",3),line([(52,62),(76,62)],"#4C5A62",3),line([(52,72),(76,72)],"#4C5A62",3)]
    d="M96,60 A32,32 0 1 1 82,30"
    e.append(f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="12" stroke-linecap="round"/>')
    e.append(f'<path d="{d}" fill="none" stroke="{BRASS}" stroke-width="7" stroke-linecap="round"/>')
    e.append(poly([(86,18),(104,34),(80,40)],BRASS,2.5))
    return "".join(e)

def ic_bag():
    e=[f'<path d="M48,44 Q48,22 64,22 Q80,22 80,44" fill="none" stroke="{OUT}" stroke-width="11" stroke-linecap="round"/>',
       f'<path d="M48,44 Q48,22 64,22 Q80,22 80,44" fill="none" stroke="{BRASS}" stroke-width="6" stroke-linecap="round"/>',
       poly([(28,48),(100,48),(106,104),(22,104)],STEEL,3),
       poly([(28,48),(100,48),(102,64),(26,64)],STEEL_D,3),
       poly([(48,74),(80,74),(80,94),(48,94)],BRASS,2.5),
       line([(64,64),(64,74)],OUT,5)]
    return "".join(e)

def ic_pause():
    e=[]
    for y in (34,60,86):
        e.append(line([(30,y),(98,y)],OUT,16)); e.append(line([(30,y),(98,y)],STEEL if y!=60 else BRASS,10))
    return "".join(e)

def ic_view():
    e=[f'<path d="M12,64 Q64,18 116,64 Q64,110 12,64 Z" fill="{STEEL}" stroke="{OUT}" stroke-width="3.5" stroke-linejoin="round"/>',
       circ(64,64,24,BRASS,3),circ(64,64,11,"#1B2227",0),circ(57,57,4,"#EDF2F4",0)]
    for a in (-60,-90,-120):
        c,sn=math.cos(math.radians(a)),math.sin(math.radians(a))
        e.append(line([(64+44*c,64+44*sn),(64+54*c,64+54*sn)],BRASS,4))
    return "".join(e)

def ic_aim():
    e = [f'<circle cx="64" cy="64" r="30" fill="none" stroke="{OUT}" stroke-width="10"/>',
         f'<circle cx="64" cy="64" r="30" fill="none" stroke="#D3DCE1" stroke-width="5.5"/>']
    for a in (0, 90, 180, 270):
        c, sn = math.cos(math.radians(a)), math.sin(math.radians(a))
        q = [(64 + 30 * c, 64 + 30 * sn), (64 + 44 * c, 64 + 44 * sn)]
        e.append(line(q, OUT, 9)); e.append(line(q, BRASS, 5))
    e.append(circ(64, 64, 4, BRASS, 1.5))
    return "".join(e)

def ic_switch():
    e = []
    for d in ("M36,52 L86,52", "M92,76 L42,76"):
        e.append(f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="16" stroke-linecap="round"/>')
    e.append(line([(34, 52), (84, 52)], "#D3DCE1", 8)); e.append(line([(94, 76), (44, 76)], "#D3DCE1", 8))
    e.append(poly([(80, 36), (104, 52), (80, 68)], BRASS, 2.5))
    e.append(poly([(48, 60), (24, 76), (48, 92)], BRASS, 2.5))
    return "".join(e)

def ic_use():
    e = [path("M44,70 L44,38 Q44,30 52,30 Q60,30 60,38 L60,56 L60,48 Q60,42 68,42 Q76,42 76,50 L76,54 Q76,48 84,48 Q92,48 92,56 L92,76 Q92,100 68,100 L62,100 Q48,100 40,86 L30,70 Q27,62 36,62 Q42,62 44,70 Z", STEEL, 3)]
    e.append(line([(60, 62), (60, 76)], "#4C5A62", 2)); e.append(line([(76, 58), (76, 76)], "#4C5A62", 2))
    for a in (-60, -90, -120):
        c, sn = math.cos(math.radians(a)), math.sin(math.radians(a))
        e.append(line([(52 + 24 * c, 36 + 24 * sn), (52 + 34 * c, 36 + 34 * sn)], BRASS, 4))
    return "".join(e)

def ic_drop():
    e = [poly([(34, 56), (94, 56), (88, 100), (40, 100)], STEEL, 3),
         poly([(34, 56), (94, 56), (90, 46), (38, 46)], STEEL_D, 3),
         line([(50, 72), (78, 72)], "#4C5A62", 3), line([(52, 84), (76, 84)], "#4C5A62", 3)]
    e.append(line([(64, 12), (64, 34)], OUT, 11)); e.append(line([(64, 12), (64, 34)], BRASS, 6))
    e.append(poly([(50, 28), (78, 28), (64, 44)], BRASS, 2.5))
    return "".join(e)

BTN = [("fire", "نار", ic_fire), ("jump", "قفز", ic_jump), ("crouch", "انحناء", ic_crouch),
       ("prone", "استلقاء", ic_prone), ("sprint", "ركض", ic_sprint), ("grenade", "قنبلة", ic_grenade),
       ("jammer", "تشويش", ic_jam), ("heal", "علاج", ic_heal), ("map", "خريطة", ic_map),
       ("aim", "تصويب", ic_aim), ("switch_weapon", "تغيير السلاح", ic_switch),
       ("use", "استخدام", ic_use), ("drop", "إسقاط", ic_drop),
       ("reload", "تعبئة", ic_reload), ("bag", "الحقيبة", ic_bag),
       ("pause", "إيقاف", ic_pause), ("view", "تبديل الكاميرا", ic_view)]

def button(icon, pressed, big):
    rim = 'url(#brass)' if (pressed or big) else STEEL
    rw = 7 if big else 5
    e = []
    if pressed:
        e.append('<circle cx="64" cy="64" r="64" fill="url(#glow)"/>')
    e.append(f'<circle cx="64" cy="64" r="58" fill="{"url(#discP)" if pressed else "url(#disc)"}" opacity="{0.78 if pressed else 0.55}"/>')
    e.append(f'<circle cx="64" cy="64" r="58" fill="none" stroke="{OUT}" stroke-width="{rw+3}" opacity="0.6"/>')
    e.append(f'<circle cx="64" cy="64" r="58" fill="none" stroke="{rim}" stroke-width="{rw}"/>')
    e.append(f'<circle cx="64" cy="64" r="50" fill="none" stroke="#C9A24B" stroke-width="1.6" opacity="{0.9 if pressed else 0.4}"/>')
    if big:
        for a in range(0, 360, 30):
            c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
            e.append(line([(64+54*c, 64+54*s), (64+58*c, 64+58*s)], BRASS, 3, 0.9))
    sc = 0.93 if pressed else 1.0
    op = 1.0
    inner = f'<g transform="translate(64 64) scale({sc*0.82}) translate(-64 -64)" opacity="{op}">{icon()}</g>'
    e.append(inner)
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128">'
            f'{DEFS}{EXTRA}{"".join(e)}</svg>')

def render():
    for k, ar, fn in BTN:
        for st in ("normal", "pressed"):
            big = k == "fire"
            svg = button(fn, st == "pressed", big)
            p = ROOT / "svg" / f"btn_{k}_{st}.svg"; p.write_text(svg)
            sz = 512 if big else 256
            subprocess.run(["magick", "-background", "none", "-density", "600", str(p), "-resize", f"{sz}x{sz}",
                            "-strip", str(ROOT / "png" / f"btn_{k}_{st}.png")], check=True, capture_output=True)
    m = {"pack": "ميدان صقر — أزرار التحكم", "buttons": [
        {"id": k, "name_ar": ar, "normal": f"png/btn_{k}_normal.png", "pressed": f"png/btn_{k}_pressed.png",
         "size": "512x512" if k == "fire" else "256x256"} for k, ar, _ in BTN]}
    (ROOT / "manifest.json").write_text(json.dumps(m, ensure_ascii=False, indent=2))

def board():
    from PIL import Image, ImageDraw
    sys.path.insert(0, "/downloads/saqr-midan-identity/src")
    import logos
    def ar(text, px, color):
        w = int(px*len(text)*1.5)+60; h = int(px*2.7)+30
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><text x="{w/2}" y="{h*0.72}" text-anchor="middle" '
               f'font-family="Noto Kufi Arabic" font-size="{px}" font-weight="700" fill="{color}">{text}</text></svg>')
        im = logos.render(svg, Path("/tmp/ctl_ar.png"), w, h); return im.crop(im.getchannel("A").getbbox())
    # two backdrops: a dark game-like and a light plate to judge transparency
    cols, cw, ch = 3, 360, 340
    rows = 6
    W = cols*cw + 80; H = 150 + rows*ch*1 + 40
    im = Image.new("RGB", (W, H), (13, 10, 8))
    t = ar("أزرار التحكم — عادي ومضغوط", 30, "#D6B06A"); im.paste(t, (40, 40), t)
    bg = Image.new("RGB", (W, H-110), (28, 30, 32))
    im.paste(bg, (0, 110))
    for i, (k, nm, _) in enumerate(BTN):
        x = 40 + (i % cols)*cw; y = 130 + (i // cols)*ch
        for j, st in enumerate(("normal", "pressed")):
            b = Image.open(ROOT/"png"/f"btn_{k}_{st}.png").convert("RGBA").resize((150 if k != "fire" else 150,)*2, Image.LANCZOS)
            im.paste(b, (x + j*165, y + 30), b)
        a = ar(nm, 24, "#F0E2C0"); im.paste(a, (x + 160 - a.width//2, y + 200), a)
    out = ROOT/"boards"/"board_controls.png"; im.save(out); return out

if __name__ == "__main__":
    render(); print(board())