import { create } from 'zustand';

import * as api from '@/data/api';
import type { Practice } from '@/types';
import type { PracticeData } from '@/utils/practice-form';

type Status = 'idle' | 'loading' | 'error' | 'ready';

type PracticesState = {
  practices: Practice[];
  status: Status;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addPractice: (data: PracticeData) => Promise<Practice>;
  updatePractice: (id: string, data: PracticeData) => Promise<Practice>;
  deletePractice: (id: string) => Promise<void>;
};

/**
 * The one place the practices live. Every screen reads them from here, so a change
 * made anywhere (add, edit, delete) shows on every screen at once.
 * Form values and filters stay local in their screens: only shared data belongs here.
 */
export const usePracticesStore = create<PracticesState>()((set, get) => ({
  practices: [],
  status: 'idle',

  // Called once from the root layout, and again by "Try again".
  load: async () => {
    if (get().status === 'loading') return; // already on its way
    set({ status: 'loading' });
    try {
      const practices = await api.fetchPractices();
      set({ practices, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },

  // Pull-to-refresh: like load, but the old list stays on screen meanwhile.
  refresh: async () => {
    try {
      const practices = await api.fetchPractices();
      set({ practices, status: 'ready' });
    } catch {
      // Keep the old list if the refresh fails.
    }
  },

  // Every update makes a new array (spread, map, filter), so React sees the change.
  addPractice: async (data) => {
    const practice = await api.savePractice(data);
    set((state) => ({ practices: [...state.practices, practice] }));
    return practice;
  },

  updatePractice: async (id, data) => {
    const updated = await api.updatePractice(id, data);
    set((state) => ({ practices: state.practices.map((p) => (p.id === id ? updated : p)) }));
    return updated;
  },

  deletePractice: async (id) => {
    await api.deletePractice(id);
    set((state) => ({ practices: state.practices.filter((p) => p.id !== id) }));
  },
}));

/** One practice by its id, or undefined. Re-renders only when that practice changes. */
export function usePractice(id: string) {
  return usePracticesStore((state) => state.practices.find((p) => p.id === id));
}
