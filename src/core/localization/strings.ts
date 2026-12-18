export type Locale = 'en' | 'es';

const en = {
  today: 'Today', learn: 'Learn', explore: 'Explore', practice: 'Practice', profile: 'Profile',
  next: 'Continue', back: 'Back', done: 'Finish setup', save: 'Save preferences',
  language: 'Language', welcome: 'A clearer way to learn medicine.', chooseLanguage: 'Choose your study language.',
  level: 'Where are you in your studies?', interests: 'What interests you?', selectMany: 'Choose one or more subjects.',
  goal: 'What do you want to work on?', pace: 'Set your daily pace', exam: 'When is your next exam?',
  optional: 'Optional. Use YYYY-MM-DD, or leave this blank.', invalidDate: 'Enter a valid date in YYYY-MM-DD format.',
  premed: 'Preparing for medical school', preclinical: 'Preclinical years', clinical: 'Clinical years',
  anatomy: 'Anatomy', physiology: 'Physiology', biochemistry: 'Biochemistry', pathology: 'Pathology',
  foundation: 'Build a strong foundation', recall: 'Improve recall', exams: 'Prepare for exams',
  studyPlan: 'YOUR STUDY PLAN', daily: 'Daily goal', start: 'Start lesson', resume: 'Resume lesson', revisit: 'Revisit lesson',
  first: 'Your next lesson', streak: 'Day streak', xp: 'XP earned', min: 'min', lessons: 'Lessons completed',
  atlas: 'Anatomy Lab', atlasSub: 'Select a marker or choose a structure from the list.',
  front: 'Anterior view', skeletonAlt: 'Anterior illustration of the human skeleton', structures: 'Structures',
  simple: 'Simple', advanced: 'Advanced', sources: 'Sources and illustration', attribution: 'Skeleton by Mariana Ruiz Villarreal, unlabeled adaptation by Mikael Häggström. Public domain.',
  reference: 'OpenStax • Anatomy and Physiology 2e', contentStatus: 'Prototype content · professional review pending',
  study: 'Study', identify: 'Identify', finish: 'See results', label: 'Identify the marked structure', aminoAcidPrompt: 'Identify the amino acid',
  accessibleClue: 'Text clue', check: 'Check answer', correct: 'Correct', incorrect: 'Review this structure',
  complete: 'Session complete', score: 'Correct answers', returnToday: 'Back to Today', tryAgain: 'Practice again',
  practiceIntro: 'Identify three structures from the skeletal lesson and get feedback as you go.',
  practiceStart: 'Start identification', preferences: 'Study preferences', appearance: 'Appearance',
  system: 'System', light: 'Light', dark: 'Dark', edit: 'Edit preferences', cancel: 'Cancel',
  local: 'Progress is stored on this device.', loadError: 'Could not open your study data.', retry: 'Try again',
  saveError: 'Could not save. Try again.', noExam: 'No exam date', examIn: 'Days until exam', viewing: 'VIEWING', subject: 'Subject'
};

const es: typeof en = {
  today: 'Hoy', learn: 'Aprender', explore: 'Explorar', practice: 'Practicar', profile: 'Perfil',
  next: 'Continuar', back: 'Atrás', done: 'Terminar configuración', save: 'Guardar preferencias',
  language: 'Idioma', welcome: 'Una forma más clara de aprender medicina.', chooseLanguage: 'Elige tu idioma de estudio.',
  level: '¿En qué etapa estás?', interests: '¿Qué temas te interesan?', selectMany: 'Elige una o más materias.',
  goal: '¿Qué quieres lograr?', pace: 'Elige tu ritmo de estudio', exam: '¿Cuándo es tu próximo examen?',
  optional: 'Opcional. Usa AAAA-MM-DD o deja el campo vacío.', invalidDate: 'Ingresa una fecha válida en formato AAAA-MM-DD.',
  premed: 'Preparación para estudiar medicina', preclinical: 'Etapa preclínica', clinical: 'Etapa clínica',
  anatomy: 'Anatomía', physiology: 'Fisiología', biochemistry: 'Bioquímica', pathology: 'Patología',
  foundation: 'Construir una base sólida', recall: 'Recordar mejor lo que estudio', exams: 'Preparar exámenes',
  studyPlan: 'TU PLAN DE ESTUDIO', daily: 'Meta diaria', start: 'Empezar lección', resume: 'Retomar lección', revisit: 'Repasar lección',
  first: 'Tu próxima lección', streak: 'Días de racha', xp: 'XP ganados', min: 'min', lessons: 'Lecciones completadas',
  atlas: 'Laboratorio de anatomía', atlasSub: 'Toca un marcador o elige una estructura de la lista.',
  front: 'Vista anterior', skeletonAlt: 'Ilustración anterior del esqueleto humano', structures: 'Estructuras',
  simple: 'Sencillo', advanced: 'Avanzado', sources: 'Fuentes e ilustración', attribution: 'Esqueleto de Mariana Ruiz Villarreal, adaptación sin rótulos de Mikael Häggström. Dominio público.',
  reference: 'OpenStax • Anatomy and Physiology 2e', contentStatus: 'Contenido del prototipo · revisión profesional pendiente',
  study: 'Estudiar', identify: 'Identificar', finish: 'Ver resultados', label: 'Identifica la estructura marcada', aminoAcidPrompt: 'Identifica el aminoácido',
  accessibleClue: 'Pista de texto', check: 'Comprobar respuesta', correct: 'Correcto', incorrect: 'Repasa esta estructura',
  complete: 'Sesión completada', score: 'Respuestas correctas', returnToday: 'Volver a Hoy', tryAgain: 'Practicar de nuevo',
  practiceIntro: 'Identifica tres estructuras de la lección de osteología y revisa la explicación de cada respuesta.',
  practiceStart: 'Empezar identificación', preferences: 'Preferencias de estudio', appearance: 'Apariencia',
  system: 'Sistema', light: 'Clara', dark: 'Oscura', edit: 'Editar preferencias', cancel: 'Cancelar',
  local: 'El progreso se guarda en este dispositivo.', loadError: 'No se pudieron abrir tus datos de estudio.', retry: 'Reintentar',
  saveError: 'No se pudo guardar. Inténtalo otra vez.', noExam: 'Sin fecha de examen', examIn: 'Días para el examen', viewing: 'EN PANTALLA', subject: 'Materia'
};

export const strings = { en, es };
