import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { serializeOrder } from '../route';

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
  try {
    const { orderNumber } = await context.params;
    const order = await db.foodOrder.findUnique({
      where: { orderNumber: orderNumber.toUpperCase() },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Order not found' } },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: serializeOrder(order),
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to load order' } },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  try {
    const { orderNumber } = await context.params;
    const raw = await request.json();
    const parsed = updateOrderSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: { code: 'INVALID_INPUT', message: 'Invalid status update' } },
        { status: 400 }
      );
    }

    const updated = await db.foodOrder.update({
      where: { orderNumber: orderNumber.toUpperCase() },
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
    console.error('Error updating order:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to update order status' } },
      { status: 500 }
    );
  }
}
