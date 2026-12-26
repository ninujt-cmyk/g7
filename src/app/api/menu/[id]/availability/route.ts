import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import {
  FALLBACK_MENU_ITEMS,
  getFallbackAvailabilityMap,
} from '@/lib/food-fallback-data';

const availabilitySchema = z.object({
  available: z.boolean(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await request.json();
  const parsed = availabilitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: { code: 'INVALID_INPUT', message: 'Expected { available: boolean }' } },
      { status: 400 }
    );
  }

  try {
    const updated = await db.menuItem.update({
      where: { id },
      data: { available: parsed.data.available },
      select: { id: true, name: true, available: true },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.warn('DB update failed in /api/menu/[id]/availability, updating fallback map:', error);
    const fallbackItem = FALLBACK_MENU_ITEMS.find((m) => m.id === id);
    if (!fallbackItem) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Menu item not found' } },
        { status: 404 }
      );
    }
    const availMap = getFallbackAvailabilityMap();
    availMap.set(id, parsed.data.available);
    return NextResponse.json({
      success: true,
      data: { id, name: fallbackItem.name, available: parsed.data.available },
      meta: { source: 'fallback' },
    });
  }
}
