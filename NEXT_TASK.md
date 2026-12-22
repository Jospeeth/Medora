# Próxima tarea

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

La siguiente entrega anatómica es la fase tegumentaria. Auditar la malla de superficie candidata con sus derechos por activo y comprobar su escala, orientación y puntos anatómicos contra el atlas esquelético. Registrar la transformación y los resultados antes de exponer una capa corporal. El corte local se mantiene como recurso esquemático. Después, medir el coste de combinar ambas capas en iOS y revisar el modelo con un profesional.

La primera comprobación del OBJ de piel FJ2810 encontró discrepancias craneofaciales. Revisar la superficie y las aberturas en ambos temporales, ambos cigomáticos y el esfenoides en vistas frontal y lateral, y repetir la comprobación de los 206 huesos antes de integrar la capa. El procedimiento y los resultados están en [fuentes médicas](docs/MEDICAL_SOURCES.md#resultado-de-la-comprobación-de-registro).

La auditoría de continuidad confirmó once módulos en desarrollo y seis en Release, con los recursos históricos localizados conservados. Usar el [inventario por sistema](FEATURE_MATRIX.md#inventario-anatómico-y-control-de-regresiones) para aceptar cambios en Explorar, búsqueda y simulaciones. La siguiente ampliación sigue siendo la superficie tegumentaria registrada. Tramitar la revisión profesional y editorial de los cinco módulos de vista previa antes de ampliar su distribución.
