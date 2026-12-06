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
from skinner import bone_segments, seg_dist

SRC = '/downloads/rocketbox/rb_mesh.npz'
TEXDIR = '/downloads/rocketbox/png'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/downloads/rocketbox/char_rocketbox.glb'
HEIGHT = float(sys.argv[2]) if len(sys.argv) > 2 else 1.80
SPEC = json.loads(os.environ.get('SPEC', '{}'))
TINT = SPEC.get('tint', {})
TEAM = SPEC.get('team')
TEAM_HEX = SPEC.get('team_color', '#1F6FE0' if TEAM == 'blue' else '#D03028') if TEAM else None


def hex255(h):
    return lin255(tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)))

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

# ---- the avatar's own skin weights, remapped onto the 22 game bones
MAP = {
    'Bip01 Pelvis': 'hips', 'Bip01 Spine': 'spine', 'Bip01 Spine1': 'spine1',
    'Bip01 Spine2': 'chest', 'Bip01 Neck': 'neck', 'Bip01 Head': 'head',
    'Bip01 L Clavicle': 'shoulder_l', 'Bip01 L UpperArm': 'upperarm_l',
    'Bip01 L Forearm': 'forearm_l', 'Bip01 L Hand': 'hand_l',
    'Bip01 R Clavicle': 'shoulder_r', 'Bip01 R UpperArm': 'upperarm_r',
    'Bip01 R Forearm': 'forearm_r', 'Bip01 R Hand': 'hand_r',
    'Bip01 L Thigh': 'thigh_l', 'Bip01 L Calf': 'shin_l',
    'Bip01 L Foot': 'foot_l', 'Bip01 L Toe0': 'toe_l',
    'Bip01 R Thigh': 'thigh_r', 'Bip01 R Calf': 'shin_r',
    'Bip01 R Foot': 'foot_r', 'Bip01 R Toe0': 'toe_r',
}
HEADBITS = ('Head', 'Eye', 'Jaw', 'Lip', 'Brow', 'Cheek', 'Nose', 'Tongue',
            'Masseter', 'Caninus', 'Mouth')


def game_bone(n):
    if n in MAP:
        return MAP[n]
    if 'Finger' in n:
        return 'hand_l' if ' L ' in n else 'hand_r'
    if any(b in n for b in HEADBITS):
        return 'head'
    return None


WN = d['WN']; WW = d['WW']
missing = 0
for i in range(len(V2)):
    vi = vi_list[i]
    acc = {}
    for k in range(WN.shape[1]):
        w = float(WW[vi, k])
        if w <= 1e-5:
            continue
        g = game_bone(str(WN[vi, k]))
        if g:
            acc[g] = acc.get(g, 0.0) + w
    if not acc:
        missing += 1
        continue
    top = sorted(acc.items(), key=lambda kv: -kv[1])[:4]
    ssum = sum(v for _, v in top) or 1.0
    m.w[i] = {k: v / ssum for k, v in top}
print('avatar weights used; verts without a mapped influence', missing)
if missing:
    tmp = Mesh(); tmp.p = m.p; tmp.uv = m.uv; tmp.t = m.t
    tmp.w = [{} for _ in m.p]
    skinner.auto_weights(tmp, sk, k=3, power=4.0, smooth_passes=2)
    for i in range(len(m.w)):
        if not m.w[i]:
            m.w[i] = tmp.w[i]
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
    'sm002_body': dict(name='mil_body', base='sm002_body_color_acu', nrm='sm002_body_normal', rough=0.86),
    'sm002_head': dict(name='mil_head', base='sm002_head_color', nrm='sm002_head_normal', rough=0.62),
    'sm002_helmet': dict(name='mil_helmet', base='sm002_helmet_color_acu', nrm='sm002_helmet_normal', rough=0.72),
    'sm002_equipment': dict(name='mil_equip', base='sm002_equipment_color_acu', nrm='sm002_equipment_normal', rough=0.80),
    'sm002_combat_knife': dict(name='mil_knife', base=None, nrm=None, rough=0.45),
}
# face cover: a wrap over the whole face plus a goggle band, so no skin shows
COVER = {'mil_mask': dict(col=(46, 48, 44), rough=0.95, metal=0.0),
         'mil_goggles': dict(col=(18, 20, 22), rough=0.22, metal=0.0)}


def lin255(rgb):
    out = []
    for c in rgb:
        c = c / 255.0
        out.append(round((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) * 255))
    return tuple(out)


def vnormals(V, F):
    N = np.zeros_like(V)
    a = V[F[:, 1]] - V[F[:, 0]]
    b = V[F[:, 2]] - V[F[:, 0]]
    n = np.cross(a, b)
    for k in range(3):
        np.add.at(N, F[:, k], n)
    L = np.linalg.norm(N, axis=1)
    L[L < 1e-9] = 1.0
    return N / L[:, None]


def shell(V, F, sel, off):
    N = vnormals(V, F)
    faces = F[sel]
    used = np.unique(faces)
    remap = -np.ones(len(V), np.int64)
    remap[used] = np.arange(len(used))
    return V[used] + N[used] * off, remap[faces], used


# ---- drop the helmet's own NVG mount (a small forward cluster on the crown)
heli = MATS.index('sm002_helmet')
hsel = np.where(MAT == heli)[0]
CH = V2[F2[hsel].reshape(-1)].reshape(-1, 3, 3).mean(1)
drop_local = (CH[:, 1] > 1.720) & (CH[:, 2] > 0.060)
drop = hsel[drop_local]
if len(drop):
    keep = np.ones(len(MAT), bool)
    keep[drop] = False
    MAT = MAT[keep]; F2 = F2[keep]; UV = UV[keep]
print('  dropped NVG mount faces', len(drop))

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
        t = TINT.get(md['name'])
        if t:
            mat['color'] = tuple(max(0, min(255, round(c * 255))) for c in t)
    else:
        mat['color'] = (23, 23, 26)
    parts.append(dict(mesh=sm, mat=mat))
    print('  part %-10s v %5d t %5d tex %s' % (md['name'], len(sm.p), len(sm.t), bool(mat['base'])))


# ---- face cover: a wrap over the face plus a goggle band, so no skin shows
hi = MATS.index('sm002_head')
head_faces = np.where(MAT == hi)[0]
C = V2[F2[head_faces]].mean(1)
sel_mask = (C[:, 1] > 1.430) & (C[:, 1] < 1.805) & (C[:, 2] > -0.060)
MV, MF, MU = shell(V2, F2[head_faces], sel_mask, 0.013)
sel_gog = (C[:, 1] > 1.652) & (C[:, 1] < 1.702) & (C[:, 2] > 0.010) & (np.abs(C[:, 0]) < 0.082)
GV, GF, GU = shell(V2, F2[head_faces], sel_gog, 0.018)
for nm, VV, FF, UU, c in (('mil_mask', MV, MF, MU, lin255((38, 42, 36))), ('mil_goggles', GV, GF, GU, lin255((14, 16, 18)))):
    sm = Mesh()
    sm.p = [tuple(map(float, q)) for q in VV]
    sm.uv = [(0.5, 0.5)] * len(VV)
    sm.t = [tuple(map(int, q)) for q in FF]
    sm.w = [m.w[i] for i in UU]
    parts.append(dict(mesh=sm, mat={'name': nm, 'base': None, 'normal': None, 'orm': None,
                                    'tile': None, 'rough': COVER[nm]['rough'], 'metal': 0.0,
                                    'color': c}))
    print('  cover %-12s v %5d t %5d' % (nm, len(sm.p), len(sm.t)))

if TEAM_HEX:
    ei = MATS.index('sm002_equipment')
    ef = np.where(MAT == ei)[0]
    CE = V2[F2[ef]].mean(1)
    sel_t = (CE[:, 1] > 1.195) & (CE[:, 1] < 1.265) & (CE[:, 2] > 0.02)
    TV, TF, TU = shell(V2, F2[ef], sel_t, 0.016)
    sm = Mesh()
    sm.p = [tuple(map(float, q)) for q in TV]
    sm.uv = [(0.5, 0.5)] * len(TV)
    sm.t = [tuple(map(int, q)) for q in TF]
    sm.w = [m.w[i] for i in TU]
    parts.append(dict(mesh=sm, mat={'name': 'mil_team', 'base': None, 'normal': None, 'orm': None,
                                    'tile': None, 'rough': 0.70, 'metal': 0.0, 'color': hex255(TEAM_HEX)}))
    print('  team band v %5d t %5d' % (len(sm.p), len(sm.t)))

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
