# STUB: the delivered PBR texture sets (/downloads/mats) were lost in the sandbox reset.
# Flat colour factors only until the sets are re-supplied.
COL = {'skin': (196, 163, 142), 'cotton': (112, 104, 84), 'canvas': (128, 112, 86),
       'leather': (72, 58, 46), 'leather_black': (40, 38, 36), 'kevlar': (60, 62, 66),
       'rubber': (36, 36, 38), 'metal': (120, 120, 122)}
def get(name):
    return {'tile': None, 'base': None, 'normal': None, 'orm': None,
            'color': COL.get(name, (128, 128, 128)), 'rough': 0.85}
