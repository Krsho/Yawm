import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { HeaderBar } from '@/components/HeaderBar';
import { Screen } from '@/components/Screen';
import { useTheme } from '@/hooks/use-theme';
import { PracticeDetailsScreen } from '@/screens/PracticeDetailsScreen';
import { usePractice, usePracticesStore } from '@/store/practices-store';

/** Dynamic route: /practice/fajr, /practice/maghrib, ... shows the details of that practice. */
export default function PracticeRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  // From the store: after the Edit modal saves, this screen re-renders by itself.
  const practice = usePractice(id);
  const status = usePracticesStore((state) => state.status);

  // When the screen was opened directly from its address there is nothing to go back to,
  // so go to the home screen instead.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const header = <HeaderBar title="Practice Details" onPress={goBack} />;

  // Opened from a link, the practices may still be loading: wait before saying "not found".
  if (status !== 'ready') {
    return (
      <Screen header={header}>
        <ActivityIndicator size="large" color={theme.primary} />
      </Screen>
    );
  }

  if (!practice) {
    return (
      <Screen header={header}>
        <EmptyState title="Practice not found" message={`There is no practice with the id "${id}".`} />
      </Screen>
    );
  }

  return (
    <PracticeDetailsScreen
      practice={practice}
      onBack={goBack}
      onEdit={() => router.push(`/edit-practice/${practice.id}`)}
    />
  );
}
