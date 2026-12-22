export const digestivePhases = [
  { id: 'esophagus', en: ['Esophageal propulsion', 'A wave of contraction behind the bolus moves it toward the stomach.'],
    es: ['Propulsión esofágica', 'Una onda de contracción detrás del bolo lo impulsa hacia el estómago.'] },
  { id: 'stomach', en: ['Gastric mixing', 'The stomach mixes its contents into chyme. Antral contractions drive it toward the pylorus, where small amounts enter the duodenum.'],
    es: ['Mezcla gástrica', 'El estómago mezcla su contenido y forma quimo. Las contracciones del antro lo impulsan hacia el píloro, donde pequeñas cantidades pasan al duodeno.'] },
  { id: 'small-bowel', en: ['Small intestinal transit', 'Chyme passes through the duodenum, jejunum and ileum. Segmentation mixes the contents. Propulsive contractions move them forward.'],
    es: ['Tránsito por el intestino delgado', 'El quimo pasa por el duodeno, el yeyuno y el íleon. La segmentación mezcla el contenido y las contracciones propulsivas lo hacen avanzar.'] },
  { id: 'colon', en: ['Colonic transit', 'The colon absorbs water and electrolytes. Intermittent mass movements move contents toward the rectum.'],
    es: ['Tránsito por el colon', 'El colon absorbe agua y electrolitos. Los movimientos en masa intermitentes desplazan el contenido hacia el recto.'] },
  { id: 'rectum', en: ['Arrival at the rectum', 'The rectum receives and temporarily stores fecal material.'],
    es: ['Llegada al recto', 'El recto recibe y almacena temporalmente el material fecal.'] }
] as const;
