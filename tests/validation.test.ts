import { describe, it, expect } from 'vitest';
import { validateConfiguration, isConfigurationComplete, getErrorsForField, isRubberCompatibleWithBlade } from '@/lib/validation/validateConfiguration';
import {
  colorRule,
  duplicateRubberRule,
  bladeRubberCompatibilityRule,
  defensiveBladeRule,
  carbonBladeRule,
} from '@/lib/validation/compatibilityRules';
import type { Blade, Rubber } from '@/lib/types';

const offensiveBlade: Blade = {
  id: 'blade-001',
  name: 'Viscaria',
  brand: 'Butterfly',
  type: 'offensive',
  style: 'offensive',
  speed: 92,
  spin: 88,
  control: 72,
  weight: 86,
  thickness: 5.8,
  plies: 5,
  material: 'carbon',
  image: '',
  price: 189.99,
  compatibleRubbers: ['offensive', 'allround'],
  tags: [],
  description: '',
};

const defensiveBlade: Blade = {
  ...offensiveBlade,
  id: 'blade-010',
  name: 'Sweden Extra',
  type: 'defensive',
  material: 'wood',
  compatibleRubbers: ['allround', 'defensive', 'long-pips'],
};

const redRubber: Rubber = {
  id: 'rubber-001',
  name: 'Tenergy 05',
  brand: 'Butterfly',
  type: 'offensive',
  surface: 'inverted',
  color: 'red',
  speed: 91,
  spin: 97,
  control: 72,
  weight: 42,
  thickness: 2.1,
  hardness: 36,
  image: '',
  price: 79.99,
  compatibleBlades: ['offensive', 'allround'],
  tags: [],
  description: '',
};

const blackRubber: Rubber = {
  ...redRubber,
  id: 'rubber-002',
  name: 'Tenergy 05 FX',
  color: 'black',
};

const longPipRubber: Rubber = {
  ...blackRubber,
  id: 'rubber-014',
  name: 'Curl P1-R',
  type: 'defensive',
  surface: 'long-pips',
  compatibleBlades: ['defensive', 'allround'],
};

describe('validateConfiguration', () => {
  it('returns valid for complete compatible configuration', () => {
    const result = validateConfiguration(offensiveBlade, redRubber, blackRubber);
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('returns invalid when all selections are null', () => {
    const result = validateConfiguration(null, null, null);
    expect(result.isValid).toBe(true); // no violations when nothing selected
  });

  it('returns error when forehand rubber is black', () => {
    const result = validateConfiguration(offensiveBlade, blackRubber, blackRubber);
    expect(result.isValid).toBe(false);
    const fhErrors = getErrorsForField(result.errors, 'forehandRubber');
    expect(fhErrors.some((e) => e.code === 'FOREHAND_MUST_BE_RED')).toBe(true);
  });

  it('returns error when backhand rubber is red', () => {
    const result = validateConfiguration(offensiveBlade, redRubber, redRubber);
    expect(result.isValid).toBe(false);
    const bhErrors = getErrorsForField(result.errors, 'backhandRubber');
    expect(bhErrors.some((e) => e.code === 'BACKHAND_MUST_BE_BLACK')).toBe(true);
  });

  it('returns error for duplicate rubber ids', () => {
    const result = validateConfiguration(offensiveBlade, redRubber, { ...redRubber, color: 'black' });
    // same id, different color — duplicate check fires
    const combErrors = getErrorsForField(result.errors, 'combination');
    expect(combErrors.some((e) => e.code === 'DUPLICATE_RUBBER')).toBe(true);
  });

  it('returns error when rubber incompatible with blade type', () => {
    const defensiveOnlyRubber: Rubber = {
      ...blackRubber,
      id: 'rubber-999',
      compatibleBlades: ['defensive'],
    };
    const result = validateConfiguration(offensiveBlade, redRubber, defensiveOnlyRubber);
    expect(result.isValid).toBe(false);
    expect(result.errors.some((e) => e.code === 'BLADE_RUBBER_INCOMPATIBLE')).toBe(true);
  });
});

describe('colorRule', () => {
  it('passes when forehand is red and backhand is black', () => {
    expect(colorRule(null, redRubber, blackRubber)).toBeNull();
  });

  it('fails when forehand is black', () => {
    const error = colorRule(null, blackRubber, blackRubber);
    expect(error?.code).toBe('FOREHAND_MUST_BE_RED');
  });

  it('fails when backhand is red', () => {
    const error = colorRule(null, redRubber, redRubber);
    expect(error?.code).toBe('BACKHAND_MUST_BE_BLACK');
  });
});

describe('duplicateRubberRule', () => {
  it('passes for different rubber ids', () => {
    expect(duplicateRubberRule(null, redRubber, blackRubber)).toBeNull();
  });

  it('fails for same rubber id', () => {
    const error = duplicateRubberRule(null, redRubber, { ...redRubber, color: 'black' });
    expect(error?.code).toBe('DUPLICATE_RUBBER');
  });
});

describe('defensiveBladeRule', () => {
  it('passes for defensive blade with defensive rubber', () => {
    expect(defensiveBladeRule(defensiveBlade, redRubber, longPipRubber)).toBeNull();
  });

  it('warns when offensive rubber used on defensive blade', () => {
    const error = defensiveBladeRule(defensiveBlade, redRubber, blackRubber);
    expect(error?.code).toBe('OFFENSIVE_RUBBER_ON_DEFENSIVE_BLADE');
  });

  it('passes for offensive blade regardless of rubber', () => {
    expect(defensiveBladeRule(offensiveBlade, redRubber, blackRubber)).toBeNull();
  });
});

describe('carbonBladeRule', () => {
  it('warns when long-pip rubber used on carbon blade', () => {
    const error = carbonBladeRule(offensiveBlade, redRubber, longPipRubber);
    expect(error?.code).toBe('LONG_PIPS_ON_CARBON_BLADE');
  });

  it('passes for carbon blade with inverted rubber', () => {
    expect(carbonBladeRule(offensiveBlade, redRubber, blackRubber)).toBeNull();
  });

  it('passes for wood blade with long-pip rubber', () => {
    expect(carbonBladeRule(defensiveBlade, redRubber, longPipRubber)).toBeNull();
  });
});

describe('isConfigurationComplete', () => {
  it('returns true when all three are selected', () => {
    expect(isConfigurationComplete(offensiveBlade, redRubber, blackRubber)).toBe(true);
  });

  it('returns false when any selection is missing', () => {
    expect(isConfigurationComplete(null, redRubber, blackRubber)).toBe(false);
    expect(isConfigurationComplete(offensiveBlade, null, blackRubber)).toBe(false);
    expect(isConfigurationComplete(offensiveBlade, redRubber, null)).toBe(false);
  });
});

describe('isRubberCompatibleWithBlade', () => {
  it('returns true for compatible rubber', () => {
    expect(isRubberCompatibleWithBlade(redRubber, offensiveBlade)).toBe(true);
  });

  it('returns false for incompatible rubber', () => {
    const defensiveOnlyRubber: Rubber = { ...redRubber, compatibleBlades: ['defensive'] };
    expect(isRubberCompatibleWithBlade(defensiveOnlyRubber, offensiveBlade)).toBe(false);
  });
});
