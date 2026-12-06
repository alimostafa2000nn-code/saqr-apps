# minimal Mesh used by the pipeline (rebuilt after the sandbox reset)
class Mesh:
    def __init__(self):
        self.p = []; self.uv = []; self.t = []; self.w = []
    def v(self, pos, uv=(0.5, 0.5), w=None):
        self.p.append(tuple(pos)); self.uv.append(tuple(uv)); self.w.append(dict(w or {}))
        return len(self.p) - 1
    def tri(self, a, b, c):
        self.t.append((a, b, c))
