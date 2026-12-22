#!/usr/bin/env python3
"""Bundle the attributed BodyParts3D meshes listed in the atlas, with one node per bone."""
import argparse
import json
import math
import struct
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def read_obj(lines):
    vertices = []
    faces = []
    for line in lines:
        fields = line.split()
        if not fields:
            continue
        if fields[0] == 'v':
            x, y, z = map(float, fields[1:4])
            vertices.append((x, z, -y))
        elif fields[0] == 'f':
            face = [int(field.split('/')[0]) for field in fields[1:]]
            indices = [value - 1 if value > 0 else len(vertices) + value for value in face]
            faces.extend((indices[0], indices[i], indices[i + 1]) for i in range(1, len(indices) - 1))
    if not vertices or not faces:
        raise ValueError('Empty mesh')
    return vertices, faces

def smooth_normals(vertices, faces):
    total = [[0.0, 0.0, 0.0] for _ in vertices]
    for a, b, c in faces:
        u = [vertices[b][i] - vertices[a][i] for i in range(3)]
        v = [vertices[c][i] - vertices[a][i] for i in range(3)]
        normal = [u[1]*v[2] - u[2]*v[1], u[2]*v[0] - u[0]*v[2], u[0]*v[1] - u[1]*v[0]]
        for index in (a, b, c):
            for i in range(3):
                total[index][i] += normal[i]
    return [[value / (math.hypot(*normal) or 1) for value in normal] for normal in total]

def bounds_center(vertices):
    return [(min(axis) + max(axis)) / 2 for axis in zip(*vertices)]

def distal_sacrum(vertices):
    low_y = min(point[1] for point in vertices)
    crown = [point for point in vertices if point[1] <= low_y + 4]
    x, _, z = bounds_center(crown)
    return [x, low_y, z]

def build(catalog, archive, extras, supplemental=False, attribution=None):
    binary = bytearray()
    doc = {'asset': {'version': '2.0', 'copyright':
        'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International'},
        'scene': 0, 'scenes': [{'nodes': []}], 'nodes': [], 'meshes': [], 'accessors': [],
        'bufferViews': [], 'buffers': [], 'materials': [{'pbrMetallicRoughness': {
            'baseColorFactor': [0.79, 0.69, 0.53, 1], 'metallicFactor': 0, 'roughnessFactor': 0.85}}]}

    if supplemental:
        doc['asset']['copyright'] = (
            'Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0; '
            'BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan')

    if attribution:
        doc['asset']['copyright'] = attribution

    def accessor(rows, components, form, component_type, target):
        binary.extend(b'\0' * (-len(binary) % 4))
        offset = len(binary)
        for values in rows:
            binary.extend(struct.pack('<' + form * components, *values))
        doc['bufferViews'].append({'buffer': 0, 'byteOffset': offset, 'byteLength': len(binary) - offset, 'target': target})
        index = len(doc['accessors'])
        spec = {'bufferView': len(doc['bufferViews']) - 1, 'componentType': component_type,
                'count': len(rows), 'type': 'VEC3' if components == 3 else 'SCALAR'}
        if target == 34962 and index % 3 == 0:
            spec.update(min=list(map(min, zip(*rows))), max=list(map(max, zip(*rows))))
        doc['accessors'].append(spec)
        return index

    with zipfile.ZipFile(archive) as source:
        filenames = {Path(name).stem: name for name in source.namelist() if name.lower().endswith('.obj')}
        atlas_by_name = {bone['en']: bone for bone in catalog} if supplemental else {}

        def read_part(name):
            return read_obj(source.read(filenames[name]).decode('utf-8-sig').splitlines())

        for bone in catalog:
            if bool(bone.get('anchor')) != supplemental:
                continue
            vertices, faces = [], []
            for part in bone['parts']:
                if supplemental:
                    new_vertices, new_faces = read_obj((extras / f'{part}.obj').read_text().splitlines())
                    anchor = bone['anchor']
                    reference, _ = read_obj((extras / f'{anchor}.obj').read_text().splitlines())
                    anchor_name = {'Sacrum': 'Sacrum', 'Temporal bone.l': 'Left temporal bone',
                                   'Temporal bone.r': 'Right temporal bone'}[anchor]
                    original = [vertex for name in atlas_by_name[anchor_name]['parts'] for vertex in read_part(name)[0]]
                    landmark = distal_sacrum if anchor == 'Sacrum' else bounds_center
                    delta = [a - b for a, b in zip(landmark(original), landmark(reference))]
                    new_vertices = [tuple(value + delta[i] for i, value in enumerate(point)) for point in new_vertices]
                else:
                    new_vertices, new_faces = read_part(part)
                faces.extend(tuple(i + len(vertices) for i in triangle) for triangle in new_faces)
                vertices.extend(new_vertices)
            # Move millimetres into metres without losing anatomical registration.
            vertices = [tuple(value / 1000 for value in point) for point in vertices]
            normals = smooth_normals(vertices, faces)
            attributes = {'POSITION': accessor(vertices, 3, 'f', 5126, 34962),
                          'NORMAL': accessor(normals, 3, 'f', 5126, 34962)}
            wide = len(vertices) > 65535
            triangles = accessor([(i,) for face in faces for i in face], 1, 'I' if wide else 'H',
                                 5125 if wide else 5123, 34963)
            index = len(doc['nodes'])
            doc['nodes'].append({'name': bone['id'], 'mesh': index})
            doc['scenes'][0]['nodes'].append(index)
            doc['meshes'].append({'primitives': [{'attributes': attributes, 'indices': triangles, 'material': 0}]})
    binary.extend(b'\0' * (-len(binary) % 4))
    doc['buffers'].append({'byteLength': len(binary)})
    header = json.dumps(doc, separators=(',', ':')).encode('ascii')
    header += b' ' * (-len(header) % 4)
    return (struct.pack('<III', 0x46546C67, 2, 28 + len(header) + len(binary))
            + struct.pack('<II', len(header), 0x4E4F534A) + header
            + struct.pack('<II', len(binary), 0x004E4942) + binary)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path, help='Official partof_BP3D_4.0_obj_99.zip')
    parser.add_argument('--extras', type=Path, default=Path('.'), help='Directory for source OBJs absent from the archive')
    args = parser.parse_args()
    bones = json.loads((ROOT / 'src/content/skeleton-atlas.json').read_text())
    (ROOT / 'assets/skeleton-atlas.glb').write_bytes(build(bones, args.archive, args.extras))
    (ROOT / 'assets/skeleton-supplement.glb').write_bytes(build(bones, args.archive, args.extras, supplemental=True))
