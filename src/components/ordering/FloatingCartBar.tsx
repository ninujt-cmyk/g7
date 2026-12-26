'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatINR, FULFILLMENT_META } from '@/lib/food-ordering';
import { useFoodCartStore } from '@/store/foodCartStore';

export function FloatingCartBar() {
  const { items, fulfillmentType, setCartOpen, getSubtotal, getTotalItems } =
    useFoodCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalItems = getTotalItems();
  const subtotal = getSubtotal();

  return (
    <AnimatePresence>
      {totalItems > 0 && items.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-4 left-4 right-4 z-40 flex justify-center pointer-events-none"
        >
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto w-full max-w-[520px] bg-g7-charcoal/95 backdrop-blur-md text-g7-ivory border border-g7-gold/50 rounded-2xl shadow-2xl px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-g7-charcoal transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="relative w-10 h-10 rounded-xl bg-g7-gold/20 border border-g7-gold/40 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5 text-g7-gold" />
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-g7-gold text-g7-charcoal text-[11px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">
                  {formatINR(subtotal)}{' '}
                  <span className="text-xs font-normal text-g7-ivory/65">
                    + GST
                  </span>
                </p>
                <p className="text-[11px] text-g7-gold/90">
                  {totalItems} item{totalItems > 1 ? 's' : ''} · {FULFILLMENT_META[fulfillmentType].shortLabel}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-g7-gold text-g7-charcoal text-xs sm:text-sm font-semibold shrink-0">
              View Bag
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
