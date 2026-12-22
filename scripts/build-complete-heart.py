#!/usr/bin/env python3
"""Build the complete heart from the official BodyParts3D PART-OF OBJ archive."""
import importlib.util
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('atlas_builder', root / 'scripts/build-skeleton-atlas.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
catalog = json.loads((root / 'src/content/heart-complete.json').read_text())
(root / 'assets/heart-complete.glb').write_bytes(builder.build(catalog, Path(sys.argv[1]), root))
