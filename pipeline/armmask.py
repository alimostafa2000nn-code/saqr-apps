# which tp_soft vertices belong to the arms (surface partition on the A-pose mesh)
import sys, math
sys.path.insert(0, '/downloads/chars')
import numpy as np
import tpose3, tpose6, pose_tpose as PT
d = PT.load_glb(PT.BODY, {'female_v006lowresUV'})
V0, UV, F0 = list(d.values())[0]
F0 = F0.astype(np.int32)
V0, UV, F0 = tpose3.weld(V0, UV, F0)
V, sc = tpose3.scale_to(V0, tpose6.TARGET_H)
arm = np.zeros(len(V), np.int8)
for s, code in ((1.0, 1), (-1.0, 2)):
    w, tips = tpose6.field(V, F0, s)
    arm[w > 0.5] = code
tp = np.load('/downloads/chars/tp_soft.npz')
assert len(tp['V']) == len(V)
np.savez('/downloads/chars/arm_mask.npz', arm=arm, V=tp['V'], F=tp['F'])
print('arm verts L', int((arm == 1).sum()), 'R', int((arm == 2).sum()))
