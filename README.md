# Medora · prototipo iOS

## Ejecutar

Con Node 26, Xcode, CocoaPods y un simulador iOS:

```sh
npm ci
npm run check
npm test
npm run ios
```

La app inicia con seis pasos de configuración. Perfil permite editar las preferencias y cambiar idioma y apariencia. Desde Hoy, abre la lección del sistema esquelético, inspecciona sus marcadores, responde las tres preguntas y vuelve al panel. Aprender abre la misma lección, Explorar abre el atlas y Practicar abre la identificación directamente.

La ilustración, el contenido EN/ES, las preferencias, los puntos y el progreso funcionan localmente. La meta usa minutos estimados de actividades terminadas. La adaptación del atlas elimina el fondo para integrarlo con el visor. Conserva la geometría de la ilustración y agrega los marcadores como controles independientes.

## Fuentes

- [Divisiones del esqueleto](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-1-divisions-of-the-skeletal-system)
- [Cráneo](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull)
- [Caja torácica](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage)
- [Huesos del miembro inferior](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb)
- [Ilustración de dominio público](https://commons.wikimedia.org/wiki/File:Human_skeleton_front_-_no_labels.svg), Mariana Ruiz Villarreal y adaptación sin rótulos de Mikael Häggström. El contenido del prototipo tiene pendiente la revisión profesional.

## Herramientas del repositorio

`AGENTS.md` adapta las pautas de VEPO a Medora. `.agents/skills/` y `skills-lock.json` provienen de NEXO (VEPO).

## Verificación de la fase 1

Compilación Release verificada en iPhone 18 Pro simulado con iOS 27.2 y Metro apagado. La lección completa se recorrió en inglés y español, con apariencia clara y oscura. En cada combinación se verificaron la confirmación de respuestas, la explicación, el resultado y el retorno al panel. Se comprobó la reanudación de una sesión y la conservación del progreso tras cerrar la app. La validación en un iPhone físico queda pendiente.

## Persistencia y contenido de la fase 2

El catálogo de osteología se valida al iniciar la app. Se comprueban los textos en inglés y español, las referencias HTTPS, la licencia y atribución del atlas, las coordenadas y la integridad de las referencias de cada pregunta.

SQLite aplica migraciones en una transacción. La versión inicial reconoce las tablas de Fase 1. La versión 2 vincula la sesión en curso con el identificador y la versión de su lección. Las pruebas cubren una instalación nueva, la actualización con datos existentes, la repetición y la reversión de una migración fallida. [Documentación de Expo SQLite SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/)

En iPhone 18 Pro simulado, la actualización conservó las preferencias, las diez sesiones existentes y la respuesta guardada en Fase 1. El resultado final se guardó una sola vez. Una variante temporal de QA confirmó el error de desconexión de iOS (`-1009`) antes y después de cerrar el proceso, y completó el recorrido con la ilustración empaquetada y el progreso local. La compilación de entrega se generó sin esa instrumentación. El modo avión del sistema queda pendiente en un iPhone físico.

## Corazón en 3D y sesiones por lección

Aprender ofrece osteología y anatomía del corazón. Las dos lecciones usan el mismo flujo de identificación. El visor cardíaco gira con arrastre o botones, permite cambiar el zoom y destaca o aísla la estructura seleccionada. La pista textual y la lista de estructuras siguen disponibles como alternativas accesibles.

La migración 3 conserva las sesiones de osteología, guarda un punto de reanudación por lección y versión, y registra las nuevas respuestas al completar cada sesión. Los resultados previos conservan sus puntuaciones agregadas.

El modelo local procede de la adaptación OrganUI Heart de BodyParts3D. BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. La malla GLB se conserva sin cambios. Medora presenta el modelo como material educativo pendiente de revisión profesional. [Licencia de BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) · [Procedencia del GLB](https://github.com/organui/heart-3d/blob/main/docs/MODEL_PROVENANCE.md) · [NHLBI, recorrido de la sangre](https://www.nhlbi.nih.gov/health/heart/blood-flow)

La actualización se verificó sobre una base con doce sesiones y una lección de osteología en curso. En iPhone 18 Pro simulado, ambas lecciones se reanudaron tras cerrar el proceso y terminaron con 3/3. La variante temporal de QA confirmó el error de desconexión de iOS (`-1009`) antes y después de los reinicios. El modo avión del sistema en un iPhone físico queda pendiente.

## Memory Lab

En Practicar, Memory Lab ofrece seis tarjetas iniciales en español e inglés. Osteología usa ilustraciones con marcadores y corazón usa preguntas de recuerdo en texto. Las revisiones vencidas tienen prioridad sobre las tarjetas nuevas. Después de revelar la respuesta, el estudiante elige Otra vez, Difícil, Bien o Fácil. SQLite guarda en una transacción el estado FSRS, la fecha y la calificación. Se usa FSRS-6 con `ts-fsrs` 5.4.2, retención objetivo del 90 % y sin variación aleatoria de intervalos. [Guía del planificador](https://open-spaced-repetition.github.io/ts-fsrs/guide/)

El repaso de errores usa la última respuesta registrada por pregunta y versión. Una respuesta correcta en el repaso cierra ese error y un fallo posterior lo vuelve a abrir. El historial que solo contiene puntuaciones globales sigue disponible en el progreso y carece del detalle necesario para reconstruir errores individuales.

La prueba en iPhone 18 Pro simulado confirmó la conservación de las quince sesiones previas, las calificaciones de tarjetas de texto e imagen, el regreso de una tarjeta vencida con prioridad sobre tarjetas nuevas y la corrección de un error de Fase 3A después de reiniciar. La variante de QA devolvió el error de desconexión de iOS (`-1009`) en cada arranque.

## Molecular Lab

En Explorar, busca cualquiera de los 20 aminoácidos estándar por nombre, código o fórmula. Cada ficha presenta su estructura 2D, fórmula, cadena lateral y clasificación. La L-alanina también se puede explorar en 3D, con rotación, zoom y selección de átomos. La lección de identificación cubre los 20 aminoácidos, guarda las respuestas al avanzar y lleva los fallos a Memory Lab.

La [procedencia de activos](ASSET_LICENSES.md), el [estado de revisión científica](MEDICAL_CONTENT_VALIDATION.md) y las [pruebas](TESTING.md) se mantienen junto al [roadmap](ROADMAP.md).

## Ciclo cardíaco

En Explorar, abre Ciclo cardíaco para seguir un latido del corazón izquierdo. Puedes cambiar frecuencia y volumen telediastólico, tocar las gráficas para mover el cursor, reproducir en cámara lenta o saltar a un evento valvular. El cálculo ocurre en el dispositivo y la pantalla no guarda datos de estudio. La documentación científica y las limitaciones se registran en [MEDICAL_CONTENT_VALIDATION.md](MEDICAL_CONTENT_VALIDATION.md).

## ECG interactivo

En Explorar, abre ECG interactivo. Selecciona una anotación para resaltar P, PR, QRS, ST o T. Toca el trazado o usa los botones del cursor para recorrerlo. Los cinco ejercicios usan el mismo historial, reanudación y repaso de errores que el resto de Medora. El trazado es sintético y está empaquetado en la aplicación.

## Clinical Lab

En Practicar, abre Clinical Lab para explorar el caso de fatiga al subir escaleras. Elige el estudio inicial, decide cómo evaluar las reservas de hierro e integra los resultados en un diagnóstico. El caso es ficticio, la historia se revela por etapas y cada alternativa tiene retroalimentación. Las respuestas se guardan en SQLite y los errores aparecen en Memory Lab.
