import { useState } from 'react';
import { heartLesson } from '@/content/lessons';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Card, Row, Type } from '@/shared/ui';

const vessels = heartLesson.structures.filter(structure => structure.id === 'aorta' || structure.id === 'pulmonary-trunk');

export function HeartReference({ target, isolated = false }: { target: string; isolated?: boolean }) {
  return <>
    <HeartViewer compact initiallyIsolated={isolated} target={target} />
    <Type variant="small" tone="muted">{heartLesson.attribution}</Type>
  </>;
}

export function ClinicalHeart({ context = 'duct' }: { context?: 'duct' | 'arch' | 'pulmonary' }) {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const [selected, setSelected] = useState(vessels[0]);

  return <Card>
    <Type variant="heading">{locale === 'es' ? 'Orienta los grandes vasos' : 'Locate the great vessels'}</Type>
    <Type tone="muted" variant="small">{context === 'pulmonary'
      ? (locale === 'es' ? 'Modelo de referencia con vasos recortados. El defecto de llenado se describe en la angiotomografía.'
        : 'Reference model with shortened vessels. The CT angiogram describes the filling defect.')
      : context === 'arch'
      ? (locale === 'es' ? 'Modelo de referencia con vasos recortados. La angiotomografía describe el estrechamiento.'
        : 'Reference model with shortened vessels. The CT angiogram describes the narrowing.')
      : locale === 'es'
      ? 'Modelo anatómico de referencia con vasos recortados. El conducto del caso se describe en el Doppler.'
      : 'Anatomical reference model with shortened vessels. The case channel is described in the Doppler findings.'}</Type>
    {vessels.map(vessel => <Row key={vessel.id} title={vessel.copy[locale].name} selected={selected.id === vessel.id}
      onPress={() => setSelected(vessel)} testID={`clinical-vessel-${vessel.id}`} />)}
    <HeartReference target={selected.id} />
    <Type testID="clinical-vessel-description">{selected.copy[locale].simple}</Type>
  </Card>;
}
