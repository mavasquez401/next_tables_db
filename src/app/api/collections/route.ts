import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export async function GET() {
  // Fetch collections with their fields and records count
  const data = await prisma.collection.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      fields: {
        select: {
          name: true,
          label: true,
          type: true,
        },
      },
      records: {
        select: {
          id: true,
        },
      },
    },
  });
  return NextResponse.json(data);
}

// Validation schema for collections
const CreateCollection = z.object({
  name: z.string().min(1),
  label: z.string().min(1),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateCollection.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(parsed.error.format(), { status: 400 });
  const created = await prisma.collection.create({ data: parsed.data });
  return NextResponse.json(created, { status: 201 });
}
