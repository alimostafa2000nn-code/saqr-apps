# -*- coding: utf-8 -*-
"""Clothes as real geometry: long-sleeve shirt, tactical jacket with pockets,
cargo pants, boots, gloves, a shemagh that covers the lower face, and goggles."""
import math
import numpy as np
from gear5 import normals, loft, dec, box, skull_r, CZH


def shell_region(V, F, pred, off):
    N = normals(V, F)
    C = V[F].mean(1)
    inside = pred(C)
    Fs = F[inside]
    if len(Fs) == 0:
        return np.zeros((0, 3)), np.zeros((0, 3), np.int64)
    used = np.unique(Fs)
    remap = -np.ones(len(V), np.int64)
    remap[used] = np.arange(len(used))
    return V[used] + N[used] * off, remap[Fs]


def r_torso(C):
    x, y = np.abs(C[:, 0]), C[:, 1]
    return (x < 0.255) & (y > 0.952) & (y < 1.565)


def r_arms(C):
    x, y = np.abs(C[:, 0]), C[:, 1]
    return (x >= 0.222) & (x < 0.858) & (y > 1.275) & (y < 1.60)


def r_hands(C):
    x = np.abs(C[:, 0])
    return (x >= 0.842) & (x < 1.02)


def r_legs(C):
    x, y = np.abs(C[:, 0]), C[:, 1]
    return (y > 0.155) & (y < 1.045) & (x < 0.31)


def r_feet(C):
    return (C[:, 1] < 0.29) & (C[:, 1] > -0.03)


def shemagh2(style=0):
    NC, NR = 30, 9
    mg = 0.013
    grid = []
    for k in range(NR):
        row = []
        for i in range(NC):
            phi = 2 * math.pi * i / NC
            d = abs(((math.degrees(phi) + 180) % 360) - 180) / 180.0
            t = k / float(NR - 1)
            hem = 1.7530 - 0.113 * (max(0.0, (d - 0.24)) / 0.76) ** 0.70
            y = 1.8345 + (hem - 1.8345) * t
            rx, rz = skull_r(y)
            row.append(((rx + mg) * math.sin(phi), y, CZH + (rz + mg) * math.cos(phi)))
        grid.append(row)
    Vg, Fg = loft(grid, NC)
    V = [Vg]; F = [Fg]; n0 = len(Vg)
    V.append(np.array([[0.0, 1.8352, CZH]]))
    F.append(np.array([(i, (i + 1) % NC, n0) for i in range(NC)], np.int64))
    n0 += 1
    P0, P1 = math.radians(64), math.radians(296)
    NCS, NS = 24, 7
    sheet = []
    for k in range(NS):
        u = k / float(NS - 1)
        row = []
        for i in range(NCS):
            phi = P0 + (P1 - P0) * i / float(NCS - 1)
            d = abs(((math.degrees(phi) + 180) % 360) - 180) / 180.0
            y0 = 1.7530 - 0.113 * (max(0.0, (d - 0.24)) / 0.76) ** 0.70
            rx0, rz0 = skull_r(y0)
            hem = 1.512 - 0.052 * np.clip((d - 0.45) / 0.55, 0, 1) ** 0.8
            y = y0 + (hem - y0) * u
            r0 = rz0 + mg
            r1 = 0.222 - 0.026 * (d ** 2.0)
            fold = (0.009 * math.sin(phi * 6.0 + 0.5) + 0.005 * math.sin(phi * 2.5 + 1.3)) * u
            r = r0 + (r1 - r0) * (u ** 1.55) + fold
            row.append((r * math.sin(phi), y, CZH * 0.4 + r * math.cos(phi)))
        sheet.append(row)
    Vs, Fs = loft(sheet, NCS, closed=False)
    V.append(Vs); F.append(Fs + n0); n0 += len(Vs)
    NM, NRM = 26, 9
    mask = []
    for k in range(NRM):
        u = k / float(NRM - 1)
        YT, YB = ((1.7085, 1.542), (1.7085, 1.596), (1.6640, 1.548))[style % 3]
        y = YT + (YB - YT) * u
        hw = 0.72 + 0.62 * math.sin(math.pi * min(1.0, u * 1.05)) - 0.55 * max(0.0, u - 0.72) / 0.28
        if style % 3 == 1:
            hw *= 0.94
        elif style % 3 == 2:
            hw *= 1.06
        row = []
        for i in range(NM):
            phi = (-hw + 2.0 * hw * i / float(NM - 1))
            rx, rz = skull_r(y)
            rz = max(rz, 0.094)
            nose = 0.018 * math.exp(-((phi / 0.50) ** 2)) * math.exp(-(((y - 1.700) / 0.070) ** 2))
            mouth = 0.010 * math.exp(-((phi / 0.44) ** 2)) * math.exp(-(((y - 1.672) / 0.036) ** 2))
            nose = nose + mouth
            fold = 0.006 * math.sin(phi * 3.2) * math.sin(math.pi * u) + 0.0035 * math.sin(u * 7.0)
            row.append(((rx + 0.013) * math.sin(phi) * 0.98, y,
                        CZH * 0.35 + (rz + 0.024) * math.cos(phi) + nose + fold))
        mask.append(row)
    Vm, Fm = loft(mask, NM, closed=False)
    cloth = (np.vstack(V), np.vstack(F))
    litham = (Vm, Fm)
    AV, AF, na = [], [], 0
    for yc, rr in ((1.7965, 0.0072),):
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
    return cloth, litham, (np.vstack(AV), np.vstack(AF))


def goggles():
    rows = []
    for y in (1.744, 1.762, 1.780):
        rx, rz = skull_r(y)
        r = max(rx, rz) + 0.030
        rows.append([(r * math.sin(-0.95 + 1.90 * i / 13.0) * 1.02, y,
                      CZH * 0.4 + r * math.cos(-0.95 + 1.90 * i / 13.0))
                     for i in range(14)])
    Vb, Fb = loft(rows, 14, closed=False)
    rx, rz = skull_r(1.762)
    r = max(rx, rz) + 0.038
    lens = [[(r * math.sin(-0.72 + 1.44 * i / 9.0) * 1.02, y,
              CZH * 0.4 + r * math.cos(-0.72 + 1.44 * i / 9.0))
             for i in range(10)] for y in (1.748, 1.776)]
    Vl, Fl = loft(lens, 10, closed=False)
    return (np.vstack([Vb, Vl]), np.vstack([Fb, Fl + len(Vb)]))


def build(V, F, lod=1.0, litham=0):
    parts = []

    def add(name, Vs, Fs, tgt):
        if len(Vs) == 0:
            print('  WARN empty', name)
            return
        Vs, Fs = dec(Vs, Fs, int(tgt * lod))
        parts.append((name, Vs, Fs))

    Vs, Fs = shell_region(V, F, lambda C: r_torso(C) | r_arms(C), 0.012)
    add('cotton', Vs, Fs, 1500)
    Vj, Fj = shell_region(V, F, lambda C: (r_torso(C) & (C[:, 1] > 0.985)) | r_arms(C), 0.024)
    if len(Fj):
        C = Vj[Fj].mean(1)
        keep = ~((C[:, 2] > 0.03) & (np.abs(C[:, 0]) < 0.026) & (C[:, 1] < 1.50))
        Fj = Fj[keep]
        u = np.unique(Fj)
        rm = -np.ones(len(Vj), np.int64); rm[u] = np.arange(len(u))
        Vj = Vj[u]; Fj = rm[Fj]
    if len(Vj):
        sh_ = Vj[:, 1] > 1.40
        Vj[sh_, 0] *= 1.045
    add('canvas', Vj, Fj, 1500)
    PV, PF = [], []
    for c, s in (((0.100, 1.350, 0.134), (0.046, 0.036, 0.011)),
                 ((-0.100, 1.350, 0.134), (0.046, 0.036, 0.011)),
                 ((0.086, 1.115, 0.132), (0.042, 0.040, 0.011)),
                 ((-0.086, 1.115, 0.132), (0.042, 0.040, 0.011))):
        bv, bf = box(c, s)
        PF.append(bf + len(PV) * 8); PV.append(bv)
    add('canvas', np.vstack(PV), np.vstack(PF), 400)
    Vp, Fp = shell_region(V, F, r_legs, 0.027)
    add('denim', Vp, Fp, 1100)
    TV, TF = [], []
    for c, s in (((0.196, 0.735, 0.020), (0.017, 0.072, 0.048)),
                 ((-0.196, 0.735, 0.020), (0.017, 0.072, 0.048))):
        bv, bf = box(c, s)
        TF.append(bf + len(TV) * 8); TV.append(bv)
    add('denim', np.vstack(TV), np.vstack(TF), 200)
    Vb, Fb = shell_region(V, F, r_feet, 0.021)
    add('leather_black', Vb, Fb, 800)
    Vg, Fg = shell_region(V, F, r_hands, 0.006)
    add('leather_black', Vg, Fg, 500)
    (Vh, Fh), (Vl, Fl), (Va, Fa) = shemagh2(litham)
    add('shemagh', Vh, Fh, 1300)
    add('litham', Vl, Fl, 420)
    add('leather_black', Va, Fa, 260)
    Vgo, Fgo = goggles()
    add('leather_black', Vgo, Fgo, 200)
    return parts
