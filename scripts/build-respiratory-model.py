#!/usr/bin/env python3
"""Build the respiratory GLB using the extracted Z-Anatomy OBJ files."""
import importlib.util
import json
import sys
import tempfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
catalog = json.loads((root / 'src/content/respiratory-model.json').read_text())
source = Path(sys.argv[1])
credit = ('Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0; '
          'BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan')
with tempfile.TemporaryDirectory() as temp:
    archive = Path(temp) / 'lungs.zip'
    with zipfile.ZipFile(archive, 'w') as zipped:
        for item in catalog:
            for part in item['parts']:
                entry = f'{part}.obj'
                zipped.write(source / entry, entry)
    (root / 'assets/respiratory.glb').write_bytes(builder.build(catalog, archive, root, attribution=credit))
