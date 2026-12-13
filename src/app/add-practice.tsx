import { useRouter } from 'expo-router';

import { HeaderBar } from '@/components/HeaderBar';
import { PracticeForm } from '@/components/PracticeForm';
import { Screen } from '@/components/Screen';
import { usePracticesStore } from '@/store/practices-store';
import { emptyPracticeForm, toPracticeData } from '@/utils/practice-form';

/** Add Practice (/add-practice): a modal over the tabs (see the root layout). */
export default function AddPracticeModal() {
  const router = useRouter();
  const addPractice = usePracticesStore((state) => state.addPractice);
  // Opened directly from its address, there is nothing underneath to go back to.
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen header={<HeaderBar title="Add Practice" icon="close" onPress={close} />}>
      <PracticeForm
        initialValues={emptyPracticeForm}
        submitLabel="Save Practice"
        onSubmit={async (values) => {
          // The store saves it and adds it to the list every screen reads.
          await addPractice(toPracticeData(values));
          close();
        }}
        onCancel={close}
      />
    </Screen>
  );
}
