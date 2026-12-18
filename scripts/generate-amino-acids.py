"""Generate local depictions from PubChem PUG REST records. Requires RDKit."""
import json
import sys
from pathlib import Path

from rdkit import Chem
from rdkit.Chem import rdDepictor, rdMolDescriptors
from rdkit.Chem.Draw import rdMolDraw2D

root = Path(__file__).resolve().parents[1]
properties = json.loads(Path(sys.argv[1]).read_text())["PropertyTable"]["Properties"]
expected = dict(zip(
    [5950, 6322, 6267, 5960, 5862, 33032, 5961, 750, 6274, 6306, 6106, 5962, 6137, 6140, 145742, 5951, 6288, 6305, 6057, 6287],
    "C3H7NO2 C6H14N4O2 C4H8N2O3 C4H7NO4 C3H7NO2S C5H9NO4 C5H10N2O3 C2H5NO2 C6H9N3O2 C6H13NO2 C6H13NO2 C6H14N2O2 C5H11NO2S C9H11NO2 C5H9NO2 C3H7NO3 C4H9NO3 C11H12N2O2 C9H11NO3 C5H11NO2".split(),
))
assert len(properties) == len(expected) and {row["CID"] for row in properties} == set(expected)

plates = root / "assets/amino-acids"
plates.mkdir(exist_ok=True)
catalog = {}
for entry in properties:
    cid = entry["CID"]
    molecule = Chem.MolFromSmiles(entry["SMILES"])
    assert molecule and rdMolDescriptors.CalcMolFormula(molecule) == entry["MolecularFormula"] == expected[cid]
    centers = Chem.FindMolChiralCenters(molecule, includeUnassigned=True)
    assert len(centers) == (0 if cid == 750 else 2 if cid in {6306, 6288} else 1)
    assert all(label != "?" for _, label in centers)
    rdDepictor.Compute2DCoords(molecule)
    drawer = rdMolDraw2D.MolDraw2DCairo(680, 400)
    options = drawer.drawOptions()
    options.padding = 0.12
    options.bondLineWidth = 3.5
    options.baseFontSize = 0.88
    options.maxFontSize = 54
    drawer.DrawMolecule(molecule)
    drawer.FinishDrawing()
    (plates / f"{cid}.png").write_bytes(drawer.GetDrawingText())
    catalog[str(cid)] = {
        "formula": entry["MolecularFormula"],
        "smiles": entry["SMILES"],
        "iupac": entry["IUPACName"],
    }

alanine = next(iter(Chem.SDMolSupplier(sys.argv[2], removeHs=False)))
assert alanine and alanine.GetProp("_Name") == "5950" and alanine.GetConformer().Is3D()
assert Chem.MolToSmiles(Chem.RemoveHs(alanine)) == Chem.MolToSmiles(Chem.MolFromSmiles(catalog["5950"]["smiles"]))
points = alanine.GetConformer()
conformer = {
    "cid": 5950,
    "atoms": [{"element": atom.GetSymbol(), "xyz": [round(v, 4) for v in points.GetAtomPosition(atom.GetIdx())]}
              for atom in alanine.GetAtoms()],
    "bonds": [{"a": bond.GetBeginAtomIdx(), "b": bond.GetEndAtomIdx(), "order": int(bond.GetBondTypeAsDouble())}
              for bond in alanine.GetBonds()],
}
content = root / "src/content"
(content / "amino-acid-data.json").write_text(json.dumps(catalog, indent=2) + "\n")
(content / "alanine-conformer.json").write_text(json.dumps(conformer, separators=(",", ":")) + "\n")
