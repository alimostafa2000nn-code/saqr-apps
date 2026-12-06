# -*- coding: utf-8 -*-
"""Procedural PBR sets (texgen.py) as glb-ready material dicts."""
import os
ROOT = '/downloads/maydan-characters/out_base/textures'
TILE = {'skin': 0.15, 'cotton': 0.25, 'canvas': 0.25, 'denim': 0.25,
        'leather': 0.15, 'leather_black': 0.15, 'kevlar': 0.15, 'shemagh': 0.25}
ROUGH = {'skin': 0.52, 'cotton': 0.86, 'canvas': 0.88, 'denim': 0.84,
         'leather': 0.62, 'leather_black': 0.58, 'kevlar': 0.88, 'shemagh': 0.78}
EXTRA = {'eye_white': ((196, 190, 184), 0.28), 'iris': ((74, 50, 26), 0.30),
         'pupil': ((12, 10, 9), 0.25), 'litham': ((56, 52, 48), 0.94),
         'brow': ((48, 35, 26), 0.90)}
OVER = {}
_c = {}


def set_override(d):
    OVER.clear(); OVER.update(d or {})
    _c.clear()


def get(name):
    if name in _c:
        return _c[name]
    if name in EXTRA:
        col, rg = EXTRA[name]
        _c[name] = {'tile': 0.05, 'rough': rg, 'color': col, 'base': None, 'normal': None, 'orm': None}
        return _c[name]
    d = os.path.join(ROOT, name)
    out = {'tile': TILE.get(name, 0.2), 'rough': ROUGH.get(name, 0.85), 'color': None}
    for key, fn in (('base', 'base.png'), ('normal', 'normal.png'), ('orm', 'orm.png')):
        p = os.path.join(d, fn)
        out[key] = open(p, 'rb').read() if os.path.exists(p) else None
    if name in OVER:
        out['color'] = OVER[name]
    _c[name] = out
    return out
