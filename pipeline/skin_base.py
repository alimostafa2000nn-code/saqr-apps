# -*- coding: utf-8 -*-
"""Skin the merged base-mesh character onto the 22-bone rig and prove it poses.

Reads base_merged.npz (body + head + eyes already welded and decimated), scales
it to the rig height, computes the automatic weights from cbody4.skeleton4 (the
exact 22 bones and lengths the 12 clips were built on), exports the glb and
renders a few posed views with linear blend skinning.
"""
import sys, math, os
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, skinner, matlib, cglb2, raster2, tpose3

HEIGHT = 1.850
OUT = '/downloads/maydan-characters/out_base/char_saqr_desert_base.glb'
TEX = '/downloads/maydan-characters/out_base/textures'


def rot(ax, deg):
    a = math.radians(deg)
    c, s = math.cos(a), math.sin(a)
    x, y, z = ax
    n = math.sqrt(x * x + y * y + z * z)
    x, y, z = x / n, y / n, z / n
    K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]])
    return np.eye(3) * c + s * K + (1 - c) * np.outer([x, y, z], [x, y, z])


def fk(sk, pose):
    """world rotation and posed joint position for every bone."""
    pos = {n: np.array(p, float) for (n, _, p) in sk}
    par = {n: q for (n, q, _) in sk}
    R, P = {}, {}
    for (n, q, p) in sk:
        loc = rot(*pose[n]) if n in pose else np.eye(3)
        if q and q in R:
            R[n] = R[q] @ loc
            P[n] = R[q] @ (pos[n] - pos[q]) + P[q]
        else:
            R[n] = loc
            P[n] = pos[n].copy()
    return R, P, pos


def lbs(V, W, sk, pose):
    R, P, pos = fk(sk, pose)
    out = V.copy()
    for i, w in enumerate(W):
        acc = np.zeros(3)
        tot = 0.0
        for n, val in w.items():
            if val < 1e-4:
                continue
            tot += val
            acc += val * (R[n] @ (V[i] - pos[n]) + P[n])
        out[i] = acc / tot if tot > 1e-6 else V[i]
    return out


def shot(V, F, yaw, W, H, cx, cy, half):
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    tex = np.zeros((8, 8, 3), np.uint8) + np.array([196, 163, 142], np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, tex, yaw, 0.0, W, H, center=(cx, cy, 0.0), half=half,
                        alpha=True, amb=0.32, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
    return bg


if __name__ == '__main__':
    d = np.load('/downloads/chars/base_merged.npz')
    V, F = d['V'], d['F'].astype(np.int64)
    y0, y1 = V[:, 1].min(), V[:, 1].max()
    s = HEIGHT / (y1 - y0)
    V = V * s
    V[:, 1] -= V[:, 1].min()
    print('scaled %.4f -> %.4f, bbox %s %s' % (y1 - y0, HEIGHT, V.min(0).round(3), V.max(0).round(3)))
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    m.w = [{} for _ in range(len(V))]
    sk = cbody4.skeleton4(HEIGHT)
    skinner.auto_weights(m, sk, k=3, power=4.0, smooth_passes=2)
    print(skinner.report(m, sk))
    # bone lengths, for the animator
    pos = cbody4.jpos(sk)
    par = {n: q for (n, q, _) in sk}
    bl = {}
    for (n, q, p) in sk:
        if q:
            bl[n] = round(float(np.linalg.norm(np.array(p) - np.array(pos[q]))), 4)
    print('bone lengths', bl)

    POSE = {
        'spine': ((1, 0, 0), -4), 'chest': ((1, 0, 0), -3), 'head': ((1, 0, 0), 2),
        'upperarm_l': ((0, 0, 1), 42), 'forearm_l': ((0, 0, 1), 25),
        'upperarm_r': ((0, 0, 1), -52), 'forearm_r': ((0, 0, 1), -48), 'hand_r': ((0, 1, 0), -25),
        'thigh_l': ((1, 0, 0), 12), 'shin_l': ((1, 0, 0), -16),
        'thigh_r': ((1, 0, 0), -10), 'shin_r': ((1, 0, 0), 14),
    }
    Vp = lbs(V, m.w, sk, POSE)
    a = shot(Vp, F, 0.0, 420, 840, 0.0, 0.92, 0.98)
    b = shot(Vp, F, 1.15, 420, 840, 0.0, 0.92, 0.98)
    c = shot(Vp, F, 0.42, 560, 560, 0.0, 1.30, 0.55)
    sh = Image.new('RGB', (840 + 560, 840), (38, 38, 40))
    sh.paste(a, (0, 0)); sh.paste(b, (420, 0)); sh.paste(c, (840, 0))
    sh.save('/downloads/chars/zz_skin_base.png')
    print('posed render saved')

    os.makedirs(TEX, exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(OUT)
    mt = [dict(name='skin', texname='textures/skin', **matlib.get('skin'))]
    cglb2.export_multi(OUT, [dict(mesh=m, mat=mt[0])], sk, 'char_saqr_desert_base', HEIGHT)
    cglb2.EXTERNAL_DIR = None
    print('wrote', OUT, os.path.getsize(OUT), 'bytes')
