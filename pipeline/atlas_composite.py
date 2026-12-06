import json,struct,io,os
from PIL import Image
A='/tmp/atlas2'
CELLS=json.load(open(A+'/atlas_parts.json'))['cells']
def comp(kind,W,H):
    canvas=Image.new('RGB',(W,H),(255,255,255) if kind=='base' else ((128,128,255) if kind=='nrm' else (217,217,217)))
    for nm,(x0,y0,x1,y1) in CELLS.items():
        p=os.path.join(A,'part_%s_%s.png'%(nm,kind))
        if not os.path.exists(p): continue
        im=Image.open(p).convert('RGB')
        px0,py0,px1,py1=int(x0*W),int((1-y1)*H),int(x1*W),int((1-y0)*H)
        if px1<=px0 or py1<=py0: continue
        canvas.paste(im.resize((px1-px0,py1-py0),Image.LANCZOS),(px0,py0))
    return canvas
comp('base',1024,1024).save(A+'/final_base.png')
Image.new('RGB',(512,512),(128,128,255)).save(A+'/final_nrm.png')  # flat normal: atlas transfer breaks tangents
comp('rough',512,512).save(A+'/final_rough.png')
print('composited')
# inject into glb
src=A+'/char_saqr_atlas.glb'; dst='/tmp/harness/atlas.glb'
b=open(src,'rb').read(); off=12; js=None; bin_=b''
while off<len(b):
    ln,ty=struct.unpack('<II',b[off:off+8]); d=b[off+8:off+8+ln]; off+=8+ln
    if ty==0x4E4F534A: js=json.loads(d.decode())
    elif ty==0x004E4942: bin_=d
new=bytearray(); offs={}
def add(data):
    o=len(new); new.extend(data); new.extend(b'\x00'*((4-len(new)%4)%4)); return o
imgdata={}
for kind in ('base','nrm','rough'):
    im=Image.open(A+'/final_%s.png'%kind).convert('RGB')
    o=io.BytesIO()
    if kind=='base':
        im.quantize(colors=256,method=Image.MEDIANCUT,dither=Image.FLOYDSTEINBERG).save(o,'PNG',optimize=True)
    elif kind=='nrm':
        im.save(o,'PNG',optimize=True)
    else:
        im.convert('L').save(o,'PNG',optimize=True)
    imgdata[kind]=o.getvalue(); print(' ',kind,len(imgdata[kind]),'B')
js['bufferViews']=[]; js['accessors']=[]  # rebuild below
# rebuild: first copy geometry data from original bin (all bufferViews except images)
old_views=[]
b2=open(src,'rb').read(); off=12
while off<len(b2):
    ln,ty=struct.unpack('<II',b2[off:off+8]); d=b2[off+8:off+8+ln]; off+=8+ln
    if ty==0x4E4F534A: js=json.loads(d.decode())
    elif ty==0x004E4942: bin_=d
old_views=js['bufferViews']
imgview=set(im['bufferView'] for im in js['images'])
remap={}; newviews=[]
for i,bv in enumerate(old_views):
    if i in imgview: continue
    o=bv.get('byteOffset',0); ln=bv['byteLength']; data=bytes(bin_[o:o+ln])
    off2=add(data); remap[i]=len(newviews); newviews.append({'buffer':0,'byteOffset':off2,'byteLength':ln})
for a in js['accessors']:
    if 'bufferView' in a: a['bufferView']=remap[a['bufferView']]
for im in js['images']:
    kind=im.get('name','')
    k='base' if 'base' in kind else ('nrm' if 'nrm' in kind else 'rough')
    off2=add(imgdata[k]); im['bufferView']=len(newviews); newviews.append({'buffer':0,'byteOffset':off2,'byteLength':len(imgdata[k])})
js['bufferViews']=newviews
js['buffers'][0]['byteLength']=len(new)
jb=json.dumps(js,separators=(',',':')).encode(); jb+=b' '*((4-len(jb)%4)%4)
bb=bytes(new); bb+=b'\x00'*((4-len(bb)%4)%4)
out=b'glTF'+struct.pack('<II',2,12+8+len(jb)+8+len(bb))+struct.pack('<II',len(jb),0x4E4F534A)+jb+struct.pack('<II',len(bb),0x004E4942)+bb
open(dst,'wb').write(out); print('WROTE',dst,len(out),'B (%.0f KB)'%(len(out)/1024))
