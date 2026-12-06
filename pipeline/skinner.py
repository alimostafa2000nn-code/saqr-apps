# -*- coding: utf-8 -*-
"""Skin a new mesh onto the 22-bone rig and write a game glb.

    python3 skinner.py <mesh.obj|mesh.glb> <out.glb> [height]

Accepts OBJ (v / vt / vn / f, triangles or quads) or a glb. If the mesh has no
UVs a planar projection is generated. Weights are computed automatically from
the bone segments of cbody4.skeleton4, so any humanoid base mesh that is standing
in a T/A pose with feet at y=0 and facing +Z lands on the same rig the engine
already animates.

The bone names, order and hierarchy are exactly those of the delivered
characters, so the 12 clips retarget without changes.
"""
import sys, os, struct, json, math
sys.path.insert(0, '/downloads/chars')
from cgeom import Mesh
import cbody4, cglb2, matlib

NOMINAL = 1.850


# ---------------------------------------------------------------- loaders
def load_obj(path, scale=1.0, flip_v=True):
    pos, uv, tris = [], [], []
    m = Mesh()
    for line in open(path, 'r', errors='ignore'):
        p = line.split()
        if not p:
            continue
        if p[0] == 'v':
            pos.append((float(p[1]) * scale, float(p[2]) * scale, float(p[3]) * scale))
        elif p[0] == 'vt':
            uv.append((float(p[1]), 1.0 - float(p[2]) if flip_v else float(p[2])))
        elif p[0] == 'f':
            f = []
            for tok in p[1:]:
                bits = tok.split('/')
                vi = int(bits[0])
                ti = int(bits[1]) if len(bits) > 1 and bits[1] else 0
                vi = vi - 1 if vi > 0 else len(pos) + vi
                ti = ti - 1 if ti > 0 else (len(uv) + ti if ti else -1)
                f.append((vi, ti))
            for k in range(1, len(f) - 1):
                tris.append((f[0], f[k], f[k + 1]))
    idx = {}
    for tri in tris:
        nt = []
        for (vi, ti) in tri:
            key = (vi, ti)
            if key not in idx:
                u = uv[ti] if 0 <= ti < len(uv) else (0.5, 0.5)
                idx[key] = m.v(pos[vi], u, {})
            nt.append(idx[key])
        m.tri(*nt)
    return m


def load_glb(path):
    b = open(path, 'rb').read()
    ln = struct.unpack('<I', b[12:16])[0]
    J = json.loads(b[20:20 + ln])
    off = 20 + ln
    blen = struct.unpack('<I', b[off:off + 4])[0]
    BIN = b[off + 8:off + 8 + blen]
    m = Mesh()
    def acc(i):
        a = J['accessors'][i]
        bv = J['bufferViews'][a['bufferView']]
        start = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
        n = a['count']
        ct = a['componentType']
        fmt = {5126: 'f', 5125: 'I', 5123: 'H', 5121: 'B'}[ct]
        comp = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
        sz = struct.calcsize(fmt)
        stride = bv.get('byteStride') or comp * sz
        out = []
        for k in range(n):
            o = start + k * stride
            out.append(struct.unpack_from('<' + fmt * comp, BIN, o))
        return out
    for mesh in J['meshes']:
        for pr in mesh['primitives']:
            P = acc(pr['attributes']['POSITION'])
            T = acc(pr['attributes']['TEXCOORD_0']) if 'TEXCOORD_0' in pr['attributes'] else None
            base = len(m.p)
            for k, p in enumerate(P):
                m.v(tuple(p), tuple(T[k]) if T else (0.5, 0.5), {})
            I = [x[0] for x in acc(pr['indices'])]
            for k in range(0, len(I), 3):
                m.tri(base + I[k], base + I[k + 1], base + I[k + 2])
    return m


# ---------------------------------------------------------------- weights
def bone_segments(sk):
    """each bone becomes a segment; leaves get a stub along the parent direction."""
    pos = {n: p for (n, _, p) in sk}
    kids = {}
    for (n, par, p) in sk:
        if par:
            kids.setdefault(par, []).append(n)
    segs = {}
    for (n, par, p) in sk:
        if n in kids:
            q = pos[kids[n][0]]
        else:
            pp = pos[par] if par else (0.0, 0.0, 0.0)
            d = [p[i] - pp[i] for i in range(3)]
            L = math.sqrt(sum(x * x for x in d)) or 1.0
            stub = {'head': 0.10, 'hand_l': 0.09, 'hand_r': 0.09,
                    'toe_l': 0.07, 'toe_r': 0.07}.get(n, 0.06)
            q = tuple(p[i] + d[i] / L * stub for i in range(3))
        segs[n] = (p, q)
    return segs


def seg_dist(p, a, b):
    ax, ay, az = a; bx, by, bz = b
    vx, vy, vz = bx - ax, by - ay, bz - az
    L2 = vx * vx + vy * vy + vz * vz
    if L2 < 1e-12:
        t = 0.0
    else:
        t = ((p[0] - ax) * vx + (p[1] - ay) * vy + (p[2] - az) * vz) / L2
        t = 0.0 if t < 0 else (1.0 if t > 1 else t)
    cx, cy, cz = ax + vx * t, ay + vy * t, az + vz * t
    return math.sqrt((p[0] - cx) ** 2 + (p[1] - cy) ** 2 + (p[2] - cz) ** 2)


def auto_weights(m, sk, k=3, power=4.0, smooth_passes=2):
    segs = bone_segments(sk)
    names = [n for (n, _, _) in sk]
    wts = []
    for p in m.p:
        ds = sorted(((seg_dist(p, *segs[n]), n) for n in names))[:k]
        w = {n: 1.0 / ((d + 0.008) ** power) for d, n in ds}
        s = sum(w.values())
        wts.append({n: v / s for n, v in w.items()})
    # smooth over the edges so the joints do not crease
    if smooth_passes:
        adj = {}
        for (a, b, c) in m.t:
            for u, v in ((a, b), (b, c), (c, a)):
                adj.setdefault(u, set()).add(v)
                adj.setdefault(v, set()).add(u)
        for _ in range(smooth_passes):
            new = []
            for i, w in enumerate(wts):
                acc = dict(w)
                for j in adj.get(i, ()):
                    for n, v in wts[j].items():
                        acc[n] = acc.get(n, 0.0) + v * 0.5
                s = sum(acc.values())
                new.append({n: v / s for n, v in acc.items()})
            wts = new
    for i, w in enumerate(wts):
        m.w[i] = w
    return m


def report(m, sk):
    """sanity: does each region get the bones a human would expect?"""
    bad = 0
    for i, p in enumerate(m.p):
        dom = max(m.w[i].items(), key=lambda kv: kv[1])[0]
        x, y, z = p
        if y > 1.62 and not dom.startswith('head'):
            bad += 1
        elif x > 0.30 and not (dom.startswith('upperarm') or dom.startswith('forearm')
                               or dom.startswith('hand') or dom.startswith('shoulder')):
            bad += 1
        elif y < 0.45 and not (dom.startswith('shin') or dom.startswith('foot') or dom.startswith('toe')):
            bad += 1
    ys = [p[1] for p in m.p]
    return {'verts': len(m.p), 'tris': len(m.t), 'y': (round(min(ys), 3), round(max(ys), 3)),
            'suspicious': bad, 'joints': len(sk)}


def build(src, out, height=NOMINAL, mats=None, shared='textures'):
    m = load_obj(src) if src.lower().endswith('.obj') else load_glb(src)
    if height:
        ys = [p[1] for p in m.p]
        s = height / (max(ys) - min(ys))
        m.p = [(p[0] * s, (p[1] - min(ys)) * s, p[2] * s) for p in m.p]
    sk = cbody4.skeleton4(height)
    auto_weights(m, sk)
    print(report(m, sk))
    mt = mats or [dict(name='skin', texname=shared + '/skin', **matlib.get('skin'))]
    os.makedirs(os.path.dirname(out), exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(out)
    cglb2.export_multi(out, [dict(mesh=m, mat=mt[0])], sk, os.path.basename(out)[:-4], height)
    cglb2.EXTERNAL_DIR = None
    print('wrote', out, os.path.getsize(out), 'bytes')
    return m


if __name__ == '__main__':
    src, out = sys.argv[1], sys.argv[2]
    h = float(sys.argv[3]) if len(sys.argv) > 3 else NOMINAL
    build(src, out, h)
