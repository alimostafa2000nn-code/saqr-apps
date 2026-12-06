# -*- coding: utf-8 -*-
"""Viewmodel arms v7: built from clean primitives.

Palm = box, four fingers = 3 capsules each on an arc around the weapon's grip
cylinder, thumb = 2 capsules, forearm = tapered capsule, tunic sleeve = a wider
capsule at the elbow end. Grip and support points come from wpn_manifest.json.
Weights: 100% hand_r / hand_l."""
import sys, os, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, matlib, cglb2
import raster2

HEIGHT = 1.850
OUT = os.environ.get('OUT_GLB', '/downloads/maydan-characters/out_base/saqr_viewmodel_arms.glb')
PREVIEW = os.environ.get('OUT_PNG', '/downloads/chars/zz_vm.png')

# --- M416 frame from wpn_manifest.json (origin grip/receiver, forward -Z, up +Y, metres)
W = np.array([0.0, 1.300, 0.300])
def w2c(p):
    return W + np.array([p[0], p[1], -p[2]])
GRIP = w2c([0.0, -0.07, -0.03]);   GAX = np.array([0.1763, 0.9795, -0.0979]); GAX /= np.linalg.norm(GAX)
GNM = np.array([-1.0, 0.0, 0.0])
SUP = w2c([0.0, 0.03, -0.31]);     SAX = np.array([0.0, 0.0, 1.0])
SNM = np.array([-0.30, 0.95, 0.0]); SNM /= np.linalg.norm(SNM)
GR = 0.015; SR = 0.019


def frame(a, n):
    e1 = n - a * float(n @ a); e1 /= np.linalg.norm(e1)
    e2 = np.cross(a, e1); e2 /= np.linalg.norm(e2)
    return e1, e2


def capsule(V, F, p0, p1, r0, r1, seg=10, cap0=True, cap1=True):
    p0 = np.asarray(p0, float); p1 = np.asarray(p1, float)
    d = p1 - p0; L = np.linalg.norm(d)
    if L < 1e-9:
        return
    d /= L
    u = np.array([0.0, 1.0, 0.0])
    if abs(float(u @ d)) > 0.9:
        u = np.array([1.0, 0.0, 0.0])
    e1 = np.cross(d, u); e1 /= np.linalg.norm(e1)
    e2 = np.cross(d, e1)
    n0 = len(V)
    rings = 3
    for k in range(rings):
        f = k / (rings - 1.0)
        c = p0 + d * (L * f); r = r0 * (1 - f) + r1 * f
        for i in range(seg):
            a = 2 * math.pi * i / seg
            V.append(c + (math.cos(a) * e1 + math.sin(a) * e2) * r)
    for k in range(rings - 1):
        for i in range(seg):
            a0 = n0 + k * seg + i; a1 = n0 + k * seg + (i + 1) % seg
            F.append((a0, a1, a1 + seg)); F.append((a0, a1 + seg, a0 + seg))
    for (endp, rr, sgn, base) in ((p0, r0, -1.0, n0), (p1, r1, 1.0, n0 + (rings - 1) * seg)):
        if (sgn < 0 and not cap0) or (sgn > 0 and not cap1):
            continue
        ci = len(V); V.append(endp + d * (sgn * rr))
        for i in range(seg):
            a0 = base + i; a1 = base + (i + 1) % seg
            if sgn < 0:
                F.append((a0, a1, ci))
            else:
                F.append((a1, a0, ci))


def box(V, F, c, h, rot=None):
    n0 = len(V)
    pts = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1):
                pts.append(np.array([sx * h[0], sy * h[1], sz * h[2]]))
    for p in pts:
        V.append(np.asarray(c) + (rot @ p if rot is not None else p))
    q = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    for (a, b, cc, dd) in q:
        F.append((n0 + a, n0 + b, n0 + cc)); F.append((n0 + a, n0 + cc, n0 + dd))


def hand(V, F, C, a, n, R, side):
    """palm + 4 fingers on an arc around the cylinder + thumb."""
    e1, e2 = frame(a, n)
    sgn = 1.0
    # palm: sits just outside the cylinder, its long axis along the grip axis
    pc = C + e1 * (R + 0.026) + e2 * 0.004
    box(V, F, pc, (0.0130, 0.040, 0.026),
        rot=np.column_stack([e1, a, e2]))
    # four fingers, each an arc at its own slice along the grip axis
    for fi, hy in enumerate((-0.0285, -0.0095, 0.0095, 0.0285)):
        r = 0.0072 - 0.0004 * fi
        pts = []
        for th in (18.0, 62.0, 108.0, 152.0):
            t = math.radians(th)
            rad = R + 0.0072 if th < 140 else R + 0.0060
            pts.append(C + a * hy + (math.cos(t) * e1 + math.sin(t) * e2) * rad)
        for k in range(3):
            capsule(V, F, pts[k], pts[k + 1], r, r * 0.92, seg=8)
        capsule(V, F, pts[3], pts[3] + (pts[3] - pts[2]) * 0.35, r * 0.9, r * 0.55, seg=8)
    # thumb: from the palm's +axis side, wrapping the other way
    t0 = C + a * 0.040 + e1 * (R + 0.020) + e2 * 0.012
    t1 = C + a * 0.028 + e1 * (R + 0.011) - e2 * 0.010
    t2 = C + a * 0.014 + e1 * (R + 0.009) - e2 * 0.026
    capsule(V, F, t0, t1, 0.011, 0.010, seg=8)
    capsule(V, F, t1, t2, 0.010, 0.008, seg=8)


def arm(V, F, C, a, n, R, side, sleeve=True):
    e1, e2 = frame(a, n)
    wrist = C + e1 * (R + 0.030) + e2 * 0.004
    out = np.array([1.0 if side == 'r' else -1.0, 0.0, 0.0])
    elbow = wrist + e1 * 0.080 + a * (-0.245) + out * 0.060
    mid = elbow + (wrist - elbow) * 0.55
    capsule(V, F, elbow, mid, 0.047, 0.036, seg=12, cap0=True, cap1=False)
    capsule(V, F, mid, wrist, 0.036, 0.026, seg=12, cap0=True, cap1=False)
    if sleeve:
        s0 = elbow + (wrist - elbow) * (-0.05)
        s1 = elbow + (wrist - elbow) * 0.32
        capsule(V, F, s0, s1, 0.054, 0.044, seg=12, cap0=True, cap1=False)
    return wrist, elbow


def build():
    V, F = [], []
    nR = {}
    hand(V, F, GRIP, GAX, GNM, GR, 'r')
    n_hand_r = len(V)
    arm(V, F, GRIP, GAX, GNM, GR, 'r')
    n_r = len(V)
    hand(V, F, SUP, SAX, SNM, SR, 'l')
    n_hand_l0 = n_r
    arm(V, F, SUP, SAX, SNM, SR, 'l')
    V = np.array(V, float); F = np.array(F, np.int64)
    side = np.array(['r' if i < n_r else 'l' for i in range(len(V))])
    return V, F, side, n_r, n_hand_r, n_hand_l0


def shotc(V, F, yaw, Wd, H, cx, cy, half, cz, COL):
    m = Mesh(); m.p = [tuple(map(float, p)) for p in V]; m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, np.zeros((8, 8, 3), np.uint8), yaw, 0.0, Wd, H, center=(cx, cy, cz),
                        half=half, alpha=True, amb=0.34, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8), vcol=COL)
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im); return bg


def export(V, F, side, sk):
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]; m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    m.w = [{'hand_' + s: 1.0} for s in side]
    mat = dict(matlib.get('skin')); mat['name'] = 'skin'
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(OUT)
    r = cglb2.export_multi(OUT, [dict(mesh=m, mat=mat)], sk, 'saqr_viewmodel_arms', HEIGHT)
    cglb2.EXTERNAL_DIR = None
    print('wrote', OUT, os.path.getsize(OUT), r)


if __name__ == '__main__':
    V, F, side, n_r, nhr, nhl = build()
    sk = cbody4.skeleton4(HEIGHT)
    COL = np.where((side == 'r')[:, None], np.array([[0.80, 0.64, 0.55]]), np.array([[0.74, 0.60, 0.52]]))
    sh = Image.new('RGB', (1560, 820), (38, 38, 40))
    for k, (yaw, cx, cy, hf, cz) in enumerate(((0.0, 0.0, 1.32, 0.24, 0.46),
                                               (0.0, float(GRIP[0]), float(GRIP[1]) + 0.02, 0.135, float(GRIP[2])),
                                               (0.9, float(SUP[0]), float(SUP[1]) + 0.02, 0.135, float(SUP[2])))):
        sh.paste(shotc(V, F, yaw, 520, 820, cx, cy, hf, cz, COL), (520 * k, 0))
    sh.save(PREVIEW)
    print('tris', len(F), 'verts', len(V), 'preview', PREVIEW)
    if os.environ.get('EXPORT', '0') == '1':
        export(V, F, side, sk)
