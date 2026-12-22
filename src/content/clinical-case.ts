import type { Locale } from '../core/localization/strings';

type Localized = Record<Locale, string>;
type Option = { id: string; label: Localized; feedback: Localized };
export type ClinicalInteractive = 'irregular-rhythm' | 'outflow-obstruction' | 'phe-tyr' | 'great-vessels-3d' | 'hip-osteology' | 'fast-sinus-ecg' | 'rate-and-diastole' | 'thorax-osteology' | 'retrosternal-heart' | 'branched-chain-amino-acids' | 'long-pr-ecg' | 'ventricular-ejection' | 'atrial-chambers' | 'shoulder-osteology' | 'av-ratio-ecg' | 'av-output' | 'aortic-arch-reference' | 'peaked-t-ecg' | 'renal-amino-acids' | 'thyroid-output' | 'pulmonary-route-3d' | 'sulfur-amino-acids' | 'collagen-amino-acids' | 'bundle-branch-ecg' | 'ventricular-cavities-3d' | 'calcium-qt-ecg' | 'tamponade-filling' | 'tamponade-ventricles' | 'pelvic-ring-osteology' | 'pelvic-output-cycle' | 'inferior-st-ecg' | 'inferior-coronaries-3d';
type Stage = { title: Localized; interactive?: ClinicalInteractive; finding: Localized; question: Localized; correct: string; options: readonly Option[] };
const text = (es: string, en: string): Localized => ({ es, en });

export const clinicalCase = {
  id: 'clinical-fatigue-iron', version: 1, minutes: 5,
  title: text('Fatiga al subir escaleras', 'Fatigue when climbing stairs'),
  objective: text('Relaciona la historia y los resultados de laboratorio para explicar la fatiga.',
    'Connect the history and laboratory results to explain the fatigue.'),
  summary: text(
    'La hemoglobina baja establece la anemia, el VCM bajo describe la microcitosis y la ferritina baja apoya la deficiencia de hierro. El sangrado menstrual es una posible causa de la pérdida de hierro que requiere evaluación por separado.',
    'Low hemoglobin establishes anemia, low MCV describes microcytosis, and low ferritin supports iron deficiency. Menstrual bleeding is a possible source of iron loss that requires separate evaluation.'
  ),
  sources: [
    { title: 'Merck Manual · Iron Deficiency Anemia', url: 'https://www.merckmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia' },
    { title: 'American Society of Hematology · Iron deficiency', url: 'https://www.hematology.org/resources/patients/anemia/iron-deficiency' }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text(
        'Una mujer ficticia de 29 años consulta por dos meses de fatiga y falta de aire al subir escaleras. Refiere menstruaciones más abundantes de lo habitual durante seis meses. En el examen presenta palidez conjuntival y se encuentra estable.',
        'A fictional 29-year-old woman reports two months of fatigue and breathlessness when climbing stairs. Her periods have been heavier than usual for six months. Examination shows conjunctival pallor and she is stable.'
      ),
      question: text('¿Qué estudio inicial permite saber si tiene anemia?', 'Which initial test can establish whether she has anemia?'),
      correct: 'cbc',
      options: [
        { id: 'cbc', label: text('Hemograma completo', 'Complete blood count'),
          feedback: text('La hemoglobina permite identificar anemia y los índices eritrocitarios ayudan a caracterizarla.', 'Hemoglobin can establish anemia and red cell indices help characterize it.') },
        { id: 'ecg-first', label: text('Electrocardiograma', 'Electrocardiogram'),
          feedback: text('Registra actividad eléctrica cardíaca. Para responder si hay anemia se necesita medir la hemoglobina.', 'It records cardiac electrical activity. Establishing anemia requires measuring hemoglobin.') },
        { id: 'chest-xray', label: text('Radiografía de tórax', 'Chest radiograph'),
          feedback: text('Puede orientar otras causas de disnea, pero no mide hemoglobina ni clasifica los eritrocitos.', 'It can help evaluate other causes of breathlessness, but cannot measure hemoglobin or classify red cells.') }
      ]
    },
    {
      title: text('Hemograma', 'Complete blood count'),
      finding: text('El hemograma muestra hemoglobina de 9,8 g/dL y volumen corpuscular medio (VCM) de 71 fL.',
        'The complete blood count shows hemoglobin of 9.8 g/dL and mean corpuscular volume (MCV) of 71 fL.'),
      question: text('¿Qué prueba ayuda a saber si esta anemia microcítica se debe a reservas bajas de hierro?',
        'Which test helps determine whether this microcytic anemia is due to low iron stores?'),
      correct: 'ferritin',
      options: [
        { id: 'b12', label: text('Vitamina B12 sérica', 'Serum vitamin B12'),
          feedback: text('La B12 evalúa una causa típicamente macrocítica y no informa sobre las reservas de hierro.', 'B12 evaluates a typically macrocytic cause and does not describe iron stores.') },
        { id: 'ferritin', label: text('Ferritina sérica', 'Serum ferritin'),
          feedback: text('Una ferritina baja apoya la disminución de las reservas de hierro.', 'Low ferritin supports depleted iron stores.') },
        { id: 'tsh', label: text('Hormona estimulante de la tiroides (TSH)', 'Thyroid-stimulating hormone (TSH)'),
          feedback: text('La TSH evalúa la función tiroidea. No mide las reservas de hierro.', 'TSH assesses thyroid function. It does not measure iron stores.') }
      ]
    },
    {
      title: text('Reservas de hierro', 'Iron stores'),
      finding: text('La ferritina sérica es de 7 ng/mL. Integra el resultado con la hemoglobina, el VCM y la historia de sangrado.',
        'Serum ferritin is 7 ng/mL. Interpret it alongside hemoglobin, MCV and the bleeding history.'),
      question: text('¿Qué diagnóstico explica mejor los hallazgos?', 'Which diagnosis best explains the findings?'),
      correct: 'iron-deficiency',
      options: [
        { id: 'thalassemia', label: text('Rasgo talasémico como única explicación', 'Thalassemia trait as the sole explanation'),
          feedback: text('El rasgo talasémico puede producir microcitosis. La ferritina baja aporta evidencia de deficiencia de hierro que ese rasgo por sí solo no explica.', 'Thalassemia trait can cause microcytosis. Low ferritin adds evidence of iron deficiency that the trait alone does not explain.') },
        { id: 'inflammation', label: text('Anemia inflamatoria aislada', 'Isolated anemia of inflammation'),
          feedback: text('La inflamación suele acompañarse de ferritina normal o elevada. En este caso, la ferritina baja y la historia de sangrado apoyan deficiencia de hierro.', 'Inflammation usually accompanies normal or raised ferritin. Here, low ferritin and the bleeding history support iron deficiency.') },
        { id: 'iron-deficiency', label: text('Anemia por deficiencia de hierro', 'Iron deficiency anemia'),
          feedback: text('La microcitosis y la ferritina baja apoyan anemia ferropénica. El sangrado menstrual es una pista sobre la causa, que aún debe evaluarse.', 'Microcytosis and low ferritin support iron deficiency anemia. Menstrual bleeding is a clue to the cause, which still needs evaluation.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const palpitationsCase = {
  id: 'clinical-irregular-palpitations', version: 1, minutes: 5,
  title: text('Palpitaciones de inicio reciente', 'New-onset palpitations'),
  objective: text('Compara intervalos R–R y busca ondas P para interpretar un ritmo irregular.',
    'Compare R–R intervals and look for P waves to interpret an irregular rhythm.'),
  summary: text('El pulso irregular orientó la elección del ECG. Los intervalos R–R variables sin patrón repetitivo y la ausencia de ondas P discretas apoyan la fibrilación auricular en este caso.',
    'The irregular pulse prompted an ECG. Variable R–R intervals without a repeating pattern and the absence of discrete P waves support atrial fibrillation in this case.'),
  sources: [
    { title: 'Merck Manual · Atrial Fibrillation', url: 'https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-fibrillation' }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Un hombre ficticio de 67 años consulta por palpitaciones desde hace tres horas. Está alerta, con presión arterial de 126/78 mmHg y pulso rápido e irregular. Las palpitaciones continúan durante el examen.',
        'A fictional 67-year-old man reports three hours of palpitations. He is alert, with blood pressure of 126/78 mmHg and a fast, irregular pulse. The palpitations continue during examination.'),
      question: text('¿Qué estudio inicial permite documentar el ritmo mientras tiene síntomas?', 'Which initial test can document the rhythm while symptoms are present?'),
      correct: 'rhythm-ecg',
      options: [
        { id: 'rhythm-echo', label: text('Ecocardiograma', 'Echocardiogram'), feedback: text('El ecocardiograma ayuda a evaluar la estructura y función del corazón. Para caracterizar el ritmo, registra su actividad eléctrica con un ECG.', 'Echocardiography helps assess cardiac structure and function. To characterize the rhythm, record its electrical activity with an ECG.') },
        { id: 'rhythm-ecg', label: text('ECG de 12 derivaciones', '12-lead ECG'), feedback: text('Un ECG durante los síntomas permite analizar la actividad auricular y ventricular.', 'An ECG during symptoms lets you assess atrial and ventricular activity.') },
        { id: 'rhythm-cbc', label: text('Hemograma completo', 'Complete blood count'), feedback: text('El hemograma puede orientar causas de palpitaciones como la anemia. El ECG permite documentar el ritmo.', 'A blood count may help investigate causes of palpitations such as anemia. An ECG can document the rhythm.') }
      ]
    },
    {
      title: text('ECG · Regularidad ventricular', 'ECG · Ventricular regularity'),
      interactive: 'irregular-rhythm',
      finding: text('Explora un fragmento esquemático de la derivación II del ECG ficticio. Mide la separación entre picos R consecutivos.',
        'Explore a schematic lead II excerpt from the fictional ECG. Measure the spacing between consecutive R peaks.'),
      question: text('¿Cómo describirías los intervalos R–R?', 'How would you describe the R–R intervals?'),
      correct: 'rr-irregular',
      options: [
        { id: 'rr-regular', label: text('Regulares', 'Regular'), feedback: text('Compara los dos primeros intervalos. Tienen duraciones distintas.', 'Compare the first two intervals. They differ in duration.') },
        { id: 'rr-alternating', label: text('Alternan con un patrón fijo', 'Alternate in a fixed pattern'), feedback: text('Las separaciones son variables. Al comparar todos los intervalos medidos no se aprecia una secuencia fija.', 'Spacing varies. Comparing all measured intervals shows no fixed sequence.') },
        { id: 'rr-irregular', label: text('Variables, sin patrón evidente', 'Variable, with no evident pattern'), feedback: text('Los intervalos medidos son 480, 760, 620 y 540 ms. La separación entre QRS cambia sin una secuencia evidente.', 'The measured intervals are 480, 760, 620 and 540 ms. QRS spacing varies without an evident sequence.') }
      ]
    },
    {
      title: text('ECG · Actividad auricular', 'ECG · Atrial activity'),
      interactive: 'irregular-rhythm',
      finding: text('En el ECG de 12 derivaciones del caso no se distinguen ondas P repetitivas ni ondas de aleteo organizadas. Los QRS son estrechos y la irregularidad persiste en el registro.',
        'The case’s 12-lead ECG shows no discrete repeating P waves or organized flutter waves. QRS complexes are narrow and the irregularity persists throughout the recording.'),
      question: text('¿Qué diagnóstico explica mejor el ECG y el examen?', 'Which diagnosis best explains the ECG and examination?'),
      correct: 'atrial-fibrillation',
      options: [
        { id: 'sinus-arrhythmia', label: text('Arritmia sinusal', 'Sinus arrhythmia'), feedback: text('En la arritmia sinusal se esperan ondas P sinusales antes de los QRS. En este ECG faltan ondas P discretas.', 'Sinus arrhythmia has sinus P waves preceding the QRS complexes. This ECG lacks discrete P waves.') },
        { id: 'atrial-fibrillation', label: text('Fibrilación auricular', 'Atrial fibrillation'), feedback: text('La combinación de intervalos R–R irregularmente irregulares y ausencia de ondas P discretas favorece este diagnóstico.', 'Irregularly irregular R–R intervals together with absent discrete P waves support this diagnosis.') },
        { id: 'atrial-flutter', label: text('Aleteo auricular con conducción variable', 'Atrial flutter with variable conduction'), feedback: text('La conducción variable puede hacer irregular el ritmo ventricular. En el aleteo se busca actividad auricular organizada, ausente en el ECG descrito.', 'Variable conduction can produce an irregular ventricular rhythm. Flutter has organized atrial activity, which is absent on the described ECG.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const exertionalDyspneaCase = {
  id: 'clinical-exertional-dyspnea', version: 1, minutes: 5,
  title: text('Falta de aire al caminar', 'Breathlessness while walking'),
  objective: text('Relaciona el soplo, las presiones durante la eyección y el Doppler con una obstrucción valvular.',
    'Connect the murmur, ejection pressures and Doppler findings to valvular obstruction.'),
  summary: text('El soplo sistólico irradiado al cuello orientó el estudio. La válvula aórtica estrecha aumenta la diferencia de presión durante la eyección. El Doppler y la apertura reducida de las valvas sustentan el diagnóstico en este caso.',
    'The systolic murmur radiating to the neck guided the workup. A narrowed aortic valve increases the pressure difference during ejection. Doppler and reduced leaflet opening support the diagnosis in this case.'),
  sources: [
    { title: 'Merck Manual · Aortic Stenosis', url: 'https://www.merckmanuals.com/professional/cardiovascular-disorders/valvular-disorders/aortic-stenosis' },
    { title: 'ACC/AHA · Valvular Heart Disease Guideline', url: 'https://www.jacc.org/doi/full/10.1016/j.jacc.2020.11.018' }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Un hombre ficticio de 73 años presenta falta de aire al caminar cuesta arriba desde hace varios meses. Se ausculta un soplo sistólico áspero en el borde esternal superior derecho que se irradia hacia el cuello.',
        'A fictional 73-year-old man has been short of breath walking uphill for several months. A harsh systolic murmur at the upper right sternal edge radiates to the neck.'),
      question: text('¿Qué estudio permite observar la válvula y cuantificar el flujo a través de ella?', 'Which test can visualize the valve and quantify flow through it?'),
      correct: 'outflow-doppler',
      options: [
        { id: 'outflow-ecg', label: text('Electrocardiograma', 'Electrocardiogram'), feedback: text('El ECG puede mostrar indicios de sobrecarga ventricular. La ecocardiografía muestra las valvas y el Doppler caracteriza el flujo.', 'An ECG may show signs of ventricular strain. Echocardiography shows the leaflets and Doppler characterizes flow.') },
        { id: 'outflow-doppler', label: text('Ecocardiograma transtorácico con Doppler', 'Transthoracic echocardiogram with Doppler'), feedback: text('Permite observar la apertura valvular y medir la velocidad del flujo para estimar gradientes.', 'It shows valve opening and measures flow velocity to estimate gradients.') },
        { id: 'outflow-radiograph', label: text('Radiografía de tórax', 'Chest radiograph'), feedback: text('La radiografía ayuda a explorar algunas causas de disnea. El Doppler es el estudio que caracteriza el flujo transvalvular.', 'A chest radiograph helps investigate some causes of breathlessness. Doppler characterizes flow across the valve.') }
      ]
    },
    {
      title: text('Simulación · Presiones del corazón izquierdo', 'Simulation · Left heart pressures'),
      interactive: 'outflow-obstruction',
      finding: text('Compara ambos modelos en el mismo momento de la eyección. Observa cómo cambia la diferencia de presión entre el ventrículo y la aorta.',
        'Compare both models at the same point in ejection. Observe how the pressure difference between the ventricle and aorta changes.'),
      question: text('¿Qué cambio es compatible con una obstrucción fija en la salida ventricular izquierda?', 'Which change is consistent with a fixed left ventricular outflow obstruction?'),
      correct: 'outflow-systolic-gap',
      options: [
        { id: 'outflow-equal', label: text('Las presiones se igualan durante la eyección', 'Pressures equalize during ejection'), feedback: text('En la referencia las curvas están próximas. En el modelo de obstrucción se separan durante la eyección.', 'The reference curves are close. In the obstruction model they diverge during ejection.') },
        { id: 'outflow-diastolic-gap', label: text('La diferencia diagnóstica aparece durante el llenado', 'The diagnostic difference appears during filling'), feedback: text('Durante el llenado, la válvula aórtica está cerrada. Compara la eyección, cuando la sangre cruza la válvula abierta.', 'During filling the aortic valve is closed. Compare ejection, when blood crosses the open valve.') },
        { id: 'outflow-systolic-gap', label: text('Aumenta la diferencia de presión VI–aorta durante la eyección', 'The LV–aorta pressure difference increases during ejection'), feedback: text('Para impulsar la sangre a través de una abertura más estrecha, el ventrículo genera más presión que la aorta durante la eyección.', 'To drive blood through a narrower opening, ventricular pressure rises above aortic pressure during ejection.') }
      ]
    },
    {
      title: text('Ecocardiograma · Hallazgos del caso', 'Echocardiogram · Case findings'),
      finding: text('El Doppler ficticio muestra una válvula aórtica calcificada con apertura reducida. La velocidad máxima es de 4,4 m/s, el gradiente medio de 46 mmHg y el área valvular estimada de 0,8 cm².',
        'The fictional echocardiogram shows a calcified aortic valve with reduced opening. Peak velocity is 4.4 m/s, mean gradient is 46 mmHg and estimated valve area is 0.8 cm².'),
      question: text('¿Qué diagnóstico integra mejor el examen y el ecocardiograma?', 'Which diagnosis best fits the examination and echocardiogram?'),
      correct: 'outflow-severe-as',
      options: [
        { id: 'outflow-regurgitation', label: text('Insuficiencia aórtica como lesión principal', 'Aortic regurgitation as the primary lesion'), feedback: text('En la insuficiencia aórtica se busca flujo retrógrado en diástole. Aquí los hallazgos describen apertura reducida y obstrucción sistólica.', 'Aortic regurgitation involves backward flow in diastole. These findings describe reduced opening and systolic obstruction.') },
        { id: 'outflow-severe-as', label: text('Estenosis aórtica grave de alto gradiente', 'Severe high-gradient aortic stenosis'), feedback: text('La apertura reducida, la velocidad de 4,4 m/s, el gradiente medio de 46 mmHg y el área de 0,8 cm² concuerdan con estenosis aórtica grave de alto gradiente.', 'Reduced opening, a velocity of 4.4 m/s, a mean gradient of 46 mmHg and an area of 0.8 cm² are consistent with severe high-gradient aortic stenosis.') },
        { id: 'outflow-mitral', label: text('Estenosis mitral', 'Mitral stenosis'), feedback: text('La estenosis mitral obstruye el llenado del ventrículo izquierdo. El Doppler del caso localiza la obstrucción en la válvula aórtica.', 'Mitral stenosis impedes left ventricular filling. The case Doppler localizes the obstruction to the aortic valve.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const newbornScreeningCase = {
  id: 'clinical-newborn-amino-acids', version: 1, minutes: 5,
  title: text('Un hallazgo en el tamiz neonatal', 'A newborn screening finding'),
  objective: text('Relaciona las estructuras de fenilalanina y tirosina con el diagnóstico de una hiperfenilalaninemia.',
    'Connect phenylalanine and tyrosine structures to the diagnosis of hyperphenylalaninemia.'),
  summary: text('El análisis plasmático confirmó la fenilalanina elevada. La fenilalanina hidroxilasa convierte fenilalanina en tirosina, que tiene un grupo hidroxilo adicional en su anillo aromático. Dos variantes patogénicas en copias distintas del gen PAH establecieron la causa en este caso.',
    'Plasma analysis confirmed elevated phenylalanine. Phenylalanine hydroxylase converts phenylalanine to tyrosine, which has an additional hydroxyl group on its aromatic ring. Two pathogenic variants on opposite copies of PAH established the cause in this case.'),
  sources: [
    { title: 'GeneReviews · Phenylalanine Hydroxylase Deficiency', url: 'https://www.ncbi.nlm.nih.gov/books/NBK1504/' },
    { title: 'PubChem · L-Phenylalanine', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/6140' },
    { title: 'PubChem · L-Tyrosine', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/6057' }
  ],
  stages: [
    {
      title: text('Tamiz neonatal', 'Newborn screening'),
      finding: text('Una recién nacida ficticia de cinco días se alimenta bien y está asintomática. El tamiz de sangre seca informó fenilalanina elevada y una relación fenilalanina/tirosina aumentada.',
        'A fictional five-day-old newborn is feeding well and has no symptoms. Dried blood spot screening reported elevated phenylalanine and an increased phenylalanine-to-tyrosine ratio.'),
      question: text('¿Qué estudio de seguimiento cuantifica ambos aminoácidos y comprueba el hallazgo?', 'Which follow-up study quantifies both amino acids and checks the finding?'),
      correct: 'pah-plasma',
      options: [
        { id: 'pah-uric', label: text('Ácido úrico sérico', 'Serum uric acid'), feedback: text('El ácido úrico refleja el metabolismo de purinas. El perfil plasmático mide directamente los aminoácidos de interés.', 'Uric acid reflects purine metabolism. A plasma profile directly measures the amino acids of interest.') },
        { id: 'pah-plasma', label: text('Perfil cuantitativo de aminoácidos plasmáticos', 'Quantitative plasma amino acid profile'), feedback: text('Permite confirmar la fenilalanina elevada y medir la tirosina. La causa requiere considerar pruebas adicionales.', 'It can confirm elevated phenylalanine and measure tyrosine. Further testing helps establish the cause.') },
        { id: 'pah-cbc', label: text('Hemograma completo', 'Complete blood count'), feedback: text('El hemograma caracteriza las células sanguíneas. Las concentraciones de fenilalanina y tirosina se evalúan con el perfil de aminoácidos.', 'A blood count characterizes blood cells. An amino acid profile measures the phenylalanine and tyrosine concentrations.') }
      ]
    },
    {
      title: text('Molecular Lab · Sustrato y producto', 'Molecular Lab · Substrate and product'),
      interactive: 'phe-tyr',
      finding: text('El perfil plasmático ficticio muestra fenilalanina de 780 µmol/L y tirosina de 45 µmol/L. Compara ambos anillos aromáticos para reconstruir la reacción de la fenilalanina hidroxilasa.',
        'The fictional plasma profile shows phenylalanine of 780 µmol/L and tyrosine of 45 µmol/L. Compare the two aromatic rings to reconstruct the phenylalanine hydroxylase reaction.'),
      question: text('¿Qué transformación cataliza esta enzima?', 'Which transformation does this enzyme catalyze?'),
      correct: 'pah-hydroxylation',
      options: [
        { id: 'pah-side-chain', label: text('Elimina el anillo aromático de la fenilalanina', 'Removes the aromatic ring from phenylalanine'), feedback: text('Ambas moléculas conservan el anillo aromático. Compara qué grupo se une al anillo del producto.', 'Both molecules retain the aromatic ring. Compare which group is attached to the ring in the product.') },
        { id: 'pah-dehydroxylation', label: text('Elimina un grupo –OH de la tirosina', 'Removes an –OH group from tyrosine'), feedback: text('Esa sería la dirección inversa. En esta reacción la fenilalanina es el sustrato y la tirosina es el producto.', 'That would be the reverse direction. Phenylalanine is the substrate and tyrosine is the product in this reaction.') },
        { id: 'pah-hydroxylation', label: text('Añade un grupo –OH al anillo de la fenilalanina', 'Adds an –OH group to the phenylalanine ring'), feedback: text('La enzima usa tetrahidrobiopterina (BH₄) como cofactor para hidroxilar el anillo y formar tirosina.', 'The enzyme uses tetrahydrobiopterin (BH₄) as a cofactor to hydroxylate the ring and form tyrosine.') }
      ]
    },
    {
      title: text('Resultados etiológicos', 'Etiologic findings'),
      finding: text('El perfil de pterinas y la actividad de DHPR son normales. El estudio genético identifica dos variantes patogénicas en PAH. El análisis familiar confirma que están en copias distintas del gen.',
        'The pterin profile and DHPR activity are normal. Genetic testing finds two pathogenic PAH variants. Family testing confirms that they are on opposite copies of the gene.'),
      question: text('¿Qué diagnóstico explica mejor la hiperfenilalaninemia?', 'Which diagnosis best explains the hyperphenylalaninemia?'),
      correct: 'pah-deficiency',
      options: [
        { id: 'pah-bh4', label: text('Defecto del metabolismo de BH₄ como causa principal', 'A BH₄ metabolism disorder as the primary cause'), feedback: text('Los defectos de BH₄ pueden elevar la fenilalanina. En este caso, el perfil de pterinas, la actividad de DHPR y las dos variantes patogénicas orientan a deficiencia de PAH.', 'BH₄ disorders can elevate phenylalanine. Here, the pterin profile, DHPR activity and two pathogenic variants point to PAH deficiency.') },
        { id: 'pah-deficiency', label: text('Deficiencia de fenilalanina hidroxilasa (PAH)', 'Phenylalanine hydroxylase (PAH) deficiency'), feedback: text('La fenilalanina plasmática elevada y las variantes patogénicas en ambas copias de PAH establecen el diagnóstico en este caso.', 'Elevated plasma phenylalanine and pathogenic variants on both copies of PAH establish the diagnosis in this case.') },
        { id: 'pah-tyrosinemia', label: text('Tirosinemia tipo I', 'Tyrosinemia type I'), feedback: text('La tirosinemia tipo I afecta la degradación de tirosina. Los hallazgos del caso señalan un defecto de la conversión de fenilalanina a tirosina.', 'Tyrosinemia type I affects tyrosine breakdown. The case findings point to impaired conversion of phenylalanine to tyrosine.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const continuousMurmurCase = {
  id: 'clinical-continuous-murmur', version: 1, minutes: 5,
  title: text('Un soplo que continúa en diástole', 'A murmur that continues into diastole'),
  objective: text('Ubica los grandes vasos en 3D para interpretar una comunicación anómala en el Doppler.',
    'Locate the great vessels in 3D to interpret an abnormal connection on Doppler.'),
  summary: text('El soplo continuo sugirió flujo durante la sístole y la diástole. El Doppler localizó una comunicación entre la aorta y la arteria pulmonar izquierda. El modelo 3D ayuda a orientar los vasos de un corazón de referencia.',
    'The continuous murmur suggested flow during systole and diastole. Doppler located a connection between the aorta and the left pulmonary artery. The 3D reference heart helps locate the vessels.'),
  sources: [
    { title: 'Merck Manual · Patent Ductus Arteriosus', url: 'https://www.merckmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/patent-ductus-arteriosus-pda' },
    { title: 'NHLBI · How Blood Flows through the Heart', url: 'https://www.nhlbi.nih.gov/health/heart/blood-flow' }
  ],
  stages: [
    {
      title: text('Presentación y auscultación', 'Presentation and auscultation'),
      finding: text('Una niña ficticia de 18 meses acude a una revisión. Está activa y sin dificultad respiratoria. En el borde esternal superior izquierdo se oye un soplo que se prolonga de la sístole a la diástole.',
        'A fictional 18-month-old girl attends a checkup. She is active and breathing comfortably. A murmur extends from systole into diastole at the upper left sternal border.'),
      question: text('¿Qué estudio permite localizar el origen del flujo anómalo?', 'Which study can locate the source of the abnormal flow?'),
      correct: 'duct-echo',
      options: [
        { id: 'duct-ecg', label: text('Electrocardiograma', 'Electrocardiogram'), feedback: text('El ECG registra actividad eléctrica. El Doppler muestra la dirección y localización del flujo.', 'An ECG records electrical activity. Doppler shows the direction and location of flow.') },
        { id: 'duct-echo', label: text('Ecocardiograma con Doppler color', 'Echocardiogram with color Doppler'), feedback: text('Permite observar la anatomía y seguir el flujo entre cavidades o vasos.', 'It shows anatomy and tracks flow between chambers or vessels.') },
        { id: 'duct-xray', label: text('Radiografía de tórax', 'Chest radiograph'), feedback: text('Puede sugerir cambios en el tamaño cardíaco o la circulación pulmonar. Para localizar la comunicación se usa el Doppler.', 'It may suggest changes in heart size or pulmonary circulation. Doppler helps locate the connection.') }
      ]
    },
    {
      title: text('Anatomía 3D · Grandes vasos', '3D anatomy · Great vessels'),
      interactive: 'great-vessels-3d',
      finding: text('El Doppler preliminar detecta flujo desde la circulación sistémica hacia una rama pulmonar. Explora los grandes vasos para identificar de qué ventrículo sale cada uno.',
        'Preliminary Doppler shows flow from the systemic circulation toward a pulmonary branch. Explore the great vessels to identify which ventricle feeds each one.'),
      question: text('¿Qué vaso de referencia sale del ventrículo derecho y se divide hacia ambos pulmones?', 'Which reference vessel leaves the right ventricle and branches toward both lungs?'),
      correct: 'duct-pulmonary-trunk',
      options: [
        { id: 'duct-aorta', label: text('Aorta', 'Aorta'), feedback: text('La aorta sale del ventrículo izquierdo y lleva sangre a la circulación sistémica.', 'The aorta leaves the left ventricle and carries blood into the systemic circulation.') },
        { id: 'duct-pulmonary-trunk', label: text('Tronco pulmonar', 'Pulmonary trunk'), feedback: text('El tronco pulmonar lleva sangre del ventrículo derecho y se divide en las arterias pulmonares derecha e izquierda.', 'The pulmonary trunk carries blood from the right ventricle and divides into the right and left pulmonary arteries.') },
        { id: 'duct-svc', label: text('Vena cava superior', 'Superior vena cava'), feedback: text('La vena cava superior devuelve sangre de la parte superior del cuerpo a la aurícula derecha.', 'The superior vena cava returns blood from the upper body to the right atrium.') }
      ]
    },
    {
      title: text('Doppler · Localización de la comunicación', 'Doppler · Location of the connection'),
      finding: text('En el ecocardiograma ficticio se identifica un conducto entre la aorta descendente proximal y la arteria pulmonar izquierda. Por el conducto circula sangre desde la aorta hacia la arteria pulmonar durante sístole y diástole.',
        'The fictional echocardiogram identifies a channel between the proximal descending aorta and the left pulmonary artery. Flow through the channel goes from the aorta toward the pulmonary artery during systole and diastole.'),
      question: text('¿Qué diagnóstico explica mejor la localización y la dirección del flujo?', 'Which diagnosis best explains the location and direction of flow?'),
      correct: 'duct-pda',
      options: [
        { id: 'duct-vsd', label: text('Comunicación interventricular', 'Ventricular septal defect'), feedback: text('Esa comunicación cruza el tabique entre los ventrículos. Aquí el Doppler localiza el flujo entre dos arterias.', 'That defect crosses the septum between the ventricles. Here, Doppler locates flow between two arteries.') },
        { id: 'duct-pda', label: text('Conducto arterioso persistente', 'Patent ductus arteriosus'), feedback: text('El conducto fetal entre la aorta y la arteria pulmonar permanece abierto. En este caso, el flujo va de la aorta a la arteria pulmonar durante ambas fases.', 'The fetal channel between the aorta and pulmonary artery remains open. In this case, flow goes from the aorta to the pulmonary artery in both phases.') },
        { id: 'duct-asd', label: text('Comunicación interauricular', 'Atrial septal defect'), feedback: text('Esa comunicación une ambas aurículas. Los hallazgos describen una conexión entre la aorta y la arteria pulmonar.', 'That defect connects the atria. These findings describe a connection between the aorta and pulmonary artery.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const hipFallCase = {
  id: 'clinical-hip-fall', version: 1, minutes: 5,
  title: text('Dolor de cadera tras una caída', 'Hip pain after a fall'),
  objective: text('Relaciona la osteología de la cadera con la localización radiográfica de una fractura.',
    'Connect hip osteology to the radiographic location of a fracture.'),
  summary: text('La caída, el dolor inguinal y la incapacidad para apoyar orientaron hacia una fractura de cadera. La cabeza femoral se articula con el acetábulo. El trazo justo debajo de la cabeza, en el cuello del fémur, localizó la fractura como subcapital.',
    'The fall, groin pain and inability to bear weight raised suspicion for a hip fracture. The femoral head articulates with the acetabulum. The fracture line just below the head, in the femoral neck, localized the injury as subcapital.'),
  sources: [
    { title: 'AAFP · Hip Fractures: Diagnosis and Management', url: 'https://www.aafp.org/afp/2022/1200/hip-fractures' },
    { title: 'OpenStax · Bones of the Lower Limb', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb' }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Una mujer ficticia de 79 años cae al suelo desde su propia altura. Tiene dolor inguinal izquierdo, no puede apoyar la pierna y esta se ve acortada y rotada hacia afuera.',
        'A fictional 79-year-old woman falls from standing. She reports left groin pain, cannot bear weight and has a shortened, externally rotated leg.'),
      question: text('¿Qué estudio inicial permite evaluar una posible fractura de cadera?', 'Which initial study can evaluate a possible hip fracture?'),
      correct: 'hip-radiographs',
      options: [
        { id: 'hip-knee-xray', label: text('Radiografías de rodilla', 'Knee radiographs'), feedback: text('Las radiografías de rodilla evalúan el fémur distal. El dolor inguinal y la deformidad orientan el estudio a la cadera.', 'Knee radiographs assess the distal femur. Groin pain and deformity direct imaging toward the hip.') },
        { id: 'hip-radiographs', label: text('Radiografías de pelvis y cadera afectada', 'Radiographs of the pelvis and affected hip'), feedback: text('Permiten buscar una fractura y localizar el trazo con respecto a la articulación y al fémur proximal.', 'They can reveal a fracture and locate the fracture line relative to the joint and proximal femur.') },
        { id: 'hip-dxa', label: text('Densitometría ósea', 'Bone density scan'), feedback: text('La densitometría evalúa la densidad mineral ósea. Las radiografías son el estudio inicial para localizar esta posible fractura aguda.', 'A bone density scan measures bone mineral density. Radiographs are the initial study for locating this possible acute fracture.') }
      ]
    },
    {
      title: text('Osteología · Articulación de la cadera', 'Osteology · Hip joint'),
      interactive: 'hip-osteology',
      finding: text('Explora la lámina de referencia para distinguir la cabeza del hueso del muslo de la cavidad que la recibe.',
        'Explore the reference illustration to distinguish the head of the thigh bone from the socket that receives it.'),
      question: text('¿Qué hueso aporta la cabeza esférica de la articulación de la cadera?', 'Which bone forms the ball of the hip joint?'),
      correct: 'hip-femur',
      options: [
        { id: 'hip-coxal', label: text('Hueso coxal', 'Hip bone'), feedback: text('El hueso coxal aporta el acetábulo, la cavidad que recibe la cabeza del fémur.', 'The hip bone forms the acetabulum, the socket that receives the femoral head.') },
        { id: 'hip-tibia', label: text('Tibia', 'Tibia'), feedback: text('La tibia se articula con el fémur en la rodilla. La cabeza articular de la cadera pertenece al fémur.', 'The tibia articulates with the femur at the knee. The ball of the hip joint is part of the femur.') },
        { id: 'hip-femur', label: text('Fémur', 'Femur'), feedback: text('La cabeza femoral encaja en el acetábulo y se une al resto del fémur proximal por el cuello femoral.', 'The femoral head fits into the acetabulum and connects to the rest of the proximal femur through the femoral neck.') }
      ]
    },
    {
      title: text('Informe radiográfico ficticio', 'Fictional radiology report'),
      finding: text('Las radiografías de la cadera izquierda describen un trazo desplazado que atraviesa el cuello del fémur justo por debajo de su cabeza, proximal a los trocánteres.',
        'The left hip radiographs describe a displaced fracture line through the femoral neck immediately below the head, proximal to the trochanters.'),
      question: text('¿Qué diagnóstico corresponde a la localización del trazo?', 'Which diagnosis matches the location of the fracture line?'),
      correct: 'hip-subcapital',
      options: [
        { id: 'hip-intertrochanteric', label: text('Fractura intertrocantérica', 'Intertrochanteric fracture'), feedback: text('Un trazo intertrocantérico pasa entre los trocánteres. El informe sitúa el trazo por encima de ellos, justo bajo la cabeza.', 'An intertrochanteric fracture runs between the trochanters. The report places the line above them, just below the head.') },
        { id: 'hip-subcapital', label: text('Fractura subcapital desplazada del fémur', 'Displaced subcapital femoral neck fracture'), feedback: text('Subcapital indica que el trazo pasa por el cuello femoral inmediatamente por debajo de la cabeza.', 'Subcapital means the line passes through the femoral neck immediately below the head.') },
        { id: 'hip-acetabular', label: text('Fractura acetabular', 'Acetabular fracture'), feedback: text('El acetábulo forma parte de la pelvis. El trazo descrito cruza el cuello femoral.', 'The acetabulum is part of the pelvis. The reported line crosses the femoral neck.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const macrocytosisCase = {
  id: 'clinical-macrocytosis', version: 1, minutes: 5,
  title: text('Fatiga y hormigueo en los pies', 'Fatigue and tingling in the feet'),
  objective: text('Integra el hemograma, los síntomas neurológicos y el ácido metilmalónico para explicar una anemia macrocítica.',
    'Combine the blood count, neurologic symptoms and methylmalonic acid to explain macrocytic anemia.'),
  summary: text('El volumen corpuscular medio elevado indicó macrocitosis. Las parestesias orientaron hacia deficiencia de B12. El ácido metilmalónico elevado, interpretado junto con la B12 limítrofe y la función renal conservada, apoyó ese diagnóstico.',
    'The elevated mean corpuscular volume indicated macrocytosis. Paresthesias raised suspicion for B12 deficiency. Elevated methylmalonic acid, interpreted alongside borderline B12 and preserved kidney function, supported the diagnosis.'),
  sources: [
    { title: 'NIH Office of Dietary Supplements · Vitamin B12', url: 'https://ods.od.nih.gov/factsheets/Vitaminb12-HealthProfessional/' },
    { title: 'Merck Manual · Vitamin B12 Deficiency', url: 'https://www.merckmanuals.com/professional/nutritional-disorders/vitamin-deficiency,-dependency,-and-toxicity/vitamin-b12-deficiency' }
  ],
  reviewCards: [
    {
      id: 'mcv', prompt: text('Un hemograma muestra anemia con un VCM de 112 fL. ¿Cómo se describe el tamaño de los eritrocitos?',
        'A blood count shows anemia with an MCV of 112 fL. How is the red cell size described?'),
      answer: text('Macrocitosis', 'Macrocytosis'),
      explanation: text('El VCM alto describe eritrocitos grandes en promedio. El VCM por sí solo no identifica la causa.',
        'A high MCV describes large red cells on average. The MCV alone cannot establish the cause.')
    },
    {
      id: 'mma', prompt: text('¿Qué metabolito ayuda a aclarar un resultado limítrofe de vitamina B12?',
        'Which metabolite helps clarify a borderline vitamin B12 result?'),
      answer: text('Ácido metilmalónico', 'Methylmalonic acid'),
      explanation: text('Puede elevarse en la deficiencia de B12. La disfunción renal también puede elevarlo, de modo que la función renal informa su interpretación.',
        'It can rise in B12 deficiency. Kidney dysfunction can also raise it, so kidney function informs interpretation.')
    },
    {
      id: 'neurologic', prompt: text('Ante una anemia macrocítica, ¿qué deficiencia sugieren las parestesias y la disminución de la sensibilidad vibratoria?',
        'In macrocytic anemia, which deficiency do paresthesias and reduced vibration sense suggest?'),
      answer: text('Deficiencia de vitamina B12', 'Vitamin B12 deficiency'),
      explanation: text('La deficiencia de B12 puede afectar la sensibilidad y la marcha. Los síntomas orientan el estudio y se interpretan junto con los resultados bioquímicos.',
        'B12 deficiency can affect sensation and gait. Symptoms guide the workup and are interpreted alongside biochemical results.')
    }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Una persona ficticia de 58 años consulta por fatiga progresiva y hormigueo en ambos pies. El examen muestra palidez y disminución de la sensibilidad vibratoria en los tobillos.',
        'A fictional 58-year-old person reports progressive fatigue and tingling in both feet. Examination shows pallor and reduced vibration sense at the ankles.'),
      question: text('¿Qué estudio inicial permite comprobar si hay anemia y clasificarla por el tamaño eritrocitario?',
        'Which initial test can establish anemia and classify it by red cell size?'),
      correct: 'macro-cbc',
      options: [
        { id: 'macro-cbc', label: text('Hemograma completo', 'Complete blood count'), feedback: text('Mide la hemoglobina y aporta el volumen corpuscular medio para orientar la clasificación.', 'It measures hemoglobin and provides mean corpuscular volume to guide classification.') },
        { id: 'macro-egfr', label: text('Estimación del filtrado glomerular', 'Estimated glomerular filtration rate'), feedback: text('Informa sobre la función renal. El hemograma permite conocer la hemoglobina y el tamaño eritrocitario.', 'It describes kidney function. A blood count provides hemoglobin and red cell size.') },
        { id: 'macro-ferritin', label: text('Ferritina sérica', 'Serum ferritin'), feedback: text('Informa sobre las reservas de hierro. El hemograma permite establecer si hay anemia y medir el VCM.', 'It informs iron stores. A blood count establishes whether anemia is present and measures MCV.') }
      ]
    },
    {
      title: text('Hemograma y vitaminas', 'Blood count and vitamin tests'),
      finding: text('La hemoglobina es de 9,6 g/dL y el volumen corpuscular medio (VCM) es de 112 fL. La vitamina B12 es limítrofe (220 pg/mL), el folato está en el rango de referencia y la función renal está conservada.',
        'Hemoglobin is 9.6 g/dL and mean corpuscular volume (MCV) is 112 fL. Vitamin B12 is borderline (220 pg/mL), folate is within the reference range and kidney function is preserved.'),
      question: text('¿Qué resultado adicional ayudaría a aclarar la B12 limítrofe?', 'Which additional result would help clarify the borderline B12?'),
      correct: 'macro-mma',
      options: [
        { id: 'macro-mma', label: text('Ácido metilmalónico sérico', 'Serum methylmalonic acid'), feedback: text('Su elevación apoya deficiencia funcional de B12. La función renal conservada reduce una explicación alternativa de esa elevación.', 'Elevation supports functional B12 deficiency. Preserved kidney function makes an alternative cause of that elevation less likely.') },
        { id: 'macro-mcv', label: text('Repetir solo el VCM', 'Repeat MCV alone'), feedback: text('Puede confirmar macrocitosis, pero el tamaño eritrocitario no determina si la causa es deficiencia de B12.', 'It may confirm macrocytosis, but red cell size cannot establish whether B12 deficiency is the cause.') },
        { id: 'macro-serum-iron', label: text('Hierro sérico', 'Serum iron'), feedback: text('Evalúa un aspecto del metabolismo del hierro. El ácido metilmalónico ayuda a aclarar el estado funcional de B12.', 'It evaluates one aspect of iron metabolism. Methylmalonic acid helps clarify functional B12 status.') }
      ]
    },
    {
      title: text('Resultado metabólico', 'Metabolic result'),
      finding: text('El ácido metilmalónico es de 0,72 µmol/L, superior al intervalo de referencia del laboratorio ficticio. Integra el resultado con la función renal, el hemograma y el examen neurológico.',
        'Methylmalonic acid is 0.72 µmol/L, above the fictional laboratory’s reference range. Interpret it together with kidney function, the blood count and the neurologic examination.'),
      question: text('¿Qué diagnóstico explica mejor el conjunto de hallazgos?', 'Which diagnosis best explains the findings together?'),
      correct: 'macro-b12',
      options: [
        { id: 'macro-folate', label: text('Deficiencia aislada de folato', 'Isolated folate deficiency'), feedback: text('Puede producir macrocitosis. El folato dentro del rango y el ácido metilmalónico elevado con función renal conservada favorecen deficiencia de B12.', 'It can cause macrocytosis. Folate within range and elevated methylmalonic acid with preserved kidney function favor B12 deficiency.') },
        { id: 'macro-b12', label: text('Deficiencia de vitamina B12', 'Vitamin B12 deficiency'), feedback: text('La B12 limítrofe, el ácido metilmalónico elevado y las alteraciones sensitivas apoyan este diagnóstico. Los datos no identifican por sí solos su causa.', 'Borderline B12, elevated methylmalonic acid and sensory findings support this diagnosis. The underlying cause needs separate evaluation.') },
        { id: 'macro-iron', label: text('Deficiencia aislada de hierro', 'Isolated iron deficiency'), feedback: text('Suele asociarse con eritrocitos pequeños. La macrocitosis, los síntomas sensitivos y el ácido metilmalónico elevado favorecen deficiencia de B12.', 'It typically produces small red cells. Macrocytosis, sensory symptoms and elevated methylmalonic acid favor B12 deficiency.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const fastPulseCase = {
  id: 'clinical-fast-pulse', version: 1, minutes: 5,
  title: text('Pulso rápido tras pérdidas digestivas', 'Fast pulse after gastrointestinal losses'),
  objective: text('Interpreta un ECG regular y relaciona la frecuencia con el tiempo diastólico y el contexto clínico.',
    'Interpret a regular ECG and connect rate, diastolic time and the clinical context.'),
  summary: text('El ECG ficticio mostró una onda P sinusal antes de cada QRS estrecho, con intervalos R–R regulares de 500 ms, equivalentes a 120 lpm. Las pérdidas digestivas y los signos de volumen reducido apoyan una taquicardia sinusal compensatoria. El simulador muestra cómo el aumento de frecuencia acorta sobre todo la diástole.',
    'The fictional ECG showed a sinus P wave before each narrow QRS, with regular 500 ms R–R intervals corresponding to 120 bpm. Gastrointestinal losses and signs of reduced volume support compensatory sinus tachycardia. The simulator shows how increasing heart rate mainly shortens diastole.'),
  sources: [
    { title: 'NCBI Bookshelf · ECG Interpretation and Rhythm Analysis', url: 'https://www.ncbi.nlm.nih.gov/books/NBK549803/' },
    { title: 'OpenStax · Cardiac Cycle', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle' }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Una persona ficticia de 34 años consulta por palpitaciones y mareo al ponerse de pie tras un día de vómitos y diarrea. Está alerta y tiene la boca seca y un pulso rápido y regular.',
        'A fictional 34-year-old reports palpitations and dizziness on standing after a day of vomiting and diarrhea. They are alert and have a dry mouth and a fast, regular pulse.'),
      question: text('¿Qué estudio inicial documenta el ritmo durante las palpitaciones?', 'Which initial study records the rhythm during the palpitations?'),
      correct: 'fast-pulse-ecg',
      options: [
        { id: 'fast-pulse-echo', label: text('Ecocardiograma', 'Echocardiogram'), feedback: text('El ecocardiograma evalúa estructura y función. El ECG registra la actividad eléctrica que permite identificar el ritmo.', 'Echocardiography assesses structure and function. An ECG records the electrical activity used to identify rhythm.') },
        { id: 'fast-pulse-ecg', label: text('ECG de 12 derivaciones', '12-lead ECG'), feedback: text('Permite medir la frecuencia y evaluar la relación entre la actividad auricular y ventricular mientras hay síntomas.', 'It measures rate and shows the relationship between atrial and ventricular activity during symptoms.') },
        { id: 'fast-pulse-cbc', label: text('Hemograma completo', 'Complete blood count'), feedback: text('Puede ayudar a buscar causas como la anemia. Para documentar el ritmo se necesita un ECG.', 'It can help investigate causes such as anemia. An ECG documents the rhythm.') }
      ]
    },
    {
      title: text('ECG · Frecuencia y origen del ritmo', 'ECG · Rate and rhythm origin'),
      interactive: 'fast-sinus-ecg',
      finding: text('El informe del ECG de 12 derivaciones describe ondas P de morfología sinusal, un PR constante y QRS estrechos. Mide la separación entre picos R en el fragmento esquemático.',
        'The 12-lead ECG report describes sinus P-wave morphology, a constant PR interval and narrow QRS complexes. Measure the spacing between R peaks in the schematic excerpt.'),
      question: text('¿Qué ritmo corresponde a los hallazgos y a la frecuencia medida?', 'Which rhythm fits the findings and the measured rate?'),
      correct: 'fast-pulse-sinus',
      options: [
        { id: 'fast-pulse-af', label: text('Fibrilación auricular', 'Atrial fibrillation'), feedback: text('En la fibrilación auricular suelen faltar ondas P discretas y los intervalos R–R suelen variar. Este ECG muestra ondas P sinusales y un ritmo regular.', 'Atrial fibrillation usually lacks discrete P waves and has variable R–R intervals. This ECG shows sinus P waves and regular rhythm.') },
        { id: 'fast-pulse-normal', label: text('Ritmo sinusal a 75 lpm', 'Sinus rhythm at 75 bpm'), feedback: text('Los rasgos son sinusales. Un R–R de 500 ms corresponde a 120 lpm, mientras que a 75 lpm sería de 800 ms.', 'The features are sinus. An R–R of 500 ms corresponds to 120 bpm, while 75 bpm would give 800 ms.') },
        { id: 'fast-pulse-sinus', label: text('Taquicardia sinusal', 'Sinus tachycardia'), feedback: text('Cada QRS está precedido por una onda P sinusal. El ritmo es regular y 60 000 ÷ 500 ms da una frecuencia de 120 lpm.', 'A sinus P wave precedes each QRS. The rhythm is regular, and 60,000 divided by 500 ms gives 120 bpm.') }
      ]
    },
    {
      title: text('Ciclo cardíaco · Respuesta a la frecuencia', 'Cardiac cycle · Response to rate'),
      interactive: 'rate-and-diastole',
      finding: text('Compara 75 lpm con los 120 lpm medidos en el ECG. El examen ficticio también muestra mucosas secas y caída de la presión al ponerse de pie.',
        'Compare 75 bpm with the ECG rate of 120 bpm. The fictional examination also shows dry mucous membranes and a blood pressure drop on standing.'),
      question: text('¿Qué interpretación integra el ECG, el ciclo y las pérdidas digestivas?', 'Which interpretation brings together the ECG, cardiac cycle and gastrointestinal losses?'),
      correct: 'fast-pulse-volume',
      options: [
        { id: 'fast-pulse-volume', label: text('Taquicardia sinusal ante volumen reducido, con diástole más corta', 'Sinus tachycardia with reduced volume and shorter diastole'), feedback: text('Las pérdidas y los hallazgos ortostáticos apoyan volumen reducido. El ECG muestra una respuesta sinusal rápida y el modelo ilustra su menor tiempo diastólico.', 'Losses and orthostatic findings support reduced volume. The ECG shows a fast sinus response and the model illustrates its shorter diastolic time.') },
        { id: 'fast-pulse-primary', label: text('Fibrilación auricular como causa del mareo', 'Atrial fibrillation causing the dizziness'), feedback: text('El trazado regular con ondas P sinusales favorece taquicardia sinusal. Las pérdidas digestivas orientan hacia volumen reducido.', 'The regular trace with sinus P waves favors sinus tachycardia. Gastrointestinal losses point toward reduced volume.') },
        { id: 'fast-pulse-longer', label: text('Taquicardia sinusal que prolonga la diástole', 'Sinus tachycardia that lengthens diastole'), feedback: text('Al subir la frecuencia, el tiempo diastólico por latido disminuye. Compara las duraciones de ambos ciclos.', 'As rate rises, diastolic time per beat decreases. Compare the durations of the two cycles.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const chestImpactCase = {
  id: 'clinical-chest-impact', version: 1, minutes: 5,
  title: text('Dolor en el centro del pecho tras un golpe', 'Central chest pain after an impact'),
  objective: text('Localiza el esternón y las cavidades cardíacas anteriores para interpretar un hallazgo tomográfico tras un traumatismo.',
    'Locate the sternum and anterior cardiac chambers to interpret a CT finding after trauma.'),
  summary: text('El dolor en la línea media orientó hacia el esternón. El ventrículo derecho ocupa gran parte de la superficie anterior del corazón, por detrás de la pared torácica. La tomografía localizó el trazo en el cuerpo del esternón. La fractura ósea por sí sola no confirma lesión cardíaca.',
    'Midline tenderness pointed to the sternum. The right ventricle forms much of the anterior heart surface behind the chest wall. CT localized the fracture to the sternal body. A bone fracture alone does not establish cardiac injury.'),
  sources: [
    { title: 'Mediastinum · Traumatic sternal fractures', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8794297/' },
    { title: 'Heart · Anatomy of the right ventricle', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1860731/' },
    { title: 'OpenStax · The Thoracic Cage', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage' }
  ],
  stages: [
    {
      title: text('Presentación · Pared torácica', 'Presentation · Chest wall'),
      interactive: 'thorax-osteology',
      finding: text('Una persona ficticia de 42 años presenta dolor en el centro del pecho tras un impacto durante una colisión. Está alerta y respira sin dificultad. El máximo dolor a la palpación se sitúa en la línea media anterior, por debajo del ángulo esternal.',
        'A fictional 42-year-old reports central chest pain after an impact during a collision. They are alert and breathing comfortably. Tenderness is greatest at the anterior midline, below the sternal angle.'),
      question: text('¿Qué estructura ósea corresponde mejor al sitio de dolor?', 'Which bony structure best matches the site of tenderness?'),
      correct: 'chest-sternum',
      options: [
        { id: 'chest-rib', label: text('Arco costal lateral', 'Lateral rib arc'), feedback: text('Los arcos costales rodean el tórax a ambos lados. El punto descrito se ubica sobre el hueso plano de la línea media.', 'The ribs curve around both sides of the chest. The point described is on the flat bone at the midline.') },
        { id: 'chest-sternum', label: text('Cuerpo del esternón', 'Sternal body'), feedback: text('El cuerpo esternal está en la línea media anterior, por debajo de la unión con el manubrio que forma el ángulo esternal.', 'The sternal body is on the anterior midline, below its junction with the manubrium at the sternal angle.') },
        { id: 'chest-vertebra', label: text('Cuerpo vertebral torácico', 'Thoracic vertebral body'), feedback: text('Las vértebras torácicas forman el apoyo posterior de la caja torácica. El dolor descrito está en la pared anterior.', 'The thoracic vertebrae support the rib cage posteriorly. The tenderness described lies on the anterior wall.') }
      ]
    },
    {
      title: text('Anatomía 3D · Relación retroesternal', '3D anatomy · Retrosternal relationship'),
      interactive: 'retrosternal-heart',
      finding: text('Relaciona la posición del esternón con la superficie anterior del corazón. Selecciona cada ventrículo y gira el modelo para comparar su ubicación.',
        'Relate the position of the sternum to the anterior heart surface. Select each ventricle and rotate the model to compare its location.'),
      question: text('¿Qué cavidad cardíaca forma la mayor parte de la superficie anterior del corazón?', 'Which cardiac chamber forms most of the anterior heart surface?'),
      correct: 'chest-rv',
      options: [
        { id: 'chest-lv', label: text('Ventrículo izquierdo', 'Left ventricle'), feedback: text('El ventrículo izquierdo forma el ápex y parte de las superficies izquierda e inferior. El derecho ocupa gran parte de la cara anterior.', 'The left ventricle forms the apex and part of the left and inferior surfaces. The right ventricle occupies much of the anterior surface.') },
        { id: 'chest-la', label: text('Aurícula izquierda', 'Left atrium'), feedback: text('La aurícula izquierda se sitúa principalmente hacia atrás, cerca de las venas pulmonares.', 'The left atrium lies mainly posteriorly, near the pulmonary veins.') },
        { id: 'chest-rv', label: text('Ventrículo derecho', 'Right ventricle'), feedback: text('El ventrículo derecho es la cavidad más anterior y forma buena parte de la superficie que mira al esternón y las costillas.', 'The right ventricle is the most anterior chamber and forms much of the surface facing the sternum and ribs.') }
      ]
    },
    {
      title: text('Informe tomográfico ficticio', 'Fictional CT report'),
      finding: text('La reconstrucción sagital de la tomografía muestra una interrupción transversal de la cortical en el cuerpo del esternón, sin desplazamiento de los fragmentos.',
        'The sagittal CT reconstruction shows a transverse cortical break in the sternal body, with no displacement of the fragments.'),
      question: text('¿Qué diagnóstico óseo corresponde al informe?', 'Which bony diagnosis matches the report?'),
      correct: 'chest-fracture',
      options: [
        { id: 'chest-manubrium', label: text('Fractura del manubrio', 'Manubrial fracture'), feedback: text('El manubrio está por encima del ángulo esternal. El informe ubica el trazo en el cuerpo, por debajo de esa unión.', 'The manubrium lies above the sternal angle. The report localizes the fracture to the body, below that junction.') },
        { id: 'chest-fracture', label: text('Fractura no desplazada del cuerpo esternal', 'Nondisplaced sternal body fracture'), feedback: text('La discontinuidad cortical corresponde a una fractura. El sitio y la alineación de los fragmentos coinciden con una fractura no desplazada del cuerpo esternal.', 'The cortical break indicates a fracture. Its location and fragment alignment match a nondisplaced sternal body fracture.') },
        { id: 'chest-cartilage', label: text('Lesión aislada del cartílago costal', 'Isolated costal cartilage injury'), feedback: text('El informe describe una interrupción de la cortical del esternón. La lesión descrita está en el hueso.', 'The report describes a break in the sternal cortex. The described injury is in bone.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const branchedChainCase = {
  id: 'clinical-branched-chain', version: 1, minutes: 5,
  title: text('Un patrón de aminoácidos ramificados', 'A branched-chain amino acid pattern'),
  objective: text('Reconoce los aminoácidos de cadena ramificada y usa la aloisoleucina para interpretar un tamiz neonatal.',
    'Recognize branched-chain amino acids and use alloisoleucine to interpret a newborn screen.'),
  summary: text('La leucina, la isoleucina y la valina tienen cadenas laterales ramificadas. El tamiz motivó un perfil plasmático específico. La elevación de los tres aminoácidos y de aloisoleucina apoyó la enfermedad de la orina con olor a jarabe de arce en este caso.',
    'Leucine, isoleucine and valine have branched side chains. The screen prompted a specific plasma profile. Elevation of all three amino acids and alloisoleucine supported maple syrup urine disease in this case.'),
  sources: [
    { title: 'GeneReviews · Maple Syrup Urine Disease', url: 'https://www.ncbi.nlm.nih.gov/books/NBK1319/' },
    { title: 'PubChem · L-Leucine', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/6106' },
    { title: 'PubChem · L-Isoleucine', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/6306' },
    { title: 'PubChem · L-Valine', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/6287' }
  ],
  reviewCards: [
    { id: 'valine-structure', moleculeId: 'amino-val',
      prompt: text('¿Qué aminoácido de cadena ramificada muestra esta estructura?', 'Which branched-chain amino acid is shown?'),
      answer: text('Valina', 'Valine'),
      explanation: text('La valina presenta una cadena lateral –CH(CH₃)₂. La leucina añade un –CH₂– antes de la ramificación, y la isoleucina tiene ramas metilo y etilo.',
        'Valine has a –CH(CH₃)₂ side chain. Leucine adds a –CH₂– before the branch, and isoleucine has methyl and ethyl branches.') },
    { id: 'alloisoleucine',
      prompt: text('¿Qué marcador plasmático ayuda a distinguir la enfermedad de la orina con olor a jarabe de arce tras un tamiz positivo?',
        'Which plasma marker helps distinguish maple syrup urine disease after a positive screen?'),
      answer: text('Aloisoleucina elevada', 'Elevated alloisoleucine'),
      explanation: text('Se interpreta con el perfil cuantitativo de aminoácidos. La aloisoleucina elevada ayuda a distinguir este patrón de un aumento aislado de hidroxiprolina.',
        'Interpret it with the quantitative amino acid profile. Elevated alloisoleucine helps distinguish this pattern from isolated hydroxyproline elevation.') },
    { id: 'bckd',
      prompt: text('¿Qué complejo enzimático tiene actividad reducida en la enfermedad de la orina con olor a jarabe de arce?',
        'Which enzyme complex has reduced activity in maple syrup urine disease?'),
      answer: text('Deshidrogenasa de α-cetoácidos de cadena ramificada (BCKD)', 'Branched-chain α-ketoacid dehydrogenase (BCKD)'),
      explanation: text('La reducción de su actividad interfiere con la degradación de los cetoácidos derivados de leucina, isoleucina y valina.',
        'Reduced activity impairs breakdown of the ketoacids derived from leucine, isoleucine and valine.') }
  ],
  stages: [
    {
      title: text('Tamiz · Señal inicial', 'Screening · Initial signal'),
      finding: text('Un recién nacido ficticio de cuatro días es evaluado por alimentación débil. El tamiz en sangre seca reporta una señal elevada en el canal que agrupa leucina e isoleucina.',
        'A fictional four-day-old newborn is assessed for poor feeding. Dried blood spot screening reports an elevated signal in the channel that groups leucine and isoleucine.'),
      question: text('¿Qué estudio permite aclarar qué aminoácidos están elevados?', 'Which study can clarify which amino acids are elevated?'),
      correct: 'branched-plasma',
      options: [
        { id: 'branched-ammonia', label: text('Amonio plasmático aislado', 'Plasma ammonia alone'), feedback: text('El amonio aporta información sobre otros trastornos metabólicos. El perfil de aminoácidos identifica qué moléculas explican la señal del tamiz.', 'Ammonia provides information about other metabolic disorders. An amino acid profile identifies which molecules explain the screening signal.') },
        { id: 'branched-plasma', label: text('Aminoácidos plasmáticos cuantitativos con aloisoleucina', 'Quantitative plasma amino acids with alloisoleucine'), feedback: text('El estudio diferencia los aminoácidos que contribuyen a la señal e informa un marcador útil para el diagnóstico diferencial.', 'It distinguishes the amino acids contributing to the signal and reports a marker useful for the differential diagnosis.') },
        { id: 'branched-cbc', label: text('Hemograma completo', 'Complete blood count'), feedback: text('El hemograma describe las células sanguíneas. El perfil plasmático cuantifica los aminoácidos de interés.', 'A blood count describes blood cells. A plasma profile quantifies the amino acids of interest.') }
      ]
    },
    {
      title: text('Molecular Lab · Cadenas laterales', 'Molecular Lab · Side chains'),
      interactive: 'branched-chain-amino-acids',
      finding: text('El perfil inicial informa leucina, isoleucina y valina por encima del rango de referencia. Compara sus cadenas laterales para identificar qué característica comparten.',
        'The initial profile reports leucine, isoleucine and valine above the reference range. Compare their side chains to identify what they share.'),
      question: text('¿Qué propiedad estructural comparten estas tres moléculas?', 'Which structural feature do these three molecules share?'),
      correct: 'branched-aliphatic',
      options: [
        { id: 'branched-aromatic', label: text('Anillo aromático', 'Aromatic ring'), feedback: text('Las estructuras muestran cadenas abiertas de carbono. Compara el punto en el que se divide cada cadena.', 'The structures show open carbon chains. Compare the point at which each chain branches.') },
        { id: 'branched-sulfur', label: text('Azufre en la cadena lateral', 'Sulfur in the side chain'), feedback: text('Ninguna de estas cadenas contiene azufre. Las tres comparten una ramificación de carbono.', 'None of these side chains contains sulfur. All three share a carbon branch.') },
        { id: 'branched-aliphatic', label: text('Cadena alifática ramificada', 'Branched aliphatic side chain'), feedback: text('Las tres tienen cadenas laterales carbonadas ramificadas. La posición de la ramificación distingue leucina de isoleucina.', 'All three have branched carbon side chains. The branch position distinguishes leucine from isoleucine.') }
      ]
    },
    {
      title: text('Perfil plasmático · Hallazgo diferencial', 'Plasma profile · Distinguishing finding'),
      finding: text('El informe definitivo del laboratorio ficticio confirma aloisoleucina elevada junto con leucina, isoleucina y valina elevadas. No hay un aumento aislado de hidroxiprolina.',
        'The fictional laboratory’s final report confirms elevated alloisoleucine together with elevated leucine, isoleucine and valine. There is no isolated hydroxyproline elevation.'),
      question: text('¿Qué diagnóstico explica mejor el patrón?', 'Which diagnosis best explains the pattern?'),
      correct: 'branched-msud',
      options: [
        { id: 'branched-pah', label: text('Deficiencia de fenilalanina hidroxilasa', 'Phenylalanine hydroxylase deficiency'), feedback: text('Esa deficiencia produce hiperfenilalaninemia. Aquí predominan los aminoácidos ramificados y la aloisoleucina.', 'That deficiency produces hyperphenylalaninemia. Here the pattern is dominated by branched-chain amino acids and alloisoleucine.') },
        { id: 'branched-msud', label: text('Enfermedad de la orina con olor a jarabe de arce', 'Maple syrup urine disease'), feedback: text('La aloisoleucina elevada junto con los aminoácidos ramificados apoya este diagnóstico. El patrón se relaciona con actividad reducida del complejo BCKD.', 'Elevated alloisoleucine together with branched-chain amino acids supports this diagnosis. The pattern is associated with reduced BCKD complex activity.') },
        { id: 'branched-hyp', label: text('Hidroxiprolinemia aislada', 'Isolated hydroxyprolinemia'), feedback: text('Puede elevar la señal del tamiz. El perfil de este caso muestra un patrón distinto, con aloisoleucina y los tres aminoácidos ramificados elevados.', 'It can raise the screening signal. This case shows a different pattern with elevated alloisoleucine and all three branched-chain amino acids.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const delayedConductionCase = {
  id: 'clinical-delayed-conduction', version: 1, minutes: 5,
  title: text('Un PR largo en una revisión', 'A long PR at a checkup'),
  objective: text('Mide el PR y comprueba la relación entre ondas P y complejos QRS para clasificar la conducción auriculoventricular.',
    'Measure PR and check the relationship between P waves and QRS complexes to classify atrioventricular conduction.'),
  summary: text('El PR mide del inicio de P al inicio del QRS. Los dos intervalos del fragmento sintético miden 240 ms. El ECG completo ficticio confirma un PR prolongado y fijo con conducción 1:1, compatible con bloqueo auriculoventricular de primer grado.',
    'PR runs from the onset of P to the onset of QRS. Both intervals in the synthetic excerpt measure 240 ms. The fictional full ECG confirms a fixed prolonged PR with 1:1 conduction, consistent with first-degree atrioventricular block.'),
  sources: [
    { title: 'Merck Manual · Atrioventricular Block', url: 'https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block' },
    { title: 'NCBI Bookshelf · Atrioventricular Block', url: 'https://www.ncbi.nlm.nih.gov/books/NBK459147/' }
  ],
  reviewCards: [
    { id: 'long-pr-pattern', ecgId: 'long-pr',
      prompt: text('El PR mide 240 ms en ambos latidos y cada P conduce a un QRS. ¿Qué patrón muestra el ECG?',
        'PR measures 240 ms in both beats and every P conducts to a QRS. Which ECG pattern is shown?'),
      answer: text('Bloqueo AV de primer grado', 'First-degree AV block'),
      explanation: text('En adultos, un PR mayor de 200 ms con conducción 1:1 indica un retraso de la conducción auriculoventricular.',
        'In adults, a PR greater than 200 ms with 1:1 conduction indicates delayed atrioventricular conduction.') },
    { id: 'pr-endpoints',
      prompt: text('¿Entre qué puntos del ECG se mide el intervalo PR?', 'Between which points on the ECG is the PR interval measured?'),
      answer: text('Del inicio de P al inicio del QRS', 'From P onset to QRS onset'),
      explanation: text('La medición incluye la onda P y el segmento que la separa del QRS.',
        'The measurement includes the P wave and the segment between it and the QRS.') },
    { id: 'conducted-beats',
      prompt: text('¿Qué hallazgo separa el bloqueo AV de primer grado de un bloqueo AV de segundo grado?',
        'Which finding distinguishes first-degree from second-degree AV block?'),
      answer: text('Todas las ondas P conducen a un QRS', 'Every P wave conducts to a QRS'),
      explanation: text('En el bloqueo AV de segundo grado, algunas ondas P no conducen. En el de primer grado todas conducen, aunque el PR esté prolongado.',
        'In second-degree AV block, some P waves do not conduct. In first-degree block, all P waves conduct despite a prolonged PR.') }
  ],
  stages: [
    {
      title: text('Presentación · Hallazgo incidental', 'Presentation · Incidental finding'),
      finding: text('Una persona ficticia de 52 años acude a una revisión. No refiere síncope ni palpitaciones. Un registro de una derivación muestra un ritmo regular y sugiere un retraso entre la activación auricular y ventricular.',
        'A fictional 52-year-old attends a checkup. They report no fainting or palpitations. A single-lead recording shows a regular rhythm and suggests a delay between atrial and ventricular activation.'),
      question: text('¿Qué estudio inicial documenta el intervalo PR y la relación entre ondas P y QRS?',
        'Which initial study documents the PR interval and the relationship between P waves and QRS complexes?'),
      correct: 'conduction-ecg',
      options: [
        { id: 'conduction-echo', label: text('Ecocardiograma', 'Echocardiogram'), feedback: text('El ecocardiograma evalúa la estructura y función mecánica. El ECG registra los tiempos de activación eléctrica.', 'Echocardiography assesses structure and mechanical function. An ECG records electrical activation times.') },
        { id: 'conduction-ecg', label: text('ECG de 12 derivaciones', '12-lead ECG'), feedback: text('El ECG permite medir el PR y verificar si cada onda P va seguida de un QRS.', 'An ECG lets you measure PR and verify whether each P wave is followed by a QRS.') },
        { id: 'conduction-xray', label: text('Radiografía de tórax', 'Chest radiograph'), feedback: text('La radiografía muestra la silueta cardíaca. Los intervalos de conducción se miden en el ECG.', 'A radiograph shows the cardiac silhouette. Conduction intervals are measured on the ECG.') }
      ]
    },
    {
      title: text('ECG · Mide el intervalo PR', 'ECG · Measure the PR interval'),
      interactive: 'long-pr-ecg',
      finding: text('Explora el fragmento sintético de la derivación II. Selecciona el intervalo desde el inicio de P hasta el comienzo del QRS en cada latido.',
        'Explore the synthetic lead II excerpt. Select the interval from P onset to QRS onset in each beat.'),
      question: text('¿Qué duración y patrón tienen los dos intervalos PR?', 'What duration and pattern do the two PR intervals show?'),
      correct: 'conduction-fixed-long',
      options: [
        { id: 'conduction-short', label: text('160 ms en ambos latidos', '160 ms in both beats'), feedback: text('El PR abarca seis divisiones de 40 ms en cada latido, lo que suma 240 ms.', 'The PR spans six 40 ms divisions in each beat, totaling 240 ms.') },
        { id: 'conduction-variable', label: text('Duración distinta en cada latido', 'Different duration in each beat'), feedback: text('Las dos regiones resaltadas tienen la misma duración. La distancia entre el inicio de P y el inicio del QRS se mantiene.', 'The two highlighted regions have the same duration. The distance between P onset and QRS onset stays constant.') },
        { id: 'conduction-fixed-long', label: text('240 ms en ambos latidos', '240 ms in both beats'), feedback: text('El PR es fijo y mide 240 ms, por encima de 200 ms en este adulto.', 'PR is fixed at 240 ms, above 200 ms in this adult.') }
      ]
    },
    {
      title: text('ECG completo · Relación P–QRS', 'Full ECG · P–QRS relationship'),
      finding: text('El informe del ECG de 12 derivaciones ficticio describe un PR constante de 240 ms y un QRS estrecho después de cada onda P a lo largo de todo el registro.',
        'The fictional 12-lead ECG report describes a constant PR of 240 ms and a narrow QRS after every P wave throughout the recording.'),
      question: text('¿Qué diagnóstico explica el PR prolongado y la conducción 1:1?', 'Which diagnosis explains the prolonged PR and 1:1 conduction?'),
      correct: 'conduction-first-degree',
      options: [
        { id: 'conduction-mobitz', label: text('Bloqueo AV de segundo grado tipo Wenckebach', 'Second-degree AV block, Wenckebach type'), feedback: text('En el patrón típico se prolonga progresivamente el PR hasta que una P no conduce. El ECG del caso muestra conducción de todas las P.', 'In the typical pattern, PR progressively lengthens until a P wave does not conduct. In this case, every P conducts.') },
        { id: 'conduction-first-degree', label: text('Bloqueo AV de primer grado', 'First-degree AV block'), feedback: text('El PR prolongado con conducción 1:1 es compatible con primer grado. El ECG caracteriza el patrón de conducción, sin identificar por sí solo su causa.', 'Prolonged PR with 1:1 conduction is consistent with first-degree block. The ECG identifies the conduction pattern but does not establish its cause.') },
        { id: 'conduction-complete', label: text('Bloqueo AV completo', 'Complete AV block'), feedback: text('En el bloqueo completo no hay conducción auriculoventricular. Aquí cada P mantiene una relación fija con el QRS que la sigue.', 'In complete AV block, there is no atrioventricular conduction. Here every P has a fixed relationship with the QRS that follows it.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const ventricularEjectionCase = {
  id: 'clinical-ventricular-ejection', version: 1, minutes: 5,
  title: text('Falta de aire al acostarse', 'Shortness of breath when lying down'),
  objective: text('Relaciona el volumen ventricular y la fracción de eyección con los hallazgos de insuficiencia cardíaca.',
    'Connect ventricular volume and ejection fraction to heart failure findings.'),
  summary: text('Los signos de congestión orientaron la evaluación. Con un volumen telediastólico de 140 mL y un volumen telesistólico de 90 mL, el ventrículo expulsa 50 mL, aproximadamente el 36 % de su volumen inicial. Los síntomas y la disfunción ecocardiográfica apoyan insuficiencia cardíaca con fracción de eyección reducida.',
    'Signs of congestion guided the evaluation. With an end-diastolic volume of 140 mL and an end-systolic volume of 90 mL, the ventricle ejects 50 mL, approximately 36% of its starting volume. Symptoms and echocardiographic dysfunction support heart failure with reduced ejection fraction.'),
  sources: [
    { title: 'AHA/ACC/HFSA · Guideline for the Management of Heart Failure', url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001063' },
    { title: 'OpenStax · Cardiac Physiology', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology' }
  ],
  reviewCards: [
    { id: 'ejection-curve', cycleId: 'reduced-ejection',
      prompt: text('La curva parte de 140 mL y llega a 90 mL al final de la eyección. ¿Qué fracción del volumen inicial se expulsó?',
        'The curve starts at 140 mL and reaches 90 mL at the end of ejection. What fraction of the starting volume was ejected?'),
      answer: text('Aproximadamente 36 %', 'Approximately 36%'),
      explanation: text('El volumen sistólico es 140 − 90 = 50 mL. Divide 50 entre 140 y multiplica por 100 para calcular la fracción de eyección.',
        'Stroke volume is 140 − 90 = 50 mL. Divide 50 by 140 and multiply by 100 to calculate ejection fraction.') },
    { id: 'residual-volume',
      prompt: text('Si el volumen inicial no cambia, ¿qué ocurre con el volumen sistólico cuando queda más sangre al final de la sístole?',
        'If the starting volume stays the same, what happens to stroke volume when more blood remains at end-systole?'),
      answer: text('Disminuye', 'It decreases'),
      explanation: text('El volumen sistólico es la diferencia entre el volumen telediastólico y el telesistólico.',
        'Stroke volume is the difference between end-diastolic volume and end-systolic volume.') },
    { id: 'reduced-ef',
      prompt: text('En un paciente con insuficiencia cardíaca, ¿cómo se clasifica una fracción de eyección ventricular izquierda del 36 %?',
        'In a patient with heart failure, how is a left ventricular ejection fraction of 36% classified?'),
      answer: text('Fracción de eyección reducida', 'Reduced ejection fraction'),
      explanation: text('En la clasificación de insuficiencia cardíaca, una fracción de eyección ventricular izquierda de 40 % o menos se considera reducida.',
        'In heart failure classification, a left ventricular ejection fraction of 40% or less is considered reduced.') }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Una persona ficticia de 63 años presenta disnea progresiva al caminar y necesita varias almohadas para dormir. Tiene crepitantes en ambas bases pulmonares y edema en los tobillos.',
        'A fictional 63-year-old reports progressive breathlessness when walking and needs several pillows to sleep. Examination shows bibasilar crackles and ankle edema.'),
      question: text('¿Qué estudio permite medir los volúmenes del ventrículo izquierdo y calcular su fracción de eyección?',
        'Which study can measure left ventricular volumes and calculate its ejection fraction?'),
      correct: 'ejection-echo',
      options: [
        { id: 'ejection-ecg', label: text('Electrocardiograma', 'Electrocardiogram'), feedback: text('El ECG caracteriza el ritmo y la conducción. El ecocardiograma permite estimar los volúmenes ventriculares.', 'An ECG characterizes rhythm and conduction. Echocardiography estimates ventricular volumes.') },
        { id: 'ejection-echo', label: text('Ecocardiograma transtorácico', 'Transthoracic echocardiogram'), feedback: text('Las imágenes en diástole y sístole permiten estimar el volumen al inicio y al final de la eyección.', 'Images in diastole and systole let you estimate volume at the start and end of ejection.') },
        { id: 'ejection-xray', label: text('Radiografía de tórax', 'Chest radiograph'), feedback: text('Puede mostrar indicios de congestión. Para medir los volúmenes del ventrículo durante el ciclo se usa el ecocardiograma.', 'It can show signs of congestion. Echocardiography measures ventricular volumes during the cycle.') }
      ]
    },
    {
      title: text('Simulador · Volumen antes y después de la eyección', 'Simulator · Volume before and after ejection'),
      interactive: 'ventricular-ejection',
      finding: text('Compara dos curvas con el mismo volumen inicial de 140 mL. Localiza cuánto volumen queda al final de la eyección en cada modelo.',
        'Compare two curves with the same starting volume of 140 mL. Find the volume remaining at the end of ejection in each model.'),
      question: text('Si quedan 90 mL al final de la sístole, ¿cuánto volumen expulsó el ventrículo?', 'If 90 mL remain at end-systole, how much volume did the ventricle eject?'),
      correct: 'ejection-50',
      options: [
        { id: 'ejection-90', label: text('90 mL', '90 mL'), feedback: text('En esta curva, 90 mL es el volumen que queda al final de la sístole. Resta ese valor del volumen inicial.', 'On this curve, 90 mL is what remains at end-systole. Subtract it from the starting volume.') },
        { id: 'ejection-140', label: text('140 mL', '140 mL'), feedback: text('Es el volumen antes de la eyección. La curva conserva un volumen residual de 90 mL.', 'This is the volume before ejection. The curve retains a residual volume of 90 mL.') },
        { id: 'ejection-50', label: text('50 mL', '50 mL'), feedback: text('El volumen sistólico es 140 − 90 = 50 mL. Si se divide por 140 mL, la fracción de eyección es aproximadamente 36 %.', 'Stroke volume is 140 − 90 = 50 mL. Dividing by 140 mL gives an ejection fraction of about 36%.') }
      ]
    },
    {
      title: text('Ecocardiograma · Resultado del caso', 'Echocardiogram · Case result'),
      finding: text('El ecocardiograma ficticio muestra hipocinesia global del ventrículo izquierdo, volumen telediastólico de 140 mL, volumen telesistólico de 90 mL y fracción de eyección del 36 %.',
        'The fictional echocardiogram shows global left ventricular hypokinesis, an end-diastolic volume of 140 mL, an end-systolic volume of 90 mL and an ejection fraction of 36%.'),
      question: text('¿Qué diagnóstico integra mejor los síntomas, la congestión y el ecocardiograma?', 'Which diagnosis best integrates the symptoms, congestion and echocardiogram?'),
      correct: 'ejection-hfref',
      options: [
        { id: 'ejection-hfpef', label: text('Insuficiencia cardíaca con fracción de eyección preservada', 'Heart failure with preserved ejection fraction'), feedback: text('La fracción preservada es de 50 % o más. El ecocardiograma de este caso muestra 36 % con hipocinesia.', 'Preserved ejection fraction is 50% or greater. This case shows 36% with hypokinesis.') },
        { id: 'ejection-hfref', label: text('Insuficiencia cardíaca con fracción de eyección reducida', 'Heart failure with reduced ejection fraction'), feedback: text('La disnea al acostarse, los signos de congestión y una fracción de eyección ventricular izquierda de 36 % sustentan esta clasificación. La causa de la disfunción requiere evaluación adicional.', 'Orthopnea, congestion and a left ventricular ejection fraction of 36% support this classification. The cause of the dysfunction requires further evaluation.') },
        { id: 'ejection-venous', label: text('Insuficiencia venosa periférica como única causa', 'Peripheral venous insufficiency as the sole cause'), feedback: text('Puede explicar el edema de tobillos. La disnea al acostarse, los crepitantes y la disfunción ventricular apuntan a un proceso cardíaco.', 'It can explain ankle edema. Orthopnea, crackles and ventricular dysfunction point to a cardiac process.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const atrialShuntCase = {
  id: 'clinical-atrial-shunt', version: 1, minutes: 5,
  title: text('Un segundo ruido desdoblado', 'A split second heart sound'),
  objective: text('Orienta las aurículas en 3D y relaciona un cortocircuito interauricular con el Doppler y la sobrecarga derecha.',
    'Orient the atria in 3D and connect an interatrial shunt with Doppler findings and right-sided volume overload.'),
  summary: text('El segundo ruido con desdoblamiento fijo orientó la evaluación. El Doppler confirmó un defecto verdadero en la región de la fosa oval, con flujo de la aurícula izquierda a la derecha y dilatación de cavidades derechas. El conjunto corresponde a una comunicación interauricular tipo ostium secundum.',
    'Fixed splitting of the second heart sound guided the evaluation. Doppler confirmed a true defect in the fossa ovalis region, flow from the left to the right atrium, and enlargement of the right-sided chambers. These findings support a secundum atrial septal defect.'),
  sources: [
    { title: 'Merck Manual · Atrial Septal Defect', url: 'https://www.merckmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/atrial-septal-defect-asd' },
    { title: 'NHLBI · How Blood Flows through the Heart', url: 'https://www.nhlbi.nih.gov/health/heart/blood-flow' }
  ],
  reviewCards: [
    { id: 'right-atrium-model', heartTarget: 'right-atrium',
      prompt: text('El modelo resalta la cavidad que recibe las venas cavas antes de la válvula tricúspide. ¿Cuál es?',
        'The model highlights the chamber that receives the venae cavae before the tricuspid valve. Which chamber is it?'),
      answer: text('Aurícula derecha', 'Right atrium'),
      explanation: text('La aurícula derecha recibe el retorno venoso sistémico. En el caso también recibe flujo adicional desde la aurícula izquierda por el defecto.',
        'The right atrium receives systemic venous return. In this case it also receives additional flow from the left atrium through the defect.') },
    { id: 'secundum-location',
      prompt: text('¿En qué región del tabique interauricular se localiza un defecto tipo ostium secundum?',
        'Where in the atrial septum is a secundum atrial septal defect located?'),
      answer: text('En la región de la fosa oval', 'In the fossa ovalis region'),
      explanation: text('Un defecto verdadero en esa región sustenta el tipo ostium secundum. Los defectos tipo ostium primum están más abajo, cerca de las válvulas auriculoventriculares.',
        'A true defect in this region supports the secundum type. Primum defects lie lower, near the atrioventricular valves.') },
    { id: 'right-volume',
      prompt: text('¿Qué cavidades reciben la carga adicional de volumen en un cortocircuito de izquierda a derecha a nivel auricular?',
        'Which chambers receive the extra volume in a left-to-right shunt at the atrial level?'),
      answer: text('Aurícula y ventrículo derechos', 'Right atrium and right ventricle'),
      explanation: text('El flujo cruza primero hacia la aurícula derecha y luego pasa por la tricúspide al ventrículo derecho.',
        'Flow first crosses into the right atrium and then passes through the tricuspid valve into the right ventricle.') }
  ],
  stages: [
    {
      title: text('Presentación y auscultación', 'Presentation and auscultation'),
      finding: text('Una persona ficticia de 23 años consulta por menor tolerancia al ejercicio. En la auscultación se oye un soplo sistólico de eyección en el borde esternal superior izquierdo y un desdoblamiento amplio de S2 que permanece fijo con la respiración.',
        'A fictional 23-year-old reports reduced exercise tolerance. Auscultation reveals a systolic ejection murmur at the upper left sternal border and a wide split S2 that stays fixed with breathing.'),
      question: text('¿Qué estudio permite buscar una comunicación entre cavidades y establecer la dirección del flujo?',
        'Which study can look for a connection between chambers and establish flow direction?'),
      correct: 'atrial-echo',
      options: [
        { id: 'atrial-ecg', label: text('Electrocardiograma', 'Electrocardiogram'), feedback: text('Puede mostrar cambios eléctricos asociados. El Doppler permite localizar la comunicación y conocer la dirección del flujo.', 'It can show associated electrical changes. Doppler can locate the connection and show flow direction.') },
        { id: 'atrial-echo', label: text('Ecocardiograma con Doppler color', 'Echocardiogram with color Doppler'), feedback: text('Permite evaluar los tabiques, el tamaño de las cavidades y el flujo que cruza una comunicación.', 'It can assess the septa, chamber sizes and flow across a connection.') },
        { id: 'atrial-xray', label: text('Radiografía de tórax', 'Chest radiograph'), feedback: text('Puede sugerir aumento del flujo pulmonar o cambios de tamaño cardíaco. El Doppler caracteriza la comunicación.', 'It may suggest increased pulmonary flow or changes in heart size. Doppler characterizes the connection.') }
      ]
    },
    {
      title: text('Anatomía 3D · Orientación de las aurículas', '3D anatomy · Atrial orientation'),
      interactive: 'atrial-chambers',
      finding: text('El estudio inicial muestra flujo que cruza el tabique interauricular de izquierda a derecha. Explora ambas aurículas para seguir el flujo adicional.',
        'The initial study shows flow across the atrial septum from left to right. Explore both atria to trace the extra flow.'),
      question: text('¿Qué cavidad recibe primero el flujo adicional después de atravesar el tabique?',
        'Which chamber first receives the extra flow after it crosses the septum?'),
      correct: 'atrial-ra',
      options: [
        { id: 'atrial-rv', label: text('Ventrículo derecho', 'Right ventricle'), feedback: text('El flujo adicional llega después al ventrículo derecho. Primero entra a la aurícula derecha y pasa por la tricúspide.', 'The extra flow later reaches the right ventricle. It first enters the right atrium and passes through the tricuspid valve.') },
        { id: 'atrial-la', label: text('Aurícula izquierda', 'Left atrium'), feedback: text('El Doppler indica que el flujo sale desde la aurícula izquierda hacia la derecha.', 'Doppler shows flow leaving the left atrium toward the right atrium.') },
        { id: 'atrial-ra', label: text('Aurícula derecha', 'Right atrium'), feedback: text('Es la primera cavidad receptora del flujo que cruza el tabique de izquierda a derecha.', 'It first receives the flow crossing the septum from left to right.') }
      ]
    },
    {
      title: text('Doppler · Localización del defecto', 'Doppler · Defect location'),
      finding: text('El informe ecocardiográfico ficticio describe una falta de tejido en el centro del tabique interauricular, en la región de la fosa oval, con flujo de izquierda a derecha y dilatación de la aurícula y el ventrículo derechos.',
        'The fictional echocardiogram reports a tissue defect in the center of the atrial septum in the fossa ovalis region, with left-to-right flow and enlargement of the right atrium and ventricle.'),
      question: text('¿Qué diagnóstico describe mejor el defecto?', 'Which diagnosis best describes the defect?'),
      correct: 'atrial-secundum',
      options: [
        { id: 'atrial-primum', label: text('Comunicación interauricular tipo ostium primum', 'Primum atrial septal defect'), feedback: text('El ostium primum se sitúa en la región inferior, junto a las válvulas auriculoventriculares. El defecto descrito está en la fosa oval.', 'A primum defect lies lower, near the atrioventricular valves. The reported defect is in the fossa ovalis.') },
        { id: 'atrial-secundum', label: text('Comunicación interauricular tipo ostium secundum', 'Secundum atrial septal defect'), feedback: text('La falta de tejido en la región de la fosa oval, junto con el cortocircuito y la dilatación derecha, sustenta esta localización.', 'The tissue defect in the fossa ovalis region, together with the shunt and right-sided enlargement, supports this localization.') },
        { id: 'atrial-vsd', label: text('Comunicación interventricular', 'Ventricular septal defect'), feedback: text('Una comunicación interventricular atraviesa el tabique entre los ventrículos. En este caso el flujo cruza entre las aurículas.', 'A ventricular septal defect crosses the septum between the ventricles. In this case, flow crosses between the atria.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const shoulderFallCase = {
  id: 'clinical-shoulder-fall', version: 1, minutes: 5,
  title: text('Dolor de hombro tras una caída', 'Shoulder pain after a fall'),
  objective: text('Distingue el húmero proximal de la clavícula y localiza un trazo de fractura en el informe radiográfico.',
    'Distinguish the proximal humerus from the clavicle and locate a fracture line in the radiology report.'),
  summary: text('Las radiografías permitieron comprobar la alineación glenohumeral. La cabeza humeral se articula con la glenoides de la escápula. El trazo descrito, justo distal a los tubérculos y antes de la diáfisis, corresponde al cuello quirúrgico del húmero.',
    'Radiographs allowed assessment of glenohumeral alignment. The humeral head articulates with the glenoid of the scapula. The fracture line just distal to the tubercles and before the shaft corresponds to the surgical neck of the humerus.'),
  sources: [
    { title: 'MSD Manual · Proximal Humeral Fractures', url: 'https://www.msdmanuals.com/professional/injuries-poisoning/fractures/proximal-humeral-fractures' },
    { title: 'OpenStax · Bones of the Upper Limb', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb' }
  ],
  reviewCards: [
    { id: 'humerus-plate', boneTarget: 'proximal-humerus',
      prompt: text('El marcador señala el hueso del brazo cuya cabeza encaja en la glenoides. ¿Qué hueso es?',
        'The marker indicates the upper arm bone whose head fits into the glenoid. Which bone is it?'),
      answer: text('Húmero', 'Humerus'),
      explanation: text('La cabeza del húmero es el componente esférico de la articulación glenohumeral. La glenoides pertenece a la escápula.',
        'The humeral head is the ball of the glenohumeral joint. The glenoid is part of the scapula.') },
    { id: 'surgical-neck',
      prompt: text('¿Qué región del húmero está justo distal a los tubérculos, en la transición hacia la diáfisis?',
        'Which region of the humerus lies just distal to the tubercles, where the bone transitions into the shaft?'),
      answer: text('Cuello quirúrgico', 'Surgical neck'),
      explanation: text('El cuello quirúrgico es la región estrecha bajo los tubérculos. El cuello anatómico delimita la cabeza articular.',
        'The surgical neck is the narrowed region below the tubercles. The anatomical neck borders the articular head.') },
    { id: 'alignment',
      prompt: text('Si la cabeza humeral permanece alineada con la glenoides y hay un trazo en el cuello quirúrgico, ¿qué lesión describe el informe?',
        'If the humeral head remains aligned with the glenoid and a fracture line crosses the surgical neck, which injury does the report describe?'),
      answer: text('Fractura del cuello quirúrgico del húmero', 'Fracture of the surgical neck of the humerus'),
      explanation: text('El trazo localiza la lesión ósea. La alineación glenohumeral conservada permite distinguirla de una luxación glenohumeral.',
        'The fracture line locates the bone injury. Preserved glenohumeral alignment helps distinguish it from glenohumeral dislocation.') }
  ],
  stages: [
    {
      title: text('Presentación y examen', 'Presentation and examination'),
      finding: text('Una persona ficticia de 71 años cae con el brazo izquierdo extendido. Presenta dolor y equimosis en la parte superior del brazo y limita el movimiento del hombro por dolor.',
        'A fictional 71-year-old falls onto an outstretched left arm. There is pain and bruising in the upper arm, and shoulder motion is limited by pain.'),
      question: text('¿Qué estudio inicial permite localizar una posible fractura y revisar la alineación del hombro?',
        'Which initial study can locate a possible fracture and check shoulder alignment?'),
      correct: 'shoulder-radiographs',
      options: [
        { id: 'shoulder-wrist-xray', label: text('Radiografías de muñeca', 'Wrist radiographs'), feedback: text('Evalúan la muñeca, mientras que los hallazgos del caso localizan el problema en el hombro y el brazo proximal.', 'They assess the wrist. The case findings localize the problem to the shoulder and proximal arm.') },
        { id: 'shoulder-radiographs', label: text('Radiografías del hombro afectado', 'Radiographs of the affected shoulder'), feedback: text('Las proyecciones del hombro permiten revisar la cortical del húmero proximal y su relación con la glenoides.', 'Shoulder views let you review the proximal humeral cortex and its relationship to the glenoid.') },
        { id: 'shoulder-dxa', label: text('Densitometría ósea', 'Bone density scan'), feedback: text('Mide la densidad mineral ósea. Las radiografías del hombro son el estudio inicial para localizar una fractura aguda en esta zona.', 'It measures bone mineral density. Shoulder radiographs are the initial study for localizing an acute fracture in this region.') }
      ]
    },
    {
      title: text('Osteología · Huesos del hombro', 'Osteology · Shoulder bones'),
      interactive: 'shoulder-osteology',
      finding: text('Compara la clavícula y el húmero proximal en la lámina de referencia. Identifica cuál aporta la cabeza que se articula con la glenoides.',
        'Compare the clavicle and proximal humerus on the reference illustration. Identify which bone has the head that articulates with the glenoid.'),
      question: text('¿Qué hueso aporta el componente esférico de la articulación glenohumeral?', 'Which bone forms the ball of the glenohumeral joint?'),
      correct: 'shoulder-humerus',
      options: [
        { id: 'shoulder-clavicle', label: text('Clavícula', 'Clavicle'), feedback: text('La clavícula une la cintura escapular al esternón y se articula con el acromion. La cabeza glenohumeral pertenece al húmero.', 'The clavicle connects the shoulder girdle to the sternum and articulates with the acromion. The glenohumeral head is part of the humerus.') },
        { id: 'shoulder-scapula', label: text('Escápula', 'Scapula'), feedback: text('La escápula aporta la glenoides, la cavidad que recibe la cabeza humeral.', 'The scapula forms the glenoid, the socket that receives the humeral head.') },
        { id: 'shoulder-humerus', label: text('Húmero', 'Humerus'), feedback: text('La cabeza del húmero se articula con la glenoides de la escápula. El extremo proximal también incluye los tubérculos.', 'The humeral head articulates with the scapular glenoid. The proximal end also includes the tubercles.') }
      ]
    },
    {
      title: text('Informe radiográfico ficticio', 'Fictional radiology report'),
      finding: text('El informe describe un trazo que cruza la región estrecha del húmero justo distal a los tubérculos, en la transición hacia la diáfisis. La cabeza humeral permanece alineada con la glenoides.',
        'The report describes a fracture line through the narrowed humerus just distal to the tubercles, where it transitions into the shaft. The humeral head remains aligned with the glenoid.'),
      question: text('¿Qué diagnóstico corresponde a la localización del trazo y a la alineación descrita?', 'Which diagnosis fits the fracture location and the reported alignment?'),
      correct: 'shoulder-neck-fracture',
      options: [
        { id: 'shoulder-dislocation', label: text('Luxación glenohumeral anterior', 'Anterior glenohumeral dislocation'), feedback: text('En una luxación anterior se pierde la alineación entre la cabeza y la glenoides. El informe describe alineación conservada y un trazo óseo.', 'Anterior dislocation disrupts alignment between the head and glenoid. The report describes preserved alignment and a fracture line.') },
        { id: 'shoulder-neck-fracture', label: text('Fractura del cuello quirúrgico del húmero', 'Fracture of the surgical neck of the humerus'), feedback: text('El cuello quirúrgico se sitúa distal a los tubérculos, antes de la diáfisis. Esa localización coincide con el informe.', 'The surgical neck lies distal to the tubercles, before the shaft. That location matches the report.') },
        { id: 'shoulder-clavicle-fracture', label: text('Fractura del tercio medio de la clavícula', 'Midshaft clavicle fracture'), feedback: text('Un trazo en la clavícula afectaría otro hueso. El informe sitúa la fractura en el húmero proximal.', 'A clavicle fracture would involve a different bone. The report localizes this fracture to the proximal humerus.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const atrialVentricularRateCase = {
  id: 'clinical-av-ratio', version: 1, minutes: 5,
  title: text('Mareo y dos frecuencias en el ECG', 'Dizziness and two rates on the ECG'),
  objective: text('Relaciona las ondas P no conducidas con la frecuencia ventricular y el gasto cardíaco esquemático.',
    'Connect nonconducted P waves with ventricular rate and schematic cardiac output.'),
  summary: text('El ECG mostró dos ondas P por cada QRS. Una P de cada par condujo al ventrículo. Esto corresponde a un bloqueo AV de segundo grado con conducción 2:1. El patrón aislado no distingue Mobitz I de Mobitz II. A volumen sistólico fijo, menos eyecciones por minuto reducen el gasto del modelo.',
    'The ECG showed two P waves for each QRS. One P wave in each pair conducted to the ventricle. This is second-degree AV block with 2:1 conduction. The isolated pattern cannot distinguish Mobitz I from Mobitz II. At a fixed stroke volume, fewer ejections per minute reduce modeled output.'),
  sources: [
    { title: 'ACC/AHA/HRS · Guideline on Bradycardia and Cardiac Conduction Delay', url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000000628' },
    { title: 'OpenStax · Cardiac Physiology', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology' }
  ],
  reviewCards: [
    { id: 'av-ratio-strip', ecgId: 'av-ratio',
      prompt: text('Dos ondas P regulares corresponden a un QRS, y una P de cada par no conduce. ¿Qué patrón describe el trazado?',
        'Two regular P waves correspond to one QRS, and one P in each pair does not conduct. Which pattern describes the strip?'),
      answer: text('Bloqueo AV de segundo grado con conducción 2:1', 'Second-degree AV block with 2:1 conduction'),
      explanation: text('El patrón 2:1 indica que se conduce una onda P por cada par. El trazado aislado no permite diferenciar Mobitz I de Mobitz II.',
        'The 2:1 pattern means one P wave in each pair conducts. The isolated strip cannot distinguish Mobitz I from Mobitz II.') },
    { id: 'ventricular-output', cycleId: 'av-output',
      prompt: text('El ECG muestra 120 activaciones auriculares y 60 ventriculares por minuto. ¿Qué frecuencia se multiplica por el volumen sistólico para estimar el gasto ventricular?',
        'The ECG shows 120 atrial and 60 ventricular activations per minute. Which rate is multiplied by stroke volume to estimate ventricular output?'),
      answer: text('La frecuencia ventricular, 60 lpm', 'Ventricular rate, 60 bpm'),
      explanation: text('El gasto es el volumen eyectado por minuto. El volumen sistólico se multiplica por el número de eyecciones ventriculares.',
        'Output is the volume ejected per minute. Stroke volume is multiplied by the number of ventricular ejections.') },
    { id: 'two-to-one-subtype',
      prompt: text('¿Puede un registro con conducción AV exclusivamente 2:1 distinguir Mobitz I de Mobitz II?',
        'Can a recording with only 2:1 AV conduction distinguish Mobitz I from Mobitz II?'),
      answer: text('Se necesita evidencia adicional', 'Additional evidence is required'),
      explanation: text('Entre ondas P no conducidas solo hay un PR conducido. El trazado aislado no muestra la secuencia necesaria para clasificar el subtipo.',
        'There is only one conducted PR between nonconducted P waves. The isolated strip lacks the sequence needed to classify the subtype.') }
  ],
  stages: [
    {
      title: text('Presentación y pulso', 'Presentation and pulse'),
      finding: text('Una persona ficticia de 67 años consulta por episodios de mareo al caminar. Durante la evaluación está alerta y tiene un pulso regular de 60 lpm.',
        'A fictional 67-year-old reports episodes of dizziness while walking. During assessment they are alert and have a regular pulse of 60 bpm.'),
      question: text('¿Qué estudio permite comparar la activación auricular con la ventricular?',
        'Which test can compare atrial and ventricular activation?'),
      correct: 'ratio-ecg',
      options: [
        { id: 'ratio-echo', label: text('Ecocardiograma', 'Echocardiogram'), feedback: text('El ecocardiograma evalúa estructura y función. El ECG permite comparar ondas P y complejos QRS.', 'Echocardiography assesses structure and function. An ECG lets you compare P waves and QRS complexes.') },
        { id: 'ratio-ecg', label: text('ECG de 12 derivaciones', '12-lead ECG'), feedback: text('Permite contar las activaciones auriculares y ventriculares y verificar cómo se relacionan.', 'It lets you count atrial and ventricular activations and check how they relate.') },
        { id: 'ratio-xray', label: text('Radiografía de tórax', 'Chest radiograph'), feedback: text('Muestra estructuras torácicas. Los tiempos de activación cardíaca se registran en un ECG.', 'It shows chest structures. An ECG records cardiac activation timing.') }
      ]
    },
    {
      title: text('ECG · ¿Conducen todas las ondas P?', 'ECG · Does every P wave conduct?'),
      interactive: 'av-ratio-ecg',
      finding: text('El ECG completo ficticio describe ondas P sinusales regulares. Explora el fragmento sintético y compara una onda P seguida de QRS con la que aparece entre dos complejos.',
        'The fictional full ECG describes regular sinus P waves. Explore the synthetic strip and compare a P wave followed by QRS with one between complexes.'),
      question: text('¿Qué patrón de conducción muestra el trazado?', 'Which conduction pattern does the tracing show?'),
      correct: 'ratio-two-to-one',
      options: [
        { id: 'ratio-first-degree', label: text('Conducción 1:1 con PR prolongado', '1:1 conduction with prolonged PR'), feedback: text('En la conducción 1:1, cada P va seguida de QRS. Aquí, una onda P de cada par no conduce.', 'With 1:1 conduction, each P wave is followed by QRS. Here, one P wave in each pair does not conduct.') },
        { id: 'ratio-mobitz', label: text('Bloqueo AV 2:1 que confirma Mobitz II', '2:1 AV block that confirms Mobitz II'), feedback: text('La relación es 2:1. El registro aislado no muestra una secuencia de PR que permita distinguir los subtipos Mobitz.', 'The ratio is 2:1. The isolated recording lacks the PR sequence needed to distinguish the Mobitz subtypes.') },
        { id: 'ratio-two-to-one', label: text('Bloqueo AV de segundo grado con conducción 2:1', 'Second-degree AV block with 2:1 conduction'), feedback: text('Se observan dos P por cada QRS y una onda P no conducida en cada par. El subtipo no puede determinarse con este trazado aislado.', 'There are two P waves per QRS, with one nonconducted P wave in each pair. The subtype cannot be determined from this strip alone.') }
      ]
    },
    {
      title: text('Ciclo cardíaco · De la frecuencia al gasto', 'Cardiac cycle · From rate to output'),
      interactive: 'av-output',
      finding: text('El ECG registra 120 activaciones auriculares y 60 ventriculares por minuto. Compara el modelo con la frecuencia ventricular del ECG y un escenario hipotético de 120 eyecciones por minuto. El volumen sistólico se mantiene fijo.',
        'The ECG records 120 atrial and 60 ventricular activations per minute. Compare the model at the ECG ventricular rate with a hypothetical 120 ejections per minute. Stroke volume is held fixed.'),
      question: text('¿Por qué el modelo muestra un gasto menor a 60 lpm?', 'Why does the model show lower output at 60 bpm?'),
      correct: 'ratio-fewer-ejections',
      options: [
        { id: 'ratio-fewer-ejections', label: text('Hay menos eyecciones ventriculares por minuto', 'There are fewer ventricular ejections per minute'), feedback: text('El modelo multiplica 70 mL por 60 eyecciones para obtener 4,2 L/min. Con 120 eyecciones serían 8,4 L/min. Estos valores son esquemáticos.', 'The model multiplies 70 mL by 60 ejections to give 4.2 L/min. At 120 ejections it gives 8.4 L/min. These values are schematic.') },
        { id: 'ratio-atrial-output', label: text('Las 120 ondas P representan 120 eyecciones ventriculares', 'The 120 P waves represent 120 ventricular ejections'), feedback: text('Una P de cada par no conduce. El cálculo usa la frecuencia ventricular, porque solo las contracciones ventriculares eyectan sangre hacia la aorta.', 'One P wave in each pair does not conduct. The calculation uses ventricular rate, because ventricular contractions produce ejections into the aorta.') },
        { id: 'ratio-stroke-falls', label: text('El modelo reduce el volumen sistólico a la mitad', 'The model halves stroke volume'), feedback: text('En esta comparación ambos escenarios eyectan 70 mL por latido. La diferencia surge al cambiar el número de eyecciones por minuto.', 'Both settings eject 70 mL per beat in this comparison. The difference comes from changing the number of ejections per minute.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const armLegPressureCase = {
  id: 'clinical-arm-leg-pressure', version: 1, minutes: 5,
  title: text('Presiones distintas en brazos y piernas', 'Different pressures in the arms and legs'),
  objective: text('Relaciona los hallazgos en las costillas y la orientación de la aorta con una diferencia de presión entre extremidades.',
    'Connect rib findings and aortic anatomy with a blood pressure difference between limbs.'),
  summary: text('La presión mayor en el brazo y el pulso femoral retrasado orientaron hacia una obstrucción aórtica. Las erosiones costales apoyaron circulación colateral por arterias intercostales dilatadas. La angiotomografía localizó el estrechamiento justo distal a la subclavia izquierda, compatible con coartación aórtica.',
    'Higher arm pressure and delayed femoral pulses suggested aortic obstruction. Rib erosions supported collateral circulation through enlarged intercostal arteries. CT angiography located a narrowing just beyond the left subclavian artery, consistent with aortic coarctation.'),
  sources: [
    { title: 'BMJ Case Reports · Coarctation of the aorta diagnosed in adulthood', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11409315/' },
    { title: 'Journal of Clinical Hypertension · Coarctation of the Aorta', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8109355/' },
    { title: 'NHLBI · How Blood Flows through the Heart', url: 'https://www.nhlbi.nih.gov/health/heart/blood-flow' }
  ],
  reviewCards: [
    { id: 'rib-marker', boneTarget: 'thorax-rib',
      prompt: text('¿Qué huesos se remodelan junto a las arterias intercostales dilatadas descritas en el caso?',
        'Which bones remodel next to the enlarged intercostal arteries described in the case?'),
      answer: text('Las costillas', 'The ribs'),
      explanation: text('Las arterias intercostales dilatadas pueden erosionar el borde inferior de los segmentos posteriores de las costillas. La lámina muestra la anatomía costal de referencia.',
        'Enlarged intercostal arteries can erode the inferior edge of the posterior ribs. The plate shows reference rib anatomy.') },
    { id: 'aorta-model', heartTarget: 'aorta',
      prompt: text('¿Qué vaso resaltado recibe sangre del ventrículo izquierdo y continúa hacia la circulación sistémica?',
        'Which highlighted vessel receives blood from the left ventricle and continues into the systemic circulation?'),
      answer: text('Aorta', 'Aorta'),
      explanation: text('La aorta lleva sangre oxigenada a la circulación sistémica. El modelo destaca su porción ascendente y el arco.',
        'The aorta carries oxygenated blood into the systemic circulation. The model highlights the ascending segment and arch.') },
    { id: 'pressure-pattern',
      prompt: text('¿Qué patrón de presión sugiere una coartación distal a la subclavia izquierda?', 'Which pressure pattern suggests coarctation distal to the left subclavian artery?'),
      answer: text('Presión sistólica mayor en el brazo que en la pierna', 'Higher systolic pressure in the arm than in the leg'),
      explanation: text('El brazo está antes del estrechamiento y la pierna queda después. Los pulsos femorales también pueden ser débiles o retrasados.',
        'The arm is upstream of the narrowing and the leg is downstream. Femoral pulses can also be weak or delayed.') }
  ],
  stages: [
    {
      title: text('Presentación y osteología', 'Presentation and osteology'),
      interactive: 'thorax-osteology',
      finding: text('Una persona ficticia de 26 años consulta por fatiga en las piernas al correr. La presión sistólica es de 158 mmHg en el brazo derecho y 112 mmHg en la pierna, con pulso femoral retrasado. El informe radiográfico describe muescas bilaterales en los bordes inferiores de las costillas posteriores.',
        'A fictional 26-year-old reports leg fatigue while running. Systolic pressure is 158 mmHg in the right arm and 112 mmHg in the leg, with delayed femoral pulses. The radiology report describes bilateral notches along the inferior edges of the posterior ribs.'),
      question: text('¿Qué mecanismo explica mejor las muescas en este contexto?', 'Which mechanism best explains the rib notches in this context?'),
      correct: 'coarct-collaterals',
      options: [
        { id: 'coarct-fractures', label: text('Fracturas múltiples por un traumatismo reciente', 'Multiple fractures from recent trauma'), feedback: text('El informe describe muescas bilaterales en bordes inferiores, un patrón que en este contexto orienta a remodelación junto a vasos colaterales.', 'The report describes bilateral notches along the inferior edges, a pattern that in this setting suggests remodeling next to collateral vessels.') },
        { id: 'coarct-collaterals', label: text('Remodelación junto a arterias intercostales dilatadas', 'Remodeling next to enlarged intercostal arteries'), feedback: text('Las intercostales pueden formar parte de una vía colateral hacia la aorta distal. Su dilatación mantenida puede erosionar el borde inferior de las costillas.', 'Intercostal arteries can form a collateral route to the distal aorta. Persistent enlargement can erode the inferior edges of the ribs.') },
        { id: 'coarct-cartilage', label: text('Inflamación del cartílago junto al esternón', 'Inflammation of cartilage near the sternum'), feedback: text('Los cartílagos junto al esternón están en la pared anterior. El informe describe cambios óseos en segmentos costales posteriores.', 'Cartilage near the sternum is in the anterior chest wall. The report describes bony changes in posterior rib segments.') }
      ]
    },
    {
      title: text('Anatomía 3D · Circulación sistémica', '3D anatomy · Systemic circulation'),
      interactive: 'aortic-arch-reference',
      finding: text('Compara los grandes vasos en el corazón de referencia. Busca la vía que lleva sangre desde el ventrículo izquierdo hacia los brazos y, al continuar como aorta descendente, hacia las piernas.',
        'Compare the great vessels in the reference heart. Find the pathway that carries blood from the left ventricle toward the arms and, via the descending aorta, toward the legs.'),
      question: text('¿Qué vaso debes seguir para localizar la obstrucción sospechada?', 'Which vessel should you follow to locate the suspected obstruction?'),
      correct: 'coarct-aorta',
      options: [
        { id: 'coarct-pulmonary', label: text('Tronco pulmonar', 'Pulmonary trunk'), feedback: text('Lleva sangre del ventrículo derecho hacia los pulmones. La diferencia entre brazos y piernas orienta a la circulación sistémica.', 'It carries blood from the right ventricle to the lungs. The difference between arms and legs points to the systemic circulation.') },
        { id: 'coarct-svc', label: text('Vena cava superior', 'Superior vena cava'), feedback: text('Devuelve sangre venosa a la aurícula derecha. La presión arterial de las extremidades depende del trayecto de la aorta y sus ramas.', 'It returns venous blood to the right atrium. Limb arterial pressure depends on the aorta and its branches.') },
        { id: 'coarct-aorta', label: text('Aorta', 'Aorta'), feedback: text('El arco aórtico da ramas hacia la parte superior del cuerpo y continúa hacia la aorta descendente. El informe vascular debe localizar el estrechamiento.', 'The aortic arch gives off branches to the upper body and continues into the descending aorta. Vascular imaging locates the narrowing.') }
      ]
    },
    {
      title: text('Angiotomografía · Localización', 'CT angiography · Location'),
      finding: text('La angiotomografía ficticia describe un estrechamiento focal del istmo aórtico, inmediatamente después del origen de la arteria subclavia izquierda, con vasos intercostales colaterales dilatados.',
        'The fictional CT angiogram shows focal narrowing of the aortic isthmus immediately beyond the origin of the left subclavian artery, with enlarged intercostal collaterals.'),
      question: text('¿Qué diagnóstico integra la diferencia de presión, las muescas costales y la localización del estrechamiento?',
        'Which diagnosis explains the pressure difference, rib notches and location of the narrowing?'),
      correct: 'coarct-diagnosis',
      options: [
        { id: 'coarct-valve', label: text('Estenosis de la válvula aórtica', 'Aortic valve stenosis'), feedback: text('La válvula está en la salida del ventrículo izquierdo. El informe localiza el estrechamiento en el istmo aórtico.', 'The valve lies in the left ventricular outflow. The report locates the narrowing at the aortic isthmus.') },
        { id: 'coarct-diagnosis', label: text('Coartación de la aorta', 'Coarctation of the aorta'), feedback: text('El estrechamiento focal distal a la subclavia izquierda explica la presión menor en las piernas y el desarrollo de colaterales intercostales.', 'Focal narrowing distal to the left subclavian artery explains lower leg pressure and the development of intercostal collaterals.') },
        { id: 'coarct-pulmonary-stenosis', label: text('Estenosis de la válvula pulmonar', 'Pulmonary valve stenosis'), feedback: text('La válvula pulmonar regula la salida del ventrículo derecho hacia los pulmones. El hallazgo descrito está en la aorta.', 'The pulmonary valve regulates flow from the right ventricle toward the lungs. The reported finding is in the aorta.') }
      ]
    }
  ] satisfies readonly Stage[]
} as const;

export const renalPotassiumCase = {
  id: 'clinical-renal-potassium', version: 1, minutes: 5,
  title: text('Potasio alto y acidosis', 'High potassium and acidosis'),
  objective: text('Interpreta la onda T, compara glutamina y ácido glutámico, y explica cómo el riñón elimina ácido.',
    'Interpret the T wave, compare glutamine and glutamic acid, and explain how the kidney excretes acid.'),
  summary: text('El potasio elevado acompaña a una acidosis metabólica hiperclorémica con brecha aniónica normal. La aldosterona baja y la excreción insuficiente de amonio apoyan una acidosis tubular renal tipo 4. La glutamina es un sustrato importante para la producción renal de amonio.',
    'High potassium accompanies hyperchloremic metabolic acidosis with a normal anion gap. Low aldosterone and insufficient ammonium excretion support type 4 renal tubular acidosis. Glutamine is an important substrate for renal ammonium production.'),
  sources: [
    { title: 'Merck Manual · Hyperkalemia', url: 'https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hyperkalemia' },
    { title: 'Merck Manual · Renal Tubular Acidosis', url: 'https://www.merckmanuals.com/professional/nephrology/renal-transport-abnormalities/renal-tubular-acidosis' },
    { title: 'CJASN · Acid-Base Homeostasis', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4670772/' }
  ],
  reviewCards: [
    { id: 'peaked-t', ecgId: 'peaked-t',
      prompt: text('¿Qué cambio de repolarización muestra este trazado?', 'What repolarization change does this strip show?'),
      answer: text('Ondas T altas, estrechas y picudas.', 'Tall, narrow, peaked T waves.'),
      explanation: text('Son compatibles con hiperpotasemia. El potasio se confirma con una medición en sangre.', 'They are compatible with hyperkalemia. A blood measurement confirms the potassium level.') },
    { id: 'glutamine-amide', moleculeId: 'amino-gln',
      prompt: text('¿Qué aminoácido muestra esta estructura con una amida lateral?', 'Which amino acid has the side-chain amide shown here?'),
      answer: text('Glutamina (Gln, Q).', 'Glutamine (Gln, Q).'),
      explanation: text('La glutaminasa del túbulo proximal convierte glutamina en glutamato y libera NH₄⁺.', 'Proximal tubular glutaminase converts glutamine to glutamate and releases NH₄⁺.') },
    { id: 'renal-pattern',
      prompt: text('¿Qué tipo de acidosis tubular se asocia con hiperpotasemia e hipoaldosteronismo?', 'Which type of tubular acidosis is associated with hyperkalemia and hypoaldosteronism?'),
      answer: text('Acidosis tubular renal tipo 4.', 'Type 4 renal tubular acidosis.'),
      explanation: text('La hiperpotasemia reduce la producción renal de amonio y contribuye a disminuir la excreción neta de ácido.', 'Hyperkalemia reduces renal ammonium production and contributes to lower net acid excretion.') }
  ],
  stages: [
    {
      title: text('Una onda T llamativa', 'A prominent T wave'), interactive: 'peaked-t-ecg',
      finding: text('Un hombre ficticio de 58 años con diabetes tipo 2 refiere debilidad. Una segunda muestra sin hemólisis confirma un potasio de 6,1 mmol/L. Observa las dos deflexiones principales del ECG esquemático.',
        'A fictional 58-year-old man with type 2 diabetes reports weakness. A second nonhemolyzed sample confirms potassium of 6.1 mmol/L. Inspect the two main deflections on the schematic ECG.'),
      question: text('¿Qué hallazgo del ECG concuerda con la hiperpotasemia?', 'Which ECG finding is consistent with hyperkalemia?'),
      correct: 'renal-peaked',
      options: [
        { id: 'renal-wide', label: text('QRS ensanchado en este trazado', 'Widened QRS on this strip'), feedback: text('El QRS de este trazado es estrecho. El cambio visible aparece después del segmento ST.', 'The QRS on this strip is narrow. The visible change follows the ST segment.') },
        { id: 'renal-peaked', label: text('Ondas T altas y picudas', 'Tall, peaked T waves'), feedback: text('La deflexión alta y picuda tras el ST es la onda T. Por sí sola no confirma el nivel de potasio.', 'The tall, peaked deflection after the ST segment is the T wave. Its appearance alone cannot establish the potassium level.') },
        { id: 'renal-inverted', label: text('Ondas T invertidas', 'Inverted T waves'), feedback: text('Las ondas T se levantan por encima de la línea de base en este ejemplo.', 'The T waves rise above the baseline in this example.') }
      ]
    },
    {
      title: text('Del aminoácido al amonio', 'From amino acid to ammonium'), interactive: 'renal-amino-acids',
      finding: text('El amonio urinario medido es bajo para el grado de acidosis. Compara los grupos terminales de las cadenas laterales en Molecular Lab.',
        'Measured urinary ammonium is low for the degree of acidosis. Compare the terminal side-chain groups in Molecular Lab.'),
      question: text('¿Qué molécula aporta el nitrógeno de su amida para formar amonio mediante la glutaminasa?', 'Which molecule supplies the nitrogen from its amide to form ammonium via glutaminase?'),
      correct: 'renal-glutamine',
      options: [
        { id: 'renal-glutamate', label: text('Ácido glutámico', 'Glutamic acid'), feedback: text('Su cadena lateral tiene un grupo carboxilo. El glutamato es el producto de este paso de la glutaminasa.', 'Its side chain has a carboxyl group. Glutamate is the product of this glutaminase step.') },
        { id: 'renal-glutamine', label: text('Glutamina', 'Glutamine'), feedback: text('Su cadena lateral termina en una amida. La glutaminasa libera el nitrógeno de esa amida como amonio y forma glutamato.', 'Its side chain ends in an amide. Glutaminase releases that amide nitrogen as ammonium and forms glutamate.') }
      ]
    },
    {
      title: text('Integra los resultados', 'Put the findings together'),
      finding: text('El pH sanguíneo es 7,31. El bicarbonato es 18, el sodio 140 y el cloruro 112 mmol/L. La brecha aniónica es 10 mmol/L con albúmina normal. La aldosterona es baja para el potasio elevado y la filtración glomerular estimada es 76 mL/min/1,73 m².',
        'Blood pH is 7.31. Bicarbonate is 18, sodium 140, and chloride 112 mmol/L. The anion gap is 10 mmol/L with normal albumin. Aldosterone is low for the elevated potassium, and estimated glomerular filtration is 76 mL/min/1.73 m².'),
      question: text('¿Qué diagnóstico explica mejor el patrón?', 'Which diagnosis best explains the pattern?'),
      correct: 'renal-type4',
      options: [
        { id: 'renal-type4', label: text('Acidosis tubular renal tipo 4', 'Type 4 renal tubular acidosis'), feedback: text('La aldosterona baja favorece la retención de potasio. La hiperpotasemia reduce la producción renal de amonio, lo que contribuye a la acidosis.', 'Low aldosterone promotes potassium retention. Hyperkalemia reduces renal ammonium production, contributing to acidosis.') },
        { id: 'renal-type1', label: text('Acidosis tubular renal distal clásica (tipo 1)', 'Classic distal renal tubular acidosis (type 1)'), feedback: text('La forma clásica suele asociarse con potasio bajo. El potasio elevado y la aldosterona baja favorecen el tipo 4.', 'The classic form usually features low potassium. Elevated potassium with low aldosterone favors type 4.') },
        { id: 'renal-diarrhea', label: text('Pérdida intestinal de bicarbonato', 'Intestinal bicarbonate loss'), feedback: text('Puede causar acidosis con brecha normal. Si la respuesta renal está conservada, la excreción de amonio suele aumentar.', 'It can cause normal-gap acidosis. With an intact renal response, ammonium excretion usually rises.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const thyroidOutputCase = {
  id: 'clinical-thyroid-output', version: 1, minutes: 5,
  title: text('Palpitaciones e intolerancia al calor', 'Palpitations and heat intolerance'),
  objective: text('Relaciona la síntesis de hormonas tiroideas con el gasto cardíaco y reconoce un patrón de hipertiroidismo.',
    'Connect thyroid hormone synthesis with cardiac output and recognize a pattern of hyperthyroidism.'),
  summary: text('La tirosina de la tiroglobulina aporta los residuos que se yodan en la síntesis hormonal. El escenario del simulador ilustra cómo una frecuencia y un volumen sistólico mayores elevan el gasto. La TSH suprimida, la T4 libre elevada y los anticuerpos contra el receptor de TSH apoyan enfermedad de Graves.',
    'Tyrosine residues in thyroglobulin are iodinated during hormone synthesis. The simulator illustrates how a faster rate and larger stroke volume raise cardiac output. Suppressed TSH, high free T4, and TSH receptor antibodies support Graves disease.'),
  sources: [
    { title: 'Endotext · Thyroid Hormone Synthesis and Secretion', url: 'https://www.ncbi.nlm.nih.gov/books/NBK285550/' },
    { title: 'Merck Manual · Hyperthyroidism', url: 'https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hyperthyroidism' },
    { title: 'Methodist DeBakey Cardiovascular Journal · Hyperthyroidism and the Heart', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5512680/' }
  ],
  reviewCards: [
    { id: 'tyrosine-ring', moleculeId: 'amino-tyr',
      prompt: text('¿Qué aminoácido tiene el anillo con un grupo hidroxilo que muestra la lámina?', 'Which amino acid has the hydroxyl-bearing ring shown here?'),
      answer: text('Tirosina (Tyr, Y).', 'Tyrosine (Tyr, Y).'),
      explanation: text('En la tiroglobulina, el anillo de ciertos residuos de tirosina es el sitio de yodación.', 'In thyroglobulin, the ring of certain tyrosine residues is the site of iodination.') },
    { id: 'output-curve', cycleId: 'thyroid-output',
      prompt: text('¿Cuál es el gasto cardíaco si la frecuencia es de 110 latidos/min y el ventrículo expulsa 85 mL por latido?', 'What is cardiac output at 110 beats/min if the ventricle ejects 85 mL per beat?'),
      answer: text('9,35 L/min.', '9.35 L/min.'),
      explanation: text('En el escenario de la paciente, 110 latidos/min × 85 mL/latido = 9,35 L/min. Es un valor ilustrativo del modelo.', 'In the patient scenario, 110 beats/min × 85 mL/beat = 9.35 L/min. This is an illustrative model value.') },
    { id: 'graves-pattern',
      prompt: text('¿Qué hallazgo ayuda a identificar la causa autoinmunitaria de este hipertiroidismo?', 'Which finding helps identify the autoimmune cause of this hyperthyroidism?'),
      answer: text('Anticuerpos contra el receptor de TSH.', 'TSH receptor antibodies.'),
      explanation: text('Su positividad, junto con TSH suprimida, T4 libre elevada y bocio difuso, apoya enfermedad de Graves.', 'Positive antibodies together with suppressed TSH, elevated free T4 and diffuse goiter support Graves disease.') }
  ],
  stages: [
    {
      title: text('El precursor molecular', 'The molecular precursor'), interactive: 'phe-tyr',
      finding: text('Una mujer ficticia de 34 años consulta por palpitaciones, intolerancia al calor, pérdida de peso y temblor fino. La frecuencia en reposo es de 110 latidos/min. La exploración muestra aumento difuso e indoloro de la tiroides. Compara las estructuras de Molecular Lab.',
        'A fictional 34-year-old woman reports palpitations, heat intolerance, weight loss and a fine tremor. Resting heart rate is 110 beats/min. Examination reveals diffuse, painless thyroid enlargement. Compare the Molecular Lab structures.'),
      question: text('¿Qué residuo de la tiroglobulina se yoda durante la síntesis de T3 y T4?', 'Which thyroglobulin residue is iodinated during T3 and T4 synthesis?'),
      correct: 'thyroid-tyrosine',
      options: [
        { id: 'thyroid-phenylalanine', label: text('Fenilalanina', 'Phenylalanine'), feedback: text('La fenilalanina tiene un anillo aromático. Compara su estructura con la de tirosina, que añade un hidroxilo al anillo y aporta el residuo que se yoda.', 'Phenylalanine has an aromatic ring. Compare it with tyrosine, which adds a hydroxyl group to the ring and provides the residue that is iodinated.') },
        { id: 'thyroid-tyrosine', label: text('Tirosina', 'Tyrosine'), feedback: text('La peroxidasa tiroidea favorece la yodación de residuos de tirosina de la tiroglobulina. Los residuos yodados participan después en el acoplamiento que forma T3 y T4.', 'Thyroid peroxidase facilitates iodination of tyrosine residues in thyroglobulin. The iodinated residues then participate in coupling to form T3 and T4.') }
      ]
    },
    {
      title: text('Del latido al gasto cardíaco', 'From each beat to cardiac output'), interactive: 'thyroid-output',
      finding: text('Compara el escenario de referencia con uno ilustrativo para la paciente. Usa el cursor para ver los volúmenes al inicio y al final de la eyección. El volumen sistólico es la diferencia entre ambos.',
        'Compare the reference with an illustrative patient scenario. Use the cursor to inspect ventricular volume at the start and end of ejection. Stroke volume is the difference between the two.'),
      question: text('¿Por qué aumenta el gasto cardíaco en el escenario ilustrativo?', 'Why does cardiac output rise in the illustrative scenario?'),
      correct: 'thyroid-both',
      options: [
        { id: 'thyroid-rate-only', label: text('Aumenta solo la frecuencia', 'Only the rate rises'), feedback: text('La frecuencia aumenta de 75 a 110 latidos/min. El volumen expulsado también sube, de 70 a 85 mL por latido.', 'The rate rises from 75 to 110 beats/min. The volume ejected also rises, from 70 to 85 mL per beat.') },
        { id: 'thyroid-less', label: text('Se expulsa menos sangre por latido', 'Less blood is ejected per beat'), feedback: text('Resta el volumen al final de la eyección del volumen inicial. La diferencia es mayor en el escenario de la paciente.', 'Subtract end-ejection volume from the starting volume. The difference is larger in the patient scenario.') },
        { id: 'thyroid-both', label: text('Aumentan la frecuencia y el volumen sistólico', 'Rate and stroke volume both rise'), feedback: text('El gasto es el producto de ambos valores. Aumentar los dos eleva el gasto en el modelo.', 'Output is the product of both values. Increasing both raises output in the model.') }
      ]
    },
    {
      title: text('La causa del hipertiroidismo', 'The cause of hyperthyroidism'),
      finding: text('Los resultados ficticios muestran TSH suprimida, T4 libre elevada y anticuerpos contra el receptor de TSH positivos.',
        'Fictional results show suppressed TSH, elevated free T4 and positive TSH receptor antibodies.'),
      question: text('¿Qué diagnóstico integra la exploración y los resultados?', 'Which diagnosis explains the examination and lab findings?'),
      correct: 'thyroid-graves',
      options: [
        { id: 'thyroid-graves', label: text('Enfermedad de Graves', 'Graves disease'), feedback: text('Los anticuerpos contra el receptor de TSH, el bocio difuso y el exceso de hormona tiroidea apoyan Graves.', 'TSH receptor antibodies, diffuse goiter and excess thyroid hormone support Graves disease.') },
        { id: 'thyroid-nodule', label: text('Adenoma tiroideo tóxico', 'Toxic thyroid adenoma'), feedback: text('Un adenoma tóxico es una fuente focal de producción hormonal. El bocio difuso y los anticuerpos positivos favorecen Graves.', 'A toxic adenoma is a focal source of hormone production. Diffuse goiter and positive antibodies favor Graves disease.') },
        { id: 'thyroid-hypo', label: text('Hipotiroidismo primario', 'Primary hypothyroidism'), feedback: text('En el hipotiroidismo primario manifiesto suele haber T4 libre baja y TSH elevada. Aquí se observa el patrón inverso.', 'Overt primary hypothyroidism usually shows low free T4 and high TSH. This case has the reverse pattern.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const homocystinuriaCase = {
  id: 'clinical-homocystinuria', version: 1, minutes: 5,
  title: text('Una embolia y una pista metabólica', 'An embolism and a metabolic clue'),
  objective: text('Sigue la ruta de un émbolo venoso en el corazón 3D y relaciona la metionina con el diagnóstico diferencial.',
    'Trace a venous embolus through the 3D heart and connect methionine with the differential diagnosis.'),
  summary: text('El émbolo venoso atraviesa el corazón derecho y llega a las arterias pulmonares por el tronco pulmonar. La homocisteína total y la metionina elevadas, junto con ectopia del cristalino, orientan a homocistinuria clásica por deficiencia de CBS. El resultado genético del caso confirma la causa.',
    'A venous embolus passes through the right heart and reaches the pulmonary arteries via the pulmonary trunk. Elevated total homocysteine and methionine, together with ectopia lentis, point to classic homocystinuria due to CBS deficiency. The case genetic result confirms the cause.'),
  sources: [
    { title: 'GeneReviews · Homocystinuria due to Cystathionine Beta-Synthase Deficiency', url: 'https://www.ncbi.nlm.nih.gov/books/NBK1524/' },
    { title: 'OpenStax · Circulatory Pathways', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways' }
  ],
  reviewCards: [
    { id: 'pulmonary-trunk-model', heartTarget: 'pulmonary-trunk',
      prompt: text('¿Qué vaso resaltado lleva sangre del ventrículo derecho hacia las arterias pulmonares?', 'Which highlighted vessel carries blood from the right ventricle toward the pulmonary arteries?'),
      answer: text('Tronco pulmonar.', 'Pulmonary trunk.'),
      explanation: text('Un émbolo procedente de una vena profunda puede seguir la circulación derecha y pasar por el tronco pulmonar antes de alojarse en una rama.', 'An embolus from a deep vein can follow the right-sided circulation through the pulmonary trunk before lodging in a branch.') },
    { id: 'methionine-thioether', moleculeId: 'amino-met',
      prompt: text('¿Qué aminoácido contiene el tioéter que muestra esta estructura?', 'Which amino acid contains the thioether shown in this structure?'),
      answer: text('Metionina (Met, M).', 'Methionine (Met, M).'),
      explanation: text('El azufre de la cadena lateral une dos carbonos. En la cisteína, el azufre forma parte de un grupo tiol (–SH).', 'The side-chain sulfur connects two carbons. In cysteine, sulfur is part of a thiol group (–SH).') },
    { id: 'cbs-lab-pattern',
      prompt: text('¿Qué deficiencia explica la homocisteína y la metionina elevadas en este caso?', 'Which deficiency explains elevated homocysteine and methionine in this case?'),
      answer: text('Deficiencia de cistationina beta-sintasa (CBS).', 'Cystathionine beta-synthase (CBS) deficiency.'),
      explanation: text('La CBS canaliza homocisteína hacia la síntesis de cistationina. Su deficiencia produce homocistinuria clásica y aumenta el riesgo de trombosis.', 'CBS channels homocysteine toward cystathionine synthesis. Its deficiency causes classic homocystinuria and raises thrombosis risk.') }
  ],
  stages: [
    {
      title: text('Sigue la circulación derecha', 'Trace the right-sided circulation'), interactive: 'pulmonary-route-3d',
      finding: text('Una mujer ficticia de 24 años presenta disnea súbita y dolor al inspirar. El ultrasonido describe trombosis venosa profunda en la pierna. La angiotomografía describe un defecto de llenado en una rama de la arteria pulmonar derecha. Compara los grandes vasos en el modelo 3D.',
        'A fictional 24-year-old woman has sudden breathlessness and pain on inspiration. Ultrasound reports a deep venous thrombosis in the leg. CT angiography reports a filling defect in a branch of the right pulmonary artery. Compare the great vessels on the 3D model.'),
      question: text('¿Por qué vaso pasó el émbolo al salir del ventrículo derecho?', 'Which vessel did the embolus pass through when leaving the right ventricle?'),
      correct: 'hcu-pulmonary',
      options: [
        { id: 'hcu-aorta', label: text('Aorta', 'Aorta'), feedback: text('La aorta nace del ventrículo izquierdo y conduce a la circulación sistémica.', 'The aorta originates from the left ventricle and leads to the systemic circulation.') },
        { id: 'hcu-pulmonary', label: text('Tronco pulmonar', 'Pulmonary trunk'), feedback: text('El tronco pulmonar comunica el ventrículo derecho con las arterias pulmonares. El defecto ficticio está en una rama, después de esa división.', 'The pulmonary trunk connects the right ventricle to the pulmonary arteries. The fictional defect lies in a branch beyond that division.') },
        { id: 'hcu-vein', label: text('Vena pulmonar', 'Pulmonary vein'), feedback: text('Las venas pulmonares llevan sangre de los pulmones a la aurícula izquierda.', 'Pulmonary veins carry blood from the lungs to the left atrium.') }
      ]
    },
    {
      title: text('Compara las cadenas con azufre', 'Compare sulfur-containing side chains'), interactive: 'sulfur-amino-acids',
      finding: text('Al revisar los antecedentes se encuentra ectopia del cristalino. El perfil metabólico ficticio muestra homocisteína total elevada y un aminoácido elevado cuya cadena lateral termina en –S–CH₃.',
        'Review of the history identifies ectopia lentis. The fictional metabolic profile shows elevated total homocysteine and an elevated amino acid whose side chain ends in –S–CH₃.'),
      question: text('¿Qué aminoácido del perfil tiene esa cadena lateral?', 'Which amino acid in the profile has that side chain?'),
      correct: 'hcu-methionine',
      options: [
        { id: 'hcu-cysteine', label: text('Cisteína', 'Cysteine'), feedback: text('La cisteína tiene un hidrógeno unido al azufre de su cadena lateral. La metionina tiene un metilo unido al azufre.', 'Cysteine has a hydrogen attached to its side-chain sulfur. Methionine has a methyl group attached to sulfur.') },
        { id: 'hcu-methionine', label: text('Metionina', 'Methionine'), feedback: text('El fragmento –S–CH₃ es parte del tioéter de metionina. La elevación conjunta de metionina y homocisteína orienta el diagnóstico diferencial.', 'The –S–CH₃ fragment is part of the methionine thioether. Elevated methionine and homocysteine together guide the differential.') }
      ]
    },
    {
      title: text('Integra la imagen y el perfil metabólico', 'Connect the imaging and metabolic profile'),
      finding: text('La homocisteína total es de 148 µmol/L y la metionina de 96 µmol/L. El informe genético ficticio identifica dos variantes patogénicas de CBS en alelos distintos.',
        'Total homocysteine is 148 µmol/L and methionine is 96 µmol/L. The fictional genetic report identifies two pathogenic CBS variants on different alleles.'),
      question: text('¿Qué diagnóstico explica mejor la trombosis, la ectopia del cristalino y el perfil metabólico?', 'Which diagnosis best explains the thrombosis, ectopia lentis and metabolic profile?'),
      correct: 'hcu-cbs',
      options: [
        { id: 'hcu-marfan', label: text('Síndrome de Marfan', 'Marfan syndrome'), feedback: text('También puede producir ectopia del cristalino. El perfil de aminoácidos y las variantes de CBS favorecen homocistinuria clásica.', 'Marfan syndrome can also cause ectopia lentis. The amino acid pattern and CBS variants favor classic homocystinuria.') },
        { id: 'hcu-remethylation', label: text('Trastorno de remetilación de la homocisteína', 'Homocysteine remethylation disorder'), feedback: text('Puede elevar la homocisteína, pero la metionina suele estar baja o normal. En este caso, la metionina alta y el resultado genético apuntan a CBS.', 'Remethylation disorders can raise homocysteine, but methionine is usually low or normal. Here, high methionine and the genetic result point to CBS.') },
        { id: 'hcu-cbs', label: text('Homocistinuria clásica por deficiencia de CBS', 'Classic homocystinuria due to CBS deficiency'), feedback: text('El patrón bioquímico, la ectopia y el evento tromboembólico concuerdan con la deficiencia de CBS. Las dos variantes patogénicas en alelos distintos confirman el diagnóstico ficticio.', 'The biochemical pattern, ectopia lentis and thromboembolic event fit CBS deficiency. The two pathogenic variants on different alleles confirm the fictional diagnosis.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const boneFragilityCase = {
  id: 'clinical-bone-fragility', version: 1, minutes: 5,
  title: text('Fracturas tras traumatismos leves', 'Fractures after minor trauma'),
  objective: text('Localiza una fractura en la lámina de cadera y explica cómo una sustitución de glicina puede alterar el colágeno óseo.',
    'Locate a fracture on the hip plate and explain how a glycine substitution can alter bone collagen.'),
  summary: text('La lámina ayuda a localizar la fractura descrita en el fémur proximal. La glicina ocupa cada tercera posición en la región helicoidal del colágeno tipo I y su tamaño permite el empaquetamiento de las cadenas. Las fracturas recurrentes con traumatismos leves y la variante patogénica ficticia en COL1A1 sustentan osteogénesis imperfecta.',
    'The plate helps locate the reported fracture in the proximal femur. Glycine occupies every third position in the helical region of type I collagen, and its size permits tight chain packing. Recurrent fractures after minor trauma and the fictional pathogenic COL1A1 variant support osteogenesis imperfecta.'),
  sources: [
    { title: 'GeneReviews · COL1A1- and COL1A2-Related Osteogenesis Imperfecta', url: 'https://www.ncbi.nlm.nih.gov/books/NBK1295/' },
    { title: 'OpenStax · Bones of the Lower Limb', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb' }
  ],
  reviewCards: [
    { id: 'femur-plate', boneTarget: 'femur',
      prompt: text('¿Qué hueso señala el marcador de la lámina?', 'Which bone does the plate marker indicate?'),
      answer: text('Fémur.', 'Femur.'),
      explanation: text('La cabeza del fémur proximal encaja en el acetábulo. El trocánter menor pertenece al fémur, al igual que la región situada inmediatamente por debajo.', 'The proximal femoral head fits into the acetabulum. The lesser trochanter and the region just below it are both part of the femur.') },
    { id: 'glycine-size', moleculeId: 'amino-gly',
      prompt: text('¿Qué aminoácido tiene un hidrógeno como cadena lateral?', 'Which amino acid has hydrogen as its side chain?'),
      answer: text('Glicina (Gly, G).', 'Glycine (Gly, G).'),
      explanation: text('Su cadena lateral mínima permite que las cadenas del colágeno se empaqueten en el interior de la triple hélice.', 'Its small side chain allows the collagen chains to pack together at the center of the triple helix.') },
    { id: 'collagen-type-one',
      prompt: text('¿Qué proteína de la matriz ósea está alterada en el caso con una variante patogénica en COL1A1?', 'Which bone matrix protein is affected by the pathogenic COL1A1 variant in this case?'),
      answer: text('Colágeno tipo I.', 'Type I collagen.'),
      explanation: text('COL1A1 codifica la cadena proalfa 1 del colágeno tipo I. La alteración de su estructura puede contribuir a la fragilidad ósea.', 'COL1A1 encodes the pro-alpha 1 chain of type I collagen. Altering its structure can contribute to bone fragility.') }
  ],
  stages: [
    {
      title: text('Localiza la fractura descrita', 'Locate the reported fracture'), interactive: 'hip-osteology',
      finding: text('Una persona ficticia de 16 años sufre su tercera fractura tras un traumatismo leve. El informe radiográfico actual sitúa la nueva fractura justo debajo del trocánter menor. Usa la lámina como referencia anatómica.',
        'A fictional 16-year-old sustains a third fracture after minor trauma. The current radiology report places the new fracture just below the lesser trochanter. Use the plate as an anatomical reference.'),
      question: text('¿En qué región ósea se encuentra la fractura descrita?', 'Which bony region contains the reported fracture?'),
      correct: 'oi-femur',
      options: [
        { id: 'oi-acetabulum', label: text('Acetábulo', 'Acetabulum'), feedback: text('El acetábulo es la cavidad de la pelvis que recibe la cabeza femoral. El trocánter menor se encuentra en el fémur.', 'The acetabulum is the pelvic socket for the femoral head. The lesser trochanter is on the femur.') },
        { id: 'oi-femur', label: text('Fémur proximal', 'Proximal femur'), feedback: text('Justo por debajo del trocánter menor está la región subtrocantérica del fémur proximal. La lámina permite orientarse y el informe localiza la fractura.', 'Just below the lesser trochanter lies the subtrochanteric region of the proximal femur. The plate provides orientation and the report locates the fracture.') },
        { id: 'oi-femur-distal', label: text('Fémur distal', 'Distal femur'), feedback: text('El extremo distal del fémur está junto a la rodilla. El trocánter menor se encuentra cerca de la cadera.', 'The distal femur is near the knee. The lesser trochanter is near the hip.') }
      ]
    },
    {
      title: text('Compara glicina y alanina', 'Compare glycine and alanine'), interactive: 'collagen-amino-acids',
      finding: text('El informe genético ficticio describe una variante patogénica en COL1A1 que sustituye glicina por alanina en la región helicoidal del colágeno tipo I. Compara las cadenas laterales en Molecular Lab.',
        'The fictional genetic report describes a pathogenic COL1A1 variant that replaces glycine with alanine in the helical region of type I collagen. Compare their side chains in Molecular Lab.'),
      question: text('¿Qué cambio estructural introduce esa sustitución?', 'What structural change does this substitution introduce?'),
      correct: 'oi-methyl',
      options: [
        { id: 'oi-methyl', label: text('Cambia un hidrógeno por un grupo metilo', 'It replaces hydrogen with a methyl group'), feedback: text('La glicina tiene un hidrógeno como cadena lateral. El metilo de la alanina ocupa más espacio y puede interferir con el empaquetamiento de la triple hélice.', 'Glycine has hydrogen as its side chain. Alanine’s methyl group takes up more space and can interfere with triple-helix packing.') },
        { id: 'oi-thiol', label: text('Introduce un grupo tiol', 'It introduces a thiol group'), feedback: text('El grupo tiol corresponde a la cisteína. La cadena lateral de la alanina es –CH₃.', 'A thiol group is found in cysteine. Alanine has a –CH₃ side chain.') },
        { id: 'oi-smaller', label: text('Reduce el tamaño de la cadena lateral', 'It makes the side chain smaller'), feedback: text('La glicina tiene la cadena lateral más pequeña. El cambio a alanina agrega un grupo metilo en su lugar.', 'Glycine has the smallest side chain. Changing to alanine puts a methyl group in its place.') }
      ]
    },
    {
      title: text('Integra los hallazgos', 'Connect the findings'),
      finding: text('El caso reúne fracturas de bajo impacto desde la infancia, un examen con tono gris azulado de las escleras y la variante patogénica en COL1A1.',
        'The case combines low-impact fractures since childhood, a blue-gray scleral hue on examination, and the pathogenic COL1A1 variant.'),
      question: text('¿Qué diagnóstico integra mejor el patrón?', 'Which diagnosis best explains the pattern?'),
      correct: 'oi-diagnosis',
      options: [
        { id: 'oi-rickets', label: text('Raquitismo por déficit de vitamina D', 'Vitamin D deficiency rickets'), feedback: text('El raquitismo afecta la mineralización del hueso en crecimiento. La variante patogénica en COL1A1 aporta evidencia de un trastorno del colágeno tipo I.', 'Rickets affects mineralization in growing bones. The pathogenic COL1A1 variant provides evidence of a type I collagen disorder.') },
        { id: 'oi-diagnosis', label: text('Osteogénesis imperfecta', 'Osteogenesis imperfecta'), feedback: text('La fragilidad ósea recurrente y la variante patogénica que afecta al colágeno tipo I sustentan el diagnóstico. El aminoácido sustituido por sí solo no permite asignar un subtipo clínico.', 'Recurrent bone fragility and the pathogenic variant affecting type I collagen support the diagnosis. The substituted amino acid alone cannot establish a clinical subtype.') },
        { id: 'oi-isolated', label: text('Fractura traumática aislada', 'Isolated traumatic fracture'), feedback: text('Una lesión aislada puede explicar el dolor actual. Las fracturas previas con traumatismos leves y el resultado genético sustentan una fragilidad subyacente.', 'An isolated injury could explain the current pain. Prior fractures after minor trauma and the genetic result support underlying fragility.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const rightBundleCase = {
  id: 'clinical-right-bundle', version: 1, minutes: 5,
  title: text('Un QRS ancho con dos picos', 'A wide QRS with two peaks'),
  objective: text('Compara V1 y V6 y localiza el ventrículo cuya activación se retrasa.',
    'Compare V1 and V6 and locate the ventricle with delayed activation.'),
  summary: text('Un QRS de 136 ms, una R′ terminal en V1 y una S terminal ancha en las derivaciones laterales sustentan un bloqueo completo de rama derecha. El ventrículo derecho se activa tarde. El patrón identifica el trastorno de conducción y el caso deja abierta su etiología.',
    'A 136 ms QRS, terminal R′ in V1 and wide terminal S in the lateral leads support complete right bundle branch block. Right ventricular activation is delayed. The pattern identifies the conduction disorder, and the case leaves its cause open.'),
  sources: [
    { title: 'Merck Manual · Bundle Branch Block and Fascicular Block', url: 'https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/bundle-branch-block-and-fascicular-block' },
    { title: 'OpenStax · Heart Anatomy', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy' }
  ],
  reviewCards: [
    { id: 'terminal-r-prime', ecgId: 'bundle-v1',
      prompt: text('¿Qué deflexión positiva aparece al final del QRS en esta derivación V1?', 'Which positive deflection appears at the end of the QRS in this V1 strip?'),
      answer: text('Onda R′ terminal.', 'Terminal R′ wave.'),
      explanation: text('Es la segunda deflexión positiva del complejo, después de la S. En este patrón refleja activación tardía del ventrículo derecho.', 'It is the second positive deflection of the complex, after S. In this pattern it reflects delayed right ventricular activation.') },
    { id: 'right-ventricle-cavity', heartTarget: 'right-ventricle',
      prompt: text('¿A qué cavidad corresponde la estructura aislada?', 'Which cavity does the isolated structure represent?'),
      answer: text('Ventrículo derecho.', 'Right ventricle.'),
      explanation: text('El ventrículo derecho impulsa la sangre hacia el tronco pulmonar y se activa tarde en el bloqueo de rama derecha.', 'The right ventricle pumps blood into the pulmonary trunk and activates late in right bundle branch block.') },
    { id: 'complete-rbbb-pattern',
      prompt: text('¿Qué diagnóstico apoyan un QRS de 136 ms, una R′ en V1 y una S terminal ancha en I y V6?', 'What diagnosis does a 136 ms QRS with R′ in V1 and a wide terminal S in I and V6 support?'),
      answer: text('Bloqueo completo de rama derecha.', 'Complete right bundle branch block.'),
      explanation: text('La duración del QRS establece que es ancho. Las deflexiones terminales en las derivaciones derechas y laterales ayudan a determinar qué rama está afectada.', 'QRS duration establishes that it is wide. Terminal deflections in right-sided and lateral leads help determine which bundle is affected.') }
  ],
  stages: [
    {
      title: text('Mide y compara el QRS', 'Measure and compare the QRS'), interactive: 'bundle-branch-ecg',
      finding: text('En un control de rutina de un hombre ficticio de 48 años se registra un ECG en ritmo sinusal. Compara las derivaciones V1 y V6 del trazado sintético y resalta la porción terminal.',
        'A routine checkup for a fictional 48-year-old man includes an ECG in sinus rhythm. Compare leads V1 and V6 on the synthetic strip and highlight the terminal portion.'),
      question: text('¿Qué par de hallazgos coincide con el trazado?', 'Which pair of findings matches the strip?'),
      correct: 'bundle-terminal-pair',
      options: [
        { id: 'bundle-terminal-pair', label: text('R′ positiva en V1 y S ancha en V6', 'Positive R′ in V1 and wide S in V6'), feedback: text('La deflexión final está por encima de la línea de base en V1 y por debajo en V6.', 'The last deflection is above baseline in V1 and below baseline in V6.') },
        { id: 'bundle-reversed', label: text('S terminal en V1 y R′ terminal en V6', 'Terminal S in V1 and terminal R′ in V6'), feedback: text('Observa la dirección de la última deflexión. Es positiva en V1 y negativa en V6.', 'Look at the direction of the last deflection. It is positive in V1 and negative in V6.') },
        { id: 'bundle-narrow', label: text('QRS estrecho en ambas derivaciones', 'Narrow QRS in both leads'), feedback: text('El QRS mide 136 ms. El sombreado completo abarca desde la primera deflexión hasta el retorno final.', 'The QRS lasts 136 ms. The full highlight extends from the first deflection to the final return.') }
      ]
    },
    {
      title: text('Ubica la activación tardía', 'Locate the delayed activation'), interactive: 'ventricular-cavities-3d',
      finding: text('La porción terminal positiva de V1 refleja la despolarización tardía de la cavidad que comunica con el tronco pulmonar. Rota el modelo 3D y compara las cavidades.',
        'The positive terminal portion in V1 reflects late depolarization of the chamber that connects to the pulmonary trunk. Rotate the 3D model and compare the cavities.'),
      question: text('¿Qué cavidad ventricular se activa tarde en el caso?', 'Which ventricular chamber activates late in the case?'),
      correct: 'bundle-right',
      options: [
        { id: 'bundle-left', label: text('Ventrículo izquierdo', 'Left ventricle'), feedback: text('El izquierdo se conecta con la aorta. El patrón descrito refleja activación tardía del ventrículo derecho.', 'The left ventricle connects to the aorta. This pattern reflects delayed activation of the right ventricle.') },
        { id: 'bundle-right', label: text('Ventrículo derecho', 'Right ventricle'), feedback: text('Es la cavidad que impulsa sangre hacia el tronco pulmonar. Su activación tardía contribuye a la R′ terminal en V1.', 'This cavity pumps blood into the pulmonary trunk. Its late activation contributes to the terminal R′ in V1.') }
      ]
    },
    {
      title: text('Clasifica el trastorno de conducción', 'Classify the conduction disorder'),
      finding: text('El informe ficticio de doce derivaciones describe PR de 160 ms, una onda P por cada QRS, QRS de 136 ms con morfología rsR′ en V1 y onda S terminal de más de 40 ms en I y V6.',
        'The fictional 12-lead report describes a PR of 160 ms, one P wave per QRS, a 136 ms QRS with rsR′ morphology in V1, and a terminal S wave longer than 40 ms in I and V6.'),
      question: text('¿Qué diagnóstico integra la duración y la morfología del QRS?', 'Which diagnosis explains the QRS duration and morphology?'),
      correct: 'bundle-rbbb',
      options: [
        { id: 'bundle-first-degree', label: text('Bloqueo AV de primer grado', 'First-degree AV block'), feedback: text('El bloqueo AV de primer grado requiere un PR prolongado. Aquí el PR mide 160 ms y el cambio está en el QRS.', 'First-degree AV block requires a prolonged PR. Here the PR is 160 ms and the change is in the QRS.') },
        { id: 'bundle-lbbb', label: text('Bloqueo completo de rama izquierda', 'Complete left bundle branch block'), feedback: text('La R′ terminal en V1 y la S ancha en I y V6 indican retraso derecho. El bloqueo izquierdo suele mostrar una R ancha en las derivaciones laterales.', 'Terminal R′ in V1 and wide S in I and V6 indicate right-sided delay. Left bundle branch block typically shows a wide R in lateral leads.') },
        { id: 'bundle-rbbb', label: text('Bloqueo completo de rama derecha', 'Complete right bundle branch block'), feedback: text('La combinación de QRS de al menos 120 ms, R′ en V1 y S terminal ancha en I y V6 sustenta esta clasificación.', 'The combination of QRS of at least 120 ms, R′ in V1, and a wide terminal S in I and V6 supports this classification.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const osteomalaciaCase = {
  id: 'clinical-osteomalacia-qt', version: 1, minutes: 5,
  title: text('Dolor óseo y un QT prolongado', 'Bone pain and a prolonged QT'),
  objective: text('Compara el QT, localiza las pseudofracturas en la pelvis y relaciona los hallazgos con la mineralización ósea.',
    'Compare the QT interval, locate pelvic pseudofractures, and connect the findings to bone mineralization.'),
  summary: text('La hipocalcemia puede prolongar el QT al alargar el ST. Las bandas radiolúcidas en las ramas púbicas, combinadas con 25-OH vitamina D muy baja y fosfatasa alcalina elevada, sustentan osteomalacia por deficiencia de vitamina D. La lámina permite orientar la localización que describe el informe ficticio.',
    'Hypocalcemia can prolong QT by lengthening ST. Radiolucent bands in the pubic rami, very low 25-OH vitamin D and elevated alkaline phosphatase support vitamin D deficiency osteomalacia. The reference plate helps locate the findings described in the fictional report.'),
  sources: [
    { title: 'Endotext · Hypocalcemia: Diagnosis and Treatment', url: 'https://www.ncbi.nlm.nih.gov/books/NBK279022/' },
    { title: 'JBMR Plus · Osteomalacia and Vitamin D Status: A Clinical Update 2020', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7839817/' },
    { title: 'OpenStax · The Pelvic Girdle and Pelvis', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis' }
  ],
  reviewCards: [
    { id: 'qt-st-segment', ecgId: 'calcium-qt',
      prompt: text('¿Qué segmento alarga el QT en este trazado esquemático?', 'Which segment lengthens QT in this schematic strip?'),
      answer: text('Segmento ST.', 'ST segment.'),
      explanation: text('El tramo desde el final del QRS hasta el inicio de T es largo. Es un patrón compatible con hipocalcemia.', 'The interval from the end of QRS to the start of T is long. This pattern is compatible with hypocalcemia.') },
    { id: 'pelvis-plate', boneTarget: 'hip-bone',
      prompt: text('¿A qué hueso pertenece la región púbica descrita en el informe?', 'Which bone contains the pubic region described in the report?'),
      answer: text('Hueso coxal.', 'Hip bone.'),
      explanation: text('El pubis forma la porción anterior del coxal. La lámina marca el hueso completo como referencia para localizar sus ramas púbicas.', 'The pubis forms the anterior part of the hip bone. The plate marks the whole bone for orientation to its pubic rami.') },
    { id: 'mineralization-pattern',
      prompt: text('¿Qué trastorno de mineralización sugieren las zonas de Looser y la 25-OH vitamina D muy baja en este adulto?', 'What mineralization disorder is suggested by Looser zones and very low 25-OH vitamin D in this adult?'),
      answer: text('Osteomalacia por deficiencia de vitamina D.', 'Osteomalacia due to vitamin D deficiency.'),
      explanation: text('La osteomalacia es un defecto de mineralización del osteoide. En el caso, la vitamina D baja, la respuesta de PTH y el patrón radiográfico sustentan el diagnóstico.', 'Osteomalacia is defective mineralization of osteoid. Low vitamin D, the PTH response and the radiographic pattern support the diagnosis in this case.') }
  ],
  stages: [
    {
      title: text('Compara la repolarización', 'Compare repolarization'), interactive: 'calcium-qt-ecg',
      finding: text('Una mujer ficticia de 46 años refiere meses de dolor óseo y dificultad para levantarse de una silla. Presenta hormigueo alrededor de la boca y calcio ionizado bajo. Compara el ECG del caso con el de referencia a la misma frecuencia.',
        'A fictional 46-year-old woman reports months of bone pain and difficulty rising from a chair. She has tingling around the mouth and low ionized calcium. Compare her ECG with the reference at the same rate.'),
      question: text('¿Qué cambio explica la mayor duración del QT en el trazado del caso?', 'What change explains the longer QT in the case strip?'),
      correct: 'calcium-st',
      options: [
        { id: 'calcium-pr', label: text('Intervalo PR más largo', 'Longer PR interval'), feedback: text('El PR termina cuando empieza el QRS. El cambio visible está dentro del QT, después del QRS.', 'PR ends when QRS begins. The visible change occurs within QT, after QRS.') },
        { id: 'calcium-st', label: text('Segmento ST más largo', 'Longer ST segment'), feedback: text('El inicio de T se desplaza a la derecha y el QRS conserva su duración. La hipocalcemia puede producir ese patrón.', 'T wave onset shifts to the right and QRS duration stays the same. Hypocalcemia can produce this pattern.') },
        { id: 'calcium-qrs', label: text('Complejo QRS más ancho', 'Wider QRS complex'), feedback: text('El QRS conserva la misma anchura. Compara el tramo desde su final hasta el inicio de T.', 'The QRS retains the same width. Compare the segment from its end to the start of T.') }
      ]
    },
    {
      title: text('Localiza las bandas radiolúcidas', 'Locate the radiolucent bands'), interactive: 'hip-osteology',
      finding: text('El informe radiográfico ficticio describe bandas radiolúcidas transversales en ambas ramas púbicas, compatibles con pseudofracturas de Looser. Usa la lámina osteológica para localizar el hueso que contiene el pubis.',
        'The fictional radiology report describes transverse radiolucent bands in both pubic rami, consistent with Looser pseudofractures. Use the osteology plate to locate the bone that contains the pubis.'),
      question: text('¿En qué hueso están las bandas descritas?', 'Which bone contains the reported bands?'),
      correct: 'calcium-pelvis',
      options: [
        { id: 'calcium-femur', label: text('Fémur', 'Femur'), feedback: text('El fémur forma el muslo y su cabeza articula con el coxal. Las ramas púbicas pertenecen al coxal.', 'The femur forms the thigh and its head articulates with the hip bone. The pubic rami are part of the hip bone.') },
        { id: 'calcium-pelvis', label: text('Hueso coxal', 'Hip bone'), feedback: text('El pubis es la porción anterior del coxal. El informe ubica las bandas en sus ramas, y la lámina permite orientarlas dentro de la pelvis.', 'The pubis is the anterior part of the hip bone. The report locates the bands in its rami, and the plate orients them within the pelvis.') }
      ]
    },
    {
      title: text('Integra la imagen y el laboratorio', 'Connect imaging and laboratory results'),
      finding: text('El análisis ficticio informa 25-OH vitamina D de 5 ng/mL, fosfato bajo, fosfatasa alcalina elevada y PTH elevada, con función renal conservada.',
        'The fictional laboratory report shows 25-OH vitamin D of 5 ng/mL, low phosphate, elevated alkaline phosphatase, and elevated PTH with preserved kidney function.'),
      question: text('¿Qué diagnóstico integra las pseudofracturas, el calcio bajo y el perfil bioquímico?', 'Which diagnosis explains the pseudofractures, low calcium and biochemical profile?'),
      correct: 'calcium-osteomalacia',
      options: [
        { id: 'calcium-osteoporosis', label: text('Osteoporosis primaria', 'Primary osteoporosis'), feedback: text('La osteoporosis puede causar fracturas. Aquí las zonas de Looser y el perfil bioquímico favorecen un defecto de mineralización del osteoide.', 'Osteoporosis can cause fractures. Here, the Looser zones and biochemical profile favor defective osteoid mineralization.') },
        { id: 'calcium-hypopara', label: text('Hipoparatiroidismo primario', 'Primary hypoparathyroidism'), feedback: text('En el hipoparatiroidismo se espera PTH baja o inapropiadamente normal y fosfato alto. Aquí la PTH está elevada y el fosfato está bajo.', 'Hypoparathyroidism typically features low or inappropriately normal PTH and high phosphate. Here, PTH is elevated and phosphate is low.') },
        { id: 'calcium-osteomalacia', label: text('Osteomalacia por deficiencia de vitamina D', 'Osteomalacia due to vitamin D deficiency'), feedback: text('La deficiencia grave de vitamina D, la elevación compensadora de PTH y las zonas de Looser apoyan osteomalacia. El calcio bajo explica el cambio de repolarización del caso.', 'Severe vitamin D deficiency, compensatory PTH elevation and Looser zones support osteomalacia. Low calcium explains the repolarization change in this case.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const pericardialTamponadeCase = {
  id: 'clinical-pericardial-tamponade', version: 1, minutes: 5,
  title: text('Disnea con llenado ventricular limitado', 'Breathlessness with limited ventricular filling'),
  objective: text('Compara los volúmenes del ciclo, localiza la cavidad afectada e integra los hallazgos del ecocardiograma.',
    'Compare cycle volumes, locate the affected chamber, and integrate the echocardiographic findings.'),
  summary: text('El simulador ilustra cómo el llenado reducido puede disminuir el volumen sistólico. En el caso, el derrame pericárdico, el colapso diastólico del ventrículo derecho y los signos de compromiso circulatorio apoyan taponamiento cardíaco.',
    'The simulator illustrates how reduced filling can lower stroke volume. In this case, pericardial effusion, diastolic right ventricular collapse, and signs of circulatory compromise support cardiac tamponade.'),
  sources: [
    { title: 'ESC · 2025 Guidelines for the Management of Myocarditis and Pericarditis', url: 'https://academic.oup.com/eurheartj/article/46/40/3952/8234483' },
    { title: 'ESC · Cardiac Tamponade: A Clinical Challenge', url: 'https://www.escardio.org/communities/councils/cardiology-practice/scientific-documents-and-publications/ejournal/volume-15/Cardiac-tamponade-a-clinical-challenge/' }
  ],
  reviewCards: [
    { id: 'restricted-filling-curve', cycleId: 'restricted-filling',
      prompt: text('En este modelo el ventrículo empieza con 95 mL y termina la sístole con 50 mL. ¿Qué volumen expulsa por latido?',
        'In this model, the ventricle starts at 95 mL and ends systole at 50 mL. How much does it eject per beat?'),
      answer: text('45 mL por latido.', '45 mL per beat.'),
      explanation: text('El volumen sistólico es la diferencia entre el volumen al final de la diástole y el que queda al final de la sístole.',
        'Stroke volume is the difference between end-diastolic and end-systolic volume.') },
    { id: 'tamponade-right-ventricle', heartTarget: 'right-ventricle',
      prompt: text('¿Qué cavidad aislada corresponde a la que el informe describe colapsando en diástole?',
        'Which isolated chamber corresponds to the one reported to collapse in diastole?'),
      answer: text('Ventrículo derecho.', 'Right ventricle.'),
      explanation: text('El colapso diastólico de su pared libre junto a un derrame puede indicar compresión pericárdica. El modelo representa la cavidad de referencia.',
        'Diastolic collapse of its free wall with an effusion can indicate pericardial compression. The model shows the reference cavity.') },
    { id: 'tamponade-hemodynamics',
      prompt: text('¿Qué síndrome explica un derrame pericárdico que limita el llenado y compromete la circulación?',
        'What syndrome explains a pericardial effusion that limits filling and compromises circulation?'),
      answer: text('Taponamiento cardíaco.', 'Cardiac tamponade.'),
      explanation: text('La presión pericárdica limita el llenado diastólico. El diagnóstico integra los signos clínicos y los hallazgos de imagen.',
        'Pericardial pressure limits diastolic filling. Diagnosis integrates clinical signs and imaging findings.') }
  ],
  stages: [
    {
      title: text('Compara el volumen por latido', 'Compare volume per beat'), interactive: 'tamponade-filling',
      finding: text('Una mujer ficticia de 54 años presenta disnea progresiva, aturdimiento y taquicardia. El equipo evalúa si el corazón recibe suficiente sangre durante la diástole. Compara dos curvas didácticas con la misma frecuencia y volumen al final de la sístole.',
        'A fictional 54-year-old woman presents with progressive breathlessness, lightheadedness and tachycardia. The team assesses whether the heart fills adequately in diastole. Compare two teaching curves with the same rate and end-systolic volume.'),
      question: text('¿Cómo cambia el volumen sistólico en el escenario de llenado reducido?', 'How does stroke volume change in the reduced filling scenario?'),
      correct: 'tamponade-volume-45',
      options: [
        { id: 'tamponade-unchanged', label: text('Se mantiene en 70 mL', 'It stays at 70 mL'), feedback: text('70 mL corresponde al escenario de referencia. Con menor llenado, el volumen inicial cae a 95 mL.', '70 mL is the reference stroke volume. With less filling, starting volume falls to 95 mL.') },
        { id: 'tamponade-volume-45', label: text('Disminuye a 45 mL', 'It falls to 45 mL'), feedback: text('Con 95 mL al final de la diástole y 50 mL al final de la sístole, la diferencia es de 45 mL.', 'With 95 mL at end-diastole and 50 mL at end-systole, the difference is 45 mL.') },
        { id: 'tamponade-volume-95', label: text('Aumenta a 95 mL', 'It rises to 95 mL'), feedback: text('95 mL es el volumen que contiene el ventrículo antes de la eyección. Hay que restar el volumen residual.', '95 mL is the volume in the ventricle before ejection. Subtract the residual volume.') }
      ]
    },
    {
      title: text('Localiza la cavidad comprimida', 'Locate the compressed chamber'), interactive: 'tamponade-ventricles',
      finding: text('El ecocardiograma ficticio describe un derrame pericárdico circunferencial y desplazamiento de la pared libre hacia la cavidad ventricular que se vacía al tronco pulmonar, al inicio de la diástole. Compara las dos cavidades de referencia en 3D.',
        'The fictional echocardiogram describes a circumferential pericardial effusion and inward motion of the free wall of the chamber that empties into the pulmonary trunk, in early diastole. Compare the two reference cavities in 3D.'),
      question: text('¿Qué cavidad ventricular describe el informe?', 'Which ventricular chamber does the report describe?'),
      correct: 'tamponade-rv',
      options: [
        { id: 'tamponade-lv', label: text('Ventrículo izquierdo', 'Left ventricle'), feedback: text('El ventrículo izquierdo se vacía hacia la aorta. El informe se refiere a la cavidad que se conecta con el tronco pulmonar.', 'The left ventricle empties into the aorta. The report refers to the chamber that connects to the pulmonary trunk.') },
        { id: 'tamponade-rv', label: text('Ventrículo derecho', 'Right ventricle'), feedback: text('El ventrículo derecho eyecta al tronco pulmonar. Su colapso diastólico en presencia de derrame apoya compresión cardíaca.', 'The right ventricle ejects into the pulmonary trunk. Its diastolic collapse in the presence of an effusion supports cardiac compression.') }
      ]
    },
    {
      title: text('Integra el compromiso circulatorio', 'Assess the circulatory compromise'),
      finding: text('La presión arterial ficticia es de 86/58 mmHg y hay distensión yugular. El ecocardiograma muestra colapso diastólico del ventrículo derecho y una vena cava inferior dilatada con escasa variación respiratoria.',
        'Fictional blood pressure is 86/58 mmHg and the jugular veins are distended. The echocardiogram shows diastolic right ventricular collapse and a dilated inferior vena cava with little respiratory variation.'),
      question: text('¿Qué diagnóstico integra el derrame y los signos de que el llenado está comprometido?', 'Which diagnosis brings together the effusion and signs of impaired filling?'),
      correct: 'tamponade-diagnosis',
      options: [
        { id: 'tamponade-effusion-only', label: text('Derrame pericárdico sin compromiso circulatorio', 'Pericardial effusion without circulatory compromise'), feedback: text('Un derrame puede existir sin limitar el llenado. Aquí el colapso ventricular diastólico, la hipotensión y la distensión yugular indican compromiso.', 'An effusion can occur without limiting filling. Here, diastolic ventricular collapse, hypotension and jugular distension indicate compromise.') },
        { id: 'tamponade-pump', label: text('Disfunción sistólica izquierda aislada', 'Isolated left ventricular systolic dysfunction'), feedback: text('La disfunción sistólica izquierda puede reducir el gasto. El hallazgo central del caso es el colapso derecho durante la diástole en presencia de un derrame.', 'Left ventricular systolic dysfunction can lower output. The central finding here is right-sided diastolic collapse in the presence of an effusion.') },
        { id: 'tamponade-diagnosis', label: text('Taponamiento cardíaco', 'Cardiac tamponade'), feedback: text('El derrame está acompañado de signos ecocardiográficos y clínicos de compresión que limita el llenado y compromete el gasto cardíaco.', 'The effusion is accompanied by clinical and echocardiographic signs of compression that limits filling and compromises cardiac output.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const pelvicHemorrhageCase = {
  id: 'clinical-pelvic-hemorrhage', version: 1, minutes: 5,
  title: text('Trauma pélvico y taquicardia', 'Pelvic trauma and tachycardia'),
  objective: text('Orienta una lesión del anillo pélvico y explica cómo la taquicardia puede compensar parcialmente un volumen sistólico bajo.',
    'Locate a pelvic ring injury and explain how tachycardia can partly offset a low stroke volume.'),
  summary: text('La separación de la sínfisis y la lesión sacroilíaca afectan el anillo pélvico. En el simulador, una frecuencia mayor recupera parte del gasto cuando el volumen sistólico sigue bajo. La hemorragia pélvica confirmada y los signos de hipoperfusión sustentan choque hemorrágico en el caso.',
    'Symphyseal separation and sacroiliac injury disrupt the pelvic ring. In the simulator, a faster rate restores some output while stroke volume remains low. Confirmed pelvic bleeding and signs of hypoperfusion support hemorrhagic shock in the case.'),
  sources: [
    { title: 'Critical Care · European Guideline on Major Bleeding Following Trauma', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/' },
    { title: 'World Journal of Emergency Surgery · Pelvic Trauma: WSES Classification and Guidelines', url: 'https://link.springer.com/article/10.1186/s13017-017-0117-6' },
    { title: 'OpenStax · The Pelvic Girdle and Pelvis', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis' }
  ],
  reviewCards: [
    { id: 'symphysis-plate', boneTarget: 'pubic-symphysis',
      prompt: text('¿Qué articulación señala el marcador en la línea media anterior de la pelvis?', 'Which joint does the marker indicate in the anterior pelvic midline?'),
      answer: text('Sínfisis púbica.', 'Pubic symphysis.'),
      explanation: text('La sínfisis une por delante los pubis derecho e izquierdo. El informe ficticio describe su separación.', 'The symphysis joins the right and left pubic bones anteriorly. The fictional report describes widening of this joint.') },
    { id: 'pelvic-output-curve', cycleId: 'pelvic-output',
      prompt: text('La curva va de 95 a 50 mL durante la eyección. A 100 latidos/min, ¿cuál es el gasto cardíaco del modelo?',
        'The curve goes from 95 to 50 mL during ejection. At 100 beats/min, what is the modeled cardiac output?'),
      answer: text('4,5 L/min.', '4.5 L/min.'),
      explanation: text('El volumen sistólico es 45 mL. A 100 latidos por minuto son 4.500 mL/min, equivalentes a 4,5 L/min.',
        'Stroke volume is 45 mL. At 100 beats per minute that is 4,500 mL/min, or 4.5 L/min.') },
    { id: 'hemorrhagic-pattern',
      prompt: text('¿Qué tipo de choque explica la hemorragia pélvica junto con hipotensión e hipoperfusión?',
        'Which type of shock explains pelvic bleeding with hypotension and hypoperfusion?'),
      answer: text('Choque hemorrágico.', 'Hemorrhagic shock.'),
      explanation: text('La pérdida sanguínea reduce el volumen circulante y el retorno venoso. El aumento de frecuencia puede compensar parcialmente el menor volumen por latido.',
        'Blood loss reduces circulating volume and venous return. A faster rate may partly offset the lower volume per beat.') }
  ],
  stages: [
    {
      title: text('Localiza la lesión anterior', 'Locate the anterior injury'), interactive: 'pelvic-ring-osteology',
      finding: text('Un hombre ficticio de 38 años presenta dolor pélvico tras una colisión. El informe radiográfico describe separación de la articulación media anterior entre ambos pubis y lesión sacroilíaca derecha. Usa la lámina para orientarte.',
        'A fictional 38-year-old man has pelvic pain after a collision. The radiology report describes widening of the anterior midline joint between the pubic bones and right sacroiliac injury. Use the plate for orientation.'),
      question: text('¿Qué articulación anterior está separada según el informe?', 'Which anterior joint is widened according to the report?'),
      correct: 'pelvic-symphysis',
      options: [
        { id: 'pelvic-hip', label: text('Articulación coxofemoral', 'Hip joint'), feedback: text('Articula la cabeza femoral con el acetábulo a cada lado. El informe sitúa la separación en la línea media entre los pubis.', 'It joins the femoral head to the acetabulum on each side. The report places the widening in the midline between the pubic bones.') },
        { id: 'pelvic-symphysis', label: text('Sínfisis púbica', 'Pubic symphysis'), feedback: text('Es la unión fibrocartilaginosa anterior entre los dos pubis. La lesión sacroilíaca descrita afecta la parte posterior del anillo.', 'It is the anterior fibrocartilaginous joint between the pubic bones. The reported sacroiliac injury affects the posterior ring.') },
        { id: 'pelvic-si', label: text('Articulación sacroilíaca', 'Sacroiliac joint'), feedback: text('También hay una lesión sacroilíaca en este caso, pero esa articulación se encuentra detrás, entre el sacro y el ilion.', 'There is also a sacroiliac injury in this case, but that joint sits posteriorly between the sacrum and ilium.') }
      ]
    },
    {
      title: text('Compara la compensación por frecuencia', 'Compare compensation by heart rate'), interactive: 'pelvic-output-cycle',
      finding: text('El paciente está taquicárdico. Explora cómo cambia el gasto al reducir el llenado y luego aumentar la frecuencia con el volumen sistólico fijo. Los tres escenarios son valores del simulador.',
        'The patient is tachycardic. Explore how output changes when filling is reduced and then heart rate rises at fixed stroke volume. All three scenarios use model values.'),
      question: text('¿Qué ocurre al subir de 75 a 100 latidos/min con el volumen sistólico fijo en 45 mL?', 'What happens when rate rises from 75 to 100 beats/min at a fixed 45 mL stroke volume?'),
      correct: 'pelvic-partial',
      options: [
        { id: 'pelvic-full', label: text('El gasto vuelve al valor de referencia', 'Output returns to the reference value'), feedback: text('El gasto sube a 4,5 L/min. En el escenario de referencia era de 5,25 L/min.', 'Output rises to 4.5 L/min. The reference output was 5.25 L/min.') },
        { id: 'pelvic-partial', label: text('El gasto sube y queda por debajo de la referencia', 'Output rises but stays below reference'), feedback: text('Aumenta el número de latidos. Cada uno sigue expulsando solo 45 mL, por lo que la compensación es parcial en el modelo.', 'There are more beats, each still ejecting only 45 mL, so compensation is partial in the model.') },
        { id: 'pelvic-no-change', label: text('El gasto se mantiene igual', 'Output stays the same'), feedback: text('Aunque el volumen por latido no cambia, hay más latidos por minuto. Su producto aumenta.', 'Volume per beat stays fixed, but more beats occur per minute. Their product rises.') }
      ]
    },
    {
      title: text('Identifica el mecanismo del choque', 'Identify the shock mechanism'),
      finding: text('La presión ficticia es de 82/54 mmHg. Hay extremidades frías, relleno capilar lento y lactato elevado. La tomografía describe un hematoma pélvico retroperitoneal con extravasación activa de contraste.',
        'Fictional blood pressure is 82/54 mmHg. The extremities are cool, capillary refill is slow and lactate is elevated. CT reports a pelvic retroperitoneal hematoma with active contrast extravasation.'),
      question: text('¿Qué diagnóstico explica mejor la hipoperfusión?', 'Which diagnosis best explains the hypoperfusion?'),
      correct: 'pelvic-hemorrhagic',
      options: [
        { id: 'pelvic-neurogenic', label: text('Choque neurogénico', 'Neurogenic shock'), feedback: text('El caso no documenta una lesión medular. La hemorragia activa, la taquicardia y los signos de hipoperfusión apuntan a pérdida de volumen.', 'The case does not document spinal cord injury. Active bleeding, tachycardia and hypoperfusion point to volume loss.') },
        { id: 'pelvic-cardiogenic', label: text('Choque cardiogénico primario', 'Primary cardiogenic shock'), feedback: text('La fuente documentada es una hemorragia pélvica activa. La disminución de llenado por pérdida sanguínea explica la caída del gasto en este contexto.', 'The documented source is active pelvic bleeding. Reduced filling from blood loss explains the drop in output in this setting.') },
        { id: 'pelvic-hemorrhagic', label: text('Choque hemorrágico', 'Hemorrhagic shock'), feedback: text('La hipotensión y los signos de hipoperfusión, junto con la hemorragia pélvica demostrada, sustentan choque hemorrágico.', 'Hypotension and signs of hypoperfusion, together with demonstrated pelvic bleeding, support hemorrhagic shock.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const inferiorInfarctionCase = {
  id: 'clinical-inferior-infarction', version: 1, minutes: 6,
  title: text('Dolor torácico y cambios recíprocos', 'Chest pain and reciprocal changes'),
  objective: text('Relaciona el patrón inferior del ECG con el territorio coronario y el efecto de una menor eyección ventricular.',
    'Connect an inferior ECG pattern with coronary territory and the effect of reduced ventricular ejection.'),
  summary: text('La elevación del ST en las derivaciones inferiores con descenso recíproco en aVL orienta a un infarto inferior. La angiografía ficticia identifica la coronaria derecha como el vaso ocluido. El simulador ilustra cómo el volumen residual aumenta al disminuir la eyección con el mismo llenado inicial.',
    'Inferior ST elevation with reciprocal depression in aVL suggests inferior infarction. The fictional angiogram identifies the right coronary artery as the occluded vessel. The simulator illustrates how residual volume rises when ejection falls at the same starting volume.'),
  sources: [
    { title: 'AHA/ACCF/HRS · ECG Interpretation: Acute Ischemia/Infarction', url: 'https://www.jacc.org/doi/10.1016/j.jacc.2008.12.016' },
    { title: 'NCBI Bookshelf · Inferior Myocardial Infarction', url: 'https://www.ncbi.nlm.nih.gov/books/NBK470572/' },
    { title: 'OpenStax · Cardiac Physiology', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology' }
  ],
  reviewCards: [
    { id: 'inferior-st-strip', ecgId: 'inferior-st',
      prompt: text('¿Cómo se desplaza el segmento ST en este trazado de la derivación III?', 'How is the ST segment displaced in this lead III strip?'),
      answer: text('Elevación del ST.', 'ST elevation.'),
      explanation: text('El ST se sitúa por encima de la línea de base en III. El descenso de aVL en el caso es el cambio recíproco.', 'ST sits above baseline in III. The depression in aVL is the reciprocal change in this case.') },
    { id: 'right-coronary-model', heartTarget: 'right-coronary',
      prompt: text('¿Qué arteria coronaria está resaltada en el modelo?', 'Which coronary artery is highlighted in the model?'),
      answer: text('Arteria coronaria derecha.', 'Right coronary artery.'),
      explanation: text('En la dominancia derecha, esta arteria da origen a la descendente posterior y puede irrigar la pared inferior del ventrículo izquierdo.', 'In right dominance, this artery gives rise to the posterior descending artery and can supply the inferior left ventricular wall.') },
    { id: 'inferior-ejection-curve', cycleId: 'reduced-ejection',
      prompt: text('La curva empieza en 140 mL y deja 90 mL tras la eyección. ¿Cuánto se expulsó?', 'The curve starts at 140 mL and leaves 90 mL after ejection. How much was ejected?'),
      answer: text('50 mL por latido.', '50 mL per beat.'),
      explanation: text('Resta el volumen telesistólico del volumen telediastólico. La curva es una comparación didáctica de volúmenes.', 'Subtract end-systolic volume from end-diastolic volume. The curve is a teaching comparison of volumes.') },
    { id: 'inferior-infarction-diagnosis',
      prompt: text('¿Qué territorio orientan la elevación en II, III y aVF y el descenso recíproco en aVL?', 'Which territory is suggested by ST elevation in II, III and aVF with reciprocal depression in aVL?'),
      answer: text('Territorio inferior.', 'Inferior territory.'),
      explanation: text('II, III y aVF exploran el territorio inferior. La angiografía del caso identifica el vaso ocluido.', 'II, III and aVF view the inferior territory. The case angiogram identifies the occluded vessel.') }
  ],
  stages: [
    {
      title: text('Reconoce el cambio recíproco', 'Recognize the reciprocal change'), interactive: 'inferior-st-ecg',
      finding: text('Un hombre ficticio de 60 años presenta dolor torácico opresivo, náuseas y sudoración. El informe de ECG describe elevación del ST en II, III y aVF. Compara III con aVL en el trazado sintético.',
        'A fictional 60-year-old man has pressure-like chest pain, nausea and sweating. The ECG report describes ST elevation in II, III and aVF. Compare III with aVL on the synthetic strip.'),
      question: text('¿Qué hallazgo en aVL acompaña al patrón inferior del caso?', 'Which finding in aVL accompanies the inferior pattern in the case?'),
      correct: 'inferior-reciprocal',
      options: [
        { id: 'inferior-avl-elevated', label: text('Elevación del ST en aVL', 'ST elevation in aVL'), feedback: text('En el trazado, aVL muestra el ST por debajo de la línea de base. La elevación se observa en III.', 'In the strip, aVL shows ST below baseline. Elevation is seen in III.') },
        { id: 'inferior-reciprocal', label: text('Descenso recíproco del ST en aVL', 'Reciprocal ST depression in aVL'), feedback: text('El ST se desplaza en dirección contraria en aVL respecto a III. En este contexto el cambio apoya un patrón isquémico inferior.', 'ST shifts in the opposite direction in aVL compared with III. In this context, the change supports an inferior ischemic pattern.') }
      ]
    },
    {
      title: text('Orienta el territorio coronario', 'Locate the coronary territory'), interactive: 'inferior-coronaries-3d',
      finding: text('El informe coronario ficticio indica dominancia derecha y sitúa la lesión en el vaso que origina la arteria descendente posterior. Gira el modelo y compara ambas coronarias.',
        'The fictional coronary report indicates right dominance and locates the lesion in the vessel that gives rise to the posterior descending artery. Rotate the model and compare both coronary arteries.'),
      question: text('¿Qué arteria origina la descendente posterior en el caso?', 'Which artery gives rise to the posterior descending artery in this case?'),
      correct: 'inferior-rca',
      options: [
        { id: 'inferior-left-main', label: text('Coronaria izquierda', 'Left coronary artery'), feedback: text('La circunfleja izquierda puede originar la descendente posterior en dominancia izquierda. El informe especifica dominancia derecha.', 'The left circumflex can give rise to the posterior descending artery in left dominance. The report specifies right dominance.') },
        { id: 'inferior-rca', label: text('Coronaria derecha', 'Right coronary artery'), feedback: text('La descendente posterior nace de la coronaria derecha cuando existe dominancia derecha. El origen de esa rama define la dominancia.', 'The posterior descending artery arises from the right coronary artery in right dominance. The origin of that branch defines dominance.') }
      ]
    },
    {
      title: text('Relaciona el volumen residual con la eyección', 'Connect residual volume with ejection'), interactive: 'ventricular-ejection',
      finding: text('El ecocardiograma ficticio describe hipocinesia inferior del ventrículo izquierdo. Compara dos curvas esquemáticas con el mismo volumen inicial de 140 mL. Son escenarios educativos para aislar el efecto de la eyección.',
        'The fictional echocardiogram describes inferior left ventricular hypokinesis. Compare two schematic curves with the same starting volume of 140 mL. They are teaching scenarios that isolate the effect of ejection.'),
      question: text('¿Qué explica que el modelo de menor eyección expulse menos sangre por latido?', 'Why does the lower-ejection model expel less blood per beat?'),
      correct: 'inferior-residual',
      options: [
        { id: 'inferior-less-filling', label: text('Empieza la eyección con menos volumen', 'It starts ejection with less volume'), feedback: text('Ambos modelos parten de 140 mL. Compara el volumen que queda al final de la sístole.', 'Both models start at 140 mL. Compare how much remains at end-systole.') },
        { id: 'inferior-residual', label: text('Queda más volumen al final de la sístole', 'More volume remains at end-systole'), feedback: text('Al mismo volumen inicial, dejar 90 mL en vez de 50 mL reduce el volumen sistólico de 90 a 50 mL en el modelo.', 'At the same starting volume, leaving 90 mL instead of 50 mL reduces modeled stroke volume from 90 to 50 mL.') },
        { id: 'inferior-faster', label: text('La frecuencia cardíaca aumenta', 'Heart rate increases'), feedback: text('La frecuencia es la misma en ambas curvas. El cambio está en la diferencia entre los volúmenes inicial y residual.', 'Heart rate is the same on both curves. The change is in the difference between starting and residual volumes.') }
      ]
    },
    {
      title: text('Integra ECG, imagen y laboratorio', 'Connect ECG, imaging and laboratory results'),
      finding: text('Las troponinas ficticias ascienden por encima del percentil 99. La angiografía confirma una oclusión aguda de la coronaria derecha y el ECG confirma elevación del ST en II, III y aVF.',
        'Fictional troponin rises above the 99th percentile. Angiography confirms an acute right coronary occlusion and the ECG confirms ST elevation in II, III and aVF.'),
      question: text('¿Qué diagnóstico integra los resultados?', 'What diagnosis explains the results?'),
      correct: 'inferior-stemi',
      options: [
        { id: 'inferior-pericarditis', label: text('Pericarditis aguda', 'Acute pericarditis'), feedback: text('La pericarditis suele mostrar elevación más difusa. Aquí hay un patrón territorial inferior con cambio recíproco y oclusión coronaria confirmada.', 'Pericarditis typically produces more diffuse elevation. Here the pattern is inferior with reciprocal change and confirmed coronary occlusion.') },
        { id: 'inferior-stemi', label: text('Infarto inferior con elevación del ST', 'Inferior ST-elevation myocardial infarction'), feedback: text('El patrón inferior, el ascenso de troponina y la oclusión de la coronaria derecha sustentan el diagnóstico del caso.', 'The inferior pattern, troponin rise and right coronary occlusion support the diagnosis in this case.') },
        { id: 'inferior-anterior', label: text('Infarto anterior con elevación del ST', 'Anterior ST-elevation myocardial infarction'), feedback: text('Un patrón anterior se identifica sobre todo en derivaciones precordiales. II, III y aVF son las derivaciones inferiores.', 'An anterior pattern is primarily identified in the precordial leads. II, III and aVF are the inferior leads.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export const tensionPneumothoraxCase = {
  id: 'clinical-tension-pneumothorax', version: 1, minutes: 6,
  title: text('Disnea súbita tras un golpe lateral', 'Sudden breathlessness after a lateral impact'),
  objective: text('Relaciona la caja torácica, la respuesta sinusal y el llenado ventricular con el mecanismo del choque.',
    'Connect the rib cage, sinus response and ventricular filling with the mechanism of shock.'),
  summary: text('La lesión costal orienta al lado afectado. El ECG muestra taquicardia sinusal y el simulador ilustra cómo puede caer el volumen sistólico al reducirse el llenado. La pérdida unilateral de ruidos respiratorios, la hiperresonancia y la hipotensión progresiva sustentan neumotórax a tensión en el caso.',
    'The rib injury identifies the affected side. The ECG shows sinus tachycardia, and the simulator illustrates how reduced filling can lower stroke volume. Unilateral loss of breath sounds, hyperresonance and progressive hypotension support tension pneumothorax in this case.'),
  sources: [
    { title: 'Merck Manual · Tension Pneumothorax', url: 'https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax' },
    { title: 'SAEM · Chest Trauma', url: 'https://www.saem.org/about-saem/academies-interest-groups-affiliates2/cdem/for-students/online-education/m4-curriculum/group-m4-trauma/chest-trama' },
    { title: 'OpenStax · Cardiac Physiology', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology' }
  ],
  reviewCards: [
    { id: 'lateral-rib-plate', boneTarget: 'thorax-rib',
      prompt: text('¿Qué hueso señala el marcador lateral de la caja torácica?', 'Which bone does the lateral rib cage marker indicate?'),
      answer: text('Costilla.', 'Rib.'),
      explanation: text('Las costillas forman arcos laterales. El marcador permite orientarse en la lámina anatómica de referencia.', 'Ribs form lateral arches. The marker provides orientation on the reference anatomy plate.') },
    { id: 'sinus-tachycardia-strip', ecgId: 'fast-sinus',
      prompt: text('¿Qué ritmo muestra el trazado regular de 120 latidos/min con una onda P sinusal antes de cada QRS?', 'What rhythm does this regular 120 beats/min strip show, with a sinus P wave before each QRS?'),
      answer: text('Taquicardia sinusal.', 'Sinus tachycardia.'),
      explanation: text('El intervalo R–R de 500 ms corresponde a 120 latidos/min. La onda P sinusal precede cada QRS.', 'An R–R interval of 500 ms corresponds to 120 beats/min. A sinus P wave precedes each QRS.') },
    { id: 'obstructed-filling-curve', cycleId: 'restricted-filling',
      prompt: text('Si el volumen al final de la sístole sigue en 50 mL y el llenado desciende a 95 mL, ¿cuánto se expulsa por latido?', 'If end-systolic volume stays at 50 mL and filling falls to 95 mL, how much is ejected per beat?'),
      answer: text('45 mL por latido.', '45 mL per beat.'),
      explanation: text('El volumen sistólico es la diferencia entre los volúmenes telediastólico y telesistólico. La curva aísla ese efecto.', 'Stroke volume is the difference between end-diastolic and end-systolic volumes. The curve isolates that effect.') },
    { id: 'pleural-obstructive-shock',
      prompt: text('¿Qué mecanismo reduce el gasto en un neumotórax a tensión?', 'What mechanism lowers output in tension pneumothorax?'),
      answer: text('La presión intratorácica elevada dificulta el retorno venoso.', 'Elevated intrathoracic pressure impairs venous return.'),
      explanation: text('Al retornar menos sangre al corazón, disminuye el llenado y puede caer el volumen sistólico. Es un mecanismo de choque obstructivo.', 'With less blood returning to the heart, filling and stroke volume can fall. This is a mechanism of obstructive shock.') }
  ],
  stages: [
    {
      title: text('Orienta la lesión en la caja torácica', 'Locate the chest wall injury'), interactive: 'thorax-osteology',
      finding: text('Una ciclista ficticia de 32 años cae y se golpea el lado izquierdo del tórax. Una imagen obtenida cuando estaba estable describe una fractura de un arco óseo lateral. Usa la lámina como referencia anatómica.',
        'A fictional 32-year-old cyclist falls and strikes the left side of her chest. An image taken while she was stable describes a fracture of a lateral bony arch. Use the plate as an anatomical reference.'),
      question: text('¿Qué hueso forma el arco lateral descrito?', 'Which bone forms the lateral arch described?'),
      correct: 'tension-rib',
      options: [
        { id: 'tension-sternum', label: text('Esternón', 'Sternum'), feedback: text('El esternón ocupa la línea media anterior. Los arcos de la pared lateral son costillas.', 'The sternum lies in the anterior midline. The arcs along the lateral chest wall are ribs.') },
        { id: 'tension-rib', label: text('Costilla', 'Rib'), feedback: text('Las costillas rodean el tórax lateralmente. El informe identifica una lesión costal del lado izquierdo.', 'The ribs wrap around the sides of the chest. The report identifies a left-sided rib injury.') }
      ]
    },
    {
      title: text('Identifica la respuesta del ritmo', 'Identify the rhythm response'), interactive: 'fast-sinus-ecg',
      finding: text('La disnea aumenta durante la observación. El trazado sintético de la derivación II muestra ondas P sinusales antes de cada QRS. Compara los intervalos R–R.',
        'Breathlessness worsens during observation. The synthetic lead II strip shows sinus P waves before each QRS. Compare the R–R intervals.'),
      question: text('¿Qué ritmo explica la frecuencia elevada del trazado?', 'Which rhythm explains the fast rate on the strip?'),
      correct: 'tension-sinus',
      options: [
        { id: 'tension-af', label: text('Fibrilación auricular', 'Atrial fibrillation'), feedback: text('En este trazado los intervalos R–R son regulares y hay ondas P identificables antes de cada QRS.', 'In this strip, the R–R intervals are regular and identifiable P waves precede each QRS.') },
        { id: 'tension-sinus', label: text('Taquicardia sinusal', 'Sinus tachycardia'), feedback: text('Hay una onda P sinusal por cada QRS y los R–R de 500 ms corresponden a 120 latidos/min. El ritmo por sí solo no identifica la causa del deterioro.', 'A sinus P wave precedes each QRS, and 500 ms R–R intervals correspond to 120 beats/min. The rhythm alone does not identify the cause of deterioration.') }
      ]
    },
    {
      title: text('Compara el efecto de un menor retorno', 'Compare the effect of reduced venous return'), interactive: 'tamponade-filling',
      finding: text('Un aumento de presión intratorácica puede dificultar el retorno venoso. Compara dos curvas esquemáticas para aislar el efecto de un menor llenado. La frecuencia del simulador se mantiene fija.',
        'A rise in intrathoracic pressure can impede venous return. Compare two schematic curves to isolate the effect of reduced filling. The simulator holds heart rate constant.'),
      question: text('¿Qué explica la reducción del volumen sistólico en la segunda curva?', 'What explains the lower stroke volume in the second curve?'),
      correct: 'tension-edv',
      options: [
        { id: 'tension-edv', label: text('Disminuye el volumen antes de la eyección', 'Volume before ejection decreases'), feedback: text('El volumen telediastólico baja de 120 a 95 mL. Si quedan 50 mL al final de la sístole, el volumen expulsado baja de 70 a 45 mL.', 'End-diastolic volume falls from 120 to 95 mL. With 50 mL left after systole, ejected volume falls from 70 to 45 mL.') },
        { id: 'tension-esv', label: text('Aumenta el volumen residual', 'Residual volume increases'), feedback: text('En estas curvas quedan 50 mL al final de la sístole en ambos escenarios. La diferencia está en cuánto se llenó el ventrículo.', 'Both curves leave 50 mL at end-systole. The difference is how much the ventricle filled.') },
        { id: 'tension-rate', label: text('Se enlentece la frecuencia del modelo', 'Modeled heart rate slows'), feedback: text('La frecuencia se mantiene fija en el simulador. La comparación cambia el volumen inicial de cada latido.', 'The simulator holds heart rate fixed. The comparison changes the starting volume of each beat.') }
      ]
    },
    {
      title: text('Explica el deterioro respiratorio y circulatorio', 'Explain respiratory and circulatory deterioration'),
      finding: text('La paciente ficticia desarrolla hipotensión de 78/52 mmHg y distensión yugular. El lado izquierdo presenta ausencia de ruidos respiratorios e hiperresonancia. Los hallazgos se obtienen al reevaluarla clínicamente.',
        'The fictional patient develops hypotension of 78/52 mmHg and jugular venous distension. The left side has absent breath sounds and hyperresonance. The findings come from clinical reassessment.'),
      question: text('¿Qué diagnóstico integra mejor los hallazgos?', 'Which diagnosis best explains the findings?'),
      correct: 'tension-diagnosis',
      options: [
        { id: 'tension-hematothorax', label: text('Hemotórax masivo', 'Massive hemothorax'), feedback: text('El hemotórax puede causar hipotensión y disminuir los ruidos respiratorios. La hiperresonancia favorece aire pleural en este caso.', 'Hemothorax can cause hypotension and reduced breath sounds. Hyperresonance favors pleural air in this case.') },
        { id: 'tension-tamponade', label: text('Taponamiento cardíaco', 'Cardiac tamponade'), feedback: text('También puede causar hipotensión y distensión yugular. La ausencia unilateral de ruidos con hiperresonancia apoya un problema pleural.', 'It can also cause hypotension and jugular venous distension. Unilateral absence of breath sounds with hyperresonance supports a pleural problem.') },
        { id: 'tension-diagnosis', label: text('Neumotórax a tensión', 'Tension pneumothorax'), feedback: text('La acumulación de aire a presión compromete la ventilación y dificulta el retorno venoso. El deterioro respiratorio unilateral con hipotensión apoya este diagnóstico clínico.', 'Air under pressure impairs ventilation and obstructs venous return. Unilateral respiratory deterioration with hypotension supports this clinical diagnosis.') }
      ]
    }
  ]
} as const satisfies ClinicalCase;

export type ClinicalCase = {
  id: string; version: number; minutes: number; title: Localized; objective: Localized;
  summary: Localized; sources: readonly { title: string; url: string }[];
  stages: readonly Stage[];
  reviewCards?: readonly { id: string; prompt: Localized; answer: Localized; explanation: Localized; moleculeId?: `amino-${string}`; ecgId?: 'long-pr' | 'av-ratio' | 'peaked-t' | 'bundle-v1' | 'calcium-qt' | 'inferior-st' | 'fast-sinus'; cycleId?: 'reduced-ejection' | 'av-output' | 'thyroid-output' | 'restricted-filling' | 'pelvic-output'; heartTarget?: 'right-atrium' | 'aorta' | 'pulmonary-trunk' | 'right-ventricle' | 'right-coronary'; boneTarget?: 'proximal-humerus' | 'thorax-rib' | 'femur' | 'hip-bone' | 'pubic-symphysis' }[];
};
export const clinicalCases: readonly ClinicalCase[] = [clinicalCase, palpitationsCase, exertionalDyspneaCase, newbornScreeningCase, continuousMurmurCase, hipFallCase, macrocytosisCase, fastPulseCase, chestImpactCase, branchedChainCase, delayedConductionCase, ventricularEjectionCase, atrialShuntCase, shoulderFallCase, atrialVentricularRateCase, armLegPressureCase, renalPotassiumCase, thyroidOutputCase, homocystinuriaCase, boneFragilityCase, rightBundleCase, osteomalaciaCase, pericardialTamponadeCase, pelvicHemorrhageCase, inferiorInfarctionCase, tensionPneumothoraxCase];
export const findClinicalCase = (id?: string) => clinicalCases.find(item => item.id === id);

export function clinicalScore(answers: readonly string[], item: ClinicalCase = clinicalCase) {
  return item.stages.reduce((score, stage, index) => score + Number(answers[index] === stage.correct), 0);
}
