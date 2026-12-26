'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { SPICE_GUIDE, SPICE_REGIONS, type SpiceRegion } from './g7-restaurant-data';

interface SpiceMapSectionProps {
  onExploreDishQuery: (query: string) => void;
}

export function SpiceMapSection({ onExploreDishQuery }: SpiceMapSectionProps) {
  const [activeRegion, setActiveRegion] = useState<SpiceRegion>(SPICE_REGIONS[3]); // Guntur & Nellore default

  return (
    <section
      id="map"
      className="relative py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-[#1d3a1f] text-[#f6f2ea] overflow-hidden gr-grain"
    >
      <div className="relative z-10 max-w-[1320px] mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4bb67] flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4" />
            Interactive Origin Atlas
          </p>
          <h2 className="gr-serif text-4xl sm:text-6xl font-medium text-white leading-[1.05] mb-4">
            A map of India,{' '}
            <span className="italic text-[#e4bb67]">made of spice.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#f6f2ea]/80 leading-relaxed">
            Tap any glowing origin pin to trace where G7’s heirloom chilies, saffron, A2 ghee, and temple-grade ingredients begin their journey.
          </p>
        </div>

        {/* Map + Active Region Card */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Stylized Botanical SVG Silhouette of India */}
          <div className="lg:col-span-6 relative mx-auto w-full max-w-[460px] aspect-[4/4.6]">
            <div className="absolute inset-0 rounded-[36px] bg-[#173212]/75 border border-[#bf8d30]/35 shadow-2xl overflow-hidden">
              <svg
                viewBox="0 0 100 115"
                className="w-full h-full p-4"
                aria-label="Interactive Spice Map of India"
              >
                <defs>
                  <linearGradient id="grIndiaFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2c4a2c" />
                    <stop offset="100%" stopColor="#173212" />
                  </linearGradient>
                </defs>

                {/* Stylized artistic India outline */}
                <path
                  d="M34 8 L42 12 L48 20 L55 24 L61 29 L73 34 L82 37 L77 45 L69 49 L64 56 L60 66 L56 76 L51 86 L45 96 L40 100 L35 92 L31 82 L27 71 L24 60 L19 52 L16 44 L23 39 L28 31 L27 21 L30 13 Z"
                  fill="url(#grIndiaFill)"
                  stroke="#e4bb67"
                  strokeOpacity="0.65"
                  strokeWidth="0.7"
                />

                {/* Curved spice trade routes linking to Srikalahasti / Tirupati home hub */}
                {SPICE_REGIONS.filter((r) => r.id !== 'tirupati').map((r) => (
                  <path
                    key={`route-${r.id}`}
                    d={`M ${r.x} ${r.y} Q ${(r.x + 49) / 2 + (r.x < 49 ? -8 : 8)} ${(r.y + 76) / 2} 49 76`}
                    fill="none"
                    stroke={activeRegion.id === r.id ? '#f5c518' : '#bf8d30'}
                    strokeOpacity={activeRegion.id === r.id ? 0.95 : 0.28}
                    strokeWidth={activeRegion.id === r.id ? 0.7 : 0.35}
                    strokeDasharray="1.6 1.6"
                  />
                ))}

                {/* Subtle lat/long rings */}
                <circle cx="49" cy="76" r="14" fill="none" stroke="#e4bb67" strokeOpacity="0.14" strokeWidth="0.3" />
                <circle cx="49" cy="76" r="28" fill="none" stroke="#e4bb67" strokeOpacity="0.09" strokeWidth="0.3" />
              </svg>

              {/* Interactive HTML Hotspot Pins */}
              {SPICE_REGIONS.map((region) => {
                const isActive = activeRegion.id === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setActiveRegion(region)}
                    style={{ left: `${region.x}%`, top: `${region.y * 0.87}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-10"
                    aria-label={`Inspect ${region.name}`}
                  >
                    <span
                      className={`relative flex items-center justify-center w-5 h-5 rounded-full border-2 transition-transform ${
                        isActive
                          ? 'scale-125 bg-[#f5c518] border-white gr-hotspot-ring shadow-lg'
                          : 'bg-[#173212] border-[#e4bb67] group-hover:scale-110'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: isActive ? '#173212' : region.color }}
                      />
                    </span>
                    <span
                      className={`absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] font-semibold px-2.5 py-0.5 rounded-full transition-all shadow ${
                        isActive
                          ? 'bg-[#f5c518] text-[#173212]'
                          : 'bg-[#0f170e]/85 text-[#f3dc9f] opacity-85 group-hover:opacity-100'
                      }`}
                    >
                      {region.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#f3dc9f]/70">
                <span>Routes lead home to G7</span>
                <span>Tap any pin</span>
              </div>
            </div>
          </div>

          {/* Floating Region Story Card */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRegion.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="rounded-[28px] bg-white text-[#1f1e1a] p-7 sm:p-9 shadow-2xl border border-[#e8dfc9]"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: activeRegion.color }}
                  >
                    <Sparkles className="w-3 h-3" />
                    {activeRegion.state}
                  </span>
                </div>

                <h3 className="gr-serif text-3xl sm:text-4xl font-medium text-[#173212] mb-1">
                  {activeRegion.name}
                </h3>
                <p className="text-sm font-semibold text-[#96681f] mb-4">
                  {activeRegion.specialty}
                </p>
                <p className="text-sm sm:text-base text-[#4b4840] leading-relaxed mb-5">
                  {activeRegion.story}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {activeRegion.spices.map((s) => (
                    <span
                      key={s}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[#f6f2ea] text-[#173212] border border-[#ebe6dc]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onExploreDishQuery(activeRegion.matchQuery)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] text-sm font-semibold transition-colors cursor-pointer"
                >
                  See dishes using these spices
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Quick region pills */}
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
          </div>
        </div>

        {/* Clean White Spice Guide Cards */}
        <div className="space-y-6 pt-4">
          <div className="flex items-end justify-between gap-4 border-b border-[#bf8d30]/30 pb-3">
            <h3 className="gr-serif text-3xl text-white font-medium">
              The Spice Guide
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] text-[#e4bb67]">
              6 Signature Pantry Notes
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
