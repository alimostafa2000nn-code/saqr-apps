import math
import numpy as np
from PIL import Image

def render(m, tex, yaw, pitch, W=340, H=560, center=(0, 0.9, 0), half=1.0, light=None,
           bg=(0.81, 0.89, 0.96), alpha=False, amb=0.34, lights=None, rim=None, rim_col=(1.0, 0.94, 0.82), vcol=None):
    cy, sy, cp, sp = math.cos(yaw), math.sin(yaw), math.cos(pitch), math.sin(pitch)
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Rx = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]])
    P = np.array(m.p, np.float64) - np.array(center)
    Q = (P @ Ry.T) @ Rx.T
    scale = min(W / (2 * half), H / (2 * half * 1.05))
    sx = Q[:, 0] * scale + W / 2.0
    syy = H / 2.0 - Q[:, 1] * scale
    z = Q[:, 2]
    if lights is None:
        Lv = np.array(light if light else [0.45, 0.70, 0.60], np.float64); Lv /= np.linalg.norm(Lv)
        LIGHTS = [(Lv, 1.0 - amb)]
    else:
        LIGHTS = [(np.array(lv, np.float64) / np.linalg.norm(lv), float(lw)) for lv, lw in lights]
    RIM = None
    if rim is not None:
        rv, rw, rp = rim; rv = np.array(rv, np.float64); rv /= np.linalg.norm(rv); RIM = (rv, float(rw), float(rp))
    RC = np.array(rim_col, np.float32)
    img = np.zeros((H, W, 3), np.float32); cov = np.zeros((H, W), bool)
    zb = np.full((H, W), -1e9)
    th, tw = tex.shape[:2]; texf = tex.astype(np.float32) / 255.0
    UV = np.array(m.uv, np.float64)
    for (a, b, c) in m.t:
        x0, y0, x1, y1, x2, y2 = sx[a], syy[a], sx[b], syy[b], sx[c], syy[c]
        area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
        if abs(area) < 1e-7: continue
        minx = max(0, int(math.floor(min(x0, x1, x2)))); maxx = min(W - 1, int(math.ceil(max(x0, x1, x2))))
        miny = max(0, int(math.floor(min(y0, y1, y2)))); maxy = min(H - 1, int(math.ceil(max(y0, y1, y2))))
        if maxx < minx or maxy < miny: continue
        X, Y = np.meshgrid(np.arange(minx, maxx + 1) + 0.5, np.arange(miny, maxy + 1) + 0.5)
        inv = 1.0 / area
        w0 = ((x1 - X) * (y2 - Y) - (x2 - X) * (y1 - Y)) * inv
        w1 = ((x2 - X) * (y0 - Y) - (x0 - X) * (y2 - Y)) * inv
        w2 = 1.0 - w0 - w1
        msk = (w0 >= -1e-5) & (w1 >= -1e-5) & (w2 >= -1e-5)
        if not msk.any(): continue
        n = np.cross(Q[b] - Q[a], Q[c] - Q[a]); nl = np.linalg.norm(n)
        if nl < 1e-12: continue
        n /= nl
        if n[2] < 0: n = -n
        sh = amb + sum(lw * max(0.0, float(n @ lv)) for lv, lw in LIGHTS)
        rimv = RIM[1] * max(0.0, float(n @ RIM[0])) ** RIM[2] if RIM else 0.0
        zz = w0 * z[a] + w1 * z[b] + w2 * z[c]
        uu = w0 * UV[a, 0] + w1 * UV[b, 0] + w2 * UV[c, 0]
        vv = w0 * UV[a, 1] + w1 * UV[b, 1] + w2 * UV[c, 1]
        ti = np.clip((uu % 1.0) * (tw - 1), 0, tw - 1).astype(int)
        tj = np.clip((1.0 - (vv % 1.0)) * (th - 1), 0, th - 1).astype(int)
        if vcol is not None:
            col = (w0[..., None] * vcol[a] + w1[..., None] * vcol[b] + w2[..., None] * vcol[c]) * sh + RC * rimv
        else:
            col = texf[tj, ti] * sh + RC * rimv
        sub_z = zb[miny:maxy + 1, minx:maxx + 1]
        ok = msk & (zz > sub_z)
        sub_z[ok] = zz[ok]
        img[miny:maxy + 1, minx:maxx + 1][ok] = col[ok]
        cov[miny:maxy + 1, minx:maxx + 1][ok] = True
    rgb = (np.clip(img, 0, 1) * 255).astype(np.uint8)
    if alpha:
        out = np.dstack([rgb, (cov * 255).astype(np.uint8)])
        return Image.fromarray(out, 'RGBA')
    bgc = (np.array(bg) * 255).astype(np.uint8)
    rgb[~cov] = bgc
    return Image.fromarray(rgb, 'RGB')
