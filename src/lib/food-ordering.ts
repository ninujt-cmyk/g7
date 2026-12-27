/**
 * G7 Hotels Online Food Ordering Domain Types & Helpers
 * Shared across server API routes and client UI components.
 */

export type FulfillmentType = 'IN_ROOM' | 'PICKUP' | 'DELIVERY' | 'DINE_IN';

export type FoodOrderStatus =
  | 'CONFIRMED'
  | 'PREPARING'
  | 'QUALITY_CHECK'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'COMPLETED'
  | 'CANCELLED';

export type FoodPaymentMethod =
  | 'UPI_RAZORPAY'
  | 'CARD_RAZORPAY'
  | 'CHARGE_TO_ROOM'
  | 'PAY_ON_DELIVERY';

export interface DishVariant {
  id: string;
  name: string;
  priceDelta: number;
}

export interface DishAddon {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
}

export interface MenuItemDTO {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  course: string | null;
  dietary: string[];
  allergens: string[];
  tags: string[];
  image: string;
  featured: boolean;
  spicy: number;
  vegetarian: boolean;
  isVeg: boolean;
  isEgg: boolean;
  isJainAvailable: boolean;
  prepTimeMinutes: number;
  calories: number | null;
  servingSize: string | null;
  variants: DishVariant[];
  addons: DishAddon[];
  pairings: string[];
  ingredientKeys?: string[];
  orderable: boolean;
  available: boolean;
  sortOrder: number;
}

export interface RestaurantDTO {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  cuisine: string[];
  mealTypes: string[];
  images: string[];
  capacity: number;
  openingHours: Record<string, any>;
  todayHoursLabel: string;
  isOpen24x7: boolean;
  dressCode: string | null;
  priceRange: string;
  priceRangeSymbol: string;
  features: string[];
  dietaryOptions: string[];
  chef: {
    name: string;
    title: string;
    bio: string;
    image: string;
  } | null;
  featured: boolean;
  tableBookingEnabled: boolean;
  rating: number;
  reviewCount: number;
  dishCount?: number;
  menuItems?: MenuItemDTO[];
}

export interface SelectedAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartKey: string;
  menuItemId: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  image: string;
  basePrice: number;
  isVeg: boolean;
  isJainAvailable: boolean;
  prepTimeMinutes: number;
  variant: DishVariant | null;
  addons: SelectedAddon[];
  spiceLevel: 'Mild' | 'Medium' | 'Guntur Fiery' | null;
  isJain: boolean;
  specialNote: string;
  quantity: number;
  unitTotal: number;
}

export interface FoodOrderDTO {
  id: string;
  orderNumber: string;
  fulfillmentType: FulfillmentType;
  status: FoodOrderStatus;
  paymentMethod: FoodPaymentMethod;
  paymentStatus: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string | null;
  roomNumber: string | null;
  tableNumber: string | null;
  deliveryAddress: string | null;
  deliveryPincode: string | null;
  deliveryLandmark: string | null;
  isScheduled: boolean;
  scheduledFor: string | null;
  cutleryRequested: boolean;
  specialInstructions: string | null;
  promoCode: string | null;
  subtotal: number;
  discount: number;
  packagingFee: number;
  deliveryFee: number;
  gstAmount: number;
  tipAmount: number;
  totalAmount: number;
  currency: string;
  loyaltyPointsEarned: number;
  estimatedMinutes: number;
  createdAt: string;
  updatedAt: string;
  items: {
    id: string;
    menuItemId: string | null;
    restaurantId: string | null;
    restaurantName: string;
    itemName: string;
    unitPrice: number;
    variantName: string | null;
    variantPriceDelta: number;
    selectedAddons: SelectedAddon[];
    quantity: number;
    lineTotal: number;
    spiceLevel: string | null;
    dietaryNote: string | null;
    specialNote: string | null;
    isVeg: boolean;
    image: string | null;
  }[];
}

export const FULFILLMENT_META: Record<
  FulfillmentType,
  {
    id: FulfillmentType;
    label: string;
    shortLabel: string;
    tagline: string;
    etaLabel: string;
    packagingFee: number;
    baseDeliveryFee: number;
    freeDeliveryAbove: number;
  }
> = {
  IN_ROOM: {
    id: 'IN_ROOM',
    label: 'In-Room Dining',
    shortLabel: 'In-Room',
    tagline: 'Butler-style white-glove tray service to your suite',
    etaLabel: '25–35 min',
    packagingFee: 0,
    baseDeliveryFee: 0,
    freeDeliveryAbove: 0,
  },
  PICKUP: {
    id: 'PICKUP',
    label: 'Express Pickup',
    shortLabel: 'Pickup',
    tagline: 'Skip the highway wait at Merlapaka Toll Plaza',
    etaLabel: '18–25 min',
    packagingFee: 40,
    baseDeliveryFee: 0,
    freeDeliveryAbove: 0,
  },
  DELIVERY: {
    id: 'DELIVERY',
    label: 'Local Delivery',
    shortLabel: 'Delivery',
    tagline: 'Temperature-sealed gourmet delivery across Yerpedu & Srikalahasti',
    etaLabel: '35–50 min',
    packagingFee: 60,
    baseDeliveryFee: 75,
    freeDeliveryAbove: 1499,
  },
  DINE_IN: {
    id: 'DINE_IN',
    label: 'Table Order (QR)',
    shortLabel: 'Dine-In',
    tagline: 'Order seamlessly from your table with instant kitchen sync',
    etaLabel: '15–25 min',
    packagingFee: 0,
    baseDeliveryFee: 0,
    freeDeliveryAbove: 0,
  },
};

export const PROMO_CODES: Record<
  string,
  {
    code: string;
    label: string;
    type: 'percentage' | 'fixed';
    value: number;
    minOrder: number;
    maxDiscount?: number;
  }
> = {
  DIRECT10: {
    code: 'DIRECT10',
    label: '10% off direct orders above ₹999',
    type: 'percentage',
    value: 10,
    minOrder: 999,
    maxDiscount: 500,
  },
  FIRSTFEAST: {
    code: 'FIRSTFEAST',
    label: 'Flat ₹150 off above ₹799',
    type: 'fixed',
    value: 150,
    minOrder: 799,
  },
  G7ROYAL: {
    code: 'G7ROYAL',
    label: '15% off celebration feasts above ₹1,999',
    type: 'percentage',
    value: 15,
    minOrder: 1999,
    maxDiscount: 750,
  },
};

export const SERVICEABLE_PINCODES = [
  { code: '517619', area: 'Yerpedu / Merlapaka Toll Plaza' },
  { code: '517644', area: 'Srikalahasti Town' },
  { code: '517520', area: 'Renigunta Junction & Airport Road' },
  { code: '517501', area: 'Tirupati Central' },
  { code: '517502', area: 'Tirupati East' },
  { code: '517503', area: 'Tirupati West' },
  { code: '517507', area: 'Tirupati Alipiri Road' },
  { code: '517101', area: 'Chandragiri Corridor' },
];

export const ORDER_STATUS_META: Record<
  FoodOrderStatus,
  { label: string; description: string; step: number }
> = {
  CONFIRMED: {
    label: 'Order Confirmed',
    description: 'Received by G7 Culinary Desk and routed to the kitchen.',
    step: 1,
  },
  PREPARING: {
    label: 'Chef Preparing',
    description: 'Freshly prepared to order with heirloom spices & care.',
    step: 2,
  },
  QUALITY_CHECK: {
    label: 'Plating & Quality Seal',
    description: 'Temperature verified, garnished & sealed for freshness.',
    step: 3,
  },
  READY: {
    label: 'Ready for Service',
    description: 'Prepared and ready for pickup or table presentation.',
    step: 4,
  },
  OUT_FOR_DELIVERY: {
    label: 'On the Way',
    description: 'Our hospitality valet is heading to you right now.',
    step: 4,
  },
  COMPLETED: {
    label: 'Completed',
    description: 'Delivered & served. We hope you enjoyed every bite!',
    step: 5,
  },
  CANCELLED: {
    label: 'Cancelled',
    description: 'This order was cancelled. Contact concierge for assistance.',
    step: 0,
  },
};

export function parseJsonSafe<T>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

const PRICE_RANGE_MAP: Record<string, string> = {
  ONE: '$',
  TWO: '$$',
  THREE: '$$$',
  FOUR: '$$$$',
};

export function getPriceRangeSymbol(range: string): string {
  return PRICE_RANGE_MAP[range] || range || '$$$';
}

export function getTodayWeekdayKey(): string {
  return new Date()
    .toLocaleDateString('en-US', { weekday: 'long' })
    .toLowerCase();
}

export function getTodayHoursLabel(
  openingHours: Record<string, any> | null | undefined
): { label: string; isOpen24x7: boolean } {
  if (!openingHours) return { label: 'Open Today', isOpen24x7: false };

  const weekdays = openingHours.weekdays;
  const weekends = openingHours.weekends;
  const dayIndex = new Date().getDay();
  const isWeekend = dayIndex === 0 || dayIndex === 6;

  if (typeof weekdays === 'string') {
    const val = (isWeekend && typeof weekends === 'string' ? weekends : weekdays) || '';
    const is24 = val.toLowerCase().includes('24/7');
    return { label: val || 'Open Today', isOpen24x7: is24 };
  }

  const key = getTodayWeekdayKey();
  const entry = openingHours[key];
  if (entry && typeof entry === 'object') {
    if (entry.closed) return { label: 'Closed Today', isOpen24x7: false };
    if (entry.open && entry.close) {
      return { label: `${entry.open} – ${entry.close}`, isOpen24x7: false };
    }
  }

  return { label: '11:00 AM – 11:00 PM', isOpen24x7: false };
}

export function validatePromoCode(
  rawCode: string,
  subtotal: number
): { valid: boolean; code: string; discount: number; message: string } {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { valid: false, code: '', discount: 0, message: 'Enter a promo code' };
  }

  const promo = PROMO_CODES[code];
  if (!promo) {
    return {
      valid: false,
      code,
      discount: 0,
      message: 'Code not recognized. Try DIRECT10, FIRSTFEAST, or G7ROYAL.',
    };
  }

  if (subtotal < promo.minOrder) {
    const diff = Math.ceil(promo.minOrder - subtotal);
    return {
      valid: false,
      code,
      discount: 0,
      message: `Add ${formatINR(diff)} more to unlock ${code} (${promo.label}).`,
    };
  }

  let discount =
    promo.type === 'percentage' ? (subtotal * promo.value) / 100 : promo.value;
  if (promo.maxDiscount && discount > promo.maxDiscount) {
    discount = promo.maxDiscount;
  }
  discount = Math.round(discount);

  return {
    valid: true,
    code,
    discount,
    message: `${code} applied — you saved ${formatINR(discount)}!`,
  };
}

export function calculateOrderPricing(params: {
  subtotal: number;
  fulfillmentType: FulfillmentType;
  promoCode?: string | null;
  tipAmount?: number;
}) {
  const { subtotal, fulfillmentType, promoCode, tipAmount = 0 } = params;
  const meta = FULFILLMENT_META[fulfillmentType];

  const promoResult = promoCode
    ? validatePromoCode(promoCode, subtotal)
    : { valid: false, code: '', discount: 0, message: '' };

  const discount = promoResult.valid ? promoResult.discount : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  const packagingFee = subtotal > 0 ? meta.packagingFee : 0;
  const deliveryFee =
    subtotal > 0 && fulfillmentType === 'DELIVERY'
      ? subtotal >= meta.freeDeliveryAbove
        ? 0
        : meta.baseDeliveryFee
      : 0;

  // Restaurant GST in India: 5%
  const gstAmount = subtotal > 0 ? Math.round((discountedSubtotal + packagingFee) * 0.05) : 0;
  const safeTip = Math.max(0, Math.round(tipAmount));
  const totalAmount = discountedSubtotal + packagingFee + deliveryFee + gstAmount + safeTip;

  // G7 Rewards: 5 points per ₹100 spent (before tip/tax)
  const loyaltyPointsEarned = Math.floor(discountedSubtotal / 100) * 5;

  return {
    subtotal: Math.round(subtotal),
    discount,
    promoValid: promoResult.valid,
    promoMessage: promoResult.message,
    packagingFee,
    deliveryFee,
    freeDeliveryUnlocked:
      fulfillmentType === 'DELIVERY' && subtotal >= meta.freeDeliveryAbove,
    amountForFreeDelivery:
      fulfillmentType === 'DELIVERY'
        ? Math.max(0, meta.freeDeliveryAbove - subtotal)
        : 0,
    gstAmount,
    tipAmount: safeTip,
    totalAmount: Math.round(totalAmount),
    loyaltyPointsEarned,
  };
}

export function buildCartKey(params: {
  menuItemId: string;
  variantId?: string | null;
  addonIds?: string[];
  spiceLevel?: string | null;
  isJain?: boolean;
  specialNote?: string;
}): string {
  const addonsPart = [...(params.addonIds || [])].sort().join(',');
  return [
    params.menuItemId,
    params.variantId || 'base',
    addonsPart || 'no-addons',
    params.spiceLevel || 'default',
    params.isJain ? 'jain' : 'std',
    (params.specialNote || '').trim().toLowerCase().slice(0, 40),
  ].join('::');
}

export function mapMenuItem(row: any, restaurantName = ''): MenuItemDTO {
  return {
    id: row.id,
    restaurantId: row.restaurantId,
    restaurantName: restaurantName || row.restaurant?.name || 'G7 Kitchen',
    name: row.name,
    description: row.description,
    price: row.price,
    currency: row.currency || 'INR',
    category: row.category,
    course: row.course || null,
    dietary: parseJsonSafe<string[]>(row.dietary, []),
    allergens: parseJsonSafe<string[]>(row.allergens, []),
    tags: parseJsonSafe<string[]>(row.tags, []),
    image: row.image || '/images/dining/fine-dining.jpg',
    featured: Boolean(row.featured),
    spicy: typeof row.spicy === 'number' ? row.spicy : 0,
    vegetarian: Boolean(row.vegetarian),
    isVeg: row.isVeg !== undefined ? Boolean(row.isVeg) : Boolean(row.vegetarian),
    isEgg: Boolean(row.isEgg),
    isJainAvailable: Boolean(row.isJainAvailable),
    prepTimeMinutes: row.prepTimeMinutes || 20,
    calories: row.calories ?? null,
    servingSize: row.servingSize || null,
    variants: parseJsonSafe<DishVariant[]>(row.variants, []),
    addons: parseJsonSafe<DishAddon[]>(row.addons, []),
    pairings: parseJsonSafe<string[]>(row.pairings, []),
    ingredientKeys: Array.isArray(row.ingredientKeys) ? row.ingredientKeys : undefined,
    orderable: row.orderable !== undefined ? Boolean(row.orderable) : true,
    available: row.available !== undefined ? Boolean(row.available) : true,
    sortOrder: row.sortOrder || 0,
  };
}

export function mapRestaurant(row: any, includeMenu = false): RestaurantDTO {
  const hours = parseJsonSafe<Record<string, any>>(row.openingHours, {});
  const todayInfo = getTodayHoursLabel(hours);
  const symbol = getPriceRangeSymbol(row.priceRange);

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    shortDescription: row.shortDescription,
    cuisine: parseJsonSafe<string[]>(row.cuisine, []),
    mealTypes: parseJsonSafe<string[]>(row.mealTypes, []),
    images: parseJsonSafe<string[]>(row.images, ['/images/dining/fine-dining.jpg']),
    capacity: row.capacity || 60,
    openingHours: hours,
    todayHoursLabel: todayInfo.label,
    isOpen24x7: todayInfo.isOpen24x7,
    dressCode: row.dressCode || null,
    priceRange: row.priceRange,
    priceRangeSymbol: symbol,
    features: parseJsonSafe<string[]>(row.features, []),
    dietaryOptions: parseJsonSafe<string[]>(row.dietaryOptions, []),
    chef: row.chefName
      ? {
          name: row.chefName,
          title: row.chefTitle || 'Chef',
          bio: row.chefBio || '',
          image: row.chefImage || '/images/dining/fine-dining.jpg',
        }
      : null,
    featured: Boolean(row.featured),
    tableBookingEnabled: Boolean(row.tableBookingEnabled),
    rating: row.name.includes('Golden Leaf') ? 4.9 : row.name.includes('Lotus') ? 4.7 : 4.8,
    reviewCount: row.name.includes('Golden Leaf') ? 312 : row.name.includes('Lotus') ? 428 : 196,
    dishCount: Array.isArray(row.menuItems) ? row.menuItems.length : row._count?.menuItems,
    menuItems: includeMenu && Array.isArray(row.menuItems)
      ? row.menuItems.map((m: any) => mapMenuItem(m, row.name))
      : undefined,
  };
}
