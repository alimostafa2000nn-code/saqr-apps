# -*- coding: utf-8 -*-
"""Blender: viewmodel arms + M416 in the hands, 4 clips, exported as one GLB."""
import bpy, math, sys
from mathutils import Vector, Quaternion, Matrix

ARMS = '/downloads/maydan-characters/out_base/saqr_viewmodel_arms.glb'
WPN = '/downloads/chars/wpn_m416_built.glb'
OUT = '/downloads/maydan-characters/out_base/saqr_arms_fp.glb'

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=ARMS)
arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][0]
print('armature', arm.name, 'bones', len(arm.data.bones))

bpy.ops.import_scene.gltf(filepath=WPN)
wpn = [o for o in bpy.context.selected_objects if o.type == 'MESH']
if not wpn:
    wpn = [o for o in bpy.data.objects if o.type == 'MESH' and o.parent is None]
print('weapon objects', [o.name for o in wpn])

bpy.context.view_layer.update()
arms_mesh = [o for o in bpy.data.objects if o.type == 'MESH' and o.vertex_groups.get('hand_r')][0]
gi_r = arms_mesh.vertex_groups['hand_r'].index
gi_l = arms_mesh.vertex_groups['hand_l'].index
cr = Vector((0,0,0)); nr = 0
cl = Vector((0,0,0)); nl = 0
for v in arms_mesh.data.vertices:
    w = {g.group: g.weight for g in v.groups}
    if w.get(gi_r, 0) > 0.9:
        cr += arms_mesh.matrix_world @ v.co; nr += 1
    if w.get(gi_l, 0) > 0.9:
        cl += arms_mesh.matrix_world @ v.co; nl += 1
cr /= max(1, nr); cl /= max(1, nl)
print('palm_r', [round(v,3) for v in cr], nr, 'palm_l', [round(v,3) for v in cl], nl)
fwd = (cl - cr).normalized()
up = Vector((0,0,1))
up = (up - fwd * up.dot(fwd)).normalized()
right = fwd.cross(up).normalized()
Mrot = Matrix((right, fwd, up)).transposed().to_4x4()
print('fwd', [round(v,3) for v in fwd])

# weapon: manifest frame (origin at grip, forward -Z) -> Blender +Y after import
GRIP_LOCAL = Vector((0.0, 0.03, -0.07))
R = Matrix.Rotation(math.radians(180.0), 4, 'Z')
wob = wpn[0]
for o in wpn[1:]:
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True); wob.select_set(True)
    bpy.context.view_layer.objects.active = wob
    bpy.ops.object.join()
wpn = [wob]
bpy.context.view_layer.update()
# bake the placement into the weapon mesh so it sits in the right hand
g0 = wob.matrix_world @ GRIP_LOCAL
T = Matrix.Translation(Vector((0.0, -0.30, 1.30))) @ R
wob.data.transform(wob.matrix_world)
wob.matrix_world = Matrix.Identity(4)
wob.data.transform(T)
bpy.context.view_layer.update()
# weight the weapon 100% to hand_r and join it into the skinned arms mesh
vg = wob.vertex_groups.new(name='hand_r')
vg.add(list(range(len(wob.data.vertices))), 1.0, 'REPLACE')
mesh_obj = [o for o in bpy.data.objects if o.type == 'MESH' and o.vertex_groups.get('hand_r') and o is not wob][0]
bpy.ops.object.select_all(action='DESELECT')
wob.select_set(True); mesh_obj.select_set(True)
bpy.context.view_layer.objects.active = mesh_obj
bpy.ops.object.join()
print('joined; verts', len(mesh_obj.data.vertices))
bpy.context.view_layer.update()

# ---- clips
def key(pb, frame, rot=None, loc=None):
    if rot is not None:
        pb.rotation_mode = 'QUATERNION'
        pb.rotation_quaternion = rot
        pb.keyframe_insert('rotation_quaternion', frame=frame)
    if loc is not None:
        pb.location = loc
        pb.keyframe_insert('location', frame=frame)

def qdeg(axis, deg):
    return Quaternion(Vector(axis), math.radians(deg))

def new_action(name):
    if arm.animation_data is None:
        arm.animation_data_create()
    a = bpy.data.actions.new(name)
    a.use_fake_user = True
    arm.animation_data.action = a
    return a

P = arm.pose.bones
def reset():
    for pb in P:
        pb.rotation_mode = 'QUATERNION'
        pb.rotation_quaternion = Quaternion((1,0,0,0))
        pb.location = (0,0,0)

# idle: breathing + tiny sway, 60f @30
reset(); new_action('idle')
for f, s in ((1,0.0),(15,1.0),(30,0.0),(45,-1.0),(60,0.0)):
    key(P['chest'], f, qdeg((1,0,0), 1.2*s))
    key(P['head'], f, qdeg((0,1,0), 0.8*s))
    key(P['hand_r'], f, qdeg((1,0,0), -0.7*s))
    key(P['hand_l'], f, qdeg((1,0,0), 0.6*s))
    P['hips'].location = (0, 0, 0.004*s); P['hips'].keyframe_insert('location', frame=f)

# walk: weapon bob + counter-roll, 30f
reset(); new_action('walk')
for f, s in ((1,0.0),(8,1.0),(15,0.0),(23,-1.0),(30,0.0)):
    key(P['hips'], f, qdeg((0,1,0), 1.6*s), loc=(0,0,0.010*s))
    key(P['chest'], f, qdeg((0,1,0), -1.1*s))
    key(P['upperarm_r'], f, qdeg((1,0,0), 2.2*s))
    key(P['upperarm_l'], f, qdeg((1,0,0), -2.0*s))
    key(P['hand_r'], f, qdeg((0,0,1), 1.4*s))

# fire: recoil kick then settle, 15f
reset(); new_action('fire')
for f, kick, lift in ((1,0.0,0.0),(2,1.0,1.0),(5,0.55,0.55),(9,0.22,0.2),(15,0.0,0.0)):
    key(P['upperarm_r'], f, qdeg((1,0,0), -6.0*kick))
    key(P['forearm_r'], f, qdeg((1,0,0), -3.0*kick))
    key(P['chest'], f, qdeg((1,0,0), 2.2*kick))
    key(P['head'], f, qdeg((1,0,0), 1.2*kick))
    P['hips'].location = (0, 0, -0.006*lift); P['hips'].keyframe_insert('location', frame=f)

# reload: dip and roll the weapon, 60f
reset(); new_action('reload')
for f, d in ((1,0.0),(10,0.6),(22,1.0),(40,0.85),(52,0.3),(60,0.0)):
    key(P['upperarm_r'], f, qdeg((1,0,0), 14.0*d))
    key(P['upperarm_r'], f, qdeg((0,0,1), -10.0*d)) if False else None
    key(P['forearm_r'], f, qdeg((0,1,0), -18.0*d))
    key(P['hand_r'], f, qdeg((0,1,0), 24.0*d))
    key(P['upperarm_l'], f, qdeg((1,0,0), 10.0*d))
    key(P['chest'], f, qdeg((1,0,0), 3.0*d))
    P['hips'].location = (0, 0, -0.012*d); P['hips'].keyframe_insert('location', frame=f)

arm.animation_data.action = bpy.data.actions['idle']
bpy.context.scene.frame_set(1)
bpy.context.view_layer.update()

# join weapon meshes into one object so the exporter makes one node
if len(wpn) > 1:
    bpy.ops.object.select_all(action='DESELECT')
    for o in wpn:
        o.select_set(True)
    bpy.context.view_layer.objects.active = wpn[0]
    bpy.ops.object.join()
    wpn = [wpn[0]]

# drop any stray objects (imported GLBs can carry junk meshes)
keep = {arm.name, mesh_obj.name}
for o in list(bpy.data.objects):
    if o.type == 'MESH' and o.name not in keep:
        bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True,
                          export_apply=False, export_animations=True,
                          export_animation_mode='ACTIONS', export_yup=True)
print('exported', OUT)
