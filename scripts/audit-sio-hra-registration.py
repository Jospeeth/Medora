#!/usr/bin/env python3
"""Test regional SIO-to-HRA registrations using public, same-donor torso labels."""
import argparse
import json
from importlib import import_module
from math import dist, sqrt
from pathlib import Path
import re
import struct
from zipfile import ZipFile

overlay = import_module('audit-body-overlay')
LABELS = {
    **{6514 + i: f'thoracic_vertebra_{1 + i}' for i in range(11)},
    6554: 'thoracic_vertebra_12',
    **{6555 + i: f'lumbar_vertebra_{1 + i}' for i in range(5)},
    6560: 'sacrum', 6561: 'coccyx',
}
REGIONS = {
    'upper thorax': (
        ('thoracic_vertebra_1', 'thoracic_vertebra_3', 'thoracic_vertebra_5'),
        ('thoracic_vertebra_2', 'thoracic_vertebra_4', 'thoracic_vertebra_6'),
    ),
    'lower thorax': (
        ('thoracic_vertebra_7', 'thoracic_vertebra_9', 'thoracic_vertebra_11'),
        ('thoracic_vertebra_8', 'thoracic_vertebra_10', 'thoracic_vertebra_12'),
    ),
    'lumbar and sacral': (
        ('lumbar_vertebra_1', 'lumbar_vertebra_3', 'lumbar_vertebra_5', 'sacrum'),
        ('lumbar_vertebra_2', 'lumbar_vertebra_4', 'coccyx'),
    ),
}


def label_pixels(data):
    # The published SIO label TIFFs use one uncompressed big-endian 16-bit strip.
    if data[:4] != b'MM\0*':
        raise ValueError('Expected big-endian TIFF')
    offset, = struct.unpack_from('>I', data, 4)
    count, = struct.unpack_from('>H', data, offset)
    tags = {tag: (kind, amount, value) for tag, kind, amount, value in
            (struct.unpack_from('>HHII', data, offset + 2 + i * 12) for i in range(count))}

    def scalar(tag, default=None):
        if tag not in tags and default is not None:
            return default
        kind, amount, value = tags[tag]
        if amount != 1 or kind not in (3, 4):
            raise ValueError(f'Unexpected TIFF format for tag {tag}')
        return value >> 16 if kind == 3 else value

    width, height = scalar(256), scalar(257)
    start, size = scalar(273), scalar(279)
    if (width, height, scalar(258), scalar(259, 1), scalar(277)) != (573, 330, 16, 1, 1):
        raise ValueError('Unexpected SIO label TIFF layout')
    if size != width * height * 2 or len(data) < start + size:
        raise ValueError('Invalid SIO strip length')
    return width, data[start:start + size]


def add_point(bounds, point):
    low, high = bounds
    for axis, value in enumerate(point):
        low[axis] = min(low[axis], value)
        high[axis] = max(high[axis], value)


def empty_bounds():
    return [[float('inf')] * 3, [-float('inf')] * 3]


def torso_bounds(archive, depths=None):
    bounds = {label: (empty_bounds(), empty_bounds()) for label in LABELS}
    patterns = {label: struct.pack('>H', label) for label in LABELS}
    with ZipFile(archive) as source:
        entries = [(int(match[1]), name) for name in source.namelist()
                   if (match := re.fullmatch(r'VOXEL-MAN_segmented-internal-organs/labels/labels(\d+)\.tif', name))]
        if sorted(index for index, _ in entries) != list(range(1256, 2030)):
            raise ValueError('Expected all 774 consecutive SIO label slices')
        for axial, name in entries:
            width, pixels = label_pixels(source.read(name))
            for label, pattern in patterns.items():
                offset = pixels.find(pattern)
                while offset >= 0:
                    if offset % 2 == 0:
                        row, column = divmod(offset // 2, width)
                        # SIO columns increase toward the left femur, rows toward the sternum.
                        # Slice numbers increase toward the feet.
                        point = (column, -axial, row)
                        if depths is None:
                            add_point(bounds[label][0], point)
                        else:
                            posterior, anterior = depths[label]
                            if point[2] <= posterior + 2:
                                add_point(bounds[label][0], point)
                            if point[2] >= anterior - 2:
                                add_point(bounds[label][1], point)
                    offset = pixels.find(pattern, offset + 1)
    selected = {label: pairs if depths is not None else pairs[:1] for label, pairs in bounds.items()}
    if any(low[0] == float('inf') for pairs in selected.values() for low, _ in pairs):
        raise ValueError('A required SIO anatomical label was missing')
    return selected


def hra_profiles(path, names):
    with path.open('rb') as file:
        header = file.read(20)
        magic, version, _, length, kind = struct.unpack('<5I', header)
        if (magic, version, kind) != (0x46546C67, 2, 0x4E4F534A):
            raise ValueError('Expected HRA GLB 2.0')
        model = json.loads(file.read(length))
        nodes = {node['name']: node for node in model['nodes']}
        result = {}
        for name in names:
            node = nodes[f'VH_M_{name}']
            primitive, = model['meshes'][node['mesh']]['primitives']
            position = model['accessors'][primitive['attributes']['POSITION']]
            view = model['bufferViews'][position['bufferView']]
            if (position['componentType'], position['type'], view.get('byteStride', 12)) != (5126, 'VEC3', 12):
                raise ValueError(f'Unexpected positions in {name}')
            file.seek(28 + length + view.get('byteOffset', 0) + position.get('byteOffset', 0))
            vertices = [tuple(value * 1000 for value in point) for point in
                        struct.iter_unpack('<fff', file.read(12 * position['count']))]
            posterior = min(p[2] for p in vertices)
            anterior = max(p[2] for p in vertices)
            if anterior <= posterior:
                raise ValueError(f'Missing or invalid mesh bytes for {name}')
            groups = ([p for p in vertices if p[2] <= posterior + 2],
                      [p for p in vertices if p[2] >= anterior - 2])
            result[name] = tuple(overlay.center((min(axis), max(axis)) for axis in zip(*group))
                                 for group in groups)
        return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sio_zip', type=Path)
    parser.add_argument('hra_glb', type=Path)
    parser.add_argument('--profiles', action='store_true', help='Fit separate anterior and posterior bone surface references')
    args = parser.parse_args()
    bounds = torso_bounds(args.sio_zip)
    centers = overlay.source_centers(args.hra_glb, LABELS.values())
    if args.profiles:
        depths = {label: (pairs[0][0][2], pairs[0][1][2]) for label, pairs in bounds.items()}
        bounds = torso_bounds(args.sio_zip, depths)
    source = {LABELS[label]: tuple(overlay.center(zip(low, high)) for low, high in pairs)
              for label, pairs in bounds.items()}
    target = hra_profiles(args.hra_glb, source) if args.profiles else {key: (value,) for key, value in centers.items()}
    transforms = []
    for region, (used, reserved) in REGIONS.items():
        transform, _ = overlay.fit([p for key in used for p in source[key]], [p for key in used for p in target[key]], uniform_scale=False)
        transforms.append(transform)
        for label, keys in [('fit', used), ('held-out', reserved)]:
            errors = {key + (f'/{side}' if args.profiles else ''): dist(transform(a), b)
                      for key in keys for side, (a, b) in zip(('posterior', 'anterior'), zip(source[key], target[key]))}
            rms = sqrt(sum(error ** 2 for error in errors.values()) / len(errors))
            details = ', '.join(f'{key} {value:.2f}' for key, value in errors.items())
            print(f'{region}, {label}: RMS {rms:.2f} mm ({details})')
    for key, first, second in [('thoracic_vertebra_6', 0, 1), ('thoracic_vertebra_12', 1, 2)]:
        gap = max(dist(transforms[first](p), transforms[second](p)) for p in source[key])
        print(f'{key}: adjacent transforms disagree by {gap:.2f} mm')


if __name__ == '__main__':
    main()
