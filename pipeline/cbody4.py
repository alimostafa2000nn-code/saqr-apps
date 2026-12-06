import math
NOMINAL = 1.850

# name, parent, position  (absolute metres at the nominal height)
J4 = [
    ('hips', None, (0.000, 1.020, 0.000)),
    ('spine', 'hips', (0.000, 1.140, 0.000)),
    ('spine1', 'spine', (0.000, 1.260, 0.000)),
    ('chest', 'spine1', (0.000, 1.380, 0.000)),
    ('neck', 'chest', (0.000, 1.520, -0.004)),
    ('head', 'neck', (0.000, 1.660, 0.000)),
    ('shoulder_l', 'chest', (0.050, 1.505, 0.000)),
    ('upperarm_l', 'shoulder_l', (0.185, 1.500, 0.000)),
    ('forearm_l', 'upperarm_l', (0.530, 1.500, 0.000)),
    ('hand_l', 'forearm_l', (0.795, 1.500, 0.000)),
    ('thigh_l', 'hips', (0.105, 0.995, 0.000)),
    ('shin_l', 'thigh_l', (0.108, 0.545, 0.004)),
    ('foot_l', 'shin_l', (0.105, 0.085, 0.000)),
    ('toe_l', 'foot_l', (0.105, 0.030, 0.140)),
]


def skeleton4(h=NOMINAL, sw=1.0, bulk=1.0):
    s = h / NOMINAL
    out = []
    for (n, par, p) in J4:
        x = p[0] * (sw if abs(p[0]) > 0.15 else 1.0)
        out.append((n, par, (x * s, p[1] * s, p[2] * s)))
    for (n, par, p) in list(out):
        if n.endswith('_l'):
            out.append((n[:-2] + '_r', par[:-2] + '_r' if par.endswith('_l') else par,
                        (-p[0], p[1], p[2])))
    return out


def jpos(sk):
    return {n: p for (n, _, p) in sk}


