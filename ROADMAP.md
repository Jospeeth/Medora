# Roadmap

| Fase | Alcance | Estado |
|---|---|---|
| 1–2 | Navegación, osteología y persistencia offline | Implementado |
| 3A | Motor compartido y corazón en 3D | Implementado |
| 3B | Memory Lab con FSRS y repaso de errores | Implementado |
| 4 | Molecular Lab con 20 aminoácidos en 2D, L-alanina en 3D y evaluación | Implementado. Validación registrada en TESTING.md |
| 5 | Ciclo cardíaco, ECG y veintiséis casos clínicos ficticios | Implementados. Revisión profesional pendiente |
| 6A | Anatomía general y atlas del esqueleto axial y apendicular en 3D | Atlas y rodilla implementados. Fundamentos, regiones y cavidades disponibles en desarrollo, pendientes de revisión profesional |
| 6B | Biomecánica articular, sistema muscular, corazón y pulmones completos en 3D con simulaciones | Corazón y pulmones implementados. Atlas muscular y simulación del codo disponibles en desarrollo |
| 6C | Sistemas digestivo, urinario y nervioso central en 3D. Sistema endocrino | Digestivo, urinario y nervioso central implementados. Eje tiroideo disponible en desarrollo, pendiente de revisión médica |
| 6D | Sistemas linfático e inmunitario, tegumentario y reproductor | Atlas linfático y drenaje izquierdo disponibles en desarrollo. Piel y termorregulación disponibles en desarrollo. Reproductor y ciclo menstrual disponibles en desarrollo |
| 6E | Exámenes y tutor local con fuentes | Diez simulacros con tutor local de errores disponibles en desarrollo, incluido el examen final de los once sistemas con informe de resultados y repaso personalizado |

## Desarrollo de anatomía humana

La ruta de **Aprender** introduce los conceptos y organiza las lecciones por sistemas. **Explorar** ofrece dos formas de orientarse en el atlas, por región y por sistema. Una estructura puede aparecer en ambas vistas con el mismo identificador y progreso.

La primera unidad cubre células y tejidos (epitelial, conectivo, muscular y nervioso), órganos y sistemas. El mapa regional comprende cabeza, cuello, tronco y extremidades. El mapa de cavidades distingue la dorsal (craneal y vertebral) y la ventral (torácica y abdominopélvica).

Para cada sistema, las primeras lecciones incluyen estructuras identificables, relaciones espaciales, funciones y ejercicios con retroalimentación. La exploración anatómica usa modelos 3D verificables, con vista completa, rotación, zoom, selección y aislamiento. Las láminas 2D sirven como apoyo para histología y esquemas. Cada órgano que se incorpore incluye un modelo completo y al menos una simulación didáctica de su función conectada con la anatomía visible.

Las simulaciones se entregan por sistema. Para el corazón, flujo, válvulas y sístole/diástole coordinados. Para el respiratorio, movimiento del diafragma y expansión pulmonar. Para el digestivo, tránsito y peristalsis. Para el urinario, recorrido de la orina y filtración esquemática. La biomecánica del esqueleto usa movimientos articulares, empezando por flexión y extensión de la rodilla.

El siguiente alcance se describe en [NEXT_TASK.md](NEXT_TASK.md).

## Motor de aprendizaje reutilizable

Piloto de desarrollo con identificación anatómica y un caso simulado de laboratorio. Validar gestos y VoiceOver en iOS, reanudación y repaso antes de ampliar la cobertura. Usar la revisión profesional y el registro de procedencia como condiciones para incorporar lecciones del piloto al currículo publicado.

## Ampliación del atlas después de 6E

Se mantienen los hitos anteriores y las restricciones editoriales de cada visor. El estado se registra sobre modelos seleccionables y contenidos verificables. Una etiqueta de catálogo o una simulación esquemática no certifica la cobertura anatómica.

| Secuencia | Unidad | Estado y alcance que falta |
|---|---|---|
| 1–3 | Consolidación, retirada de Estructuras 2D, búsqueda en Aprender | En desarrollo. Catálogos conectados con el buscador y destinos 3D. La lámina sigue disponible dentro de las lecciones que la usan. |
| 4 | Tegumentario | Parcialmente implementado. Corte local de las tres capas, folículo, glándulas y vasos. Pendiente de recursos para superficie corporal registrada, vello y uñas, terminaciones y receptores, tejido adiposo, distintos cortes y tonos, y controles de capa y transparencia. |
| 5 | Esqueleto y músculo | Parcialmente implementado. 206 huesos indexados, regiones y rodilla. Atlas muscular bilateral parcial y codo en desarrollo. Pendientes articulaciones y sus ligamentos, cartílago, estructuras internas y médula ósea. Ampliar músculo superficial y profundo de cabeza, cara, cuello, tórax, abdomen, espalda y extremidades, tendones, fascias, origen, inserción y contracción. |
| 6 | Cardiovascular | Parcialmente implementado. Corazón, cavidades, válvulas, vasos proximales, flujo y ciclo. Pendientes anatomía interna completa, árboles arterial, venoso y coronario, capilares representativos y continuidad pulmonar y sistémica. |
| 7 | Nervioso | Parcialmente implementado. Encéfalo, cerebelo, tronco, médula y transmisión didáctica. Ampliar lóbulos y anatomía interna, nervios craneales y periféricos, plexos, simpático y parasimpático, neurona y conexiones. |
| 8 | Respiratorio | Parcialmente implementado. Lóbulos, vía aérea proximal y diafragma animado. Pendientes cavidad nasal, senos, faringe, laringe detallada, árbol bronquial distal, bronquiolos, alvéolos, pleura e intercambio gaseoso. |
| 9 | Digestivo | Parcialmente implementado. Tránsito del esófago al recto, intestinos, apéndice y algunos accesorios. Pendientes cavidad oral, dientes, lengua, salivales, hígado, canal anal, capas internas y ampliación de la fisiología digestiva. Mantener vesícula y páncreas en el atlas. |
| 10 | Urinario | Parcialmente implementado. Riñones, uréteres, vejiga, uretra y filtración esquemática. Pendientes corteza y médula seleccionables, nefrona tridimensional y transición entre escalas. |
| 11 | Endocrino | Parcialmente implementado. Hipotálamo, hipófisis y tiroides en desarrollo. Pendientes pineal, paratiroides, suprarrenales, páncreas endocrino, gónadas, otros tejidos endocrinos y regulación hormonal adicional. |
| 12 | Linfático e inmunitario | Parcialmente implementado. Bazo, timo, ganglios y drenaje representativo. Pendientes red de vasos y ganglios, amígdalas, médula ósea, tejidos linfoides y células inmunitarias. |
| 13 | Reproductor | Parcialmente implementado. Anatomía interna y ciclo menstrual en desarrollo. Pendientes órganos externos, relaciones pélvicas completas, glándulas y fisiología adicional para ambos atlas. |
| 14 | Sensorial | Pendiente de recursos anatómicos. Ojo, oído externo, medio e interno, sistema vestibular, olfato, papilas gustativas y receptores táctiles. Los huesecillos existentes conservan sus IDs del atlas esquelético. |
| 15 | Anatomía regional y microanatomía | Pendiente de recursos anatómicos. Dientes, tejidos conectivos, membranas, cavidades, mesenterios, fascias, topografía regional, histología, tejidos y células con navegación entre escalas. |
| 16 | Integración | Pendiente. Referencia anatómica común con registro de escala, orientación y puntos de control. Ocultamiento individual, opacidad, capas, vistas ortogonales, cortes, disección, vista explosionada y combinación de sistemas. |
| 17 | Rendimiento | En desarrollo. Las mediciones anteriores de envío a Expo GL se conservan en TESTING.md. Falta un perfil comparable por escena y combinación con presentación, P95, memoria, carga y térmica en dispositivos representativos. Incorporar LOD, descarte, instancias, carga y compresión o calidad adaptativa cuando las mediciones justifiquen cada técnica. |
| 18 | Aceptación | Pendiente de validación. Revisión anatómica humana, derechos comerciales por activo, validación editorial, pruebas funcionales, accesibilidad, offline y rendimiento por estructura y sistema. |

El inventario seleccionable por ID se deriva de [los catálogos del visor](src/content/anatomy-viewer-catalog.ts) y del [inventario esquelético](src/content/skeleton-atlas.json). Las anotaciones conservan la procedencia de cada activo y su situación editorial en [licencias](ASSET_LICENSES.md) y [validación médica](MEDICAL_CONTENT_VALIDATION.md).
