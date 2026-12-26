'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ShoppingBag, Sparkles, UtensilsCrossed } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';
import { HERO_TABLE_LAYOUT, HERO_TICKER } from './g7-restaurant-data';

interface HeroTableProps {
  menuItems: MenuItemDTO[];
  onSelectDish: (item: MenuItemDTO) => void;
  onJumpToMenu: () => void;
  onOpenBag: () => void;
  cartCount: number;
}

export function HeroTable({
  menuItems,
  onSelectDish,
  onJumpToMenu,
  onOpenBag,
  cartCount,
}: HeroTableProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hoveredPlate, setHoveredPlate] = useState<string | null>(null);

  // Match real catalog dishes to each overhead hero table slot
  const tablePlates = useMemo(() => {
    if (menuItems.length === 0) return [];
    const used = new Set<string>();
    return HERO_TABLE_LAYOUT.map((slot, idx) => {
      const matched =
        menuItems.find(
          (m) =>
            !used.has(m.id) &&
            (m.name.toLowerCase().includes(slot.match) ||
              m.category.toLowerCase().includes(slot.match))
        ) || menuItems.find((m) => !used.has(m.id)) || menuItems[idx % menuItems.length];
      if (matched) used.add(matched.id);
      return { slot, item: matched };
    });
  }, [menuItems]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="gr-hero gr-grain pt-[112px] min-h-[min(calc(100vh-10px),860px)] flex flex-col justify-between"
    >
      {/* Rotated Diagonal Cream & Turmeric Tablecloth */}
      <div className="gr-cloth" aria-hidden="true" />

      {/* Main Content Stage */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 flex-1 grid lg:grid-cols-12 items-center gap-8 py-10">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#173212] text-[#f3dc9f] text-[11px] font-semibold uppercase tracking-[0.2em] shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f5c518]" />
            G7 Restaurant · Yerpedu · Tirupati
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="gr-serif text-5xl sm:text-6xl xl:text-[74px] font-medium leading-[0.98] text-[#173212]"
          >
            Every plate,
            <br />
            from its{' '}
            <span className="italic font-semibold text-[#173212] underline decoration-[#bf8d30]/70 decoration-[3px] underline-offset-[6px]">
              own home.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-base sm:text-[17px] text-[#1f1e1a]/85 leading-relaxed max-w-lg"
          >
            Dum biryani sealed under dough, dosas blistered in pure A2 ghee, and fiery Andhra curries from Srikalahasti to Hyderabad — freshly cooked to order for your suite, table, or highway pickup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={onJumpToMenu}
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[#173212] text-[#f6f2ea] hover:bg-[#2c4a2c] font-semibold text-sm shadow-xl transition-all cursor-pointer active:scale-95"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#f5c518]" />
              Explore Full Menu
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/95 hover:bg-white text-[#173212] border border-[#173212]/20 font-semibold text-sm shadow-md transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#96681f]" />
              Order Bag {cartCount > 0 ? `(${cartCount})` : ''}
            </button>
          </motion.div>

          <p className="text-xs font-medium text-[#173212]/75 flex items-center gap-2">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>Tap any floating dish on the table to customize &amp; order</span>
          </p>
        </div>

        {/* Right Interactive Overhead Table (Desktop) */}
        <div className="hidden lg:block lg:col-span-7 relative h-[540px] xl:h-[590px]">
          {tablePlates.slice(0, 7).map(({ slot, item }, index) => {
            if (!item) return null;
            const px = pointer.x * -24 * slot.depth;
            const py = pointer.y * -18 * slot.depth;
            const isHov = hoveredPlate === item.id;
            // Remap x from [16..88] nicely inside right column
            const leftPct = Math.max(8, Math.min(82, (slot.x - 16) * 1.15));
            const topPct = Math.max(6, Math.min(76, slot.y - 8));

            return (
              <motion.button
                key={`${slot.key}-${item.id}`}
                type="button"
                onClick={() => onSelectDish(item)}
                onMouseEnter={() => setHoveredPlate(item.id)}
                onMouseLeave={() => setHoveredPlate(null)}
                initial={{ opacity: 0, scale: 0.72, rotate: slot.rot - 14 }}
                animate={{
                  opacity: 1,
                  scale: isHov ? 1.11 : 1,
                  rotate: isHov ? 0 : slot.rot,
                  x: px,
                  y: py,
                }}
                transition={{
                  opacity: { delay: 0.1 + index * 0.06, duration: 0.5 },
                  scale: { type: 'spring', stiffness: 320, damping: 24 },
                  rotate: { type: 'spring', stiffness: 260, damping: 22 },
                  x: { type: 'spring', stiffness: 120, damping: 18 },
                  y: { type: 'spring', stiffness: 120, damping: 18 },
                }}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: slot.size,
                  height: slot.size,
                  zIndex: isHov ? 30 : 10 + index,
                }}
                aria-label={`Order ${item.name}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2 bg-white shadow-[0_24px_45px_-16px_rgba(23,50,18,0.55)] ring-4 ring-white/90 cursor-pointer group focus:outline-none focus:ring-[#173212]"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-semibold shadow-lg transition-all ${
                    isHov
                      ? 'bg-[#173212] text-[#f3dc9f] opacity-100 scale-100'
                      : 'bg-white text-[#173212] opacity-95 scale-95'
                  }`}
                >
                  {slot.label} · {formatINR(item.price)}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Compact Swipeable Dish Plate Rail (Mobile / Tablet) */}
        <div className="lg:hidden -mx-5 px-5 overflow-x-auto no-scrollbar pb-3">
          <div className="flex gap-4 w-max">
            {tablePlates.slice(0, 6).map(({ slot, item }) => {
              if (!item) return null;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectDish(item)}
                  className="flex flex-col items-center gap-2 shrink-0 cursor-pointer"
                >
                  <div className="w-28 h-28 rounded-full p-1.5 bg-white shadow-[0_14px_28px_-12px_rgba(23,50,18,0.5)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#173212] text-[#f3dc9f] text-[10px] font-semibold">
                    {slot.label} · {formatINR(item.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Infinite Ticker Strip */}
      <div className="relative z-20 bg-[#173212] text-[#f3dc9f] py-3 border-t border-[#bf8d30]/40 overflow-hidden">
        <div className="gr-ticker-track">
          {[...HERO_TICKER, ...HERO_TICKER].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-flex items-center gap-6 px-6 text-xs font-semibold tracking-[0.26em] uppercase whitespace-nowrap"
            >
              <span>{word}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
