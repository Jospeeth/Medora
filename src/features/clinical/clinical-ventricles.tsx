import { useState } from 'react';
import { useStudy } from '@/core/study-store';
import { Card, Row, Type } from '@/shared/ui';
import { HeartReference } from './clinical-heart';

export function ClinicalVentricles({ tamponade = false }: { tamponade?: boolean }) {
  const es = useStudy().preferences.locale === 'es';
  const [right, setRight] = useState(false);
  return <Card>
    <Type variant="heading">{es ? 'Compara los ventrículos' : 'Compare the ventricles'}</Type>
    <Type variant="small" tone="muted">{tamponade
      ? (es ? 'El modelo aísla las cavidades de referencia. El informe ecocardiográfico describe la compresión.'
        : 'The model isolates reference cavities. The echocardiogram report describes compression.')
      : es
      ? 'El modelo aísla las cavidades de referencia. El trazado muestra la secuencia eléctrica.'
      : 'The model isolates the reference cavities. The ECG shows the electrical sequence.'}</Type>
    <Row title={es ? 'Ventrículo izquierdo' : 'Left ventricle'} selected={!right}
      onPress={() => setRight(false)} testID="clinical-bundle-left" />
    <Row title={es ? 'Ventrículo derecho' : 'Right ventricle'} selected={right}
      onPress={() => setRight(true)} testID="clinical-bundle-right" />
    <HeartReference target={right ? 'right-ventricle' : 'left-ventricle'} isolated />
    <Type accessibilityLiveRegion="polite" testID="clinical-bundle-chamber">{right
      ? (es ? 'El ventrículo derecho conduce la sangre hacia el tronco pulmonar.' : 'The right ventricle sends blood into the pulmonary trunk.')
      : (es ? 'El ventrículo izquierdo conduce la sangre hacia la aorta.' : 'The left ventricle sends blood into the aorta.')}</Type>
  </Card>;
}
