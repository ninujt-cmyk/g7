import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { randomBytes } from 'crypto';
import { db } from '@/lib/db';
import {
  calculateOrderPricing,
  parseJsonSafe,
  type DishAddon,
  type DishVariant,
  type FoodOrderDTO,
  type SelectedAddon,
} from '@/lib/food-ordering';
import {
  FALLBACK_MENU_ITEMS,
  getFallbackAvailabilityMap,
  getFallbackOrderStore,
} from '@/lib/food-fallback-data';

const createOrderSchema = z.object({
  fulfillmentType: z.enum(['IN_ROOM', 'PICKUP', 'DELIVERY', 'DINE_IN']),
  paymentMethod: z.enum([
    'UPI_RAZORPAY',
    'CARD_RAZORPAY',
    'CHARGE_TO_ROOM',
    'PAY_ON_DELIVERY',
  ]),
  guestName: z.string().trim().min(2, 'Please enter your name').max(120),
  guestPhone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid mobile number')
    .max(20),
  guestEmail: z.string().trim().email().optional().or(z.literal('')),
  roomNumber: z.string().trim().max(20).optional(),
  tableNumber: z.string().trim().max(20).optional(),
  deliveryAddress: z.string().trim().max(300).optional(),
  deliveryPincode: z.string().trim().max(12).optional(),
  deliveryLandmark: z.string().trim().max(150).optional(),
  isScheduled: z.boolean().optional().default(false),
  scheduledFor: z.string().trim().max(80).optional(),
  cutleryRequested: z.boolean().optional().default(true),
  specialInstructions: z.string().trim().max(400).optional(),
  promoCode: z.string().trim().max(32).optional(),
  tipAmount: z.number().min(0).max(5000).optional().default(0),
  items: z
    .array(
      z.object({
        menuItemId: z.string().min(1),
        quantity: z.number().int().min(1).max(25),
        variantId: z.string().nullable().optional(),
        addonIds: z.array(z.string()).optional().default([]),
        spiceLevel: z.string().nullable().optional(),
        isJain: z.boolean().optional().default(false),
        specialNote: z.string().max(200).optional(),
      })
    )
    .min(1, 'Your order bag is empty'),
});

function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = randomBytes(2).toString('hex').toUpperCase();
  return `G7F-${y}${m}${d}-${rand}`;
}

export function serializeOrder(order: any): FoodOrderDTO {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    fulfillmentType: order.fulfillmentType,
    status: order.status,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    guestName: order.guestName,
    guestPhone: order.guestPhone,
    guestEmail: order.guestEmail ?? null,
    roomNumber: order.roomNumber ?? null,
    tableNumber: order.tableNumber ?? null,
    deliveryAddress: order.deliveryAddress ?? null,
    deliveryPincode: order.deliveryPincode ?? null,
    deliveryLandmark: order.deliveryLandmark ?? null,
    isScheduled: Boolean(order.isScheduled),
    scheduledFor: order.scheduledFor ?? null,
    cutleryRequested: Boolean(order.cutleryRequested),
    specialInstructions: order.specialInstructions ?? null,
    promoCode: order.promoCode ?? null,
    subtotal: order.subtotal,
    discount: order.discount,
    packagingFee: order.packagingFee,
    deliveryFee: order.deliveryFee,
    gstAmount: order.gstAmount,
    tipAmount: order.tipAmount,
    totalAmount: order.totalAmount,
    currency: order.currency || 'INR',
    loyaltyPointsEarned: order.loyaltyPointsEarned || 0,
    estimatedMinutes: order.estimatedMinutes || 30,
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    items: (order.items || []).map((item: any) => ({
      id: item.id,
      menuItemId: item.menuItemId ?? null,
      restaurantId: item.restaurantId ?? null,
      restaurantName: item.restaurantName,
      itemName: item.itemName,
      unitPrice: item.unitPrice,
      variantName: item.variantName ?? null,
      variantPriceDelta: item.variantPriceDelta || 0,
      selectedAddons: parseJsonSafe<SelectedAddon[]>(item.selectedAddons, []),
      quantity: item.quantity,
      lineTotal: item.lineTotal,
      spiceLevel: item.spiceLevel ?? null,
      dietaryNote: item.dietaryNote ?? null,
      specialNote: item.specialNote ?? null,
      isVeg: Boolean(item.isVeg),
      image: item.image ?? null,
    })),
  };
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const status = sp.get('status');
  const fulfillmentType = sp.get('fulfillmentType');
  const q = sp.get('q')?.trim().toLowerCase();

  let dbOrders: FoodOrderDTO[] = [];
  let dbHealthy = false;
  try {
    const orders = await db.foodOrder.findMany({
      where: {
        ...(status && status !== 'ALL' ? { status: status as any } : {}),
        ...(fulfillmentType && fulfillmentType !== 'ALL'
          ? { fulfillmentType: fulfillmentType as any }
          : {}),
      },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    dbOrders = orders.map(serializeOrder);
    dbHealthy = true;
  } catch (error) {
    console.warn('Database unavailable in GET /api/orders, using fallback store:', error);
  }

  const fallbackOrders = Array.from(getFallbackOrderStore().values());
  const seen = new Set(dbOrders.map((o) => o.orderNumber));
  let combined = [
    ...dbOrders,
    ...fallbackOrders.filter((o) => !seen.has(o.orderNumber)),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (status && status !== 'ALL') {
    combined = combined.filter((o) => o.status === status);
  }
  if (fulfillmentType && fulfillmentType !== 'ALL') {
    combined = combined.filter((o) => o.fulfillmentType === fulfillmentType);
  }
  if (q) {
    combined = combined.filter(
      (o) =>
        o.orderNumber.toLowerCase().includes(q) ||
        o.guestName.toLowerCase().includes(q) ||
        o.guestPhone.toLowerCase().includes(q) ||
        (o.roomNumber && o.roomNumber.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({
    success: true,
    data: combined,
    meta: dbHealthy ? undefined : { source: 'fallback' },
  });
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = createOrderSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message || 'Please check your order details',
            issues: parsed.error.issues,
          },
        },
        { status: 400 }
      );
    }

    const input = parsed.data;

    if (input.fulfillmentType === 'IN_ROOM' && !input.roomNumber?.trim()) {
      return NextResponse.json(
        { success: false, error: { code: 'ROOM_REQUIRED', message: 'Please enter your room / suite number for in-room dining.' } },
        { status: 400 }
      );
    }
    if (input.fulfillmentType === 'DINE_IN' && !input.tableNumber?.trim()) {
      return NextResponse.json(
        { success: false, error: { code: 'TABLE_REQUIRED', message: 'Please enter your table number.' } },
        { status: 400 }
      );
    }
    if (input.fulfillmentType === 'DELIVERY' && !input.deliveryAddress?.trim()) {
      return NextResponse.json(
        { success: false, error: { code: 'ADDRESS_REQUIRED', message: 'Please enter your delivery address.' } },
        { status: 400 }
      );
    }

    const uniqueMenuIds = Array.from(new Set(input.items.map((i) => i.menuItemId)));
    let useFallback = false;
    let dbMenuItems: any[] = [];
    try {
      dbMenuItems = await db.menuItem.findMany({
        where: { id: { in: uniqueMenuIds } },
        include: { restaurant: { select: { id: true, name: true } } },
      });
      if (dbMenuItems.length === 0) useFallback = true;
    } catch (error) {
      console.warn('DB unavailable in POST /api/orders, using fallback catalog:', error);
      useFallback = true;
    }

    const availMap = getFallbackAvailabilityMap();
    const fallbackMap = new Map(
      FALLBACK_MENU_ITEMS.map((m) => [
        m.id,
        {
          id: m.id,
          restaurantId: m.restaurantId,
          restaurant: { id: m.restaurantId, name: m.restaurantName },
          name: m.name,
          price: m.price,
          isVeg: m.isVeg,
          image: m.image,
          prepTimeMinutes: m.prepTimeMinutes,
          orderable: m.orderable,
          available: availMap.has(m.id) ? Boolean(availMap.get(m.id)) : m.available,
          variants: JSON.stringify(m.variants),
          addons: JSON.stringify(m.addons),
        },
      ])
    );

    const dbMap = new Map(dbMenuItems.map((m) => [m.id, m]));

    let subtotal = 0;
    let maxPrepMinutes = 18;
    const orderItemsData: Array<{
      menuItemId: string;
      restaurantId: string;
      restaurantName: string;
      itemName: string;
      unitPrice: number;
      variantName: string | null;
      variantPriceDelta: number;
      selectedAddons: string;
      quantity: number;
      lineTotal: number;
      spiceLevel: string | null;
      dietaryNote: string | null;
      specialNote: string | null;
      isVeg: boolean;
      image: string | null;
    }> = [];

    for (const line of input.items) {
      const itemRecord = dbMap.get(line.menuItemId) || fallbackMap.get(line.menuItemId);
      if (!dbMap.has(line.menuItemId)) {
        useFallback = true;
      }
      if (!itemRecord) {
        return NextResponse.json(
          { success: false, error: { code: 'ITEM_NOT_FOUND', message: 'One or more dishes are no longer available. Please refresh your menu.' } },
          { status: 400 }
        );
      }
      if (!itemRecord.available || !itemRecord.orderable) {
        return NextResponse.json(
          { success: false, error: { code: 'ITEM_UNAVAILABLE', message: `${itemRecord.name} is currently sold out. Please remove it to proceed.` } },
          { status: 409 }
        );
      }

      const variants = parseJsonSafe<DishVariant[]>(itemRecord.variants, []);
      const addonsCatalog = parseJsonSafe<DishAddon[]>(itemRecord.addons, []);

      const selectedVariant = line.variantId
        ? variants.find((v) => v.id === line.variantId) || null
        : variants[0] || null;

      const selectedAddons: SelectedAddon[] = [];
      for (const aid of line.addonIds || []) {
        const found = addonsCatalog.find((a) => a.id === aid);
        if (found) {
          selectedAddons.push({ id: found.id, name: found.name, price: found.price });
        }
      }

      const variantDelta = selectedVariant ? selectedVariant.priceDelta : 0;
      const addonsPrice = selectedAddons.reduce((sum, a) => sum + a.price, 0);
      const unitWithMods = itemRecord.price + variantDelta + addonsPrice;
      const lineTotal = unitWithMods * line.quantity;

      subtotal += lineTotal;
      if ((itemRecord.prepTimeMinutes || 20) > maxPrepMinutes) {
        maxPrepMinutes = itemRecord.prepTimeMinutes || 20;
      }

      orderItemsData.push({
        menuItemId: itemRecord.id,
        restaurantId: itemRecord.restaurantId,
        restaurantName: itemRecord.restaurant?.name || 'G7 Kitchen',
        itemName: itemRecord.name,
        unitPrice: itemRecord.price,
        variantName: selectedVariant?.name || null,
        variantPriceDelta: variantDelta,
        selectedAddons: JSON.stringify(selectedAddons),
        quantity: line.quantity,
        lineTotal,
        spiceLevel: line.spiceLevel || null,
        dietaryNote: line.isJain ? 'Jain / Satvik (No Onion, No Garlic)' : null,
        specialNote: line.specialNote?.trim() || null,
        isVeg: itemRecord.isVeg,
        image: itemRecord.image || '/images/dining/fine-dining.jpg',
      });
    }

    const pricing = calculateOrderPricing({
      subtotal,
      fulfillmentType: input.fulfillmentType,
      promoCode: input.promoCode || null,
      tipAmount: input.tipAmount || 0,
    });

    const modeBuffer =
      input.fulfillmentType === 'DELIVERY'
        ? 20
        : input.fulfillmentType === 'IN_ROOM'
        ? 8
        : input.fulfillmentType === 'PICKUP'
        ? 3
        : 0;
    const estimatedMinutes = maxPrepMinutes + modeBuffer;
    const orderNumber = generateOrderNumber();

    const isOnlineGateway =
      input.paymentMethod === 'UPI_RAZORPAY' || input.paymentMethod === 'CARD_RAZORPAY';

    if (!useFallback) {
      try {
        const created = await db.foodOrder.create({
          data: {
            orderNumber,
            fulfillmentType: input.fulfillmentType,
            status: 'CONFIRMED',
            paymentMethod: input.paymentMethod,
            paymentStatus: 'PENDING',
            paymentReference: isOnlineGateway
              ? `RZP_PENDING_${orderNumber}`
              : input.paymentMethod === 'CHARGE_TO_ROOM'
              ? `FOLIO_RM_${input.roomNumber || 'NA'}`
              : null,
            guestName: input.guestName,
            guestPhone: input.guestPhone,
            guestEmail: input.guestEmail || null,
            roomNumber: input.roomNumber || null,
            tableNumber: input.tableNumber || null,
            deliveryAddress: input.deliveryAddress || null,
            deliveryPincode: input.deliveryPincode || null,
            deliveryLandmark: input.deliveryLandmark || null,
            isScheduled: Boolean(input.isScheduled && input.scheduledFor),
            scheduledFor: input.isScheduled ? input.scheduledFor || null : null,
            cutleryRequested: input.cutleryRequested,
            specialInstructions: input.specialInstructions || null,
            promoCode: pricing.promoValid ? input.promoCode?.trim().toUpperCase() : null,
            subtotal: pricing.subtotal,
            discount: pricing.discount,
            packagingFee: pricing.packagingFee,
            deliveryFee: pricing.deliveryFee,
            gstAmount: pricing.gstAmount,
            tipAmount: pricing.tipAmount,
            totalAmount: pricing.totalAmount,
            currency: 'INR',
            loyaltyPointsEarned: pricing.loyaltyPointsEarned,
            estimatedMinutes,
            items: {
              create: orderItemsData,
            },
          },
          include: { items: true },
        });

        return NextResponse.json(
          {
            success: true,
            data: serializeOrder(created),
            paymentMeta: isOnlineGateway
              ? {
                  provider: 'razorpay',
                  configured: Boolean(
                    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
                  ),
                  note: 'Online payment confirmation awaits live Razorpay keys; order is safely reserved at the G7 Culinary Desk.',
                }
              : null,
          },
          { status: 201 }
        );
      } catch (err) {
        console.warn('DB write failed in POST /api/orders, storing in fallback store:', err);
      }
    }

    const nowIso = new Date().toISOString();
    const memoryOrder: FoodOrderDTO = {
      id: `mem-${orderNumber}`,
      orderNumber,
      fulfillmentType: input.fulfillmentType,
      status: 'CONFIRMED',
      paymentMethod: input.paymentMethod,
      paymentStatus: 'PENDING',
      guestName: input.guestName,
      guestPhone: input.guestPhone,
      guestEmail: input.guestEmail || null,
      roomNumber: input.roomNumber || null,
      tableNumber: input.tableNumber || null,
      deliveryAddress: input.deliveryAddress || null,
      deliveryPincode: input.deliveryPincode || null,
      deliveryLandmark: input.deliveryLandmark || null,
      isScheduled: Boolean(input.isScheduled && input.scheduledFor),
      scheduledFor: input.isScheduled ? input.scheduledFor || null : null,
      cutleryRequested: input.cutleryRequested,
      specialInstructions: input.specialInstructions || null,
      promoCode: pricing.promoValid ? input.promoCode?.trim().toUpperCase() || null : null,
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      packagingFee: pricing.packagingFee,
      deliveryFee: pricing.deliveryFee,
      gstAmount: pricing.gstAmount,
      tipAmount: pricing.tipAmount,
      totalAmount: pricing.totalAmount,
      currency: 'INR',
      loyaltyPointsEarned: pricing.loyaltyPointsEarned,
      estimatedMinutes,
      createdAt: nowIso,
      updatedAt: nowIso,
      items: orderItemsData.map((item, idx) => ({
        id: `mem-item-${idx}`,
        menuItemId: item.menuItemId,
        restaurantId: item.restaurantId,
        restaurantName: item.restaurantName,
        itemName: item.itemName,
        unitPrice: item.unitPrice,
        variantName: item.variantName,
        variantPriceDelta: item.variantPriceDelta,
        selectedAddons: parseJsonSafe<SelectedAddon[]>(item.selectedAddons, []),
        quantity: item.quantity,
        lineTotal: item.lineTotal,
        spiceLevel: item.spiceLevel,
        dietaryNote: item.dietaryNote,
        specialNote: item.specialNote,
        isVeg: item.isVeg,
        image: item.image,
      })),
    };

    getFallbackOrderStore().set(orderNumber, memoryOrder);

    return NextResponse.json(
      {
        success: true,
        data: memoryOrder,
        meta: { source: 'fallback' },
        paymentMeta: isOnlineGateway
          ? {
              provider: 'razorpay',
              configured: false,
              note: 'Order reserved in live demo mode. Connect a hosted database and Razorpay keys for persistence and online capture.',
            }
          : null,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating food order:', error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Unable to place your order right now. Please try again or call +91 94917 08080.',
        },
      },
      { status: 500 }
    );
  }
}
