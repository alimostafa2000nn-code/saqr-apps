import bpy, math
from mathutils import Vector
P='/downloads/maydan-characters/out_base/saqr_arms_fp.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=P)
for o in bpy.data.objects:
    if o.type=='MESH':
        import sys
print('MESH', o.name, 'parent_type', o.parent_type, 'bone', getattr(o,'parent_bone',''), 'parent', o.parent.name if o.parent else None)
for o in list(bpy.data.objects):
    if o.type=='MESH' and (o.name.startswith('Icosphere') or len(o.data.vertices) < 60):
        bpy.data.objects.remove(o, do_unlink=True)
meshes=[o for o in bpy.data.objects if o.type=='MESH']
bpy.context.view_layer.update()
mn=Vector((1e9,1e9,1e9)); mx=Vector((-1e9,-1e9,-1e9))
for o in meshes:
    for v in o.data.vertices:
        w=o.matrix_world @ v.co
        for i in range(3):
            mn[i]=min(mn[i],w[i]); mx[i]=max(mx[i],w[i])
ctr=(mn+mx)/2; size=max((mx-mn).x,(mx-mn).y,(mx-mn).z)
sys.stdout.flush();print('bbox',[round(v,3) for v in mn],[round(v,3) for v in mx],'size',round(size,3))
sc=bpy.context.scene; sc.render.engine='CYCLES'
sc.cycles.device='CPU'
sc.cycles.samples=12
sc.cycles.use_denoising=False
sc.render.resolution_x, sc.render.resolution_y = 860, 620
w=bpy.data.worlds.new('W'); sc.world=w; w.use_nodes=True
w.node_tree.nodes['Background'].inputs[0].default_value=(0.10,0.11,0.13,1)
def light(name,loc,e,sz):
    d=bpy.data.lights.new(name,'AREA'); d.energy=e; d.size=sz
    o=bpy.data.objects.new(name,d); sc.collection.objects.link(o); o.location=loc
    o.rotation_euler=(ctr-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light('key',(1.2,-1.6,1.5),300,1.2); light('fill',(-1.4,-0.9,0.9),120,1.5); light('rim',(0.4,1.6,1.2),200,1.2)
cd=bpy.data.cameras.new('C'); cd.lens=50
cam=bpy.data.objects.new('C',cd); sc.collection.objects.link(cam); sc.camera=cam
for i,off in enumerate(((1.0,-1.3,0.45),(-1.2,-1.0,0.3),(0.15,-1.6,0.15))):
    d=Vector(off).normalized()*size*2.0
    cam.location=ctr+d
    cam.rotation_euler=(ctr-cam.location).to_track_quat('-Z','Y').to_euler()
    sc.render.filepath='/tmp/arms_%d.png'%i
    bpy.ops.render.render(write_still=True)
print('rendered')
