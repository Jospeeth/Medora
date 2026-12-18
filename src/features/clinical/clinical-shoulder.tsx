import { useState } from 'react';
import { shoulderBones } from '@/content/skeleton';
import { useStudy } from '@/core/study-store';
import { SkeletonPlate } from '@/features/study/skeleton-plate';
import { Card, Row, Type } from '@/shared/ui';

type Bone = (typeof shoulderBones)[number];
const humerus = shoulderBones.filter(bone => bone.id === 'proximal-humerus');

export function ShoulderPlate({ onSelect, selected }: { onSelect?: (bone: Bone) => void; selected?: string }) {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  return <SkeletonPlate onSelect={onSelect} selected={selected}
    region={{ left: 46, top: 15, width: 33, height: 19, markers: onSelect ? shoulderBones : humerus,
      label: es ? 'Vista anterior del hombro con marcadores anatómicos' : 'Anterior shoulder view with anatomical markers' }} />;
}

export function ClinicalShoulder() {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const [selected, setSelected] = useState(shoulderBones[0]);

  return <Card>
    <Type variant="heading">{locale === 'es' ? 'Explora los huesos del hombro' : 'Explore the shoulder bones'}</Type>
    <ShoulderPlate onSelect={setSelected} selected={selected.id} />
    {shoulderBones.map(bone => <Row key={bone.id} title={bone.copy[locale].name}
      selected={selected.id === bone.id} onPress={() => setSelected(bone)} testID={`clinical-shoulder-${bone.id}`} />)}
    <Type testID="clinical-shoulder-description">{selected.copy[locale].simple}</Type>
  </Card>;
}
