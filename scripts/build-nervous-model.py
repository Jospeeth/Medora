#!/usr/bin/env python3
"""Bundle the BodyParts3D brain and HRA Visible Human Male spinal cord."""
import hashlib
import importlib.util
import json
import struct
import sys
import tempfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
catalog = json.loads((root / 'src/content/nervous-model.json').read_text())
atlas = Path(sys.argv[1])
source = Path(sys.argv[2]).read_bytes()
expected = 'a7858d88c2237aa7d559c4c1d638923d213d2a9f46c575dea03d6ba67a9975c0'
if hashlib.sha256(source).hexdigest() != expected:
    raise ValueError('Expected HRA objects/v1.2/VH_M_Spinal_Cord.glb')
size = struct.unpack_from('<I', source, 12)[0]
doc = json.loads(source[20:20 + size])
nodes = [node for node in doc['nodes'] if 'mesh' in node]

def values(index, fmt):
    accessor = doc['accessors'][index]
    view = doc['bufferViews'][accessor['bufferView']]
    offset = 28 + size + view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
    stride = view.get('byteStride', struct.calcsize(fmt))
    return [struct.unpack_from(fmt, source, offset + i * stride) for i in range(accessor['count'])]

def cord_obj(node):
    primitive = doc['meshes'][node['mesh']]['primitives'][0]
    positions = values(primitive['attributes']['POSITION'], '<fff')
    indices = [i for i, in values(primitive['indices'], '<H')]
    # The HRA C1 superior end is translated to the inferior medullary junction.
    # Preserve the HRA scale and curvature. The OBJ reader then rotates y-up back in.
    lines = [f'v {1000*x + 3} {-1000*z - 65} {1000*y + 717}' for x, y, z in positions]
    lines += [f'f {a + 1} {b + 1} {c + 1}' for a, b, c in zip(indices[::3], indices[1::3], indices[2::3])]
    return '\n'.join(lines)

credit = ('BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International; '
          'Human Reference Atlas (HuBMAP), Visible Human Male Spinal Cord, CC BY 4.0')
with tempfile.TemporaryDirectory() as temp, zipfile.ZipFile(atlas) as raw:
    archive = Path(temp) / 'nervous.zip'
    entries = {Path(name).stem: name for name in raw.namelist()}
    index = 0
    with zipfile.ZipFile(archive, 'w') as output:
        for item in catalog:
            if 'segments' in item:
                selected = nodes[index:index + item['segments']]
                index += item['segments']
                item['parts'] = [node['name'] for node in selected]
                for node in selected:
                    output.writestr(node['name'] + '.obj', cord_obj(node))
            else:
                for part in item['parts']:
                    output.writestr(part + '.obj', raw.read(entries[part]))
    if index != len(nodes):
        raise ValueError('The regional groups do not cover the spinal cord mesh')
    (root / 'assets/nervous.glb').write_bytes(builder.build(catalog, archive, root, attribution=credit))
