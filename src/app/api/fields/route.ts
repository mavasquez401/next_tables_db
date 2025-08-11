import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Validation schema for fields
const CreateField = z.object({
  collectionId: z.string().min(1),
  name: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(['STRING', 'NUMBER', 'BOOLEAN', 'DATE', 'CURRENCY']),
  required: z.boolean().default(false),
  unique: z.boolean().default(false),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = CreateField.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(parsed.error.format(), { status: 400 });
    }

    const created = await prisma.field.create({ data: parsed.data });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Error creating field:', error);
    return NextResponse.json(
      { error: 'Failed to create field' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const fields = await prisma.field.findMany({
      include: {
        collection: {
          select: {
            name: true,
            label: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(fields);
  } catch (error) {
    console.error('Error fetching fields:', error);
    return NextResponse.json(
      { error: 'Failed to fetch fields' },
      { status: 500 }
    );
  }
}
