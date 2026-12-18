import { useState } from 'react';
import { beatMs, inferiorStPoints, inferiorStWindow } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';
import { HeartReference } from './clinical-heart';

type Lead = keyof typeof inferiorStPoints;

export function InferiorStTrace({ lead = 'III', highlighted = false }: { lead?: Lead; highlighted?: boolean }) {
  const es = useStudy().preferences.locale === 'es';
  const direction = lead === 'III'
    ? (es ? 'por encima' : 'above')
    : (es ? 'por debajo' : 'below');
  const label = es ? `Derivación ${lead}. El segmento ST está ${direction} de la línea de base.`
    : `Lead ${lead}. The ST segment is ${direction} the baseline.`;

  return <EcgTrace points={inferiorStPoints[lead]} duration={beatMs} divisions={20}
    mark={highlighted ? inferiorStWindow : undefined} label={label} />;
}

export function ClinicalInferiorSt() {
  const es = useStudy().preferences.locale === 'es';
  const [lead, setLead] = useState<Lead>('III');

  return <Card>
    <Type variant="heading">{es ? 'Compara el ST en III y aVL' : 'Compare ST in III and aVL'}</Type>
    <Row title="III" selected={lead === 'III'} onPress={() => setLead('III')} testID="clinical-inferior-iii" />
    <Row title="aVL" selected={lead === 'aVL'} onPress={() => setLead('aVL')} testID="clinical-inferior-avl" />
    <InferiorStTrace lead={lead} highlighted />
    <Type accessibilityLiveRegion="polite" testID="clinical-inferior-st-readout">{lead === 'III'
      ? (es ? 'El ST se eleva en III.' : 'ST is elevated in III.')
      : (es ? 'El ST desciende en aVL.' : 'ST is depressed in aVL.')}</Type>
    <Type variant="small" tone="muted">{es ? 'Derivaciones sintéticas del mismo latido.' : 'Synthetic leads from the same beat.'}</Type>
  </Card>;
}

export function ClinicalCoronaries() {
  const es = useStudy().preferences.locale === 'es';
  const [right, setRight] = useState(false);

  return <Card>
    <Type variant="heading">{es ? 'Compara las arterias coronarias' : 'Compare the coronary arteries'}</Type>
    <Type variant="small" tone="muted">{es
      ? 'El modelo muestra vasos de referencia. El informe coronario del caso describe la dominancia.'
      : 'The model shows reference vessels. The fictional coronary report describes dominance.'}</Type>
    <Row title={es ? 'Coronaria izquierda' : 'Left coronary artery'} selected={!right}
      onPress={() => setRight(false)} testID="clinical-inferior-left-coronary" />
    <Row title={es ? 'Coronaria derecha' : 'Right coronary artery'} selected={right}
      onPress={() => setRight(true)} testID="clinical-inferior-right-coronary" />
    <HeartReference target={right ? 'right-coronary' : 'left-coronary'} />
    <Type accessibilityLiveRegion="polite" testID="clinical-inferior-coronary-readout">{right
      ? (es ? 'La coronaria derecha recorre el surco auriculoventricular derecho.' : 'The right coronary artery follows the right atrioventricular groove.')
      : (es ? 'La coronaria izquierda da origen a la descendente anterior y la circunfleja.' : 'The left coronary artery gives rise to the anterior descending and circumflex arteries.')}</Type>
  </Card>;
}
