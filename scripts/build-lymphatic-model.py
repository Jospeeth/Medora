#!/usr/bin/env python3
"""Bundle selected extracted Z-Anatomy structures and preserve their registration."""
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
catalog = json.loads((root / 'src/content/lymphatic-model.json').read_text())
credit = ('Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0; '
          'BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan; '
          'Converted by 3D Anatomy and adapted by Medora; CC BY-SA 4.0')
with tempfile.TemporaryDirectory() as temp:
    archive = Path(temp) / 'lymphatic.zip'
    with zipfile.ZipFile(archive, 'w') as out:
        for item in catalog:
            for part in item['parts']:
                filename = f'{part}.obj'
                out.write(Path(sys.argv[1]) / filename, filename)
    (root / 'assets/lymphatic.glb').write_bytes(builder.build(catalog, archive, root, attribution=credit))
