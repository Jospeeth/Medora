# Recursos y atribuciones

| Recurso | Procedencia | Uso en Medora |
|---|---|---|
| Esqueleto anterior | Mariana Ruiz Villarreal y adaptación de Mikael Häggström. Dominio público. | Lámina 2D con marcadores de la app. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Human_skeleton_front_-_no_labels.svg) |
| Corazón en GLB | BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Adaptación OrganUI Heart. | Modelo incluido sin modificar la malla. [Condiciones del archivo](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) · [Procedencia de la adaptación](https://github.com/organui/heart-3d/blob/main/docs/MODEL_PROVENANCE.md) |
| Aminoácidos en 2D y L-alanina en 3D | Datos de estructura PubChem Compound, NCBI. Láminas originales renderizadas con RDKit. | Se incluyen datos de conectividad y conformación y dibujos producidos localmente. [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) · [CID 5950](https://pubchem.ncbi.nlm.nih.gov/compound/5950) |

Para regenerar las láminas, usar `scripts/generate-amino-acids.py` con el JSON de propiedades PubChem y el SDF 3D del CID 5950. El script comprueba los 20 CID, fórmulas, estereoquímica y correspondencia de la L-alanina.

Las curvas del ciclo cardíaco se dibujan desde valores esquemáticos propios. Los textos citados sirven como referencias fisiológicas y las figuras de las fuentes no se incluyen en la aplicación.

El ECG de Medora se genera con coordenadas sintéticas originales. No contiene trazados de pacientes ni figuras reproducidas de las referencias.
