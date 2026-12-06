# -*- coding: utf-8 -*-
"""Rocketbox Military_Male_01 -> game character GLB.

The mesh comes from the FBX (T-posed by rb_export2.py), is scaled to 1.80 m with
the feet on the ground and skinned to the game's frozen 22-bone rig, so the 18
existing clips play unchanged.
"""
import os, sys, json
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, skinner, cglb2

SRC = '/downloads/rocketbox/rb_mesh.npz'
TEXDIR = '/downloads/rocketbox/png'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/downloads/rocketbox/char_rocketbox.glb'
HEIGHT = float(sys.argv[2]) if len(sys.argv) > 2 else 1.80

d = np.load(SRC, allow_pickle=True)
V, F, UV, MAT = d['V'], d['F'], d['UV'], d['MAT']
MATS = [str(x) for x in d['MATS']]
print('in', V.shape, F.shape, MATS)

# Blender (x, y, z) -> glTF (x, z, -y); feet on the ground; scale to HEIGHT
G = np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1)
G[:, 1] -= G[:, 1].min()
s = HEIGHT / G[:, 1].max()
G *= s
print('scaled height %.4f  span x %.3f' % (G[:, 1].max(), np.abs(G[:, 0]).max()))

# de-index so every face corner owns its uv
pairs = {}
vi_list, uv_list, F2 = [], [], []
for f in range(len(F)):
    tri = []
    for k in range(3):
        key = (int(F[f, k]), round(float(UV[f, k, 0]), 5), round(float(UV[f, k, 1]), 5))
        idx = pairs.get(key)
        if idx is None:
            idx = len(vi_list)
            pairs[key] = idx
            vi_list.append(int(F[f, k])); uv_list.append((float(UV[f, k, 0]), float(UV[f, k, 1])))
        tri.append(idx)
    F2.append(tri)
V2 = G[np.array(vi_list)]
UV2 = np.array(uv_list)
F2 = np.array(F2, np.int64)
print('de-indexed verts', len(V2), 'tris', len(F2))

# weights on the frozen 22-bone rig
m = Mesh()
m.p = [tuple(map(float, p)) for p in V2]
m.uv = [tuple(x) for x in UV2]
m.t = [tuple(map(int, q)) for q in F2]
m.w = [{} for _ in range(len(V2))]
sk = cbody4.skeleton4(HEIGHT)
skinner.auto_weights(m, sk, k=3, power=4.0, smooth_passes=2)
nz = sum(1 for w in m.w if w)
print('weighted verts', nz, '/', len(m.w))

# textures
def tex(name):
    for ext in ('.jpg', '.png'):
        p = os.path.join(TEXDIR, name + ext)
        if os.path.exists(p):
            return open(p, 'rb').read()
    return None


MATDEF = {
    'sm002_body': dict(name='body', base='sm002_body_color_acu', nrm='sm002_body_normal', rough=0.86),
    'sm002_head': dict(name='head', base='sm002_head_color', nrm='sm002_head_normal', rough=0.62),
    'sm002_helmet': dict(name='helmet', base='sm002_helmet_color_acu', nrm='sm002_helmet_normal', rough=0.72),
    'sm002_equipment': dict(name='equipment', base='sm002_equipment_color_acu', nrm='sm002_equipment_normal', rough=0.80),
    'sm002_combat_knife': dict(name='knife', base=None, nrm=None, rough=0.45),
}

parts = []
for mi, mname in enumerate(MATS):
    sel = np.where(MAT == mi)[0]
    if not len(sel):
        continue
    faces = F2[sel]
    used = np.unique(faces)
    remap = -np.ones(len(V2), np.int64); remap[used] = np.arange(len(used))
    sm = Mesh()
    sm.p = [m.p[i] for i in used]
    sm.uv = [m.uv[i] for i in used]
    sm.t = [tuple(map(int, remap[f])) for f in faces]
    sm.w = [m.w[i] for i in used]
    md = MATDEF[mname]
    mat = {'name': md['name'], 'base': None, 'normal': None, 'orm': None,
           'tile': None, 'rough': md['rough'], 'metal': 0.0, 'color': None}
    if md['base']:
        mat['base'] = tex(md['base'])
        mat['normal'] = tex(md['nrm'])
        mat['texname'] = md['name']
    else:
        mat['color'] = (23, 23, 26)
    parts.append(dict(mesh=sm, mat=mat))
    print('  part %-10s v %5d t %5d tex %s' % (md['name'], len(sm.p), len(sm.t), bool(mat['base'])))

os.makedirs(os.path.dirname(OUT), exist_ok=True)
cglb2.EXTERNAL_DIR = os.path.join(os.path.dirname(OUT), 'tex')
os.makedirs(cglb2.EXTERNAL_DIR, exist_ok=True)
info = cglb2.export_multi(OUT, parts, sk, 'char_rocketbox', HEIGHT)
cglb2.EXTERNAL_DIR = None
print(info)


def prefix_uris(path, prefix='tex/'):
    import struct as _s
    b = open(path, 'rb').read()
    n = _s.unpack('<I', b[12:16])[0]
    js = json.loads(b[20:20 + n])
    bin_ = b[20 + n + 8:]
    for im in js.get('images', []):
        u = im.get('uri')
        if u and not u.startswith(prefix):
            im['uri'] = prefix + u
    jb = json.dumps(js, separators=(',', ':')).encode()
    jb += b' ' * ((4 - len(jb) % 4) % 4)
    out = b'glTF' + _s.pack('<II', 2, 12 + 8 + len(jb) + 8 + len(bin_)) + _s.pack('<II', len(jb), 0x4E4F534A) + jb + _s.pack('<II', len(bin_), 0x004E4942) + bin_
    open(path, 'wb').write(out)


prefix_uris(OUT)
print('wrote', OUT, os.path.getsize(OUT))
