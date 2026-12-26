'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  buildCartKey,
  type CartItem,
  type DishVariant,
  type FulfillmentType,
  type MenuItemDTO,
  type SelectedAddon,
} from '@/lib/food-ordering';

interface AddItemInput {
  item: MenuItemDTO;
  variant?: DishVariant | null;
  addons?: SelectedAddon[];
  spiceLevel?: 'Mild' | 'Medium' | 'Guntur Fiery' | null;
  isJain?: boolean;
  specialNote?: string;
  quantity?: number;
}

interface FoodCartState {
  items: CartItem[];
  fulfillmentType: FulfillmentType;
  roomNumber: string;
  tableNumber: string;
  deliveryPincode: string;
  isScheduled: boolean;
  scheduledFor: string;
  cutleryRequested: boolean;
  promoCode: string;
  tipAmount: number;
  isCartOpen: boolean;
  recentOrderNumbers: string[];

  addItem: (input: AddItemInput) => void;
  incrementItem: (cartKey: string) => void;
  decrementItem: (cartKey: string) => void;
  removeItem: (cartKey: string) => void;
  decrementDishByMenuId: (menuItemId: string) => void;
  getDishTotalQty: (menuItemId: string) => number;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getEstimatedPrepMinutes: () => number;
  clearCart: () => void;

  setFulfillmentType: (mode: FulfillmentType) => void;
  setRoomNumber: (room: string) => void;
  setTableNumber: (table: string) => void;
  setDeliveryPincode: (pin: string) => void;
  setSchedule: (isScheduled: boolean, scheduledFor?: string) => void;
  setCutleryRequested: (val: boolean) => void;
  setPromoCode: (code: string) => void;
  setTipAmount: (tip: number) => void;
  setCartOpen: (open: boolean) => void;
  addRecentOrderNumber: (orderNumber: string) => void;
}

export const useFoodCartStore = create<FoodCartState>()(
  persist(
    (set, get) => ({
      items: [],
      fulfillmentType: 'IN_ROOM',
      roomNumber: '',
      tableNumber: '',
      deliveryPincode: '517619',
      isScheduled: false,
      scheduledFor: '',
      cutleryRequested: true,
      promoCode: '',
      tipAmount: 0,
      isCartOpen: false,
      recentOrderNumbers: [],

      addItem: ({
        item,
        variant = null,
        addons = [],
        spiceLevel = null,
        isJain = false,
        specialNote = '',
        quantity = 1,
      }) => {
        const chosenVariant = variant ?? (item.variants?.[0] || null);
        const addonTotal = addons.reduce((acc, a) => acc + a.price, 0);
        const variantDelta = chosenVariant ? chosenVariant.priceDelta : 0;
        const unitTotal = item.price + variantDelta + addonTotal;

        const cartKey = buildCartKey({
          menuItemId: item.id,
          variantId: chosenVariant?.id,
          addonIds: addons.map((a) => a.id),
          spiceLevel,
          isJain,
          specialNote,
        });

        set((state) => {
          const existing = state.items.find((ci) => ci.cartKey === cartKey);
          if (existing) {
            return {
              items: state.items.map((ci) =>
                ci.cartKey === cartKey
                  ? { ...ci, quantity: ci.quantity + quantity }
                  : ci
              ),
            };
          }

          const newEntry: CartItem = {
            cartKey,
            menuItemId: item.id,
            restaurantId: item.restaurantId,
            restaurantName: item.restaurantName,
            name: item.name,
            image: item.image,
            basePrice: item.price,
            isVeg: item.isVeg,
            isJainAvailable: item.isJainAvailable,
            prepTimeMinutes: item.prepTimeMinutes,
            variant: chosenVariant,
            addons,
            spiceLevel,
            isJain,
            specialNote: specialNote.trim(),
            quantity,
            unitTotal,
          };

          return { items: [...state.items, newEntry] };
        });
      },

      incrementItem: (cartKey) =>
        set((state) => ({
          items: state.items.map((ci) =>
            ci.cartKey === cartKey ? { ...ci, quantity: ci.quantity + 1 } : ci
          ),
        })),

      decrementItem: (cartKey) =>
        set((state) => ({
          items: state.items
            .map((ci) =>
              ci.cartKey === cartKey ? { ...ci, quantity: ci.quantity - 1 } : ci
            )
            .filter((ci) => ci.quantity > 0),
        })),

      removeItem: (cartKey) =>
        set((state) => ({
          items: state.items.filter((ci) => ci.cartKey !== cartKey),
        })),

      decrementDishByMenuId: (menuItemId) =>
        set((state) => {
          const matches = state.items.filter((ci) => ci.menuItemId === menuItemId);
          if (matches.length === 0) return state;
          const target = matches[matches.length - 1];
          return {
            items: state.items
              .map((ci) =>
                ci.cartKey === target.cartKey
                  ? { ...ci, quantity: ci.quantity - 1 }
                  : ci
              )
              .filter((ci) => ci.quantity > 0),
          };
        }),

      getDishTotalQty: (menuItemId) =>
        get()
          .items.filter((ci) => ci.menuItemId === menuItemId)
          .reduce((sum, ci) => sum + ci.quantity, 0),

      getTotalItems: () => get().items.reduce((sum, ci) => sum + ci.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((sum, ci) => sum + ci.unitTotal * ci.quantity, 0),

      getEstimatedPrepMinutes: () => {
        const items = get().items;
        if (items.length === 0) return 25;
        const maxPrep = Math.max(...items.map((i) => i.prepTimeMinutes || 20));
        const modeBuffer =
          get().fulfillmentType === 'DELIVERY'
            ? 20
            : get().fulfillmentType === 'IN_ROOM'
            ? 8
            : get().fulfillmentType === 'PICKUP'
            ? 3
            : 0;
        return maxPrep + modeBuffer;
      },

      clearCart: () => set({ items: [], promoCode: '', tipAmount: 0 }),

      setFulfillmentType: (mode) => set({ fulfillmentType: mode }),
      setRoomNumber: (room) => set({ roomNumber: room }),
      setTableNumber: (table) => set({ tableNumber: table }),
      setDeliveryPincode: (pin) => set({ deliveryPincode: pin }),
      setSchedule: (isScheduled, scheduledFor = '') =>
        set({ isScheduled, scheduledFor }),
      setCutleryRequested: (val) => set({ cutleryRequested: val }),
      setPromoCode: (code) => set({ promoCode: code.toUpperCase() }),
      setTipAmount: (tip) => set({ tipAmount: tip }),
      setCartOpen: (open) => set({ isCartOpen: open }),
      addRecentOrderNumber: (orderNumber) =>
        set((state) => ({
          recentOrderNumbers: [
            orderNumber,
            ...state.recentOrderNumbers.filter((n) => n !== orderNumber),
          ].slice(0, 6),
        })),
    }),
    {
      name: 'g7-food-cart-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        fulfillmentType: state.fulfillmentType,
        roomNumber: state.roomNumber,
        tableNumber: state.tableNumber,
        deliveryPincode: state.deliveryPincode,
        isScheduled: state.isScheduled,
        scheduledFor: state.scheduledFor,
        cutleryRequested: state.cutleryRequested,
        promoCode: state.promoCode,
        tipAmount: state.tipAmount,
        recentOrderNumbers: state.recentOrderNumbers,
      }),
    }
  )
);
