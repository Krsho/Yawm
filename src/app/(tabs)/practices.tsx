import { useRouter } from 'expo-router';

import { PracticesScreen } from '@/screens/PracticesScreen';

/** Practices tab (/practices): the list of all practices. */
export default function PracticesTab() {
  const router = useRouter();

  return (
    <PracticesScreen
      onOpenPractice={(id) => router.push(`/practice/${id}`)}
      onAddPractice={() => router.push('/add-practice')}
    />
  );
}
