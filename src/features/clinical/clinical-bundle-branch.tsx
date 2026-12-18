import { useState } from 'react';
import { beatMs, bundleBranchPoints, bundleQrs, bundleTerminal } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

type Lead = keyof typeof bundleBranchPoints;

export function BundleBranchTrace({ lead = 'V1', mark }: { lead?: Lead; mark?: typeof bundleQrs }) {
  const es = useStudy().preferences.locale === 'es';
  const shape = lead === 'V1'
    ? (es ? 'dos deflexiones positivas separadas por una negativa' : 'two positive deflections separated by a negative deflection')
    : (es ? 'deflexión positiva seguida de una negativa ancha' : 'positive deflection followed by a wide negative one');
  return <EcgTrace points={bundleBranchPoints[lead]} duration={beatMs} divisions={20} mark={mark}
    label={es ? `Derivación ${lead}, trazado sintético con ${shape}` : `Lead ${lead}, synthetic strip with ${shape}`} />;
}

export function ClinicalBundleBranch() {
  const es = useStudy().preferences.locale === 'es';
  const [lead, setLead] = useState<Lead>('V1');
  const [terminal, setTerminal] = useState(false);
  const duration = bundleQrs.end - bundleQrs.start;
  return <Card>
    <Type variant="heading">{es ? 'Compara V1 y V6' : 'Compare V1 and V6'}</Type>
    <Row title="V1" selected={lead === 'V1'} onPress={() => setLead('V1')} testID="clinical-bundle-v1" />
    <Row title="V6" selected={lead === 'V6'} onPress={() => setLead('V6')} testID="clinical-bundle-v6" />
    <BundleBranchTrace lead={lead} mark={terminal ? bundleTerminal : bundleQrs} />
    <Row title={es ? 'QRS completo' : 'Full QRS'} selected={!terminal}
      onPress={() => setTerminal(false)} testID="clinical-bundle-full" />
    <Row title={es ? 'Porción terminal' : 'Terminal portion'} selected={terminal}
      onPress={() => setTerminal(true)} testID="clinical-bundle-terminal" />
    <Type accessibilityLiveRegion="polite" testID="clinical-bundle-readout">{terminal
      ? (lead === 'V1' ? (es ? 'R′ terminal positiva en V1.' : 'Positive terminal R′ in V1.')
        : (es ? 'Onda S terminal ancha en V6.' : 'Wide terminal S wave in V6.'))
      : (es ? `Duración del QRS · ${duration} ms` : `QRS duration · ${duration} ms`)}</Type>
  </Card>;
}
