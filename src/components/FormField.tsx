import { ReactNode, Ref } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputInstance,
  TextInputProps,
  View,
} from 'react-native';

import { fontSize, radius, spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';

type FieldProps = {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
};

/** A label, any input below it, and an error message under the input. */
export function Field({ label, required, error, children }: FieldProps) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>
        {label}
        {required && <Text style={{ color: theme.accent }}> *</Text>}
      </Text>
      {children}
      {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : null}
    </View>
  );
}

type FormFieldProps = TextInputProps & {
  label: string;
  required?: boolean;
  error?: string;
  // In React 19 a component receives ref as a normal prop and can pass it on.
  ref?: Ref<TextInputInstance>;
};

/** A labelled TextInput with its error message. Accepts every normal TextInput prop. */
export function FormField({ label, required, error, ref, style, multiline, ...inputProps }: FormFieldProps) {
  const theme = useTheme();

  return (
    <Field label={label} required={required} error={error}>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={theme.textFaint}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          styles.input,
          multiline && styles.multiline,
          {
            color: theme.text,
            backgroundColor: theme.background,
            borderColor: error ? theme.danger : theme.border,
          },
          style,
        ]}
        {...inputProps}
      />
    </Field>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  label: {
    fontSize: fontSize.small,
    fontWeight: '600',
  },
  input: {
    minHeight: 46,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    fontSize: fontSize.body,
  },
  multiline: {
    minHeight: 90,
    paddingTop: spacing.md,
  },
  error: {
    fontSize: fontSize.small,
  },
});
