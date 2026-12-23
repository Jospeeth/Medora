# Pruebas

- `npm run check` verifica TypeScript. `npm test` verifica SQLite, progreso, FSRS y recursos moleculares.
- `npm run ios` arranca el proyecto local. La validación Release se ejecuta en simulador con Metro apagado.
- Para Molecular Lab, comparar los recuentos de sesiones y repasos antes y después de actualizar. Abrir láminas 2D, rotar L-alanina en 3D y contestar una pregunta. Cerrar el proceso y reanudar la respuesta guardada. Completar y comprobar resultado y cola de errores.
- La variante de QA verifica el error de desconexión `-1009` en cada arranque. El modo avión del sistema queda pendiente en un iPhone físico.

## Fases 1–3

- **Fase 1.** Compilación Release verificada en iPhone 18 Pro simulado con iOS 27.2 y Metro apagado. La lección completa se recorrió en inglés y español, con apariencia clara y oscura. En cada combinación se verificaron la confirmación de respuestas, la explicación, el resultado y el retorno al panel. Se comprobó la reanudación de una sesión y la conservación del progreso tras cerrar la app. La validación en un iPhone físico queda pendiente.
- **Fase 2.** En iPhone 18 Pro simulado, la actualización conservó las preferencias, las diez sesiones existentes y la respuesta guardada en Fase 1. El resultado final se guardó una sola vez. Una variante temporal de QA confirmó el error de desconexión de iOS (`-1009`) antes y después de cerrar el proceso, y completó el recorrido con la ilustración empaquetada y el progreso local. La compilación de entrega se generó sin esa instrumentación. El modo avión del sistema queda pendiente en un iPhone físico.
- **Fase 3A.** La actualización se verificó sobre una base con doce sesiones y una lección de osteología en curso. En iPhone 18 Pro simulado, ambas lecciones se reanudaron tras cerrar el proceso y terminaron con 3/3. La variante temporal de QA confirmó el error de desconexión de iOS (`-1009`) antes y después de los reinicios. El modo avión del sistema en un iPhone físico queda pendiente.
- **Fase 3B.** La prueba en iPhone 18 Pro simulado confirmó la conservación de las quince sesiones previas, las calificaciones de tarjetas de texto e imagen, el regreso de una tarjeta vencida con prioridad sobre tarjetas nuevas y la corrección de un error de Fase 3A después de reiniciar. La variante de QA devolvió el error de desconexión de iOS (`-1009`) en cada arranque.

## Fase 4

- Pasaron el tipado, las 16 pruebas automatizadas y la compilación Release de iOS.
- En un iPhone 18 Pro simulado, la sonda confirmó `-1009` antes y después de cerrar el proceso. Se abrió la lámina de alanina, se giró y amplió el confórmero y se reanudó la primera respuesta guardada.
- Se completó la identificación de los 20 aminoácidos con 19 aciertos y un fallo intencional. El fallo apareció en Memory Lab. SQLite conservó las 15 sesiones anteriores, las cuatro revisiones FSRS y la reparación de error existente. La comprobación de integridad devolvió `ok`.
- La compilación final, sin la sonda temporal, conservó las 16 sesiones resultantes y el estado de Memory Lab. Se verificó la búsqueda de triptófano en inglés con apariencia oscura y la ficha de alanina en español con apariencia clara.

## Fase 5

- Pasaron el tipado estricto, las 19 pruebas automatizadas y la compilación Release.
- La prueba iOS con desconexión simulada confirmó el error `-1009`, frecuencia de 75 a 80 lpm, duración de 0,80 a 0,75 s, volumen de llenado de 120 a 125 mL y volumen sistólico de 70 a 75 mL. También verificó reproducción, pausa y salto a eyección con válvula aórtica abierta.
- La huella de las preferencias, sesiones, puntos de reanudación y tablas de Memory Lab coincidió antes y después del recorrido. El modo avión del sistema en un iPhone físico sigue pendiente.
- La compilación final conservó 16 sesiones y cuatro revisiones. Las curvas se comprobaron en español con tema claro y en inglés con tema oscuro.

## Fase 5 · ECG

- La prueba sin conexión simulada verificó el cursor de 80 a 120 ms, el resaltado del PR de 160 ms y la reanudación después de reiniciar con respuesta guardada.
- Se completaron los cinco ejercicios con 4 aciertos y un fallo deliberado, visible en la cola de Memory Lab. El historial y los repasos anteriores se conservaron.
- Las pruebas cubren la repetición a 75 lpm, los límites de los intervalos, las alternativas de respuesta y la integridad de SQLite. Sigue pendiente el modo avión del sistema en un iPhone físico.
- Pasaron las 22 pruebas, el tipado y la compilación Release. En la compilación final se verificaron las cuatro opciones visibles, el modo oscuro en inglés y la conservación de las cuatro revisiones FSRS y de la reparación anterior.

## Fase 5 · Clinical Lab

- Pasaron el tipado y las 25 pruebas automatizadas. El caso se recorrió en iPhone 18 Pro simulado con la sonda `-1009` antes y después de cerrar el proceso.
- Los resultados se revelaron por etapas. El hemograma y la ferritina se interpretaron después de retomar una respuesta incorrecta. El caso terminó con 2/3 y el fallo apareció en la cola de Memory Lab.
- Se conservaron las 17 sesiones anteriores, cuatro revisiones FSRS y la reparación existente. SQLite informó integridad correcta. Falta la prueba de modo avión físico.
- La compilación Release final se instaló sin la instrumentación de red. Se comprobó el caso en inglés con tema oscuro y se restauraron las preferencias de español y tema claro. La base final conservó 18 sesiones, cuatro revisiones FSRS y una reparación.

## Fase 5 · Caso clínico con ECG

- Pasaron el tipado, 27 pruebas automatizadas y la compilación Release para iOS. Las pruebas cubren la puntuación independiente, la revelación progresiva del trazado y la correspondencia entre los picos R y los intervalos medidos.
- En el simulador, la sonda de red devolvió `-1009` antes y después de cerrar el proceso. En español con tema claro se midieron 480 y 760 ms, se restauró la retroalimentación de una decisión guardada y se completó el caso con 2/3. El error se añadió a Memory Lab.
- Coincidió la huella de las sesiones, puntos de reanudación, revisiones FSRS y reparaciones anteriores. SQLite informó integridad correcta, con 19 sesiones totales, cuatro revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación Release limpia se instaló en el mismo simulador. Se verificó la entrada a ambos casos y la primera pregunta de palpitaciones en inglés con tema oscuro, y se restauraron idioma y apariencia.

## Fase 5 · Caso clínico con ciclo cardíaco

- Pasaron el tipado, 29 pruebas automatizadas y la compilación Release para iOS. Las pruebas cubren la separación entre presiones durante la eyección y la revelación del Doppler después del simulador.
- Con la red bloqueada en el simulador, se compararon 3 y 53 mmHg durante la eyección y se verificó el salto al llenado. La sonda devolvió `-1009` antes y después de cerrar el proceso. Se restauró la respuesta incorrecta con su retroalimentación, se completó el caso con 2/3 y se incorporó el error a Memory Lab.
- Coincidió la huella de las sesiones, puntos de reanudación, revisiones FSRS y reparaciones anteriores. SQLite informó integridad correcta, con 20 sesiones totales, cuatro revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación Release limpia se instaló en el mismo simulador. Se comprobaron los tres accesos y la primera decisión del nuevo caso en inglés con tema oscuro. Se restauraron el idioma y la apariencia previos.

## Fase 5 · Caso clínico con Molecular Lab

- Pasaron el tipado, 30 pruebas automatizadas y la compilación Release para iOS. Las pruebas verifican que la comparación molecular antecede a los hallazgos etiológicos y que cada alternativa tiene retroalimentación en ambos idiomas.
- En el simulador, ambas láminas se abrieron con la red bloqueada. La sonda devolvió `-1009` antes y después de cerrar la app. Se recuperó la decisión incorrecta con su explicación, se terminó el caso con 2/3 y el error se añadió a Memory Lab.
- La huella de las sesiones, puntos de reanudación, revisiones FSRS y reparaciones previos coincidió antes y después del recorrido. SQLite informó integridad correcta, con 21 sesiones totales, cuatro revisiones FSRS y una reparación. Sigue pendiente la prueba de modo avión en un iPhone físico.
- La compilación Release limpia se instaló en el mismo simulador. Se verificaron los cuatro accesos y la primera decisión del caso nuevo en inglés con tema oscuro. Se restauraron las preferencias previas.

## Fase 5 · Caso clínico con anatomía 3D

- Pasaron el tipado, 31 pruebas automatizadas y la compilación Release de iOS. Se comprobó que la orientación de los grandes vasos antecede al Doppler de confirmación.
- En el simulador con la red bloqueada se cargó el corazón local, se resaltó el tronco pulmonar y se usaron los controles de giro y zoom. La sonda devolvió `-1009` antes y después de reiniciar el proceso. Se restauró la respuesta incorrecta y su retroalimentación, y el caso terminó con 2/3.
- SQLite informó integridad correcta, con 22 sesiones totales, cuatro revisiones FSRS y una reparación. La huella de los datos previos de estudio y Memory Lab se conservó. Sigue pendiente el modo avión en un iPhone físico.
- El fallo se añadió a la cola de Memory Lab. Se instaló la compilación limpia y se comprobaron los cinco accesos y la primera decisión del nuevo caso en inglés con tema oscuro. Se restauraron las preferencias previas.

## Fase 5 · Caso clínico con osteología

- Pasaron el tipado, 32 pruebas automatizadas y la compilación Release de iOS. Se verificó que los hallazgos radiográficos aparecen después de la etapa de osteología.
- En el simulador con la red bloqueada se abrió la lámina local y se seleccionaron el marcador del fémur y la fila del hueso coxal. La sonda devolvió `-1009` antes y después de reiniciar. Se recuperó la decisión y su explicación, se completó el caso con 2/3 y el error entró a Memory Lab.
- La huella de los datos previos de estudio y Memory Lab se conservó. SQLite informó integridad correcta, con 23 sesiones totales, cuatro revisiones FSRS y una reparación. Sigue pendiente la prueba de modo avión en un iPhone físico.
- Se instaló la compilación limpia y se verificaron los accesos a los seis casos, el inicio del nuevo caso en inglés con tema oscuro y la apertura de la ficha del cráneo desde el marcador del Atlas general. Se restauraron las preferencias previas.

## Fase 5 · Caso clínico con Memory Lab

- Pasaron el tipado, 33 pruebas automatizadas y la compilación Release de iOS. Se comprobó que el mazo aparece al completar el caso.
- Con la red bloqueada en el simulador se recuperó una decisión con su retroalimentación tras cerrar la app. El caso terminó con 2/3 y su error apareció en el mazo. Se reveló la tarjeta de macrocitosis, se calificó como Bien y se reinició con la red todavía bloqueada. Quedaron dos tarjetas nuevas y se recuperó la próxima fecha de la tarjeta calificada.
- SQLite conservó la huella de los datos previos de estudio y Memory Lab y confirmó integridad correcta. El historial final tenía 24 sesiones, cinco revisiones FSRS y una reparación. La nueva revisión, de calificación 3, tenía vencimiento posterior a la revisión. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió el séptimo caso en inglés con tema oscuro y recuperó el mazo, las dos tarjetas nuevas y la fecha programada tras restaurar las preferencias previas.

## Fase 5 · Caso clínico con ECG y ciclo cardíaco

- Pasaron el tipado, 35 pruebas automatizadas y la compilación Release de iOS. Se verificaron los tres picos R regulares y la progresión de las decisiones.
- Con la red bloqueada en el simulador se midieron dos intervalos R–R de 500 ms. La sonda devolvió `-1009` antes y después de reiniciar. Se recuperó la respuesta incorrecta y su retroalimentación. En el simulador del ciclo se alternaron 75 y 120 lpm, correspondientes a 500 y 263 ms de diástole en el modelo, y se probó el salto al inicio de la diástole.
- El caso terminó con 2/3 y el error apareció en Memory Lab. Se conservó la huella de los datos previos y SQLite informó integridad correcta, con 25 sesiones totales, cinco revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- Se instaló la compilación limpia y se abrió la primera decisión del octavo caso en inglés con tema oscuro. Se restauraron las preferencias previas.

## Fase 5 · Caso clínico con osteología y anatomía 3D

- Pasaron el tipado, 36 pruebas automatizadas y la compilación Release para iOS. Se comprobó la secuencia de lámina, anatomía 3D e informe de tomografía.
- Con la red bloqueada en el simulador se seleccionaron la costilla y el esternón. Tras reiniciar, se recuperó la decisión incorrecta con su explicación. En el visor revisado se compararon ambos ventrículos, se alternó entre cavidad aislada y corazón completo y se giró el modelo. La sonda devolvió `-1009` con ambas vistas.
- Se completó el caso con 2/3 y el error apareció en Memory Lab. Se conservó la huella de los datos anteriores. SQLite informó integridad correcta, con 26 sesiones totales, cinco revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- Se instaló la compilación limpia y se verificó la primera etapa, con su lámina de osteología, en inglés con tema oscuro. Se restauraron las preferencias previas.

## Fase 5 · Caso clínico con Molecular Lab y Memory Lab

- Pasaron el tipado, 37 pruebas automatizadas y la compilación Release de iOS.
- Se usó un iPhone 18 Pro Max simulado con una copia de la base de estudio obtenida en solo lectura. Con la red bloqueada se cargaron las tres láminas y se retomó la decisión guardada con su retroalimentación. El caso terminó con 2/3.
- Memory Lab mostró la lámina de valina sin nombre hasta revelar la respuesta. La calificación Bien creó una revisión FSRS con fecha posterior a la revisión. Tras reiniciar con la red bloqueada, se recuperó la fecha y se conservaron dos tarjetas nuevas.
- SQLite confirmó integridad correcta y una huella idéntica para el historial anterior. La copia pasó de 27 a 28 sesiones y de cinco a seis revisiones FSRS. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió el décimo caso en inglés con tema oscuro y recuperó el mazo y la fecha programada tras restaurar las preferencias de la copia.

## Fase 5 · Caso de conducción AV con ECG y Memory Lab

- Pasaron el tipado, 39 pruebas automatizadas y la compilación Release de iOS.
- En el simulador sin conexión se midieron dos intervalos PR de 240 ms, se reinició la app y se recuperó la decisión incorrecta con su retroalimentación. El caso terminó con 2/3 y el fallo quedó visible en su mazo.
- La tarjeta de ECG cargó con la red bloqueada. Se reveló, se calificó como Bien y se volvió a abrir su mazo tras otro reinicio. Se recuperó la próxima fecha de repaso y quedaron dos tarjetas nuevas.
- La huella de las 28 sesiones previas y sus repasos coincidió antes y después. SQLite informó integridad correcta con 29 sesiones, siete revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió la primera decisión en inglés con tema oscuro y recuperó el mazo y la fecha de repaso tras restaurar las preferencias del simulador.

## Fase 5 · Caso de eyección ventricular con ciclo cardíaco y Memory Lab

- Pasaron el tipado, 41 pruebas automatizadas y la compilación Release de iOS. Las pruebas cubren el volumen al final de la sístole, la conservación del volumen inicial y la progresión hacia el informe ecocardiográfico.
- Con la red bloqueada se verificaron 140 mL al fin de la diástole y 50 o 90 mL al fin de la sístole según el modelo. Tras reiniciar se recuperó la elección incorrecta y su explicación y se completó el caso con 2/3.
- La tarjeta con la curva se abrió y se calificó como Bien. Tras otro reinicio con la red bloqueada, se recuperó el próximo repaso y quedaron dos tarjetas nuevas. Se conservó la huella de las 29 sesiones previas y sus revisiones. SQLite informó integridad correcta con 30 sesiones, ocho revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió la primera etapa en inglés con tema oscuro, y después recuperó el mazo y el repaso programado con las preferencias anteriores restauradas.

## Fase 5 · Caso de comunicación interauricular con anatomía 3D y Memory Lab

- Pasaron el tipado, 42 pruebas automatizadas y la compilación Release de iOS.
- Con la red bloqueada se cargó el corazón local, se seleccionaron ambas aurículas y se giró la cavidad aislada. Al reiniciar se restauró la decisión y su explicación. El caso terminó con 2/3 y el fallo quedó disponible para repaso.
- Se abrió la tarjeta 3D, se giró el modelo y se calificó como Bien. Tras reiniciar sin conexión se recuperó la fecha de repaso y quedaron dos tarjetas nuevas. El historial previo conservó su huella. SQLite informó integridad correcta con 31 sesiones, nueve revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió la primera decisión en inglés con tema oscuro, y recuperó el mazo y la fecha guardada después de restaurar las preferencias del simulador.

## Fase 5 · Caso de hombro con osteología y Memory Lab

- Pasaron el tipado, 43 pruebas automatizadas y la compilación Release de iOS.
- En el simulador con la red bloqueada se seleccionaron el húmero en la lámina y la clavícula desde la fila. Al reiniciar se recuperó la decisión incorrecta y su explicación. Se completó el caso con 2/3 y el fallo quedó disponible para repaso.
- Se abrió y calificó la tarjeta visual de húmero. Tras reiniciar sin conexión se recuperó la fecha de repaso. Quedaron dos tarjetas nuevas y la huella del historial anterior coincidió. SQLite informó integridad correcta con 32 sesiones, diez revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió la primera decisión en inglés con tema oscuro. Se restauraron las preferencias y se recuperaron el mazo y su próxima fecha de repaso.

## Fase 5 · Caso de conducción AV 2:1 con ECG, ciclo cardíaco y Memory Lab

- Pasaron el tipado, 46 pruebas automatizadas y la compilación Release de iOS. Las pruebas cubren cuatro ondas P, dos QRS, las frecuencias correspondientes y la conservación del volumen sistólico en la comparación.
- En el simulador con la red bloqueada se seleccionaron ambas ondas P, se restauró una respuesta y su explicación tras reiniciar y se compararon 4,2 y 8,4 L/min en el simulador. Se completó el caso con 2/3 y el error apareció en Memory Lab.
- Se abrieron y calificaron la tarjeta de ECG y la de ciclo cardíaco. Tras reiniciar sin conexión se recuperó la fecha de repaso y quedó una tarjeta nueva. SQLite informó integridad correcta y conservó la huella del historial previo. La base de prueba quedó con 33 sesiones, doce revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- La compilación limpia abrió el comienzo del caso en inglés con tema oscuro. Tras restaurar las preferencias, se recuperó el mazo con una tarjeta nueva y una fecha de repaso programada.

## Fase 5 · Caso de presión diferencial con anatomía 3D, osteología y Memory Lab

- Pasaron el tipado, 47 pruebas automatizadas y la compilación Release para iOS.
- En el simulador con la red bloqueada se seleccionó el marcador costal, se compararon los grandes vasos y se giró el corazón 3D. Tras reiniciar se recuperó la decisión guardada y su retroalimentación. El caso terminó con 2/3 y dejó un error en su mazo.
- Se abrieron y calificaron las tarjetas de osteología y de aorta aislada. Después de otro reinicio sin conexión se recuperó el próximo repaso y quedó una tarjeta nueva. SQLite conservó la huella del historial previo e informó integridad correcta con 34 sesiones, 14 revisiones FSRS y una reparación. Sigue pendiente el modo avión en un iPhone físico.
- Con la compilación limpia se abrió la primera decisión en inglés con tema oscuro. Tras restaurar las preferencias se recuperó el mazo con una tarjeta nueva y su fecha programada.

## Fase 5 · Caso de hiperpotasemia con ECG, Molecular Lab y Memory Lab

- Pasaron el tipado, 49 pruebas automatizadas y la compilación Release para iOS.
- En el simulador iOS con las solicitudes de red bloqueadas se resaltó la onda T y se compararon las estructuras de ácido glutámico y glutamina. Tras cerrar y volver a abrir la app se restauraron la decisión y la retroalimentación. El caso terminó con 2/3 y dejó un error en el mazo.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron la fecha del próximo repaso y la tarjeta de texto pendiente. SQLite conservó la huella del historial anterior e informó integridad correcta con 35 sesiones, 16 revisiones FSRS y una reparación. Queda pendiente el modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés con tema oscuro. Tras restaurar español y tema claro, el próximo repaso y la tarjeta nueva seguían disponibles.

## Fase 5 · Caso de Graves con Molecular Lab, ciclo cardíaco y Memory Lab

- Pasaron el tipado, 50 pruebas automatizadas y la compilación Release para iOS.
- En el simulador con solicitudes de red bloqueadas se seleccionó tirosina, se cambió al escenario ilustrativo de 110 latidos/min y se verificaron 50 mL al fin de la eyección y un gasto de 9,35 L/min. Tras reiniciar se recuperaron la decisión y la retroalimentación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto. La huella del historial anterior se conservó y SQLite informó integridad correcta con 36 sesiones, 18 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés y tema oscuro. Tras restaurar el español y el tema claro, el mazo conservó su próximo repaso y una tarjeta nueva.

## Fase 5 · Caso de homocistinuria con Molecular Lab, anatomía 3D y Memory Lab

- Pasaron el tipado, 51 pruebas automatizadas y la compilación Release para iOS.
- Con las solicitudes de red bloqueadas en el simulador, se seleccionó el tronco pulmonar, se giró el corazón 3D y se compararon las cadenas de cisteína y metionina. Tras cerrar y reabrir la app se restauraron la decisión y su retroalimentación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta nueva de texto. La huella del historial previo se conservó y SQLite informó integridad correcta con 37 sesiones, 20 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés con tema oscuro. Tras restaurar español y tema claro, el mazo conservó el próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de fragilidad ósea con Molecular Lab, osteología y Memory Lab

- Pasaron el tipado, 52 pruebas automatizadas y la compilación Release para iOS.
- Con las solicitudes de red bloqueadas en el simulador se seleccionó el fémur y se abrió la estructura de glicina. Tras cerrar y reabrir la app se recuperaron la decisión molecular y su explicación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial anterior e informó integridad correcta con 38 sesiones, 22 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés y tema oscuro. Al restaurar español y tema claro, el mazo conservó la fecha del próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de bloqueo de rama derecha con ECG, anatomía 3D y Memory Lab

- Pasaron el tipado, 54 pruebas automatizadas y la compilación Release para iOS.
- En el simulador con solicitudes de red bloqueadas se comprobó el QRS de 136 ms, se resaltó la S terminal de V6 y se aisló y giró el ventrículo derecho. Tras cerrar y reabrir la app se recuperaron la decisión anatómica y su explicación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial previo e informó integridad correcta con 39 sesiones, 24 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés y tema oscuro. Al restaurar español y tema claro, el mazo conservó la fecha del próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de osteomalacia con ECG, osteología y Memory Lab

- Pasaron el tipado, 56 pruebas automatizadas y la compilación Release para iOS.
- En el simulador iOS con solicitudes de red bloqueadas se compararon los QT de 360 y 500 ms y se seleccionaron el fémur y el coxal en la lámina pélvica. Al cerrar y reabrir la app se recuperaron la decisión anatómica y su explicación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial anterior e informó integridad correcta con 40 sesiones, 26 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés y tema oscuro. Al restaurar español y tema claro se conservaron la fecha del próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de taponamiento con ciclo cardíaco, anatomía 3D y Memory Lab

- Pasaron el tipado, 57 pruebas automatizadas y la compilación Release para iOS.
- Con la red bloqueada en el simulador se compararon los volúmenes del escenario reducido, se comprobó el volumen sistólico de 45 mL y se seleccionó y giró el ventrículo derecho. Al cerrar y reabrir se recuperaron la decisión anatómica y su explicación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial anterior e informó integridad correcta con 41 sesiones, 28 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés y tema oscuro. Al restaurar español y tema claro se conservaron la fecha del próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de trauma pélvico con ciclo cardíaco, osteología y Memory Lab

- Pasaron el tipado, 58 pruebas automatizadas y la compilación Release para iOS.
- En el simulador con solicitudes de red bloqueadas se localizó la sínfisis púbica y se comparó el gasto de 3,38 y 4,5 L/min con un volumen sistólico fijo de 45 mL. Al cerrar y reabrir la app se recuperaron la decisión sobre la compensación y su explicación. El caso terminó con 2/3 y dejó un error pendiente.
- Se calificaron las dos tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial anterior e informó integridad correcta con 42 sesiones, 30 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- En la compilación Release limpia, la primera decisión abrió en inglés y tema oscuro. Al restaurar español y tema claro se conservaron la fecha del próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de infarto inferior con ECG, ciclo cardíaco, anatomía 3D y Memory Lab

- Pasaron el tipado, 60 pruebas automatizadas y la compilación Release para iOS.
- Con la red bloqueada en el simulador se alternaron III y aVL, se seleccionó y giró la coronaria derecha en el visor y se compararon volúmenes residuales de 50 y 90 mL. Al cerrar y reabrir la app se recuperaron la decisión sobre la eyección y su explicación. El caso terminó con 3/4 y dejó un error pendiente.
- Se calificaron las tres tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial anterior e informó integridad correcta con 43 sesiones, 33 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés y tema oscuro. Al restaurar español y tema claro se conservaron la fecha del próximo repaso y la tarjeta nueva.

## Fase 5 · Caso de neumotórax a tensión con ECG, ciclo cardíaco, osteología y Memory Lab

- Pasaron el tipado, 61 pruebas automatizadas y la compilación Release para iOS.
- Con las solicitudes de red bloqueadas en el simulador se seleccionó la costilla, se verificó el R–R de 500 ms a 120 latidos/min y se comparó el llenado hasta comprobar un volumen sistólico de 45 mL. Al cerrar y reabrir la app se recuperaron la decisión sobre el llenado y su explicación. El caso terminó con 3/4 y dejó un error pendiente.
- Se calificaron las tres tarjetas visuales. Tras otro reinicio se recuperaron el próximo repaso y la tarjeta de texto nueva. SQLite conservó la huella del historial anterior e informó integridad correcta con 44 sesiones, 36 revisiones FSRS y una reparación. Pendiente de prueba en modo avión en un iPhone físico.
- La compilación Release limpia abrió la primera decisión en inglés con tema oscuro. Al restaurar español y tema claro se conservaron la fecha del próximo repaso y la tarjeta de texto nueva.

## Fase 6A · Atlas esquelético 3D y simulación de rodilla

- Pasaron el tipado, 63 pruebas automatizadas y la compilación Release para iOS. Las pruebas comparan catálogo y GLB, verifican un nodo por hueso y comprueban que fémur, tibia, peroné y rótula reciben la transformación prevista.
- En el simulador se cargó el atlas con solicitudes de red bloqueadas, se giró el modelo, se acercó, se abrió la región craneal y se seleccionó y aisló el esternón. Se verificaron las posiciones de 0° y 90° y los controles de animación y pausa.
- Tras cerrar y reabrir la app sin red, se volvió a cargar el modelo. SQLite conservó la huella de sesiones, revisiones y checkpoints e informó integridad correcta con 44 sesiones y 36 revisiones FSRS.
- En la compilación Release limpia se verificó el atlas y la flexión a 90° en inglés y tema oscuro. Pendientes la revisión anatómica profesional y el modo avión en un iPhone físico.

## Fase 6B · Corazón 3D y ciclo sincronizado

- Pasaron el tipado, 66 pruebas automatizadas y la compilación Release de iOS. Las pruebas cubren las cuatro válvulas en las cinco fases, el avance del flujo y la correspondencia de las piezas con el GLB local.
- En el simulador con las solicitudes de red bloqueadas se giró el modelo, se abrió la vista anatómica y se alternaron eyección, relajación y llenado. Durante la eyección se comprobaron las válvulas aórtica y pulmonar abiertas. En el llenado se comprobaron la mitral y la tricúspide abiertas. Los puntos de flujo desaparecieron en la relajación isovolumétrica.
- Tras cerrar y volver a abrir, el modelo volvió a cargar sin red. SQLite conservó la huella del historial y confirmó integridad con 44 sesiones y 36 revisiones FSRS. Pendiente de prueba en modo avión en un iPhone físico.
- En la compilación Release limpia se comprobó la eyección en inglés con tema claro y se accionaron los controles de reproducción y pausa. La prueba sin red se realizó en español con tema oscuro.

## Fase 6B · Pulmones 3D y ventilación

- Pasaron el tipado, 68 pruebas automatizadas y la compilación Release de iOS. Las pruebas comprobaron las nueve piezas del modelo local y la sincronía de la expansión con el desplazamiento diafragmático.
- Con la red bloqueada en el simulador se giró el modelo y se compararon ambas posturas extremas. La inspiración mostró descenso de la cúpula y un volumen relativo de 122 % frente a 100 % al final de la espiración. Se comprobaron frecuencia, reproducción, pausa, selección y aislamiento del lóbulo medio derecho.
- Tras reiniciar sin red, los pulmones volvieron a cargar. SQLite conservó la huella del historial y confirmó integridad con 44 sesiones y 36 revisiones FSRS. Se verificó español con tema oscuro e inglés con tema claro en la Release limpia. Pendiente de modo avión en un iPhone físico.

## Fase 6C · Sistema digestivo 3D y peristalsis

- Pasaron el tipado, 70 pruebas y las compilaciones Release para el simulador iOS. Las pruebas nuevas cubren los límites de la trayectoria, el orden de los segmentos, el avance de la onda detrás del marcador y la cobertura del GLB local.
- En español y tema oscuro se verificaron la rotación, el avance automático del esófago al estómago, la pausa, los saltos al intestino delgado, colon y recto, y la selección y el aislamiento del estómago. La compilación instrumentada devolvió `-1009` en la sonda de red. Después de relanzar la aplicación con la red bloqueada, se abrió y amplió el modelo desde Explorar.
- Las huellas de sesiones, tarjetas, revisiones, reparaciones y checkpoints coincidieron antes y después. SQLite indicó integridad correcta con 44 sesiones y 36 revisiones FSRS. Queda pendiente el modo avión en un iPhone físico.
- En la Release limpia se verificaron la rotación, la reproducción y la pausa en la fase gástrica, en inglés y tema claro. Se restauraron las preferencias iniciales y se volvió a comprobar la huella del historial.

## Fase 6C · Sistema urinario 3D y filtración

- Pasaron el tipado y 72 pruebas. Las pruebas nuevas comprueban las seis mallas locales, el avance por ambos uréteres, la continuidad de los marcadores entre etapas y la salida por la uretra tras la fase de almacenamiento.
- La compilación instrumentada para el simulador iOS devolvió `-1009` en la sonda de red. En español y tema oscuro se comprobó el avance automático hasta el procesamiento tubular, la pausa, los pasos sucesivos hasta la micción, la rotación y el aislamiento del riñón derecho. Al cerrar y relanzar con la red bloqueada se volvió a cargar y ampliar el modelo.
- SQLite devolvió integridad correcta con 44 sesiones y 36 revisiones FSRS. Coincidieron las huellas de sesiones, tarjetas, revisiones, reparaciones y checkpoints antes y después. Queda pendiente probar el modo avión en un iPhone físico.
- En la Release final de iOS se abrió el modelo, se giró y se comprobó el esquema de procesamiento tubular en inglés y tema claro. Se restauraron las preferencias iniciales y volvió a coincidir la huella del historial.

## Fase 6C · Sistema nervioso central 3D e impulso

- Pasaron TypeScript, 75 pruebas y las compilaciones Release para el simulador iOS. Las nuevas pruebas cubren la secuencia de voltajes, la diferencia de conducción con y sin mielina, la activación de nodos, las estructuras del GLB y la continuidad macroscópica en el empalme craneomedular.
- En español y tema oscuro se verificaron la rotación, la selección y el aislamiento del hemisferio izquierdo y de la región sacra con el cono. Se recorrieron las fases iniciales con lectura de −70 mV, −55 mV y 34 mV, se cambió al axón sin mielina y se reprodujo la transición a la sinapsis química.
- Con la sonda de red devolviendo `-1009`, se cerró y relanzó la app y se volvió a cargar y ampliar el atlas. SQLite devolvió integridad correcta con 44 sesiones y 36 revisiones FSRS, sin cambios en la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints. Queda pendiente el modo avión en un iPhone físico.
- En la Release limpia en inglés con tema claro se verificaron la rotación del atlas, el esquema y el avance a depolarización. Se restauraron las preferencias y volvió a coincidir la huella del historial.

## Piloto del motor de aprendizaje

Ejecutar `node --test tests/learning-engine.test.mts`, `npm run check` y `npm test`. Las pruebas del contrato cubren los tipos de actividad, evaluación de parejas, destinos de decisiones, rechazo de registros inválidos y estabilidad de los IDs de repaso.

Compilación iOS Debug para simulador completada. En iPhone 18 Pro Max con iOS 27.2, español y apariencia oscura, se completaron ambos pilotos. Se comprobó selección en la lámina, evaluación correcta e incorrecta, emparejamiento por toque y arrastre, rotación del corazón 3D, rama clínica de refuerzo, datos de laboratorio y entrega de la tarjeta calificada a la cola de Memory Lab. Las pruebas unitarias comprueban también la rama clínica directa. La exportación iOS incluye los pilotos en desarrollo y los excluye en producción.

En el simulador dedicado iPhone 18 Pro con iOS 27.2, el piloto clínico reabrió el hemograma guardado tras reiniciar iOS y volver a entrar desde Learn. Se reprodujo recorte de texto al cambiar el tamaño en una actividad abierta. Tras corregir la medición de los textos nativos y usar un encabezado compacto, se comprobó la ida y vuelta entre tamaño normal y ampliado en la actividad guardada. Se activó VoiceOver, pero la automatización quedó en el tutorial del sistema y no verificó la lectura y activación de respuestas. Queda el recorrido completo con VoiceOver.

En la comprobación de idioma y apariencia, los dos pilotos de desarrollo se abrieron en las cuatro combinaciones de inglés/español y claro/oscuro. También se comprobó que la entrada a Fundamentos se mostraba en el idioma seleccionado. Un aviso de Debug cubrió Atrás en español oscuro. Se completó esa combinación relanzando la app para entrar al segundo piloto. En el nuevo intento de VoiceOver, el simulador abrió el panel nativo, pero el interruptor siguió desactivado tras los intentos de activación. El recorrido con lector de pantalla sigue pendiente.

## Fase 6A · Fundamentos, regiones y cavidades

Pasaron TypeScript, 81 pruebas, `git diff --check` y la compilación iOS Debug sin firma. La prueba de catálogo recorre las tres lecciones 6A, verifica las transiciones y evalúa las respuestas de opción múltiple y emparejamiento. En **Learn** se observaron los tres títulos en inglés con apariencia clara, en el simulador dedicado iPhone 18 Pro con iOS 27.2. Se abrió la lección de fundamentos y se comprobó la evaluación correcta de su primera pregunta.

## Fase 6C · Eje tiroideo 3D

- El tipado y 83 pruebas pasaron. Las pruebas del eje verifican la respuesta de TRH y TSH a perturbaciones opuestas, la recuperación hacia el basal y las tres estructuras con licencia en el GLB.
- Expo exportó iOS con `EXPO_OFFLINE=1`. La exportación de desarrollo contiene el GLB local y la de producción lo excluye mientras el contenido está pendiente de revisión.
- En el simulador iOS, una compilación Debug con el paquete local arrancó sin Metro. La sonda HTTP devolvió `-1009` en cada arranque. Se giró el atlas, se aisló la tiroides y se avanzó después de seleccionar un nivel inicial bajo. Los indicadores pasaron de 100% a 127% de TRH y 131% de TSH. Tras cerrar la app, el atlas volvió a abrir con el bloqueo activo.
- SQLite devolvió `ok`. Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints, incluidos los cuatro checkpoints existentes en este simulador. Falta la prueba en modo avión en un iPhone físico.
- Se comprobó la apertura y la rotación también en español con tema oscuro. Se restauraron las preferencias iniciales del simulador.

## Fase 6D · Sistema linfático 3D

- Pasaron TypeScript, 85 pruebas y la compilación iOS Debug. Las pruebas cubren las seis etapas, la trayectoria del marcador y la cobertura y atribución del GLB local.
- El simulador abrió el atlas sin Metro y con la sonda HTTP bloqueada (`-1009`). Se verificaron la rotación, la selección y el aislamiento, y el avance manual hasta el conducto torácico. Tras cerrar la app, el atlas cargó de nuevo con el bloqueo activo.
- SQLite devolvió `ok` y coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints. Pendiente modo avión en iPhone físico.
- En español con tema oscuro se comprobó la reproducción desde el conducto torácico hasta el ángulo venoso izquierdo. La prueba sin red se realizó en inglés.

## Fase 6D · Piel 3D y termorregulación

- Pasaron TypeScript y 87 pruebas. El contrato comprueba las siete piezas seleccionables y que la humedad reduzca el enfriamiento evaporativo para la misma sudoración.
- Se incorporaron el paquete JavaScript y el GLB al contenedor nativo de QA. En el simulador, la sonda HTTP devolvió `-1009`. Se verificaron rotación, aislamiento, cambio a calor y humedad alta, con enfriamiento evaporativo de 30/100. Al cerrar y reabrir con el bloqueo activo, volvió a cargar el corte.
- La comparación de SQLite conservó la huella de sesiones, tarjetas, revisiones, reparaciones y puntos de reanudación. `PRAGMA integrity_check` devolvió `ok`. Pendiente modo avión en iPhone físico.
- Se verificaron la apertura y la rotación en español con tema oscuro y se restauraron las preferencias del simulador.

## Fase 6D · Sistema reproductor 3D y ciclo menstrual

- Pasaron TypeScript y 89 pruebas. Se comprobó el catálogo de ambos GLB con sus atribuciones, la lateralidad femenina y la secuencia de fases y picos hormonales del ejemplo.
- En el simulador con un paquete local sin Metro, la sonda HTTP devolvió `-1009`. Se rotaron ambos atlas, se aisló la próstata y se observó el paso a ovulación y a la fase uterina secretora. El atlas femenino volvió a cargar después de cerrar la app con el bloqueo HTTP activo.
- SQLite devolvió `ok`. La huella de sesiones, tarjetas, revisiones, reparaciones y puntos de reanudación coincidió antes y después. Pendiente modo avión en iPhone físico.
- En español con tema oscuro se comprobó la rotación del atlas femenino y el avance del ciclo hasta la fase proliferativa. Se restauraron las preferencias del simulador.

## Fase 6B · Sistema muscular 3D y codo

- Pasaron TypeScript y 91 pruebas. Se comprobó la cobertura de los GLB, la atribución, la rotación del radio y cúbito, el húmero fijo y el cambio de grupo activo entre flexión y extensión.
- El simulador abrió el atlas con JavaScript y modelos embebidos. La sonda HTTP devolvió `-1009`. Se aisló el trapecio y se reprodujo la flexión hasta 105° y la extensión a 0°. Tras cerrar y reabrir con el bloqueo activo, el atlas volvió a cargar.
- SQLite devolvió `ok`. Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints. Pendiente modo avión en iPhone físico.
- En español con tema oscuro se verificó la flexión a 105° y se inspeccionó la vista 3D del músculo activo. Se restauraron las preferencias del simulador.

## Fase 6E · Simulacro de anatomía y fisiología

- Pasaron TypeScript y 93 pruebas. El simulacro reutiliza el evaluador y los checkpoints versionados de SQLite.
- Con el paquete local iOS y la sonda HTTP devolviendo `-1009`, se retomó el intento en la pregunta 2 tras relanzar, se rotó el corazón 3D y se entregó el intento con 5/6. Se repitió el error hasta acertar. Tras otro relanzamiento se recuperaron el 5/6 original y los cero errores pendientes.
- SQLite devolvió `ok`. Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints previos, excluyendo solo el nuevo registro del simulacro. Pendiente modo avión en un iPhone físico.
- Se comprobó el resultado guardado en español con tema oscuro y se restauraron las preferencias del simulador.

## Fase 6E · Tutor local del simulacro

- Pasaron TypeScript y 94 pruebas. Se cubrieron todas las opciones incorrectas, la fuente asociada a cada pregunta y la respuesta controlada para opciones o referencias desconocidas.
- En iOS con el paquete local y la sonda HTTP devolviendo `-1009`, se abrió el tutor desde el resultado anterior de 5/6 con cero errores por repasar. Se comprobó la explicación y la sección 1.6 de OpenStax. El tutor volvió a abrir tras relanzar la app con la red bloqueada.
- Coincidió la huella completa de sesiones, tarjetas, revisiones, reparaciones y checkpoints, incluyendo el intento del simulacro. SQLite devolvió `ok`.
- Se comprobó la explicación en español con tema oscuro y se restauraron las preferencias del simulador.

## Fase 6E · Simulacro de fisiología cardiovascular y respiratoria

- Pasaron TypeScript y 95 pruebas. Se verificaron la independencia de ambos intentos y la retroalimentación bilingüe del tutor para todas las opciones incorrectas.
- En iOS con el paquete local y HTTP bloqueado en la app (`-1009`), se guardó una respuesta, se relanzó y se retomó en la pregunta 2. Se entregó con 5/6 y se abrió el tutor con la sección 19.3 de OpenStax. Al corregir el error y relanzar se recuperaron 5/6 y cero pendientes. Los enlaces externos requieren conexión.
- El primer simulacro conservó 5/6 y cero pendientes. Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints previos durante la comprobación final. SQLite devolvió `ok`.
- Se abrió el resultado y el tutor en español con tema oscuro y se restauraron las preferencias. Queda pendiente el modo avión en un iPhone físico.

## Fase 6E · Simulacro de fisiología renal y endocrina

- Pasaron TypeScript y 95 pruebas. Se verificaron la independencia de los tres intentos, la unicidad de las preguntas del tutor y la retroalimentación bilingüe de todas las opciones incorrectas.
- Con el paquete iOS local y HTTP bloqueado para la app (`-1009`), se retomó la pregunta 2 tras relanzar. El resultado fue 5/6. Se abrió el tutor del error con la referencia de OpenStax 25.5 y se corrigió la respuesta. Otro relanzamiento recuperó 5/6 y cero pendientes.
- Coincidió la huella SQLite de sesiones, tarjetas, revisiones, reparaciones y checkpoints existentes antes y después del recorrido, excluyendo únicamente el nuevo intento. SQLite devolvió `ok`.
- Se comprobó el resultado y el tutor en español con tema oscuro y se restauraron las preferencias. Queda pendiente la prueba en modo avión en un iPhone físico.

## Fase 6E · Simulacro de fisiología nerviosa y muscular

- Pasaron TypeScript y 95 pruebas. Se verificaron la independencia de los cuatro intentos y las explicaciones bilingües del tutor para cada distractor.
- Con el paquete local iOS y HTTP bloqueado para la app (`-1009`), se retomó la pregunta 2 después de relanzar. Se entregó con 5/6 y se consultó la explicación de conducción saltatoria con su referencia de OpenStax 12.4. Tras corregir el error y relanzar, se recuperaron 5/6 y cero pendientes.
- Coincidió la huella de las sesiones, tarjetas, revisiones, reparaciones y checkpoints previos antes y después del recorrido. SQLite devolvió `ok`.
- Se comprobó el resultado y el tutor en español con tema oscuro y se restauraron las preferencias. Queda pendiente el modo avión en un iPhone físico.

## Fase 6E · Simulacro de fisiología digestiva y metabolismo

- Pasaron TypeScript, las 95 pruebas y la compilación de Xcode para el simulador iOS. Se comprobaron la independencia de los cinco intentos y la retroalimentación bilingüe de cada distractor con su referencia.
- En el simulador iOS, con el paquete JS local y HTTP bloqueado para la app (`-1009`), el intento retomó la pregunta 2 tras relanzar. Se entregó con 5/6, se consultó en el tutor la explicación del error sobre secretina y se completó el repaso. Tras otro relanzamiento se recuperaron 5/6 y cero errores pendientes.
- Coincidió la huella de las sesiones, tarjetas, revisiones, reparaciones y checkpoints previos antes y después del recorrido, excluyendo el quinto intento. SQLite devolvió `ok`.
- Se comprobaron el resultado y el tutor en las cuatro combinaciones de inglés, español, tema claro y tema oscuro. Se restauraron las preferencias. Queda pendiente la prueba en modo avión en un iPhone físico.

## Fase 6E · Simulacro del sistema linfático e inmunitario

- Pasaron TypeScript, las 95 pruebas y la compilación de Xcode para el simulador iOS. Las pruebas comprobaron la reanudación independiente de los seis intentos y la retroalimentación bilingüe del tutor para cada distractor.
- En el simulador iOS, con el paquete JS local y HTTP bloqueado para la app (`-1009`), se reanudó la pregunta 2 tras relanzar. Se entregó con 5/6 y se consultó en el tutor la explicación del drenaje linfático de la pierna con su referencia de OpenStax 21.1. Una respuesta incorrecta durante el repaso mostró la retroalimentación y permitió reintentar. Tras corregirla y relanzar, se recuperaron 5/6 y cero errores pendientes.
- Coincidió la huella de las sesiones, tarjetas, revisiones, reparaciones y checkpoints previos, incluido el quinto simulacro. SQLite devolvió `ok`.
- Se comprobaron el resultado y el tutor en las cuatro combinaciones de español, inglés, tema claro y tema oscuro. Se restauraron las preferencias. Queda pendiente la prueba en modo avión en un iPhone físico.

## Fase 6E · Simulacro de piel y termorregulación

- Pasaron TypeScript, las 95 pruebas y la compilación de Xcode para el simulador iOS. Se verificaron la reanudación independiente de los siete intentos y las explicaciones bilingües del tutor para cada distractor.
- En el simulador iOS, con el paquete JS local y HTTP bloqueado para la app (`-1009`), se retomó la pregunta 2 tras relanzar. Se entregó con 5/6 y se consultó en el tutor la explicación sobre la epidermis y la referencia de OpenStax 5.1. El repaso mostró retroalimentación ante otra respuesta incorrecta y permitió reintentar. Tras corregir y relanzar, se recuperaron 5/6 y cero errores pendientes.
- Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints previos, incluido el sexto simulacro. SQLite devolvió `ok`.
- Se comprobaron el resultado y el tutor en las cuatro combinaciones de español, inglés, tema claro y tema oscuro. Se restauraron las preferencias. Queda pendiente la prueba en modo avión en un iPhone físico.

## Fase 6E · Simulacro del sistema reproductor y el ciclo menstrual

- Pasaron TypeScript, las 95 pruebas y la compilación de Xcode para el simulador iOS. Se verificaron la reanudación independiente de los ocho intentos y las explicaciones bilingües para cada distractor.
- En el simulador iOS, con el paquete JS local y HTTP bloqueado para la app (`-1009`), se retomó la pregunta 2 tras relanzar. Se entregó con 5/6 y se consultó en el tutor la explicación sobre maduración en el epidídimo y su referencia de OpenStax 27.1. Otra respuesta incorrecta durante el repaso mostró retroalimentación y permitió reintentar. Tras corregirla y relanzar, se recuperaron 5/6 y cero errores pendientes.
- Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints previos, incluido el séptimo simulacro. SQLite devolvió `ok`.
- Se comprobaron el resultado y el tutor en las cuatro combinaciones de español, inglés, tema claro y tema oscuro. Se restauraron las preferencias. Queda pendiente la prueba en modo avión en un iPhone físico.

## Fase 6E · Simulacro integrador con casos clínicos ficticios

- Pasaron TypeScript, las 95 pruebas y la compilación de Xcode para el simulador iOS. Las pruebas comprobaron la reanudación independiente de los nueve intentos y la retroalimentación bilingüe del tutor para cada distractor.
- En el simulador iOS, con el paquete JS local y HTTP bloqueado para la app (`-1009`), se retomó la pregunta 2 tras relanzar. Se entregó con 5/6 y se consultó en el tutor la explicación sobre humedad y evaporación y su referencia de OpenStax 24.6. Se verificó que una respuesta incorrecta en el repaso muestra retroalimentación y permite reintentar. Tras corregirla y relanzar, se recuperaron 5/6 y cero errores pendientes.
- Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints previos, incluido el octavo simulacro. SQLite devolvió `ok`.
- Se comprobaron el resultado y el tutor en las cuatro combinaciones de español, inglés, tema claro y tema oscuro. Se restauraron las preferencias. Queda pendiente la prueba en modo avión en un iPhone físico.

## Fase 6E · Examen final acumulativo

- Pasaron TypeScript y 96 pruebas. Se verificaron la cobertura de los nueve simulacros previos, la independencia de los diez intentos y las referencias y explicaciones del tutor para cada distractor.
- Con el paquete local iOS y HTTP bloqueado para la app (`-1009`), el examen se reanudó en la pregunta 2 tras relanzar. Se entregó con 14/15, se consultó la explicación del error sobre la articulación tibiofemoral y se repitió la pregunta. Tras otro relanzamiento se recuperaron la nota inicial de 14/15 y cero errores pendientes.
- Coincidió la huella de sesiones, tarjetas, revisiones, reparaciones y checkpoints anteriores, excluyendo únicamente el nuevo intento. SQLite devolvió `ok`. Se comprobó el resultado y el tutor en español con tema oscuro y se restauraron las preferencias. Queda pendiente probar el modo avión en un iPhone físico.

## Fase 6E · Informe por sistema y plan de repaso

- Pasaron TypeScript y 97 pruebas. Se comprobó que los 11 resultados suman la nota original, que el plan prioriza los errores pendientes y que una corrección modifica el plan y conserva los aciertos originales.
- En un simulador iOS separado, se abrió una copia del intento acumulativo con un error pendiente y HTTP bloqueado para la app (`-1009`). El plan abrió el tutor de la pregunta, mostró la referencia y permitió reintentar. Tras corregir y relanzar, se recuperaron 14/15, cero pendientes y 0/1 original en Esquelético y articular.
- La huella de los registros previos coincidió antes y después del flujo en la copia, excluido el intento acumulativo. SQLite devolvió `ok`. El simulador de origen se usó para lectura.
- Se comprobó el informe en español con tema oscuro. El iPhone físico emparejado carece de una instalación de Medora y el entorno no tiene una identidad de firma válida para instalarla. Quedan pendientes VoiceOver y modo avión en dispositivo físico.

### Preparación de la prueba en iPhone físico

Xcode generó un perfil para `app.medora.prototype` y compiló Medora para iPhone. Se firmó e instaló el paquete de desarrollo con JavaScript local en el iPhone 15 Plus emparejado. CoreDevice rechazó el lanzamiento porque el teléfono estaba bloqueado. La conexión detectada era por red local. La ejecución con VoiceOver y modo avión queda pendiente hasta conectar el teléfono por USB y desbloquearlo. Se conservó el progreso del simulador y se instaló sin desinstalar ninguna app.

## Visor anatómico 3D · Cámara y selección

- TypeScript y 99 pruebas pasaron. Se comprobó el encuadre adaptado al tamaño de la estructura, la interpolación que conserva la orientación y los límites del zoom.
- En el simulador iOS se ejecutaron gestos reales de pinza en el corazón (100% a 175%) y el atlas esquelético (100% a 165%). Se anticipó la captura del segundo contacto y el visor reporta el zoom por accesibilidad al terminar el gesto.
- El toque sobre el cráneo seleccionó el parietal izquierdo y lo enfocó. El doble toque sobre el hueso resaltado recuperó el zoom de enfoque (82% a 100%). El control de aislamiento quedó junto al modelo. Al regresar a la vista anterior se recuperó la región y el zoom del 82%. También se comprobó en el corazón el toque sobre la aorta, el aislamiento y la salida del aislamiento.
- La huella de la base SQLite antes y después fue idéntica y `PRAGMA integrity_check` devolvió `ok`.

### Actualización de la compilación del iPhone físico

Se instaló y abrió en el iPhone 15 Plus la compilación firmada con el visor aprobado y el paquete JavaScript local. Se comparó una copia de SQLite antes y después de la actualización en el mismo contenedor. La huella de progreso coincidió y ambas comprobaciones de integridad devolvieron `ok`. El teléfono estaba desbloqueado y emparejado por Wi-Fi. El controlador XCTest se detuvo porque el Mac tiene deshabilitado DevToolsSecurity. Quedan pendientes la activación y la lectura de VoiceOver en iOS y el recorrido con modo avión y Wi-Fi apagado.

## Visor anatómico 3D · Pantalla completa y exploración

- TypeScript y 101 pruebas pasaron. Las pruebas de cámara cubren el zoom anclado al punto del gesto, el desplazamiento con dos contactos, la proyección en distintos tamaños y la posición de etiquetas en los bordes.
- En el simulador iOS, el panel de pulmones agrupó y filtró estructuras, seleccionó el lóbulo superior izquierdo y mantuvo la selección sincronizada. Se abrió la ficha desde la etiqueta y se comprobó su referencia. Las capturas antes y después del desplazamiento muestran la línea y la etiqueta siguiendo el lóbulo. Pantalla completa conservó la selección y el zoom del 122% al entrar y salir.
- En el atlas se probó la pinza al 130%, la búsqueda y el enfoque del parietal izquierdo, la ficha contextual y el aislamiento. La etiqueta siguió disponible al entrar en pantalla completa.
- La huella de SQLite coincidió y la comprobación de integridad devolvió `ok`. La compilación se instaló únicamente en el simulador.

## Visor 3D · Selector integrado y espacio de exploración

- Pasaron TypeScript, 101 pruebas y el empaquetado local de iOS.
- En el simulador, el selector de pulmones y músculos permaneció cerrado al entrar. La búsqueda y la selección cerraron el panel y abrieron la ficha contextual. En pulmones también se comprobó que la etiqueta seguía disponible en pantalla completa. En el atlas se encontró y enfocó el parietal izquierdo desde el panel.
- Los modos de anatomía de los exploradores aprovechan el espacio disponible sin un listado inferior. Las pantallas de simulación conservan sus controles didácticos.
- La huella SQLite coincidió antes y después del recorrido de pulmones, músculos y huesos. SQLite devolvió `ok`. La compilación se instaló únicamente en el simulador.

## Visor 3D · Auditoría de los once sistemas

- En el simulador se comprobaron corazón, pulmones, digestivo, urinario, nervioso, endocrino, linfático, piel, reproductor femenino y masculino, muscular y esqueleto. Cada explorador mostró un único botón Estructuras con el panel cerrado. Al elegir una estructura, el panel se cerró y apareció la ficha contextual.
- Se validaron 321 entradas del visor, incluidas 206 del atlas óseo, con descripción EN/ES y referencia HTTPS. Los huesos homólogos y las familias óseas comparten notas funcionales cuando corresponde. Pasaron TypeScript y 101 pruebas.
- SQLite devolvió `ok` y la huella de progreso coincidió antes y después. Solo se instaló en el simulador.

## Visor 3D · VoiceOver con HTTP bloqueado

- En el simulador iOS se verificó que el interruptor nativo de VoiceOver estaba activo. Se observó el contorno de foco y se usaron toques para enfocar y dobles toques para activar Anatomía, Estructuras, el lóbulo superior izquierdo, Más información y los controles de pantalla completa.
- Se excluyeron los controles del modelo del árbol accesible mientras el panel está abierto, se añadió el gesto de escape accesible y el botón de etiqueta comunica si su ficha está expandida. La salida de pantalla completa se movió arriba porque el aviso de depuración tapaba la posición anterior. Se verificó la salida en la segunda pasada.
- La sonda del paquete de prueba devolvió `-1009` tras relanzar. El modelo, la ficha y los datos de la referencia se mostraron desde el paquete local. Se comprobó la activación y el foco de VoiceOver, sin una auditoría del orden completo de lectura ni del audio.
- TypeScript y 101 pruebas pasaron. Coincidió la huella de SQLite y la integridad devolvió `ok`. Se instaló únicamente en el simulador.

## Rediseño iOS · Auditoría y validación

| Superficie auditada | Decisión de diseño |
|---|---|
| Hoy, Aprender, Explorar, Practicar y Perfil | Una acción destacada en Hoy. Filas con separador fino para los catálogos. Simulacros, atlas 2D, laboratorios y ajustes por demanda. |
| Bienvenida, preferencias y fichas de estructura y fuentes | Jerarquías de texto escalables, selección con marca y uso de las hojas nativas existentes. |
| Sesiones, Memory Lab, Molecular Lab, ECG, ciclo cardíaco, casos y exámenes | La vista compartida reduce bordes. Casos prioriza la decisión actual y el examen permite desplegar las respuestas del intento. |
| Sistemas anatómicos y simulaciones | Un visor compartido con etiquetas, fichas y selector. El modo reducido conserva acceso a Estructuras y pantalla completa. Las simulaciones conservan sus controles de aprendizaje. |
| Arranque y navegación | Se mantienen las cinco pestañas nativas, el estado de carga y los límites de área segura. |

Los componentes comunes usan los tokens de tema existentes, con tipografía del sistema y un área táctil base de 44 puntos. Se conservan las hojas contextuales del visor porque su integración mantiene la selección y la cámara durante los cambios de superficie. La sensibilidad de giro depende del tamaño del visor y de la ampliación. El feedback háptico acompaña el cambio de estructura.

- TypeScript, 101 pruebas y paquete iOS local correctos.
- Se recorrieron las cinco pestañas en inglés, se expandió el catálogo de simulacros y se comprobó la transición a español en apariencia oscura. En pulmones se verificaron el modo reducido, el selector en pantalla completa y la persistencia de la etiqueta al volver.
- SQLite devolvió `ok` y la huella de la base coincidió después de restaurar el idioma. Instalación limitada al simulador.
- Los once sistemas expusieron Estructuras y Ocultar controles, incluidas las vistas reproductoras femenina y masculina. En el atlas, la pinza llegó al 165 % en pantalla completa y mantuvo ese valor al salir. También se probó la búsqueda del parietal izquierdo, el aislamiento y el regreso a la vista anterior. La comprobación final de la base volvió a devolver `ok` con la misma huella.

## Visor 3D · Dynamic Type, VoiceOver y cadencia de renderizado

- Con el tamaño de accesibilidad máximo del simulador, se abrió Anatomía desde la vista desplazable de pulmones, se entró en pantalla completa, se buscó el lóbulo superior izquierdo y se leyó su ficha desplazable. «Enfocar estructura» devolvió al visor inmersivo. El selector y la ficha se presentan dentro de la misma superficie inmersiva para conservar la cámara y evitar el cierre de la pantalla completa al cambiar de panel.
- Se activó VoiceOver en Ajustes del simulador. El selector excluyó el visor del árbol accesible y el foco volvió a la etiqueta del lóbulo al seleccionar. Se comprobó por el contorno de foco de VoiceOver. El recorrido abrió la etiqueta y la ficha, cerró el panel y salió de pantalla completa conservando la selección. El foco del panel se implementa con la API de accesibilidad de React Native. [AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo)
- El instrumento Animation Hitches no admite el simulador. Se midieron los intervalos entre entregas de cuadros a Expo GL con una sonda temporal en una copia local del paquete iOS. Esta medida representa cadencia de envío, no presentación de GPU. Se excluyeron las pausas entre gestos.
- Atlas de cuerpo completo, tres giros en pantalla completa de 2,10 s cada uno. Resultados de 58,1, 50,5 y 59,5 FPS. El percentil 95 del intervalo entre cuadros fue 16,9, 33,4 y 16,9 ms, respectivamente.
- Simulación pulmonar, 60,0 FPS durante 18,25 s tras sustituir el temporizador por `requestAnimationFrame`. La medición inicial había dado 20,0 FPS. En la nueva medición el percentil 95 del intervalo entre cuadros fue 17,4 ms.
- TypeScript y 101 pruebas pasaron. SQLite devolvió `ok` con la misma huella de progreso. La compilación y la sonda se instalaron exclusivamente en el simulador y se restauró el paquete sin instrumentación.

## Atlas óseo · Rendimiento de rotación

- El atlas agrupa las piezas estáticas en una orden de dibujo por cuadro y usa una segunda orden si hay un hueso resaltado. Reutiliza los rangos individuales para el toque y la articulación de la rodilla. Conserva las mallas originales.
- Esqueleto completo en pantalla completa, simulador iOS 27.2. Tres rotaciones de 2,10 s dieron 60,0 FPS cada una, frente a 58,1, 50,5 y 59,5 FPS de la medición anterior. El percentil 95 del intervalo entre cuadros fue 16,9, 16,8 y 16,8 ms. La sonda temporal contó cuadros enviados a Expo GL y excluyó las pausas entre gestos.
- Se comprobó el modelo completo, la pinza al 165 %, la selección de un hueso por toque, el aislamiento, el retorno a la vista anterior y la flexión de rodilla a 90°. Pasaron TypeScript y 101 pruebas. SQLite devolvió `ok` y su huella coincidió antes y después. Solo se instaló en el simulador.
- En tres rotaciones largas (4,88–4,90 s), la medición simultánea obtuvo 58,4, 58,4 y 56,9 FPS. Hubo una entrega a Expo GL por cada evento de movimiento recibido en esas tres pasadas. En una pasada larga anterior sin contabilizar eventos, el mínimo fue 55,1 FPS.

## Renderizador 3D compartido · Búferes de geometría

- Se agruparon los atributos de posición y normales y los índices de cada modelo en dos búferes compartidos. Cada pieza mantiene su rango de índices para conservar color, profundidad, selección y deformaciones de simulación. Las partículas conservan su búfer separado.
- Pasaron TypeScript y 102 pruebas, incluida una prueba que mezcla índices de entrada de 16 y 32 bits y comprueba los desplazamientos por encima de 65 535 vértices.
- En el simulador se probó la apertura del selector y la ficha contextual en los once sistemas, con ambas vistas del reproductor. SQLite devolvió `ok` y la huella de progreso coincidió antes y después.
- Se comprobó reproducción y pausa del ciclo cardíaco, respiración, tránsito digestivo y filtración renal. La sonda en el paquete local registró 20,0, 59,7, 20,2 y 20,1 FPS enviados a Expo GL, respectivamente. Corazón, digestivo y urinario mantienen sus temporizadores de reproducción existentes. Se restauró el paquete sin instrumentación en el simulador.

## Simulaciones 3D · Cadencia de reproducción

- Corazón, digestivo y urinario usan `requestAnimationFrame` con tiempo transcurrido por cuadro. Se conservaron las duraciones didácticas y el comportamiento de ciclo continuo del corazón y fin de recorrido de digestivo y urinario.
- La sonda temporal midió los intervalos entre entregas a Expo GL en iOS Simulator 27.2. Los FPS corresponden al envío de cuadros. La presentación de GPU queda fuera de la medición.

| Simulación | FPS anteriores | FPS medidos | Ventana | P95 entre cuadros |
|---|---:|---:|---:|---:|
| Corazón | 20,0 | 60,0 | 8,42 s | 18,7 ms |
| Digestivo | 20,2 | 60,0 | 9,99 s | 19,1 ms |
| Urinario | 20,1 | 59,6 | 9,94 s | 20,5 ms |

- Se comprobó reproducción y pausa de las tres simulaciones en inglés y en español con tema oscuro. Tras restaurar las preferencias, la huella del volcado completo de SQLite coincidió con la inicial y `PRAGMA integrity_check` devolvió `ok`. Pasaron TypeScript, las 102 pruebas y la compilación Release para iOS Simulator. Se instaló y abrió la Release final sin la sonda. La huella de SQLite volvió a coincidir con la inicial.

### iPhone 15 Plus · Release firmada

- En iOS 27.2.1 se abrió cada simulación por enlace directo. Una sonda temporal inició y pausó la reproducción en la Release firmada y registró una ventana de unos 10 segundos tras el primer segundo de animación. Se midieron entregas de cuadros a Expo GL. La presentación de GPU queda fuera de esta medición.

| Simulación | FPS medidos | Ventana | P95 entre cuadros |
|---|---:|---:|---:|
| Corazón | 60,1 | 9,97 s | 17,8 ms |
| Digestivo | 60,1 | 9,99 s | 17,8 ms |
| Urinario | 60,1 | 9,97 s | 18,2 ms |

- Se instaló y abrió la Release final sin la sonda. La huella del volcado completo de SQLite coincidió con la copia previa a la instalación y ambas copias devolvieron `ok` en `PRAGMA integrity_check`.
- VoiceOver y modo avión con Wi-Fi apagado siguen pendientes. El iPhone estaba conectado por red local y DevToolsSecurity estaba deshabilitado en el Mac, lo que impide usar el controlador XCTest.

## Atlas óseo · Altura del selector de regiones

- En Release para iOS Simulator se comprobó que la fila conserva botones compactos de 44 puntos en español con tema claro y crece con el texto en inglés con la categoría máxima de accesibilidad y tema oscuro. Se seleccionó Columna y se desplazó la fila horizontalmente hasta Manos. El visor ocupa la altura restante en el diseño fijo.
- Pasaron TypeScript, las 102 pruebas y las compilaciones Release para simulador y dispositivo. Se instaló la Release en el iPhone 15 Plus y se abrió el atlas. La huella de SQLite coincidió tras la instalación y la comprobación de integridad devolvió `ok`.

## Aprender y Explorar · Búsqueda y destinos 3D

- Pasaron TypeScript, 103 pruebas y Xcode Release para el simulador. En la Release se buscó `sternm` en Aprender y se abrió el esternón directamente en el atlas 3D.
- Tras reiniciar se comprobó el historial reciente. Explorar mostró el catálogo 3D sin accesos al esqueleto 2D ni al grupo de laboratorios. SQLite migró a la versión 5, devolvió `ok` y el volcado de los datos preexistentes conservó su huella al excluir la tabla nueva de historial.

## Tegumentario · Comprobación de la superficie corporal

- La comprobación del OBJ FJ2810 de BodyParts3D 4.0 detectó discrepancias en cinco huesos craneofaciales. La Release mantiene el recurso tegumentario existente y excluye la superficie corporal candidata. [Resultados y procedimiento](docs/MEDICAL_SOURCES.md#resultado-de-la-comprobación-de-registro)
- La compilación Release firmada se instaló y abrió en el iPhone 15 Plus. Tras el arranque, SQLite informó versión 5 e integridad `ok`. La huella de los datos preexistentes coincidió al excluir la nueva tabla de historial de búsqueda.

## Continuidad funcional del atlas

- Las compilaciones Xcode Debug y Release para simulador, TypeScript y las 103 pruebas pasaron. Las pruebas unitarias por sistema verifican IDs del GLB, atribuciones y etapas de las simulaciones. El inventario y las condiciones de aceptación están en [la matriz anatómica](FEATURE_MATRIX.md#inventario-anatómico-y-control-de-regresiones).
- Con el paquete de desarrollo embebido, Explorar abrió los ocho módulos auditados con el selector Estructuras y la opción de pantalla completa. Se buscó y enfocó el apéndice vermiforme en Digestivo y se conservó su etiqueta y ficha al entrar en pantalla completa. En Aprender, las búsquedas de peristalsis y retroalimentación tiroidea abrieron los controles de sus simulaciones.
- Con Release se comprobó el catálogo reducido y la ausencia de resultados de retroalimentación tiroidea. El paquete contenía los ocho GLB del catálogo Release, incluidos los recursos utilizados por las lecciones de corazón y osteología, y excluía los siete GLB de los cinco módulos de vista previa. La huella de la base de datos, omitiendo el historial de búsqueda ejercitado, coincidió antes y después. SQLite devolvió `ok`.
- En una copia temporal del paquete de simulador se sustituyó el GLB de piel por bytes inválidos. Se comprobó el mensaje de error y se abrió la ficha de la dermis con su descripción y referencia. Los controles de cámara permanecieron ocultos mientras la escena estaba indisponible.
- Se comprobó Explorar en inglés con apariencia del sistema y se repitió en español con apariencia oscura. En español se abrió el atlas muscular y la búsqueda de termorregulación cutánea llevó a los controles de respuesta térmica.
- Quedan pendientes la revisión médica y editorial del inventario, la aceptación completa con VoiceOver y texto ampliado y el perfil comparable de rendimiento por escena. Esta comprobación se limitó a simuladores.

## Report QA · continuidad del visor y del progreso

- Se regeneró el paquete JavaScript de desarrollo y se instaló únicamente en el simulador Medora Report QA sobre la base nativa de simulador ya compilada. Explorar mostró los once módulos. En español, el módulo Piel abrió el corte esquemático, seleccionó Dermis en Estructuras y conservó su etiqueta y ficha al entrar en pantalla completa.
- Tras la migración a SQLite 5, `PRAGMA integrity_check` devolvió `ok` y el volcado preexistente coincidió al excluir la tabla nueva y vacía de historial de búsqueda. Pasaron TypeScript y las 103 pruebas. La capa corporal candidata sigue fuera del paquete por el [cruce confirmado en los cortes del cóccix](docs/MEDICAL_SOURCES.md#cortes-locales-de-órbitas-y-cóccix).

## Capas corporales registradas · Medora Report QA

- `python3 scripts/check-registered-body-layers.py assets/registered-body-layers.glb` confirmó que las tres mallas son cerradas por incidencia de aristas, que ninguna caja de triángulo de piel se solapa con las de los huesos y que todos los vértices del sacro y cóccix quedan dentro de las envolventes frontal y lateral. Las cajas de ambos huesos tampoco se solapan.
- Compiló Xcode para iOS Simulator. Se comprobó que el paquete Release excluye el GLB. El paquete de desarrollo se generó con `EXPO_PUBLIC_MEDORA_REPORT_QA=1` y se instaló sobre el simulador Medora Report QA.
- En español y tema oscuro, Piel en 3D → Capas corporales · QA mostró la piel translúcida con el sacro y el cóccix. Se verificaron selección en Estructuras, enfoque, etiqueta, información contextual, aislamiento y pantalla completa para ambos huesos. Termorregulación se abrió desde el mismo módulo y SQLite devolvió `ok` con el volcado idéntico. Pasaron TypeScript y las 103 pruebas.
- Pendientes la revisión anatómica humana, la aceptación completa con VoiceOver, tamaños ampliados y las mediciones de rendimiento. La prueba no incluyó superposición con el esqueleto de otro sujeto.

## Auditoría de superposición global del atlas

- `scripts/audit-body-overlay.py` evaluó los 206 huesos con ajustes rígido y uniforme, referencias reservadas y búsqueda de contactos de triángulos. Se comprobó que el algoritmo recupera una rotación, traslación y escala conocidas en un caso sintético. Ambos ajustes anatómicos fallaron las comprobaciones de alineación y cruce. La superposición no se instaló en Report QA. Pasaron TypeScript y las 103 pruebas. [Resultados geométricos](docs/MEDICAL_SOURCES.md#registro-global-sobre-el-atlas-de-206-huesos)

## Consolidación de anatomía · Visor y recuperación

- TypeScript, 103 pruebas y Xcode Release para simulador pasaron. El paquete Release excluyó los GLB de piel de desarrollo, atlas muscular y capas de Report QA. Se generó un paquete local de desarrollo para probar los visores en Medora Report QA.
- Se abrieron las once rutas anatómicas y se verificó que las once cargaron su visor y ofrecieron pantalla completa. En español se activaron ambos botones de giro en pantalla completa en Esqueleto y Digestivo. Al volver se mantuvo el acceso a los controles normales.
- Una copia temporal con `skeleton-atlas.glb` dañado mostró el error y Reintentar. El selector compartido permitió escribir «esternón» y tocar el resultado con el teclado abierto. Se abrió la ficha con su referencia. Se restauró el paquete válido y SQLite devolvió `ok` con el volcado idéntico.
- La prueba de teclado y controles usó el árbol de accesibilidad del simulador. Quedan pendientes la aceptación manual completa con VoiceOver, texto ampliado y Reduce Motion, además de iPad y perfilado por escena.

## Vistas anatómicas y precisión de selección · Report QA

- Pasaron TypeScript, 105 pruebas y la compilación iOS para simulador. Las pruebas añadidas cubren el píxel exacto, la tolerancia cuando se toca el fondo, el rechazo de empates, y el giro por el camino angular más corto sin perder enfoque ni zoom.
- En Esqueleto, Nervioso y Muscular se abrieron las vistas anterior, posterior y ambas laterales en pantalla completa. Se conservó el zoom del 122 % al cambiar a posterior. Se verificó la vista anterior del historial, la salida de pantalla completa y la huella idéntica de SQLite.
- La selección directa sobre la malla abrió la etiqueta y la ficha contextual en los tres visores en pantalla completa. Se verificaron el esternón, el hemisferio cerebral izquierdo y el pectoral mayor. Para Nervioso y Muscular se relanzó la app antes de abrir cada atlas.
- Se registraron tres giros horizontales de aproximadamente 2,10 s por modelo en pantalla completa, sin selección activa. Una sonda temporal midió las llamadas a dibujo del visor, el intervalo entre ellas y el tiempo síncrono de envío desde JavaScript. La compilación normal se reinstaló al terminar.

| Escena | FPS de envío por giro | P95 del intervalo por giro | P95 del envío síncrono JS |
|---|---|---|---|
| Esqueleto | 58,59 / 59,53 / 60,00 | 16,91 / 16,75 / 16,79 ms | 0,01–0,02 ms |
| Nervioso | 59,52 / 60,00 / 51,43 | 16,70 / 16,79 / 33,49 ms | 0,04 ms |
| Muscular | 60,00 / 60,00 / 60,00 | 16,79 / 16,85 / 16,79 ms | 0,05 ms |

La cadencia medida es de envío a Expo GL en simulador. Quedan pendientes la presentación real de GPU, memoria, latencia táctil extremo a extremo y las comprobaciones manuales de VoiceOver y Reduce Motion. [Expo GLView SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/gl-view/)
