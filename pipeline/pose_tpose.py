# -*- coding: utf-8 -*-
"""A-pose -> T-pose for the base body, then (next run) decimate and attach the head.

The base body hangs its arms almost straight down (arm axis 18 deg off vertical).
The skinner weights from bone segments, so the mesh must be a T-pose first.
"""
import sys, json, struct
sys.path.insert(0, '/downloads/chars')
import numpy as np
from cgeom import Mesh
import raster2
from PIL import Image

BODY = '/downloads/body_male_realistic-76347a5b.glb'
HEAD = '/downloads/head_realistic-224c9bff.glb'


def load_glb(path, want=None):
    b = open(path, 'rb').read()
    ln = struct.unpack('<I', b[12:16])[0]
    J = json.loads(b[20:20 + ln])
    off = 20 + ln
    blen = struct.unpack('<I', b[off:off + 4])[0]
    BIN = b[off + 8:off + 8 + blen]
    def acc(i):
        a = J['accessors'][i]; bv = J['bufferViews'][a['bufferView']]
        start = bv.get('byteOffset', 0) + a.get('byteOffset', 0); n = a['count']
        fmt = {5126: 'f', 5125: 'I', 5123: 'H', 5121: 'B'}[a['componentType']]
        comp = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
        sz = struct.calcsize(fmt); stride = bv.get('byteStride') or comp * sz
        return np.array([struct.unpack_from('<' + fmt * comp, BIN, start + k * stride)
                         for k in range(n)], dtype=np.float32)
    out = {}
    for me in J['meshes']:
        nm = me.get('name')
        if want and nm not in want:
            continue
        V, T, F, base = [], [], [], 0
        for pr in me['primitives']:
            P = acc(pr['attributes']['POSITION'])
            UV = acc(pr['attributes']['TEXCOORD_0']) if 'TEXCOORD_0' in pr['attributes'] else np.zeros((len(P), 2), np.float32)
            I = acc(pr['indices']).reshape(-1)
            V.append(P); T.append(UV); F.append(I + base); base += len(P)
        out[nm] = (np.vstack(V), np.vstack(T), np.vstack(F).reshape(-1, 3))
    return out


def to_mesh(V, UV, F):
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [tuple(map(float, u)) for u in UV]
    m.w = [{} for _ in range(len(V))]
    m.t = [tuple(map(int, t)) for t in F]
    return m


def tpose(V, pivot_y=1.395, pivot_x=0.175, inner=0.055, outer=0.125):
    """rotate each arm about its shoulder so the arm axis lies on +-X."""
    V = V.copy()
    for s in (1.0, -1.0):
        sel = (V[:, 0] * s) > 0.26
        if sel.sum() < 50:
            continue
        P = V[sel]
        # direction of the arm: from the shoulder pivot to the far end
        far = P[np.argmax(P[:, 0] * s)]
        piv = np.array([s * pivot_x, pivot_y, 0.005])
        d = far - piv
        d = d / np.linalg.norm(d)
        tgt = np.array([s, 0.0, 0.0])
        ax = np.cross(d, tgt); na = np.linalg.norm(ax)
        if na < 1e-6:
            continue
        ax /= na
        ang = float(np.arccos(max(-1.0, min(1.0, float(np.dot(d, tgt))))))
        c, si = np.cos(ang), np.sin(ang)
        K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]])
        R = np.eye(3) * c + si * K + (1 - c) * np.outer(ax, ax)
        rel = V - piv
        t = rel @ d                       # along the arm axis
        perp = np.linalg.norm(rel - np.outer(t, d), axis=1)
        w = np.clip((t - 0.020) / 0.100, 0, 1)
        w = w * w * (3 - 2 * w)
        wp = 1.0 - np.clip((perp - 0.100) / 0.060, 0, 1)
        wp = wp * wp * (3 - 2 * wp)
        side = np.clip((V[:, 0] * s - 0.02) / 0.06, 0, 1)
        w = w * wp * side
        rot = rel @ R.T + piv
        V = V + (rot - V) * w[:, None]
    return V


def render(V, F, out, yaw=0.0, W=520, H=860, half=0.95, cy=0.85):
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, t)) for t in F]
    tex = np.zeros((16, 16, 3), np.uint8) + np.array([200, 168, 148], np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    img = raster2.render(m, tex, yaw, 0.0, W, H, center=(0.0, cy, 0.0), half=half,
                         alpha=True, amb=0.32, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                         rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', img.size, (38, 38, 40)); bg.paste(img, (0, 0), img)
    bg.save(out)
    return bg


if __name__ == '__main__':
    d = load_glb(BODY, {'female_v006lowresUV'})
    V, UV, F = list(d.values())[0]
    V2 = tpose(V)
    print('bbox before', V.min(0).round(3), V.max(0).round(3))
    print('bbox after ', V2.min(0).round(3), V2.max(0).round(3))
    np.savez('/downloads/chars/base_body_tpose.npz', V=V2, UV=UV, F=F)
    a = render(V, F, '/downloads/chars/zz_tpose_before.png')
    b = render(V2, F, '/downloads/chars/zz_tpose_after.png')
    sh = Image.new('RGB', (1040, 860), (38, 38, 40))
    sh.paste(a, (0, 0)); sh.paste(b, (520, 0))
    sh.save('/downloads/chars/zz_tpose_check.png')
    print('saved')
