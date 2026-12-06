
import sys, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
import tpose3, tpose5
TARGET_H = 1.820
BAND = 0.020; SMOOTH = 2; SHARP = 0.35
def field(V, F, s):
    tips = [i for i in range(len(V)) if V[i, 0] * s > 0.42]
    mid = [i for i in range(len(V)) if abs(V[i, 0]) < 0.035 and 0.95 < V[i, 1] < 1.50]
    E = tpose3.edges_of(F, len(V))
    d_arm = tpose3.geodesic(V, E, tips, 1.6)
    d_tor = tpose3.geodesic(V, E, mid, 1.6)
    w = np.zeros(len(V))
    for i in range(len(V)):
        a, b = d_arm.get(i), d_tor.get(i)
        if a is None: continue
        if b is None: w[i] = 1.0; continue
        w[i] = 1.0 / (1.0 + math.exp((a - b) / BAND))
    w = tpose5.smooth_field(w, F, SMOOTH, 0.35)
    lo, hi = 0.5 - 0.5 * (1 - SHARP), 0.5 + 0.5 * (1 - SHARP)
    w = np.clip((w - lo) / (hi - lo), 0, 1)
    return w * w * (3 - 2 * w), tips
