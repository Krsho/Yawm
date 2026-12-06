import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInputInstance, View } from 'react-native';

import { fontSize, spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';
import { PracticeCategory, PracticeType, TrackingType } from '../types';
import {
  DESCRIPTION_MAX,
  NAME_MAX,
  PracticeFormValues,
  validatePractice,
} from '../utils/practice-form';
import { Button } from './Button';
import { Card } from './Card';
import { FilterChip } from './FilterChip';
import { Field, FormField } from './FormField';

const CATEGORIES: { value: PracticeCategory; label: string }[] = [
  { value: 'prayer', label: 'Prayer' },
  { value: 'adhkar', label: 'Adhkar' },
  { value: 'quran', label: 'Qurʾan' },
  { value: 'dua', label: 'Duʿa' },
];

const TYPES: { value: PracticeType; label: string }[] = [
  { value: 'obligatory', label: 'Obligatory' },
  { value: 'voluntary', label: 'Voluntary' },
];

const TRACKING: { value: TrackingType; label: string }[] = [
  { value: 'checkbox', label: 'Done / not done' },
  { value: 'count', label: 'Count' },
];

type PracticeFormProps = {
  /** Read only on the first render: an empty form, or a saved practice for editing. */
  initialValues: PracticeFormValues;
  submitLabel: string;
  /** Saves the values; the screen closes itself afterwards. Throws if saving failed. */
  onSubmit: (values: PracticeFormValues) => Promise<void>;
  onCancel: () => void;
};

/** One form for creating and editing a practice. */
export function PracticeForm({ initialValues, submitLabel, onSubmit, onCancel }: PracticeFormProps) {
  const theme = useTheme();
  const [values, setValues] = useState(initialValues);
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const targetRef = useRef<TextInputInstance>(null);
  const descriptionRef = useRef<TextInputInstance>(null);

  // Errors are calculated from the values on every render, never stored in state.
  // They are shown only after the first press of Save, then update while the user fixes them.
  const errors = validatePractice(values);
  const visibleErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  /** Changes one field. K makes TypeScript check that the value fits that field. */
  function set<K extends keyof PracticeFormValues>(key: K, value: PracticeFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function submit() {
    setShowErrors(true);
    if (!isValid || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      await onSubmit(values);
    } catch {
      // Keep everything the user typed, so they can try again.
      setSaveError('Could not save the practice. Try again.');
      setSaving(false);
    }
  }

  return (
    <>
      <Card style={styles.form}>
        <FormField
          label="Practice Name"
          required
          value={values.name}
          onChangeText={(text) => set('name', text)}
          error={visibleErrors.name}
          placeholder="e.g. Sunnah of Dhuhr"
          autoCapitalize="words"
          maxLength={NAME_MAX}
          returnKeyType="next"
          submitBehavior="submit" // keeps the keyboard open for the next field
          onSubmitEditing={() =>
            (values.tracking === 'count' ? targetRef : descriptionRef).current?.focus()
          }
        />

        <Field label="Category" required error={visibleErrors.category}>
          <View style={styles.chips}>
            {CATEGORIES.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                selected={values.category === option.value}
                onPress={() => set('category', option.value)}
              />
            ))}
          </View>
        </Field>

        <Field label="Type" required error={visibleErrors.type}>
          <View style={styles.chips}>
            {TYPES.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                selected={values.type === option.value}
                onPress={() => set('type', option.value)}
              />
            ))}
          </View>
        </Field>

        <Field label="Tracking Type" required>
          <View style={styles.chips}>
            {TRACKING.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                selected={values.tracking === option.value}
                onPress={() => set('tracking', option.value)}
              />
            ))}
          </View>
        </Field>

        {/* The target is asked only for practices that are counted. */}
        {values.tracking === 'count' && (
          <FormField
            ref={targetRef}
            label="Target"
            required
            value={values.target}
            onChangeText={(text) => set('target', text)}
            error={visibleErrors.target}
            placeholder="e.g. 33"
            keyboardType="number-pad"
            maxLength={5}
          />
        )}

        <FormField
          ref={descriptionRef}
          label="Description (optional)"
          value={values.description}
          onChangeText={(text) => set('description', text)}
          error={visibleErrors.description}
          placeholder="Add a short description…"
          multiline
          maxLength={DESCRIPTION_MAX}
        />
      </Card>

      {saveError ? <Text style={[styles.saveError, { color: theme.danger }]}>{saveError}</Text> : null}

      <View style={styles.actions}>
        <Button label="Cancel" variant="outline" onPress={onCancel} disabled={saving} />
        <Button label={saving ? 'Saving…' : submitLabel} onPress={submit} disabled={saving} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
  chips: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  saveError: {
    fontSize: fontSize.small,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
