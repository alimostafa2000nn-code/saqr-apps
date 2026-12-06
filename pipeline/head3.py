# -*- coding: utf-8 -*-
"""Head-only render, 3 angles: skin with the painted face texture, plus eyeballs,
iris, pupils, brows, lips and stubble on a palette pass."""
import sys, io
import numpy as np
from PIL import Image
from cgeom import Mesh
import raster2, facelib, face2

d = np.load('/downloads/chars/base_merged.npz')
V = d['V']; F = d['F'].astype(np.int64)
NB = int(d['NB']); NH = int(d['NH'])
H = V[NB:NB + NH]
FH = F[(F >= NB).all(1) & (F < NB + NH).all(1)] - NB
parts = face2.build(H, FH)
HV, HF = parts[0][1], parts[0][2]

TEX = np.array(Image.open(io.BytesIO(facelib.paint())).convert('RGB'))
names = []
for (n, _, _, c) in parts:
    if c is not None and n not in names:
        names.append(n)
PAL = np.zeros((8, 16 * 8, 3), np.uint8)
for k, n in enumerate(names):
    col = [c for (nn, _, _, c) in parts if nn == n][0]
    PAL[:, k * 16:(k + 1) * 16] = np.array(col, np.uint8)

def render(yaw, W=720, Hh=760, half=0.150, center=(0.0, 1.715, 0.0)):
    mm = Mesh()
    mm.p = [tuple(map(float, q)) for q in HV]
    mm.uv = [tuple(x) for x in facelib.uv_of(np.array(HV))]
    mm.t = [tuple(map(int, q)) for q in HF]
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(mm, TEX, yaw, 0.0, W, Hh, center=center, half=half, alpha=True,
                        amb=0.40, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0), rim_col=(1, 0.93, 0.8))
    PV, PF, PUV = [], [], []
    n = 0
    for (name, vv, ff, c) in parts:
        if c is None:
            continue
        k = names.index(name)
        PV.append(vv); PF.append(ff + n)
        PUV.append(np.tile([((k * 16 + 8) / (16.0 * 8), 0.5)], (len(vv), 1)))
        n += len(vv)
    m2 = Mesh()
    m2.p = [tuple(map(float, q)) for q in np.vstack(PV)]
    m2.uv = [tuple(x) for x in np.vstack(PUV)]
    m2.t = [tuple(map(int, q)) for q in np.vstack(PF)]
    im2 = raster2.render(m2, PAL, yaw, 0.0, W, Hh, center=center, half=half, alpha=True,
                         amb=0.40, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0), rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', im.size, (34, 35, 38))
    bg.paste(im, (0, 0), im)
    bg.paste(im2, (0, 0), im2)
    return bg

panels = [render(0.0), render(0.62), render(1.45)]
Wt = sum(p.width for p in panels) + 40
out = Image.new('RGB', (Wt, panels[0].height + 20), (26, 27, 29))
x = 10
for p in panels:
    out.paste(p, (x, 10)); x += p.width + 10
out.save('/downloads/chars/zz_face3.png')
print('saved', out.size)
