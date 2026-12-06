import { Practice } from '../types';
import { PracticeData } from '../utils/practice-form';
import { practices } from './mockData';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fake API until Supabase (Week 13): it waits like a real request and changes the sample
// data in memory, so every change is lost when the app reloads.

/** Returns all practices. A new array each time, so React sees that the list changed. */
export async function fetchPractices(options: { fail?: boolean } = {}): Promise<Practice[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load practices');
  return [...practices];
}

/** Finds one practice by its id, or returns undefined if there is none. */
export function getPractice(id: string): Practice | undefined {
  return practices.find((practice) => practice.id === id);
}

/** Adds a new practice, not done yet, and returns it. */
export async function savePractice(data: PracticeData): Promise<Practice> {
  await wait(500);
  const practice: Practice = { ...data, id: String(Date.now()), progress: 0, completed: false };
  practices.push(practice);
  return practice;
}

/** Changes the form fields of a practice and keeps the rest (progress, time, unit). */
export async function updatePractice(id: string, data: PracticeData): Promise<void> {
  await wait(500);
  const index = practices.findIndex((practice) => practice.id === id);
  if (index === -1) throw new Error('Practice not found');
  practices[index] = { ...practices[index], ...data };
}

/** Removes a practice. */
export async function deletePractice(id: string): Promise<void> {
  await wait(300);
  const index = practices.findIndex((practice) => practice.id === id);
  if (index !== -1) practices.splice(index, 1);
}
