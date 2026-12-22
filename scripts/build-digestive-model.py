#!/usr/bin/env python3
"""Bundle BodyParts3D PART-OF digestive geometry and register intestinal waypoints."""
import importlib.util
import json
import sys
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
catalog = json.loads((root / 'src/content/digestive-model.json').read_text())
archive = Path(sys.argv[1])
(root / 'assets/digestive.glb').write_bytes(builder.build(catalog, archive, root))

# The small bowel is a sequence of atlas mesh fragments. Preserve their order and
# derive landmarks from the bounds of each fragment in the renderer's coordinate frame.
with zipfile.ZipFile(archive) as source:
    filenames = {Path(name).stem: name for name in source.namelist() if name.endswith('.obj')}
    paths = {}
    for item in catalog:
        if item['id'] not in ('jejunum', 'ileum'):
            continue
        points = []
        for part in item['parts']:
            vertices, _ = builder.read_obj(source.read(filenames[part]).decode('utf-8-sig').splitlines())
            points.append([round((min(axis) + max(axis)) / 2000, 5) for axis in zip(*vertices)])
        paths[item['id']] = points
(root / 'src/content/digestive-intestine-paths.json').write_text(json.dumps(paths, separators=(',', ':')) + '\n')
