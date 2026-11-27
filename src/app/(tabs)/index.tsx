import { useRouter } from 'expo-router';

import { TodayScreen } from '@/screens/TodayScreen';

/** Today tab (/): the first screen of the app. */
export default function TodayTab() {
  const router = useRouter();

  return (
    <TodayScreen
      onOpenSettings={() => router.push('/settings')}
      onOpenPractice={(id) => router.push(`/practice/${id}`)}
      onViewAllPractices={() => router.navigate('/practices')}
      onOpenKnowledge={() => router.navigate('/knowledge')}
    />
  );
}
