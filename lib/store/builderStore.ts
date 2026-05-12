import { create } from 'zustand';
import type { Blade, Rubber, PerformanceStats, ValidationError, BuilderStore } from '@/lib/types';
import { calculateStats } from '@/lib/calculations/calculateStats';
import { validateConfiguration } from '@/lib/validation/validateConfiguration';

interface BuilderState extends BuilderStore {
  isSaving: boolean;
  savedSlug: string | null;
  configName: string;
  saveConfiguration: () => Promise<void>;
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  blade: null,
  forehandRubber: null,
  backhandRubber: null,
  stats: null,
  validationErrors: [],
  isSaving: false,
  savedSlug: null,
  configName: '',

  setBlade: (blade) => {
    set({ blade, savedSlug: null });
    get()._recalculate();
  },

  setForehandRubber: (rubber) => {
    set({ forehandRubber: rubber, savedSlug: null });
    get()._recalculate();
  },

  setBackhandRubber: (rubber) => {
    set({ backhandRubber: rubber, savedSlug: null });
    get()._recalculate();
  },

  setConfigName: (name) => set({ configName: name }),

  reset: () =>
    set({
      blade: null,
      forehandRubber: null,
      backhandRubber: null,
      stats: null,
      validationErrors: [],
      savedSlug: null,
      configName: '',
    }),

  saveConfiguration: async () => {
    const { blade, forehandRubber, backhandRubber, stats, configName } = get();
    if (!blade || !forehandRubber || !backhandRubber || !stats) return;

    set({ isSaving: true });
    try {
      const res = await fetch('/api/configurations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: configName || undefined,
          bladeId: blade.id,
          forehandRubberId: forehandRubber.id,
          backhandRubberId: backhandRubber.id,
          speed: stats.speed,
          spin: stats.spin,
          control: stats.control,
          totalWeight: stats.totalWeight,
          balance: stats.balance,
        }),
      });

      if (!res.ok) throw new Error('Failed to save');
      const json = await res.json();
      set({ savedSlug: json.data?.slug ?? null });
    } finally {
      set({ isSaving: false });
    }
  },

  // Internal recalculation — not exposed in BuilderStore interface
  _recalculate: () => {
    const { blade, forehandRubber, backhandRubber } = get();
    const validation = validateConfiguration(blade, forehandRubber, backhandRubber);
    const stats =
      blade && forehandRubber && backhandRubber
        ? calculateStats(blade, forehandRubber, backhandRubber)
        : null;
    set({ stats, validationErrors: validation.errors });
  },
}));
