import { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';

interface ScreenProps {
  children: ReactNode;
  /** Content pinned above the scrolling area, e.g. a back-button header. */
  header?: ReactNode;
}

/** Page wrapper: keeps content inside the safe area, makes it scrollable and keeps fields above the keyboard. */
export function Screen({ children, header }: ScreenProps) {
  const theme = useTheme();

  return (
    // While the keyboard is open, KeyboardAvoidingView adds space at the bottom, so the
    // ScrollView gets shorter and the field being typed in can scroll above the keyboard.
    <KeyboardAvoidingView behavior="padding" style={styles.fill}>
      <SafeAreaView
        style={[styles.fill, { backgroundColor: theme.background }]}
        edges={['top', 'left', 'right']}
      >
        {header}
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          // A tap on a button works even while the keyboard is open (no double tap on Save).
          keyboardShouldPersistTaps="handled"
          // Scrolling the screen closes the keyboard.
          keyboardDismissMode="on-drag"
        >
          <View style={styles.inner}>{children}</View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  inner: {
    gap: spacing.xl,
    // Full width on phones; on tablets and wide windows the content stays readable and centred.
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
});
