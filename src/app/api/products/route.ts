import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export async function GET() {
  // Fetch products from the database instead of customers
  const data = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(data);
}

// Update the validation schema to match the Product model
const CreateProduct = z.object({
  sku: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  priceCents: z.number().int().positive(), // Price in cents for precision
  isActive: z.boolean().default(true),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateProduct.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(parsed.error.format(), { status: 400 });
  const created = await prisma.product.create({ data: parsed.data });
  return NextResponse.json(created, { status: 201 });
}
