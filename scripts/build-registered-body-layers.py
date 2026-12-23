#!/usr/bin/env python3
"""Extract three co-registered surfaces from HRA Visible Human Male, united v1.5."""
import argparse
from importlib import import_module
import json
from pathlib import Path
import struct
from tempfile import TemporaryDirectory
from zipfile import ZipFile

builder = import_module('build-skeleton-atlas')
NODES = {'VH_M_skin': 'body-skin', 'VH_M_sacrum': 'FMA16202', 'VH_M_coccyx': 'FMA20229'}
CREDIT = ('Human Reference Atlas (HuBMAP), Visible Human Male (National Library of Medicine), '
          'Male-united set v1.5, CC BY 4.0; three surfaces extracted by Medora')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('united_glb', type=Path)
    parser.add_argument('output_glb', type=Path)
    args = parser.parse_args()
    with args.united_glb.open('rb') as source, TemporaryDirectory() as directory:
        magic, version, _, size, chunk = struct.unpack('<5I', source.read(20))
        if (magic, version, chunk) != (0x46546C67, 2, 0x4E4F534A):
            raise ValueError('Expected the HRA united GLB 2.0')
        doc = json.loads(source.read(size))
        nodes = doc['nodes']
        parents = {child: index for index, node in enumerate(nodes) for child in node.get('children', [])}

        def read(index, form):
            accessor = doc['accessors'][index]
            view = doc['bufferViews'][accessor['bufferView']]
            stride = struct.calcsize(form)
            if view.get('byteStride', stride) != stride or view.get('buffer', 0) != 0:
                raise ValueError('Unexpected accessor layout')
            offset = 28 + size + view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
            source.seek(offset)
            return struct.iter_unpack(form, source.read(accessor['count'] * stride))

        archive = Path(directory) / 'layers.zip'
        catalog = []
        with ZipFile(archive, 'w') as meshes:
            for name, key in NODES.items():
                index, = (i for i, node in enumerate(nodes) if node.get('name') == name)
                node = nodes[index]
                if node['extras']['source_spatial_entity'] != '#VHMaleOrgans':
                    raise ValueError(f'Unexpected specimen for {name}')
                ancestor = index
                while ancestor is not None:
                    if any(field in nodes[ancestor] for field in ('matrix', 'translation', 'rotation', 'scale')):
                        raise ValueError(f'Unexpected transform for {name}')
                    ancestor = parents.get(ancestor)
                primitive, = doc['meshes'][node['mesh']]['primitives']
                positions = read(primitive['attributes']['POSITION'], '<fff')
                lines = [f'v {1000*x} {-1000*z} {1000*y}' for x, y, z in positions]
                accessor = doc['accessors'][primitive['indices']]
                indices = iter(read(primitive['indices'], {5123: '<H', 5125: '<I'}[accessor['componentType']]))
                lines.extend(f'f {a+1} {b+1} {c+1}' for (a,), (b,), (c,) in zip(indices, indices, indices))
                meshes.writestr(f'{name}.obj', '\n'.join(lines))
                catalog.append({'id': key, 'parts': [name]})
        args.output_glb.write_bytes(builder.build(catalog, archive, Path(directory), attribution=CREDIT))


if __name__ == '__main__':
    main()
