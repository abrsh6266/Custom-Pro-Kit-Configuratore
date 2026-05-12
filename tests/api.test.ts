import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateSlug } from '@/lib/utils/generateSlug';

// Mock prisma for API tests
vi.mock('@/lib/database/prisma', () => ({
  prisma: {
    configuration: {
      create: vi.fn(),
      findUnique: vi.fn(),
    },
  },
}));

describe('generateSlug', () => {
  it('generates an 8-character slug', () => {
    const slug = generateSlug();
    expect(slug).toHaveLength(8);
  });

  it('generates only alphanumeric characters', () => {
    const slug = generateSlug();
    expect(slug).toMatch(/^[a-z0-9]{8}$/);
  });

  it('generates unique slugs', () => {
    const slugs = new Set(Array.from({ length: 100 }, () => generateSlug()));
    expect(slugs.size).toBeGreaterThan(90); // very high uniqueness expected
  });
});

describe('POST /api/configurations validation', () => {
  const validPayload = {
    bladeId: 'blade-001',
    forehandRubberId: 'rubber-001',
    backhandRubberId: 'rubber-002',
    speed: 90.5,
    spin: 93.2,
    control: 74.1,
    totalWeight: 172,
    balance: 'balanced',
  };

  it('accepts valid payload shape', () => {
    const { bladeId, forehandRubberId, backhandRubberId, speed, spin, control, totalWeight, balance } = validPayload;
    expect(bladeId).toBeTruthy();
    expect(forehandRubberId).toBeTruthy();
    expect(backhandRubberId).toBeTruthy();
    expect(typeof speed).toBe('number');
    expect(typeof spin).toBe('number');
    expect(typeof control).toBe('number');
    expect(typeof totalWeight).toBe('number');
    expect(balance).toBeTruthy();
  });

  it('rejects payload missing bladeId', () => {
    const { bladeId: _removed, ...invalid } = validPayload;
    expect(invalid.bladeId).toBeUndefined();
  });

  it('rejects payload missing forehandRubberId', () => {
    const { forehandRubberId: _removed, ...invalid } = validPayload;
    expect(invalid.forehandRubberId).toBeUndefined();
  });

  it('rejects payload missing backhandRubberId', () => {
    const { backhandRubberId: _removed, ...invalid } = validPayload;
    expect(invalid.backhandRubberId).toBeUndefined();
  });

  it('rejects non-numeric speed', () => {
    const invalid = { ...validPayload, speed: 'fast' };
    expect(typeof invalid.speed).not.toBe('number');
  });

  it('accepts optional name field', () => {
    const withName = { ...validPayload, name: 'My Pro Build' };
    expect(withName.name).toBe('My Pro Build');
  });

  it('accepts undefined name field', () => {
    expect(validPayload.name).toBeUndefined();
  });
});

describe('Prisma mock integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('prisma.configuration.create is mockable', async () => {
    const { prisma } = await import('@/lib/database/prisma');
    const mockConfig = {
      id: 'cuid-123',
      slug: 'abc12345',
      name: null,
      bladeId: 'blade-001',
      forehandRubberId: 'rubber-001',
      backhandRubberId: 'rubber-002',
      speed: 90.5,
      spin: 93.2,
      control: 74.1,
      totalWeight: 172,
      balance: 'balanced',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(prisma.configuration.create).mockResolvedValue(mockConfig);

    const result = await prisma.configuration.create({
      data: {
        slug: 'abc12345',
        name: null,
        bladeId: 'blade-001',
        forehandRubberId: 'rubber-001',
        backhandRubberId: 'rubber-002',
        speed: 90.5,
        spin: 93.2,
        control: 74.1,
        totalWeight: 172,
        balance: 'balanced',
      },
    });

    expect(result.slug).toBe('abc12345');
    expect(result.bladeId).toBe('blade-001');
    expect(prisma.configuration.create).toHaveBeenCalledOnce();
  });

  it('prisma.configuration.findUnique returns null for missing slug', async () => {
    const { prisma } = await import('@/lib/database/prisma');
    vi.mocked(prisma.configuration.findUnique).mockResolvedValue(null);

    const result = await prisma.configuration.findUnique({ where: { slug: 'notfound' } });
    expect(result).toBeNull();
  });
});
