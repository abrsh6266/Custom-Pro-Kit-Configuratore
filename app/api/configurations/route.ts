import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database/prisma';
import { generateSlug } from '@/lib/utils/generateSlug';
import type { SaveConfigurationPayload } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body: SaveConfigurationPayload = await req.json();

    const { bladeId, forehandRubberId, backhandRubberId, speed, spin, control, totalWeight, balance, name } = body;

    if (!bladeId || !forehandRubberId || !backhandRubberId) {
      return NextResponse.json(
        { error: 'bladeId, forehandRubberId, and backhandRubberId are required.' },
        { status: 400 }
      );
    }

    if (
      typeof speed !== 'number' ||
      typeof spin !== 'number' ||
      typeof control !== 'number' ||
      typeof totalWeight !== 'number' ||
      !balance
    ) {
      return NextResponse.json(
        { error: 'Invalid stats payload.' },
        { status: 400 }
      );
    }

    // Generate unique slug with collision retry
    let slug = generateSlug();
    let attempts = 0;
    while (attempts < 5) {
      const existing = await prisma.configuration.findUnique({ where: { slug } });
      if (!existing) break;
      slug = generateSlug();
      attempts++;
    }

    const configuration = await prisma.configuration.create({
      data: {
        slug,
        name: name ?? null,
        bladeId,
        forehandRubberId,
        backhandRubberId,
        speed,
        spin,
        control,
        totalWeight,
        balance,
      },
    });

    return NextResponse.json({ data: configuration }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/configurations]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
