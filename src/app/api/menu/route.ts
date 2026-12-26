import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { mapMenuItem } from '@/lib/food-ordering';

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const restaurantId = sp.get('restaurantId');
    const category = sp.get('category');
    const vegOnly = sp.get('vegOnly') === 'true';
    const jainOnly = sp.get('jainOnly') === 'true';
    const featuredOnly = sp.get('featured') === 'true';
    const includeUnavailable = sp.get('includeUnavailable') === 'true';
    const query = sp.get('q')?.trim().toLowerCase() || '';

    const rows = await db.menuItem.findMany({
      where: {
        orderable: true,
        ...(includeUnavailable ? {} : {}),
        ...(restaurantId && restaurantId !== 'all' ? { restaurantId } : {}),
        ...(category && category !== 'all' ? { category } : {}),
        ...(vegOnly ? { isVeg: true } : {}),
        ...(jainOnly ? { isJainAvailable: true } : {}),
        ...(featuredOnly ? { featured: true } : {}),
      },
      include: {
        restaurant: {
          select: { id: true, name: true },
        },
      },
      orderBy: [{ sortOrder: 'asc' }, { featured: 'desc' }, { name: 'asc' }],
    });

    let items = rows.map((row) => mapMenuItem(row, row.restaurant?.name));

    if (query) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.restaurantName.toLowerCase().includes(query) ||
          item.tags.some((t) => t.toLowerCase().includes(query)) ||
          item.dietary.some((d) => d.toLowerCase().includes(query))
      );
    }

    const categories = Array.from(new Set(items.map((i) => i.category)));

    return NextResponse.json({
      success: true,
      data: items,
      meta: { total: items.length, categories },
    });
  } catch (error) {
    console.error('Error fetching menu:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to load menu' } },
      { status: 500 }
    );
  }
}
