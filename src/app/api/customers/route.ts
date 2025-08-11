import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export async function GET() {
  const data = await prisma.customer.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(data);
}

const Create = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = Create.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(parsed.error.format(), { status: 400 });
  const created = await prisma.customer.create({ data: parsed.data });
  return NextResponse.json(created, { status: 201 });
}
