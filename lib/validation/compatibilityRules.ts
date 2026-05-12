import type { Blade, Rubber, ValidationError } from '@/lib/types';

export type CompatibilityRule = (
  blade: Blade | null,
  forehand: Rubber | null,
  backhand: Rubber | null
) => ValidationError | null;

export const colorRule: CompatibilityRule = (_blade, forehand, backhand) => {
  if (forehand && forehand.color !== 'red') {
    return {
      field: 'forehandRubber',
      code: 'FOREHAND_MUST_BE_RED',
      message: 'Forehand (FH) rubber must be red per ITTF regulations.',
    };
  }
  if (backhand && backhand.color !== 'black') {
    return {
      field: 'backhandRubber',
      code: 'BACKHAND_MUST_BE_BLACK',
      message: 'Backhand (BH) rubber must be black per ITTF regulations.',
    };
  }
  return null;
};

export const duplicateRubberRule: CompatibilityRule = (_blade, forehand, backhand) => {
  if (forehand && backhand && forehand.id === backhand.id) {
    return {
      field: 'combination',
      code: 'DUPLICATE_RUBBER',
      message: 'Forehand and backhand rubbers must be different products.',
    };
  }
  return null;
};

export const bladeRubberCompatibilityRule: CompatibilityRule = (blade, forehand, backhand) => {
  if (!blade) return null;

  const checkRubber = (rubber: Rubber | null, side: 'forehandRubber' | 'backhandRubber') => {
    if (!rubber) return null;
    if (!rubber.compatibleBlades.includes(blade.type)) {
      return {
        field: side,
        code: 'BLADE_RUBBER_INCOMPATIBLE',
        message: `${rubber.name} is not compatible with ${blade.type} blades like ${blade.name}.`,
      } as ValidationError;
    }
    return null;
  };

  return checkRubber(forehand, 'forehandRubber') ?? checkRubber(backhand, 'backhandRubber');
};

export const defensiveBladeRule: CompatibilityRule = (blade, forehand, backhand) => {
  if (!blade || blade.type !== 'defensive') return null;

  const checkOffensive = (rubber: Rubber | null, side: 'forehandRubber' | 'backhandRubber') => {
    if (rubber && rubber.type === 'offensive' && rubber.surface === 'inverted') {
      return {
        field: side,
        code: 'OFFENSIVE_RUBBER_ON_DEFENSIVE_BLADE',
        message: `High-speed offensive rubbers are not recommended on defensive blade ${blade.name}. Use allround or defensive rubbers.`,
      } as ValidationError;
    }
    return null;
  };

  return checkOffensive(forehand, 'forehandRubber') ?? checkOffensive(backhand, 'backhandRubber');
};

export const carbonBladeRule: CompatibilityRule = (blade, forehand, backhand) => {
  if (!blade || blade.material !== 'carbon') return null;

  const checkLongPips = (rubber: Rubber | null, side: 'forehandRubber' | 'backhandRubber') => {
    if (rubber && rubber.surface === 'long-pips') {
      return {
        field: side,
        code: 'LONG_PIPS_ON_CARBON_BLADE',
        message: `Long-pip rubbers are not recommended on carbon blade ${blade.name}. Carbon blades require inverted rubbers for optimal performance.`,
      } as ValidationError;
    }
    return null;
  };

  return checkLongPips(forehand, 'forehandRubber') ?? checkLongPips(backhand, 'backhandRubber');
};

export const ALL_RULES: CompatibilityRule[] = [
  colorRule,
  duplicateRubberRule,
  bladeRubberCompatibilityRule,
  defensiveBladeRule,
  carbonBladeRule,
];
