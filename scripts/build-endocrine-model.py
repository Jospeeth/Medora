#!/usr/bin/env python3
"""Convert the attributed SPL VTK thyroid and BodyParts3D OBJ structures to GLB."""
import json
import re
import struct
import sys
import tempfile
import zipfile
from pathlib import Path

import importlib.util

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

catalog = [
    {'id': 'hypothalamus', 'parts': ['FJ1760', 'FJ1780', 'FJ1808', 'FJ1828']},
    {'id': 'pituitary', 'parts': ['FJ1796']},
    {'id': 'thyroid', 'parts': ['Model_118_thyroid_gland']},
]

def thyroid_obj(vtk):
    header = re.search(rb'POINTS (\d+) float\n', vtk)
    count = int(header[1])
    end = header.end() + 12 * count
    points = list(struct.iter_unpack('>fff', vtk[header.end():end]))
    polygons = re.search(rb'TRIANGLE_STRIPS (\d+) (\d+)\n', vtk[end:])
    offset = end + polygons.end()
    cells = iter(value for value, in struct.iter_unpack('>i', vtk[offset:offset + 4 * int(polygons[2])]))
    strips = [tuple(next(cells) + 1 for _ in range(next(cells))) for _ in range(int(polygons[1]))]
    faces = []
    for strip in strips:
        for index, (a, b, c) in enumerate(zip(strip, strip[1:], strip[2:])):
            if len({a, b, c}) == 3:
                faces.append((b, a, c) if index % 2 else (a, b, c))
    center = [(min(axis) + max(axis)) / 2 for axis in zip(*points)]
    # RAS to the BodyParts3D frame. Translate the whole CT mesh to place it
    # below the pituitary in a schematic overview. Preserve shape and scale.
    lines = [f'v {center[0]-x} {center[1]-y-112} {z-center[2]+1360}' for x, y, z in points]
    return '\n'.join(lines + ['f ' + ' '.join(map(str, face)) for face in faces])

with tempfile.TemporaryDirectory() as temp, zipfile.ZipFile(sys.argv[1]) as bp, zipfile.ZipFile(sys.argv[2]) as spl:
    mesh = next(name for name in spl.namelist() if name.endswith('/Model_118_thyroid_gland.vtk'))
    atlas = Path(temp) / 'axis.zip'
    with zipfile.ZipFile(atlas, 'w') as out:
        for part in [name for item in catalog[:2] for name in item['parts']]:
            original = next(name for name in bp.namelist() if name.endswith(f'/{part}.obj'))
            out.writestr(f'{part}.obj', bp.read(original))
        out.writestr('Model_118_thyroid_gland.obj', thyroid_obj(spl.read(mesh)))
    license_text = (root / 'docs/SPL_SLICER_LICENSE.txt').read_text()
    credit = ('BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International; '
              'SPL Head and Neck Atlas, Marianna Jakab and Ron Kikinis; modified by Medora.\n' + license_text)
    (root / 'assets/endocrine.glb').write_bytes(builder.build(catalog, atlas, root, attribution=credit))
