import { ClinicalCoronaries, ClinicalInferiorSt } from './clinical-inferior-st';
import { ClinicalPelvicOutput } from './clinical-pelvic-output';
import { ClinicalTamponadeFilling } from './clinical-tamponade-filling';
import { ClinicalCalciumQt } from './clinical-calcium-qt';
import { ClinicalBundleBranch } from './clinical-bundle-branch';
import { ClinicalVentricles } from './clinical-ventricles';
import { ClinicalThyroidOutput } from './clinical-thyroid-output';
import { ClinicalPeakedT } from './clinical-peaked-t';
import type { ClinicalInteractive } from '@/content/clinical-case';
import { ClinicalAtria } from './clinical-atria';
import { ClinicalAvOutput, ClinicalAvRatio } from './clinical-av-ratio';
import { ClinicalCycle } from './clinical-cycle';
import { ClinicalEcg } from './clinical-ecg';
import { ClinicalEjection } from './clinical-ejection';
import { ClinicalHeart } from './clinical-heart';
import { ClinicalHip } from './clinical-hip';
import { ClinicalMolecules } from './clinical-molecules';
import { ClinicalPr } from './clinical-pr';
import { ClinicalShoulder } from './clinical-shoulder';
import { ClinicalRateCycle, ClinicalSinusEcg } from './clinical-rate';
import { ClinicalRetrosternalHeart, ClinicalThoracicBones } from './clinical-thorax';

export function ClinicalEvidence({ interactive }: { interactive?: ClinicalInteractive }) {
  switch (interactive) {
    case 'irregular-rhythm': return <ClinicalEcg />;
    case 'outflow-obstruction': return <ClinicalCycle />;
    case 'phe-tyr': return <ClinicalMolecules />;
    case 'branched-chain-amino-acids': return <ClinicalMolecules comparison="branched" />;
    case 'great-vessels-3d': return <ClinicalHeart />;
    case 'aortic-arch-reference': return <ClinicalHeart context="arch" />;
    case 'hip-osteology': return <ClinicalHip />;
    case 'fast-sinus-ecg': return <ClinicalSinusEcg />;
    case 'rate-and-diastole': return <ClinicalRateCycle />;
    case 'thorax-osteology': return <ClinicalThoracicBones />;
    case 'retrosternal-heart': return <ClinicalRetrosternalHeart />;
    case 'long-pr-ecg': return <ClinicalPr />;
    case 'ventricular-ejection': return <ClinicalEjection />;
    case 'atrial-chambers': return <ClinicalAtria />;
    case 'shoulder-osteology': return <ClinicalShoulder />;
    case 'av-ratio-ecg': return <ClinicalAvRatio />;
    case 'renal-amino-acids': return <ClinicalMolecules comparison="renal" />;
    case 'peaked-t-ecg': return <ClinicalPeakedT />;
    case 'collagen-amino-acids': return <ClinicalMolecules comparison="collagen" />;
    case 'sulfur-amino-acids': return <ClinicalMolecules comparison="sulfur" />;
    case 'pulmonary-route-3d': return <ClinicalHeart context="pulmonary" />;
    case 'thyroid-output': return <ClinicalThyroidOutput />;
    case 'inferior-st-ecg': return <ClinicalInferiorSt />;
    case 'inferior-coronaries-3d': return <ClinicalCoronaries />;
    case 'pelvic-ring-osteology': return <ClinicalHip pelvicRing />;
    case 'pelvic-output-cycle': return <ClinicalPelvicOutput />;
    case 'tamponade-filling': return <ClinicalTamponadeFilling />;
    case 'tamponade-ventricles': return <ClinicalVentricles tamponade />;
    case 'calcium-qt-ecg': return <ClinicalCalciumQt />;
    case 'bundle-branch-ecg': return <ClinicalBundleBranch />;
    case 'ventricular-cavities-3d': return <ClinicalVentricles />;
    case 'av-output': return <ClinicalAvOutput />;
    default: return null;
  }
}
