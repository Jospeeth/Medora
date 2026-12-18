# Pruebas

- `npm run check` verifica TypeScript. `npm test` verifica SQLite, progreso, FSRS y recursos moleculares.
- `npm run ios` arranca el proyecto local. La validación Release se ejecuta en simulador con Metro apagado.
- Para Molecular Lab, comparar los recuentos de sesiones y repasos antes y después de actualizar. Abrir láminas 2D, rotar L-alanina en 3D y contestar una pregunta. Cerrar el proceso y reanudar la respuesta guardada. Completar y comprobar resultado y cola de errores.
- La variante de QA verifica el error de desconexión `-1009` en cada arranque. El modo avión del sistema queda pendiente en un iPhone físico.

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
