import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export async function GET() {
  // Fetch employees from the database
  const data = await prisma.employee.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(data);
}

// Validation schema for employees
const CreateEmployee = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  role: z.string().min(1),
  active: z.boolean().default(true),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateEmployee.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(parsed.error.format(), { status: 400 });
  const created = await prisma.employee.create({ data: parsed.data });
  return NextResponse.json(created, { status: 201 });
}
