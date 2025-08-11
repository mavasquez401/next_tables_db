import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export async function GET() {
  // Fetch orders with customer information
  const data = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      customer: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });
  return NextResponse.json(data);
}

// Update the validation schema to match the Order model
const CreateOrder = z.object({
  customerId: z.string().min(1),
  status: z.enum(['PENDING', 'PAID', 'SHIPPED', 'CANCELED']).default('PENDING'),
  totalCents: z.number().int().default(0),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateOrder.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(parsed.error.format(), { status: 400 });
  const created = await prisma.order.create({ data: parsed.data });
  return NextResponse.json(created, { status: 201 });
}
