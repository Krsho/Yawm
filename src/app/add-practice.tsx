import { useRouter } from 'expo-router';

import { HeaderBar } from '@/components/HeaderBar';
import { PracticeForm } from '@/components/PracticeForm';
import { Screen } from '@/components/Screen';
import { savePractice } from '@/data/api';
import { emptyPracticeForm, toPracticeData } from '@/utils/practice-form';

/** Add Practice (/add-practice): a modal over the tabs (see the root layout). */
export default function AddPracticeModal() {
  const router = useRouter();
  // Opened directly from its address, there is nothing underneath to go back to.
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen header={<HeaderBar title="Add Practice" icon="close" onPress={close} />}>
      <PracticeForm
        initialValues={emptyPracticeForm}
        submitLabel="Save Practice"
        onSubmit={async (values) => {
          await savePractice(toPracticeData(values));
          close();
        }}
        onCancel={close}
      />
    </Screen>
  );
}
