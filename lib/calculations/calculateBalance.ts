import type { Blade, Rubber, BalanceType } from '@/lib/types';

export interface BalanceAnalysis {
  balance: BalanceType;
  label: string;
  description: string;
  score: number; // 0-100, 50 = perfectly balanced
}

export function analyzeBalance(
  blade: Blade,
  forehandRubber: Rubber,
  backhandRubber: Rubber
): BalanceAnalysis {
  const rubberWeight = forehandRubber.weight + backhandRubber.weight;
  const ratio = rubberWeight / blade.weight;

  // Normalize ratio to 0-100 score (0.85-1.0 range = balanced zone)
  const score = Math.min(100, Math.max(0, Math.round((ratio - 0.5) * 100)));

  if (ratio > 1.0) {
    return {
      balance: 'blade-heavy',
      label: 'Blade Heavy',
      description: 'More weight toward the blade head. Increases power but reduces maneuverability.',
      score,
    };
  }

  if (ratio < 0.85) {
    return {
      balance: 'handle-heavy',
      label: 'Handle Heavy',
      description: 'More weight toward the handle. Faster wrist action and better control.',
      score,
    };
  }

  return {
    balance: 'balanced',
    label: 'Balanced',
    description: 'Optimal weight distribution for all-round play. Versatile and comfortable.',
    score,
  };
}
