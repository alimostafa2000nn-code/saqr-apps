# -*- coding: utf-8 -*-
"""Viewmodel arms v6: M416 grip from the weapons manifest (grip_point / support_point).

The mesh arm droops relative to the horizontal bone, so LBS shears the deltoid.
Instead: rotate the whole arm rigidly about the shoulder so its own rest axis
follows shoulder->elbow, bend beyond the elbow, then aim the hand. Weights on the
exported glb are still 100% on hand_l / hand_r."""
import sys, os, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, matlib, cglb2
import viewmodel2 as V2
import raster2

HEIGHT = 1.850
OUT = os.environ.get('OUT_GLB', '/downloads/maydan-characters/out_base/saqr_viewmodel_arms.glb')
PREVIEW = os.environ.get('OUT_PNG', '/downloads/chars/zz_vm.png')
CURL = float(os.environ.get('CURL', '72'))
PAD = float(os.environ.get('PAD', '0.012'))
SLEEVE_T = float(os.environ.get('SLEEVE_T', '0.60'))
W = np.array([float(os.environ.get('WY', '0.0')), 1.300, 0.300])
def w2c(p):
    return W + np.array([p[0], p[1], -p[2]])
GRIP = w2c([0.0, -0.07, -0.03])
SUPPORT = w2c([0.0, 0.03, -0.31])
MUZZLE = w2c([0.0, 0.002, -0.47])
GAXIS = np.array([0.1763, 0.9795, -0.0979]); GAXIS /= np.linalg.norm(GAXIS)
GNORM = np.array([-1.0, 0.0, 0.0])
SAXIS = np.array([0.0, 0.0, 1.0])
SNORM = np.array([-0.25, 0.95, 0.0]); SNORM /= np.linalg.norm(SNORM)
DIR = {'r': np.array([-1.0, -0.10, 0.05]), 'l': np.array([-0.95, -0.20, 0.10])}
TGT = {'r': GRIP + np.array([0.062, -0.035, 0.010]),
       'l': SUPPORT + np.array([0.058, -0.052, 0.010])}
GRIP_R = 0.015
SUP_R = 0.019
POLE = {'l': np.array([float(os.environ.get('PX','0.45')), -1.0, float(os.environ.get('PZ','-0.45'))]),
        'r': np.array([-float(os.environ.get('PX','0.45')), -1.0, float(os.environ.get('PZ','-0.45'))])}


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0.0, 1.0)
    return t * t * (3 - 2 * t)


def rot_about(P, R, C):
    return C + (R @ (P - C).T).T


def build():
    d = np.load('/downloads/chars/arm_mask.npz')
    arm, Vt, Ft = d['arm'], d['V'].astype(np.float64), d['F'].astype(np.int64)
    V = Vt * (HEIGHT / 1.8345)
    sk = cbody4.skeleton4(HEIGHT)
    pos = {n: np.array(p, float) for (n, _, p) in sk}
    _, jp = V2.ik_pose(sk, TGT, POLE)
    out = {}
    for code, sd in ((1, 'l'), (2, 'r')):
        side = 1.0 if code == 1 else -1.0
        geo = ((Vt[:, 0] * side) > 0.405) & (Vt[:, 1] > 1.245)
        keep = geo
        faces = Ft[keep[Ft].all(1)]
        used = np.unique(faces)
        remap = -np.ones(len(V), np.int64); remap[used] = np.arange(len(used))
        P = V[used].copy(); F = remap[faces]
        t0 = np.abs(P[:, 0])
        zrest = P[:, 2].copy()
        kn, tip = 0.792, float(t0.max())
        # close the fan: pull each finger toward the hand's centre line
        knring = P[(t0 > kn) & (t0 < kn + 0.02)]
        zc = knring[:, 2].mean(); yc = knring[:, 1].mean()
        for i in range(len(P)):
            if t0[i] <= kn:
                continue
            f = min(1.0, (t0[i] - kn) / (tip - kn))
            ang = -math.radians(float(os.environ.get('FAN', '55'))) * f * (P[i][2] - zc) / 0.035
            Rf = V2.axis_rot(np.array([1.0, 0.0, 0.0]), ang)
            c = np.array([P[i][0], yc, zc])
            P[i] = c + Rf @ (P[i] - c)
        piv = P[(t0 > kn - 0.012) & (t0 < kn + 0.006)]
        P0 = piv.mean(0) if len(piv) else P[t0 > kn].mean(0)
        ax = np.array([0.0, 0.0, 1.0 if sd == 'l' else -1.0])
        for i in range(len(P)):
            if t0[i] < kn:
                continue
            f = min(1.0, (t0[i] - kn) / (tip - kn))
            R = V2.axis_rot(ax, math.radians(CURL) * (f ** 0.8))
            q = np.array([P0[0], P[i][1], P[i][2]])
            P[i] = q + R @ (P[i] - q)
        n0 = len(P)
        P, F = V2.cap_boundary(P, F)
        if len(P) > n0:
            P[n0:] += np.array([-0.035 * (1.0 if sd == 'l' else -1.0), 0.0, 0.0])
        F = np.asarray(F, np.int64).reshape(-1, 3)
        t = np.abs(P[:, 0])
        S = pos['upperarm_' + sd]
        u = np.array([1.0 if sd == 'l' else -1.0, 0.0, 0.0])
        # sleeve: inflate the upper arm radially about its own axis
        rel = P - S; rad = rel - np.outer(rel @ u, u)
        n = np.linalg.norm(rad, axis=1); n[n < 1e-6] = 1.0
        P = P + (rad / n[:, None]) * (PAD * (t < SLEEVE_T)[:, None])
        sleeve = t < SLEEVE_T
        # --- rigid two-bone FK on the mesh's own axis
        S0 = P[t < t.min() + 0.030].mean(0)
        W0 = P[(t > 0.80) & (t < 0.86)].mean(0)
        E0 = P[(t > 0.515) & (t < 0.545)].mean(0)
        a0 = (W0 - S0) / np.linalg.norm(W0 - S0)
        du = (jp['E_' + sd] - S) / np.linalg.norm(jp['E_' + sd] - S)
        R1 = V2.rodr(a0, du)
        Q = rot_about(P, R1, S)
        E1 = rot_about(E0[None, :], R1, S)[0]
        W1 = rot_about(W0[None, :], R1, S)[0]
        a1 = (W1 - E1) / np.linalg.norm(W1 - E1)
        df = (jp['W_' + sd] - E1)
        df /= np.linalg.norm(df)
        R2 = V2.rodr(a1, df)
        b = smooth(t, 0.455, 0.585)
        Q = Q + (rot_about(Q, R2, E1) - Q) * b[:, None]
        # hand: aim the fingers along DIR
        hb = smooth(t, 0.745, 0.815)
        fing = (t > 0.828)
        if fing.sum() > 5:
            Wr = jp['W_' + sd]
            cur = Q[fing].mean(0) - Wr; cur /= (np.linalg.norm(cur) or 1.0)
            want = DIR[sd] / np.linalg.norm(DIR[sd])
            R3 = V2.rodr(cur, want)
            Q = Q + (rot_about(Q, R3, Wr) - Q) * hb[:, None]
            print('   hand', sd, np.round(cur, 2), '->', np.round(want, 2))
        C = GRIP if sd == 'r' else SUPPORT
        a = GAXIS if sd == 'r' else SAXIS
        Rr = GRIP_R if sd == 'r' else SUP_R
        e1 = GNORM if sd == 'r' else SNORM
        e1 = e1 - a * float(e1 @ a); e1 /= np.linalg.norm(e1)
        e2 = np.cross(a, e1); e2 /= np.linalg.norm(e2)
        fing_i = np.where(t > kn - 0.005)[0]
        if len(fing_i):
            K = Q[t > kn - 0.005].mean(0)
            rel = K - C; h = float(rel @ a); rad = rel - a * h
            rl = np.linalg.norm(rad) or 1.0
            shift = (rad / rl) * (Rr + 0.010 - rl) + a * (float(os.environ.get('HAX', '0.0')) - h)
            Q[fing_i] += shift
            for i in fing_i:
                w = min(1.0, (t[i] - kn) / (tip - kn))
                b = smooth(w, 0.02, 0.30)
                if b <= 0:
                    continue
                uu = float(zrest[i] - zc)
                ang = math.radians(float(os.environ.get('A0', '20')) + float(os.environ.get('AW', '105')) * w)
                tgt = C + a * (uu * float(os.environ.get('KH', '0.85'))) + (Rr + 0.009) * (math.cos(ang) * e1 + math.sin(ang) * e2)
                Q[i] = Q[i] * (1 - b) + tgt * b
        out[sd] = (Q, F, sleeve)
        print(sd, 'arm', len(Q), len(F), 'sleeve', int(sleeve.sum()))
    return out, sk


def assemble(out):
    VL, FL, SL = out['l']; VR, FR, SR = out['r']
    nL = len(VL)
    V = np.vstack([VL, VR]); F = np.vstack([FL, FR + nL])
    sv = np.concatenate([SL, SR])
    return V, F, sv[F].all(1), sv, nL, nL + len(VR)


def shotc(V, F, yaw, W, H, cx, cy, half, cz, COL):
    m = Mesh(); m.p = [tuple(map(float, p)) for p in V]; m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, np.zeros((8, 8, 3), np.uint8), yaw, 0.0, W, H, center=(cx, cy, cz),
                        half=half, alpha=True, amb=0.34, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8), vcol=COL)
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im); return bg


def export(V, F, sl, nL, nR, sk):
    parts = []
    for name, sel in (('skin', ~sl), ('cotton', sl)):
        m = Mesh()
        m.p = [tuple(map(float, p)) for p in V]; m.uv = [(0.5, 0.5)] * len(V)
        m.t = [tuple(map(int, q)) for q in F[sel]]
        m.w = [{'hand_l': 1.0} if i < nL else {'hand_r': 1.0} for i in range(len(V))]
        mat = dict(matlib.get(name)); mat['name'] = name
        parts.append(dict(mesh=m, mat=mat))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(OUT)
    r = cglb2.export_multi(OUT, parts, sk, 'saqr_viewmodel_arms', HEIGHT)
    cglb2.EXTERNAL_DIR = None
    print('wrote', OUT, os.path.getsize(OUT), r)


def boxes(specs):
    V, F = [], []
    for (c, h) in specs:
        n = len(V)
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    V.append((c[0] + sx * h[0], c[1] + sy * h[1], c[2] + sz * h[2]))
        q = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
        for (a1, b1, c1, d1) in q:
            F.append((n + a1, n + b1, n + c1)); F.append((n + a1, n + c1, n + d1))
    return np.array(V), np.array(F, np.int64)


def weapon():
    # M416 from wpn_manifest.json, placed in the character frame (barrel -> +Z)
    spec = [((0.0, 0.0, 0.09), (0.026, 0.040, 0.150)),
            ((0.0, 0.005, -0.30), (0.020, 0.022, 0.120)),
            ((0.0, 0.002, -0.42), (0.007, 0.007, 0.055)),
            ((0.0, -0.070, -0.03), (0.013, 0.055, 0.016)),
            ((0.0, -0.085, 0.055), (0.011, 0.065, 0.032)),
            ((0.0, -0.015, 0.27), (0.012, 0.032, 0.050))]
    V, F = boxes(spec)
    return V + W, F


if __name__ == '__main__':
    out, sk = build()
    V, F, sl, sv, nL, nR = assemble(out)
    Wv, Wf = weapon()
    VV = np.vstack([V, Wv]); FF = np.vstack([F, Wf + len(V)])
    COL = np.vstack([np.full((len(V), 3), (0.80, 0.64, 0.55)), np.full((len(Wv), 3), (0.28, 0.30, 0.33))])
    COL[:len(V)][sv] = np.array([0.42, 0.40, 0.32])
    sh = Image.new('RGB', (1560, 820), (38, 38, 40))
    CFG = [(0.0, 0.0, 1.33, 0.26, 0.48), (0.0, 0.0, 1.33, 0.55, 0.42), (1.45, 0.0, 1.33, 0.55, 0.42)]
    for k, (yaw, pit, cy, hf, cz) in enumerate(CFG):
        sh.paste(shotc(VV, FF, yaw, 520, 820, 0.0, cy, hf, cz, COL), (520 * k, 0))
    sh.save(PREVIEW)
    print('tris', len(F), 'preview', PREVIEW)
    if os.environ.get('EXPORT', '0') == '1':
        export(V, F, sl, nL, nR, sk)
