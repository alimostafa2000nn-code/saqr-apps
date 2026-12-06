# -*- coding: utf-8 -*-
"""Face UV + painted face texture for the base-mesh head (option ب: painted from
scratch, but painted in 3D feature positions projected into the UV).

The head is unwrapped cylindrically (u = angle around the head, v = height), so a
feature at 3D point p lands at a known (u,v) and the painting is done by 3D
anatomy, not by eyeballing a flat image.
"""
import math, io
import numpy as np
from PIL import Image

Y0, Y1 = 1.541, 1.850      # head bottom / crown in the skinned space
PX = 512


def uv_of(V):
    u = 0.5 + np.arctan2(V[:, 0], V[:, 2]) / (2 * math.pi)
    v = (V[:, 1] - Y0) / (Y1 - Y0)
    return np.clip(np.stack([u, v], 1), 0.001, 0.999)


def _ell(u, v, cu, cv, ru, rv, soft=1.0):
    d = ((u - cu) / ru) ** 2 + ((v - cv) / rv) ** 2
    return np.exp(-d * soft)


def _blur(img, n=2):
    out = img.copy()
    for _ in range(n):
        out = (np.roll(out, 1, 0) + out * 2 + np.roll(out, -1, 0)) / 4.0
        out = (np.roll(out, 1, 1) + out * 2 + np.roll(out, -1, 1)) / 4.0
    return out


def paint():
    """skin shading only - the geometry carries the features (Main's call)."""
    yy, xx = np.mgrid[0:PX, 0:PX]
    u = (xx + 0.5) / PX
    v = 1.0 - (yy + 0.5) / PX
    base = np.zeros((PX, PX, 3))
    base[..., 0] = 200 - 10 * (1 - v) + 3 * np.sin(v * 6.0)
    base[..., 1] = 168 - 12 * (1 - v)
    base[..., 2] = 148 - 12 * (1 - v)
    rng = np.random.RandomState(7)
    n = _blur(rng.rand(PX, PX) - 0.5, 3) * 5.0
    base += n[..., None]
    # soft shadow in the eye sockets
    for s in (-1, 1):
        a = _ell(u, v, 0.5 + s * 0.0475, 0.598, 0.040, 0.028, 1.1)[..., None] * 0.13
        base = base * (1 - a) + np.array([150, 120, 108]) * a
    # soft shadow under the nose
    a = _ell(u, v, 0.5, 0.452, 0.020, 0.016, 1.3)[..., None] * 0.18
    base = base * (1 - a) + np.array([158, 122, 110]) * a
    # soft shadow under the lower lip
    a = _ell(u, v, 0.5, 0.330, 0.028, 0.012, 1.3)[..., None] * 0.18
    base = base * (1 - a) + np.array([158, 122, 110]) * a
    # light blush on the cheekbones
    for s in (-1, 1):
        a = _ell(u, v, 0.5 + s * 0.075, 0.520, 0.038, 0.036, 1.2)[..., None] * 0.13
        base = base * (1 - a) + np.array([200, 148, 134]) * a
    # a touch of warmth on the forehead, cooler at the temples
    a = _ell(u, v, 0.5, 0.760, 0.070, 0.060, 1.0)[..., None] * 0.08
    base = base * (1 - a) + np.array([222, 190, 172]) * a
    for s in (-1, 1):
        a = _ell(u, v, 0.5 + s * 0.145, 0.640, 0.045, 0.120, 1.0)[..., None] * 0.10
        base = base * (1 - a) + np.array([170, 138, 124]) * a
    # lips: warmer and a touch darker, with a fine dark mouth line
    a = _ell(u, v, 0.5, 0.3355, 0.030, 0.0165, 1.5)[..., None] * 0.85
    base = base * (1 - a) + np.array([176, 116, 104]) * a
    a = _ell(u, v, 0.5, 0.3340, 0.026, 0.0035, 2.2)[..., None] * 0.7
    base = base * (1 - a) + np.array([96, 58, 52]) * a
    # stubble on the jaw, chin and upper lip
    stub = np.zeros((PX, PX))
    stub += _ell(u, v, 0.5, 0.240, 0.105, 0.085, 0.9)
    for s_ in (-1, 1):
        stub += _ell(u, v, 0.5 + s_ * 0.075, 0.330, 0.045, 0.075, 1.1)
    stub += _ell(u, v, 0.5, 0.372, 0.050, 0.020, 1.4)
    stub = np.clip(stub, 0, 1) * (0.55 + 0.45 * (_blur(rng.rand(PX, PX), 1) > 0.45))
    a = np.clip(stub, 0, 0.55)[..., None]
    base = base * (1 - a) + np.array([112, 92, 80]) * a
    img = np.clip(_blur(base, 2), 0, 255).astype(np.uint8)
    buf = io.BytesIO()
    Image.fromarray(img).save(buf, 'PNG', optimize=True)
    return buf.getvalue()


if __name__ == '__main__':
    open('/downloads/chars/zz_face_tex.png', 'wb').write(paint())
    print('wrote zz_face_tex.png')
