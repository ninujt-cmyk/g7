import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { serializeOrder } from '../route';
import { getFallbackOrderStore } from '@/lib/food-fallback-data';

const updateOrderSchema = z.object({
  status: z
    .enum([
      'CONFIRMED',
      'PREPARING',
      'QUALITY_CHECK',
      'READY',
      'OUT_FOR_DELIVERY',
      'COMPLETED',
      'CANCELLED',
    ])
    .optional(),
  paymentStatus: z
    .enum(['PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED'])
    .optional(),
  estimatedMinutes: z.number().int().min(5).max(180).optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  const { orderNumber } = await context.params;
  const key = orderNumber.toUpperCase();

  try {
    const order = await db.foodOrder.findUnique({
      where: { orderNumber: key },
      include: { items: true },
    });

    if (order) {
      return NextResponse.json({
        success: true,
        data: serializeOrder(order),
      });
    }
  } catch (error) {
    console.warn('Database unavailable in GET /api/orders/[orderNumber], checking fallback:', error);
  }

  const fallback = getFallbackOrderStore().get(key);
  if (fallback) {
    return NextResponse.json({
      success: true,
      data: fallback,
      meta: { source: 'fallback' },
    });
  }

  return NextResponse.json(
    { success: false, error: { code: 'NOT_FOUND', message: 'Order not found' } },
    { status: 404 }
  );
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  const { orderNumber } = await context.params;
  const key = orderNumber.toUpperCase();
  const raw = await request.json();
  const parsed = updateOrderSchema.safeParse(raw);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: { code: 'INVALID_INPUT', message: 'Invalid status update' } },
      { status: 400 }
    );
  }

  try {
    const updated = await db.foodOrder.update({
      where: { orderNumber: key },
      data: {
        ...(parsed.data.status ? { status: parsed.data.status } : {}),
        ...(parsed.data.paymentStatus ? { paymentStatus: parsed.data.paymentStatus } : {}),
        ...(parsed.data.estimatedMinutes !== undefined
          ? { estimatedMinutes: parsed.data.estimatedMinutes }
          : {}),
      },
      include: { items: true },
    });

    return NextResponse.json({
      success: true,
      data: serializeOrder(updated),
    });
  } catch (error) {
    console.warn('DB update failed in PATCH /api/orders/[orderNumber], updating fallback store:', error);
    const store = getFallbackOrderStore();
    const existing = store.get(key);
    if (!existing) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Order not found' } },
        { status: 404 }
      );
    }
    const next = {
      ...existing,
      ...(parsed.data.status ? { status: parsed.data.status } : {}),
      ...(parsed.data.paymentStatus ? { paymentStatus: parsed.data.paymentStatus } : {}),
      ...(parsed.data.estimatedMinutes !== undefined
        ? { estimatedMinutes: parsed.data.estimatedMinutes }
        : {}),
      updatedAt: new Date().toISOString(),
    };
    store.set(key, next);
    return NextResponse.json({
      success: true,
      data: next,
      meta: { source: 'fallback' },
    });
  }
}
