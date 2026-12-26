import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { mapRestaurant } from '@/lib/food-ordering';
import {
  FALLBACK_MENU_ITEMS,
  FALLBACK_RESTAURANTS,
  getFallbackAvailabilityMap,
} from '@/lib/food-fallback-data';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const includeMenu = searchParams.get('includeMenu') === 'true';
  const featuredOnly = searchParams.get('featured') === 'true';

  try {
    const restaurants = await db.restaurant.findMany({
      where: {
        active: true,
        ...(featuredOnly ? { featured: true } : {}),
      },
      include: includeMenu
        ? {
            menuItems: {
              where: { orderable: true },
              orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
            },
          }
        : {
            _count: {
              select: { menuItems: true },
            },
          },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });

    if (restaurants.length > 0) {
      return NextResponse.json({
        success: true,
        data: restaurants.map((r) => mapRestaurant(r, includeMenu)),
      });
    }
  } catch (error) {
    console.warn('Database unavailable in /api/restaurants, using fallback catalog:', error);
  }

  const availMap = getFallbackAvailabilityMap();
  const fallbackData = FALLBACK_RESTAURANTS.filter(
    (r) => !featuredOnly || r.featured
  ).map((r) => ({
    ...r,
    menuItems: includeMenu
      ? FALLBACK_MENU_ITEMS.filter((m) => m.restaurantId === r.id).map((m) => ({
          ...m,
          available: availMap.has(m.id) ? Boolean(availMap.get(m.id)) : m.available,
        }))
      : undefined,
  }));

  return NextResponse.json({
    success: true,
    data: fallbackData,
    meta: { source: 'fallback' },
  });
}
