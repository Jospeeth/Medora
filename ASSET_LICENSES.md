# Recursos y atribuciones

| Recurso | Procedencia | Uso en Medora |
|---|---|---|
| Esqueleto anterior | Mariana Ruiz Villarreal y adaptación de Mikael Häggström. Dominio público. | Lámina 2D con marcadores de la app. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Human_skeleton_front_-_no_labels.svg) |
| Corazón en GLB | BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Adaptación OrganUI Heart. | Modelo incluido sin modificar la malla. [Condiciones del archivo](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) · [Procedencia de la adaptación](https://github.com/organui/heart-3d/blob/main/docs/MODEL_PROVENANCE.md) |
| Aminoácidos en 2D y L-alanina en 3D | Datos de estructura PubChem Compound, NCBI. Láminas originales renderizadas con RDKit. | Se incluyen datos de conectividad y conformación y dibujos producidos localmente. [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) · [CID 5950](https://pubchem.ncbi.nlm.nih.gov/compound/5950) |

Para regenerar las láminas, usar `scripts/generate-amino-acids.py` con el JSON de propiedades PubChem y el SDF 3D del CID 5950. El script comprueba los 20 CID, fórmulas, estereoquímica y correspondencia de la L-alanina.

Las curvas del ciclo cardíaco se dibujan desde valores esquemáticos propios. Los textos citados sirven como referencias fisiológicas y las figuras de las fuentes no se incluyen en la aplicación.

El ECG de Medora se genera con coordenadas sintéticas originales. No contiene trazados de pacientes ni figuras reproducidas de las referencias.

## Atlas esquelético en 3D

- **skeleton-atlas.glb.** 199 huesos del archivo BodyParts3D 4.0 PART-OF. © The Database Center for Life Science, CC BY 4.0. Se conservan la escala relativa y la posición de las mallas, se agrupan las piezas de cada hueso bajo su identificador y se recalculan normales para el visor. [Descarga oficial](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)
- **skeleton-supplement.glb.** Cóccix y seis huesecillos del oído medio, extraídos de la exportación esquelética de Z-Anatomy. Z-Anatomy, The open source atlas of anatomy, CC BY-SA 4.0. Basado en BodyParts3D, The Database Center for Life Science, CC BY-SA 2.1 Japan. El archivo complementario se distribuye bajo CC BY-SA 4.0. Se aplicaron las transformaciones de sus nodos, se recalcularon normales y se registraron las mallas por traslación respecto a los temporales y al sacro. [Exportación y atribuciones](https://github.com/nqwrc/3d-anatomy/tree/8ca3b7421bcfbe88b85859eb1983d5cf79f21749/public/models) · [Proyecto Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

Para reproducir los GLB, ejecutar `node scripts/extract-skeletal-supplement.cjs skeletal.glb draco_decoder.cjs /ruta/a/suplemento` con el modelo y el decodificador de la exportación enlazada. Después ejecutar `python3 scripts/build-skeleton-atlas.py partof_BP3D_4.0_obj_99.zip --extras /ruta/a/suplemento`. El decodificador se usa durante la conversión y no forma parte de la app.

| Corazón funcional en GLB | BodyParts3D 4.0 PART-OF, © The Database Center for Life Science, CC BY 4.0. | Mallas agrupadas por cámara, vaso o valva. Se conservó el registro espacial y se recalcularon las normales. [Archivo oficial](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) |

Para regenerarlo, ejecutar `python3 scripts/build-complete-heart.py partof_BP3D_4.0_obj_99.zip`. Los identificadores fuente se registran en `src/content/heart-complete.json`.

## Pulmones y diafragma en 3D

`respiratory.glb` contiene los cinco lóbulos, la tráquea, los dos bronquios principales y el diafragma. Se extrajeron de `visceral.glb` y `muscular.glb` de la exportación de Z-Anatomy, con las transformaciones de origen aplicadas y las normales recalculadas. Este recurso se distribuye bajo CC BY-SA 4.0. Atribución a Z-Anatomy, The open source atlas of anatomy, y a BodyParts3D, The Database Center for Life Science, CC BY-SA 2.1 Japan. [Exportación y licencias](https://github.com/nqwrc/3d-anatomy/tree/8ca3b7421bcfbe88b85859eb1983d5cf79f21749/public/models) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

Para regenerar el recurso, extraer las partes identificadas en `src/content/respiratory-model.json` mediante `scripts/extract-skeletal-supplement.cjs`, pasando al final los nombres de las piezas de cada archivo fuente. Después ejecutar `python3 scripts/build-respiratory-model.py /ruta/a/los/obj`.

## Sistema digestivo 3D

`digestive.glb` contiene mallas de BodyParts3D 4.0 PART-OF, © The Database Center for Life Science, CC BY 4.0. Medora reúne los fragmentos de cada estructura, conserva su registro, recalcula normales y anima una deformación didáctica. Los identificadores originales están en `src/content/digestive-model.json`. Para regenerar el GLB y los puntos de referencia intestinales, ejecutar `python3 scripts/build-digestive-model.py /ruta/a/partof_BP3D_4.0_obj_99.zip`. [Descarga oficial](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

## Sistema urinario 3D

`urinary.glb` agrupa los dos riñones, los dos uréteres, la vejiga y la uretra de BodyParts3D 4.0 PART-OF. Atribución del atlas: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Se conservaron las posiciones relativas, se convirtieron las unidades y se recalcularon las normales. Para regenerar el modelo, ejecutar `python3 scripts/build-urinary-model.py /ruta/a/partof_BP3D_4.0_obj_99.zip`. Medora dibuja su propio esquema de los compartimentos de la nefrona. [Descarga oficial](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

## Sistema nervioso central 3D

`nervous.glb` combina la anatomía macroscópica encefálica de BodyParts3D 4.0 PART-OF, «BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International», y la médula Visible Human Male del Human Reference Atlas (HuBMAP), CC BY 4.0. Se conservaron los fragmentos encefálicos registrados entre sí y se agruparon las 30 mallas medulares del HRA en cuatro regiones de exploración. Se aplicó una traslación para alinear de forma aproximada C1 con el extremo inferior del bulbo de otro atlas. Para regenerar el recurso, ejecutar `python3 scripts/build-nervous-model.py /ruta/a/partof_BP3D_4.0_obj_99.zip /ruta/a/VH_M_Spinal_Cord.glb`. El esquema neuronal se dibuja en Medora. [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) · [Médula y procedencia](https://3d.nih.gov/entries/21018) · [GLB fuente del HRA](https://ccf-ontology.hubmapconsortium.org/objects/v1.2/VH_M_Spinal_Cord.glb) · [Licencia HRA](https://humanatlas.io/3d-reference-library)

## Eje tiroideo 3D

`assets/endocrine.glb` contiene la tiroides `Model_118_thyroid_gland.vtk` de **Marianna Jakab y Ron Kikinis**, SPL Head and Neck Atlas, Surgical Planning Laboratory, Brigham and Women’s Hospital / Harvard Medical School, paquete 2016-09, **3D Slicer License, parte B**. Medora convirtió las tiras triangulares, mantuvo las proporciones y trasladó la malla para una vista esquemática del eje. La licencia completa aplicable acompaña al GLB en sus metadatos y en [SPL_SLICER_LICENSE.txt](docs/SPL_SLICER_LICENSE.txt). Se usó exclusivamente la superficie VTK de la tiroides. [Ficha y descarga oficial](https://www.openanatomy.org/atlas-pages/atlas-spl-head-and-neck.html)

El hipotálamo (FJ1760, FJ1780, FJ1808 y FJ1828) y la hipófisis (FJ1796) son de BodyParts3D 4.0 PART-OF, © The Database Center for Life Science, CC BY 4.0. Generar con `python3 scripts/build-endocrine-model.py partof_BP3D_4.0_obj_99.zip head-neck-2016-09.zip`. [Licencia BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

## Sistema linfático e inmunitario 3D

`assets/lymphatic.glb` deriva de `lymphatic.glb` y `cardiovascular.glb` de la exportación fijada de **3D Anatomy**, con atribución a **Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0** y **BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan**. El GLB de Medora se distribuye bajo CC BY-SA 4.0. Se extrajeron únicamente los nodos enumerados en `src/content/lymphatic-model.json`, se conservaron sus posiciones relativas y se recalcularon sus normales. Las geometrías con condiciones no comerciales y las mallas cerebrales de referencia no se incorporaron a este recurso. El trazado del recorrido es una anotación de Medora.

Para regenerarlo, ejecutar `scripts/extract-skeletal-supplement.cjs` con las dos exportaciones y los nombres del catálogo, en el mismo directorio de salida, y luego `python3 scripts/build-lymphatic-model.py /ruta/a/los/obj`. [Exportación fijada](https://github.com/nqwrc/3d-anatomy/tree/8ca3b7421bcfbe88b85859eb1983d5cf79f21749/public/models) · [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

## Corte de piel

`assets/skin.glb` es un esquema original de Medora. Las capas y anexos se construyeron como piezas separadas y se desplazaron hacia la cara visible para facilitar la identificación. Se genera con `python3 scripts/build-skin-model.py`. Las referencias anatómicas se utilizaron para comprobar las relaciones entre estructuras. [Referencias y revisión](MEDICAL_CONTENT_VALIDATION.md)

## Sistema reproductor 3D

- `reproductive-female.glb` deriva de **Human Reference Atlas (HuBMAP), Visible Human Female (National Library of Medicine)**, conjunto unido v1.5, CC BY 4.0. Se extrajeron los órganos internos seleccionados, se agruparon por estructura, se conservaron sus posiciones y se recalcularon normales. [Archivo fuente](https://cdn.humanatlas.io/digital-objects/ref-organ/united-female/v1.5/assets/3d-vh-f-united.glb) · [Biblioteca y licencia](https://humanatlas.io/3d-reference-library)
- `reproductive-male.glb` deriva de `visceral.glb` de la exportación fijada de **3D Anatomy**, **Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0**, **BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan**. Se seleccionaron las piezas indicadas en el catálogo y se empaquetaron por órgano, conservando sus transformaciones. Adaptación bajo CC BY-SA 4.0. [Fuente fijada](https://github.com/nqwrc/3d-anatomy/tree/8ca3b7421bcfbe88b85859eb1983d5cf79f21749/public/models) · [Licencia](https://creativecommons.org/licenses/by-sa/4.0/)
- Para reproducirlos, extraer las piezas masculinas con `scripts/extract-skeletal-supplement.cjs` según `src/content/reproductive-model.json`. Ejecutar `python3 scripts/build-reproductive-models.py 3d-vh-f-united.glb /ruta/a/los/obj`.

## Sistema muscular 3D

`muscular-atlas.glb` y `muscular-elbow.glb` se adaptaron de las exportaciones fijadas `muscular.glb` y `skeletal.glb` de 3D Anatomy. Atribución: Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0 y BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan. Las adaptaciones se distribuyen bajo CC BY-SA 4.0. Medora agrupa los nodos de `src/content/muscle-model.json` y conserva sus posiciones de reposo. La simulación deforma las mallas localmente. Regenerar con `scripts/extract-skeletal-supplement.cjs` y `python3 scripts/build-muscular-models.py /ruta/a/los/obj`. [Exportación fijada](https://github.com/nqwrc/3d-anatomy/tree/8ca3b7421bcfbe88b85859eb1983d5cf79f21749/public/models) · [Licencia](https://creativecommons.org/licenses/by-sa/4.0/)

## Capas corporales registradas · Report QA

`assets/registered-body-layers.glb` contiene tres superficies de **Human Reference Atlas (HuBMAP), Visible Human Male (National Library of Medicine), Male-united set v1.5**, licenciadas bajo **CC BY 4.0**. Se extrajeron los nodos `VH_M_skin`, `VH_M_sacrum` y `VH_M_coccyx`, correspondientes a la misma entidad espacial `#VHMaleOrgans`. Medora conserva las posiciones en metros y los índices de las caras, recalcula normales y asigna IDs de catálogo. El activo extraído contiene la atribución en sus metadatos y se acredita en la vista. [Ficha NIH 3D](https://3d.nih.gov/entries/3DPX-021022?version=2) · [Biblioteca y licencia HRA](https://humanatlas.io/3d-reference-library) · [GLB original v1.5](https://cdn.humanatlas.io/digital-objects/ref-organ/united-male/v1.5/assets/3d-vh-m-united.glb)
