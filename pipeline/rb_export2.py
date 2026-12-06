"""Import Rocketbox FBX, raise the A-pose arms to T, bake with the depsgraph,
dump the deformed mesh to npz."""
import bpy, sys, math
import numpy as np
from mathutils import Matrix, Vector

src, out = sys.argv[-2], sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=src)

arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][0]
mesh = [o for o in bpy.data.objects if o.type == 'MESH'][0]
print('MODIFIERS', [(m.name, m.type) for m in mesh.modifiers])
print('VGROUPS', len(mesh.vertex_groups))


def jpos(nm):
    b = arm.data.bones[nm]
    return arm.matrix_world @ b.head_local


def bbox(V):
    return V.min(0).round(3).tolist(), V.max(0).round(3).tolist()


V0 = np.array([tuple(mesh.matrix_world @ v.co) for v in mesh.data.vertices], float)
print('BEFORE', bbox(V0))

bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='POSE')
for side in ('L', 'R'):
    sh = jpos('Bip01 %s UpperArm' % side)
    el = jpos('Bip01 %s Forearm' % side)
    d = el - sh
    ang = math.atan2(-d.z, abs(d.x))
    sgn = 1.0 if side == 'L' else -1.0
    pb = arm.pose.bones['Bip01 %s UpperArm' % side]
    bpy.context.view_layer.update()
    cur = pb.matrix.copy()
    # armature-space direction of the arm, rotated onto the horizontal outward axis
    sh_a = arm.data.bones['Bip01 %s UpperArm' % side].head_local
    el_a = arm.data.bones['Bip01 %s Forearm' % side].head_local
    d_cur = (el_a - sh_a).normalized()
    d_tgt = (arm.matrix_world.to_3x3().inverted() @ Vector((sgn, 0.0, 0.0))).normalized()
    q = d_cur.rotation_difference(d_tgt)
    T = Matrix.Translation(sh_a)
    pb.matrix = T @ q.to_matrix().to_4x4() @ T.inverted() @ cur
    bpy.context.view_layer.update()
    print('POSED', side, round(math.degrees(ang), 2),
          'elbow now', [round(x, 3) for x in (arm.matrix_world @ arm.pose.bones['Bip01 %s Forearm' % side].head)])
bpy.ops.object.mode_set(mode='OBJECT')

dg = bpy.context.evaluated_depsgraph_get()
ev = mesh.evaluated_get(dg)
me2 = ev.to_mesh()
M = mesh.matrix_world
V = np.array([tuple(M @ v.co) for v in me2.vertices], float)
print('AFTER', bbox(V))
print('verts', len(V), 'polys', len(me2.polygons))

loops = np.array([l.vertex_index for l in me2.loops], np.int64)
uf = np.array([p.loop_start for p in me2.polygons], np.int64)
nf = np.array([p.loop_total for p in me2.polygons], np.int64)
matidx = np.array([p.material_index for p in me2.polygons], np.int64)
uvd = me2.uv_layers.active.data
UVl = np.array([tuple(uvd[l].uv) for l in range(len(me2.loops))], float)
mats = [m.name if m else 'none' for m in me2.materials]

# triangulate polygons (quads -> two tris) keeping uv/material
FT, UVT, MT = [], [], []
for pi in range(len(me2.polygons)):
    s = uf[pi]; n = nf[pi]
    idx = loops[s:s + n]
    uv = UVl[s:s + n]
    for k in range(1, n - 1):
        FT.append((idx[0], idx[k], idx[k + 1]))
        UVT.append((uv[0], uv[k], uv[k + 1]))
        MT.append(matidx[pi])
F = np.array(FT, np.int64); UV = np.array(UVT, float); MAT = np.array(MT, np.int64)
print('TRIS', len(F), 'MATS', mats)
for i, n in enumerate(mats):
    print('  mat', i, n, int((MAT == i).sum()))
np.savez(out, V=V, F=F, UV=UV, MAT=MAT, MATS=np.array(mats))
print('wrote', out)
