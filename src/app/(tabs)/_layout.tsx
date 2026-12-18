import { Redirect } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useStudy } from '@/core/study-store';

export default function TabsLayout() {
  const { ready, onboarded, colors, t } = useStudy();
  if (!ready) return null;
  if (!onboarded) return <Redirect href="/onboarding" />;
  return <NativeTabs tintColor={colors.primary}>
    <NativeTabs.Trigger name="today" testID="tab-today">
      <NativeTabs.Trigger.Label>{t.today}</NativeTabs.Trigger.Label>
      <NativeTabs.Trigger.Icon sf={{ default: 'sun.max', selected: 'sun.max.fill' }} />
    </NativeTabs.Trigger>
    <NativeTabs.Trigger name="learn" testID="tab-learn">
      <NativeTabs.Trigger.Label>{t.learn}</NativeTabs.Trigger.Label>
      <NativeTabs.Trigger.Icon sf={{ default: 'book', selected: 'book.fill' }} />
    </NativeTabs.Trigger>
    <NativeTabs.Trigger name="explore" testID="tab-explore">
      <NativeTabs.Trigger.Label>{t.explore}</NativeTabs.Trigger.Label>
      <NativeTabs.Trigger.Icon sf={{ default: 'safari', selected: 'safari.fill' }} />
    </NativeTabs.Trigger>
    <NativeTabs.Trigger name="practice" testID="tab-practice">
      <NativeTabs.Trigger.Label>{t.practice}</NativeTabs.Trigger.Label>
      <NativeTabs.Trigger.Icon sf={{ default: 'bolt.circle', selected: 'bolt.circle.fill' }} />
    </NativeTabs.Trigger>
    <NativeTabs.Trigger name="profile" testID="tab-profile">
      <NativeTabs.Trigger.Label>{t.profile}</NativeTabs.Trigger.Label>
      <NativeTabs.Trigger.Icon sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }} />
    </NativeTabs.Trigger>
  </NativeTabs>;
}
