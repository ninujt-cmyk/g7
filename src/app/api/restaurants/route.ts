import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { mapRestaurant } from '@/lib/food-ordering';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const includeMenu = searchParams.get('includeMenu') === 'true';
    const featuredOnly = searchParams.get('featured') === 'true';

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

    return NextResponse.json({
      success: true,
      data: restaurants.map((r) => mapRestaurant(r, includeMenu)),
    });
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to load restaurants' } },
      { status: 500 }
    );
  }
}
