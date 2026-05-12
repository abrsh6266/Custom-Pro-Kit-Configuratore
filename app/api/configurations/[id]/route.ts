import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database/prisma';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const configuration = await prisma.configuration.findUnique({
      where: { slug: id },
    });

    if (!configuration) {
      return NextResponse.json({ error: 'Configuration not found.' }, { status: 404 });
    }

    return NextResponse.json({ data: configuration });
  } catch (error) {
    console.error('[GET /api/configurations/[id]]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
