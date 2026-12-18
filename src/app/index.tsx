import { Redirect } from 'expo-router';
import { useStudy } from '@/core/study-store';

export default function Index() {
  const { ready, onboarded } = useStudy();
  if (!ready) return null;
  return <Redirect href={onboarded ? '/today' : '/onboarding'} />;
}
