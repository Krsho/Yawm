import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { HeaderBar } from '@/components/HeaderBar';
import { PracticeForm } from '@/components/PracticeForm';
import { Screen } from '@/components/Screen';
import { useTheme } from '@/hooks/use-theme';
import { usePractice, usePracticesStore } from '@/store/practices-store';
import { toFormValues, toPracticeData } from '@/utils/practice-form';

/** Edit Practice (/edit-practice/fajr, ...): the same form as Add, filled with the saved practice. */
export default function EditPracticeModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const practice = usePractice(id);
  const status = usePracticesStore((state) => state.status);
  const updatePractice = usePracticesStore((state) => state.updatePractice);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const header = <HeaderBar title="Edit Practice" icon="close" onPress={close} />;

  // The form reads its starting values only once, so it must wait until the practices
  // have loaded; rendered too early it would start empty and stay empty.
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
    <Screen header={header}>
      <PracticeForm
        initialValues={toFormValues(practice)}
        submitLabel="Save Changes"
        onSubmit={async (values) => {
          await updatePractice(id, toPracticeData(values));
          close();
        }}
        onCancel={close}
      />
    </Screen>
  );
}
