'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';
import { HERO_TICKER } from './g7-restaurant-data';

interface HeroTableProps {
  menuItems: MenuItemDTO[];
  onSelectDish: (item: MenuItemDTO, originRect?: DOMRect) => void;
  onJumpToMenu: () => void;
  onJumpToBanquet: () => void;
  cartCount: number;
}

/**
 * Full-bleed overhead plate positions matching Asha's Kitchen's .h3-table
 * Large borderless round plates spilling organically across the diagonal cream/turmeric tablecloth.
 */
const PLATE_SLOTS = [
  { key: 'biryani', match: 'biryani', x: '25%', y: '26%', size: 'clamp(155px, 16.5vw, 245px)', rot: -8, depth: 1.0, label: 'Dum Biryani' },
  { key: 'gongura', match: 'lamb', x: '76%', y: '20%', size: 'clamp(132px, 14vw, 208px)', rot: 12, depth: 0.72, label: 'Rayalaseema Chops' },
  { key: 'dosa', match: 'dosa', x: '60%', y: '54%', size: 'clamp(170px, 18.5vw, 270px)', rot: -13, depth: 0.92, label: 'Ghee Podi Dosa' },
  { key: 'idli', match: 'idli', x: '22%', y: '74%', size: 'clamp(134px, 14.5vw, 212px)', rot: 8, depth: 0.82, label: 'Idli Trio' },
  { key: 'dal', match: 'dal g7', x: '84%', y: '72%', size: 'clamp(124px, 13vw, 195px)', rot: -6, depth: 0.65, label: 'Royal Dal G7' },
  { key: 'coffee', match: 'kaapi', x: '52%', y: '20%', size: 'clamp(84px, 8.5vw, 126px)', rot: 4, depth: 1.25, label: 'Filter Kaapi' },
  { key: 'rasmalai', match: 'rasmalai', x: '48%', y: '80%', size: 'clamp(92px, 9.5vw, 136px)', rot: 9, depth: 1.12, label: 'Rasmalai' },
  { key: 'chutney', match: 'mezze', x: '13%', y: '51%', size: 'clamp(84px, 8.5vw, 124px)', rot: -4, depth: 0.96, label: 'Mezze Board' },
];

export function HeroTable({
  menuItems,
  onSelectDish,
  onJumpToMenu,
  onJumpToBanquet,
}: HeroTableProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hoveredPlate, setHoveredPlate] = useState<string | null>(null);

  const tablePlates = useMemo(() => {
    if (menuItems.length === 0) return [];
    const used = new Set<string>();
    return PLATE_SLOTS.map((slot, idx) => {
      const matched =
        menuItems.find(
          (m) =>
            !used.has(m.id) &&
            (m.name.toLowerCase().includes(slot.match) ||
              m.category.toLowerCase().includes(slot.match))
        ) ||
        menuItems.find((m) => !used.has(m.id)) ||
        menuItems[idx % menuItems.length];
      if (matched) used.add(matched.id);
      return { slot, item: matched };
    });
  }, [menuItems]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="gr-hero gr-grain pt-[102px] min-h-[min(calc(100vh-8px),900px)] flex flex-col justify-between"
    >
      {/* Rotated Diagonal Cream & Turmeric Tablecloth */}
      <div className="gr-cloth" aria-hidden="true" />

      {/* Main Magazine Split */}
      <div className="relative z-10 w-full flex-1 flex flex-col lg:flex-row items-stretch">
        {/* Left Editorial Column (exact Asha proportions: ~42%, big serif 108px) */}
        <div className="relative z-20 w-full lg:w-[44%] flex flex-col justify-center px-5 sm:px-10 lg:pl-[clamp(24px,5vw,88px)] lg:pr-8 pt-12 pb-10 lg:py-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#6a4a00]"
          >
            Heirloom Indian Dining · Yerpedu, Tirupati
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="gr-serif font-medium text-[#173212] tracking-[-0.028em] leading-[0.92] mt-5 mb-6"
            style={{ fontSize: 'clamp(3.5rem, 6.2vw, 6.75rem)' }}
          >
            Every plate,
            <br />
            from its{' '}
            <em className="italic font-medium text-[#173212]">own home.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-[15.5px] sm:text-[17px] text-[#4a3a10] leading-[1.6] max-w-[34em]"
          >
            Dum biryani sealed and slow-cooked, dosas off a hot tawa, Andhra curries with stone-ground Guntur spice. Recipes carried across South India, cooked fresh every day in pure A2 ghee.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 mt-8"
          >
            <button
              type="button"
              onClick={onJumpToMenu}
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[#173212] text-[#f6f2ea] hover:bg-[#2c4a2c] text-sm font-semibold shadow-[0_14px_30px_-10px_rgba(23,50,18,0.55)] transition-all cursor-pointer active:scale-95"
            >
              See the menu
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onJumpToBanquet}
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/55 hover:bg-white/90 text-[#173212] border border-[#173212]/25 backdrop-blur-sm text-sm font-semibold transition-all cursor-pointer"
            >
              Banquet &amp; catering
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.32 }}
            className="mt-6 inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#4a3a10]"
          >
            <ShoppingBag className="w-4 h-4 text-[#173212]" />
            <span>In-room dining, highway pickup at Merlapaka &amp; local delivery</span>
          </motion.p>
        </div>

        {/* Right Full-Bleed Overhead Dining Table (Desktop) */}
        <div className="hidden lg:block relative flex-1 min-h-[560px]">
          {/* Subtle floating spice herb accents (SVG botanical details) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="w-16 h-16 absolute left-[40%] top-[8%] text-[#b8382b] opacity-85 pointer-events-none drop-shadow-md"
            style={{
              transform: `translate(${pointer.x * -32}px, ${pointer.y * -24}px) rotate(-28deg)`,
              transition: 'transform 0.25s ease-out',
            }}
          >
            <path d="M98 22 C74 34, 48 56, 20 92 C40 80, 68 62, 102 32 Z" fill="currentColor" />
            <path d="M98 24 C104 16, 110 12, 114 8" stroke="#2c4a2c" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="w-20 h-20 absolute right-[6%] top-[42%] text-[#2f5418] opacity-90 pointer-events-none drop-shadow-md"
            style={{
              transform: `translate(${pointer.x * -28}px, ${pointer.y * -20}px) rotate(22deg)`,
              transition: 'transform 0.25s ease-out',
            }}
          >
            <ellipse cx="42" cy="40" rx="18" ry="8" transform="rotate(-35 42 40)" fill="currentColor" />
            <ellipse cx="70" cy="56" rx="18" ry="8" transform="rotate(-25 70 56)" fill="#4c7a2b" />
            <ellipse cx="52" cy="76" rx="17" ry="7.5" transform="rotate(-55 52 76)" fill="currentColor" />
            <path d="M22 96 Q56 62 94 26" stroke="#173212" strokeWidth="2.5" fill="none" />
          </svg>

          {tablePlates.map(({ slot, item }, index) => {
            if (!item) return null;
            const px = pointer.x * -28 * slot.depth;
            const py = pointer.y * -20 * slot.depth;
            const isHov = hoveredPlate === item.id;

            return (
              <motion.button
                key={`${slot.key}-${item.id}`}
                type="button"
                onClick={(e) => onSelectDish(item, e.currentTarget.getBoundingClientRect())}
                onMouseEnter={() => setHoveredPlate(item.id)}
                onMouseLeave={() => setHoveredPlate(null)}
                initial={{ opacity: 0, scale: 0.76, rotate: slot.rot - 16 }}
                animate={{
                  opacity: 1,
                  scale: isHov ? 1.09 : 1,
                  rotate: isHov ? slot.rot * 0.2 : slot.rot,
                  x: px,
                  y: py,
                }}
                transition={{
                  opacity: { delay: 0.08 + index * 0.06, duration: 0.55 },
                  scale: { type: 'spring', stiffness: 300, damping: 24 },
                  rotate: { type: 'spring', stiffness: 220, damping: 22 },
                  x: { type: 'spring', stiffness: 110, damping: 20 },
                  y: { type: 'spring', stiffness: 110, damping: 20 },
                }}
                style={{
                  left: slot.x,
                  top: slot.y,
                  width: slot.size,
                  height: slot.size,
                  zIndex: isHov ? 30 : 10 + index,
                }}
                aria-label={`Open ${item.name}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer group focus:outline-none"
              >
                {/* Borderless realistic overhead plate with deep natural table shadow */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full rounded-full object-cover shadow-[0_26px_42px_-14px_rgba(32,20,0,0.62)] ring-[3px] ring-[#fffdf6]/85"
                />
                {/* Floating hover tag */}
                <span
                  className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full text-[11px] font-semibold shadow-xl transition-all duration-200 flex items-center gap-1.5 ${
                    isHov
                      ? 'bg-[#173212] text-[#f3dc9f] opacity-100 translate-y-0'
                      : 'bg-white/95 text-[#173212] opacity-0 group-hover:opacity-100 translate-y-1'
                  }`}
                >
                  <UtensilsCrossed className="w-3 h-3 text-[#f5c518]" />
                  {slot.label} · {formatINR(item.price)}
                </span>
              </motion.button>
            );
          })}

          <span className="absolute bottom-4 right-6 z-40 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.2em] text-[#173212] shadow-sm pointer-events-none">
            Tap any dish on the table
          </span>
        </div>

        {/* Mobile / Tablet Plate Collage */}
        <div className="lg:hidden relative px-5 pb-10">
          <div className="grid grid-cols-3 gap-3 items-center">
            {tablePlates.slice(0, 6).map(({ slot, item }, idx) => {
              if (!item) return null;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectDish(item)}
                  className="relative flex flex-col items-center cursor-pointer"
                  style={{ transform: `rotate(${idx % 2 === 0 ? -4 : 5}deg)` }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full aspect-square rounded-full object-cover shadow-[0_14px_26px_-10px_rgba(32,20,0,0.55)] ring-2 ring-white/85"
                  />
                  <span className="mt-1.5 px-2 py-0.5 rounded-full bg-[#173212] text-[#f3dc9f] text-[9.5px] font-semibold max-w-full truncate">
                    {slot.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee Ticker */}
      <div className="relative z-20 bg-[#173212] text-[#f3dc9f] py-3 border-t border-[#bf8d30]/40 overflow-hidden">
        <div className="gr-ticker-track">
          {[...HERO_TICKER, ...HERO_TICKER].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-flex items-center gap-6 px-6 text-[11.5px] font-semibold tracking-[0.26em] uppercase whitespace-nowrap"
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
