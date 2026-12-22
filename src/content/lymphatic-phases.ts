export const lymphPhases = [
  { en: ['Inguinal nodes', 'Lymph from the lower limb reaches regional nodes, where immune cells can encounter material carried in the lymph.'],
    es: ['Ganglios inguinales', 'La linfa del miembro inferior llega a los ganglios regionales, donde las células inmunitarias pueden encontrar material transportado por la linfa.'] },
  { en: ['Iliac nodes', 'Efferent vessels carry lymph from the groin toward pelvic nodal chains.'],
    es: ['Ganglios ilíacos', 'Los vasos eferentes llevan la linfa desde la ingle hacia las cadenas ganglionares pélvicas.'] },
  { en: ['Lumbar trunks', 'Lumbar nodes drain into collecting trunks that carry lymph toward the central pathway.'],
    es: ['Troncos lumbares', 'Los ganglios lumbares drenan en troncos colectores que llevan la linfa hacia la vía central.'] },
  { en: ['Cisterna chyli', 'In this example, the lumbar trunks feed a cisterna that continues as the thoracic duct. This anatomy can vary.'],
    es: ['Cisterna del quilo', 'En este ejemplo, los troncos lumbares llegan a una cisterna que continúa como conducto torácico. Esta anatomía puede variar.'] },
  { en: ['Thoracic duct', 'The duct ascends through the thorax. Valves help prevent backflow.'],
    es: ['Conducto torácico', 'El conducto asciende por el tórax. Las válvulas ayudan a evitar el retroceso de la linfa.'] },
  { en: ['Left venous angle', 'In this example, lymph enters the circulation near the junction of the left internal jugular and subclavian veins.'],
    es: ['Ángulo venoso izquierdo', 'En este ejemplo, la linfa vuelve a la circulación cerca de la unión de las venas yugular interna y subclavia izquierdas.'] }
] as const;

export const lymphOrganNotes = {
  thymus: { en: 'T cells mature in the thymus.', es: 'Los linfocitos T maduran en el timo.' },
  spleen: { en: 'The spleen filters blood and supports immune responses to blood-borne antigens.',
    es: 'El bazo filtra la sangre y participa en la respuesta inmunitaria frente a antígenos transportados por ella.' }
};
