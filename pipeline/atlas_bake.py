import bpy, sys, json, os
import numpy as np
src, outdir = sys.argv[-2], sys.argv[-1]
os.makedirs(outdir, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)

CELLS={
 'skin':(0.000,0.000,0.500,0.500),'face':(0.500,0.000,0.750,0.250),'jacket':(0.500,0.250,0.750,0.500),
 'pants':(0.750,0.000,1.000,0.250),'leather_black':(0.750,0.250,1.000,0.500),'shemagh':(0.500,0.500,0.750,0.750),
 'cotton':(0.750,0.500,1.000,0.750),'litham':(0.000,0.500,0.250,0.750),
 'white':(0.250,0.500,0.500,0.750),'iris':(0.000,0.750,0.125,0.875),'pupil':(0.125,0.750,0.250,0.875)}
RES_OF={'skin':512,'face':256,'jacket':256,'pants':256,'leather_black':256,'shemagh':256,'cotton':256,'litham':256,'white':96,'iris':64,'pupil':64}
TINTABLE={'shemagh','jacket','pants','litham'}

meshes=[o for o in bpy.data.objects if o.type=='MESH' and o.data.materials]
arms=[o for o in bpy.data.objects if o.type=='ARMATURE']
bpy.ops.object.select_all(action='DESELECT')
for o in meshes: o.select_set(True)
bpy.context.view_layer.objects.active=meshes[0]
if len(meshes)>1: bpy.ops.object.join()
obj=meshes[0]; me=obj.data
orig_uv=me.uv_layers[0].name
print('joined verts', len(me.vertices), 'materials', [m.name for m in me.materials])

bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.select_all(action='DESELECT')
obj.select_set(True); bpy.context.view_layer.objects.active=obj
bpy.ops.mesh.separate(type='MATERIAL')
parts=[o for o in bpy.context.selected_objects if o.type=='MESH']
print('parts', [ (o.data.materials[0].name if o.data.materials else '?') for o in parts])

sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=4
sc.render.bake.margin=6; sc.render.bake.use_pass_direct=False; sc.render.bake.use_pass_indirect=False; sc.render.bake.use_pass_color=True

def mkimg(name,res,kind):
    im=bpy.data.images.new(name, res, res, alpha=False)
    im.colorspace_settings.name='sRGB' if kind=='base' else 'Non-Color'
    px=np.zeros((res*res,4),dtype=np.float32)
    if kind=='base': px[:,:3]=1.0
    elif kind=='nrm': px[:,0]=0.5; px[:,1]=0.5; px[:,2]=1.0
    else: px[:,:3]=0.85
    px[:,3]=1.0
    im.pixels.foreach_set(px.ravel())
    return im

summary=[]
for o in parts:
    nm=o.data.materials[0].name.lower()
    res=RES_OF.get(nm,256)
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True); bpy.context.view_layer.objects.active=o
    lyr=o.data.uv_layers.new(name='Atlas'); o.data.uv_layers.active=lyr
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15192, island_margin=0.006)
    bpy.ops.object.mode_set(mode='OBJECT')
    m=o.data.materials[0]; nt=m.node_tree
    uvnode=None
    for n in nt.nodes:
        if n.type=='TEX_IMAGE':
            if uvnode is None:
                uvnode=nt.nodes.new('ShaderNodeUVMap'); uvnode.uv_map=orig_uv
            nt.links.new(uvnode.outputs['UV'], n.inputs['Vector'])
    bsdf=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'), None)
    if bsdf and nm in TINTABLE:
        bsdf.inputs['Base Color'].default_value=(1,1,1,1); bsdf.inputs['Metallic'].default_value=0.0
    imgs={}
    for kind in ('base','nrm','rough'):
        im=mkimg('tmp_%s_%s'%(nm,kind),res,kind); imgs[kind]=im
        n=nt.nodes.get('BAKE_TARGET') or nt.nodes.new('ShaderNodeTexImage')
        n.name='BAKE_TARGET'; n.image=im; nt.nodes.active=n; n.select=True
        if kind=='base': bpy.ops.object.bake(type='DIFFUSE')
        elif kind=='nrm':
            sc.render.bake.normal_space='TANGENT'; bpy.ops.object.bake(type='NORMAL')
        else: bpy.ops.object.bake(type='ROUGHNESS')
        p=os.path.join(outdir,'part_%s_%s.png'%(nm,kind))
        im.filepath_raw=p; im.file_format='PNG'; im.save()
    # scale this part's uv into its cell
    x0,y0,x1,y1=CELLS[nm]; pad=0.004
    uvl=o.data.uv_layers['Atlas'].data
    for i in range(len(uvl)):
        u,v=uvl[i].uv
        uvl[i].uv=(x0+pad+u*(x1-x0-2*pad), y0+pad+v*(y1-y0-2*pad))
    summary.append({'part':nm,'res':res,'cell':CELLS[nm]})
    print('baked part', nm, res)

# join back
bpy.ops.object.select_all(action='DESELECT')
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active=parts[0]
bpy.ops.object.join()
obj=parts[0]; me=obj.data
matnames=[m.name.lower() for m in me.materials]
part=[None]*len(me.vertices)
for p in me.polygons:
    for vi in p.vertices: part[vi]=matnames[p.material_index]
runs=[];cur=None;st=0
for i,pv in enumerate(part):
    if pv!=cur:
        if cur is not None: runs.append([st,i,cur])
        cur=pv;st=i
runs.append([st,len(part),cur])
json.dump([matnames[p.material_index] for p in me.polygons], open(os.path.join(outdir,'poly_mats.json'),'w'))
print('rejoined verts',len(me.vertices),'runs',len(runs))

# placeholder atlas images (replaced in post)
img_base=mkimg('atlas_base',1024,'base'); img_nrm=mkimg('atlas_nrm',512,'nrm'); img_rough=mkimg('atlas_rough',512,'rough')
mat=bpy.data.materials.new('char_atlas'); mat.use_nodes=True
nt=mat.node_tree
for n in list(nt.nodes):
    if n.type!='OUTPUT_MATERIAL': nt.nodes.remove(n)
out=next(n for n in nt.nodes if n.type=='OUTPUT_MATERIAL')
bsdf=nt.nodes.new('ShaderNodeBsdfPrincipled')
tb=nt.nodes.new('ShaderNodeTexImage'); tb.image=img_base
tn=nt.nodes.new('ShaderNodeTexImage'); tn.image=img_nrm
tr=nt.nodes.new('ShaderNodeTexImage'); tr.image=img_rough
vcol=nt.nodes.new('ShaderNodeVertexColor'); vcol.layer_name='Col'
mix=nt.nodes.new('ShaderNodeMix'); mix.data_type='RGBA'; mix.blend_type='MULTIPLY'; mix.inputs['Factor'].default_value=1.0
nt.links.new(tb.outputs['Color'], mix.inputs[6]); nt.links.new(vcol.outputs['Color'], mix.inputs[7])
nt.links.new(mix.outputs[2], bsdf.inputs['Base Color'])
nt.links.new(tn.outputs['Color'], bsdf.inputs['Normal'])
nt.links.new(tr.outputs['Color'], bsdf.inputs['Roughness'])
bsdf.inputs['Metallic'].default_value=0.0
nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
me.materials.clear(); me.materials.append(mat)

VAR=json.load(open('/downloads/maydan-characters/out_base/variants.json'))['variants'][0]
def s2l(c):
    c=c/255.0
    return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def hexrgb(h): return tuple(s2l(int(h[i:i+2],16)) for i in (1,3,5))
col=me.color_attributes.new(name='Col', type='FLOAT_COLOR', domain='POINT')
for i in range(len(me.vertices)): col.data[i].color=(1,1,1,1)
for a,b2,nm in runs:
    if nm in TINTABLE and VAR.get(nm):
        c=hexrgb(VAR[nm])
        for i in range(a,b2): col.data[i].color=(c[0],c[1],c[2],1.0)
me.color_attributes.active_color=col
for l in list(me.uv_layers):
    if l.name!='Atlas': me.uv_layers.remove(l)
me.uv_layers.active=me.uv_layers[0]

bpy.ops.object.select_all(action='DESELECT')
obj.select_set(True)
for a in arms: a.select_set(True)
bpy.context.view_layer.objects.active=obj
out_glb=os.path.join(outdir,'char_saqr_atlas.glb')
bpy.ops.export_scene.gltf(filepath=out_glb, export_format='GLB', use_selection=True,
    export_animations=False, export_apply=False, export_normals=True, export_tangents=False)
print('exported', out_glb, os.path.getsize(out_glb))
json.dump({'parts':[[a,b2,n] for a,b2,n in runs],'cells':CELLS,'variant':VAR}, open(os.path.join(outdir,'atlas_parts.json'),'w'), indent=1)
