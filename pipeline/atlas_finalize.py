import json,struct,sys
src,dst,pm=sys.argv[1],sys.argv[2],sys.argv[3]
b=open(src,'rb').read(); off=12; js=None; bin_=b''
while off<len(b):
    ln,ty=struct.unpack('<II',b[off:off+8]); d=b[off+8:off+8+ln]; off+=8+ln
    if ty==0x4E4F534A: js=json.loads(d.decode())
    elif ty==0x004E4942: bin_=d
prim=js['meshes'][0]['primitives'][0]
def read(i):
    a=js['accessors'][i]; bv=js['bufferViews'][a['bufferView']]
    o=bv.get('byteOffset',0)+a.get('byteOffset',0)
    fmt={5126:'f',5123:'H',5121:'B',5125:'I'}[a['componentType']]
    return [struct.unpack_from('<'+fmt,bin_,o+k*struct.calcsize(fmt))[0] for k in range(a['count'])]
idx=read(prim['indices']); nv=js['accessors'][prim['attributes']['POSITION']]['count']
polys=json.load(open(pm)); ntri=len(idx)//3
print('verts',nv,'tris',ntri,'polys',len(polys),'attrs',list(prim['attributes']))
assert ntri==len(polys)
part=[None]*nv
for t in range(ntri):
    nm=polys[t]
    for k in range(3):
        v=idx[t*3+k]
        if part[v] is None: part[v]=nm
runs=[];cur=None;st=0
for i,p in enumerate(part):
    if p!=cur:
        if cur is not None: runs.append([st,i,cur])
        cur=p;st=i
runs.append([st,nv,cur])
print('unassigned',sum(1 for p in part if p is None),'runs',len(runs))
for r in runs: print('   ',r)
js['meshes'][0]['extras']={'parts':runs,'tintable':['shemagh','jacket','pants','litham'],'note':'paint variant colours into COLOR_0 for the vertex range of each part'}
jb=json.dumps(js,separators=(',',':')).encode(); jb+=b' '*((4-len(jb)%4)%4)
bb=bytes(bin_); bb+=b'\x00'*((4-len(bb)%4)%4)
out=b'glTF'+struct.pack('<II',2,12+8+len(jb)+8+len(bb))+struct.pack('<II',len(jb),0x4E4F534A)+jb+struct.pack('<II',len(bb),0x004E4942)+bb
open(dst,'wb').write(out); print('WROTE',dst,len(out),'B (%.0f KB)'%(len(out)/1024))
json.dump({'parts':runs},open('/tmp/atlas2/atlas_parts_final.json','w'),indent=1)
