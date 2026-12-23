#!/usr/bin/env python3
"""Check the packaged same-subject surfaces for containment and intersections."""
import argparse
from collections import Counter, defaultdict
from importlib import import_module
from itertools import product
from math import floor
from pathlib import Path

audit = import_module('audit-skin-registration')
CELL_MM = 10


def subtract(a, b):
    return tuple(x - y for x, y in zip(a, b))


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def cross(a, b):
    x, y, z = a
    u, v, w = b
    return y * w - z * v, z * u - x * w, x * v - y * u


def segment_hits_triangle(start, end, triangle):
    origin, second, third = triangle
    edge1, edge2 = subtract(second, origin), subtract(third, origin)
    direction = subtract(end, start)
    perpendicular = cross(direction, edge2)
    determinant = dot(perpendicular, edge1)
    if abs(determinant) < 1e-10:
        return False
    relative = subtract(start, origin)
    u = dot(relative, perpendicular) / determinant
    if not -1e-7 <= u <= 1 + 1e-7:
        return False
    normal = cross(relative, edge1)
    v = dot(direction, normal) / determinant
    distance = dot(edge2, normal) / determinant
    return v >= -1e-7 and u + v <= 1 + 1e-7 and -1e-7 <= distance <= 1 + 1e-7


def bounds(points):
    return tuple((min(axis), max(axis)) for axis in zip(*points))


def overlaps(a, b):
    return all(low <= other_high and other_low <= high
               for (low, high), (other_low, other_high) in zip(a, b))


def cells(box):
    return product(*(range(floor(low / CELL_MM), floor(high / CELL_MM) + 1) for low, high in box))


def edges(triangle):
    return zip(triangle, triangle[1:] + triangle[:1])


def triangles(mesh):
    vertices, faces = mesh
    return (tuple(vertices[i] for i in face) for face in faces)


def check_topology(label, mesh):
    incidence = Counter(tuple(sorted(edge)) for face in triangles(mesh) for edge in edges(face))
    if set(incidence.values()) != {2}:
        raise ValueError(f'Unexpected open or non-manifold edges in {label}')
    print(f'{label}: {len(mesh[0])} vertices, {len(mesh[1])} triangles, {len(incidence)} manifold edges')


def check_skin_intersections(skin, bones):
    bone_bounds = bounds([point for mesh in bones.values() for point in mesh[0]])
    surface = []
    bins = defaultdict(list)
    for triangle in triangles(skin):
        box = bounds(triangle)
        if overlaps(box, bone_bounds):
            for cell in cells(box):
                bins[cell].append(len(surface))
            surface.append((triangle, box))

    for label, mesh in bones.items():
        candidate_pairs = 0
        for triangle in triangles(mesh):
            box = bounds(triangle)
            candidates = {index for cell in cells(box) for index in bins.get(cell, ())}
            for index in candidates:
                other, other_box = surface[index]
                if not overlaps(box, other_box):
                    continue
                candidate_pairs += 1
                if (any(segment_hits_triangle(a, b, other) for a, b in edges(triangle))
                        or any(segment_hits_triangle(a, b, triangle) for a, b in edges(other))):
                    raise ValueError(f'{label} intersects the skin surface')
        print(f'{label} vs skin: {candidate_pairs} overlapping triangle bounds, 0 detected intersections')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('glb', type=Path)
    meshes = dict(audit.atlas_meshes(parser.parse_args().glb, include_faces=True))
    skin = meshes['body-skin']
    bones = {label: meshes[key] for label, key in [('sacrum', 'FMA16202'), ('coccyx', 'FMA20229')]}
    for label, mesh in [('skin', skin), *bones.items()]:
        check_topology(label, mesh)
    if overlaps(*(bounds(mesh[0]) for mesh in bones.values())):
        raise ValueError('The sacrum and coccyx bounding boxes overlap')
    check_skin_intersections(skin, bones)
    for projection, axes in [('frontal', (0, 1, 2)), ('lateral', (2, 1, 0))]:
        envelope = audit.project_skin(*skin, axes)
        for label, mesh in bones.items():
            counts = Counter(audit.classify(point, envelope, axes)[0] for point in mesh[0])
            if set(counts) != {'within envelope'}:
                raise ValueError(f'{label} protrudes beyond the {projection} envelope: {counts}')
            print(f'{label}: all {len(mesh[0])} vertices within the {projection} envelope')


if __name__ == '__main__':
    main()
