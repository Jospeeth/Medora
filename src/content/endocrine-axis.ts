export const axisStructures = [
  { id: 'hypothalamus', hormone: 'TRH', en: ['Hypothalamus', 'TRH stimulates the anterior pituitary. Thyroid hormone feedback reduces this signal.'],
    es: ['Hipotálamo', 'La TRH estimula la adenohipófisis. La retroalimentación tiroidea reduce esta señal.'] },
  { id: 'pituitary', hormone: 'TSH', en: ['Pituitary', 'The anterior pituitary releases TSH, which stimulates the thyroid. Thyroid hormones inhibit this release.'],
    es: ['Hipófisis', 'La adenohipófisis libera TSH, que estimula la tiroides. Las hormonas tiroideas inhiben esta liberación.'] },
  { id: 'thyroid', hormone: 'T₃ / T₄', en: ['Thyroid', 'The thyroid produces T₃ and T₄. These hormones feed back to the hypothalamus and anterior pituitary.'],
    es: ['Tiroides', 'La tiroides produce T₃ y T₄. Estas hormonas ejercen retroalimentación sobre el hipotálamo y la adenohipófisis.'] }
] as const;

export const endocrineReference = 'https://www.ncbi.nlm.nih.gov/books/NBK278958/';
