#!/usr/bin/env python3
"""Pack selected, registered Z-Anatomy muscle and elbow meshes."""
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
catalog = json.loads((root / 'src/content/muscle-model.json').read_text())
credit = ('Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0; '
          'BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan; '
          '3D Anatomy export, adapted by Medora under CC BY-SA 4.0')
with tempfile.TemporaryDirectory() as temp:
    for model, items in catalog.items():
        archive = Path(temp) / f'{model}.zip'
        with zipfile.ZipFile(archive, 'w') as output:
            for item in items:
                for part in item['parts']:
                    filename = f'{part}.obj'
                    output.write(Path(sys.argv[1]) / filename, filename)
        (root / f'assets/muscular-{model}.glb').write_bytes(builder.build(items, archive, root, attribution=credit))
