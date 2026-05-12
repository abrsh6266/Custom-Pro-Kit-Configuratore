import type { Blade, Rubber, PerformanceStats } from '@/lib/types';

/**
 * Calculates composite performance stats from selected equipment.
 * Blade contributes 40%, each rubber 30%.
 */
export function calculateStats(
  blade: Blade,
  forehandRubber: Rubber,
  backhandRubber: Rubber
): PerformanceStats {
  const speed = round(
    blade.speed * 0.4 +
    forehandRubber.speed * 0.3 +
    backhandRubber.speed * 0.3
  );

  const spin = round(
    blade.spin * 0.4 +
    forehandRubber.spin * 0.3 +
    backhandRubber.spin * 0.3
  );

  const control = round(
    blade.control * 0.4 +
    forehandRubber.control * 0.3 +
    backhandRubber.control * 0.3
  );

  const totalWeight = calculateTotalWeight(blade, forehandRubber, backhandRubber);
  const balance = calculateBalance(blade, forehandRubber, backhandRubber);

  return { speed, spin, control, totalWeight, balance };
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

export function calculateTotalWeight(
  blade: Blade,
  forehandRubber: Rubber,
  backhandRubber: Rubber
): number {
  // Rubber weight is per sheet; add glue/assembly ~4g
  return round(blade.weight + forehandRubber.weight + backhandRubber.weight + 4);
}

export function calculateBalance(
  blade: Blade,
  forehandRubber: Rubber,
  backhandRubber: Rubber
): PerformanceStats['balance'] {
  const rubberWeight = forehandRubber.weight + backhandRubber.weight;
  const ratio = rubberWeight / blade.weight;

  if (ratio > 1.0) return 'blade-heavy';
  if (ratio < 0.85) return 'handle-heavy';
  return 'balanced';
}
