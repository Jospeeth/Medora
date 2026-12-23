# Próxima tarea

## Entrega activa · Consolidación del visor anatómico

Los botones de giro y el selector de respaldo ya se probaron. Se añadieron vistas anatómicas y tolerancia al toque en esqueleto, nervioso y muscular. Repetir giros largos y perfilar la escena nerviosa en Report QA para localizar el descenso observado de cadencia en un giro. Medir tiempo de carga y memoria antes de cambiar geometría o introducir LOD. [Pruebas](TESTING.md#vistas-anatómicas-y-precisión-de-selección--report-qa)

## Aceptación educativa dentro de la etapa de anatomía

Usar las lecciones de fundamentos, regiones y cavidades ya incluidas en desarrollo. Registrar la revisión médica y editorial por versión antes de promover contenido a Release.

| Orden | Comprobación | Evidencia de aceptación |
|---|---|---|
| 1 | Completar las tres lecciones y revisar una respuesta incorrecta | Resultado y retroalimentación coherentes con el contenido versionado. Identificar la actividad, el idioma y la compilación en el registro de pruebas. |
| 2 | Reanudar una actividad tras cerrar y relanzar la app con la red bloqueada | Se conserva el punto de reanudación. Verificar la integridad de SQLite y que las sesiones y revisiones previas siguen disponibles. |
| 3 | Recorrer los controles en ES/EN y temas claro y oscuro con texto ampliado | Las instrucciones, la selección, la retroalimentación y los controles de avance se leen y activan. Registrar la prueba de VoiceOver y cualquier control pendiente. |
| 4 | Comprobar el vínculo con Memory Lab | La actividad existente que admite repaso conserva su ID, calendario y revisiones al repetir o corregir un error. |

Al pasar esta entrega, preparar un piloto de dominio para un solo objetivo de la unidad 6A. Definir evidencia suficiente, regla de repetición y explicación de la dificultad antes de proponer cambios de datos o interfaz. Reutilizar actividades, intentos y FSRS y conservar los IDs existentes.

## Fase 6E · Aceptación del examen final

El informe muestra los resultados originales de los once sistemas. El plan prioriza los errores pendientes, permite consultarlos en el tutor y se recalcula tras cada corrección con el mismo registro local del intento.

- Completar la aceptación con VoiceOver y modo avión en un iPhone físico.
- Completar la revisión médica humana del examen acumulativo antes de habilitarlo en producción.

## Fase 6A · Fundamentos y esqueleto completo en 3D

El atlas esquelético y la simulación de rodilla ya están implementados. La unidad de niveles de organización, regiones y cavidades está disponible en desarrollo. Queda completar su aceptación en iOS y la revisión anatómica profesional.

Primera unidad de Anatomía en **Aprender** y primer atlas en **Explorar**. La orientación general cubre células, los cuatro tejidos básicos, órganos, sistemas, regiones y cavidades. La exploración parte del esqueleto adulto en 3D.

- **Esqueleto.** Incluir cráneo, columna, caja torácica, pelvis, extremidades superiores e inferiores, manos y pies. Permitir alternar entre vista completa y regional, rotar, acercar, seleccionar y aislar huesos. Incluir práctica de identificación y flexión y extensión didácticas de la rodilla.
- **Modelos 3D.** Evaluar las mallas individuales y compuestas del archivo oficial de BodyParts3D. Antes de incorporar un modelo, comprobar la cobertura por región, la correspondencia con cada estructura, la procedencia, la atribución y el rendimiento en iOS. Mantener la revisión anatómica registrada.
- **Órganos.** Introducir cada órgano con una vista completa y una simulación de su función visible en el modelo. Las capas internas deben corresponder a las estructuras que intervienen en esa simulación. Consultar la cobertura y revisión documentadas de cada modelo antes de presentarlo como completo.
- **Simulación.** Vincular cada control a una respuesta observable. Incluir pausa, avance por pasos y etiquetas para explicar qué cambia. Identificar los parámetros y resultados como didácticos.
- **Verificación.** Español e inglés, temas claro y oscuro, modelos y simulaciones disponibles sin red, y recuperación de la sesión al cerrar la app. Conservar los identificadores y el historial de estudio y FSRS.

## Handoff del piloto de aprendizaje

Completar la lectura y activación de respuestas con VoiceOver y la aceptación completa de las actividades de la unidad 6A antes de ampliar el catálogo. Se comprobó la apertura de ambos pilotos en las cuatro combinaciones de idioma y apariencia y la reanudación intermedia del piloto clínico tras reiniciar iOS. [Pruebas](TESTING.md) · [Roadmap](ROADMAP.md)

Consultar los avances por sistema en la [matriz](FEATURE_MATRIX.md) y las revisiones de trayectorias digestivas y urinarias y de la unión entre bulbo y médula en el [registro médico](MEDICAL_CONTENT_VALIDATION.md). [Descarga oficial BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [Licencia](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

Para Endocrino, el primer alcance candidato es el eje hipotálamo–hipófisis–tiroides con retroalimentación didáctica. Reutilizar el visor 3D y verificar la procedencia de cada malla antes de incorporarla. El archivo BodyParts3D local contiene hipófisis y componentes hipotalámicos. La malla tiroidea candidata está en el GLB visceral local de Z-Anatomy y requiere confirmar su atribución específica. [Fisiología del eje tiroideo](https://openstax.org/books/anatomy-and-physiology/pages/17-4-the-thyroid-gland) · [Licencia BodyParts3D](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/README_e.html)

El eje tiroideo está implementado en desarrollo. Se eligió la tiroides del atlas SPL, con términos y atribución registrados en [licencias](ASSET_LICENSES.md). Queda la revisión médica y anatómica antes de publicarlo.

## Continuidad del atlas ampliado

El índice de Aprender usa los catálogos 3D y el currículo existente. Los destinos que requieren revisión conservan su acceso exclusivo en desarrollo. Explorar muestra los visores y los laboratorios están en Aprender. El registro por sistema figura en la ampliación del roadmap.

La entrega anatómica tegumentaria permanece abierta como investigación. Auditar la malla de superficie candidata con sus derechos por activo y comprobar su escala, orientación y puntos anatómicos contra el atlas esquelético. Registrar la transformación y los resultados antes de exponer una capa corporal. El corte local se mantiene como recurso esquemático. Después, medir el coste de combinar ambas capas en iOS y revisar el modelo con un profesional.

Los cortes locales del OBJ de piel FJ2810 confirmaron cruces con el cóccix suplementario. Dos estimaciones de orientación basadas solo en perfiles del sacro redujeron la brecha pero mantuvieron cruces en siete de ocho cortes sagitales. Buscar correspondencias sacras homólogas revisadas o un conjunto del mismo sujeto que incluya piel, sacro y cóccix. Volver a comprobar el registro de los 206 huesos antes de habilitar la capa en Report QA. [Resultados de orientación](docs/MEDICAL_SOURCES.md#comprobación-de-orientación-con-perfiles-del-sacro)

El conjunto HRA Male-united v1.5 ofrece piel, sacro y cóccix del mismo sujeto sin cruces detectados. La vista de tres capas de Report QA reutiliza el visor compartido. Completar su revisión anatómica humana, VoiceOver, texto ampliado y perfil de rendimiento antes de ampliar el piloto. Se rechazó la superposición global con BodyParts3D tras detectar cruces al evaluar los 206 huesos. La siguiente opción es un esqueleto completo de la misma adquisición y pose, o un registro articulado con referencias anatómicas revisadas. [Resultados de registro global](docs/MEDICAL_SOURCES.md#registro-global-sobre-el-atlas-de-206-huesos) [Recurso y comprobación](docs/MEDICAL_SOURCES.md#conjunto-alternativo-del-mismo-sujeto)

La auditoría de continuidad confirmó once módulos en desarrollo y seis en Release, con los recursos históricos localizados conservados. Usar el [inventario por sistema](FEATURE_MATRIX.md#inventario-anatómico-y-control-de-regresiones) para aceptar cambios en Explorar, búsqueda y simulaciones. La ampliación de la superficie corporal se reabre con activos verificables y continuidad comprobada. Tramitar la revisión profesional y editorial de los cinco módulos de vista previa antes de ampliar su distribución.

La búsqueda de un esqueleto de la misma adquisición y pose descartó la cobertura de HRA v1.5–v1.9 y la superposición global de BoneHub. El siguiente dato necesario es un mapa óseo completo de la adquisición de la piel HRA, con su registro documentado. [Fuentes y comprobación de pose](docs/MEDICAL_SOURCES.md#búsqueda-de-un-esqueleto-completo-compatible-con-la-piel-hra)

La revisión de la adquisición original confirmó un corte duplicado en el CT congelado y verificó la identidad geométrica de la piel usada por Medora con el recurso independiente HRA. Para segmentar en las coordenadas de esa piel falta una transformación verificable desde la serie original y una comprobación de cobertura por hueso. [Adquisición y espacio HRA](docs/MEDICAL_SOURCES.md#adquisición-original-del-visible-human-male-y-espacio-de-la-piel-hra)

El nuevo ensayo con referencias anteriores y posteriores de estructuras homólogas corrigió la orientación de SIO. Persisten discrepancias en T6 y T12 reservadas y en el cóccix. No se verificaron máscaras compatibles de cráneo y extremidades distales en la misma cuadrícula. Priorizar la obtención de las máscaras originales y de referencias homólogas revisadas, o segmentar esas regiones desde una adquisición trazable antes de volver a evaluar cruces. [Comprobación por regiones](docs/MEDICAL_SOURCES.md#máscaras-adicionales-y-control-independiente-de-continuidad)
