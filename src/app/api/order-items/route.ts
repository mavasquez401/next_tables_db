import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export async function GET() {
  // Fetch order items with product information
  const data = await prisma.orderItem.findMany({
    include: {
      product: {
        select: {
          name: true,
          sku: true,
        },
      },
    },
  });
  return NextResponse.json(data);
}

// Validation schema for order items
const CreateOrderItem = z.object({
  orderId: z.string().min(1),
  productId: z.string().min(1),
  quantity: z.number().int().positive(),
  lineCents: z.number().int().positive(),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateOrderItem.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(parsed.error.format(), { status: 400 });
  const created = await prisma.orderItem.create({ data: parsed.data });
  return NextResponse.json(created, { status: 201 });
}
