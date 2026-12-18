import { useState } from 'react';
import { heartLesson } from '@/content/lessons';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Card, Row, Type } from '@/shared/ui';

const atria = [
  { id: 'left-atrium', name: { es: 'Aurícula izquierda', en: 'Left atrium' },
    detail: { es: 'Recibe la sangre de las venas pulmonares.', en: 'Receives blood from the pulmonary veins.' } },
  { id: 'right-atrium', name: { es: 'Aurícula derecha', en: 'Right atrium' },
    detail: { es: 'Recibe la sangre de las venas cavas y la envía hacia la tricúspide.', en: 'Receives blood from the venae cavae and sends it toward the tricuspid valve.' } }
] as const;

export function AtrialHeartReference({ target }: { target: (typeof atria)[number]['id'] }) {
  return <>
    <HeartViewer compact initiallyIsolated target={target} />
    <Type variant="small" tone="muted">{heartLesson.attribution}</Type>
  </>;
}

export function ClinicalAtria() {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState<(typeof atria)[number]>(atria[0]);

  return <Card>
    <Type variant="heading">{es ? 'Compara las aurículas' : 'Compare the atria'}</Type>
    <Type variant="small" tone="muted">{es
      ? 'El modelo muestra la anatomía de referencia. El defecto se describe en el informe Doppler.'
      : 'The model shows reference anatomy. The defect is described in the Doppler report.'}</Type>
    {atria.map(chamber => <Row key={chamber.id} title={chamber.name[locale]} selected={chamber.id === selected.id}
      onPress={() => setSelected(chamber)} testID={`clinical-atrium-${chamber.id}`} />)}
    <AtrialHeartReference target={selected.id} />
    <Type testID="clinical-atrium-description">{selected.detail[locale]}</Type>
  </Card>;
}
