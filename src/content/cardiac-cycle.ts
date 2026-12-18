export const cardiacSources = {
  phases: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle',
  tracing: 'https://journals.physiology.org/doi/full/10.1152/advan.00046.2022'
} as const;

export const phaseContent = {
  en: {
    contraction: ['Isovolumetric contraction', 'Mitral valve closes', 'Both valves are closed. Left ventricular pressure rises while volume stays constant.'],
    ejection: ['Ventricular ejection', 'Aortic valve opens', 'Left ventricular pressure exceeds aortic pressure. Blood enters the aorta and ventricular volume falls.'],
    relaxation: ['Isovolumetric relaxation', 'Aortic valve closes', 'Both valves are closed. Ventricular pressure falls at constant volume. The small notch is on the aortic pressure curve.'],
    filling: ['Ventricular filling', 'Mitral valve opens', 'Blood moves from the left atrium into the ventricle. Filling is faster early in this phase.'],
    atrial: ['Atrial contraction', 'Late ventricular filling', 'The left atrium contracts and adds to ventricular filling before the next beat.']
  },
  es: {
    contraction: ['Contracción isovolumétrica', 'Cierra la válvula mitral', 'Ambas válvulas están cerradas. La presión del ventrículo izquierdo aumenta y su volumen se mantiene constante.'],
    ejection: ['Eyección ventricular', 'Abre la válvula aórtica', 'La presión del ventrículo izquierdo supera la presión aórtica. La sangre entra en la aorta y el volumen ventricular disminuye.'],
    relaxation: ['Relajación isovolumétrica', 'Cierra la válvula aórtica', 'Ambas válvulas están cerradas. La presión ventricular cae a volumen constante. La pequeña incisura se observa en la curva de presión aórtica.'],
    filling: ['Llenado ventricular', 'Abre la válvula mitral', 'La sangre pasa de la aurícula izquierda al ventrículo. El llenado es más rápido al inicio de esta fase.'],
    atrial: ['Contracción auricular', 'Llenado ventricular tardío', 'La aurícula izquierda se contrae y completa el llenado ventricular antes del siguiente latido.']
  }
} as const;
