export const impulsePhases = [
  { id: 'rest', es: ['Reposo', 'La membrana está polarizada. En este ejemplo su potencial de reposo es de −70 mV.'],
    en: ['Rest', 'The membrane is polarized. In this example its resting potential is −70 mV.'] },
  { id: 'depolarization', es: ['Despolarización', 'Al alcanzarse el umbral, se abren canales de sodio dependientes del voltaje. La entrada de sodio eleva el potencial de membrana.'],
    en: ['Depolarization', 'At threshold, voltage-gated sodium channels open. Sodium entry raises the membrane potential.'] },
  { id: 'recovery', es: ['Repolarización y recuperación', 'Los canales de sodio se inactivan y la salida de potasio repolariza la membrana. El potencial puede caer brevemente por debajo del reposo.'],
    en: ['Repolarization and recovery', 'Sodium channels inactivate and potassium efflux repolarizes the membrane. The potential can briefly fall below rest.'] },
  { id: 'conduction', es: ['Conducción por el axón', 'Las corrientes locales despolarizan el siguiente tramo del axón. Con mielina, el potencial de acción se regenera en los nodos de Ranvier.'],
    en: ['Axonal conduction', 'Local currents depolarize the next part of the axon. With myelin, the action potential regenerates at the nodes of Ranvier.'] },
  { id: 'synapse', es: ['Sinapsis química', 'Al llegar el impulso a la terminal, entra calcio y se libera neurotransmisor. Este cruza la hendidura y se une a receptores de la célula receptora.'],
    en: ['Chemical synapse', 'When the impulse reaches the terminal, calcium enters and triggers neurotransmitter release. The transmitter crosses the cleft and binds to receptors on the receiving cell.'] }
] as const;
