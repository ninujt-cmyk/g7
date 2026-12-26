import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { mapRestaurant } from '@/lib/food-ordering';
import {
  getFallbackAvailabilityMap,
  getFallbackRestaurantWithMenu,
} from '@/lib/food-fallback-data';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const restaurant = await db.restaurant.findUnique({
      where: { id },
      include: {
        menuItems: {
          orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        },
      },
    });

    if (restaurant) {
      return NextResponse.json({
        success: true,
        data: mapRestaurant(restaurant, true),
      });
    }
  } catch (error) {
    console.warn('Database unavailable in /api/restaurants/[id], checking fallback:', error);
  }

  const fallback = getFallbackRestaurantWithMenu(id);
  if (fallback) {
    const availMap = getFallbackAvailabilityMap();
    return NextResponse.json({
      success: true,
      data: {
        ...fallback,
        menuItems: fallback.menuItems?.map((m) => ({
          ...m,
          available: availMap.has(m.id) ? Boolean(availMap.get(m.id)) : m.available,
        })),
      },
      meta: { source: 'fallback' },
    });
  }

  return NextResponse.json(
    { success: false, error: { code: 'NOT_FOUND', message: 'Restaurant not found' } },
    { status: 404 }
  );
}
