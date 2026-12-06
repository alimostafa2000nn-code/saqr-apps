# -*- coding: utf-8 -*-
"""Clothes for the CC0 base body: shemagh, tunic, trousers, boots.

The garments that must follow the body exactly (tunic, trousers, boots) are built
as offset shells of the body's own surface: the faces in the region are copied
and pushed out along the vertex normals. That keeps them glued to the body with
no poke-through and, because they are copies of body vertices, the skin weights
come out the same as the skin underneath.

The shemagh is parametric, refitted to the measured skull of the new head (the
v4 headwrap was built for a narrower, shorter skull and its cap would cover the
eyes of this one: the eyes here sit at y 1.713, the v4 cap started at 1.690).
"""
import sys, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
import fast_simplification as FS

X = (1.0, 0.0, 0.0)
Y = (0.0, 1.0, 0.0)
Z = (0.0, 0.0, 1.0)


def sqring(c, rx, rz, seg, n=2.6):
    out = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        ca, sa = math.cos(a), math.sin(a)
        x = math.copysign(abs(ca) ** (2.0 / n), ca)
        z = math.copysign(abs(sa) ** (2.0 / n), sa)
        out.append((c[0] + rx * x, c[1], c[2] + rz * z))
    return out


def loft(rings, seg, closed=True):
    """quad strip between consecutive rings; returns (V, F)."""
    V, F = [], []
    for r in rings:
        V.extend(r)
    nr = len(rings)
    for k in range(nr - 1):
        for i in range(seg if closed else seg - 1):
            a = k * seg + i
            b = k * seg + (i + 1) % seg
            c = (k + 1) * seg + (i + 1) % seg
            d = (k + 1) * seg + i
            F.append((a, b, c))
            F.append((a, c, d))
    return np.array(V, float), np.array(F, np.int64)


def normals(V, F):
    N = np.zeros_like(V)
    for (a, b, c) in F:
        n = np.cross(V[b] - V[a], V[c] - V[a])
        N[a] += n; N[b] += n; N[c] += n
    L = np.linalg.norm(N, axis=1)
    L[L < 1e-12] = 1.0
    return N / L[:, None]


def shell(V, F, ylo, yhi, off, xmax=0.27, mat=lambda p: True):
    """copy the body faces inside the region and push them out along the normals."""
    N = normals(V, F)
    C = V[F].mean(1)
    inside = ((C[:, 1] >= ylo) & (C[:, 1] <= yhi) & (np.abs(C[:, 0]) < xmax))
    inside &= np.array([mat(p) for p in C])
    Fs = F[inside]
    used = np.unique(Fs)
    remap = -np.ones(len(V), np.int64)
    remap[used] = np.arange(len(used))
    Vs = V[used] + N[used] * off
    low = Vs[:, 1] < ylo + 0.028
    high = Vs[:, 1] > yhi - 0.028
    Vs[low, 1] = ylo
    Vs[high, 1] = yhi
    return Vs, remap[Fs]


SKULL = [(1.8345, 0.030, 0.035), (1.820, 0.054, 0.057), (1.800, 0.072, 0.083),
         (1.780, 0.080, 0.094), (1.760, 0.082, 0.102), (1.740, 0.084, 0.105),
         (1.700, 0.093, 0.110), (1.660, 0.090, 0.108), (1.620, 0.078, 0.100),
         (1.580, 0.070, 0.092)]
CZH = 0.028


def skull_r(y):
    ys = [s[0] for s in SKULL][::-1]
    rx = [s[1] for s in SKULL][::-1]
    rz = [s[2] for s in SKULL][::-1]
    return np.interp(y, ys, rx), np.interp(y, ys, rz)


def shemagh():
    """skull cap with an oval face opening, plus a sheet over the shoulders that
    hangs at the sides and the back only (the face stays open)."""
    NC, NR = 30, 9
    mg = 0.013
    V, F = [], []
    grid = []
    for k in range(NR):
        row = []
        for i in range(NC):
            phi = 2 * math.pi * i / NC
            deg = math.degrees(phi)
            d = abs(((deg + 180) % 360) - 180) / 180.0
            t = k / float(NR - 1)
            hem = 1.762 - 0.122 * (max(0.0, (d - 0.22)) / 0.78) ** 0.70
            y = 1.8345 + (hem - 1.8345) * t
            rx, rz = skull_r(y)
            row.append(((rx + mg) * math.sin(phi), y, CZH + (rz + mg) * math.cos(phi)))
        grid.append(row)
    Vg, Fg = loft(grid, NC)
    V.append(Vg); F.append(Fg); n0 = len(Vg)
    # crown closure
    V.append(np.array([[0.0, 1.8352, CZH]]))
    F.append(np.array([(i, (i + 1) % NC, n0) for i in range(NC)], np.int64))
    n0 += 1
    # sheet: sides and back only
    P0, P1 = math.radians(66), math.radians(294)
    NCS, NS = 24, 7
    sheet = []
    for k in range(NS):
        u = k / float(NS - 1)
        row = []
        for i in range(NCS):
            phi = P0 + (P1 - P0) * i / float(NCS - 1)
            deg = math.degrees(phi)
            d = abs(((deg + 180) % 360) - 180) / 180.0
            y0 = 1.762 - 0.122 * (max(0.0, (d - 0.22)) / 0.78) ** 0.70
            rx0, rz0 = skull_r(y0)
            hem = 1.600 - 0.128 * np.clip((d - 0.45) / 0.55, 0, 1) ** 0.8
            y = y0 + (hem - y0) * u
            r0 = rz0 + mg
            r1 = 0.256 - 0.020 * (d ** 2.0)
            fold = (0.009 * math.sin(phi * 6.0 + 0.5) + 0.005 * math.sin(phi * 2.5 + 1.3)) * u
            r = r0 + (r1 - r0) * (u ** 0.72) + fold
            row.append((r * math.sin(phi), y, CZH * 0.4 + r * math.cos(phi)))
        sheet.append(row)
    Vs, Fs = loft(sheet, NCS, closed=False)
    V.append(Vs); F.append(Fs + n0); n0 += len(Vs)
    cloth = (np.vstack(V), np.vstack(F))
    # agal: two thick dark cords gripping the cloth on the crown
    AV, AF = [], []
    na = 0
    for yc, rr in ((1.788, 0.0125), (1.806, 0.0115)):
        rings = []
        rx, rz = skull_r(yc)
        for k in range(8):
            a = 2 * math.pi * k / 8
            rings.append([((rx + mg + 0.012 + rr * math.cos(a)) * math.cos(2 * math.pi * i / 20),
                           yc + rr * math.sin(a),
                           CZH + (rz + mg + 0.012 + rr * math.cos(a)) * math.sin(2 * math.pi * i / 20))
                          for i in range(20)])
        Va, Fa = loft(rings, 20)
        AV.append(Va); AF.append(Fa + na); na += len(Va)
    return cloth, (np.vstack(AV), np.vstack(AF))


def dec(V, F, target):
    if len(F) <= target:
        return V, F
    p, f = FS.simplify(V, F, target_reduction=1.0 - target / float(len(F)))
    return np.asarray(p, float), np.asarray(f, np.int64)


def box(c, s):
    cx, cy, cz = c
    sx, sy, sz = s
    V = []
    for dz in (-1, 1):
        for dy in (-1, 1):
            for dx in (-1, 1):
                V.append((cx + dx * sx, cy + dy * sy, cz + dz * sz))
    F = [(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1),
         (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)]
    return np.array(V, float), np.array(F, np.int64)


def build(V, F, lod=1.0):
    parts = []
    Vs, Fs = shell(V, F, 0.925, 1.560, 0.011)
    Vs, Fs = dec(Vs, Fs, int(1000 * lod))
    parts.append(('cotton', Vs, Fs))
    Vp, Fp = shell(V, F, 0.150, 0.995, 0.009)
    Vp, Fp = dec(Vp, Fp, int(1000 * lod))
    parts.append(('canvas', Vp, Fp))
    Vb, Fb = shell(V, F, 0.0, 0.150, 0.013)
    Vb, Fb = dec(Vb, Fb, int(750 * lod))
    parts.append(('leather', Vb, Fb))
    Vr, Fr = shell(V, F, 1.185, 1.370, 0.022, xmax=0.28)
    Vr, Fr = dec(Vr, Fr, int(600 * lod))
    parts.append(('kevlar', Vr, Fr))
    Vh2, Fh2 = box((0.138, 0.700, 0.070), (0.055, 0.150, 0.048))
    parts.append(('leather', Vh2, Fh2))
    (Vh, Fh), (Va, Fa) = shemagh()
    parts.append(('canvas', Vh, Fh))
    parts.append(('leather_black', Va, Fa))
    return parts


if __name__ == '__main__':
    d = np.load('/downloads/chars/base_merged.npz')
    V, F = d['V'], d['F'].astype(np.int64)
    V = V[:int(d['NB'])]  # body only
    for name, pv, pf in build(V, F):
        print(name, len(pv), len(pf), 'y %.3f..%.3f' % (pv[:, 1].min(), pv[:, 1].max()))
