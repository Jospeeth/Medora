#!/usr/bin/env python3
"""Screen the shipped 206-bone atlas against two projections of BodyParts3D skin."""
import argparse
from collections import Counter, defaultdict
from importlib import import_module
import json
from math import floor
from pathlib import Path
import struct
from zipfile import ZipFile

read_obj = import_module('build-skeleton-atlas').read_obj
ROOT = Path(__file__).resolve().parent.parent
CELL_MM = 20
MARGIN_MM = 2


def atlas_meshes(path, *, include_faces=False):
    """Read the packed, untransformed POSITION accessors emitted by the atlas builder."""
    data = path.read_bytes()
    magic, version, _, length, chunk = struct.unpack_from('<IIIII', data)
    if (magic, version, chunk) != (0x46546C67, 2, 0x4E4F534A):
        raise ValueError(f'Expected a GLB 2.0 atlas: {path}')
    document = json.loads(data[20:20 + length])
    for node in document['nodes']:
        primitive, = document['meshes'][node['mesh']]['primitives']
        accessor = document['accessors'][primitive['attributes']['POSITION']]
        view = document['bufferViews'][accessor['bufferView']]
        if accessor['componentType'] != 5126 or accessor['type'] != 'VEC3' or view.get('byteStride', 12) != 12:
            raise ValueError(f'Expected packed float32 positions: {node["name"]}')
        start = 28 + length + view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
        positions = struct.iter_unpack('<fff', memoryview(data)[start:start + 12 * accessor['count']])
        vertices = [tuple(axis * 1000 for axis in point) for point in positions]
        faces = None
        if include_faces:
            index = document['accessors'][primitive['indices']]
            index_view = document['bufferViews'][index['bufferView']]
            form = {5123: '<HHH', 5125: '<III'}[index['componentType']]
            offset = 28 + length + index_view.get('byteOffset', 0) + index.get('byteOffset', 0)
            end = offset + struct.calcsize(form) * (index['count'] // 3)
            faces = list(struct.iter_unpack(form, memoryview(data)[offset:end]))
        yield node['name'], (vertices, faces)


def atlas_positions(path):
    return ((name, vertices) for name, (vertices, _) in atlas_meshes(path))


def project_skin(vertices, faces, axes):
    projected = [tuple(point[axis] for axis in axes) for point in vertices]
    cells = defaultdict(list)
    for face in faces:
        a, b, c = (projected[index] for index in face)
        ux, uy, uz = (b[i] - a[i] for i in range(3))
        vx, vy, vz = (c[i] - a[i] for i in range(3))
        det = ux * vy - uy * vx
        if abs(det) < 1e-10:
            continue
        projected_face = (*a, vy / det, -vx / det, -uy / det, ux / det, uz, vz)
        x, y, _ = zip(a, b, c)
        for col in range(floor(min(x) / CELL_MM), floor(max(x) / CELL_MM) + 1):
            for row in range(floor(min(y) / CELL_MM), floor(max(y) / CELL_MM) + 1):
                cells[col, row].append(projected_face)
    return cells


def vertex_components(vertex_count, edges):
    parents = list(range(vertex_count))

    def root(vertex):
        while parents[vertex] != vertex:
            parents[vertex] = parents[parents[vertex]]
            vertex = parents[vertex]
        return vertex

    for a, b in edges:
        parents[root(a)] = root(b)
    return [root(vertex) for vertex in range(vertex_count)]


def classify(point, cells, axes):
    x, y, depth = [point[axis] for axis in axes]
    # Offset the ray slightly to avoid tracing directly along shared edges.
    x += 0.000137
    y += 0.000291
    hits = []
    for ax, ay, az, u_x, u_y, v_x, v_y, uz, vz in cells.get((floor(x / CELL_MM), floor(y / CELL_MM)), ()):
        dx, dy = x - ax, y - ay
        u = dx * u_x + dy * u_y
        v = dx * v_x + dy * v_y
        if u >= 0 and v >= 0 and u + v <= 1:
            hits.append(az + u * uz + v * vz)
    if not hits:
        return 'no intersection', None
    gap = max(min(hits) - depth, depth - max(hits))
    return ('outside depth', gap) if gap > MARGIN_MM else ('within envelope', None)


def audit(vertices, faces, catalog, meshes, *, detailed):
    for projection, axes in [('frontal', (0, 1, 2)), ('lateral', (2, 1, 0))]:
        print(f'\n{projection.capitalize()} projection')
        cells = project_skin(vertices, faces, axes)
        totals = defaultdict(Counter)
        for bone in catalog:
            bone_id = bone['id']
            points = meshes[bone_id]
            sampled = points[::max(1, len(points) // 100)]
            results = [classify(point, cells, axes) for point in sampled]
            counts = Counter(status for status, _ in results)
            totals[bone['region']].update(counts)
            if detailed and ('no intersection' in counts or 'outside depth' in counts or bone.get('anchor')):
                max_gap = max((gap for _, gap in results if gap is not None), default=0)
                print(f'{bone_id} {bone["en"]}: {counts["no intersection"]} no ray hit, '
                      f'{counts["outside depth"]} outside depth / {len(sampled)}, max gap {max_gap:.2f} mm')
        if detailed:
            for region, counts in sorted(totals.items()):
                print(f'{region}: {dict(counts)}')
        combined = sum(totals.values(), Counter())
        print(f'Total: {sum(combined.values())} samples, {dict(combined)}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path, help='BodyParts3D 4.0 PART-OF archive with FJ2810.obj')
    parser.add_argument('--compare-components', action='store_true', help='Also screen the two largest connected components individually')
    args = parser.parse_args()
    with ZipFile(args.archive) as archive:
        name, = (name for name in archive.namelist() if Path(name).name == 'FJ2810.obj')
        vertices, faces = read_obj(archive.read(name).decode('utf-8-sig').splitlines())
    edges = Counter(tuple(sorted(edge)) for a, b, c in faces for edge in ((a, b), (b, c), (c, a)))
    print(f'Skin: {len(vertices)} vertices, {len(faces)} faces, {sum(n == 1 for n in edges.values())} boundary edges')
    labels = vertex_components(len(vertices), edges)
    components = Counter(labels)
    largest = components.most_common(2)
    print(f'Skin: {len(components)} connected components, largest vertex counts {[size for _, size in largest]}')

    catalog = json.loads((ROOT / 'src/content/skeleton-atlas.json').read_text())
    atlas = dict(atlas_positions(ROOT / 'assets/skeleton-atlas.glb'))
    supplement = dict(atlas_positions(ROOT / 'assets/skeleton-supplement.glb'))
    expected_atlas = {bone['id'] for bone in catalog if not bone.get('anchor')}
    expected_supplement = {bone['id'] for bone in catalog if bone.get('anchor')}
    if atlas.keys() != expected_atlas or supplement.keys() != expected_supplement:
        raise ValueError('Bone IDs in the shipped meshes differ from the atlas catalog')
    meshes = atlas | supplement
    print(f'Atlas: {len(atlas)} primary bones, {len(supplement)} supplemental bones, {MARGIN_MM} mm tolerance')
    audit(vertices, faces, catalog, meshes, detailed=True)
    if args.compare_components:
        for component, size in largest:
            shell = [face for face in faces if labels[face[0]] == component]
            print(f'\nComponent: {size} vertices, {len(shell)} faces')
            audit(vertices, shell, catalog, meshes, detailed=False)


if __name__ == '__main__':
    main()
