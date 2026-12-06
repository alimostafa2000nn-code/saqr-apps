import sys, subprocess, json, shutil, math
from pathlib import Path
sys.path.insert(0,"/downloads/saqr-midan-gear/src"); sys.path.insert(0,"/downloads/saqr-midan-identity/src")
import gear
from gear import *
import logos
from PIL import Image
R=Path("/downloads/saqr-midan-loot"); G=Path("/downloads/saqr-midan-gear")
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128">{gear.DEFS}{body}</svg>'
def mine_guided():
    e=[line([(64,84),(40,110)],OUT,9),line([(64,84),(88,110)],OUT,9),line([(64,84),(64,112)],OUT,9),
       line([(64,84),(40,110)],MID,5),line([(64,84),(88,110)],MID,5),line([(64,84),(64,112)],MID,5),
       f'<g transform="rotate(-28 64 56)">',
       r(44,38,40,34,BODY,6,3),r(44,38,40,10,MID,5,3),r(48,62,32,6,BR,2),
       circ(64,56,9,GLASS,2.5),circ(61,53,2.5,HI,0),
       line([(78,38),(84,14)],DK,3),circ(84,13,4,BR,2),'</g>']
    return "".join(e)
def angled_grip():
    e=[r(18,34,92,12,MID,3),r(22,38,84,3,HI,0,0,0.5),
       f'<g transform="rotate(32 64 46)">'+path("M52,46 L76,46 L72,98 Q71,108 64,108 Q57,108 56,98 Z",BODY)+
       line([(58,60),(70,60)],DK,2)+line([(58,72),(70,72)],DK,2)+line([(59,84),(69,84)],DK,2)+'</g>',
       poly([(46,46),(60,46),(52,56)],BR,2)]
    return "".join(e)
def stock():
    e=[r(12,40,34,22,MID,3),
       path("M44,40 L112,34 Q116,34 116,40 L112,92 Q112,98 106,98 L98,98 Q92,98 90,92 L84,70 L44,62 Z",BODY),
       r(104,38,10,56,BR,3),
       line([(58,50),(86,50)],DK,2),line([(62,56),(84,58)],DK,2),
       circ(30,51,4,DK,1.5)]
    return "".join(e)
def cheek_pad():
    e=[r(12,66,40,22,MID,3),
       path("M50,70 L112,66 L112,90 L50,90 Z",MID),
       path("M56,48 Q60,36 80,36 L104,38 Q112,40 112,50 L112,66 L56,70 Z",BR),
       path("M62,52 Q64,44 80,43 L100,45",f"none",2.5),
       line([(64,56),(104,54)],BRD,2),line([(64,62),(104,60)],BRD,2),
       r(58,92,56,6,MID,2)]
    return "".join(e)
def weight():
    e=[path("M44,50 Q44,26 64,26 Q84,26 84,50",f"none",0),
       f'<path d="M48,50 Q48,24 64,24 Q80,24 80,50" fill="none" stroke="{OUT}" stroke-width="12" stroke-linecap="round"/>',
       f'<path d="M48,50 Q48,24 64,24 Q80,24 80,50" fill="none" stroke="{BR}" stroke-width="7" stroke-linecap="round"/>',
       path("M30,106 Q24,70 40,52 L88,52 Q104,70 98,106 Q97,112 90,112 L38,112 Q31,112 30,106 Z",BODY),
       path("M34,92 L94,92 L96,104 Q96,108 90,108 L38,108 Q32,108 32,104 Z",BR,2.5),
       line([(48,70),(80,70)],DK,3)]
    return "".join(e)
def slots():
    e=[]
    for i,(x,y) in enumerate(((22,22),(70,22),(22,70),(70,70))):
        e.append(r(x,y,36,36,BR if i==3 else MID,4,3))
        if i!=3: e.append(r(x+6,y+6,24,24,"#1B2227",2,0))
    return "".join(e)
def frame(kind):
    def rr(inset,col,sw,rx=14,op=None):
        o=f'<rect x="{inset}" y="{inset}" width="{128-2*inset}" height="{128-2*inset}" rx="{rx}" fill="none" stroke="{col}" stroke-width="{sw}"'
        return o+(f' opacity="{op}"' if op else "")+"/>"
    if kind=="common":
        return rr(10,OUT,7,14,.7)+rr(10,"#8B989F",4)+rr(15,"#4C5A62",1.2,10,.8)
    if kind=="rare":
        e=[rr(10,OUT,8,14,.75),rr(10,BODY,5),rr(16,BR,2.2,10)]
        for x,y in((10,10),(118,10),(10,118),(118,118)): e.append(circ(x,y,5.5,BR,2))
        return "".join(e)
    e=['<rect x="2" y="2" width="124" height="124" rx="18" fill="#C9A24B" opacity="0.10"/>',
       rr(9,OUT,9,14,.8),rr(9,"url(#br)",6),rr(16,"#E0BC74",1.8,10,.9),rr(20,BRD,1.2,7,.7)]
    for x,y in((9,9),(119,9),(9,119),(119,119)): e.append(poly([(x,y-9),(x+9,y),(x,y+9),(x-9,y)],BR,2.5))
    e.append(poly([(54,9),(64,2),(74,9),(64,14)],BR,2.2)); e.append(poly([(54,119),(64,126),(74,119),(64,114)],BR,2.2))
    return "".join(e)
NEW=[("mine_guided","لغم موجّه","grenades_mines",mine_guided),("angled_grip","مقبض مايل","attachments",angled_grip),
 ("stock","أخمص","attachments",stock),("cheek_pad","وسادة خد","attachments",cheek_pad),
 ("weight_kg","وزن (كيلو)","bag_ui",weight),("slots","سعة (فتحات)","bag_ui",slots),
 ("frame_common","إطار عادي","rarity_frames",lambda:frame("common")),("frame_rare","إطار نادر","rarity_frames",lambda:frame("rare")),
 ("frame_legendary","إطار أسطوري","rarity_frames",lambda:frame("legendary"))]
REUSE=[("frag","قنبلة يدوية","grenades_mines"),("smoke","دخان","grenades_mines"),("flash","فلاش","grenades_mines"),("molotov","مولوتوف","grenades_mines"),
 ("mine","لغم أرضي","grenades_mines"),("suppressor","كاتم صوت","attachments"),("compensator","كومبنسيتر","attachments"),
 ("foregrip","مقبض رأسي","attachments"),("ext_mag","مخزن ممتد","attachments"),("scope_4x","منظار ٤×","attachments"),
 ("scope_8x","منظار ٨×","attachments"),("red_dot","نقطة حمراء","attachments")]
ALL=[]
for k,a,g in REUSE:
    shutil.copy(G/"png"/f"{k}.png",R/"png"/f"{k}.png"); shutil.copy(G/"svg"/f"{k}.svg",R/"svg"/f"{k}.svg"); ALL.append((k,a,g,False))
for k,a,g,fn in NEW:
    s=svg(fn());(R/"svg"/f"{k}.svg").write_text(s);p=Path("/tmp/_l.svg");p.write_text(s)
    subprocess.run(["magick","-background","none","-density","400",str(p),"-resize","256x256","-strip",str(R/"png"/f"{k}.png")],check=True,capture_output=True)
    ALL.append((k,a,g,True))
order=["grenades_mines","attachments","rarity_frames","bag_ui"]
ALL.sort(key=lambda t:order.index(t[2]))
json.dump({"pack":"ميدان صقر — معدات وغنيمة","size":"256x256","count":len(ALL),
 "notes":"ids not in game data are proposed. reused from gear pack: frag,smoke,flash,molotov,mine(=land mine),suppressor,compensator,foregrip(=vertical grip),ext_mag,scope_4x,scope_8x,red_dot. Rarity frames have empty centre: put item icon inside.",
 "items":[{"id":k,"name_ar":a,"group":g,"file":f"png/{k}.png","svg":f"svg/{k}.svg","new":n,"proposed":n or k=="mine"} for k,a,g,n in ALL]},
 open(R/"manifest.json","w"),ensure_ascii=False,indent=2)
def ar(text,px,color):
    w=int(px*len(text)*1.5)+60;h=int(px*2.7)+30
    sv=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><text x="{w/2}" y="{h*0.72}" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="{px}" font-weight="700" fill="{color}">{text}</text></svg>'
    im=logos.render(sv,Path("/tmp/l_ar.png"),w,h);return im.crop(im.getchannel("A").getbbox())
cols=7;cw=240;ch=220;rows=(len(ALL)+cols-1)//cols
b=Image.new("RGB",(cols*cw+40,90+rows*ch+20),(24,26,28))
t=ar("معدات وغنيمة",30,"#D6B06A");b.paste(t,(20,20),t)
for i,(k,a,g,n) in enumerate(ALL):
    x=20+(i%cols)*cw;y=90+(i//cols)*ch
    im=Image.open(R/"png"/f"{k}.png").convert("RGBA").resize((150,150));b.paste(im,(x+45,y),im)
    q=ar(a+(" *" if n else ""),20,"#F0E2C0");b.paste(q,(x+120-q.width//2,y+160),q)
# demo: frames around an icon
for j,f in enumerate(("frame_common","frame_rare","frame_legendary")):
    pass
b.save(R/"boards"/"board_loot.png");print(len(ALL))