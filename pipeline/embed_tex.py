import json,struct,sys,os,io
from PIL import Image, ImageStat
TINTED={'shemagh','jacket','pants','litham'}
def load(p):
    b=open(p,'rb').read(); off=12; js=None; bin_=b''
    while off<len(b):
        ln,ty=struct.unpack('<II',b[off:off+8]); d=b[off+8:off+8+ln]; off+=8+ln
        if ty==0x4E4F534A: js=json.loads(d.decode())
        elif ty==0x004E4942: bin_=d
    return js,bin_
def save(p,js,bin_):
    jb=json.dumps(js,separators=(',',':')).encode(); jb+=b' '*((4-len(jb)%4)%4)
    bb=bytes(bin_); bb+=b'\x00'*((4-len(bb)%4)%4)
    out=b'glTF'+struct.pack('<II',2,12+8+len(jb)+8+len(bb))+struct.pack('<II',len(jb),0x4E4F534A)+jb+struct.pack('<II',len(bb),0x004E4942)+bb
    open(p,'wb').write(out); return len(out)
def neutral(im):
    # divide each channel by its mean -> white with the map's own detail kept
    st=ImageStat.Stat(im); mean=st.mean
    px=im.load(); w,h=im.size
    out=Image.new('RGB',(w,h)); o=out.load()
    for y in range(h):
        for x in range(w):
            r,g,b=px[x,y]
            o[x,y]=(min(255,round(r*255/max(1,mean[0]))),min(255,round(g*255/max(1,mean[1]))),min(255,round(b*255/max(1,mean[2]))))
    return out
def enc(im,size,quant=0):
    if size and im.size!=(size,size): im=im.resize((size,size),Image.LANCZOS)
    o=io.BytesIO()
    if quant: im.quantize(colors=quant,method=Image.MEDIANCUT,dither=Image.FLOYDSTEINBERG).save(o,'PNG',optimize=True)
    else: im.save(o,'PNG',optimize=True)
    return o.getvalue()
src,dst,base=sys.argv[1],sys.argv[2],sys.argv[3]
NORM=int(sys.argv[4]) if len(sys.argv)>4 else 128
BASE=int(sys.argv[5]) if len(sys.argv)>5 else 256
js,bin_=load(src); bin_=bytearray(bin_); js.setdefault('bufferViews',[])
# which images are baseColor of tinted materials
tint_imgs=set()
for m in js['materials']:
    if m['name'].lower() in TINTED:
        t=m.get('pbrMetallicRoughness',{}).get('baseColorTexture')
        if t is not None: tint_imgs.add(js['textures'][t['index']]['source'])
n=0
for i,img in enumerate(js.get('images',[])):
    uri=img.get('uri')
    if not uri or 'bufferView' in img: continue
    p=os.path.join(base,uri); nm=os.path.basename(uri)
    im=Image.open(p).convert('RGB')
    is_n = nm.endswith('_n.png'); is_orm = nm.endswith('_orm.png')
    if is_n: data=enc(im,NORM); tag='normal'
    elif is_orm: data=enc(im,min(BASE,256),0); tag='orm'
    elif i in tint_imgs:
        data=enc(neutral(im),BASE,0); tag='base NEUTRALISED (tinted at runtime)'
    else:
        data=enc(im,BASE,0); tag='base colour kept'
    off=len(bin_); bin_+=data; bin_+=b'\x00'*((4-len(bin_)%4)%4)
    js['bufferViews'].append({'buffer':0,'byteOffset':off,'byteLength':len(data)})
    img['bufferView']=len(js['bufferViews'])-1; img['mimeType']='image/png'; del img['uri']; n+=1
    print('  %-30s %-42s %6d B'%(uri,tag,len(data)))
js['buffers'][0]['byteLength']=len(bin_)
sz=save(dst,js,bin_)
print('embedded %d images -> %s  %d B (%.0f KB)'%(n,dst,sz,sz/1024))
