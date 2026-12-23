# Registro de desarrollo

- Fases 1–2. Navegación, osteología, SQLite versionado y reanudación local.
- Fase 3A. Corazón 3D y sesiones independientes por lección.
- Fase 3B. Tarjetas de imagen y texto, FSRS-6 y repaso de errores.
- Fase 4. Molecular Lab con 20 láminas locales, conformación seleccionable de L-alanina, búsqueda e identificación con el motor común. Los fallos pasan a Memory Lab. La aceptación técnica se registra en [TESTING.md](TESTING.md).
- Fase 5. Simulación esquemática del corazón izquierdo, con curvas sincronizadas, eventos valvulares, reproducción lenta y controles de frecuencia y llenado.
- Fase 5, ECG. Derivación II esquemática de dos latidos, cursor temporal, anotaciones P/PR/QRS/ST/T y cinco ejercicios con reanudación y conexión a Memory Lab.
- Fase 5, Clinical Lab. Primer caso ficticio de fatiga y microcitosis con tres decisiones, hallazgos progresivos, retroalimentación por alternativa y reanudación local.
- Fase 5, Clinical Lab. Segundo caso ficticio de palpitaciones, con medición de intervalos R–R en un ECG sintético y tres decisiones diagnósticas con retroalimentación.
- Fase 5, Clinical Lab. Tercer caso ficticio de disnea de esfuerzo con comparación de presiones durante el ciclo cardíaco, tres decisiones y reanudación local.
- Fase 5, Clinical Lab. Cuarto caso ficticio de tamiz neonatal con comparación de fenilalanina y tirosina en Molecular Lab, tres decisiones y reanudación local.
- Fase 5, Clinical Lab. Quinto caso ficticio de soplo continuo con orientación de los grandes vasos en 3D y diagnóstico por Doppler.
- Fase 5, Clinical Lab. Sexto caso ficticio de fractura de cadera con exploración de la pelvis y el fémur en osteología, tres decisiones y reanudación local.
- Fase 5, Clinical Lab. Séptimo caso ficticio de anemia macrocítica con tres decisiones y tres tarjetas que se desbloquean en Memory Lab al finalizar.
- Fase 5, Clinical Lab. Octavo caso ficticio de taquicardia sinusal con medición R–R, comparación de la diástole a dos frecuencias y reanudación local.
- Fase 5, Clinical Lab. Noveno caso ficticio de traumatismo torácico con comparación de esternón y costillas, orientación de los ventrículos en 3D y localización de una fractura en un informe tomográfico.
- Fase 5, Clinical Lab. Décimo caso ficticio sobre aminoácidos ramificados, comparación molecular y repaso visual programado en Memory Lab.
- Fase 5, Clinical Lab. Undécimo caso ficticio de conducción AV con medición del PR en dos latidos y un mazo con un trazado reutilizado en Memory Lab.
- Fase 5, Clinical Lab. Duodécimo caso ficticio de disnea y fracción de eyección reducida, con comparación del volumen ventricular y tarjetas de repaso programado.
- Fase 5, Clinical Lab. Decimotercer caso ficticio de comunicación interauricular, con comparación de aurículas en 3D, decisiones diagnósticas y tarjeta anatómica en Memory Lab.
- Fase 5, Clinical Lab. Decimocuarto caso ficticio de dolor de hombro con lámina de osteología, interpretación radiográfica y tarjeta visual de repaso.
- Fase 5, Clinical Lab. Decimoquinto caso ficticio de conducción AV 2:1 con ECG, comparación del gasto cardíaco y repaso de ambas vistas en Memory Lab.
- Fase 5, Clinical Lab. Decimosexto caso ficticio sobre presión diferencial entre extremidades, cambios costales y localización aórtica, con dos tarjetas visuales en Memory Lab.
- Fase 5, Clinical Lab. Decimoséptimo caso ficticio sobre hiperpotasemia y acidosis tubular renal, con ECG interactivo, comparación molecular y tres tarjetas de repaso FSRS.
- Fase 5, Clinical Lab. Decimoctavo caso ficticio sobre enfermedad de Graves, con comparación molecular, simulación del gasto cardíaco y tres tarjetas de repaso FSRS.
- Fase 5, Clinical Lab. Decimonoveno caso ficticio sobre embolia pulmonar y homocistinuria clásica, con grandes vasos en 3D, comparación de aminoácidos azufrados y tarjetas FSRS.
- Fase 5, Clinical Lab. Vigésimo caso ficticio sobre osteogénesis imperfecta, con identificación del fémur proximal, comparación de glicina y alanina y tres tarjetas FSRS.
- Fase 5, Clinical Lab. Vigésimo primer caso ficticio sobre bloqueo de rama derecha, con comparación de ECG V1 y V6, exploración de los ventrículos en 3D y tres tarjetas FSRS.
- Fase 5, Clinical Lab. Vigésimo segundo caso ficticio de osteomalacia, con comparación del QT, localización pélvica de pseudofracturas y tres tarjetas FSRS.
- Fase 5, Clinical Lab. Caso 23 de taponamiento cardíaco con comparación del llenado ventricular, cavidades 3D y tres tarjetas FSRS.
- Fase 5, Clinical Lab. Caso 24 de trauma pélvico y choque hemorrágico, con identificación de la sínfisis púbica, comparación del gasto cardíaco y tres tarjetas FSRS.
- Fase 5, Clinical Lab. Caso 25 de infarto inferior con ECG recíproco, anatomía coronaria 3D, comparación de la eyección y cuatro tarjetas FSRS.
- Fase 5, Clinical Lab. Caso 26 de neumotórax a tensión con osteología costal, ECG de taquicardia sinusal, comparación del llenado ventricular y cuatro tarjetas FSRS.
- Fase 6A. Atlas de 206 huesos en 3D, selección por toque y lista bilingüe, aislamiento, vistas regionales y simulación didáctica de la rodilla derecha.
- Fase 6B. Corazón 3D con cuatro cámaras y cuatro válvulas, exploración anatómica y ciclo sincronizado con flujo.
- Fase 6B. Pulmones 3D con cinco lóbulos seleccionables, vía aérea proximal y diafragma, y simulación interactiva de ventilación tranquila.

- **Fase 6C.** Se añadió el explorador digestivo con mallas de BodyParts3D y un recorrido didáctico con simulación de la contracción detrás del contenido. Se reutilizó el visor nativo y se conservó el esquema de SQLite.

- **Fase 6C.** Se añadió el sistema urinario 3D, el esquema de filtración y la animación del recorrido bilateral de la orina. La integración reutiliza el visor y conserva el esquema y los registros de SQLite.

- **Fase 6C.** Se incorporaron el atlas 3D del sistema nervioso central y la simulación del impulso. El modelo combina mallas de BodyParts3D y del Human Reference Atlas. Se conserva el estado de estudio de SQLite.

- Piloto del motor de aprendizaje. Dos lecciones bilingües validan la carga JSON, las referencias a activos locales, la evaluación, los recorridos ramificados, los checkpoints y el repaso FSRS. La prueba manual de aceptación está en [TESTING.md](TESTING.md).

- **Fase 6E.** Tras la aprobación del cuarto simulacro, se añadió el quinto sobre fisiología digestiva y metabolismo. Las seis preguntas bilingües, la retroalimentación y las explicaciones se incluyen en el paquete local. El examen tiene un checkpoint propio en SQLite. [Pruebas](TESTING.md) · [Revisión de contenido](MEDICAL_CONTENT_VALIDATION.md)

- **Fase 6E.** Tras la aprobación del quinto simulacro, se añadió el sexto sobre el sistema linfático e inmunitario. El paquete local incluye seis preguntas bilingües, retroalimentación por respuesta y explicaciones del tutor. El intento usa un checkpoint propio en SQLite. [Pruebas](TESTING.md) · [Revisión de contenido](MEDICAL_CONTENT_VALIDATION.md)

- **Fase 6E.** Tras la aprobación del sexto simulacro, se añadió el séptimo sobre piel y termorregulación. Sus seis preguntas bilingües, la retroalimentación y las explicaciones del tutor se incluyen en el paquete local. El progreso se guarda en un checkpoint propio de SQLite. [Pruebas](TESTING.md) · [Revisión de contenido](MEDICAL_CONTENT_VALIDATION.md)

- **Fase 6E.** Tras la aprobación del séptimo simulacro, se añadió el octavo sobre el sistema reproductor y el ciclo menstrual. El paquete local incluye seis preguntas bilingües, retroalimentación por respuesta y explicaciones del tutor. El intento usa un checkpoint propio de SQLite. [Pruebas](TESTING.md) · [Revisión de contenido](MEDICAL_CONTENT_VALIDATION.md)

- **Fase 6E.** Tras la aprobación del octavo simulacro, se añadió un simulacro integrador con tres casos ficticios y dos preguntas bilingües por caso. La retroalimentación y las explicaciones del tutor se incluyen en el paquete local. El intento usa un checkpoint propio de SQLite. [Pruebas](TESTING.md) · [Revisión de contenido](MEDICAL_CONTENT_VALIDATION.md)

- **Continuidad del atlas tegumentario.** Se reprodujo el registro del cóccix suplementario desde los OBJ extraídos con el conversor existente. El residuo máximo fue de 0,000056 mm por coordenada. Persisten los dos cruces piel–cóccix en cada plano sagital muestreado. La capa queda fuera de QA hasta verificar el registro anatómico. Se añadieron criterios de aceptación al roadmap de aprendizaje, laboratorios, pacientes virtuales y tutor contextual. [Auditoría](docs/MEDICAL_SOURCES.md#reproducción-del-registro-sacrococcígeo-de-origen) · [Roadmap](ROADMAP.md#evolución-de-la-plataforma-de-aprendizaje)

- **Capas corporales · Report QA.** Se integraron tres mallas co-registradas del Visible Human Male v1.5 de Human Reference Atlas como vista previa. La piel translúcida, el sacro y el cóccix se presentan en sus coordenadas originales con selección, enfoque y aislamiento en el visor compartido. [Procedencia y verificación](docs/MEDICAL_SOURCES.md#conjunto-alternativo-del-mismo-sujeto) · [Pruebas](TESTING.md#capas-corporales-registradas--medora-report-qa)

- **Consolidación de anatomía.** Se revisaron las rutas de Explorar, las restricciones de compilación, las actividades anatómicas ya disponibles y la procedencia y validación de los GLB. La auditoría incorpora el recuento de nodos, triángulos y tamaño por escena y da prioridad de perfilado a esqueleto, nervioso y muscular. El visor permite girar con botones en pantalla completa. El atlas óseo usa el selector compartido para abrir fichas cuando falla el modelo, con reintento accesible desde la misma vista. El selector ahora evita que el teclado tape las coincidencias al buscar. [Inventario técnico](FEATURE_MATRIX.md#auditoría-técnica-de-los-activos-anatómicos) · [Plan de consolidación](ROADMAP.md#consolidación-de-anatomía)

- **Selección y vistas anatómicas.** El selector táctil compartido prioriza el píxel exacto. Si al tocar se acierta el fondo, examina hasta dos píxeles vecinos y deja sin selección los empates entre estructuras. Esqueleto, Nervioso y Muscular ofrecen vistas anterior, posterior y laterales en el visor, con enfoque, zoom y acceso a la vista previa. [Pruebas y perfil de giros](TESTING.md#vistas-anatómicas-y-precisión-de-selección--report-qa)
