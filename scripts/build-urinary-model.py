#!/usr/bin/env python3
"""Bundle the BodyParts3D 4.0 PART-OF urinary system, keeping its spatial registration."""
import importlib.util
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
catalog = json.loads((root / 'src/content/urinary-model.json').read_text())
(root / 'assets/urinary.glb').write_bytes(builder.build(catalog, Path(sys.argv[1]), root))
