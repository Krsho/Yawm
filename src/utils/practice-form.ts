import { Practice, PracticeCategory, PracticeType, TrackingType } from '../types';

/** What the form holds while the user types. Text fields stay strings until saving. */
export type PracticeFormValues = {
  name: string;
  category: PracticeCategory | null;
  type: PracticeType | null;
  tracking: TrackingType;
  target: string; // a number only after saving, and only for "count" tracking
  description: string;
};

/** A message for any field that has a problem. */
export type PracticeFormErrors = Partial<Record<keyof PracticeFormValues, string>>;

/** The fields the form edits; id, progress and the rest are kept by the API. */
export type PracticeData = Pick<
  Practice,
  'name' | 'category' | 'type' | 'tracking' | 'target' | 'description'
>;

export const NAME_MAX = 40;
export const DESCRIPTION_MAX = 200;
export const TARGET_MAX = 10000;

/** Starting values for a new practice. Category and type start empty, so the user must choose. */
export const emptyPracticeForm: PracticeFormValues = {
  name: '',
  category: null,
  type: null,
  tracking: 'checkbox',
  target: '',
  description: '',
};

/** Fills the form with a saved practice, for editing. */
export function toFormValues(practice: Practice): PracticeFormValues {
  return {
    name: practice.name,
    category: practice.category,
    type: practice.type,
    tracking: practice.tracking,
    target: practice.target ? String(practice.target) : '',
    description: practice.description,
  };
}

/** Checks the values and returns a message for every field that is wrong. Changes nothing. */
export function validatePractice(values: PracticeFormValues): PracticeFormErrors {
  const errors: PracticeFormErrors = {};
  const name = values.name.trim();
  const target = Number(values.target.trim());

  if (!name) errors.name = 'Enter a name.';
  else if (name.length > NAME_MAX) errors.name = `Use at most ${NAME_MAX} characters.`;

  if (!values.category) errors.category = 'Choose a category.';
  if (!values.type) errors.type = 'Choose obligatory or voluntary.';

  if (values.tracking === 'count') {
    if (!values.target.trim()) errors.target = 'Enter how many times, e.g. 33.';
    else if (!Number.isInteger(target) || target < 1 || target > TARGET_MAX) {
      errors.target = `Enter a whole number from 1 to ${TARGET_MAX}.`;
    }
  }

  if (values.description.trim().length > DESCRIPTION_MAX) {
    errors.description = `Use at most ${DESCRIPTION_MAX} characters.`;
  }

  return errors;
}

/** Turns the form's strings into practice data. Call it only after validatePractice passed. */
export function toPracticeData(values: PracticeFormValues): PracticeData {
  return {
    name: values.name.trim(),
    category: values.category!, // checked by validatePractice
    type: values.type!,
    tracking: values.tracking,
    target: values.tracking === 'count' ? Number(values.target.trim()) : undefined,
    description: values.description.trim(),
  };
}
