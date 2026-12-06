# -*- coding: utf-8 -*-
"""Procedural AKM in the weapons-manifest frame (origin grip/receiver, forward -Z,
up +Y, metres). Chamfered bodies, wooden handguard/stock/grip, curved 7.62 mag."""
import sys, os, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import raster2
from m416 import B, chamfer_box, cyl, shot, strip_skin
import cglb2

OUT = os.environ.get('OUT_GLB', '/downloads/chars/wpn_akm_built.glb')
PREVIEW = os.environ.get('OUT_PNG', '/downloads/chars/zz_akm.png')
MAT = {'poly': (0.050, 0.052, 0.054, 0.72), 'wood': (0.115, 0.062, 0.030, 0.55),
       'steel': (0.080, 0.083, 0.090, 0.40)}
CM = {'poly': np.array([0.24, 0.25, 0.27]), 'wood': np.array([0.46, 0.27, 0.14]),
      'steel': np.array([0.44, 0.45, 0.47])}


def build():
    b = B()
    # receiver: stamped, slightly taller than the M4, with a dust cover on top
    chamfer_box(b, (0, 0.008, -0.030), (0.016, 0.014, 0.090), 0.0018, 'poly')
    chamfer_box(b, (0, 0.024, -0.030), (0.014, 0.006, 0.088), 0.0016, 'poly')
    # wooden lower handguard + upper handguard over the gas tube
    chamfer_box(b, (0, -0.002, -0.205), (0.017, 0.014, 0.062), 0.0022, 'wood')
    chamfer_box(b, (0, 0.026, -0.205), (0.012, 0.009, 0.058), 0.0020, 'wood')
    # gas block + barrel
    chamfer_box(b, (0, 0.014, -0.278), (0.010, 0.012, 0.014), 0.0014, 'steel')
    cyl(b, (0, 0.002, -0.140), (0, 0.002, -0.395), 0.0105, 0.0072, 'steel', 14)
    cyl(b, (0, 0.002, -0.395), (0, 0.002, -0.430), 0.0105, 0.0105, 'steel', 14)
    # front sight tower
    chamfer_box(b, (0, 0.026, -0.392), (0.008, 0.014, 0.008), 0.0012, 'steel')
    # rear sight
    chamfer_box(b, (0, 0.030, -0.120), (0.010, 0.006, 0.010), 0.0012, 'steel')
    # curved magazine: 8 segments on a 34 deg arc
    for i in range(8):
        a = math.radians(34.0) * (i / 7.0)
        y = -0.040 - 0.0190 * i
        z = -0.028 - 0.006 * i - 0.034 * math.sin(a)
        R = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])
        chamfer_box(b, (0, y, z), (0.0115, 0.0085, 0.027), 0.0014, 'poly', rot=R)
    # wooden pistol grip, raked
    Rg = np.array([[1, 0, 0], [0, math.cos(math.radians(18)), -math.sin(math.radians(18))],
                   [0, math.sin(math.radians(18)), math.cos(math.radians(18))]])
    chamfer_box(b, (0, -0.058, 0.006), (0.0130, 0.0420, 0.0180), 0.0024, 'wood', rot=Rg)
    # trigger guard
    chamfer_box(b, (0, -0.034, -0.044), (0.009, 0.0022, 0.024), 0.0008, 'poly')
    # wooden stock: solid, tapering, with a steel buttplate
    chamfer_box(b, (0, -0.012, 0.088), (0.014, 0.020, 0.048), 0.0022, 'wood')
    chamfer_box(b, (0, -0.020, 0.140), (0.013, 0.026, 0.008), 0.0018, 'steel')
    # charging handle on the right
    chamfer_box(b, (-0.019, 0.016, -0.020), (0.005, 0.004, 0.014), 0.0010, 'steel')
    # muzzle slant
    cyl(b, (0, 0.002, -0.430), (0, 0.002, -0.448), 0.0115, 0.0125, 'steel', 14)
    return b


if __name__ == '__main__':
    b = build()
    print('tris', len(b.F), 'verts', len(b.V))
    col = np.array([CM[m] for m in b.M])
    sh = Image.new('RGB', (1560, 760), (196, 200, 206))
    for k, (yaw, half) in enumerate(((1.5708, 0.34), (0.85, 0.34), (0.0, 0.34))):
        sh.paste(shot(b, yaw, 520, 760, 0.0, 0.0, half, -0.10, col), (520 * k, 0))
    sh.save(PREVIEW); print('preview', PREVIEW)
    if os.environ.get('EXPORT', '0') == '1':
        import cbody4
        sk = cbody4.skeleton4(1.85)
        parts = []
        for name in ('poly', 'wood', 'steel'):
            sel = [i for i, mm in enumerate(b.M) if mm == name]
            if not sel:
                continue
            m = Mesh(); m.p = [tuple(map(float, p)) for p in b.V]; m.uv = [(0.5, 0.5)] * len(b.V)
            m.t = [tuple(map(int, b.F[i])) for i in sel]; m.w = [{} for _ in b.V]
            c = MAT[name]
            parts.append(dict(mesh=m, mat=dict(name=name, color=tuple(int(v * 255) for v in c[:3]),
                                               rough=c[3], metal=0.85 if name == 'steel' else 0.10)))
        r = cglb2.export_multi(OUT, parts, sk, 'wpn_akm', 1.85)
        strip_skin(OUT)
        print('wrote', OUT, os.path.getsize(OUT), r)
