'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChefHat, Clock, History } from 'lucide-react';
import {
  formatINR,
  ORDER_STATUS_META,
  type FoodOrderDTO,
} from '@/lib/food-ordering';
import { useFoodCartStore } from '@/store/foodCartStore';

export function ActiveOrderBanner() {
  const recentOrderNumbers = useFoodCartStore((s) => s.recentOrderNumbers);
  const [latestOrder, setLatestOrder] = useState<FoodOrderDTO | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || recentOrderNumbers.length === 0) return;

    const latestNum = recentOrderNumbers[0];
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(`/api/orders/${latestNum}`, { cache: 'no-store' });
        if (!res.ok) return;
        const json = await res.json();
        if (!cancelled && json.success) {
          setLatestOrder(json.data);
        }
      } catch {
        // Ignore transient network error
      }
    };

    load();
    const timer = setInterval(load, 15000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [mounted, recentOrderNumbers]);

  if (!mounted || !latestOrder) return null;

  const isActive =
    latestOrder.status !== 'COMPLETED' && latestOrder.status !== 'CANCELLED';
  const meta = ORDER_STATUS_META[latestOrder.status];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-g7-emerald text-white border border-emerald-400/30 px-4 sm:px-5 py-3.5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
            {isActive ? (
              <ChefHat className="w-5 h-5 text-g7-gold animate-pulse" />
            ) : (
              <History className="w-5 h-5 text-g7-gold" />
            )}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-g7-gold font-semibold">
              {isActive ? 'Live Order In Progress' : 'Your Recent Order'} · #{latestOrder.orderNumber}
            </p>
            <p className="text-sm text-white/95 font-medium">
              {meta.label} · {latestOrder.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
              {formatINR(latestOrder.totalAmount)}
              {isActive && (
                <span className="inline-flex items-center gap-1 ml-2 text-emerald-200 text-xs">
                  <Clock className="w-3 h-3" />
                  Est. {latestOrder.estimatedMinutes}m
                </span>
              )}
            </p>
          </div>
        </div>

        <Link
          href={`/order/track/${latestOrder.orderNumber}`}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-g7-gold text-g7-charcoal text-xs font-bold hover:bg-g7-gold-light transition-colors shrink-0"
        >
          {isActive ? 'Track Live' : 'View / Reorder'}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </motion.div>
    </AnimatePresence>
  );
}
