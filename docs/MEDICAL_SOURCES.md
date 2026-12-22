# Medical source candidates

Verify exact items, source access, terms and versions before use. These links record research leads. See [medical validation](MEDICAL_VALIDATION.md) for rights checks and [asset records](../ASSET_LICENSES.md) for existing integrations.

## General medicine and scientific literature

- [PubMed](https://pubmed.ncbi.nlm.nih.gov/) · [PubMed Central](https://pmc.ncbi.nlm.nih.gov/) · [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/)
- [MedlinePlus](https://medlineplus.gov/) · [Europe PMC](https://europepmc.org/) · [WHO](https://www.who.int/)
- [CDC](https://www.cdc.gov/) · [Cochrane Library](https://www.cochranelibrary.com/) · [NICE Guidelines](https://www.nice.org.uk/guidance)

## Anatomy and physiology

- [OpenStax](https://openstax.org/subjects/anatomy-and-physiology) · [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) · [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/)
- [Open Anatomy Project](https://www.openanatomy.org/) · [FIPAT](https://fipat.library.dal.ca/) · [AnatomyTOOL](https://anatomytool.org/)

## Illustrations and visual assets

- [Servier Medical Art](https://smart.servier.com/) · [NIH BioArt](https://bioart.niaid.nih.gov/) · [Wikimedia Commons](https://commons.wikimedia.org/)
- [Openverse](https://openverse.org/) · [CDC PHIL](https://phil.cdc.gov/) · [NLM Open-i](https://openi.nlm.nih.gov/)

## Cellular biology, genetics and histology

- [Cell Image Library](https://www.cellimagelibrary.org/) · [Allen Cell Explorer](https://www.allencell.org/) · [Human Protein Atlas](https://www.proteinatlas.org/)
- [Histology Guide](https://histologyguide.com/) · [UniProt](https://www.uniprot.org/) · [NCBI Gene](https://www.ncbi.nlm.nih.gov/gene/)
- [RCSB PDB](https://www.rcsb.org/) · [EMBL-EBI](https://www.ebi.ac.uk/) · [Reactome](https://reactome.org/) · [BioModels](https://www.ebi.ac.uk/biomodels/)

## Pharmacology

- [DailyMed](https://dailymed.nlm.nih.gov/) · [openFDA](https://open.fda.gov/) · [RxNorm](https://www.nlm.nih.gov/research/umls/rxnorm/)
- [PubChem](https://pubchem.ncbi.nlm.nih.gov/) · [ChEMBL](https://www.ebi.ac.uk/chembl/) · [EMA](https://www.ema.europa.eu/)

## Clinical cases and imaging

- [MedPix](https://medpix.nlm.nih.gov/) · [Radiopaedia](https://radiopaedia.org/) · [PhysioNet](https://physionet.org/)
- [The Cancer Imaging Archive](https://www.cancerimagingarchive.net/) · [Open RN](https://openrn.org/) · [ClinicalTrials.gov](https://clinicaltrials.gov/)

## Terminology and classification

- [MeSH](https://www.nlm.nih.gov/mesh/) · [ICD-11](https://icd.who.int/) · [SNOMED CT](https://www.snomed.org/)
- [LOINC](https://loinc.org/) · [UBERON](https://obophenotype.github.io/uberon/) · [Cell Ontology](https://github.com/obophenotype/cell-ontology)

## Existing access paths to review first

The repository documents [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) for amino-acid data and [BodyParts3D official downloads](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) for anatomy. Existing Z-Anatomy derivatives and their chain of attribution are listed in the [asset records](../ASSET_LICENSES.md). Inspect the API or release documentation and exact terms again before expanding use.

## Superficie tegumentaria corporal

BodyParts3D 4.0 PART-OF enumera la piel como FMA7163, representación BP10155. La licencia del archivo permite uso comercial con atribución CC BY 4.0. El índice confirma el candidato, pero la malla sigue pendiente de verificación binaria, cobertura y alineación con los huesos de la misma versión. Verificar los fragmentos del compuesto, unidades, orientación, límites y puntos de control en cabeza, manos, pies y tronco antes de añadir el modelo. El corte esquemático local sigue siendo la referencia para las capas y anexos.

[Catálogo PART-OF](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_parts_list_e.txt) · [Descarga y versión](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia y atribución](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

### Resultado de la comprobación de registro

El compuesto FMA7163 corresponde al OBJ `FJ2810` en el catálogo PART-OF. Se verificó la integridad del ZIP oficial y se identificaron 102 467 vértices, 203 382 triángulos y 1 512 aristas con una sola cara incidente. Las sondas en húmero, muslo, cráneo y tronco hallaron dos superficies próximas por lado. La malla original no se puede tratar como un volumen simple cerrado.

`python3 scripts/audit-skin-registration.py /ruta/a/partof_BP3D_4.0_obj_99.zip` aplica la misma orientación que el constructor del esqueleto. La prueba proyecta sobre el plano frontal y compara con las intersecciones anterior y posterior de la piel, con un margen de 2 mm. De 24 310 vértices muestreados en los 199 huesos de origen, 27 quedaron fuera, todos en ambos temporales, ambos cigomáticos y el esfenoides. Las otras siete regiones pasaron esta prueba de proyección. Una segunda muestra reducida todavía encontró ocho puntos fuera con 10 mm de margen. Los siete huesos suplementarios de otro origen quedaron fuera de esta prueba.

**Estado:** pendiente de validación. La capa corporal queda excluida del paquete. El siguiente paso es revisar los sectores craneofaciales afectados en vistas frontal y lateral para distinguir aberturas del modelo de intersecciones reales, identificar la superficie externa conservando la procedencia y repetir la comprobación con los 206 huesos.
