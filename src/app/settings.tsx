import { useRouter } from 'expo-router';

import { SettingsScreen } from '@/screens/SettingsScreen';

/** Settings (/settings): opens over the tabs from the Today screen. */
export default function SettingsRoute() {
  const router = useRouter();
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <SettingsScreen onBack={goBack} onManagePractices={() => router.navigate('/practices')} />
  );
}
