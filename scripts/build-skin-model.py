#!/usr/bin/env python3
"""Create the Medora teaching schematic, using the shared atlas GLB packer."""
import importlib.util
import math
import tempfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

def obj(vertices, faces):
    return '\n'.join([f'v {x} {-z} {y}' for x, y, z in vertices] +
                     ['f ' + ' '.join(str(i + 1) for i in face) for face in faces])

def layer(low, high):
    return obj([(x,y,z) for z in (-30,6) for x,y in
                [(-52,low),(52,low),(52,high),(-52,high)]],
               [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])

def tubes(paths):
    vertices, faces = [], []
    sides = 10
    for points, radius in paths:
        base = len(vertices)
        for i,(x,y,z) in enumerate(points):
            ax,ay,_ = points[max(0,i-1)]
            bx,by,_ = points[min(len(points)-1,i+1)]
            angle = math.atan2(by-ay,bx-ax)
            for j in range(sides):
                a = j * math.tau / sides
                offset = radius * math.cos(a)
                vertices.append((x-math.sin(angle)*offset,y+math.cos(angle)*offset,z+radius*math.sin(a)))
        for i in range(len(points)-1):
            for j in range(sides):
                a = base+i*sides+j
                b = base+i*sides+(j+1)%sides
                faces.append((a,b,b+sides,a+sides))
    return obj(vertices, faces)

# The teaching cutaway offsets its appendages to the exposed face for visibility.
coil = [(25+11*math.sin(i*.22), 19+5*math.cos(i*.22)+i*.11, 9+i*.05) for i in range(59)]
shapes = {
    'epidermis': layer(56,62), 'dermis': layer(13,56), 'hypodermis': layer(-6,13),
    'follicle': tubes([([(-27,18,9),(-24,28,9),(-19,43,9),(-13,62,9)],4),
                       ([(-27,19,13),(-24,28,13),(-19,43,13),(-13,62,13),(-9,76,13)],1.5)]),
    'sebaceous': tubes([([(-19,43,10),(-12,46,10),(-8,46,10)],3),
                       ([(-12,46,10),(-11,51,10)],4),([(-12,46,10),(-6,42,10)],4)]),
    'eccrine': tubes([(coil + [(28,35,11),(24,48,11),(27,62,11)],1.25)]),
    'vessels': tubes([([(-48,15,10),(-27,13,10),(0,16,10),(22,13,10),(47,15,10)],2),
                     ([(-42,15,10),(-42,40,10),(-38,51,10),(-34,50,10),(-33,35,10),(-31,14,10)],1.3),
                     ([(38,14,10),(37,41,10),(40,51,10),(44,50,10),(46,14,10)],1.3)])
}
with tempfile.TemporaryDirectory() as temp:
    archive = Path(temp) / 'skin.zip'
    with zipfile.ZipFile(archive, 'w') as out:
        for name, mesh in shapes.items():
            out.writestr(f'{name}.obj', mesh)
    catalog = [{'id': name, 'parts': [name]} for name in shapes]
    (root / 'assets/skin.glb').write_bytes(builder.build(catalog, archive, root,
        attribution='Medora original teaching schematic; anatomical references in MEDICAL_CONTENT_VALIDATION.md'))
