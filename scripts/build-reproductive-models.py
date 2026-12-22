#!/usr/bin/env python3
"""Bundle selected HRA united-female v1.5 and extracted Z-Anatomy meshes."""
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
catalog = json.loads((root / 'src/content/reproductive-model.json').read_text())
source = Path(sys.argv[1]).read_bytes()
size = struct.unpack_from('<I', source, 12)[0]
doc = json.loads(source[20:20 + size])
nodes = {node['name']: node for node in doc['nodes']}
parents = {child: node for node in doc['nodes'] for child in node.get('children', [])}

def values(index, fmt, component):
    accessor = doc['accessors'][index]
    if accessor['componentType'] != component or 'sparse' in accessor:
        raise ValueError('Unexpected source accessor')
    view = doc['bufferViews'][accessor['bufferView']]
    offset = 28 + size + view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
    stride = view.get('byteStride', struct.calcsize(fmt))
    return [struct.unpack_from(fmt, source, offset + i * stride) for i in range(accessor['count'])]

def female_obj(name):
    node = nodes[name]
    ancestor = node
    while ancestor is not None:
        if any(key in ancestor for key in ('matrix', 'rotation', 'translation', 'scale')):
            raise ValueError(f'Unexpected transform for {name}')
        ancestor = parents.get(doc['nodes'].index(ancestor))
    primitive, = doc['meshes'][node['mesh']]['primitives']
    points = values(primitive['attributes']['POSITION'], '<fff', 5126)
    index = primitive['indices']
    component = doc['accessors'][index]['componentType']
    indices = [n for n, in values(index, {5123:'<H',5125:'<I'}[component], component)]
    lines = [f'v {1000*x} {-1000*z} {1000*y}' for x,y,z in points]
    lines += [f'f {a+1} {b+1} {c+1}' for a,b,c in zip(indices[::3], indices[1::3], indices[2::3])]
    return '\n'.join(lines)

credits = {
    'female': 'Human Reference Atlas (HuBMAP), Visible Human Female (NLM), united-female v1.5, CC BY 4.0; adapted by Medora',
    'male': 'Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0; BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan; 3D Anatomy conversion; adapted by Medora under CC BY-SA 4.0'
}
with tempfile.TemporaryDirectory() as temp:
    for sex, items in catalog.items():
        archive = Path(temp) / f'{sex}.zip'
        with zipfile.ZipFile(archive, 'w') as output:
            for item in items:
                for part in item['parts']:
                    filename = f'{part}.obj'
                    if sex == 'female':
                        output.writestr(filename, female_obj(part))
                    else:
                        output.write(Path(sys.argv[2]) / filename, filename)
        (root / f'assets/reproductive-{sex}.glb').write_bytes(builder.build(items, archive, root, attribution=credits[sex]))
