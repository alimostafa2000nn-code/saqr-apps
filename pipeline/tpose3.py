# -*- coding: utf-8 -*-
"""A-pose -> T-pose by geodesic arm selection.

The arm hangs only ~10 cm from the ribcage in the base mesh's A-pose, so any
Euclidean bone-distance weighting hands the side of the torso to the upper arm
and produces a flat "cape" from the waist to the armpit. This selects the arm
along the surface instead: Dijkstra from the fingertips over the mesh edges,
which stops naturally at the armpit crease because the way round is far longer
than the way along the arm.
"""
import sys, math, heapq
sys.path.insert(0, '/downloads/chars')
import numpy as np
from cgeom import Mesh
import raster2
from PIL import Image
import pose_tpose as PT

TARGET_H = 1.820


def scale_to(V, h):
    y0, y1 = V[:, 1].min(), V[:, 1].max()
    s = h / (y1 - y0)
    W = V.copy()
    W[:, 1] = (W[:, 1] - y0) * s
    W[:, 0] *= s
    W[:, 2] *= s
    return W, s


def weld(V, UV, F, eps=1e-4):
    """merge split vertices (UV seams) so the surface graph is connected."""
    key = {}
    remap = np.zeros(len(V), np.int32)
    outV, outUV = [], []
    for i, p in enumerate(V):
        k = (round(float(p[0]) / eps), round(float(p[1]) / eps), round(float(p[2]) / eps))
        if k in key:
            remap[i] = key[k]
        else:
            key[k] = len(outV)
            remap[i] = len(outV)
            outV.append(p)
            outUV.append(UV[i])
    F2 = remap[F]
    keep = [(a, b, c) for (a, b, c) in F2 if a != b and b != c and a != c]
    return np.array(outV, np.float32), np.array(outUV, np.float32), np.array(keep, np.int32)


def edges_of(F, n):
    E = {}
    for (a, b, c) in F:
        for u, v in ((a, b), (b, c), (c, a)):
            if u > v:
                u, v = v, u
            E[(u, v)] = 1
    return list(E.keys())


def geodesic(V, E, seeds, limit):
    adj = {}
    for (u, v) in E:
        d = float(np.linalg.norm(V[u] - V[v]))
        adj.setdefault(u, []).append((v, d))
        adj.setdefault(v, []).append((u, d))
    dist = {}
    h = []
    for s in seeds:
        dist[s] = 0.0
        heapq.heappush(h, (0.0, s))
    while h:
        d, u = heapq.heappop(h)
        if d > dist.get(u, 1e9) + 1e-12:
            continue
        if d > limit:
            continue
        for (v, w) in adj.get(u, ()):
            nd = d + w
            if nd < dist.get(v, 1e9) - 1e-12:
                dist[v] = nd
                heapq.heappush(h, (nd, v))
    return dist


def tpose(V, target_h=TARGET_H, shoulder_x=0.189, shoulder_y=1.508,
          hand_x=0.42, full=0.66, fade=0.80):
    V, sc = scale_to(V, target_h)
    E = edges_of(F0, len(V))
    out = V.copy()
    info = {}
    for s in (1.0, -1.0):
        seeds = [i for i in range(len(V)) if V[i, 0] * s > hand_x]
        if len(seeds) < 20:
            continue
        g = geodesic(V, E, seeds, fade)
        # arm direction from the shoulder to the fingertips
        piv = np.array([s * shoulder_x, shoulder_y, 0.005])
        far = V[max(seeds, key=lambda i: V[i, 0] * s)]
        d = far - piv
        d /= np.linalg.norm(d)
        tgt = np.array([s, 0.0, 0.0])
        ax = np.cross(d, tgt); na = np.linalg.norm(ax)
        ang = float(np.arccos(max(-1.0, min(1.0, float(np.dot(d, tgt))))))
        ax /= na
        c, si = math.cos(ang), math.sin(ang)
        K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]])
        R = np.eye(3) * c + si * K + (1 - c) * np.outer(ax, ax)
        moved = 0
        for i, gd in g.items():
            w = 1.0 if gd <= full else max(0.0, (fade - gd) / (fade - full))
            w = w * w * (3 - 2 * w)
            if w < 1e-4:
                continue
            p = V[i]
            rot = piv + R @ (p - piv)
            out[i] = p + (rot - p) * w
            moved += 1
        info[s] = dict(seed_verts=len(seeds), moved=moved,
                       angle=round(math.degrees(ang), 1))
    return out, sc, info


def render(V, F, yaw=0.0, W=520, H=860, half=0.98, cy=0.90):
    m = Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, t)) for t in F]
    tex = np.zeros((16, 16, 3), np.uint8) + np.array([200, 168, 148], np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    img = raster2.render(m, tex, yaw, 0.0, W, H, center=(0.0, cy, 0.0), half=half,
                         alpha=True, amb=0.32, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                         rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', img.size, (38, 38, 40)); bg.paste(img, (0, 0), img)
    return bg


if __name__ == '__main__':
    d = PT.load_glb(PT.BODY, {'female_v006lowresUV'})
    V0, UV, F0 = list(d.values())[0]
    F0 = F0.astype(np.int32)
    print('before weld', len(V0), len(F0))
    V0, UV, F0 = weld(V0, UV, F0)
    print('after weld', len(V0), len(F0))
    V2, sc, info = tpose(V0)
    print('scale', round(sc, 4), info)
    print('bbox', V2.min(0).round(3), V2.max(0).round(3))
    np.savez('/downloads/chars/base_body_tpose.npz', V=V2, UV=UV, F=F0)
    a = render(V2, F0, 0.0)
    b = render(V2, F0, 1.2)
    sh = Image.new('RGB', (1040, 860), (38, 38, 40))
    sh.paste(a, (0, 0)); sh.paste(b, (520, 0))
    sh.save('/downloads/chars/zz_tpose3.png')
    print('saved')
