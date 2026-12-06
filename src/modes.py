import sys, subprocess, json, math
from pathlib import Path
sys.path.insert(0,"/downloads/saqr-midan-screens/src"); sys.path.insert(0,"/downloads/saqr-midan-identity/src")
from screens import *
import screens as S, logos
from PIL import Image
R=Path("/downloads/saqr-midan-modes")
def pl(pts,f=STEEL): return poly(pts,f,3)
def star_(cx,cy,r,f=BRASS): return S.star(cx,cy,r,f,2.5)
def classic():
    e=[pl([(64,14),(106,28),(106,66),(64,116),(22,66),(22,28)]),
       pl([(64,24),(96,34),(96,64),(64,104),(32,64),(32,34)],"#1B2227"),
       star_(64,52,17),
       f'<path d="M42,76 L64,64 L86,76" fill="none" stroke="{OUT}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>',
       f'<path d="M42,76 L64,64 L86,76" fill="none" stroke="{BRASS}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>']
    return "".join(e)
def arena():
    pts=[(64+50*math.cos(math.radians(22.5+45*i)),64+50*math.sin(math.radians(22.5+45*i))) for i in range(8)]
    e=[pl(pts,STEEL_D),pl([(64+38*math.cos(math.radians(22.5+45*i)),64+38*math.sin(math.radians(22.5+45*i))) for i in range(8)],"#151B1F")]
    for a in (45,-45):
        c,s=math.cos(math.radians(a)),math.sin(math.radians(a))
        p=[(64-30*c,64-30*s),(64+30*c,64+30*s)]
        e.append(line(p,OUT,11));e.append(line(p,STEEL,6))
        g=[(64-12*s-8*c+0,64+12*c-8*s),(64+12*s-8*c,64-12*c-8*s)]
    e.append(circ(64,64,9,BRASS,2.5))
    return "".join(e)
def control():
    e=[path("M14,106 Q64,78 114,106 L114,114 L14,114 Z",STEEL_D,3),
       f'<ellipse cx="64" cy="104" rx="40" ry="9" fill="none" stroke="{BRASS}" stroke-width="3" stroke-dasharray="7 5"/>',
       line([(60,100),(60,18)],OUT,9),line([(60,100),(60,18)],STEEL,5),
       poly([(62,20),(106,32),(62,46)],BRASS,3),circ(60,16,6,BRASS,2.5)]
    return "".join(e)
def tdm():
    def bust(cx,f):
        return circ(cx,44,13,f,3)+path(f"M{cx-24},98 Q{cx-24},64 {cx},64 Q{cx+24},64 {cx+24},98 Z",f,3)
    return bust(38,STEEL)+bust(90,BRASS)+line([(64,30),(64,100)],OUT,6)+line([(64,30),(64,100)],"#8B989F",2.5)
def training():
    e=[circ(60,66,46,STEEL,3),circ(60,66,34,"#1B2227"),circ(60,66,24,STEEL_D,2.5),circ(60,66,13,"#1B2227"),circ(60,66,6,BRASS,2),
       line([(62,64),(108,18)],OUT,9),line([(62,64),(108,18)],BRASS,4.5),
       poly([(108,18),(96,20),(106,30)],BRASS,2.5)]
    return "".join(e)
def coin():
    return "".join([circ(64,64,48,BRASS,3.5),circ(64,64,38,BRASS_D,0),circ(64,64,38,"none",0),
       f'<circle cx="64" cy="64" r="38" fill="none" stroke="#F0DCA0" stroke-width="2.5" stroke-dasharray="3 3"/>',
       star_(64,64,22,"#2A2112"),star_(64,64,16,"#E8CC84")])
def xp():
    hexp=[(64+50*math.cos(math.radians(30+60*i)),64+50*math.sin(math.radians(30+60*i))) for i in range(6)]
    e=[pl(hexp,STEEL),pl([(64+40*math.cos(math.radians(30+60*i)),64+40*math.sin(math.radians(30+60*i))) for i in range(6)],"#171D21")]
    for dy,f in ((0,BRASS),(20,STEEL)):
        d=f"M38,{64+dy-4} L64,{38+dy-4} L90,{64+dy-4}"
        e.append(f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>')
        e.append(f'<path d="{d}" fill="none" stroke="{f}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>')
    return "".join(e)
def crate():
    e=[pl([(14,48),(64,30),(114,48),(114,106),(64,118),(14,106)],"#2A3238"),
       pl([(14,48),(64,66),(114,48),(64,30)],STEEL),
       pl([(14,48),(64,66),(64,118),(14,106)],STEEL_D),
       pl([(64,66),(114,48),(114,106),(64,118)],"#3A444A"),
       pl([(50,60),(78,60),(78,114),(50,114)],BRASS),
       line([(64,32),(64,66)],BRASS,9),
       star_(64,92,9,"#2A2112")]
    return "".join(e)
ICONS=[("mode_classic","كلاسيك",classic),("mode_arena","ساحة",arena),("mode_control","سيطرة",control),
 ("mode_tdm","تيم ديث ماتش",tdm),("mode_training","تدريب",training),
 ("reward_coin","عملة اللعبة",coin),("reward_xp","نقاط الخبرة XP",xp),("reward_crate","صندوق مكافأة",crate)]
def rsvg(svg,out,w):
    p=Path("/tmp/_m.svg");p.write_text(svg)
    subprocess.run(["magick","-background","none","-density","200",str(p),"-resize",f"{w}x{w}","-strip",str(out)],check=True,capture_output=True)
for k,a,fn in ICONS:
    s=icon_svg(fn());(R/"svg"/f"{k}.svg").write_text(s);rsvg(s,R/"png"/f"{k}.png",256)
json.dump({"icons":[{"id":k,"name_ar":a,"file":f"png/{k}.png","size":"256x256","proposed":True} for k,a,_ in ICONS],
 "notes":"ids are proposed (not in game data). Map to the game's mode ids: classic, arena, control(domination), tdm, training; rewards: coin, xp, crate."},
 open(R/"manifest.json","w"),ensure_ascii=False,indent=2)
def ar(text,px,color):
    w=int(px*len(text)*1.5)+60;h=int(px*2.7)+30
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><text x="{w/2}" y="{h*0.72}" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="{px}" font-weight="700" fill="{color}">{text}</text></svg>'
    im=logos.render(svg,Path("/tmp/m_ar.png"),w,h);return im.crop(im.getchannel("A").getbbox())
b=Image.new("RGB",(1700,640),(24,26,28))
t=ar("أيقونات الأوضاع والمكافآت",30,"#D6B06A");b.paste(t,(40,25),t)
for i,(k,a,_) in enumerate(ICONS):
    x=40+(i%4)*410;y=100+(i//4)*270
    im=Image.open(R/"png"/f"{k}.png").convert("RGBA").resize((170,170));b.paste(im,(x+100,y),im)
    q=ar(a,22,"#F0E2C0");b.paste(q,(x+185-q.width//2,y+190),q)
b.save(R/"boards"/"board_modes.png")