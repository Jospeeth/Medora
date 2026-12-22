import { useState } from 'react';
import { heartLesson } from '@/content/lessons';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Card, Type } from '@/shared/ui';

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
    <HeartViewer initiallyIsolated target={selected.id}
      structures={atria.map(item => ({ id: item.id, ...item.name, description: item.detail }))}
      onSelect={id => { const item = atria.find(value => value.id === id); if (item) setSelected(item); }} />
    <Type variant="small" tone="muted">{heartLesson.attribution}</Type>
    <Type testID="clinical-atrium-description">{selected.detail[locale]}</Type>
  </Card>;
}
