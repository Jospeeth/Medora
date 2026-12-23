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

BodyParts3D 4.0 PART-OF enumera la piel como FMA7163, representación BP10155. La licencia del archivo permite uso comercial con atribución CC BY 4.0. El archivo contiene el OBJ candidato. La comprobación de cobertura y alineación usa las mallas óseas empaquetadas por Medora, incluido el suplemento registrado. El corte esquemático local sigue siendo la referencia para las capas y anexos.

[Catálogo PART-OF](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_parts_list_e.txt) · [Descarga y versión](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia y atribución](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

### Resultado de la comprobación de registro

El compuesto FMA7163 corresponde al OBJ `FJ2810` en el catálogo PART-OF. Se verificó la integridad del ZIP oficial y se identificaron 102 467 vértices, 203 382 triángulos y 1 512 aristas con una sola cara incidente. Las sondas en húmero, muslo, cráneo y tronco hallaron dos superficies próximas por lado. La malla original no se puede tratar como un volumen simple cerrado.

Ejecutar `python3 scripts/audit-skin-registration.py /ruta/a/partof_BP3D_4.0_obj_99.zip`. El script aplica al OBJ la orientación del constructor del atlas y lee las coordenadas de los GLB empaquetados para usar la posición real de los 199 huesos de origen y los siete suplementarios. Convierte las coordenadas óseas de metros a milímetros y compara 25 039 vértices muestreados en cada vista. Emplea un margen de 2 mm y distingue entre rayos sin intersecciones y vértices que quedan fuera del intervalo delimitado por las intersecciones extremas.

| Proyección | Fuera del intervalo en profundidad | Sin intersección con la piel |
|---|---|---|
| Frontal | 27 muestras en ambos temporales, ambos cigomáticos y el esfenoides. La mayor brecha fue de 144,31 mm en el cigomático izquierdo. Otras 25 de 117 muestras del cóccix quedaron fuera, con una brecha máxima de 11,99 mm. | 0 |
| Lateral | 0 | Tres muestras: una en el lagrimal izquierdo y dos en el derecho. |

El OBJ tiene 100 componentes conexos por índice de vértice. Con `--compare-components`, el mayor (54 949 vértices y 109 183 triángulos) reprodujo los resultados del OBJ completo. El segundo (47 178 vértices y 94 055 triángulos) dejó fuera 111 muestras en profundidad en frontal y nueve en lateral, con 18 rayos laterales sin intersección. El componente mayor es el candidato para inspeccionar primero como superficie externa. Aislarlo no resolvió las discrepancias craneofaciales ni la del cóccix.

Los seis huesecillos del oído quedaron dentro de ambos intervalos. Las discrepancias craneofaciales cambian según la dirección de proyección, un patrón compatible con aberturas o discontinuidades. Como la malla tiene bordes abiertos y el intervalo abarca todas las intersecciones del rayo, el ensayo por sí solo es insuficiente para localizar la superficie externa, demostrar interpenetración o validar el encaje tridimensional del cóccix.

**Estado:** pendiente de validación geométrica y médica. La capa corporal queda excluida del paquete. Revisar las aperturas faciales y la región sacrococcígea en cortes locales para distinguir geometría abierta de desalineación. Registrar el límite externo y, si se necesita reajustar el cóccix de otro atlas, documentar y validar su transformación frente al sacro antes de repetir el ensayo.

### Cortes locales de órbitas y cóccix

Ejecutar `python3 scripts/audit-skin-sections.py /ruta/a/partof_BP3D_4.0_obj_99.zip /ruta/a/cortes.svg`. Los cortes intersectan los triángulos del componente candidato de piel y de los GLB del atlas. Los planos orbitales se eligieron en la altura de la muestra cigomática más discrepante por lado. Los planos del cóccix pasan por la muestra más discrepante y por la línea media, con un desplazamiento de 0,001 mm para evitar vértices coplanares. Se cuentan cruces estrictos entre segmentos del contorno de piel y del hueso objetivo.

| Corte | Plano en coordenadas del atlas | Cruces estrictos | Observación |
|---|---|---:|---|
| Órbita izquierda | Axial, Y = 1 518,031 mm | 0 | Contorno de piel abierto junto al cigomático. |
| Órbita derecha | Axial, Y = 1 521,471 mm | 0 | Contorno de piel abierto junto al cigomático. |
| Cóccix, muestra de mayor brecha | Sagital, X = 1,496 mm | 2 | El contorno del cóccix atraviesa el contorno de piel candidato. |
| Cóccix, línea media | Sagital, X = 0,001 mm | 2 | El cruce persiste en otro plano de la región sacrococcígea. |

Los cortes orbitales respaldan una abertura como explicación local de la discrepancia de proyección. Estos cuatro cortes son una comprobación focalizada y la intersección sacrococcígea impide aceptar el registro. La siguiente comprobación debe aislar el origen de ese cruce comparando la posición del sacro de referencia y el cóccix suplementario y revisando el contorno externo candidato. Cualquier transformación nueva requiere comprobar que mantiene la unión sacrococcígea y repetir la auditoría del atlas completo. La capa corporal sigue excluida de Medora Report QA.

### Reproducción del registro sacrococcígeo de origen

Se reaprovecharon la exportación esquelética local de Z-Anatomy, el decodificador Draco de la herramienta offline y `extract-skeletal-supplement.cjs` para recuperar `Sacrum.obj` y `Coccyx.obj`. Al ejecutar `audit-skin-sections.py` con `--source-bones /ruta/a/los/obj`, se reproduce la traslación a partir del punto distal del sacro que usa el constructor. Tras aplicar −0,768954 mm en X, −82,916819 mm en Y y +95,148977 mm en Z, la diferencia máxima por coordenada frente al GLB empaquetado es de 0,000056 mm en 585 vértices. La separación entre extremos en el eje Y mide 4,627268 mm en el origen y 4,627228 mm en el atlas. Es una medida entre límites de malla sobre un eje, insuficiente para validar el espacio articular.

Esta comprobación reproduce el empaquetado y descarta un desplazamiento accidental posterior dentro del GLB. El registro usa una sola referencia distal, por lo que todavía se requieren referencias sacras independientes que permitan verificar la orientación y la forma antes de atribuir el cruce a la piel o al cóccix. No se ha aprobado una transformación nueva. [Procedencia esquelética](../ASSET_LICENSES.md#atlas-esquelético-en-3d)

### Comprobación de orientación con perfiles del sacro

Con `--source-bones`, la herramienta compara la traslación empaquetada con dos hipótesis rígidas construidas únicamente con cortes axiales de cada sacro. Los centros de contorno, ponderados por la longitud de sus segmentos, definen el eje craneocaudal. Los extremos transversales del corte superior y ese eje definen el marco tridimensional. Se usaron los pares de alturas relativas 20–80 % y 30–70 %, conservando el anclaje distal existente y aplicando la rotación al cóccix de origen. La piel no interviene en el cálculo de la transformación.

Los centros y extremos transversales de los cortes al 40 % y 60 % se reservaron para medir la discrepancia RMS en seis referencias geométricas. Son perfiles comparables por altura relativa, con correspondencia anatómica puntual aún sin validar. La prueba de piel usa los 585 vértices del cóccix y el mismo margen frontal de 2 mm, además de ocho cortes sagitales fijos.

| Registro | Rotación | RMS en referencias reservadas | Vértices fuera del intervalo frontal | Mayor brecha frontal | Cortes sagitales con cruces |
|---|---:|---:|---:|---:|---:|
| Traslación empaquetada | 0° | 24,28 mm | 126 de 585 | 12,46 mm | 8 de 8 |
| Perfiles al 20 % y 80 % | 3,46° | 20,98 mm | 96 de 585 | 9,68 mm | 7 de 8 |
| Perfiles al 30 % y 70 % | 7,86° | 17,52 mm | 49 de 585 | 5,80 mm | 7 de 8 |

El resultado es sensible a los perfiles elegidos. Ninguna hipótesis supera la comprobación de cruce ni aporta fundamentos para aprobar una orientación. El siguiente paso es conseguir correspondencias sacras homólogas verificadas o un recurso que incluya piel, sacro y cóccix del mismo sujeto, con derechos compatibles. La capa corporal sigue fuera de Medora Report QA y los GLB empaquetados conservan su registro anterior.

### Conjunto alternativo del mismo sujeto

| Recurso | Derechos y correspondencia | Decisión |
|---|---|---|
| HRA, Visible Human Male, Male-united v1.5 | CC BY 4.0. El GLB contiene `VH_M_skin`, `VH_M_sacrum` y `VH_M_coccyx`. Los tres declaran `#VHMaleOrgans` y sus jerarquías carecen de transformaciones adicionales. [Ficha NIH 3D](https://3d.nih.gov/entries/3DPX-021022?version=2) · [Biblioteca HRA](https://humanatlas.io/3d-reference-library) | Seleccionado para un ensayo de tres superficies en Report QA. Las tres piezas conservan el registro nativo del mismo sujeto. |
| VOXEL-MAN, SIO del Visible Human Male | CC BY 4.0. La tabla del depósito etiqueta sacro 6560, cóccix 6561 y piel 7003, 7006 y 7009 en el volumen común. Se inspeccionaron los metadatos y se localizaron 774 cortes de etiquetas en el archivo. [Depósito Zenodo](https://zenodo.org/records/15882019) · [Formato y atribución del autor](https://www.virtual-body.org/segmented-internal-organs/faq/) | Alternativa de torso en formato vóxel. Requiere generar superficies y revisar cobertura antes de comparar con el GLB seleccionado. |

Para reproducir la extracción y comprobación de HRA, usar `python3 scripts/build-registered-body-layers.py /ruta/al/3d-vh-m-united.glb assets/registered-body-layers.glb` y `python3 scripts/check-registered-body-layers.py assets/registered-body-layers.glb`. La piel resultante tiene 185 314 triángulos, el sacro 18 032 y el cóccix 840. Las tres superficies pasan el control de aristas de la malla. No hubo pares de triángulos con cajas solapadas entre piel y hueso, ni solapamiento entre las cajas del sacro y del cóccix. Los 8 982 vértices del sacro y los 422 del cóccix quedaron dentro de las envolventes frontal y lateral. El GLB extraído pesa aproximadamente 4,6 MB.

La comprobación geométrica corresponde a este conjunto de tres superficies. La relación con los 206 huesos del atlas BodyParts3D sigue pendiente. La vista de Report QA conserva separados los sistemas de coordenadas de ambos sujetos y la ampliación requiere revisión anatómica profesional.

### Registro global sobre el atlas de 206 huesos

Ejecutar `python3 scripts/audit-body-overlay.py /ruta/al/3d-vh-m-united.glb`. Se estimó una transformación rígida y otra con escala uniforme a partir de ocho correspondencias geométricas de la columna, el sacro y ambos fémures. Se usaron los centros de las cajas de las mallas como referencias reproducibles. Doce correspondencias de cervicales, otras vértebras, hioides, cóccix y miembros inferiores quedaron reservadas para la comprobación. El ajuste usa la formulación por cuaterniones de Horn. [Método de registro](https://doi.org/10.1364/JOSAA.4.000629) · [Fuente de la capa corporal](https://3d.nih.gov/entries/3DPX-021022?version=2)

| Transformación | Escala | RMS de ajuste | RMS en referencias reservadas | Huesos con cruces o contactos detectados |
|---|---:|---:|---:|---:|
| Rígida | 1,000000 | 30,26 mm | 77,12 mm | 17 |
| Con escala uniforme | 0,915673 | 18,37 mm | 63,77 mm | 24 |

Para cada ajuste se muestrearon 25 039 vértices de los 206 huesos en proyecciones frontal y lateral y se buscaron cruces o contactos triángulo–triángulo en las mallas completas. Con escala uniforme, la proyección frontal registró 14 922 muestras sin intersección y 823 fuera del intervalo de profundidad. La prueba de superficie detectó contactos o cruces en 10 huesos de brazos, 6 de cabeza, 7 de piernas y el esternón.

La distancia entre los centros de referencia del sacro y T1 es de 526,32 mm en HRA y 507,26 mm en el atlas. La distancia entre centros de tibias es de 325,02 mm en HRA y 144,53 mm en el atlas. Esas dos medidas pedirían escalas globales de 0,964 y 0,445, respectivamente. Los centros de caja son indicadores geométricos y su discrepancia muestra que una sola transformación rígida o con escala uniforme resulta insuficiente para estos modelos.

**Resultado:** se rechazó la superposición sobre los 206 huesos. El conjunto HRA de tres capas del mismo sujeto sigue disponible como vista independiente en Report QA. Una futura superposición corporal completa requiere un esqueleto y una piel de la misma adquisición y pose, o un registro articulado con puntos anatómicos revisados y comprobación de colisiones por región.

### Búsqueda de un esqueleto completo compatible con la piel HRA

| Candidato | Cobertura y procedencia verificadas | Resultado |
|---|---|---|
| HRA Male-united v1.5 a v1.9 | Se leyeron los índices GLB del CDN oficial. El grupo esquelético contiene 91 nodos con malla en v1.5–v1.8 y 134 en v1.9. Incluye hioides, pelvis, miembros inferiores y columna. Los recuentos incluyen tejidos y subdivisiones. [Ficha NIH](https://3d.nih.gov/entries/3DPX-021022?version=2) · [Biblioteca HRA y licencia](https://humanatlas.io/3d-reference-library) | Falta cobertura de cráneo, caja torácica y extremidades superiores en el grupo esquelético. |
| BoneHub, revisión `9cdfccfc74a42ea657c2adf055513e6371239f49` | El manifiesto del depósito en CC BY 4.0 contiene 142 STL masculinos del mismo donante. Proceden del CT alineado por la Universidad de Denver. Hay estructuras agrupadas, como cráneo con maxilar y sacro con cóccix. [Depósito y limitaciones](https://huggingface.co/datasets/BoneHub/visible-human-3d-models/tree/9cdfccfc74a42ea657c2adf055513e6371239f49) · [Adquisición y procesamiento del CT](https://www.nature.com/articles/s41597-022-01905-2) | Correspondencia de adquisición con la piel HRA sin verificar. La comprobación geométrica de la pose tampoco pasó. |
| NLM Visible Human Project y VOXEL-MAN SIO | La NLM publica las imágenes originales de modalidades diferentes. SIO aporta máscaras del torso del mismo sujeto bajo CC BY 4.0. [Adquisiciones NLM](https://www.nlm.nih.gov/research/visible/getting_data.html) · [SIO](https://zenodo.org/records/15882019) | Las imágenes originales requieren segmentación y trazabilidad hasta la versión de piel usada. SIO carece de esqueleto completo. |

**Comprobación BoneHub–HRA v1.5.** Se leyeron siete STL masculinos de la revisión fijada y los límites de sus homólogos en el GLB de HRA. El ajuste usa los centros de caja de T1, T12, L1 y ambos fémures. Las dos tibias quedaron reservadas para comprobación. Los centros de caja son referencias geométricas aproximadas. La distancia T1–L1 fue de 320,28 mm en BoneHub y 316,13 mm en HRA. La separación tibial fue de 273,55 mm y 325,02 mm, respectivamente. El ajuste rígido dio 35,85 mm RMS en las tibias y el ajuste con escala uniforme dio 34,80 mm RMS. Reproducir con `python3 scripts/audit-body-overlay.py /ruta/al/3d-vh-m-united.glb --bonehub-stl /ruta/a/las/siete/mallas`.

**Resultado:** ninguno de los candidatos verificados cumple todos los requisitos. No se evaluaron cruces de una superposición BoneHub completa porque la cobertura, la adquisición y la alineación ya impedían aceptarla. Report QA conserva la vista HRA de tres superficies.

### Adquisición original del Visible Human Male y espacio de la piel HRA

| Serie | Evidencia comprobada | Consecuencia para la segmentación |
|---|---|---|
| CT congelado | El índice original de NLM contiene 1 877 archivos `c_vm*.fro.Z` numerados de 1006 a 2882. El README identifica la serie corporal y matrices de 512 × 512. Se descargaron `c_vm1259.fro.Z` y `c_vm1260.fro.Z` y ambos tienen SHA-256 `f39201231ba480990eaec173c9b3ce8105eed609fe981b3c46cac26a0cea0f32`, tal como anticipa el registro de un corte perdido y sustituido por un duplicado. [Archivos NLM](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/frozenCT/index.html) · [Conversión IDC](https://github.com/ImagingDataCommons/NLM-Visible-Human-Project-DICOM-Conversion#ct-images) | Candidato para extraer hueso en el espacio del CT. Los nombres consecutivos no garantizan planos anatómicos distintos. |
| CT previo a congelación | IDC conserva el número de corte en `SliceLocation` y distingue las adquisiciones normal y congelada. El procedimiento retira los campos heredados de posición y orientación del gantry al convertir ambas. [Conversión IDC](https://github.com/ImagingDataCommons/NLM-Visible-Human-Project-DICOM-Conversion#ct-images) | Adquisición distinta. El número del corte no proporciona una transformación tridimensional al espacio HRA. |
| Criocortes digitales y película de 70 mm | El índice digital de NLM contiene 1 878 entradas numeradas de 1001 a 2878. El informe de conversión documenta imágenes parciales, pérdidas de corte y archivos vacíos. IDC asigna otro marco de referencia a la película de 70 mm porque su registro respecto a la serie digital no está confirmado. [Archivos digitales NLM](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/Fullcolor/fullbody/index.html) · [Conversión IDC](https://github.com/ImagingDataCommons/NLM-Visible-Human-Project-DICOM-Conversion#conversion-of-cryosection-images) | Las series requieren verificación de coordenadas y continuidad antes de transferir etiquetas entre ellas. |

Se compararon los accesores brutos de la piel independiente `VH_M_Skin.glb` versión 1.2 con los del nodo `VH_M_skin` del GLB combinado HRA v1.5. Coincidieron byte a byte sus 92 659 posiciones y 555 942 índices. El GLB independiente no declara transformaciones de nodos. La ficha oficial documenta modificaciones de la piel para dejar espacio alrededor de la pantorrilla y del tobillo. Los metadatos públicos y el GLB revisados no dan una transformación de la cuadrícula de CT o criocortes a esta malla editada. [Activo independiente](https://ccf-ontology.hubmapconsortium.org/objects/v1.2/VH_M_Skin.glb) · [Ficha NIH](https://3d.nih.gov/entries/3DPX-021016?version=1)

**Resultado:** la adquisición ofrece una base de segmentación en su propio volumen, pero el registro verificable en las coordenadas de la piel HRA y la cobertura completa por hueso siguen pendientes. Esta comprobación usó índices, dos cortes originales de CT y los GLB de piel. No se descargó ni segmentó todo el volumen. Para un piloto en el espacio de HRA, obtener de la fuente la procedencia de la serie y su transformación, o reconstruir un registro explícito por bloques y pose con referencias de control independientes. Usar una piel derivada del mismo volumen que el esqueleto sería una alternativa para una escena nueva, con validación propia y un alcance distinto al de la piel HRA. No hubo superposición nueva en Report QA.

### Búsqueda de transformación oficial y ensayo regional SIO–HRA

Se revisaron la biblioteca y el repositorio de objetos HRA, la ficha NIH de la piel, la publicación del marco espacial de HRA, la conversión DICOM de IDC y el método de registro del Visible Human publicado por VOXEL-MAN. Las fuentes revisadas no ofrecieron una matriz, un campo de deformación ni puntos de control que reproduzcan el paso del CT original a `VHMSkinV1.1`. VOXEL-MAN documenta la alineación del CT con las imágenes fotográficas por bloques y puntos de referencia. Esa alineación tiene como destino su volumen fotográfico y no identifica el espacio de la piel editada de HRA. [Biblioteca HRA](https://humanatlas.io/3d-reference-library) · [Marco espacial de HRA](https://pmc.ncbi.nlm.nih.gov/articles/PMC10043028/) · [Conversión IDC](https://github.com/ImagingDataCommons/NLM-Visible-Human-Project-DICOM-Conversion) · [Método VOXEL-MAN](https://www.virtual-body.org/media/pommert-medical-image-analysis-2001.pdf)

Se probaron ajustes rígidos independientes del torso superior, torso inferior y región lumbosacra. El script lee los 774 TIFF de etiquetas del volumen SIO de 1 mm del mismo donante. Usa centros de cajas de etiquetas como referencias geométricas y los compara con las mallas correspondientes de HRA v1.5. Se reservaron tres estructuras por región. Los grupos de ajuste son regiones de la prueba, sin pretensión de reproducir los cuatro bloques originales de la adquisición. [Volumen SIO](https://zenodo.org/records/15882019)

| Región | Referencias de ajuste | RMS de ajuste | Referencias reservadas | RMS reservado |
|---|---|---:|---|---:|
| Tórax superior | T1, T4, T6 | 4,77 mm | T2, T3, T5 | 5,10 mm |
| Tórax inferior | T7, T10, T12 | 1,34 mm | T8, T9, T11 | 4,31 mm |
| Lumbosacra | L1, L3, L5 y sacro | 5,33 mm | L2, L4 y cóccix | 9,08 mm |

El cóccix reservado se desvió 15,40 mm. Al evaluar el mismo centro con los ajustes adyacentes, la discrepancia entre las dos posiciones predichas fue de 8,01 mm en T6 y 3,69 mm en T12. Estos resultados son una comprobación regional aproximada, insuficiente para validar la continuidad entre bloques y además limitada al torso. Reproducir con `python3 scripts/audit-sio-hra-registration.py /ruta/a/VOXEL-MAN_segmented-internal-organs.zip /ruta/al/3d-vh-m-united.glb`.

**Resultado:** se rechazó la transformación regional. No se comprobó ausencia de cruces en un esqueleto completo y Report QA conserva la vista anterior. Antes de probar una transformación nueva se necesitan correspondencias anatómicas homólogas distribuidas dentro y entre bloques y segmentaciones de cabeza y extremidades con trazabilidad al mismo volumen.

### Máscaras adicionales y control independiente de continuidad

- **SIO, mismo volumen.** La lista de etiquetas incluye húmero, radio y cúbito bilaterales, manos agrupadas y segmentos proximales de ambos fémures. La cuadrícula abierta de 774 cortes cubre el torso y carece de máscaras de cráneo, piernas distales y pies. El publicador sigue indicando que la sección de cabeza y cuello está en preparación. [Lista de etiquetas](https://www.virtual-body.org/segmented-internal-organs/) · [Disponibilidad por región](https://www.virtual-body.org/segmented-internal-organs/faq/)
- **VOXEL-MAN Brain and Skull y Upper Limb.** Las descargas públicas son navegadores interactivos con licencia CC BY-NC-ND 4.0. El registro de descarga no aporta máscaras reutilizables en la cuadrícula de SIO ni derechos comerciales de adaptación. **BLOCKED** para este uso. [Descargas y licencia](https://www.virtual-body.org/3d-navigators/downloads/)
- **BoneHub y HRA.** BoneHub ofrece máscaras bajo CC BY 4.0, pero en la serie de CT alineado de Denver. El catálogo agrupa estructuras del cráneo y documenta datos incompletos en el codo. HRA publica referencias de rodilla del mismo sujeto, pero el volumen SIO termina antes de los cóndilos distales. Estos puntos no se pueden emparejar directamente con ese volumen. [Máscaras y limitaciones BoneHub](https://huggingface.co/datasets/BoneHub/visible-human-3d-models/blob/main/README.md) · [Referencia HRA de rodilla](https://3d.nih.gov/entries/3DPX-021004)

Se corrigió el sentido del eje anteroposterior de SIO respecto al ensayo preliminar. La fila aumenta hacia el esternón, cuyo centro de caja está en la fila 222, frente a la 85 del sacro. Las columnas se comprobaron con el orden de ambos fémures. Los resultados del ensayo preliminar se conservan como registro histórico.

El nuevo ensayo por regiones usa centros de caja de las bandas anterior y posterior de 2 mm de cada máscara SIO y la malla HRA de la misma vértebra o hueso. Son referencias geométricas sobre estructuras homólogas, pendientes de revisión puntual anatómica. Se reservaron tres estructuras completas por región. T6 y T12 quedaron fuera de **ambos** ajustes adyacentes para comprobar sus límites de forma independiente.

| Región | Referencias usadas | RMS reservado |
|---|---|---:|
| Tórax superior | T1, T3, T5 | 2,01 mm |
| Tórax inferior | T7, T9, T11 | 3,38 mm |
| Lumbosacra | L1, L3, L5 y sacro | 11,81 mm |

La discrepancia máxima entre ajustes adyacentes fue de 4,80 mm en los puntos reservados de T6 y de 4,55 mm en T12. El punto posterior del cóccix, también reservado, difirió 26,41 mm de la malla HRA. Los datos disponibles no validan continuidad de una superposición corporal completa. Reproducir con `python3 scripts/audit-sio-hra-registration.py /ruta/a/SIO.zip /ruta/a/3d-vh-m-united.glb --profiles`. Esta modalidad necesita el binario de posiciones, además de la cabecera GLB. No se instaló una superposición nueva en Report QA.
