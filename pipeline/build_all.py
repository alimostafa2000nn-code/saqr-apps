# -*- coding: utf-8 -*-
"""Assemble the clothed base character: body + head + eyes + gear, skin it, export it."""
import sys, math, os, io, json
sys.path.insert(0, '/downloads/chars')
import numpy as np
from PIL import Image
from cgeom import Mesh
import cbody4, skinner, matlib, cglb2, raster2, gear6 as gear5, facelib, face2, skin_base as SB
from PIL import Image as PImage

HEIGHT = 1.850
NBODY = None
OUT = os.environ.get('OUT_GLB', '/downloads/maydan-characters/out_base/char_saqr_desert_base.glb')
MERGED = os.environ.get('MERGED_NPZ', '/downloads/chars/base_merged.npz')
LOD = float(os.environ.get('LOD', 1.0))
PREVIEW = os.environ.get('OUT_PNG', '/downloads/chars/zz_clothed.png')
PALETTE = [(196, 163, 142), (196, 163, 142), (104, 99, 88), (128, 112, 86), (72, 58, 46), (60, 62, 66), (52, 54, 58)]
PAL = {'skin': (198, 166, 145), 'face': (198, 166, 145), 'cotton': (201, 184, 152),
       'canvas': (94, 100, 74), 'denim': (112, 106, 88), 'leather': (58, 46, 38),
       'leather_black': (40, 41, 44), 'kevlar': (66, 68, 72), 'shemagh': (210, 200, 176), 'litham': (58, 54, 50), 'white': (222, 216, 208),
       'iris': (96, 64, 34), 'pupil': (16, 14, 12), 'brow': (48, 35, 26)}


VAR = json.loads(os.environ.get('VAR') or '{}')
if VAR.get('colors'):
    matlib.set_override({k: tuple(v) for k, v in VAR['colors'].items()})
    PAL.update({k: tuple(v) for k, v in VAR['colors'].items()})


def main():
    global NBODY
    d = np.load(MERGED)
    V, F = d['V'], d['F'].astype(np.int64)
    NBODY = int(d['NB'])
    NH = int(d['NH'])
    BD = float(os.environ.get('BODY_DEC', '1.0'))
    if BD < 1.0:
        fbm = F[(F < NBODY).all(1)]
        vb, fbd = gear5.dec(V[:NBODY], fbm, int(len(fbm) * BD))
        hm = (F >= NBODY).all(1) & (F < NBODY + NH).all(1)
        vh, fhd = gear5.dec(V[NBODY:NBODY + NH], F[hm] - NBODY, int(hm.sum() * BD))
        V = np.vstack([vb, vh]); F = np.vstack([fbd, fhd + len(vb)])
        NBODY, NH = len(vb), len(vh)
        print('body decimated: %d + %d verts' % (NBODY, NH))
    Fb = F[(F < NBODY).all(1)]
    FACE = os.environ.get('FACE', '0') == '1'
    if FACE:
        msk = np.zeros(len(V), bool)
        msk[:NBODY] = True
        msk[NBODY + NH:len(V)] = True
        rm = -np.ones(len(V), np.int64)
        rm[msk] = np.arange(int(msk.sum()))
        Fs = rm[F[msk[F].all(1)]]
        Fh = F[(F >= NBODY).all(1) & (F < NBODY + NH).all(1)] - NBODY
        parts = [('skin', V[msk], Fs)]
        for (nm, vv, ff, _c) in face2.build(V[NBODY:NBODY + NH], Fh):
            parts.append(('face' if nm == 'skin' else nm, vv, ff))
    else:
        parts = [('skin', V, F)]
    for name, pv, pf in gear5.build(V[:NBODY], Fb, LOD, int(VAR.get('litham', 0))):
        parts.append((name, pv, pf))

    # one array for the weights
    VV, FF, pid = [], [], []
    n = 0
    for k, (name, pv, pf) in enumerate(parts):
        VV.append(pv); FF.append(pf + n)
        pid.append(np.full(len(pv), k))
        n += len(pv)
    Vall = np.vstack(VV); Fall = np.vstack(FF); pid = np.concatenate(pid)
    s = HEIGHT / (Vall[:, 1].max() - Vall[:, 1].min())
    Vall = Vall * s
    Vall[:, 1] -= Vall[:, 1].min()
    print('verts %d tris %d, height %.3f' % (len(Vall), len(Fall), Vall[:, 1].max()))

    m = Mesh()
    m.p = [tuple(map(float, p)) for p in Vall]
    m.uv = [(0.5, 0.5)] * len(Vall)
    m.t = [tuple(map(int, q)) for q in Fall]
    m.w = [{} for _ in range(len(Vall))]
    sk = cbody4.skeleton4(HEIGHT)
    skinner.auto_weights(m, sk, k=3, power=4.0, smooth_passes=2)
    print(skinner.report(m, sk))

    FPNG = facelib.paint() if FACE else None
    # export one primitive per material
    out_parts = []
    order = []
    for k, (name, pv, pf) in enumerate(parts):
        if name not in order:
            order.append(name)
    for name in order:
        idxs = [i for i, p in enumerate(parts) if p[0] == name]
        mask = np.isin(pid, idxs)
        faces = Fall[mask[Fall].all(1)]
        used = np.unique(faces)
        remap = -np.ones(len(Vall), np.int64)
        remap[used] = np.arange(len(used))
        sm = Mesh()
        sm.p = [m.p[i] for i in used]
        if name == 'face':
            fuv = facelib.uv_of(np.array(sm.p))
            sm.uv = [tuple(x) for x in fuv]
        else:
            sm.uv = [(0.5, 0.5)] * len(used)
        sm.t = [tuple(map(int, remap[f])) for f in faces]
        sm.w = [m.w[i] for i in used]
        mat = dict(matlib.get('skin' if name in ('skin', 'face') else name))
        mat['name'] = {'canvas': 'jacket', 'denim': 'pants'}.get(name, name)
        if name == 'skin':
            mat['texname'] = 'textures/skin'
        if name == 'face':
            mat['base'] = FPNG
            mat['texname'] = 'faces/saqr_desert_face'
        out_parts.append(dict(mesh=sm, mat=mat))
        print('  part', name, len(sm.p), len(sm.t))

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    cglb2.EXTERNAL_DIR = os.path.dirname(OUT)
    cglb2.export_multi(OUT, out_parts, sk, 'char_saqr_desert_base', HEIGHT)
    cglb2.EXTERNAL_DIR = None
    print('wrote', OUT, os.path.getsize(OUT), 'bytes')

    # ---- preview: one flat colour per material through a palette texture
    NW = 16 * max(1, len(order))
    pal = np.zeros((8, NW, 3), np.uint8)
    for i, c in enumerate([PAL.get(n, (150, 150, 150)) for n in order]):
        pal[:, i * 16:(i + 1) * 16] = np.array(c, np.uint8)
    uv = np.zeros((len(Vall), 2))
    for k, name in enumerate(order):
        uv[np.isin(pid, [i for i, p in enumerate(parts) if p[0] == name])] = ((k * 16 + 8) / float(NW), 0.5)
    m.uv = [tuple(u) for u in uv]

    def render(pose, yaw, W, H, cx, cy, half):
        Vp = SB.lbs(Vall, m.w, sk, pose)
        mm = Mesh()
        mm.p = [tuple(map(float, p)) for p in Vp]
        mm.uv = m.uv
        mm.t = m.t
        L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
        im = raster2.render(mm, pal, yaw, 0.0, W, H, center=(cx, cy, 0.0), half=half,
                            alpha=True, amb=0.34, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                            rim_col=(1, 0.93, 0.8))
        bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
        return bg

    IDLE = {'spine': ((1, 0, 0), 2), 'chest': ((1, 0, 0), 2), 'head': ((1, 0, 0), -3),
            'shoulder_l': ((0, 0, 1), 4), 'upperarm_l': ((0, 0, 1), -66), 'forearm_l': ((0, 1, 0), -18),
            'shoulder_r': ((0, 0, 1), -4), 'upperarm_r': ((0, 0, 1), 66), 'forearm_r': ((0, 1, 0), 18),
            'thigh_l': ((1, 0, 0), 3), 'shin_l': ((1, 0, 0), -5),
            'thigh_r': ((1, 0, 0), -3), 'shin_r': ((1, 0, 0), 4)}
    sh = Image.new('RGB', (440 * 2 + 560, 820), (38, 38, 40))
    p0 = render(IDLE, 0.25, 440, 820, 0.0, 0.92, 0.95)
    p1 = render(IDLE, 1.25, 440, 820, 0.0, 0.92, 0.95)
    p2 = render(IDLE, 0.35, 560, 560, 0.0, 1.66, 0.24)
    sh.paste(p0, (0, 0)); sh.paste(p1, (440, 0)); sh.paste(p2, (880, 0))
    if os.environ.get('PANELS') == '1':
        p0.save('/tmp/panel_front.png'); p1.save('/tmp/panel_side.png'); p2.save('/tmp/panel_head.png')
    if FACE:
        hp = [i for i, p in enumerate(parts) if p[0] == 'face'][0]
        hv = parts[hp][1]
        hf = parts[hp][2]
        hm = Mesh()
        hm.p = [tuple(map(float, p)) for p in hv * s]
        hm.uv = [tuple(x) for x in facelib.uv_of(np.array(hm.p))]
        hm.t = [tuple(map(int, q)) for q in hf]
        tex = np.array(PImage.open(io.BytesIO(FPNG)).convert('RGB'))
        L = [((-0.44, 0.62, 0.65), 0.85), ((0.58, 0.18, 0.80), 0.35)]
        im = raster2.render(hm, tex, 0.30, 0.0, 620, 700, center=(0.0, 1.735, 0.0), half=0.19,
                            alpha=True, amb=0.40, lights=L, rim=((0.4, 0.4, -0.8), 1.0, 3.0),
                            rim_col=(1, 0.93, 0.8))
        bg = Image.new('RGB', im.size, (38, 38, 40)); bg.paste(im, (0, 0), im)
        bg.save('/downloads/chars/zz_face_portrait.png')
    sh.save(PREVIEW)
    print('saved preview')


if __name__ == '__main__':
    main()
