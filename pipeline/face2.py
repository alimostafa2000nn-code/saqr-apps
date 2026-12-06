# -*- coding: utf-8 -*-
"""Real face on the CC0 head: sunken eye sockets, an eye lens (sclera + iris +
pupil) sitting in the socket, and brows that follow the brow ridge."""
import math
import numpy as np

EYE_X, EYE_Y = 0.0305, 1.7265
SOCKET_RX, SOCKET_RY, SOCKET_DEPTH = 0.0290, 0.0210, 0.0055
LENS_RX, LENS_RY = 0.0128, 0.0064
IRIS_R, PUPIL_R = 0.0060, 0.0026


def surf_z(V, x, y, win=0.012):
    """front surface z of the head near (x, y)."""
    m = (np.abs(V[:, 0] - x) < win) & (np.abs(V[:, 1] - y) < win) & (V[:, 2] > 0.05)
    if not m.any():
        m = (np.abs(V[:, 0] - x) < 0.03) & (np.abs(V[:, 1] - y) < 0.03) & (V[:, 2] > 0.05)
    S = V[m]
    i = S[:, 2].argsort()[-4:]
    return float(S[i, 2].mean())


def socket(V):
    """press a shallow socket into the skin around each eye."""
    V = V.copy()
    for s in (-1, 1):
        cx = s * EYE_X
        d = ((V[:, 0] - cx) / SOCKET_RX) ** 2 + ((V[:, 1] - EYE_Y) / SOCKET_RY) ** 2
        w = np.clip(1.0 - d, 0, 1) ** 0.7
        w = w * (V[:, 2] > 0.09)
        V[:, 2] -= SOCKET_DEPTH * w
    return V


def cap(cx, cy, z_surf, rx, ry, bulge, seg=16, rings=3):
    """a shallow domed patch sitting on the skin (z_surf = skin height at centre)."""
    V = [(cx, cy, z_surf + bulge)]
    F = []
    for k in range(1, rings + 1):
        t = k / float(rings)
        for i in range(seg):
            a = 2 * math.pi * i / seg
            V.append((cx + rx * t * math.cos(a), cy + ry * t * math.sin(a),
                      z_surf + bulge * (1 - t * t) - 0.0004))
    for i in range(seg):
        F.append((0, 1 + i, 1 + (i + 1) % seg))
    for k in range(rings - 1):
        a0 = 1 + k * seg
        b0 = a0 + seg
        for i in range(seg):
            i2 = (i + 1) % seg
            F.append((a0 + i, b0 + i, b0 + i2))
            F.append((a0 + i, b0 + i2, a0 + i2))
    return np.array(V, float), np.array(F, np.int64)


def eye(s, V):
    """sclera lens + iris + pupil for one side."""
    cx = s * EYE_X
    z = surf_z(V, cx, EYE_Y)
    W, WF = cap(cx, EYE_Y, z, LENS_RX, LENS_RY, 0.0026)
    I, IF = cap(cx, EYE_Y - 0.0003, z, IRIS_R, IRIS_R * 0.94, 0.0042, seg=14, rings=2)
    P, PF = cap(cx, EYE_Y - 0.0003, z, PUPIL_R, PUPIL_R, 0.0048, seg=10, rings=1)
    return (W, WF), (I, IF), (P, PF)


def lid(s, V, z):
    """upper lid: a skin flap that covers the top of the eye."""
    n = 9
    top, bot = [], []
    for i in range(n):
        u = -1.0 + 2.0 * i / (n - 1)
        x = s * (EYE_X + u * LENS_RX * 1.02)
        y_t = EYE_Y + LENS_RY + 0.0045 - 0.0022 * u * u
        y_b = EYE_Y + LENS_RY * (-0.10 + 0.40 * (1 - u * u))
        top.append((x, y_t, z + 0.0050 - 0.0010 * u * u))
        bot.append((x, y_b, z + 0.0050 - 0.0010 * u * u))
    V2 = np.array(top + bot, float)
    F = []
    for i in range(n - 1):
        F.append((i, i + 1, n + i + 1))
        F.append((i, n + i + 1, n + i))
    return V2, np.array(F, np.int64)


def brow(s, V, n=7):
    """a strip that sits on the brow ridge."""
    xs = np.linspace(0.008, 0.052, n)
    rows = [[], []]
    for i, x in enumerate(xs):
        t = i / float(n - 1)
        y = 1.7432 + 0.0044 * math.sin(math.pi * t)
        z = surf_z(V, s * x, y)
        rows[0].append((s * x, y, z + 0.0016))
        rows[1].append((s * x, y - 0.0042, surf_z(V, s * x, y - 0.0042) + 0.0016))
    V2 = np.array(rows[0] + rows[1], float)
    F = []
    for i in range(n - 1):
        F.append((i, i + 1, n + i + 1))
        F.append((i, n + i + 1, n + i))
    return V2, np.array(F, np.int64)


def build(H, FH, brows=False):
    """returns parts: (name, V, F, colour) for the head with a real face."""
    V = socket(H)
    lids = []
    for s_ in (-1, 1):
        lv, lf = lid(s_, V, surf_z(V, s_ * EYE_X, EYE_Y))
        lids.append((lv, lf))
    LV = np.vstack([l[0] for l in lids])
    LF = np.vstack([l[1] + i * len(l[0]) for i, l in enumerate(lids)])
    Vs = np.vstack([V, LV])
    Fs = np.vstack([FH, LF + len(V)])
    parts = [('skin', Vs, Fs, None)]
    for s in (-1, 1):
        (w, i, p) = eye(s, V)
        parts.append(('white', w[0], w[1], (236, 236, 232)))
        parts.append(('iris', i[0], i[1], (96, 62, 34)))
        parts.append(('pupil', p[0], p[1], (14, 12, 10)))
        if brows:
            bv, bf = brow(s, V)
            parts.append(('brow', bv, bf, (48, 35, 26)))
    return parts
