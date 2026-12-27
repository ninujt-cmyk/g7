import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { mapMenuItem, type MenuItemDTO } from '@/lib/food-ordering';
import {
  FALLBACK_MENU_ITEMS,
  getFallbackAvailabilityMap,
} from '@/lib/food-fallback-data';

function filterMenuItems(
  list: MenuItemDTO[],
  params: {
    restaurantId: string | null;
    category: string | null;
    vegOnly: boolean;
    jainOnly: boolean;
    featuredOnly: boolean;
    query: string;
  }
) {
  const { restaurantId, category, vegOnly, jainOnly, featuredOnly, query } = params;
  return list.filter((item) => {
    if (restaurantId && restaurantId !== 'all' && item.restaurantId !== restaurantId) {
      return false;
    }
    if (category && category !== 'all' && item.category !== category) {
      return false;
    }
    if (vegOnly && !item.isVeg) return false;
    if (jainOnly && !item.isJainAvailable) return false;
    if (featuredOnly && !item.featured) return false;
    if (query) {
      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.restaurantName.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query)) ||
        item.dietary.some((d) => d.toLowerCase().includes(query))
      );
    }
    return true;
  });
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const restaurantId = sp.get('restaurantId');
  const category = sp.get('category');
  const vegOnly = sp.get('vegOnly') === 'true';
  const jainOnly = sp.get('jainOnly') === 'true';
  const featuredOnly = sp.get('featured') === 'true';
  const query = sp.get('q')?.trim().toLowerCase() || '';

  try {
    const rows = await db.menuItem.findMany({
      where: {
        orderable: true,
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

    if (rows.length > 0 || (await db.menuItem.count()) > 0) {
      const ingByName = new Map(FALLBACK_MENU_ITEMS.map((f) => [f.name.toLowerCase(), f.ingredientKeys]));
      let items: MenuItemDTO[] = rows.map((row) => {
        const dto = mapMenuItem(row, row.restaurant?.name);
        return { ...dto, ingredientKeys: ingByName.get(dto.name.toLowerCase()) };
      });
      if (query) {
        items = filterMenuItems(items, {
          restaurantId: null,
          category: null,
          vegOnly: false,
          jainOnly: false,
          featuredOnly: false,
          query,
        });
      }
      const categories = Array.from(new Set(items.map((i) => i.category)));
      return NextResponse.json({
        success: true,
        data: items,
        meta: { total: items.length, categories },
      });
    }
  } catch (error) {
    console.warn('Database unavailable in /api/menu, using fallback catalog:', error);
  }

  const availMap = getFallbackAvailabilityMap();
  const baseList = FALLBACK_MENU_ITEMS.map((m) => ({
    ...m,
    available: availMap.has(m.id) ? Boolean(availMap.get(m.id)) : m.available,
  }));
  const items = filterMenuItems(baseList, {
    restaurantId,
    category,
    vegOnly,
    jainOnly,
    featuredOnly,
    query,
  });
  const categories = Array.from(new Set(items.map((i) => i.category)));

  return NextResponse.json({
    success: true,
    data: items,
    meta: { total: items.length, categories, source: 'fallback' },
  });
}
