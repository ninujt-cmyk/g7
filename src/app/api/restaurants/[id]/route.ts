import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { mapRestaurant } from '@/lib/food-ordering';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const restaurant = await db.restaurant.findUnique({
      where: { id },
      include: {
        menuItems: {
          orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        },
      },
    });

    if (!restaurant) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Restaurant not found' } },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: mapRestaurant(restaurant, true),
    });
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to load restaurant' } },
      { status: 500 }
    );
  }
}
