'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';
import { FssaiMark } from '@/components/ordering/DietaryBadge';
import { SPICE_GUIDE, SPICE_REGIONS, type SpiceRegion } from './g7-restaurant-data';
import { INDIA_HUB, INDIA_OUTER_PATH, INDIA_STATES_PATH } from './india-map-paths';

interface SpiceMapSectionProps {
  menuItems: MenuItemDTO[];
  onExploreDishQuery: (query: string) => void;
  onSelectDish: (item: MenuItemDTO) => void;
}

/**
 * Exact Asha's Kitchen reversed layout:
 * Left = kicker + serif title + lede + crisp cream dish card (.pop) with real dish photo
 * Right = tilted botanical spice map of India with SVG arcs & pulsing hotspot pins
 */
export function SpiceMapSection({
  menuItems,
  onExploreDishQuery,
  onSelectDish,
}: SpiceMapSectionProps) {
  const [activeRegion, setActiveRegion] = useState<SpiceRegion>(SPICE_REGIONS[3]);

  const matchedDish =
    menuItems.find(
      (m) =>
        m.name.toLowerCase().includes(activeRegion.matchQuery) ||
        m.description.toLowerCase().includes(activeRegion.matchQuery) ||
        m.category.toLowerCase().includes(activeRegion.matchQuery)
    ) || menuItems[0];

  return (
    <section
      id="map"
      className="relative scroll-mt-24 py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-[#1d3a1f] text-[#f6f2ea] overflow-hidden gr-grain"
    >
      <div className="relative z-10 max-w-[1340px] mx-auto space-y-20">
        {/* Two-Column Asha Layout: Story + Pop Dish Card LEFT | Map RIGHT */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* LEFT */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4bb67] mb-3">
                Where your plate comes from
              </p>
              <h2 className="gr-serif text-4xl sm:text-6xl font-medium text-white leading-[1.02] mb-4">
                A map of India,{' '}
                <em className="italic text-[#e4bb67]">made of spice.</em>
              </h2>
              <p className="text-sm sm:text-base text-[#f6f2ea]/80 leading-relaxed max-w-lg">
                Every dish on our menu comes from a real place. Tap a city to meet its dish, what’s in it, and what it tastes like if it’s new to you.
              </p>
            </div>

            {/* Region Pill Switcher */}
            <div className="flex flex-wrap gap-2">
              {SPICE_REGIONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveRegion(r)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    activeRegion.id === r.id
                      ? 'bg-[#f5c518] text-[#173212] border-[#f5c518] font-semibold'
                      : 'bg-transparent text-[#f6f2ea]/80 border-[#e4bb67]/35 hover:border-[#e4bb67]'
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            {/* Crisp White Dish Popup (.pop) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRegion.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="rounded-[26px] bg-white text-[#1f1e1a] p-5 sm:p-6 shadow-2xl border border-[#e8dfc9] space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-block text-[10px] font-semibold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full text-white mb-2"
                      style={{ backgroundColor: activeRegion.color }}
                    >
                      {activeRegion.name} · {activeRegion.state}
                    </span>
                    <h3 className="gr-serif text-2xl sm:text-3xl font-semibold text-[#173212] leading-tight">
                      {activeRegion.specialty}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#4b4840] leading-relaxed">
                  {activeRegion.story}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeRegion.spices.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#f6f2ea] text-[#173212]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {matchedDish && (
                  <div
                    onClick={() => onSelectDish(matchedDish)}
                    className="pt-3 border-t border-[#ebe6dc] flex items-center gap-3.5 group cursor-pointer"
                  >
                    <img
                      src={matchedDish.image}
                      alt={matchedDish.name}
                      className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <FssaiMark isVeg={matchedDish.isVeg} size="xs" />
                        <p className="gr-serif text-lg font-semibold text-[#173212] truncate">
                          {matchedDish.name}
                        </p>
                      </div>
                      <p className="text-xs text-[#6d6a62]">{formatINR(matchedDish.price)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#173212] text-[#f5c518] text-xs font-semibold shrink-0 group-hover:bg-[#2c4a2c]">
                      <Plus className="w-3.5 h-3.5" />
                      Order
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onExploreDishQuery(activeRegion.matchQuery)}
                  className="text-xs font-semibold text-[#96681f] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Filter menu by “{activeRegion.matchQuery}”
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Big Tilted Spice Map Artwork */}
          <div className="lg:col-span-6 relative mx-auto w-full max-w-[500px] aspect-[1/1.08]">
            <div className="absolute inset-0 rounded-[36px] bg-[radial-gradient(circle_at_50%_45%,rgba(228,187,103,0.16),rgba(23,50,18,0.6)_75%)] border border-[#e4bb67]/30 shadow-[0_32px_60px_-20px_rgba(0,0,0,0.55)] overflow-hidden">
              <svg
                viewBox="0 0 100 112"
                className="w-full h-full"
                aria-label="Interactive Spice Map of India"
              >
                <defs>
                  <radialGradient id="spiceTexture" cx="46%" cy="54%" r="58%">
                    <stop offset="0%" stopColor="#f0b935" stopOpacity="0.95" />
                    <stop offset="38%" stopColor="#c99330" stopOpacity="0.92" />
                    <stop offset="76%" stopColor="#98661d" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#6b3e1f" stopOpacity="0.94" />
                  </radialGradient>
                </defs>

                {/* Accurate Mercator-projected 36-state outline of India */}
                <path
                  d={INDIA_STATES_PATH}
                  fill="url(#spiceTexture)"
                  stroke="#1d3a1f"
                  strokeOpacity="0.42"
                  strokeWidth="0.2"
                  strokeLinejoin="round"
                />
                <path
                  d={INDIA_OUTER_PATH}
                  fill="none"
                  stroke="#f8e3a8"
                  strokeOpacity="0.88"
                  strokeWidth="0.45"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Curved spice trade routes linking back to G7 Tirupati / Srikalahasti */}
                {SPICE_REGIONS.filter((r) => r.id !== 'tirupati').map((r) => {
                  const isAct = activeRegion.id === r.id;
                  const bendX = (r.x + INDIA_HUB.x) / 2 + (r.x < INDIA_HUB.x ? -5 : 5);
                  const bendY = (r.y + INDIA_HUB.y) / 2 - (r.y > 70 ? 6 : 0);
                  return (
                    <path
                      key={`arc-${r.id}`}
                      d={`M ${r.x} ${r.y} Q ${bendX.toFixed(1)} ${bendY.toFixed(1)} ${INDIA_HUB.x} ${INDIA_HUB.y}`}
                      fill="none"
                      stroke={isAct ? '#fffdf6' : '#fff2c6'}
                      strokeOpacity={isAct ? 0.98 : 0.45}
                      strokeWidth={isAct ? 0.75 : 0.35}
                      strokeDasharray="1.6 1.4"
                    />
                  );
                })}
              </svg>

              {/* Pulsing Interactive Pins */}
              {SPICE_REGIONS.map((region) => {
                const isActive = activeRegion.id === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setActiveRegion(region)}
                    style={{ left: `${region.x}%`, top: `${(region.y / 112) * 100}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-10"
                    aria-label={`Select ${region.name}`}
                  >
                    <span
                      className={`relative flex items-center justify-center w-4 h-4 rounded-full border-2 transition-transform ${
                        isActive
                          ? 'scale-125 bg-white border-[#173212] gr-hotspot-ring shadow-xl'
                          : 'bg-[#173212] border-[#f3dc9f] group-hover:scale-110'
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: region.color }}
                      />
                    </span>
                    <span
                      className={`absolute whitespace-nowrap text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-lg transition-all ${
                        region.labelSide === 'left'
                          ? 'right-5 top-1/2 -translate-y-1/2'
                          : region.labelSide === 'top'
                          ? 'left-1/2 -translate-x-1/2 bottom-5'
                          : 'left-5 top-1/2 -translate-y-1/2'
                      } ${
                        isActive
                          ? 'bg-[#f5c518] text-[#173212]'
                          : 'bg-[#0f170e]/90 text-[#f3dc9f]'
                      }`}
                    >
                      {region.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean White Spice Guide Row */}
        <div className="space-y-6">
          <div className="flex items-end justify-between border-b border-[#bf8d30]/30 pb-3">
            <h3 className="gr-serif text-3xl sm:text-4xl text-white font-medium">
              The spice guide
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] text-[#e4bb67]">
              Clean Pantry Notes
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPICE_GUIDE.map((spice) => (
              <div
                key={spice.name}
                className="bg-white text-[#1f1e1a] rounded-[22px] p-5 shadow-md hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: spice.color }}
                  />
                  <div>
                    <h4 className="gr-serif text-xl font-semibold text-[#173212] leading-none">
                      {spice.name}
                    </h4>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#96681f] mt-1 font-semibold">
                      {spice.origin}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#5d594d] leading-relaxed">
                  {spice.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
