import { useRouter } from 'expo-router';

import { AddPracticeScreen } from '@/screens/AddPracticeScreen';

/** Add Practice (/add-practice): opens as a modal over the tabs (see the root layout). */
export default function AddPracticeModal() {
  const router = useRouter();
  // Opened directly from its address, there is nothing underneath to go back to.
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return <AddPracticeScreen onClose={close} />;
}
