from PIL import Image
import sys
src = sys.argv[1]
out = sys.argv[2]
box = [int(v) for v in sys.argv[3].split(',')]
im = Image.open(src).convert('RGB')
c = im.crop(box)
if len(sys.argv) > 4:
    f = float(sys.argv[4])
    c = c.resize((int(c.width * f), int(c.height * f)), Image.LANCZOS)
c.save(out)
print(out, c.size)
