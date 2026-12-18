import { useState } from 'react';
import { heartLesson } from '@/content/lessons';
import { structures, thoraxRib } from '@/content/skeleton';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { SkeletonPlate } from '@/features/study/skeleton-plate';
import { Card, Row, Type } from '@/shared/ui';

const chestBones = [...structures.filter(structure => structure.id === 'sternum'), thoraxRib];
const ventricles = [
  { id: 'right-ventricle', name: { es: 'Ventrículo derecho', en: 'Right ventricle' },
    position: { es: 'Forma gran parte de la superficie anterior del corazón.', en: 'Forms much of the anterior surface of the heart.' } },
  { id: 'left-ventricle', name: { es: 'Ventrículo izquierdo', en: 'Left ventricle' },
    position: { es: 'Se extiende hacia la izquierda y forma el ápex.', en: 'Extends toward the left and forms the apex.' } }
] as const;

type ThoracicBone = (typeof chestBones)[number];

export function ThoracicReference({ onSelect, selected }: {
  onSelect?: (bone: ThoracicBone) => void; selected?: string;
}) {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  return <SkeletonPlate onSelect={onSelect} selected={selected}
    region={{ left: 23, top: 16, width: 47, height: 21, markers: onSelect ? chestBones : [thoraxRib],
      label: es ? 'Vista anterior del esternón y las costillas' : 'Anterior view of the sternum and ribs' }} />;
}

export function ClinicalThoracicBones() {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState(chestBones[0]);
  return <Card>
    <Type variant="heading">{es ? 'Explora la caja torácica' : 'Explore the rib cage'}</Type>
    <ThoracicReference onSelect={setSelected} selected={selected.id} />
    {chestBones.map(bone => <Row key={bone.id} title={bone.copy[locale].name} selected={bone.id === selected.id}
      onPress={() => setSelected(bone)} testID={`clinical-thorax-${bone.id}`} />)}
    <Type testID="clinical-thorax-bone-description">{selected.copy[locale].simple}</Type>
  </Card>;
}

export function ClinicalRetrosternalHeart() {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState<(typeof ventricles)[number]>(ventricles[0]);
  return <Card>
    <Type variant="heading">{es ? 'Compara los ventrículos' : 'Compare the ventricles'}</Type>
    <Type variant="small" tone="muted">{es
      ? 'Explora la cavidad aislada. Puedes volver al corazón completo para orientarla.'
      : 'Explore the isolated cavity. Switch to the whole heart to orient it.'}</Type>
    {ventricles.map(chamber => <Row key={chamber.id} title={chamber.name[locale]} selected={chamber.id === selected.id}
      onPress={() => setSelected(chamber)} testID={`clinical-thorax-${chamber.id}`} />)}
    <HeartViewer compact initiallyIsolated target={selected.id} />
    <Type testID="clinical-thorax-heart-description">{selected.position[locale]}</Type>
    <Type variant="small" tone="muted">{heartLesson.attribution}</Type>
  </Card>;
}
