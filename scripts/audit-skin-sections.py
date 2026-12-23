#!/usr/bin/env python3
"""Render exact mesh sections through target bones and the candidate external skin."""
import argparse
from collections import Counter
from importlib import import_module
from math import acos, degrees, dist, hypot, sqrt
from pathlib import Path
from zipfile import ZipFile

registration = import_module('audit-skin-registration')
distal_sacrum = import_module('build-skeleton-atlas').distal_sacrum
SKIN = '#116878'
BONE = '#a76d33'
TARGET = '#a32e3e'


def section(mesh, axis, level):
    vertices, faces = mesh
    for face in faces:
        triangle = [vertices[i] for i in face]
        hits = []
        for a, b in zip(triangle, triangle[1:] + triangle[:1]):
            if (a[axis] <= level) == (b[axis] <= level):
                continue
            fraction = (level - a[axis]) / (b[axis] - a[axis])
            hits.append(tuple(p + fraction * (q - p) for p, q in zip(a, b)))
        if len(hits) == 2 and hits[0] != hits[1]:
            yield hits


def crossing(a, b, c, d):
    def side(p, q, r):
        return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])

    # Count strict crossings; touching vertices and coincident segments are excluded.
    a_side, b_side = side(c, d, a), side(c, d, b)
    if side(a, b, c) * side(a, b, d) >= 0 or a_side * b_side >= 0:
        return None
    fraction = a_side / (a_side - b_side)
    return tuple(p + fraction * (q - p) for p, q in zip(a, b))


def planar_section(mesh, axis, level):
    horizontal, vertical = (0, 2) if axis == 1 else (2, 1)
    return [tuple((p[horizontal], p[vertical]) for p in segment) for segment in section(mesh, axis, level)]


def draw_section(skin, meshes, target, neighbors, axis, level, title, marker, top):
    horizontal, vertical = (0, 2) if axis == 1 else (2, 1)
    primary = planar_section(meshes[target], axis, level)
    context = [segment for bone in neighbors for segment in planar_section(meshes[bone], axis, level)]
    surface = planar_section(skin, axis, level)
    crossings = [point for bone in primary for edge in surface if (point := crossing(*bone, *edge))]
    print(f'{title}: {axis=} {level=:.3f} mm, target segments {len(primary)}, strict skin crossings {len(crossings)}')
    if not primary:
        raise ValueError(f'Section missed the target bone: {title}')

    points = [p for segment in primary for p in segment]
    xmin, xmax = min(p[0] for p in points) - 34, max(p[0] for p in points) + 34
    ymin, ymax = min(p[1] for p in points) - 32, max(p[1] for p in points) + 32
    scale = min(708 / (xmax - xmin), 330 / (ymax - ymin))
    axis_name = 'Y' if axis == 1 else 'X'
    description = f'{axis_name} = {level:.2f} mm  ·  Cruces piel–hueso objetivo: {len(crossings)}'
    label = 'X lateral / Z anteroposterior' if axis == 1 else 'Z anteroposterior / Y craneocaudal'
    svg = [f'<text x="30" y="{top+24}" class="title">{title}</text>',
           f'<text x="30" y="{top+45}">{description}</text>',
           f'<svg x="30" y="{top+56}" width="708" height="330" viewBox="0 0 708 330">',
           '<rect width="708" height="330" rx="6" fill="#f4f7f9"/>']

    def pixel(point):
        return (354 + (point[0] - (xmin + xmax) / 2) * scale,
                165 - (point[1] - (ymin + ymax) / 2) * scale)

    for segments, color, width in ((surface, SKIN, 1.4), (context, BONE, 1), (primary, TARGET, 1.6)):
        path = []
        for a, b in segments:
            x1, y1 = pixel(a)
            x2, y2 = pixel(b)
            path.append(f'M{x1:.2f},{y1:.2f}L{x2:.2f},{y2:.2f}')
        svg.append(f'<path d="{" ".join(path)}" fill="none" stroke="{color}" stroke-width="{width}"/>')
    if marker:
        x, y = pixel((marker[horizontal], marker[vertical]))
        svg.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="4" fill="{TARGET}" stroke="white"/>')
    for point in crossings:
        x, y = pixel(point)
        svg.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="4" fill="white" stroke="{TARGET}" stroke-width="2"/>')
    svg.extend([f'<path d="M560,309h{10*scale:.2f}" stroke="#222"/>', '<text x="560" y="301">10 mm</text>',
                '</svg>', f'<text x="30" y="{top+408}">{label}</text>'])
    return svg


def audit_coccyx_registration(meshes, source_sacrum, source_coccyx):
    atlas_sacrum, _ = meshes['FMA16202']
    atlas_coccyx, _ = meshes['FMA20229']
    if len(source_coccyx) != len(atlas_coccyx):
        raise ValueError('Source and bundled coccyx vertex counts differ')
    translation = [a - b for a, b in zip(distal_sacrum(atlas_sacrum), distal_sacrum(source_sacrum))]
    residual = max(abs(a + offset - b) for original, bundled in zip(source_coccyx, atlas_coccyx)
                   for a, b, offset in zip(original, bundled, translation))

    def vertical_gap(sacrum, coccyx):
        return min(point[1] for point in sacrum) - max(point[1] for point in coccyx)

    print('Coccyx registration from source sacrum (X, Y, Z, mm): '
          + ', '.join(f'{offset:.6f}' for offset in translation))
    print(f'Maximum absolute coordinate residual: {residual:.6f} mm across {len(atlas_coccyx)} vertices')
    print(f'Vertical bounds gap: source {vertical_gap(source_sacrum, source_coccyx):.6f} mm, '
          f'atlas {vertical_gap(atlas_sacrum, atlas_coccyx):.6f} mm')


def subtract(a, b):
    return tuple(x - y for x, y in zip(a, b))


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def unit(vector):
    length = hypot(*vector)
    return tuple(value / length for value in vector)


def sacral_reference(mesh, fraction):
    vertices, _ = mesh
    ymin = min(point[1] for point in vertices)
    ymax = max(point[1] for point in vertices)
    cut = list(section(mesh, 1, ymin + fraction * (ymax - ymin)))
    lengths = [dist(a, b) for a, b in cut]
    center = tuple(sum((a[i] + b[i]) * length / 2 for (a, b), length in zip(cut, lengths)) / sum(lengths)
                   for i in range(3))
    points = [point for edge in cut for point in edge]
    left = min(points, key=lambda point: point[0])
    right = max(points, key=lambda point: point[0])
    return center, left, right


def sacral_frame(mesh, lower, upper):
    below, _, _ = sacral_reference(mesh, lower)
    above, left, right = sacral_reference(mesh, upper)
    cranial = unit(subtract(above, below))
    transverse = subtract(right, left)
    along_cranial = dot(transverse, cranial)
    lateral = unit(tuple(x - along_cranial * y for x, y in zip(transverse, cranial)))
    a, b, c = lateral
    d, e, f = cranial
    anterior = (b * f - c * e, c * d - a * f, a * e - b * d)
    return lateral, cranial, anterior


def probe_orientation(skin, meshes, source_sacrum, source_coccyx):
    atlas_sacrum = meshes['FMA16202']
    source_anchor = distal_sacrum(source_sacrum[0])
    atlas_anchor = distal_sacrum(atlas_sacrum[0])
    projection = registration.project_skin(*skin, (0, 1, 2))
    # These intermediate levels are withheld from both orientation estimates.
    holdouts = [(sacral_reference(source_sacrum, f), sacral_reference(atlas_sacrum, f)) for f in (0.4, 0.6)]
    sagittal_levels = (-6, -4, -2, 0.001, 1.496, 2, 4, 6)

    def assess(label, transform, coccyx):
        errors = [dist(transform(a), b) for source, atlas in holdouts for a, b in zip(source, atlas)]
        rms = sqrt(sum(error ** 2 for error in errors) / len(errors))
        counts = Counter()
        gaps = []
        for point in coccyx[0]:
            status, gap = registration.classify(point, projection, (0, 1, 2))
            counts[status] += 1
            if gap is not None:
                gaps.append(gap)
        print(f'{label}: retained reference RMS {rms:.2f} mm; frontal {dict(counts)}; '
              f'max gap {max(gaps, default=0):.2f} mm')
        for level in sagittal_levels:
            primary = planar_section(coccyx, 0, level)
            surface = planar_section(skin, 0, level)
            crosses = sum(crossing(*bone, *edge) is not None for bone in primary for edge in surface)
            print(f'  X = {level:6.3f} mm: {len(primary):3} coccyx segments, {crosses} strict crossings')

    assess('Bundled translation', lambda p: tuple(a + x - s for a, x, s in zip(atlas_anchor, p, source_anchor)),
           meshes['FMA20229'])
    for lower, upper in ((0.2, 0.8), (0.3, 0.7)):
        source_frame = sacral_frame(source_sacrum, lower, upper)
        atlas_frame = sacral_frame(atlas_sacrum, lower, upper)

        def transform(point):
            relative = subtract(point, source_anchor)
            coordinates = [dot(relative, axis) for axis in source_frame]
            return tuple(atlas_anchor[i] + sum(value * axis[i] for value, axis in zip(coordinates, atlas_frame))
                         for i in range(3))

        trace = sum(dot(a, b) for a, b in zip(source_frame, atlas_frame))
        angle = degrees(acos(max(-1, min(1, (trace - 1) / 2))))
        label = f'Sacrum-only orientation {lower:.0%} to {upper:.0%}, rotation {angle:.2f}°'
        assess(label, transform, ([transform(point) for point in source_coccyx[0]], source_coccyx[1]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('output', type=Path, help='SVG output')
    parser.add_argument('--source-bones', type=Path, help='Directory with the extracted Sacrum.obj and Coccyx.obj')
    args = parser.parse_args()
    with ZipFile(args.archive) as archive:
        name, = (name for name in archive.namelist() if Path(name).name == 'FJ2810.obj')
        vertices, faces = registration.read_obj(archive.read(name).decode('utf-8-sig').splitlines())
    edges = {tuple(sorted(edge)) for a, b, c in faces for edge in ((a, b), (b, c), (c, a))}
    labels = registration.vertex_components(len(vertices), edges)
    outer, _ = Counter(labels).most_common(1)[0]
    faces = [face for face in faces if labels[face[0]] == outer]
    skin = vertices, faces
    meshes = {}
    for name in ('skeleton-atlas.glb', 'skeleton-supplement.glb'):
        meshes.update(registration.atlas_meshes(registration.ROOT / 'assets' / name, include_faces=True))
    if args.source_bones:
        source_sacrum = registration.read_obj((args.source_bones / 'Sacrum.obj').read_text().splitlines())
        source_coccyx = registration.read_obj((args.source_bones / 'Coccyx.obj').read_text().splitlines())
        audit_coccyx_registration(meshes, source_sacrum[0], source_coccyx[0])
        probe_orientation(skin, meshes, source_sacrum, source_coccyx)
    axes = 0, 1, 2
    projection = registration.project_skin(vertices, faces, axes)

    def worst_point(bone):
        points = meshes[bone][0]
        samples = points[::max(1, len(points) // 100)]
        return max(samples, key=lambda point: registration.classify(point, projection, axes)[1] or 0)

    cases = [
        ('FMA52893', ('FMA53646', 'FMA52739', 'FMA52736'), 1, 'Órbita izquierda · corte axial'),
        ('FMA52892', ('FMA53645', 'FMA52738', 'FMA52736'), 1, 'Órbita derecha · corte axial'),
        ('FMA20229', ('FMA16202',), 0, 'Cóccix · corte sagital en la mayor brecha frontal'),
    ]
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" width="768" height="1850" viewBox="0 0 768 1850">',
           '<style>text{font: 13px sans-serif;fill:#243243}.title{font-size:17px;font-weight:bold}</style>',
           '<rect width="100%" height="100%" fill="white"/>',
           '<text x="30" y="24" class="title">FJ2810 · secciones locales del registro tegumentario</text>',
           f'<text x="30" y="46" style="fill:{SKIN}">Piel candidata</text>',
           f'<text x="160" y="46" style="fill:{BONE}">Huesos adyacentes</text>',
           f'<text x="320" y="46" style="fill:{TARGET}">Hueso objetivo y muestra discrepante</text>']
    for index, (target, neighbors, axis, title) in enumerate(cases):
        marker = worst_point(target)
        svg.extend(draw_section(skin, meshes, target, neighbors, axis, marker[axis] + 0.001, title, marker, 63 + index * 429))
    svg.extend(draw_section(skin, meshes, 'FMA20229', ('FMA16202',), 0, 0.001, 'Cóccix · corte sagital medio', None, 1350))
    svg.extend(['<text x="30" y="1804">BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Cortes derivados por Medora.</text>',
                '<text x="30" y="1825">Cóccix: Z-Anatomy CC BY-SA 4.0, basado en BodyParts3D CC BY-SA 2.1 Japan.</text>', '</svg>'])
    args.output.write_text('\n'.join(svg), encoding='utf-8')


if __name__ == '__main__':
    main()
