# Directrices de Medora

Medora es una app educativa de medicina para iOS con React Native, Expo Router, TypeScript estricto y SQLite local.

## Arquitectura y calidad

- Solo rutas en `src/app`. Separa funcionalidades, UI compartida, infraestructura y contenido en `src/features`, `src/shared`, `src/core` y `src/content`. Mantén aprendizaje y evaluación fuera de la UI. Usa interfaces tipadas para SQLite y servicios externos cuando exista un consumidor concreto. Protege el progreso con IDs estables y migraciones compatibles.
- Para trabajo Expo, empieza con [expo-overview](.agents/skills/expo-overview/SKILL.md) y consulta las skills de VEPO pertinentes. Usa documentación oficial de la versión instalada para APIs, almacenamiento, configuración o distribución. Conserva cabeceras y revisiones de origen en [skills-lock.json](skills-lock.json).
- Usa controles iOS, texto escalable, VoiceOver, contraste verificable y alternativas a gestos. Comprueba EN/ES y temas claro/oscuro. Separa las traducciones de interfaz del contenido médico versionado. Ejecuta tipado, pruebas pertinentes y compilación iOS para cambios de app.

## Investigación, alcance y eficiencia

- Revisa primero el estado de Git, contratos, manifiestos y scripts pertinentes. Reutiliza componentes, dependencias, contenido y activos existentes. Investiga alternativas mantenidas y fuentes oficiales antes de crear algo nuevo. Integra solo recursos con derechos comerciales verificados y atribución registrada.
- Traza las afirmaciones médicas a fuentes autorizadas. Marca `UNVERIFIED` lo que carezca de evidencia y `BLOCKED` los derechos inciertos. Etiqueta casos ficticios y modelos esquemáticos. Publica solo contenido con derechos verificados, revisión médica humana y aprobación editorial.
- Haz auditorías focalizadas. Reserva la auditoría integral para una solicitud explícita o un cambio arquitectónico mayor que la requiera. Usa búsquedas dirigidas, lecturas incrementales y scripts existentes. Omite cachés, dependencias y generados salvo necesidad. Ejecuta primero pruebas focalizadas y actualiza solo los documentos afectados.
- Ejecuta el [protocolo de desarrollo autónomo](docs/DEVELOPMENT_WORKFLOW.md) dentro del alcance reversible aprobado. Pide aprobación para ampliarlo, cambiar arquitectura, navegación o persistencia, añadir dependencias mayores o servicios de pago, realizar operaciones destructivas o publicar la app. Conserva los cambios ajenos. Reporta archivos, comprobaciones y bloqueos.

## Documentación por tarea

| Tarea | Consulta |
|---|---|
| Planificación, investigación inicial y coordinación de dos agentes | [Flujo de desarrollo](docs/DEVELOPMENT_WORKFLOW.md) |
| Implementación y QA | [Arquitectura](ARCHITECTURE.md), [requisitos de producto](docs/PRODUCT_ENGINEERING.md), [pruebas](TESTING.md) |
| Estado y prioridades | [Visión](PRODUCT_VISION.md), [roadmap](ROADMAP.md), [matriz](FEATURE_MATRIX.md), [próxima tarea](NEXT_TASK.md) |
| Fuentes, APIs y activos | [Candidatos y APIs](docs/MEDICAL_SOURCES.md), [procedencia y atribución](ASSET_LICENSES.md) |
| Autoría, ingesta, derechos y publicación | [Esquema](docs/CONTENT_SCHEMA.md), [flujo de validación](docs/MEDICAL_VALIDATION.md), [revisiones por contenido](MEDICAL_CONTENT_VALIDATION.md) |

## Activación de Token Guardian

- Activa automáticamente `$token-guardian` al iniciar tareas de implementación, depuración, refactorización, pruebas, exploración del repositorio o traspaso de sesión. Carga `~/.agents/skills/token-guardian/SKILL.md`.
- Usa `BALANCED` por defecto, `AGGRESSIVE` para correcciones localizadas y `ULTRA` para cambios pequeños y triviales. Para cambios de alto riesgo, usa `BALANCED` con verificación ampliada y consulta `references/ios-safety.md` de la skill.
- Mantén las verificaciones de seguridad y privacidad, arquitectura, integridad de datos y precisión del contenido médico educativo en todos los modos. Aplica las directrices existentes y amplía la revisión cuando el riesgo lo requiera.
