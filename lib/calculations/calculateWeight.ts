import type { Blade, Rubber } from '@/lib/types';

export interface WeightBreakdown {
  bladeWeight: number;
  forehandWeight: number;
  backhandWeight: number;
  assemblyWeight: number;
  total: number;
}

export function getWeightBreakdown(
  blade: Blade,
  forehandRubber: Rubber,
  backhandRubber: Rubber
): WeightBreakdown {
  const assemblyWeight = 4;
  return {
    bladeWeight: blade.weight,
    forehandWeight: forehandRubber.weight,
    backhandWeight: backhandRubber.weight,
    assemblyWeight,
    total: blade.weight + forehandRubber.weight + backhandRubber.weight + assemblyWeight,
  };
}

export function getWeightCategory(totalWeight: number): string {
  if (totalWeight < 155) return 'Light';
  if (totalWeight < 170) return 'Medium';
  if (totalWeight < 185) return 'Heavy';
  return 'Extra Heavy';
}
