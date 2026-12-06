# -*- coding: utf-8 -*-
"""Decimate the base meshes and weld the detailed head onto the T-posed body.

body : T-posed (tp_tight.npz) -> drop its own head above the neck -> 9000 tris
head : head_animation_realistic bust -> drop the shoulder/collar cut -> scaled to
       the v4 head height (so the existing shemagh still fits) -> 3500 tris
eyes : iris + sclera, kept but heavily reduced
The neck is an overlap (the head's neck sits inside the body's neck stump), which
the shemagh and collar cover.
"""
import sys, math, json, struct, os
sys.path.insert(0, '/downloads/chars')
import numpy as np
import fast_simplification as FS
from PIL import Image
import tpose3, raster2, glbparts

HEAD = '/downloads/head_realistic-224c9bff.glb'
BODY_TRIS = int(os.environ.get('BODY_TRIS', 9000))
HEAD_TRIS = int(os.environ.get('HEAD_TRIS', 3500))
EYE = {'iris': int(os.environ.get('EYE_IRIS', 200)), 'sclera': int(os.environ.get('EYE_SCLERA', 300))}
OUT_NPZ = os.environ.get('OUT_NPZ', '/downloads/chars/base_merged.npz')
OUT_PNG = os.environ.get('OUT_PNG', '/downloads/chars/zz_merged.png')
BODY_CUT = 1.560          # keep the body below this y
HEAD_CUT = 1.526          # keep the head above this y (world)
V4_CROWN = 1.834
V4_HEADS = 7.32
CHIN = 0.175              # chin height inside the bust


def load_glb_parts(path):
    b = open(path, 'rb').read()
    ln = struct.unpack('<I', b[12:16])[0]
    J = json.loads(b[20:20 + ln])
    off = 20 + ln
    blen = struct.unpack('<I', b[off:off + 4])[0]
    BIN = b[off + 8:off + 8 + blen]

    def acc(i):
        a = J['accessors'][i]
        bv = J['bufferViews'][a['bufferView']]
        start = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
        n = a['count']
        ct = a['componentType']
        fmt = {5126: 'f', 5125: 'I', 5123: 'H', 5121: 'B'}[ct]
        comp = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
        sz = struct.calcsize(fmt)
        stride = bv.get('byteStride') or comp * sz
        return np.array([struct.unpack_from('<' + fmt * comp, BIN, start + k * stride)
                         for k in range(n)], np.float64)
    out = {}
    for m in J['meshes']:
        for pr in m['primitives']:
            P = acc(pr['attributes']['POSITION'])
            I = acc(pr['indices']).reshape(-1).astype(np.int64)
            out[m['name']] = (P, I.reshape(-1, 3))
    return out


def cut_above(V, F, y, keep='below'):
    if keep == 'below':
        ok = V[F][:, :, 1].max(1) <= y
    else:
        ok = V[F][:, :, 1].min(1) >= y
    return F[ok]


def compact(V, F):
    u = np.unique(F)
    remap = -np.ones(len(V), np.int64)
    remap[u] = np.arange(len(u))
    return V[u], remap[F]


def cap_boundary(V, F, up=1.0):
    """close an open cut with a fan from the boundary centroid."""
    from collections import Counter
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
    add = []
    for (a, b) in bd:
        n = np.cross(V[b] - V[a], c0 - V[a])
        if n[1] * up < 0:
            a, b = b, a
        add.append((a, b, ci))
    print('   capped %d boundary edges' % len(add))
    return V, np.vstack([F, np.array(add, np.int64)])


def dec(V, F, target):
    if len(F) <= target:
        return V, F
    p, f = FS.simplify(V, F, target_reduction=1.0 - target / float(len(F)))
    return np.asarray(p, np.float64), np.asarray(f, np.int64)


def shot(V, F, yaw, W, H, cx, cy, half, col=(200, 168, 148)):
    m = tpose3.Mesh()
    m.p = [tuple(map(float, p)) for p in V]
    m.uv = [(0.5, 0.5)] * len(V)
    m.t = [tuple(map(int, q)) for q in F]
    tex = np.zeros((8, 8, 3), np.uint8) + np.array(col, np.uint8)
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, tex, yaw, 0.0, W, H, center=(cx, cy, 0.0), half=half,
                        alpha=True, amb=0.32, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8))
    bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
    return bg


if __name__ == '__main__':
    d = np.load(sys.argv[1] if len(sys.argv) > 1 else '/downloads/chars/tp_tight.npz')
    V, F = d['V'], d['F'].astype(np.int64)
    print('body in', len(V), len(F))
    Fb = cut_above(V, F, BODY_CUT)
    Vb, Fb = compact(V, Fb)
    print('body below %.3f:' % BODY_CUT, len(Vb), len(Fb))
    Vb, Fb = dec(Vb, Fb, BODY_TRIS)
    Vb, Fb = cap_boundary(Vb, Fb, up=1.0)
    print('body decimated', len(Vb), len(Fb))

    parts = glbparts.load(HEAD)
    for k in list(parts):
        p, f = parts[k]
        uv = np.zeros((len(p), 2), np.float32) + 0.5
        p, uv, f = tpose3.weld(p.astype(np.float32), uv, f.astype(np.int32))
        parts[k] = (p.astype(np.float64), f.astype(np.int64))
    Vh, Fh = parts['GEO-head_animation_realistic']
    crown = Vh[:, 1].max()
    chin = 0.4011 * crown
    s = (V4_CROWN / V4_HEADS) / (crown - chin)
    off = V4_CROWN - crown * s
    print('head bust chin-crown %.4f m, scale %.4f, offset %.4f' % (crown - chin, s, off))
    for k in parts:
        p, f = parts[k]
        parts[k] = (p * s + np.array([0.0, off, 0.0]), f)
    Vh, Fh = parts['GEO-head_animation_realistic']
    Fh = cut_above(Vh, Fh, HEAD_CUT, keep='above')
    Vh, Fh = compact(Vh, Fh)
    Vh, Fh = dec(Vh, Fh, HEAD_TRIS)
    print('head decimated', len(Vh), len(Fh), 'y', round(Vh[:, 1].min(), 3), round(Vh[:, 1].max(), 3))

    eyes = []
    for k in ('L', 'R'):
        for kind in ('iris', 'sclera'):
            Ve, Fe = parts['GEO-head_animation_realistic.%s.%s' % (kind, k)]
            Ve, Fe = dec(Ve, Fe, EYE[kind])
            eyes.append((Ve, Fe))
    print('eye tris', sum(len(f) for _, f in eyes))
    VV = [Vb, Vh] + [e[0] for e in eyes]
    FF = []
    base = 0
    for arr in [Vb, Vh] + [e[0] for e in eyes]:
        base += len(arr)
    n = 0
    for arr, f in [(Vb, Fb), (Vh, Fh)] + eyes:
        FF.append(f + n)
        n += len(arr)
    Vall = np.vstack(VV); Fall = np.vstack(FF)
    print('merged', len(Vall), len(Fall), 'tris; total tris', len(Fall))
    print('bbox', Vall.min(0).round(3), Vall.max(0).round(3))
    np.savez(OUT_NPZ, V=Vall, F=Fall, NB=len(Vb), NH=len(Vh))
    a = shot(Vall, Fall, 0.0, 420, 840, 0.0, 0.92, 0.98)
    b = shot(Vall, Fall, 1.1, 420, 840, 0.0, 0.92, 0.98)
    c = shot(Vall, Fall, 0.30, 520, 520, 0.0, 1.60, 0.30)
    e = shot(Vall, Fall, -0.6, 520, 520, 0.0, 1.66, 0.17)
    sh = Image.new('RGB', (840 + 520 + 520, 840), (38, 38, 40))
    sh.paste(a, (0, 0)); sh.paste(b, (420, 0)); sh.paste(c, (840, 0)); sh.paste(e, (1360, 0))
    sh.save(OUT_PNG)
    print('saved')
