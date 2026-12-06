import { useLocalSearchParams, useRouter } from 'expo-router';

import { EmptyState } from '@/components/EmptyState';
import { HeaderBar } from '@/components/HeaderBar';
import { PracticeForm } from '@/components/PracticeForm';
import { Screen } from '@/components/Screen';
import { getPractice, updatePractice } from '@/data/api';
import { toFormValues, toPracticeData } from '@/utils/practice-form';

/** Edit Practice (/edit-practice/fajr, ...): the same form as Add, filled with the saved practice. */
export default function EditPracticeModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const practice = getPractice(id);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const header = <HeaderBar title="Edit Practice" icon="close" onPress={close} />;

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
