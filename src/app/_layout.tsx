import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { useTheme } from '@/hooks/use-theme';
import { usePracticesStore } from '@/store/practices-store';

/**
 * Root layout. The navigators form this tree:
 *
 * Root Stack              src/app/_layout.tsx
 *   (tabs) Tabs           src/app/(tabs)/_layout.tsx
 *     index               Today (/)
 *     practices           Practices
 *     knowledge           Knowledge
 *     history             History
 *   practice/[id]         Practice details, over the tabs
 *   settings              Settings, over the tabs
 *   add-practice          Add Practice (modal)
 *   edit-practice/[id]    Edit Practice (modal), the same form filled in
 *
 * The screens draw their own headers, so the Stack header is hidden.
 */
export default function RootLayout() {
  const theme = useTheme();
  const load = usePracticesStore((state) => state.load);

  // Load the practices once, when the app starts. Actions never change, so this runs once.
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          // Background behind the screens, so no white flash appears during the slide in dark mode.
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        {/* A modal slides up from the bottom and covers the tab bar. */}
        <Stack.Screen name="add-practice" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-practice/[id]" options={{ presentation: 'modal' }} />
      </Stack>
    </>
  );
}
