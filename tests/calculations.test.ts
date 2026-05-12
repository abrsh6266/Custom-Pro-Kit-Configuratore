import { describe, it, expect } from 'vitest';
import { calculateStats, calculateTotalWeight, calculateBalance } from '@/lib/calculations/calculateStats';
import { getWeightBreakdown, getWeightCategory } from '@/lib/calculations/calculateWeight';
import { analyzeBalance } from '@/lib/calculations/calculateBalance';
import type { Blade, Rubber } from '@/lib/types';

const mockBlade: Blade = {
  id: 'blade-001',
  name: 'Viscaria',
  brand: 'Butterfly',
  type: 'offensive',
  style: 'allround-offensive',
  speed: 92,
  spin: 88,
  control: 72,
  weight: 86,
  thickness: 5.8,
  plies: 5,
  material: 'carbon',
  image: '/images/blades/viscaria.jpg',
  price: 189.99,
  compatibleRubbers: ['offensive', 'allround'],
  tags: ['carbon', 'offensive'],
  description: 'Test blade',
};

const mockForehand: Rubber = {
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
  image: '/images/rubbers/tenergy-05.jpg',
  price: 79.99,
  compatibleBlades: ['offensive', 'allround'],
  tags: ['inverted', 'offensive'],
  description: 'Test rubber',
};

const mockBackhand: Rubber = {
  id: 'rubber-002',
  name: 'Tenergy 05 FX',
  brand: 'Butterfly',
  type: 'offensive',
  surface: 'inverted',
  color: 'black',
  speed: 88,
  spin: 95,
  control: 78,
  weight: 40,
  thickness: 2.1,
  hardness: 32,
  image: '/images/rubbers/tenergy-05-fx.jpg',
  price: 79.99,
  compatibleBlades: ['offensive', 'allround'],
  tags: ['inverted', 'offensive'],
  description: 'Test rubber',
};

describe('calculateStats', () => {
  it('calculates weighted speed correctly', () => {
    const stats = calculateStats(mockBlade, mockForehand, mockBackhand);
    const expected = Math.round((92 * 0.4 + 91 * 0.3 + 88 * 0.3) * 10) / 10;
    expect(stats.speed).toBe(expected);
  });

  it('calculates weighted spin correctly', () => {
    const stats = calculateStats(mockBlade, mockForehand, mockBackhand);
    const expected = Math.round((88 * 0.4 + 97 * 0.3 + 95 * 0.3) * 10) / 10;
    expect(stats.spin).toBe(expected);
  });

  it('calculates weighted control correctly', () => {
    const stats = calculateStats(mockBlade, mockForehand, mockBackhand);
    const expected = Math.round((72 * 0.4 + 72 * 0.3 + 78 * 0.3) * 10) / 10;
    expect(stats.control).toBe(expected);
  });

  it('returns stats within 0-100 range', () => {
    const stats = calculateStats(mockBlade, mockForehand, mockBackhand);
    expect(stats.speed).toBeGreaterThanOrEqual(0);
    expect(stats.speed).toBeLessThanOrEqual(100);
    expect(stats.spin).toBeGreaterThanOrEqual(0);
    expect(stats.spin).toBeLessThanOrEqual(100);
    expect(stats.control).toBeGreaterThanOrEqual(0);
    expect(stats.control).toBeLessThanOrEqual(100);
  });

  it('includes totalWeight and balance in result', () => {
    const stats = calculateStats(mockBlade, mockForehand, mockBackhand);
    expect(stats.totalWeight).toBeGreaterThan(0);
    expect(['blade-heavy', 'balanced', 'handle-heavy']).toContain(stats.balance);
  });
});

describe('calculateTotalWeight', () => {
  it('sums blade + rubbers + assembly weight', () => {
    const total = calculateTotalWeight(mockBlade, mockForehand, mockBackhand);
    expect(total).toBe(86 + 42 + 40 + 4);
  });
});

describe('calculateBalance', () => {
  it('returns balanced for typical setup', () => {
    const balance = calculateBalance(mockBlade, mockForehand, mockBackhand);
    // rubberWeight = 82, bladeWeight = 86, ratio = 0.953 → balanced
    expect(balance).toBe('balanced');
  });

  it('returns blade-heavy when rubber weight exceeds blade weight', () => {
    const heavyRubbers = { ...mockForehand, weight: 60 };
    const balance = calculateBalance(mockBlade, heavyRubbers, mockBackhand);
    // rubberWeight = 100, bladeWeight = 86, ratio = 1.16 → blade-heavy
    expect(balance).toBe('blade-heavy');
  });

  it('returns handle-heavy when rubber weight is much less than blade weight', () => {
    const lightRubbers = { ...mockForehand, weight: 20 };
    const balance = calculateBalance(mockBlade, lightRubbers, { ...mockBackhand, weight: 20 });
    // rubberWeight = 40, bladeWeight = 86, ratio = 0.46 → handle-heavy
    expect(balance).toBe('handle-heavy');
  });
});

describe('getWeightBreakdown', () => {
  it('returns correct breakdown', () => {
    const breakdown = getWeightBreakdown(mockBlade, mockForehand, mockBackhand);
    expect(breakdown.bladeWeight).toBe(86);
    expect(breakdown.forehandWeight).toBe(42);
    expect(breakdown.backhandWeight).toBe(40);
    expect(breakdown.assemblyWeight).toBe(4);
    expect(breakdown.total).toBe(172);
  });
});

describe('getWeightCategory', () => {
  it('classifies light builds', () => {
    expect(getWeightCategory(150)).toBe('Light');
  });

  it('classifies medium builds', () => {
    expect(getWeightCategory(162)).toBe('Medium');
  });

  it('classifies heavy builds', () => {
    expect(getWeightCategory(178)).toBe('Heavy');
  });

  it('classifies extra heavy builds', () => {
    expect(getWeightCategory(190)).toBe('Extra Heavy');
  });
});

describe('analyzeBalance', () => {
  it('returns balanced analysis for typical setup', () => {
    const analysis = analyzeBalance(mockBlade, mockForehand, mockBackhand);
    expect(analysis.balance).toBe('balanced');
    expect(analysis.label).toBe('Balanced');
    expect(analysis.score).toBeGreaterThanOrEqual(0);
    expect(analysis.score).toBeLessThanOrEqual(100);
  });
});
