# -*- coding: utf-8 -*-
"""tpose5 with tunable boundary: python3 tpose5b.py <band> <smooth_passes> <sharpen> <tag>"""
import sys, math, os
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
import tpose3, tpose5, pose_tpose as PT, raster2

band = float(sys.argv[1]); sm = int(sys.argv[2]); sharp = float(sys.argv[3]); tag = sys.argv[4]
d = PT.load_glb(PT.BODY, {'female_v006lowresUV'})
V0, UV, F0 = list(d.values())[0]
F0 = F0.astype(np.int32)
V0, UV, F0 = tpose3.weld(V0, UV, F0)
V, sc = tpose3.scale_to(V0, tpose5.TARGET_H)

# replicate run() but keep w so we can sharpen
E = tpose3.edges_of(F0, len(V))
out = V.copy()
for s in (1.0, -1.0):
    tips = [i for i in range(len(V)) if V[i, 0] * s > 0.42]
    mid = [i for i in range(len(V)) if abs(V[i, 0]) < 0.035 and 0.95 < V[i, 1] < 1.50]
    d_arm = tpose3.geodesic(V, E, tips, 1.6)
    d_tor = tpose3.geodesic(V, E, mid, 1.6)
    w = np.zeros(len(V))
    for i in range(len(V)):
        a, b = d_arm.get(i), d_tor.get(i)
        if a is None:
            continue
        if b is None:
            w[i] = 1.0
            continue
        w[i] = 1.0 / (1.0 + math.exp((a - b) / band))
    w = tpose5.smooth_field(w, F0, sm, 0.35)
    if sharp > 0:
        lo = 0.5 - 0.5 * (1 - sharp)
        hi = 0.5 + 0.5 * (1 - sharp)
        w = np.clip((w - lo) / (hi - lo), 0, 1)
        w = w * w * (3 - 2 * w)
    piv = np.array([s * tpose5.SHOULDER_X, tpose5.SHOULDER_Y, 0.0])
    tip = V[max(tips, key=lambda i: V[i, 0] * s)]
    dd = tip - piv
    ang = math.atan2(-dd[1], abs(dd[0]))
    for i in range(len(V)):
        if w[i] < 1e-3:
            continue
        a = ang * float(w[i])
        c, si = math.cos(a), math.sin(a)
        dx, dy, dz = V[i] - piv
        out[i, 0] = piv[0] + dx * c - dy * si * s
        out[i, 1] = piv[1] + dx * si * s + dy * c
print(tag, 'full', int((w > 0.99).sum()), 'half', int(((w > 0.2) & (w < 0.8)).sum()))

def shot(Vt, yaw, W, H, cx, cy, half, name):
    m = tpose3.Mesh()
    m.p = [tuple(map(float, p)) for p in Vt]
    m.uv = [(0.5, 0.5)] * len(Vt)
    m.t = [tuple(map(int, t)) for t in F0]
    tex = np.zeros((8, 8, 3), np.uint8) + np.array([200, 168, 148], np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, tex, yaw, 0.0, W, H, center=(cx, cy, 0.0), half=half,
                        alpha=True, amb=0.32, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
    return bg

a = shot(out, 0.0, 420, 840, 0.0, 0.92, 0.98, 'f')
b = shot(out, 1.1, 420, 840, 0.0, 0.92, 0.98, 's')
c = shot(out, 0.35, 560, 460, 0.20, 1.40, 0.34, 'sh')
sh = Image.new('RGB', (840 + 560, 840), (38, 38, 40))
sh.paste(a, (0, 0)); sh.paste(b, (420, 0)); sh.paste(c, (840, 0))
sh.save('/downloads/chars/zz_tp_%s.png' % tag)
np.savez('/downloads/chars/tp_%s.npz' % tag, V=out, UV=UV, F=F0)
print('saved', tag)
