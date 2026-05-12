import type { Blade, Rubber, ValidationResult, ValidationError } from '@/lib/types';
import { ALL_RULES, type CompatibilityRule } from './compatibilityRules';

export function validateConfiguration(
  blade: Blade | null,
  forehandRubber: Rubber | null,
  backhandRubber: Rubber | null,
  rules: CompatibilityRule[] = ALL_RULES
): ValidationResult {
  const errors: ValidationError[] = [];

  for (const rule of rules) {
    const error = rule(blade, forehandRubber, backhandRubber);
    if (error) errors.push(error);
  }

  return { isValid: errors.length === 0, errors };
}

export function isConfigurationComplete(
  blade: Blade | null,
  forehandRubber: Rubber | null,
  backhandRubber: Rubber | null
): boolean {
  return blade !== null && forehandRubber !== null && backhandRubber !== null;
}

export function getErrorsForField(
  errors: ValidationError[],
  field: ValidationError['field']
): ValidationError[] {
  return errors.filter((e) => e.field === field);
}

export function isRubberCompatibleWithBlade(rubber: Rubber, blade: Blade): boolean {
  return rubber.compatibleBlades.includes(blade.type);
}
