import { useLocalSearchParams } from 'expo-router';
import { atlasModels, type AtlasPath } from '@/content/atlas-destinations';

export function useAtlasTarget(path: AtlasPath) {
  const { target, model, mode } = useLocalSearchParams<{ target?: string; model?: string; mode?: string }>();
  const destination = atlasModels.find(item => item.path === path);
  const male = path === '/reproductive' && model === 'male';
  const items = male ? destination?.alternate : destination?.items;
  return { mode, target: items?.find(item => item.id === target)?.id, male };
}
