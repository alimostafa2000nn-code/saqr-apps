import math
def vertex_normals(m):
    N = [[0.0, 0.0, 0.0] for _ in m.p]
    for (a, b, c) in m.t:
        pa, pb, pc = m.p[a], m.p[b], m.p[c]
        u = (pb[0]-pa[0], pb[1]-pa[1], pb[2]-pa[2]); v = (pc[0]-pa[0], pc[1]-pa[1], pc[2]-pa[2])
        n = (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
        for i in (a, b, c):
            for k in range(3): N[i][k] += n[k]
    out = []
    for n in N:
        L = math.sqrt(sum(x*x for x in n)) or 1.0
        out.append(tuple(x / L for x in n))
    return out
