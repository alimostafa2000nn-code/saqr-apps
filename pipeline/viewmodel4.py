# -*- coding: utf-8 -*-
"""Viewmodel arms (first person): the character's own arm surface, two-handed weapon hold,
tunic sleeve shell on the upper arm, weights 100% on hand_l / hand_r.

Rest space: T-pose, arms along +-x. Pose: two-bone IK to the wrist targets, hand oriented
by an explicit direction + twist so the palm faces the weapon."""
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
TW = {'l': float(os.environ.get('TW_L', '0')), 'r': float(os.environ.get('TW_R', '0'))}
DIR = {'l': np.array([0.00, -0.06, 1.00]), 'r': np.array([-0.04, -0.12, 1.00])}
SHOULDER_T = (0.205, 0.275)      # |x| blend shoulder -> upper arm
ELBOW_T = (0.480, 0.575)
WRIST_T = (0.752, 0.802)
SLEEVE_T = 0.615                  # |x| where the sleeve cuff ends
PAD = 0.013


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0.0, 1.0)
    return t * t * (3 - 2 * t)


def weights(t):
    w = {}
    a = smooth(t, *SHOULDER_T); b = smooth(t, *ELBOW_T); c = smooth(t, *WRIST_T)
    w['shoulder'] = 1.0 - a
    w['upperarm'] = a * (1.0 - b)
    w['forearm'] = b * (1.0 - c)
    w['hand'] = c
    return {k: v for k, v in w.items() if v > 1e-4}


def build():
    d = np.load('/downloads/chars/arm_mask.npz')
    arm, Vt, Ft = d['arm'], d['V'].astype(np.float64), d['F'].astype(np.int64)
    s = HEIGHT / 1.8345
    V = Vt * s
    sk = cbody4.skeleton4(HEIGHT)
    pos = {n: np.array(p, float) for (n, _, p) in sk}
    world, jp = V2.ik_pose(sk, V2.TGT, V2.POLE)
    for sd in ('l', 'r'):
        rest = np.array([1.0 if sd == 'l' else -1.0, 0.0, 0.0])
        R0 = V2.rodr(rest, DIR[sd] / np.linalg.norm(DIR[sd]))
        world['hand_' + sd] = V2.axis_rot(DIR[sd] / np.linalg.norm(DIR[sd]), TW[sd]) @ R0
    out = {}
    for code, sd in ((1, 'l'), (2, 'r')):
        keep = arm == code
        faces = Ft[keep[Ft].all(1)]
        used = np.unique(faces)
        remap = -np.ones(len(V), np.int64); remap[used] = np.arange(len(used))
        Va = V[used].copy(); Fa = remap[faces]
        Va = V2.curl_fingers(Va, sd, -1.0)
        Va, Fa = V2.cap_boundary(Va, Fa)
        Fa = np.asarray(Fa, np.int64).reshape(-1, 3)
        NA = len(Va)
        print('   after cap verts', NA, 'maxF', int(Fa.max()))
        t = np.abs(Va[:, 0])
        W = [{k + '_' + sd: v for k, v in weights(tt).items()} for tt in t]
        S = pos['upperarm_' + sd]
        u = np.array([1.0 if sd == 'l' else -1.0, 0.0, 0.0])
        rel = Va - S; ax = np.outer(rel @ u, u); rad = rel - ax
        n = np.linalg.norm(rad, axis=1); n[n < 1e-6] = 1.0
        slv = (t < SLEEVE_T)[:, None]
        Va = Va + (rad / n[:, None]) * (PAD * slv)
        sl = (t < SLEEVE_T)
        Fb = Fa.astype(np.int64)
        Vp = V2.apply_lbs(Va, W, sk, world)
        # closed-loop hand alignment: measure where the fingers ended up and rotate the hand
        Wr = jp['W_' + sd]
        hw = np.array([w.get('hand_' + sd, 0.0) for w in W])
        fing = (np.abs(Va[:, 0]) > 0.86) & (hw > 0.9)
        if fing.sum() > 5:
            cur = Vp[fing].mean(0) - Wr
            cur /= (np.linalg.norm(cur) or 1.0)
            want = DIR[sd] / np.linalg.norm(DIR[sd])
            Rf = V2.rodr(cur, want)
            print('   hand', sd, 'cur', np.round(cur, 2), '->', np.round(want, 2))
            for i in range(len(Vp)):
                if hw[i] > 1e-4:
                    q = Wr + hw[i] * (Rf @ (Vp[i] - Wr) - (Vp[i] - Wr))
                    Vp[i] = q
        Fs = np.zeros(0, np.int64)
        out[sd] = (Vp, Fb, sl)
        print(sd, 'arm', len(Va), len(Fa), 'sleeve verts', int(sl.sum()))
    return out, sk


def assemble(out):
    VL, FL, SL = out['l']; VR, FR, SR = out['r']
    nL = len(VL); nR = len(VR)
    V = np.vstack([VL, VR])
    F = np.vstack([FL, FR + nL])
    sv = np.concatenate([SL, SR])
    sl = sv[F].all(1)
    return V, F, sl, sv, nL, nR


def export(V, F, sl, nL, nR, sk):
    parts = []
    for name, sel in (('skin', ~sl), ('cotton', sl)):
        Fs = F[sel]
        m = Mesh()
        m.p = [tuple(map(float, p)) for p in V]; m.uv = [(0.5, 0.5)] * len(V)
        m.t = [tuple(map(int, q)) for q in Fs]
        m.w = [{'hand_l': 1.0} if i < nL else {'hand_r': 1.0} for i in range(len(V))]
        mat = dict(matlib.get(name)); mat['name'] = name
        parts.append(dict(mesh=m, mat=mat))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(OUT)
    r = cglb2.export_multi(OUT, parts, sk, 'saqr_viewmodel_arms', HEIGHT)
    cglb2.EXTERNAL_DIR = None
    print('wrote', OUT, os.path.getsize(OUT), r)


def shotc(V, F, yaw, W, H, cx, cy, half, cz, COL):
    m = Mesh(); m.p=[tuple(map(float,p)) for p in V]; m.uv=[(0.5,0.5)]*len(V); m.t=[tuple(map(int,q)) for q in F]
    tex = np.zeros((8,8,3), np.uint8)
    L=[((-0.44,0.62,0.65),0.85),((0.58,0.18,0.80),0.35)]
    im = raster2.render(m, tex, yaw, 0.0, W, H, center=(cx,cy,cz), half=half, alpha=True, amb=0.34,
                        lights=L, rim=((0.4,0.4,-0.8),1.0,3.0), rim_col=(1,0.93,0.8), vcol=COL)
    bg = Image.new('RGB', im.size, (38,38,40)); bg.paste(im,(0,0),im); return bg


if __name__ == '__main__':
    out, sk = build()
    V, F, sl, sv, nL, nR = assemble(out)
    Wv, Wf = V2.weapon_placeholder()
    VV = np.vstack([V, Wv]); FF = np.vstack([F, Wf + len(V)])
    COL = np.vstack([np.full((len(V), 3), (0.80, 0.64, 0.55)),
                     np.full((len(Wv), 3), (0.30, 0.31, 0.33))])
    COL[:len(V)][sv] = np.array([0.42, 0.40, 0.32])
    sh = Image.new('RGB', (1560, 820), (38, 38, 40))
    for k, yaw in enumerate((math.pi, 2.30, 1.45)):
        im = shotc(VV, FF, yaw, 520, 820, 0.0, 1.33, 0.42, 0.45, COL)
        sh.paste(im, (520 * k, 0))
    sh.save(PREVIEW)
    print('tris', len(F), 'preview', PREVIEW)
    if os.environ.get('EXPORT', '0') == '1':
        export(V, F, sl, nL, nR, sk)
