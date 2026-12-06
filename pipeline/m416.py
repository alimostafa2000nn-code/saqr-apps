# -*- coding: utf-8 -*-
"""Procedural M416 in the weapons-manifest frame: origin at grip/receiver,
forward -Z, up +Y, metres, 1:1. Chamfered bodies, vented handguard, tapered
barrel with a conical flash hider, curved magazine, open stock, raked grip,
toothed top rail."""
import sys, os, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, cglb2, raster2

OUT = os.environ.get('OUT_GLB', '/downloads/chars/wpn_m416_built.glb')
PREVIEW = os.environ.get('OUT_PNG', '/downloads/chars/zz_m416.png')
MAT = {'poly': (0.048, 0.050, 0.053, 0.74), 'hg': (0.086, 0.082, 0.074, 0.66),
       'steel': (0.085, 0.088, 0.095, 0.42), 'rubber': (0.035, 0.035, 0.037, 0.85)}


class B:
    def __init__(self):
        self.V = []; self.F = []; self.M = []

    def add(self, V, F, mat):
        n = len(self.V)
        self.V.extend([tuple(v) for v in V])
        self.F.extend([(a + n, b + n, c + n) for (a, b, c) in F])
        self.M.extend([mat] * len(F))


def chamfer_box(b, c, h, ch, mat, rot=None):
    """box with 1.5-2 mm chamfers on every edge: 24 verts, 26 faces."""
    c = np.asarray(c, float); h = np.asarray(h, float)
    ch = min(ch, h.min() * 0.45)
    V = []
    for ax in range(3):
        o = [a for a in range(3) if a != ax]
        for s in (-1, 1):
            for s1 in (-1, 1):
                for s2 in (-1, 1):
                    p = np.zeros(3)
                    p[ax] = s * h[ax]
                    p[o[0]] = s1 * (h[o[0]] - ch)
                    p[o[1]] = s2 * (h[o[1]] - ch)
                    V.append(p)
    F = []
    for ax in range(3):
        o = [a for a in range(3) if a != ax]
        for s in (-1, 1):
            base = ax * 8 + (0 if s < 0 else 4)
            a, bb, cc, d = base, base + 1, base + 3, base + 2
            F.append((a, bb, cc)); F.append((a, cc, d))
    # edge quads: connect neighbouring faces along each axis pair
    def idx(ax, s, s1, s2):
        return ax * 8 + (0 if s < 0 else 4) + (0 if s1 < 0 else 2) + (0 if s2 < 0 else 1)
    for ax in range(3):
        o = [a for a in range(3) if a != ax]
        for s in (-1, 1):
            for s1 in (-1, 1):
                p = [idx(ax, s, s1, -1), idx(ax, s, s1, 1)]
                q = [idx(o[0], s1, s, -1), idx(o[0], s1, s, 1)]
                F.append((p[0], p[1], q[1])); F.append((p[0], q[1], q[0]))
    for s0 in (-1, 1):
        for s1 in (-1, 1):
            for s2 in (-1, 1):
                t = [idx(0, s0, s1, s2), idx(1, s1, s0, s2), idx(2, s2, s0, s1)]
                F.append((t[0], t[1], t[2]))
    V = np.array(V)
    if rot is not None:
        V = V @ np.asarray(rot).T
    V = V + c
    b.add(V, F, mat)


def cyl(b, p0, p1, r0, r1, mat, seg=14, caps=True):
    p0 = np.asarray(p0, float); p1 = np.asarray(p1, float)
    d = p1 - p0; L = np.linalg.norm(d); d /= L
    u = np.array([0.0, 1.0, 0.0])
    if abs(float(u @ d)) > 0.9:
        u = np.array([1.0, 0.0, 0.0])
    e1 = np.cross(d, u); e1 /= np.linalg.norm(e1); e2 = np.cross(d, e1)
    V = []
    for k, (p, r) in enumerate(((p0, r0), (p1, r1))):
        for i in range(seg):
            a = 2 * math.pi * i / seg
            V.append(p + (math.cos(a) * e1 + math.sin(a) * e2) * r)
    F = []
    for i in range(seg):
        a0 = i; a1 = (i + 1) % seg
        F.append((a0, a1, a1 + seg)); F.append((a0, a1 + seg, a0 + seg))
    if caps:
        c0 = len(V); V.append(p0); c1 = len(V); V.append(p1)
        for i in range(seg):
            a0 = i; a1 = (i + 1) % seg
            F.append((a1, a0, c0)); F.append((a0 + seg, a1 + seg, c1))
    b.add(np.array(V), F, mat)


def build():
    b = B()
    # upper receiver
    chamfer_box(b, (0, 0.010, -0.045), (0.017, 0.011, 0.115), 0.0018, 'poly')
    # lower receiver + magwell
    chamfer_box(b, (0, -0.018, -0.020), (0.016, 0.014, 0.075), 0.0018, 'poly')
    # handguard: 6 slats with real gaps = vents
    z0 = -0.300; sl = 0.0205; gap = 0.0045
    for i in range(6):
        z = z0 + i * (sl + gap)
        chamfer_box(b, (0, 0.011, z), (0.0150, 0.0125, sl * 0.5), 0.0016, 'hg')
    # top rail with teeth
    chamfer_box(b, (0, 0.032, -0.150), (0.010, 0.004, 0.150), 0.0012, 'poly')
    for i in range(18):
        z = -0.295 + i * 0.0165
        chamfer_box(b, (0, 0.038, z), (0.009, 0.003, 0.0035), 0.0008, 'poly')
    # barrel: tapered + flash hider
    cyl(b, (0, 0.012, -0.300), (0, 0.006, -0.410), 0.0120, 0.0072, 'steel', 14)
    cyl(b, (0, 0.006, -0.410), (0, 0.006, -0.452), 0.0115, 0.0095, 'steel', 14)
    cyl(b, (0, 0.006, -0.452), (0, 0.006, -0.472), 0.0135, 0.0135, 'steel', 14)
    # gas block
    chamfer_box(b, (0, 0.020, -0.330), (0.008, 0.010, 0.014), 0.0012, 'steel')
    # magazine: 6 segments on a 22 deg arc
    for i in range(8):
        a = math.radians(30.0) * (i / 7.0)
        y = -0.048 - 0.0195 * i
        z = -0.030 - 0.0045 * i - 0.030 * math.sin(a)
        R = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])
        chamfer_box(b, (0, y, z), (0.0115, 0.0090, 0.026), 0.0014, 'poly', rot=R)
    # pistol grip: raked back 15 deg, tapered
    Rg = np.array([[1, 0, 0], [0, math.cos(math.radians(15)), -math.sin(math.radians(15))],
                   [0, math.sin(math.radians(15)), math.cos(math.radians(15))]])
    chamfer_box(b, (0, -0.062, -0.010), (0.0130, 0.0430, 0.0175), 0.0022, 'poly', rot=Rg)
    # trigger guard (open frame)
    chamfer_box(b, (0, -0.038, -0.048), (0.009, 0.0022, 0.026), 0.0008, 'poly')
    # stock: open frame
    cyl(b, (0, 0.012, 0.070), (0, 0.012, 0.135), 0.0125, 0.0125, 'poly', 12)
    chamfer_box(b, (0, 0.010, 0.090), (0.011, 0.007, 0.045), 0.0014, 'poly')
    chamfer_box(b, (0, -0.030, 0.090), (0.011, 0.007, 0.045), 0.0014, 'poly')
    chamfer_box(b, (0, -0.010, 0.132), (0.014, 0.030, 0.009), 0.0020, 'poly')
    chamfer_box(b, (0, 0.022, 0.112), (0.010, 0.008, 0.030), 0.0016, 'poly')
    chamfer_box(b, (0, -0.010, 0.052), (0.012, 0.022, 0.005), 0.0014, 'poly')
    # rear sight
    chamfer_box(b, (0, 0.038, 0.012), (0.011, 0.006, 0.010), 0.0012, 'steel')      # rear sight base
    chamfer_box(b, (0, 0.045, 0.012), (0.008, 0.003, 0.003), 0.0008, 'steel')      # rear aperture
    chamfer_box(b, (0, 0.030, -0.288), (0.004, 0.010, 0.004), 0.0008, 'steel')     # front sight post
    chamfer_box(b, (0.019, 0.016, -0.010), (0.004, 0.004, 0.020), 0.0010, 'steel') # charging handle
    chamfer_box(b, (0.017, 0.012, -0.060), (0.002, 0.006, 0.020), 0.0008, 'hg')    # ejection port
    return b


def shot(b, yaw, W, H, cx, cy, half, cz, mats):
    m = Mesh(); m.p = [tuple(map(float, p)) for p in b.V]; m.uv = [(0.5, 0.5)] * len(b.V)
    m.t = [tuple(map(int, q)) for q in b.F]
    L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
    im = raster2.render(m, np.zeros((8, 8, 3), np.uint8), yaw, 0.0, W, H, center=(cx, cy, cz),
                        half=half, alpha=True, amb=0.38, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                        rim_col=(1, 0.93, 0.8), vcol=mats)
    bg = Image.new('RGB', im.size, (196, 200, 206)); bg.paste(im, (0, 0), im); return bg


def strip_skin(path):
    """weapons are not skinned: drop the skin, its joints and the joint attributes."""
    import json, struct
    b = open(path, 'rb').read()
    ln = struct.unpack('<I', b[12:16])[0]
    J = json.loads(b[20:20 + ln]); bin_ = b[20 + ln + 8:]
    J.pop('skins', None)
    for n in J['nodes']:
        n.pop('skin', None)
    for m in J['meshes']:
        for p in m['primitives']:
            p['attributes'].pop('JOINTS_0', None)
            p['attributes'].pop('WEIGHTS_0', None)
    keep = [i for i, n in enumerate(J['nodes']) if n.get('name', '') not in ()]
    js = json.dumps(J, separators=(',', ':')).encode()
    while len(js) % 4:
        js += b' '
    out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bin_)) + \
        struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(bin_), 0x004E4942) + bin_
    open(path, 'wb').write(out)
    print('  skins now', len(J.get('skins', [])))


if __name__ == '__main__':
    b = build()
    print('tris', len(b.F), 'verts', len(b.V))
    CM = {'poly': np.array([0.26, 0.27, 0.29]), 'hg': np.array([0.40, 0.38, 0.34]),
          'steel': np.array([0.46, 0.47, 0.49]), 'rubber': np.array([0.22, 0.22, 0.23])}
    col = np.array([CM[m] for m in b.M])
    sh = Image.new('RGB', (1560, 760), (196, 200, 206))
    for k, (yaw, half) in enumerate(((1.5708, 0.34), (0.85, 0.34), (0.0, 0.34))):
        sh.paste(shot(b, yaw, 520, 760, 0.0, 0.0, half, -0.10, col), (520 * k, 0))
    sh.save(PREVIEW); print('preview', PREVIEW)
    if os.environ.get('EXPORT', '0') == '1':
        sk = cbody4.skeleton4(1.85)
        parts = []
        for name in ('poly', 'hg', 'steel'):
            sel = [i for i, mm in enumerate(b.M) if mm == name]
            if not sel:
                continue
            m = Mesh(); m.p = [tuple(map(float, p)) for p in b.V]; m.uv = [(0.5, 0.5)] * len(b.V)
            m.t = [tuple(map(int, b.F[i])) for i in sel]; m.w = [{} for _ in b.V]
            c = MAT[name]
            parts.append(dict(mesh=m, mat=dict(name=name, color=tuple(int(v * 255) for v in c[:3]),
                                               rough=c[3], metal=0.85 if name == 'steel' else 0.15)))
        cglb2.EXTERNAL_DIR = None
        r = cglb2.export_multi(OUT, parts, sk, 'wpn_m416', 1.85)
        strip_skin(OUT)
        print('wrote', OUT, os.path.getsize(OUT), r)
