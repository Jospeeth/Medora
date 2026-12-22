// Original bilingual summaries. Chapter references are assigned in the viewer catalog.
const note = (en: string, es: string) => ({ en, es });

export const cardiacNotes: Record<string, ReturnType<typeof note>> = {
  'left-atrium': note('Receives blood returning from the lungs and passes it to the left ventricle.', 'Recibe la sangre que vuelve de los pulmones y la pasa al ventrículo izquierdo.'),
  'right-ventricle': note('Pumps blood into the pulmonary trunk toward the lungs.', 'Bombea sangre al tronco pulmonar en dirección a los pulmones.'),
  'left-ventricle': note('Pumps blood into the aorta for systemic circulation.', 'Bombea sangre a la aorta para la circulación sistémica.'),
  'superior-vena-cava': note('Returns venous blood from the upper body to the right atrium.', 'Devuelve sangre venosa de la parte superior del cuerpo a la aurícula derecha.'),
  'inferior-vena-cava': note('Returns venous blood from below the diaphragm to the right atrium.', 'Devuelve sangre venosa de la región bajo el diafragma a la aurícula derecha.'),
  'pulmonary-veins': note('Carry oxygenated blood from the lungs to the left atrium.', 'Llevan sangre oxigenada desde los pulmones hasta la aurícula izquierda.'),
  'right-coronary': note('Supplies parts of the myocardium with oxygenated blood.', 'Irriga parte del miocardio con sangre oxigenada.'),
  'left-coronary': note('Supplies parts of the myocardium through its branches.', 'Irriga parte del miocardio a través de sus ramas.'),
  'coronary-sinus': note('Collects much of the venous blood from the myocardium and drains into the right atrium.', 'Recoge gran parte de la sangre venosa del miocardio y desemboca en la aurícula derecha.'),
};

const hemisphere = note('Contains cortex and deeper structures involved in sensation, voluntary movement and cognition.', 'Contiene corteza y estructuras profundas que intervienen en la sensibilidad, el movimiento voluntario y la cognición.');
export const neuralNotes: Record<string, ReturnType<typeof note>> = {
  'left-hemisphere': hemisphere, 'right-hemisphere': hemisphere,
  diencephalon: note('Includes the thalamus, which relays signals to the cortex, and the hypothalamus, which regulates homeostasis.', 'Incluye el tálamo, que transmite señales hacia la corteza, y el hipotálamo, que regula la homeostasis.'),
  midbrain: note('Participates in motor control and reflex responses to visual and auditory stimuli.', 'Participa en el control motor y en respuestas reflejas a estímulos visuales y auditivos.'),
  pons: note('Relays signals to the cerebellum and helps regulate breathing.', 'Transmite señales al cerebelo y ayuda a regular la respiración.'),
  medulla: note('Contains centers that help regulate breathing and cardiovascular function.', 'Contiene centros que ayudan a regular la respiración y la función cardiovascular.'),
  ventricles: note('Contain cerebrospinal fluid, which circulates through the ventricular system.', 'Contienen líquido cefalorraquídeo, que circula por el sistema ventricular.'),
};

const ovary = note('Matures and releases oocytes and produces hormones such as estradiol and progesterone.', 'Madura y libera ovocitos y produce hormonas como estradiol y progesterona.');
const tube = note('Helps move the oocyte toward the uterus through ciliary activity and muscular contractions.', 'Ayuda a transportar el ovocito hacia el útero mediante cilios y contracciones musculares.');
export const reproductiveNotes: Record<string, ReturnType<typeof note>> = {
  uterus: note('Its lining supports implantation and its muscular wall contracts during childbirth.', 'Su revestimiento permite la implantación y su pared muscular se contrae durante el parto.'),
  cervix: note('Connects the uterine cavity with the vagina. Its mucus changes across the menstrual cycle.', 'Comunica la cavidad uterina con la vagina. Su moco cambia a lo largo del ciclo menstrual.'),
  vagina: note('Conducts menstrual flow to the exterior and forms part of the birth canal.', 'Conduce el flujo menstrual al exterior y forma parte del canal del parto.'),
  'left-ovary': ovary, 'right-ovary': ovary, 'left-tube': tube, 'right-tube': tube,
  testes: note('Produce sperm and secrete testosterone.', 'Producen espermatozoides y secretan testosterona.'),
  epididymides: note('Allow sperm to mature and store them before ejaculation.', 'Permiten que los espermatozoides maduren y los almacenan antes de la eyaculación.'),
  ducts: note('Carry sperm from the epididymides toward the ejaculatory ducts.', 'Transportan espermatozoides desde los epidídimos hacia los conductos eyaculadores.'),
  seminal: note('Secrete fluid rich in fructose that contributes to semen.', 'Secretan un líquido rico en fructosa que forma parte del semen.'),
  prostate: note('Adds secretions to semen through ducts that open into the urethra.', 'Aporta secreciones al semen mediante conductos que desembocan en la uretra.'),
  penis: note('Contains erectile tissue and carries the urethra, which conducts urine or semen to the exterior.', 'Contiene tejido eréctil y aloja la uretra, que conduce orina o semen al exterior.'),
};

export const muscleNotes: Record<string, ReturnType<typeof note>> = {
  trapezius: note('Moves and stabilizes the scapula, including upward rotation when raising the arm.', 'Mueve y estabiliza la escápula, incluida su rotación superior al elevar el brazo.'),
  deltoid: note('Its middle fibers abduct the arm at the shoulder.', 'Sus fibras medias separan el brazo del tronco en el hombro.'),
  pectoralis: note('Adducts and medially rotates the arm.', 'Aduce y rota medialmente el brazo.'),
  latissimus: note('Extends, adducts and medially rotates the arm.', 'Extiende, aduce y rota medialmente el brazo.'),
  biceps: note('Flexes the elbow and supinates the forearm.', 'Flexiona el codo y supina el antebrazo.'),
  brachialis: note('Flexes the elbow in both pronation and supination.', 'Flexiona el codo tanto en pronación como en supinación.'),
  triceps: note('Extends the elbow.', 'Extiende el codo.'),
  abdominis: note('Flexes the trunk and helps compress the abdominal contents.', 'Flexiona el tronco y ayuda a comprimir el contenido abdominal.'),
  gluteus: note('Extends and laterally rotates the thigh at the hip.', 'Extiende y rota lateralmente el muslo en la cadera.'),
  quadriceps: note('The rectus femoris extends the knee and assists hip flexion.', 'El recto femoral extiende la rodilla y ayuda a flexionar la cadera.'),
  hamstrings: note('The biceps femoris flexes the knee. Its long head also extends the hip.', 'El bíceps femoral flexiona la rodilla. Su cabeza larga también extiende la cadera.'),
  gastrocnemius: note('Plantarflexes the foot and helps flex the knee.', 'Realiza la flexión plantar del pie y ayuda a flexionar la rodilla.'),
  tibialis: note('Dorsiflexes and inverts the foot.', 'Realiza la dorsiflexión e inversión del pie.'),
  scapula: note('Provides muscle attachments and forms the shoulder socket.', 'Da inserción a músculos y forma la cavidad articular del hombro.'),
  humerus: note('Connects the shoulder to the elbow, where it articulates with the radius and ulna.', 'Une el hombro con el codo, donde se articula con el radio y el cúbito.'),
  radius: note('Rotates around the ulna during pronation and supination.', 'Gira alrededor del cúbito durante la pronación y la supinación.'),
  ulna: note('Forms the hinge of the elbow with the humerus.', 'Forma la bisagra del codo con el húmero.'),
};

export const bowelNotes: Record<string, ReturnType<typeof note>> = {
  cecum: note('Receives the contents of the ileum at the start of the large intestine.', 'Recibe el contenido del íleon al inicio del intestino grueso.'),
  appendix: note('Contains lymphoid tissue and communicates with the cecum.', 'Contiene tejido linfoide y se comunica con el ciego.'),
};
