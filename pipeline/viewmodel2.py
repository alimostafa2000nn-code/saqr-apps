# -*- coding: utf-8 -*-
"""First-person viewmodel arms: shoulder-to-hand arms in a two-handed weapon hold.

Method
------
1. Take the body's own arms (rest T-pose) and the tunic sleeve as an offset shell
   of them, so the sleeve cannot poke through.
2. Pose the arm with two-bone IK on explicit wrist targets (so the grip points are
   numbers, not guesses) and linear blend skinning with the smooth automatic
   weights - that is what actually bends the elbow.
3. Curl the fingers around the grip, then bake everything and export with the
   weights 100% on hand_r / hand_l, which is what the game asked for: the arms
   then follow the hand bones of the animation as one rigid piece.

The weapon here is a grey placeholder used only to check the grip in the preview;
it is not part of the exported glb (the game draws the weapon itself).
"""
import sys, math, os
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, skinner, matlib, cglb2, raster2, gear5, skin_base as SB
from collections import Counter

HEIGHT = 1.850
OUT = os.environ.get('OUT_GLB', '/downloads/maydan-characters/out_base/saqr_viewmodel_arms.glb')
PREVIEW = os.environ.get('OUT_PNG', '/downloads/chars/zz_vm.png')
SIGN = float(os.environ.get('SIGN', '1'))
CURL = float(os.environ.get('CURL', '95'))

# wrist targets, character space: right hand on the grip, left hand on the handguard
TGT = {'r': np.array([-0.055, 1.318, 0.300]), 'l': np.array([0.005, 1.352, 0.575])}
POLE = {'r': np.array([-1.0, -1.0, -0.30]), 'l': np.array([1.0, -1.0, -0.30])}
HANDROT = {'r': [((0, 0, 1), 66), ((0, 1, 0), 14)], 'l': [((0, 0, 1), -60), ((0, 1, 0), 12)]}
SLEEVE_MAX = 0.605     # rest-space |x| where the sleeve cuff ends


# ------------------------------------------------------------------ math
def rodr(a, b):
    a = a / (np.linalg.norm(a) or 1.0)
    b = b / (np.linalg.norm(b) or 1.0)
    v = np.cross(a, b); c = float(np.dot(a, b)); n = np.linalg.norm(v)
    if n < 1e-9:
        return np.eye(3)
    vx = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) * c + vx + np.outer(v, v) / (1 + c)


def axis_rot(ax, deg):
    a = np.array(ax, float); a /= (np.linalg.norm(a) or 1.0)
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]])
    return np.eye(3) * c + s * K + (1 - c) * np.outer(a, a)


def rotm(seq):
    M = np.eye(3)
    for ax, deg in seq:
        M = SB.rot(ax, deg) @ M
    return M


def ik_pose(sk, targets, poles):
    pos = {n: np.array(p, float) for (n, _, p) in sk}
    out, jp = {}, {}
    for side in ('r', 'l'):
        S = pos['upperarm_' + side]; E0 = pos['forearm_' + side]; W0 = pos['hand_' + side]
        L1 = np.linalg.norm(E0 - S); L2 = np.linalg.norm(W0 - E0)
        T = targets[side]
        d = min(np.linalg.norm(T - S), (L1 + L2) * 0.995)
        u = (T - S) / np.linalg.norm(T - S)
        a = (L1 * L1 - L2 * L2 + d * d) / (2 * d)
        h = math.sqrt(max(0.0, L1 * L1 - a * a))
        pv = poles[side] - S
        pv = pv - u * float(np.dot(pv, u))
        n = pv / (np.linalg.norm(pv) or 1.0)
        E = S + u * a + n * h
        R1 = rodr(E0 - S, E - S)
        R2 = rodr(W0 - E0, (T - E))
        out['upperarm_' + side] = R1
        out['forearm_' + side] = R2
        out['hand_' + side] = rotm(HANDROT[side]) @ R2
        jp['E_' + side] = E
        jp['W_' + side] = S + R1 @ (E0 - S) + R2 @ (W0 - E0)
    return out, jp


def fk_world(sk, world):
    pos = {n: np.array(p, float) for (n, _, p) in sk}
    par = {n: q for (n, q, _) in sk}
    R, P = {}, {}
    for (n, q, p) in sk:
        if n in world:
            Rw = world[n]
        elif q and q in R:
            Rw = R[q]
        else:
            Rw = np.eye(3)
        R[n] = Rw
        P[n] = (R[q] @ (pos[n] - pos[q]) + P[q]) if (q and q in P) else pos[n].copy()
    return R, P, pos


def apply_lbs(V, W, sk, world):
    R, P, pos = fk_world(sk, world)
    out = V.copy()
    for i, w in enumerate(W):
        acc = np.zeros(3); tot = 0.0
        for n, val in w.items():
            if val < 1e-4:
                continue
            tot += val
            acc += val * (R[n] @ (V[i] - pos[n]) + P[n])
        out[i] = acc / tot if tot > 1e-6 else V[i]
    return out


# ------------------------------------------------------------------ mesh helpers
def cap_boundary(V, F):
    ec = Counter()
    for (a, b, c) in F:
        for u, v in ((a, b), (b, c), (c, a)):
            ec[(min(u, v), max(u, v))] += 1
    bd = [e for e, n in ec.items() if n == 1]
    if not bd:
        return V, F
    idx = sorted({i for e in bd for i in e})
    c0 = V[idx].mean(0)
    V = np.vstack([V, c0[None, :]])
    ci = len(V) - 1
    add = [(a, b, ci) for (a, b) in bd]
    return V, np.vstack([F, np.array(add, np.int64)])


def arm_mask(V):
    """True for vertices of either arm (deltoid outward), rest space."""
    return (np.abs(V[:, 0]) > 0.168) & (V[:, 1] > 1.255)


def side_of(p):
    if p[1] < 1.255:
        return None
    if p[0] > 0.168:
        return 'l'
    if p[0] < -0.168:
        return 'r'
    return None


def curl_fingers(V, side, sign, deg=CURL):
    """rotate the four fingers about the knuckle line toward the palm."""
    sgn = 1.0 if side == 'l' else -1.0
    ax = np.array([0.0, 0.0, sgn * sign])          # knuckle line ~ along Z
    kn, tip = 0.792, 0.948
    out = V.copy()
    piv = V[(np.abs(V[:, 0]) > 0.775) & (np.abs(V[:, 0]) < 0.815)]
    if not len(piv):
        return out
    P0 = piv.mean(0)
    for i in range(len(V)):
        x = V[i, 0] * sgn
        if x < kn or x > tip:
            continue
        t = min(1.0, (x - kn) / (tip - kn))
        a = deg * (t ** 0.8)
        R = axis_rot(ax, a * sgn)
        q = np.array([P0[0], V[i, 1], V[i, 2]])
        out[i] = q + R @ (V[i] - q)
    return out


def box(c, s, col=None):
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


def weapon_placeholder():
    """a crude pistol so the grip can be judged in the preview only."""
    VV, FF, n = [], [], 0
    parts = [
        ((0.000, 1.352, 0.470), (0.019, 0.026, 0.170)),   # slide / body
        ((-0.010, 1.312, 0.315), (0.016, 0.052, 0.030)),  # grip
        ((0.000, 1.330, 0.640), (0.015, 0.020, 0.110)),   # handguard
        ((0.000, 1.372, 0.335), (0.012, 0.020, 0.055)),   # rear
    ]
    for c, s in parts:
        v, f = box(c, s)
        VV.append(v); FF.append(f + n); n += len(v)
    return np.vstack(VV), np.vstack(FF)


def shot(V, F, yaw, W, H, cx, cy, half, cz=0.0, col=(196, 163, 142)):
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    tex = np.zeros((8, 8, 3), np.uint8) + np.array(col, np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, tex, yaw, 0.0, W, H, center=(cx, cy, cz), half=half,
                        alpha=True, amb=0.34, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
    return bg


# ------------------------------------------------------------------ build
def build():
    d = np.load('/downloads/chars/base_merged.npz')
    V0, F0 = d['V'], d['F'].astype(np.int64)
    NB = int(d['NB'])
    s = HEIGHT / (V0[:, 1].max() - V0[:, 1].min())
    V = V0 * s
    V[:, 1] -= V[:, 1].min()
    body = V[:NB]; Fb = F0[(F0 < NB).all(1)]
    sk = cbody4.skeleton4(HEIGHT)
    world, jp = ik_pose(sk, TGT, POLE)
    print('elbows', {k: v.round(3) for k, v in jp.items()})

    # ---- sleeve: offset shell of the upper arm, cuff just past the elbow
    def keep(c):
        return (abs(c[0]) > 0.196) and (abs(c[0]) < SLEEVE_MAX) and (c[1] > 1.28)
    Vsl, Fsl = gear5.shell(body, Fb, 0.0, 3.0, 0.015, xmax=9.0, mat=keep)

    # ---- arm skin: both arms, fingers curled before posing
    keep_arm = arm_mask(V)
    faces = F0[keep_arm[F0].all(1)]
    used = np.unique(faces)
    remap = -np.ones(len(V), np.int64)
    remap[used] = np.arange(len(used))
    Va = V[used].copy()
    Fa = remap[faces]
    for sd in ('l', 'r'):
        sel = np.array([side_of(p) == sd for p in Va])
        Va[sel] = curl_fingers(Va[sel], sd, SIGN)

    # ---- weights (smooth, so the elbow bends) then pose
    def weights_of(P, T):
        m = Mesh()
        m.p = [tuple(map(float, p)) for p in P]
        m.uv = [(0.5, 0.5)] * len(P)
        m.t = [tuple(map(int, q)) for q in T]
        m.w = [{} for _ in range(len(P))]
        skinner.auto_weights(m, sk, k=3, power=4.0, smooth_passes=2)
        return m.w
    Wa = weights_of(Va, Fa)
    Ws = weights_of(Vsl, Fsl)
    Vap = apply_lbs(Va, Wa, sk, world)
    Vsp = apply_lbs(Vsl, Ws, sk, world)

    # ---- cap the open ends so no hole shows at the shoulder or the cuff
    Vap, Fa = cap_boundary(Vap, Fa)
    Vsp, Fsl = cap_boundary(Vsp, Fsl)
    print('arm skin %d verts %d tris | sleeve %d verts %d tris'
          % (len(Vap), len(Fa), len(Vsp), len(Fsl)))
    return Vap, Fa, Vsp, Fsl, sk


def export(Vap, Fa, Vsp, Fsl, sk):
    parts = []
    for name, P, T in (('skin', Vap, Fa), ('cotton', Vsp, Fsl)):
        sidew = []
        for p in P:
            sd = side_of(p)
            sidew.append({'hand_' + sd: 1.0} if sd else {'hand_r': 1.0})
        m = Mesh()
        m.p = [tuple(map(float, p)) for p in P]
        m.uv = [(0.5, 0.5)] * len(P)
        m.t = [tuple(map(int, q)) for q in T]
        m.w = sidew
        mat = dict(matlib.get(name))
        mat['name'] = name
        if name == 'skin':
            mat['texname'] = 'textures/skin'
        parts.append(dict(mesh=m, mat=mat))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(OUT)
    cglb2.export_multi(OUT, parts, sk, 'saqr_viewmodel_arms', HEIGHT)
    cglb2.EXTERNAL_DIR = None
    print('wrote', OUT, os.path.getsize(OUT), 'bytes')


if __name__ == '__main__':
    Vap, Fa, Vsp, Fsl, sk = build()
    VV = np.vstack([Vap, Vsp]); FF = []
    n = 0
    for P, T in ((Vap, Fa), (Vsp, Fsl)):
        FF.append(T + n); n += len(P)
    FF = np.vstack(FF)
    Wv, Wf = weapon_placeholder()
    sh = Image.new('RGB', (1500, 760), (38, 38, 40))
    sh.paste(shot(VV, FF, 0.0, 500, 760, 0.0, 1.34, 0.46, cz=0.42), (0, 0))
    sh.paste(shot(VV, FF, 0.95, 500, 760, 0.0, 1.34, 0.46, cz=0.42), (500, 0))
    sh.paste(shot(Wv, Wf, 0.55, 500, 760, -0.01, 1.33, 0.16, cz=0.34, col=(96, 98, 104)),
             (1000, 0))
    sh.save(PREVIEW)
    print('preview', PREVIEW)
    if os.environ.get('EXPORT', '1') == '1':
        export(Vap, Fa, Vsp, Fsl, sk)
