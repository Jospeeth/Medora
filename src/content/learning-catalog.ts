import { parseLesson } from '../features/learning/engine';
import { heartLesson } from './lessons';
import { structures } from './skeleton';

// Keep the pending-review JSON behind a development-only dependency.
const pilots: unknown[] = __DEV__ ? require('./learning-pilots.json') : [];
const phase6A: unknown[] = __DEV__ ? require('./learning-phase-6a.json') : [];
export const learningPilots = [...phase6A, ...pilots].map(parseLesson);
if (new Set(learningPilots.map(lesson => lesson.id)).size !== learningPilots.length) {
  throw new Error('Duplicate pilot lesson ID');
}

const heartTargets = new Set(heartLesson.structures.map(structure => structure.id));
const bones = new Set(structures.map(bone => bone.id));
for (const lesson of learningPilots) {
  for (const activity of lesson.activities) {
    if (activity.kind === 'anatomy' && !heartTargets.has(activity.target)) {
      throw new Error(`Unknown heart target in ${lesson.id}/${activity.id}`);
    }
    if (activity.kind === 'hotspot' && activity.markers.some(marker => !bones.has(marker.id))) {
      throw new Error(`Unknown skeleton marker in ${lesson.id}/${activity.id}`);
    }
  }
}
