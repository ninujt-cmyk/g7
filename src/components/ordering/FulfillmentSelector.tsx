'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BedDouble,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  FULFILLMENT_META,
  SERVICEABLE_PINCODES,
  type FulfillmentType,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';

const MODE_ICONS: Record<FulfillmentType, React.ElementType> = {
  IN_ROOM: BedDouble,
  PICKUP: ShoppingBag,
  DELIVERY: Truck,
  DINE_IN: UtensilsCrossed,
};

export function FulfillmentSelector() {
  const {
    fulfillmentType,
    setFulfillmentType,
    roomNumber,
    setRoomNumber,
    tableNumber,
    setTableNumber,
    deliveryPincode,
    setDeliveryPincode,
  } = useFoodCartStore();

  const [pinFocused, setPinFocused] = useState(false);

  const modes: FulfillmentType[] = ['IN_ROOM', 'PICKUP', 'DELIVERY', 'DINE_IN'];
  const activeMeta = FULFILLMENT_META[fulfillmentType];
  const matchedPin = SERVICEABLE_PINCODES.find(
    (p) => p.code === deliveryPincode.trim()
  );

  return (
    <div className="bg-white border border-g7-gold/25 rounded-2xl shadow-lg p-3 sm:p-4">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Sliding Mode Pill Bar */}
        <div
          role="tablist"
          aria-label="Order fulfillment mode"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-g7-ivory p-1.5 rounded-xl flex-1"
        >
          {modes.map((mode) => {
            const meta = FULFILLMENT_META[mode];
            const Icon = MODE_ICONS[mode];
            const active = fulfillmentType === mode;
            return (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFulfillmentType(mode)}
                className={cn(
                  'relative flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-colors cursor-pointer z-0',
                  active
                    ? 'text-g7-ivory'
                    : 'text-g7-charcoal/70 hover:text-g7-charcoal'
                )}
              >
                {active && (
                  <motion.div
                    layoutId="g7-fulfillment-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-g7-charcoal rounded-lg shadow-md -z-10 border border-g7-gold/40"
                  />
                )}
                <Icon
                  className={cn(
                    'w-4 h-4 shrink-0',
                    active ? 'text-g7-gold' : 'text-g7-charcoal/55'
                  )}
                />
                <span className="truncate">{meta.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Contextual Input / ETA Strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:w-[390px]">
          {fulfillmentType === 'IN_ROOM' && (
            <div className="flex-1">
              <Input
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="Room / Suite No. (e.g. 302)"
                aria-label="Room or Suite Number"
                className="h-10 bg-g7-ivory/70 border-g7-gold/30 focus-visible:ring-g7-gold text-sm"
              />
            </div>
          )}

          {fulfillmentType === 'DINE_IN' && (
            <div className="flex-1">
              <Input
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="Table No. (e.g. G7-07)"
                aria-label="Table Number"
                className="h-10 bg-g7-ivory/70 border-g7-gold/30 focus-visible:ring-g7-gold text-sm"
              />
            </div>
          )}

          {fulfillmentType === 'PICKUP' && (
            <div className="flex-1 px-3 py-2 rounded-lg bg-g7-ivory/80 border border-g7-gold/25 text-xs text-g7-charcoal/80">
              <span className="font-semibold text-g7-charcoal block">
                Merlapaka Toll Plaza Desk
              </span>
              Ready curbside or lobby lounge
            </div>
          )}

          {fulfillmentType === 'DELIVERY' && (
            <div className="flex-1 relative">
              <Input
                value={deliveryPincode}
                onFocus={() => setPinFocused(true)}
                onBlur={() => setTimeout(() => setPinFocused(false), 180)}
                onChange={(e) =>
                  setDeliveryPincode(e.target.value.replace(/\D/g, '').slice(0, 6))
                }
                placeholder="Pincode (e.g. 517619)"
                aria-label="Delivery Pincode"
                className="h-10 bg-g7-ivory/70 border-g7-gold/30 focus-visible:ring-g7-gold text-sm pr-8"
              />
              {deliveryPincode.length === 6 && (
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                  {matchedPin ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                  )}
                </span>
              )}
              {pinFocused && (
                <div className="absolute top-11 left-0 right-0 z-30 bg-white border border-g7-gold/30 rounded-xl shadow-xl p-2 max-h-48 overflow-y-auto">
                  <p className="text-[11px] font-medium text-g7-charcoal/50 px-2 pb-1 uppercase tracking-wider">
                    Serviceable Zones
                  </p>
                  {SERVICEABLE_PINCODES.map((z) => (
                    <button
                      key={z.code}
                      type="button"
                      onMouseDown={() => setDeliveryPincode(z.code)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-g7-ivory text-xs flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-medium text-g7-charcoal">{z.area}</span>
                      <span className="text-g7-gold-dark font-semibold">{z.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ETA Badge */}
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-g7-emerald/10 border border-g7-emerald/20 text-g7-emerald text-xs font-semibold whitespace-nowrap justify-center">
            <Clock className="w-3.5 h-3.5" />
            <span>{activeMeta.etaLabel}</span>
          </div>
        </div>
      </div>

      {/* Subtle tagline helper */}
      <div className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-g7-charcoal/65">
        <span>{activeMeta.tagline}</span>
        {fulfillmentType === 'DELIVERY' && deliveryPincode.length === 6 && (
          <span
            className={cn(
              'font-medium',
              matchedPin ? 'text-emerald-700' : 'text-amber-700'
            )}
          >
            {matchedPin
              ? `Delivering to ${matchedPin.area} · Free above ₹1,499`
              : 'Call +91 94917 08080 to confirm delivery to this pincode'}
          </span>
        )}
        {fulfillmentType === 'PICKUP' && (
          <span className="font-medium text-g7-emerald">
            Schedule your exact highway arrival slot at checkout
          </span>
        )}
        {fulfillmentType === 'IN_ROOM' && (
          <span className="font-medium text-g7-gold-dark">
            Charge to Room Folio or Pay via UPI / Card
          </span>
        )}
      </div>
    </div>
  );
}
