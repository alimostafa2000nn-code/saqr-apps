import json, struct, sys
p = sys.argv[1] if len(sys.argv) > 1 else 'www/assets/chars/humanoid/variants/char_01.glb'
d = open(p, 'rb').read()
off = 12
chunks = []
while off < len(d):
    cl, ct = struct.unpack('<II', d[off:off + 8])
    off += 8
    chunks.append((ct, d[off:off + cl]))
    off += cl
j = json.loads(chunks[0][1].decode())
print('images', [i.get('uri') for i in j.get('images', [])])
print('textures', j.get('textures'))
for m in j['materials']:
    pb = m.get('pbrMetallicRoughness', {})
    print(m.get('name'), 'base', pb.get('baseColorTexture'), 'mr', pb.get('metallicRoughnessTexture'), 'normal', m.get('normalTexture'))
