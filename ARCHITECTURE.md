# Arquitectura

Expo Router define las rutas en `src/app`. Los módulos de `src/features` presentan las experiencias de estudio, memoria y laboratorio. `src/content` contiene catálogos versionados y datos científicos independientes de interfaz. `src/shared` reúne los componentes y temas visuales.

El proveedor de estudio coordina SQLite, preferencias, puntos de reanudación y resultados. SQLite conserva cada sesión por identificador y versión de lección. Memory Lab mantiene sus tablas de FSRS y de corrección de errores. Molecular Lab incorpora una lección al catálogo existente y utiliza el mismo flujo y esquema SQLite.

Los diagramas 2D son activos incluidos en la aplicación. La vista 3D de L-alanina proyecta coordenadas tridimensionales con rotación, perspectiva y orden de profundidad. El modelo cardíaco conserva su visor Expo GL.

El simulador cardíaco separa el modelo matemático de las curvas y los controles. Los parámetros son estado de la pantalla. El laboratorio lee las preferencias globales y no necesita cambios en el esquema SQLite.

El ECG reutiliza el catálogo de lecciones y las sesiones versionadas. El trazado se define en contenido, la gráfica y el cursor viven en la funcionalidad de ECG y la misma gráfica se usa en la evaluación y el repaso de errores.

Clinical Lab usa el catálogo y los contratos existentes de sesiones. El módulo clínico presenta hallazgos por etapa y reutiliza los puntos de reanudación, la puntuación y el repaso de errores. Las decisiones, las alternativas justificadas y las fuentes residen en el contenido versionado.

Cada caso tiene su propio identificador y punto de reanudación. El caso de palpitaciones reutiliza el gráfico del ECG con coordenadas sintéticas propias y conserva la misma evidencia al repasar una decisión en Memory Lab.

El caso de disnea reutiliza el motor del ciclo cardíaco y el gráfico de presiones. El perfil esquemático de obstrucción cambia el pico de presión ventricular durante la eyección y conserva los tiempos y el volumen del modelo de referencia.

Clinical Lab y Memory Lab comparten la selección de evidencia interactiva por etapa. El caso de tamiz neonatal usa el visor de láminas locales de Molecular Lab para comparar dos aminoácidos del catálogo.

El caso de soplo continuo usa el visor 3D local y los identificadores anatómicos de la lección de corazón. Clinical Lab y Memory Lab muestran la misma comparación de los grandes vasos.

El caso de cadera usa un encuadre regional de la lámina esquelética local. Sus marcadores y filas seleccionan el mismo hueso. Clinical Lab y Memory Lab reutilizan el encuadre sin modificar el catálogo de ejercicios de osteología.

Memory Lab habilita las tarjetas clínicas cuando encuentra una sesión completada de la versión correspondiente. El acceso desde el resultado del caso abre su mazo y sus errores. La cola global comparte los identificadores, las revisiones y el calendario FSRS del mazo.

El caso de pulso rápido reutiliza EcgTrace y el motor del ciclo en etapas consecutivas. El trazado sintético y el ciclo rápido usan la misma frecuencia. Memory Lab muestra la evidencia de la etapa correspondiente al repasar errores.

El caso de tórax usa el encuadre regional de la lámina y el visor cardíaco con selección de cavidades. Clinical Lab y Memory Lab reutilizan cada vista a partir del identificador de evidencia de la etapa.

Las tarjetas clínicas visuales pueden referenciar un aminoácido local. Memory Lab reutiliza el modo de identificación de Molecular Lab para ocultar el nombre hasta revelar la respuesta y usa el calendario FSRS compartido.

Memory Lab admite el trazado educativo del caso de conducción AV como tarjeta visual. El trazado de revisión y los marcadores interactivos comparten coordenadas, mientras que la tarjeta mantiene el identificador de versión y el calendario FSRS.

El caso de eyección compara curvas generadas por el motor cardíaco con frecuencia y volumen inicial fijos. La tarjeta visual reutiliza la curva del caso y el esquema compartido de revisiones FSRS.

El decimotercer caso y la tarjeta visual de su mazo comparten el visor de aurículas, el modelo local y la atribución. La variante de revisión destaca la estructura con los mismos controles de giro y aislamiento. El identificador y la versión de la tarjeta se usan en la cola FSRS.

El caso de hombro y su tarjeta de identificación comparten el encuadre regional de la lámina esquelética local. Los marcadores del caso se mantienen fuera del catálogo evaluado de osteología y la tarjeta se programa con el motor FSRS existente.

El caso de conducción AV 2:1 y sus tarjetas reutilizan las coordenadas del ECG y la comparación del ciclo a frecuencia ventricular observada e hipotética. El simulador mantiene fijo el volumen sistólico y el mazo comparte el historial FSRS.

El caso de presión diferencial reutiliza el encuadre torácico y el visor de grandes vasos. El mazo usa una variante de la lámina con un marcador costal y otra del visor con aislamiento de la aorta. Los identificadores se mantienen versionados y pasan al calendario FSRS común.

El caso de hiperpotasemia y su tarjeta visual comparten los puntos del ECG sintético. La comparación de glutamina y ácido glutámico usa los registros locales de Molecular Lab. La tarjeta de glutamina apunta al mismo registro por ID. El checkpoint clínico y las revisiones FSRS usan las tablas existentes.

El caso de Graves usa las estructuras locales de fenilalanina y tirosina, y compara dos escenarios generados por el motor de ciclo cardíaco. El mazo presenta la estructura de tirosina y la curva ventricular del escenario ilustrativo. Los checkpoints y las revisiones usan las tablas existentes.

El caso de homocistinuria reutiliza el visor de grandes vasos con un contexto pulmonar, y las fórmulas locales de cisteína y metionina. Sus tarjetas visuales apuntan por ID al tronco pulmonar y a la metionina. El progreso y el calendario FSRS se almacenan en las tablas existentes.

El caso de fragilidad ósea reutiliza el recorte regional de pelvis y fémures. El mazo usa ese mismo recorte con un solo marcador para identificar el fémur y comparte la estructura local de glicina con Molecular Lab. El checkpoint clínico y las revisiones conservan las tablas e identificadores existentes.

El caso de bloqueo de rama derecha reutiliza el gráfico del ECG para alternar dos derivaciones sintéticas sincronizadas y resaltar el QRS completo o su porción terminal. El visor utiliza las cavidades ventriculares del modelo incluido. El mazo reutiliza V1 y el ventrículo derecho por ID, y se programa en el calendario FSRS existente.

El caso de osteomalacia reutiliza la lámina de cadera para localizar el coxal y el gráfico de ECG para comparar dos intervalos QT sintéticos a la misma frecuencia. Sus tarjetas reutilizan el trazado prolongado y la lámina con un marcador coxal. El checkpoint y la programación FSRS usan el esquema local existente.

El caso de taponamiento reutiliza la curva ventricular y las cavidades 3D. La comparación cambia el volumen telediastólico y mantiene constantes la frecuencia y el volumen telesistólico. Las tarjetas visuales usan la curva de llenado reducido y la cavidad ventricular derecha. El checkpoint clínico y la programación FSRS usan las tablas locales existentes.

El caso de trauma pélvico añade un marcador clínico de la sínfisis púbica a la lámina regional. El simulador reutiliza el motor del ciclo para comparar el llenado y la frecuencia. Las tarjetas reutilizan el marcador y la curva de menor llenado con taquicardia. El checkpoint y el historial FSRS usan las tablas locales existentes.

El caso de infarto inferior reutiliza el gráfico de ECG para comparar III y aVL, el visor 3D para explorar las coronarias y la curva del simulador para comparar volúmenes a llenado inicial fijo. Cuatro tarjetas reutilizan el ECG de III, la coronaria derecha, la curva de menor eyección y una pregunta de texto. El checkpoint y la programación FSRS usan las tablas existentes.

El caso de neumotórax a tensión reutiliza la lámina torácica, el ECG sinusal de 120 latidos/min y el comparador de llenado ventricular a frecuencia fija. Memory Lab usa las mismas representaciones locales. Las tarjetas y el checkpoint se guardan en las tablas existentes.

El atlas esquelético lee dos GLB locales con el mismo decodificador que el visor cardíaco. La selección por toque consulta las caras proyectadas y existe una lista bilingüe como alternativa. Las regiones y el aislamiento limitan la geometría visible. La flexión de rodilla modifica las transformaciones visuales de las mallas y no escribe en el historial de estudio.

El laboratorio del corazón carga la malla completa incluida y usa el mismo motor del ciclo que el simulador de curvas. Una instantánea por fase determina las cuatro válvulas, la deformación de las valvas y la posición de los puntos de flujo. El laboratorio es de exploración y utiliza el esquema de persistencia existente.

El módulo respiratorio carga un GLB local por el visor existente. Una posición del ciclo determina tanto el descenso de la cúpula diafragmática como la expansión de los cinco lóbulos. La exploración permite seleccionar y aislar cada pieza por identificador. Su uso no modifica el esquema de SQLite.

`features/digestive` calcula la posición del contenido y de la contracción con el mismo reloj. El visor WebGL compartido aplica ambos al GLB local y la pantalla usa las mismas fases para los controles y las notas. El explorador digestivo no requiere migraciones ni escribe en el historial de estudio.

`features/urinary` calcula una secuencia compartida por la vista macroscópica y el esquema de la nefrona. El GLB local se carga mediante el visor WebGL existente. Explorar no crea sesiones ni modifica las tablas de progreso.

`features/nervous` separa el atlas macroscópico del esquema neuronal. El visor enfoca la región seleccionada al aislarla. Un reloj local sincroniza las etapas, el potencial y los indicadores del esquema. El módulo no escribe en las tablas de progreso.

## Motor de aprendizaje · piloto

`src/content/learning-pilots.json` reúne las actividades por ID y versión. `src/features/learning/engine.ts` valida los registros y resuelve respuestas y transiciones sin dependencias nativas. La pantalla de sesión existente abre un único reproductor para los pilotos desde **Aprender** en compilaciones de desarrollo. El catálogo valida las referencias a las estructuras de la lámina y del modelo de corazón antes de renderizar.

El reproductor guarda la actividad al avanzar mediante el checkpoint SQLite existente. Una tarjeta entra en la cola de Memory Lab tras su primera calificación, con un ID por versión y el mismo programador FSRS. Las sesiones del piloto quedan fuera de las estadísticas del currículo. Los registros requieren revisión profesional. [Contrato editorial](docs/CONTENT_SCHEMA.md)

## Contratos del catálogo inicial

El catálogo de osteología se valida al iniciar la app. Se comprueban los textos en inglés y español, las referencias HTTPS, la licencia y atribución del atlas, las coordenadas y la integridad de las referencias de cada pregunta.

SQLite aplica migraciones en una transacción. La versión inicial reconoce las tablas de Fase 1. La versión 2 vincula la sesión en curso con el identificador y la versión de su lección. Las pruebas cubren una instalación nueva, la actualización con datos existentes, la repetición y la reversión de una migración fallida. [Documentación de Expo SQLite SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/)

La migración 3 conserva las sesiones de osteología, guarda un punto de reanudación por lección y versión, y registra las nuevas respuestas al completar cada sesión. Los resultados previos conservan sus puntuaciones agregadas.

El planificador usa FSRS-6 con `ts-fsrs` 5.4.2, retención objetivo del 90 % y sin variación aleatoria de intervalos. [Guía del planificador](https://open-spaced-repetition.github.io/ts-fsrs/guide/)

El repaso de errores usa la última respuesta registrada por pregunta y versión. Una respuesta correcta en el repaso cierra ese error y un fallo posterior lo vuelve a abrir. El historial que solo contiene puntuaciones globales sigue disponible en el progreso y carece del detalle necesario para reconstruir errores individuales.
