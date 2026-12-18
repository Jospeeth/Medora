import { useState } from 'react';
import { hipBone, pubicSymphysis, structures } from '@/content/skeleton';
import { useStudy } from '@/core/study-store';
import { SkeletonPlate } from '@/features/study/skeleton-plate';
import { Card, Row, Type } from '@/shared/ui';

const femur = structures.filter(structure => structure.id === 'femur');
const landmarks = [hipBone, ...femur];
const ringLandmarks = [hipBone, pubicSymphysis];
const reviewMarkers = { 'femur': femur, 'hip-bone': [hipBone], 'pubic-symphysis': [pubicSymphysis] };
type Landmark = (typeof landmarks)[number];

export function HipPlate({ onSelect, selected, target = 'femur', pelvicRing = false }: {
  onSelect?: (landmark: Landmark) => void; selected?: string; target?: keyof typeof reviewMarkers; pelvicRing?: boolean;
}) {
  const es = useStudy().preferences.locale === 'es';
  return <SkeletonPlate onSelect={onSelect} selected={selected}
    region={{ left: 23, top: 36, width: 46, height: 30, markers: onSelect ? (pelvicRing ? ringLandmarks : landmarks) : reviewMarkers[target],
      label: es ? 'Vista anterior de pelvis y fémures proximales' : 'Anterior view of the pelvis and proximal femora' }} />;
}

export function ClinicalHip({ pelvicRing = false }: { pelvicRing?: boolean }) {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const [selected, setSelected] = useState(hipBone);
  const es = locale === 'es';

  return <Card>
    <Type variant="heading">{es ? (pelvicRing ? 'Explora el anillo pélvico' : 'Explora la cadera') : (pelvicRing ? 'Explore the pelvic ring' : 'Explore the hip')}</Type>
    <HipPlate onSelect={setSelected} selected={selected.id} pelvicRing={pelvicRing} />
    {(pelvicRing ? ringLandmarks : landmarks).map(landmark => <Row key={landmark.id} title={landmark.copy[locale].name}
      selected={selected.id === landmark.id} onPress={() => setSelected(landmark)}
      testID={`clinical-hip-${landmark.id}`} />)}
    <Type testID="clinical-hip-description">{selected.copy[locale].advanced}</Type>
  </Card>;
}
