'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Car,
  Compass,
  ExternalLink,
  GraduationCap,
  Landmark,
  MapPin,
  Navigation,
  Plane,
  Plus,
  Sparkles,
  TrainFront,
} from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';
import { FssaiMark } from '@/components/ordering/DietaryBadge';
import {
  G7_HUB,
  NEARBY_PLACES,
  SPICE_GUIDE,
  type NearbyPlace,
} from './g7-restaurant-data';

interface SpiceMapSectionProps {
  menuItems: MenuItemDTO[];
  onExploreDishQuery: (query: string) => void;
  onSelectDish: (item: MenuItemDTO) => void;
}

function PlaceIcon({ kind, className = 'w-4 h-4' }: { kind: NearbyPlace['kind']; className?: string }) {
  switch (kind) {
    case 'temple':
      return <Landmark className={className} />;
    case 'campus':
      return <GraduationCap className={className} />;
    case 'airport':
      return <Plane className={className} />;
    case 'rail':
      return <TrainFront className={className} />;
    case 'highway':
      return <Navigation className={className} />;
    default:
      return <Building2 className={className} />;
  }
}

/**
 * Interactive Srikalahasti & Tirupati Corridor Distance Map
 * Centered on our ONE flagship Pure Veg home: G7 Restaurant (Merlapaka Toll Plaza, Yerpedu)
 * Showcasing popular landmarks, live route animation, driving distance/ETA, and our famous G7 Spl. Dosa.
 */
export function SpiceMapSection({
  menuItems,
  onExploreDishQuery,
  onSelectDish,
}: SpiceMapSectionProps) {
  const [activePlace, setActivePlace] = useState<NearbyPlace>(NEARBY_PLACES[0]);

  const famousDosa = useMemo(
    () =>
      menuItems.find((m) => m.name.toLowerCase().includes('g7 spl. dosa')) ||
      menuItems.find((m) => m.name.toLowerCase().includes('masala dosa')) ||
      menuItems[0],
    [menuItems]
  );

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    activePlace.originQuery
  )}&destination=${encodeURIComponent(G7_HUB.mapsDestination)}&travelmode=driving`;

  return (
    <section
      id="map"
      className="relative scroll-mt-24 py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-[#173212] text-[#f6f2ea] overflow-hidden gr-grain"
    >
      <div className="relative z-10 max-w-[1340px] mx-auto space-y-20">
        {/* Two-Column: Distance Story & G7 Spl. Dosa Card LEFT | Illustrated Corridor Map RIGHT */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4bb67] mb-3 inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#f5c518]" />
                One Home · Srikalahasti Highway
              </p>
              <h2 className="gr-serif text-4xl sm:text-5xl xl:text-[56px] font-medium text-white leading-[1.03] mb-4">
                Every sacred stop leads to{' '}
                <em className="italic text-[#f5c518]">G7.</em>
              </h2>
              <p className="text-sm sm:text-base text-[#f6f2ea]/80 leading-relaxed max-w-lg">
                We have <strong className="text-white">one pure veg kitchen</strong> — right on NH-71 at Merlapaka Toll Plaza, Srikalahasti. Tap any popular place on the map to see distance, drive time, and stop in for our famous <strong className="text-[#f5c518]">G7 Spl. Dosa</strong>.
              </p>
            </div>

            {/* Interactive Landmark Pill Switcher */}
            <div className="flex flex-wrap gap-2">
              {NEARBY_PLACES.map((p) => {
                const isAct = activePlace.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePlace(p)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      isAct
                        ? 'bg-[#f5c518] text-[#173212] border-[#f5c518] font-semibold shadow-md'
                        : 'bg-[#0f1f0c]/40 text-[#f6f2ea]/85 border-[#e4bb67]/30 hover:border-[#f5c518]'
                    }`}
                  >
                    <span>{p.shortName}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isAct ? 'bg-[#173212]/15 text-[#173212]' : 'bg-white/10 text-[#f3dc9f]'
                      }`}
                    >
                      {p.distanceKm} km
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Crisp White Route & Distance Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlace.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26 }}
                className="rounded-[26px] bg-white text-[#1f1e1a] p-5 sm:p-6 shadow-2xl border border-[#e8dfc9] space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full text-white mb-2"
                      style={{ backgroundColor: activePlace.color }}
                    >
                      <PlaceIcon kind={activePlace.kind} className="w-3 h-3" />
                      {activePlace.tagline}
                    </span>
                    <h3 className="gr-serif text-2xl sm:text-3xl font-semibold text-[#173212] leading-tight">
                      From {activePlace.name}
                    </h3>
                  </div>
                </div>

                {/* Big Creative Distance / ETA / Route Strip */}
                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#f6f2ea] p-3 border border-[#e8dfc9]">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#7c7464] font-semibold">
                      Distance
                    </p>
                    <p className="gr-serif text-2xl sm:text-[26px] font-bold text-[#173212] leading-tight">
                      {activePlace.distanceKm}{' '}
                      <span className="text-sm font-semibold text-[#96681f]">km</span>
                    </p>
                  </div>
                  <div className="border-x border-[#e1d8c2] px-2">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#7c7464] font-semibold">
                      Drive Time
                    </p>
                    <p className="gr-serif text-xl sm:text-2xl font-bold text-[#173212] leading-tight">
                      {activePlace.duration}
                    </p>
                  </div>
                  <div className="pl-1">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#7c7464] font-semibold">
                      Route
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#96681f] leading-snug mt-1">
                      {activePlace.highway}
                    </p>
                  </div>
                </div>

                {/* Illustrated Mini Journey Progress */}
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#173212]">
                  <span className="truncate max-w-[36%] px-2 py-0.5 rounded-full bg-[#173212]/10">
                    {activePlace.shortName}
                  </span>
                  <div className="flex-1 flex items-center gap-1">
                    <span className="h-[2px] flex-1 border-b-2 border-dashed border-[#bf8d30]" />
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f5c518]/30 text-[#173212] text-[10px]">
                      <Car className="w-3 h-3" />
                      {activePlace.duration}
                    </span>
                    <span className="h-[2px] flex-1 border-b-2 border-dashed border-[#bf8d30]" />
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#173212] text-[#f5c518]">
                    G7
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#4b4840] leading-relaxed">
                  {activePlace.story}
                </p>

                {/* Most Famous Dish Spotlight: G7 Spl. Dosa */}
                {famousDosa && (
                  <div
                    onClick={() => onSelectDish(famousDosa)}
                    className="rounded-2xl bg-gradient-to-r from-[#fff8e1] to-[#f6f2ea] border border-[#e4bb67]/70 p-3 flex items-center gap-3.5 group cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <img
                      src={famousDosa.image}
                      alt={famousDosa.name}
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#96681f]">
                        <Sparkles className="w-3 h-3 text-[#d97706]" />
                        Most Famous Here
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <FssaiMark isVeg={famousDosa.isVeg} size="xs" />
                        <p className="gr-serif text-lg font-semibold text-[#173212] truncate">
                          {famousDosa.name}
                        </p>
                      </div>
                      <p className="text-xs text-[#6d6a62]">{formatINR(famousDosa.price)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#173212] text-[#f5c518] text-xs font-semibold shrink-0 group-hover:bg-[#2c4a2c]">
                      <Plus className="w-3.5 h-3.5" />
                      Order
                    </span>
                  </div>
                )}

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#173212] text-[#f5c518] hover:bg-[#2c4a2c] text-xs font-semibold shadow-sm transition-colors"
                  >
                    Get Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onExploreDishQuery('dosa')}
                    className="text-xs font-semibold text-[#96681f] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    See all dosas
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Illustrated Srikalahasti / Tirupati Corridor Map */}
          <div className="lg:col-span-7 relative mx-auto w-full max-w-[640px] aspect-[100/98]">
            <div className="absolute inset-0 rounded-[36px] bg-[radial-gradient(circle_at_50%_52%,rgba(245,197,24,0.18),rgba(19,42,21,0.92)_74%)] border border-[#e4bb67]/35 shadow-[0_32px_60px_-20px_rgba(0,0,0,0.58)] overflow-hidden">
              <svg
                viewBox="0 0 100 98"
                className="w-full h-full"
                aria-label="Interactive Srikalahasti & Tirupati distance map centered on G7 Restaurant"
              >
                <defs>
                  <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f5c518" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle cartographic grid lines */}
                {[20, 40, 60, 80].map((v) => (
                  <g key={`grid-${v}`} opacity="0.07">
                    <line x1={v} y1={0} x2={v} y2={98} stroke="#f3dc9f" strokeWidth="0.25" />
                    <line x1={0} y1={v} x2={100} y2={v} stroke="#f3dc9f" strokeWidth="0.25" />
                  </g>
                ))}

                {/* Stylized Tirumala Hills topographic contours (NW) */}
                <g opacity="0.32" fill="none" stroke="#85a66c" strokeWidth="0.45">
                  <ellipse cx="14" cy="40" rx="22" ry="19" fill="#2c4a2c" fillOpacity="0.35" />
                  <ellipse cx="14" cy="40" rx="16" ry="13.5" />
                  <ellipse cx="14" cy="41" rx="10" ry="8.5" />
                </g>
                <text
                  x="13"
                  y="24"
                  textAnchor="middle"
                  fontSize="2.3"
                  letterSpacing="0.35"
                  fill="#a3c48e"
                  opacity="0.7"
                  fontWeight="600"
                >
                  TIRUMALA HILLS
                </text>

                {/* Shimmering Swarnamukhi River winding near Srikalahasti */}
                <path
                  d="M 52 96 C 56 80, 62 66, 65 53 C 68 41, 71 29, 77 18 C 82 9, 92 4, 99 2"
                  fill="none"
                  stroke="#3b8291"
                  strokeWidth="2.1"
                  strokeOpacity="0.45"
                  strokeLinecap="round"
                />
                <path
                  d="M 52 96 C 56 80, 62 66, 65 53 C 68 41, 71 29, 77 18 C 82 9, 92 4, 99 2"
                  fill="none"
                  stroke="#8ad2de"
                  strokeWidth="0.45"
                  strokeOpacity="0.45"
                  strokeDasharray="2 3"
                />
                <text
                  x="61"
                  y="79"
                  fontSize="1.95"
                  fill="#8ad2de"
                  opacity="0.65"
                  transform="rotate(-70 61 79)"
                  letterSpacing="0.22"
                >
                  SWARNAMUKHI RIVER
                </text>

                {/* Base NH-71 Highway Corridor (Tirupati → Airport → IIT → G7 → Srikalahasti → Naidupeta) */}
                <path
                  d="M 8 79 Q 25 70, 34 65 T 50 52 T 64 39 Q 72 32, 80 25"
                  fill="none"
                  stroke="#e4bb67"
                  strokeOpacity="0.28"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 8 79 Q 25 70, 34 65 T 50 52 T 64 39 Q 72 32, 80 25"
                  fill="none"
                  stroke="#f3dc9f"
                  strokeOpacity="0.55"
                  strokeWidth="0.35"
                  strokeDasharray="1.8 1.8"
                />

                {/* Base NH-16 East Coast Highway (Nellore → Naidupeta → Chennai) */}
                <path
                  d="M 84 4 C 82 14, 80 22, 80 30 C 80 50, 81 70, 84 95"
                  fill="none"
                  stroke="#e4bb67"
                  strokeOpacity="0.25"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M 84 4 C 82 14, 80 22, 80 30 C 80 50, 81 70, 84 95"
                  fill="none"
                  stroke="#f3dc9f"
                  strokeOpacity="0.48"
                  strokeWidth="0.32"
                  strokeDasharray="1.5 2"
                />

                {/* Ghat Road connecting Tirupati ↔ Tirumala */}
                <path
                  d="M 19 73 C 15 62, 18 52, 17 42"
                  fill="none"
                  stroke="#e4bb67"
                  strokeOpacity="0.35"
                  strokeWidth="1.1"
                  strokeDasharray="1.2 1.2"
                />

                {/* Highway Shields */}
                <g transform="translate(55, 45)">
                  <rect x="-4" y="-2" width="8" height="3.8" rx="1" fill="#0f2310" stroke="#e4bb67" strokeWidth="0.35" />
                  <text y="0.7" textAnchor="middle" fontSize="2" fill="#f5c518" fontWeight="700">NH-71</text>
                </g>
                <g transform="translate(80.5, 57)">
                  <rect x="-4" y="-2" width="8" height="3.8" rx="1" fill="#0f2310" stroke="#e4bb67" strokeWidth="0.35" />
                  <text y="0.7" textAnchor="middle" fontSize="2" fill="#f5c518" fontWeight="700">NH-16</text>
                </g>

                {/* Faint preview routes for all other landmarks */}
                {NEARBY_PLACES.filter((p) => p.id !== activePlace.id).map((p) => (
                  <path
                    key={`idle-${p.id}`}
                    d={p.routeD}
                    fill="none"
                    stroke="#f3dc9f"
                    strokeOpacity="0.22"
                    strokeWidth="0.4"
                    strokeDasharray="1.2 1.8"
                  />
                ))}

                {/* Active glowing route curve + animated moving beacon toward G7! */}
                <path
                  id="g7ActiveRoute"
                  d={activePlace.routeD}
                  fill="none"
                  stroke="#f5c518"
                  strokeOpacity="0.3"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d={activePlace.routeD}
                  fill="none"
                  stroke="#fff8d6"
                  strokeWidth="0.75"
                  strokeDasharray="2 1.6"
                  strokeLinecap="round"
                />
                <circle r="1.4" fill="#f5c518" stroke="#173212" strokeWidth="0.4">
                  <animateMotion dur="2.8s" repeatCount="indefinite" path={activePlace.routeD} />
                </circle>

                {/* Distance Badge positioned cleanly near active route midpoint */}
                <g transform={`translate(${activePlace.midX}, ${activePlace.midY})`}>
                  <rect
                    x="-10.5"
                    y="-3.3"
                    width="21"
                    height="6.4"
                    rx="3.2"
                    fill="#f5c518"
                    stroke="#173212"
                    strokeWidth="0.4"
                  />
                  <text
                    y="0.9"
                    textAnchor="middle"
                    fontSize="2.35"
                    fontWeight="800"
                    fill="#173212"
                  >
                    {activePlace.distanceKm} km · {activePlace.duration}
                  </text>
                </g>

                {/* G7 Restaurant Hub Aura */}
                <circle cx={G7_HUB.x} cy={G7_HUB.y} r="10.5" fill="url(#hubGlow)" />
                <circle
                  cx={G7_HUB.x}
                  cy={G7_HUB.y}
                  r="4.2"
                  fill="none"
                  stroke="#f5c518"
                  strokeOpacity="0.45"
                  strokeWidth="0.35"
                >
                  <animate attributeName="r" values="3.5;8.5;3.5" dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.7;0.05;0.7" dur="3.2s" repeatCount="indefinite" />
                </circle>
              </svg>

              {/* G7 Restaurant Home Beacon (ALWAYS visible center star!) */}
              <button
                type="button"
                onClick={() => famousDosa && onSelectDish(famousDosa)}
                style={{ left: `${G7_HUB.x}%`, top: `${(G7_HUB.y / 98) * 100}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
                aria-label="G7 Restaurant — Famous for G7 Spl. Dosa"
              >
                <span className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#f5c518] text-[#173212] border-[3px] border-white shadow-[0_0_24px_rgba(245,197,24,0.85)] group-hover:scale-110 transition-transform font-extrabold text-xs sm:text-sm">
                  G7
                </span>
                <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1.5 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#0f170e]/95 border border-[#f5c518]/70 text-[#f5c518] text-[9.5px] sm:text-[10px] font-bold shadow-xl">
                  ★ Famous: G7 Spl. Dosa
                </span>
              </button>

              {/* Interactive Popular Landmark Pins */}
              {NEARBY_PLACES.map((place) => {
                const isActive = activePlace.id === place.id;
                const posClass =
                  place.labelSide === 'left'
                    ? 'right-5 top-1/2 -translate-y-1/2'
                    : place.labelSide === 'top'
                    ? 'left-1/2 -translate-x-1/2 bottom-5'
                    : place.labelSide === 'bottom'
                    ? 'left-1/2 -translate-x-1/2 top-5'
                    : 'left-5 top-1/2 -translate-y-1/2';

                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setActivePlace(place)}
                    style={{ left: `${place.x}%`, top: `${(place.y / 98) * 100}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none ${
                      isActive ? 'z-30' : 'z-10'
                    }`}
                    aria-label={`${place.name} — ${place.distanceKm} km from G7 Restaurant`}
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
                        style={{ backgroundColor: place.color }}
                      />
                    </span>
                    <span
                      className={`absolute whitespace-nowrap text-[9.5px] sm:text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-lg transition-all ${posClass} ${
                        isActive
                          ? 'bg-white text-[#173212] ring-2 ring-[#f5c518]'
                          : 'bg-[#0f170e]/90 text-[#f3dc9f] border border-[#e4bb67]/25'
                      }`}
                    >
                      {place.shortName} · <span className={isActive ? 'text-[#96681f]' : 'text-[#f5c518]'}>{place.distanceKm} km</span>
                    </span>
                  </button>
                );
              })}

              {/* Bottom-left Compass Rose & Legend */}
              <div className="absolute left-4 bottom-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0f1f0c]/85 border border-[#e4bb67]/30 text-[10px] text-[#f3dc9f]">
                <Compass className="w-3.5 h-3.5 text-[#f5c518]" />
                <span className="font-semibold tracking-wider uppercase">
                  Tap any stop for distance → G7
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean White Pantry & Spice Notes Row */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#bf8d30]/30 pb-3">
            <h3 className="gr-serif text-3xl sm:text-4xl text-white font-medium">
              What powers our Srikalahasti kitchen
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] text-[#e4bb67]">
              Clean Pure Veg Pantry Notes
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
