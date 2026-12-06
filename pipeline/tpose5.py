# -*- coding: utf-8 -*-
"""A-pose -> T-pose, attempt 4: surface partition + partial-angle rotation.

The arm bone in a narrow A-pose lies right beside the ribs, so no distance to a
bone can separate arm from flank. Two changes fix that:

1. the arm/torso boundary is found ON THE SURFACE: Dijkstra from the fingertips
   (d_arm) and from the spine midline (d_torso); a vertex belongs to the arm
   where it is geodesically closer to the hand than to the midline, which puts
   the boundary exactly in the armpit crease.
2. each vertex rotates about the shoulder by w * angle instead of blending two
   positions, so the transition band keeps its radius and cannot collapse into
   a flat shelf.
"""
import sys, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
import tpose3, pose_tpose as PT

TARGET_H = 1.820
SHOULDER_Y = 1.476
SHOULDER_X = 0.182
BAND = 0.030


def smooth_field(w, F, n, k=0.5):
    adj = {}
    for (a, b, c) in F:
        for u, v in ((a, b), (b, c), (c, a)):
            adj.setdefault(int(u), set()).add(int(v))
            adj.setdefault(int(v), set()).add(int(u))
    for _ in range(n):
        out = w.copy()
        for i, nb in adj.items():
            if not nb:
                continue
            s = sum(w[j] for j in nb)
            out[i] = w[i] * (1 - k) + (s / len(nb)) * k
        w = out
    return w


def run(V, F, band=BAND, band_smooth=3):
    out = V.copy()
    E = tpose3.edges_of(F, len(V))
    info = {}
    for s in (1.0, -1.0):
        tips = [i for i in range(len(V)) if V[i, 0] * s > 0.42]
        mid = [i for i in range(len(V)) if abs(V[i, 0]) < 0.035 and 0.95 < V[i, 1] < 1.50]
        d_arm = tpose3.geodesic(V, E, tips, 1.6)
        d_tor = tpose3.geodesic(V, E, mid, 1.6)
        w = np.zeros(len(V))
        for i in range(len(V)):
            a, b = d_arm.get(i), d_tor.get(i)
            if a is None and b is None:
                continue
            if a is None:
                continue
            if b is None:
                w[i] = 1.0
                continue
            w[i] = 1.0 / (1.0 + math.exp((a - b) / band))
        w = smooth_field(w, F, band_smooth)
        piv = np.array([s * SHOULDER_X, SHOULDER_Y, 0.0])
        tip = V[max(tips, key=lambda i: V[i, 0] * s)]
        d = tip - piv
        ang = math.atan2(-d[1], abs(d[0]))
        moved = 0
        for i in range(len(V)):
            if w[i] < 1e-3:
                continue
            a = ang * float(w[i])
            c, si = math.cos(a), math.sin(a)
            dx, dy, dz = V[i] - piv
            out[i, 0] = piv[0] + dx * c - dy * si * s
            out[i, 1] = piv[1] + dx * si * s + dy * c
            out[i, 2] = V[i, 2]
            if w[i] > 0.02:
                moved += 1
        info[s] = dict(angle=round(math.degrees(ang), 1), arm_verts=int((w > 0.5).sum()),
                       moved=moved, full=int((w > 0.99).sum()))
    return out, info


if __name__ == '__main__':
    d = PT.load_glb(PT.BODY, {'female_v006lowresUV'})
    V0, UV, F0 = list(d.values())[0]
    F0 = F0.astype(np.int32)
    V0, UV, F0 = tpose3.weld(V0, UV, F0)
    V, sc = tpose3.scale_to(V0, TARGET_H)
    Vt, info = run(V, F0)
    print(info)
    print('bbox', Vt.min(0).round(3), Vt.max(0).round(3))
    np.savez('/downloads/chars/base_body_tpose.npz', V=Vt, UV=UV, F=F0)
    a = tpose3.render(Vt, F0, 0.0)
    b = tpose3.render(Vt, F0, 1.2)
    c = tpose3.render(Vt, F0, -0.9)
    sh = Image.new('RGB', (1560, 860), (38, 38, 40))
    sh.paste(a, (0, 0)); sh.paste(b, (520, 0)); sh.paste(c, (1040, 0))
    sh.save('/downloads/chars/zz_tpose5.png')
    # shoulder close-up
    m = tpose3.Mesh()
    m.p = [tuple(map(float, p)) for p in Vt]
    m.uv = [(0.5, 0.5)] * len(Vt)
    m.t = [tuple(map(int, t)) for t in F0]
    tex = np.zeros((8, 8, 3), np.uint8) + np.array([200, 168, 148], np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    import raster2
    im = raster2.render(m, tex, 0.35, 0.0, 620, 520, center=(0.16, 1.40, 0.0), half=0.36,
                        alpha=True, amb=0.32, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
    bg.save('/downloads/chars/zz_tpose5_shoulder.png')
    print('saved')
