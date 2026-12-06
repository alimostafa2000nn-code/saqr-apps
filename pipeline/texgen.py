# -*- coding: utf-8 -*-
"""Procedural PBR texture sets for the Saqr character (no delivered mats needed).

Writes 512x512 base / normal (OpenGL) / orm (R ao, G rough, B metal) per material
into /downloads/maydan-characters/out_base/textures/."""
import os, math
import numpy as np
from PIL import Image

S = 512
OUT = '/downloads/maydan-characters/out_base/textures'
rng = np.random.default_rng(7)


def vnoise(n, octaves=4, base=4):
    acc = np.zeros((n, n), np.float32); amp = 1.0; tot = 0.0; f = base
    for _ in range(octaves):
        g = rng.random((f, f)).astype(np.float32)
        g = np.vstack([g, g[:1]]); g = np.hstack([g, g[:, :1]])
        yi = np.linspace(0, f, n, endpoint=False); xi = np.linspace(0, f, n, endpoint=False)
        y0 = yi.astype(int); x0 = xi.astype(int); fy = yi - y0; fx = xi - x0
        fy = fy * fy * (3 - 2 * fy); fx = fx * fx * (3 - 2 * fx)
        a = g[np.ix_(y0, x0)]; b = g[np.ix_(y0, x0 + 1)]
        c = g[np.ix_(y0 + 1, x0)]; d = g[np.ix_(y0 + 1, x0 + 1)]
        top = a * (1 - fx)[None, :] + b * fx[None, :]
        bot = c * (1 - fx)[None, :] + d * fx[None, :]
        acc += amp * (top * (1 - fy)[:, None] + bot * fy[:, None])
        tot += amp; amp *= 0.5; f *= 2
    return acc / tot


def norm_from_height(h, strength):
    gy, gx = np.gradient(h)
    nx = -gx * strength; ny = -gy * strength; nz = np.ones_like(h)
    l = np.sqrt(nx * nx + ny * ny + nz * nz)
    n = np.dstack([nx / l, ny / l, nz / l])
    return ((n * 0.5 + 0.5) * 255).astype(np.uint8)


def save(name, base, normal, orm):
    d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True)
    Image.fromarray(base).save(os.path.join(d, 'base.png'))
    Image.fromarray(normal).save(os.path.join(d, 'normal.png'))
    Image.fromarray(orm).save(os.path.join(d, 'orm.png'))


def pack(ao, rough, metal=0.0):
    ao = np.broadcast_to(np.asarray(ao, np.float32), (S, S))
    rough = np.broadcast_to(np.asarray(rough, np.float32), (S, S))
    return np.dstack([(np.clip(ao, 0, 1) * 255).astype(np.uint8),
                      (np.clip(rough, 0, 1) * 255).astype(np.uint8),
                      np.full((S, S), int(metal * 255), np.uint8)])


yy, xx = np.mgrid[0:S, 0:S].astype(np.float32) / S

# ---------------- skin
n1 = vnoise(S, 5, 6)
pores = rng.random((S, S)).astype(np.float32)
pores = (pores > 0.986).astype(np.float32)
pores = np.array(Image.fromarray((pores * 255).astype(np.uint8)).resize((S, S), Image.BILINEAR)) / 255.0
blotch = vnoise(S, 3, 3)
base = np.zeros((S, S, 3), np.float32)
tone = 0.86 + 0.14 * blotch
base[..., 0] = (196 * tone) * (0.985 + 0.03 * n1)
base[..., 1] = (163 * tone) * (0.985 + 0.03 * n1)
base[..., 2] = (142 * tone) * (0.99 + 0.02 * n1)
# warm the cheeks / forehead slightly (upper band)
band = np.exp(-((yy - 0.30) ** 2) / 0.02)
base[..., 0] += 8 * band; base[..., 1] += 3 * band
h = 0.55 * n1 + 0.45 * (vnoise(S, 4, 40)) - 0.35 * pores
save('skin', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(h, 1.6),
     pack(0.86 + 0.10 * blotch, 0.44 + 0.16 * blotch - 0.10 * band))

# ---------------- cotton (tunic)
warp = 0.5 + 0.5 * np.cos(2 * math.pi * xx * 96)
weft = 0.5 + 0.5 * np.cos(2 * math.pi * yy * 96)
weave = (warp * weft) ** 0.6
dirt = vnoise(S, 4, 3)
stain = np.clip((vnoise(S, 3, 2) - 0.62) * 3.0, 0, 1)
fade = 0.90 + 0.10 * dirt
base = np.zeros((S, S, 3), np.float32)
base[..., 0] = 112 * fade; base[..., 1] = 104 * fade; base[..., 2] = 84 * fade
base *= (0.90 + 0.14 * weave)[..., None]
base *= (1.0 - 0.22 * stain)[..., None]
save('cotton', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(weave * 0.8 + 0.2 * n1, 2.2),
     pack(0.92 - 0.20 * stain, 0.80 + 0.10 * dirt + 0.06 * stain))

# ---------------- canvas (vest / webbing)
c2 = 0.5 + 0.5 * np.cos(2 * math.pi * (xx + yy) * 72)
c3 = 0.5 + 0.5 * np.cos(2 * math.pi * (xx - yy) * 72)
cw = (c2 * c3) ** 0.5
base = np.zeros((S, S, 3), np.float32)
f2 = 0.88 + 0.12 * vnoise(S, 3, 4)
base[..., 0] = 128 * f2; base[..., 1] = 112 * f2; base[..., 2] = 86 * f2
base *= (0.88 + 0.16 * cw)[..., None]
save('canvas', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(cw * 0.85 + 0.15 * n1, 2.6),
     pack(0.90, 0.86))

# ---------------- denim (trousers, diagonal weave + knee wash)
diag = 0.5 + 0.5 * np.cos(2 * math.pi * (xx + yy) * 130)
knee = np.exp(-((yy - 0.62) ** 2) / 0.03)
base = np.zeros((S, S, 3), np.float32)
f3 = 0.92 + 0.08 * vnoise(S, 4, 5)
base[..., 0] = 96 * f3; base[..., 1] = 88 * f3; base[..., 2] = 74 * f3
base *= (0.90 + 0.13 * diag)[..., None]
base += (18 * knee)[..., None]
save('denim', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(diag * 0.9 + 0.1 * n1, 2.0),
     pack(0.94, 0.78 + 0.12 * (1 - knee)))

# ---------------- shemagh (light weave, fold lines)
lw = 0.5 + 0.5 * np.cos(2 * math.pi * xx * 150) * np.cos(2 * math.pi * yy * 150)
fold = 0.5 + 0.5 * np.cos(2 * math.pi * (yy * 2.5 + 0.25 * np.sin(xx * 6.0)))
base = np.zeros((S, S, 3), np.float32)
f4 = 0.94 + 0.06 * vnoise(S, 3, 4)
base[..., 0] = 206 * f4; base[..., 1] = 196 * f4; base[..., 2] = 170 * f4
base *= (0.95 + 0.07 * lw)[..., None]
base *= (0.88 + 0.12 * fold)[..., None]
edge = np.clip((0.5 - np.minimum(np.minimum(xx, 1 - xx), np.minimum(yy, 1 - yy))) * 12, 0, 1)
save('shemagh', np.clip(base, 0, 255).astype(np.uint8),
     norm_from_height(0.6 * lw + 0.4 * fold, 1.4),
     pack(0.96, 0.74 + 0.10 * lw))


# ---------------- leather (holster / straps)
grain = vnoise(S, 5, 12)
cr = vnoise(S, 4, 30)
base = np.zeros((S, S, 3), np.float32)
base[..., 0] = 74 * (0.86 + 0.14 * grain); base[..., 1] = 58 * (0.86 + 0.14 * grain)
base[..., 2] = 44 * (0.86 + 0.14 * grain)
scuff = np.clip((vnoise(S, 3, 5) - 0.66) * 4, 0, 1)
base += (30 * scuff)[..., None]
save('leather', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(0.7 * cr + 0.3 * grain, 2.4),
     pack(0.88 - 0.15 * scuff, 0.62 + 0.12 * scuff))

# ---------------- kevlar (vest panels)
k = vnoise(S, 3, 60)
base = np.zeros((S, S, 3), np.float32)
base[..., 0] = 60 * (0.9 + 0.1 * k); base[..., 1] = 62 * (0.9 + 0.1 * k); base[..., 2] = 66 * (0.9 + 0.1 * k)
save('kevlar', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(k, 1.2), pack(0.92, 0.88))

# ---------------- black leather
base = np.zeros((S, S, 3), np.float32)
base[..., 0] = 38 * (0.86 + 0.14 * grain); base[..., 1] = 36 * (0.86 + 0.14 * grain)
base[..., 2] = 35 * (0.86 + 0.14 * grain)
save('leather_black', np.clip(base, 0, 255).astype(np.uint8), norm_from_height(0.7 * cr + 0.3 * grain, 2.2),
     pack(0.90, 0.55))

print('wrote', sorted(os.listdir(OUT)))
