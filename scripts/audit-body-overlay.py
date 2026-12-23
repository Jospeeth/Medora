#!/usr/bin/env python3
"""Test a single rigid or uniformly scaled registration without changing the bundled atlas."""
import argparse
from collections import Counter, defaultdict
from importlib import import_module
import json
from math import atan2, cos, dist, sin, sqrt
from pathlib import Path
import struct

registration = import_module('audit-skin-registration')
surface_check = import_module('check-registered-body-layers')

# Bounds centers are reproducible geometric proxies, not anatomical landmarks.
FIT = {
    'FMA16202': 'sacrum', 'FMA13076': 'lumbar_vertebra_5', 'FMA13072': 'lumbar_vertebra_1',
    'FMA10081': 'thoracic_vertebra_12', 'FMA9945': 'thoracic_vertebra_6', 'FMA9165': 'thoracic_vertebra_1',
    'FMA24475': 'femur_L', 'FMA24474': 'femur_R',
}
CHECK = {
    'FMA52749': 'hyoid', 'FMA12521': 'cervical_vertebra_3', 'FMA12525': 'cervical_vertebra_7',
    'FMA10014': 'thoracic_vertebra_9', 'FMA13074': 'lumbar_vertebra_3', 'FMA20229': 'coccyx',
    'FMA24478': 'tibia_L', 'FMA24477': 'tibia_R', 'FMA24481': 'fibula_L', 'FMA24480': 'fibula_R',
    'FMA24487': 'patella_L', 'FMA24486': 'patella_R',
}


def mean(points):
    return tuple(sum(axis) / len(axis) for axis in zip(*points))


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def subtract(a, b):
    return tuple(x - y for x, y in zip(a, b))


def center(bounds):
    return tuple((low + high) / 2 for low, high in bounds)


def source_centers(path, names=None):
    # Only the complete GLB JSON chunk is needed to read source accessor bounds.
    with path.open('rb') as source:
        magic, version, _, length, chunk = struct.unpack('<5I', source.read(20))
        if (magic, version, chunk) != (0x46546C67, 2, 0x4E4F534A):
            raise ValueError('Expected the HRA united GLB 2.0')
        model = json.loads(source.read(length))
    nodes = model['nodes']
    parents = {child: i for i, node in enumerate(nodes) for child in node.get('children', [])}
    named = {node['name']: i for i, node in enumerate(nodes)}
    result = {}
    for key in ((FIT | CHECK).values() if names is None else names):
        index = named[f'VH_M_{key}']
        node = nodes[index]
        if node['extras']['source_spatial_entity'] != '#VHMaleOrgans':
            raise ValueError(f'Unexpected specimen: {key}')
        ancestor = index
        while ancestor is not None:
            if any(field in nodes[ancestor] for field in ('matrix', 'rotation', 'translation', 'scale')):
                raise ValueError(f'Unexpected source transform: {key}')
            ancestor = parents.get(ancestor)
        primitive, = model['meshes'][node['mesh']]['primitives']
        position = model['accessors'][primitive['attributes']['POSITION']]
        result[key] = tuple(value * 1000 for value in center(zip(position['min'], position['max'])))
    return result


def principal_eigenvector(matrix):
    # Jacobi diagonalization for the small symmetric Horn matrix.
    values = [list(row) for row in matrix]
    axes = [[float(i == j) for j in range(4)] for i in range(4)]
    pairs = [(i, j) for i in range(4) for j in range(i + 1, 4)]
    tolerance = 1e-13 * max(abs(value) for row in values for value in row)
    for _ in range(100):
        p, q = max(pairs, key=lambda pair: abs(values[pair[0]][pair[1]]))
        cross = values[p][q]
        if abs(cross) <= tolerance:
            best = max(range(4), key=lambda i: values[i][i])
            return tuple(row[best] for row in axes)
        a, b = values[p][p], values[q][q]
        angle = 0.5 * atan2(2 * cross, b - a)
        c, s = cos(angle), sin(angle)
        values[p][p] = c*c*a - 2*c*s*cross + s*s*b
        values[q][q] = s*s*a + 2*c*s*cross + c*c*b
        values[p][q] = values[q][p] = 0.
        for i in range(4):
            if i not in (p, q):
                left, right = values[i][p], values[i][q]
                values[i][p] = values[p][i] = c*left - s*right
                values[i][q] = values[q][i] = s*left + c*right
            left, right = axes[i][p], axes[i][q]
            axes[i][p], axes[i][q] = c*left - s*right, s*left + c*right
    raise ValueError('Rotation estimate did not converge')


def fit(source, target, *, uniform_scale):
    # Horn's quaternion form gives a proper rotation (no reflection).
    source_center, target_center = mean(source), mean(target)
    local_source = [subtract(point, source_center) for point in source]
    local_target = [subtract(point, target_center) for point in target]
    rows = [[sum(p[i] * q[j] for p, q in zip(local_source, local_target))
             for j in range(3)] for i in range(3)]
    (xx, xy, xz), (yx, yy, yz), (zx, zy, zz) = rows
    matrix = (
        (xx + yy + zz, yz - zy, zx - xz, xy - yx),
        (yz - zy, xx - yy - zz, xy + yx, zx + xz),
        (zx - xz, xy + yx, yy - xx - zz, yz + zy),
        (xy - yx, zx + xz, yz + zy, zz - xx - yy),
    )
    w, x, y, z = principal_eigenvector(matrix)
    rotation = (
        (1 - 2*(y*y + z*z), 2*(x*y - w*z), 2*(x*z + w*y)),
        (2*(x*y + w*z), 1 - 2*(x*x + z*z), 2*(y*z - w*x)),
        (2*(x*z - w*y), 2*(y*z + w*x), 1 - 2*(x*x + y*y)),
    )
    scale = 1.
    if uniform_scale:
        scale = (sum(dot(tuple(dot(row, p) for row in rotation), q) for p, q in zip(local_source, local_target))
                 / sum(dot(p, p) for p in local_source))

    def transform(point):
        relative = subtract(point, source_center)
        return tuple(target_center[i] + scale * dot(row, relative) for i, row in enumerate(rotation))

    return transform, scale


def report_errors(label, mapping, source, atlas, transform):
    errors = {name: dist(transform(source[name]), atlas[key]) for key, name in mapping.items()}
    rms = sqrt(sum(error ** 2 for error in errors.values()) / len(errors))
    print(f'{label}: RMS {rms:.2f} mm; max {max(errors.values()):.2f} mm')
    if label == 'Held-out':
        print('  ' + ', '.join(f'{name}: {error:.2f}' for name, error in errors.items()))


def screen(skin, atlas, by_id):
    for label, axes in [('frontal', (0, 1, 2)), ('lateral', (2, 1, 0))]:
        envelope = registration.project_skin(*skin, axes)
        total = Counter()
        flagged = Counter()
        checked = 0
        for bone, (vertices, _) in atlas.items():
            samples = vertices[::max(1, len(vertices) // 100)]
            counts = Counter(registration.classify(point, envelope, axes)[0] for point in samples)
            checked += len(samples)
            total.update(counts)
            if counts['outside depth'] or counts['no intersection']:
                flagged[by_id[bone]['region']] += 1
        print(f'{label}: {checked} sampled vertices across {len(atlas)} bones; {dict(total)}; '
              f'flagged bones by region {dict(flagged)}')


def first_crossings(skin, atlas, by_id):
    # Index complete skin triangles and test both sets of edges. Stop only per bone.
    bins = defaultdict(list)
    surface = []
    for triangle in surface_check.triangles(skin):
        box = surface_check.bounds(triangle)
        for cell in surface_check.cells(box):
            bins[cell].append(len(surface))
        surface.append((triangle, box))
    affected = Counter()
    examples = {}
    for key, mesh in atlas.items():
        found = False
        for triangle in surface_check.triangles(mesh):
            box = surface_check.bounds(triangle)
            candidates = {index for cell in surface_check.cells(box) for index in bins.get(cell, ())}
            for index in candidates:
                other, other_box = surface[index]
                if surface_check.overlaps(box, other_box) and (
                    any(surface_check.segment_hits_triangle(a, b, other) for a, b in surface_check.edges(triangle))
                    or any(surface_check.segment_hits_triangle(a, b, triangle) for a, b in surface_check.edges(other))
                ):
                    found = True
                    break
            if found:
                break
        if found:
            bone = by_id[key]
            affected[bone['region']] += 1
            examples.setdefault(bone['region'], bone['en'])
    print(f'Detected triangle crossings or contacts in {sum(affected.values())} bones: {dict(affected)}')
    print(f'Examples: {examples}')


def stl_bounds_center(path):
    data = path.read_bytes()
    count = struct.unpack_from('<I', data, 80)[0]
    if count == 0 or len(data) != 84 + 50 * count:
        raise ValueError(f'Expected binary STL: {path}')
    low, high = [float('inf')] * 3, [-float('inf')] * 3
    for triangle in struct.iter_unpack('<12fH', memoryview(data)[84:]):
        for start in (3, 6, 9):
            for axis, value in enumerate(triangle[start:start + 3]):
                low[axis] = min(low[axis], value)
                high[axis] = max(high[axis], value)
    return center(zip(low, high))


def compare_bonehub(directory, hra):
    names = {
        'VERTEBRA_T1': 'thoracic_vertebra_1', 'VERTEBRA_T12': 'thoracic_vertebra_12',
        'VERTEBRA_L1': 'lumbar_vertebra_1', 'FEMUR_LEFT': 'femur_L', 'FEMUR_RIGHT': 'femur_R',
        'TIBIA_LEFT': 'tibia_L', 'TIBIA_RIGHT': 'tibia_R',
    }
    centers = {key: stl_bounds_center(directory / f'{key}.stl') for key in names}
    samples = {key: name for key, name in names.items() if not key.startswith('TIBIA')}
    checks = {key: name for key, name in names.items() if key.startswith('TIBIA')}
    for label, a, b in [('T1 to L1', 'VERTEBRA_T1', 'VERTEBRA_L1'),
                        ('left to right tibia', 'TIBIA_LEFT', 'TIBIA_RIGHT')]:
        source_distance = dist(centers[a], centers[b])
        target_distance = dist(hra[names[a]], hra[names[b]])
        print(f'{label}: BoneHub {source_distance:.2f} mm, HRA {target_distance:.2f} mm, '
              f'ratio {target_distance/source_distance:.6f}')
    for scaled in (False, True):
        transform, scale = fit([centers[key] for key in samples], [hra[name] for name in samples.values()],
                               uniform_scale=scaled)
        print(f'\n{"Similarity" if scaled else "Rigid"} BoneHub to HRA, scale {scale:.6f}')
        for label, group in [('Fit', samples), ('Held-out', checks)]:
            errors = {key: dist(transform(centers[key]), hra[name]) for key, name in group.items()}
            rms = sqrt(sum(error ** 2 for error in errors.values()) / len(errors))
            print(f'{label}: RMS {rms:.2f} mm; ' + ', '.join(f'{key}: {error:.2f}' for key, error in errors.items()))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('hra_glb', type=Path, help='HRA unified male v1.5 GLB or its complete JSON chunk')
    parser.add_argument('--bonehub-stl', type=Path, help='Compare a directory of seven BoneHub male STL samples')
    args = parser.parse_args()
    source = source_centers(args.hra_glb)
    if args.bonehub_stl:
        compare_bonehub(args.bonehub_stl, source)
        return
    atlas = {}
    for name in ('skeleton-atlas.glb', 'skeleton-supplement.glb'):
        atlas.update(registration.atlas_meshes(registration.ROOT / 'assets' / name, include_faces=True))
    catalog = json.loads((registration.ROOT / 'src/content/skeleton-atlas.json').read_text())
    by_id = {bone['id']: bone for bone in catalog}
    if atlas.keys() != by_id.keys() or len(atlas) != 206:
        raise ValueError('Expected all 206 catalogued bones')
    atlas_centers = {key: center(surface_check.bounds(atlas[key][0])) for key in FIT | CHECK}
    for label, a, b in [('sacrum to T1', 'FMA16202', 'FMA9165'),
                        ('left to right tibia', 'FMA24478', 'FMA24477')]:
        source_distance = dist(source[(FIT | CHECK)[a]], source[(FIT | CHECK)[b]])
        atlas_distance = dist(atlas_centers[a], atlas_centers[b])
        print(f'{label}: HRA {source_distance:.2f} mm, atlas {atlas_distance:.2f} mm, '
              f'required uniform scale {atlas_distance/source_distance:.6f}')
    body = dict(registration.atlas_meshes(registration.ROOT / 'assets/registered-body-layers.glb', include_faces=True))
    vertices, faces = body['body-skin']
    for scaled in (False, True):
        transform, scale = fit([source[name] for name in FIT.values()], [atlas_centers[key] for key in FIT],
                               uniform_scale=scaled)
        print(f'\n{"Similarity" if scaled else "Rigid"} registration, scale {scale:.6f}')
        report_errors('Fit', FIT, source, atlas_centers, transform)
        report_errors('Held-out', CHECK, source, atlas_centers, transform)
        skin = [transform(point) for point in vertices], faces
        screen(skin, atlas, by_id)
        first_crossings(skin, atlas, by_id)


if __name__ == '__main__':
    main()
