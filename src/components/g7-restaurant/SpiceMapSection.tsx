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
 * Reverent, sacred golden depiction of Lord Sri Venkateswara Swamy atop Tirumala's Seven Hills.
 * Features a rotating Prabhamandala sunburst halo, Ananda Nilayam arch, Kirita crown,
 * iconic Urdhva Pundra (Tirupati Namam), Shankha (conch), spinning Sudarshana Chakra,
 * raised Abhaya Mudra blessing hand with expanding grace ripples, and lotus pedestal.
 */
function VenkateswaraSanctum({ active }: { active: boolean }) {
  // Exact portrait frame matching /images/venkateswara-swamy.webp (392×626 ≈ 0.626 aspect)
  const archW = 19.4;
  const archH = 31;
  const x0 = -archW / 2;
  const y0 = -15.6;

  return (
    <g transform="translate(18, 25)" aria-label="Lord Sri Venkateswara Swamy blessing from Tirumala">
      <defs>
        <radialGradient id="divineAura" cx="50%" cy="44%" r="58%">
          <stop offset="0%" stopColor="#ffe885" stopOpacity={active ? '0.78' : '0.52'} />
          <stop offset="46%" stopColor="#f5c518" stopOpacity={active ? '0.32' : '0.18'} />
          <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="templeGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff3b8" />
          <stop offset="50%" stopColor="#f2be22" />
          <stop offset="100%" stopColor="#9e6d12" />
        </linearGradient>
        <radialGradient id="aartiGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c2" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#f5b726" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f5b726" stopOpacity="0" />
        </radialGradient>
        <clipPath id="swamyArchClip">
          <path
            d={`M ${x0 + 0.5} ${y0 + archH - 0.6} L ${x0 + 0.5} ${y0 + 10.6} C ${x0 + 0.5} ${y0 + 3.2}, -4.6 ${y0 + 0.4}, 0 ${y0 + 0.4} C 4.6 ${y0 + 0.4}, ${-x0 - 0.5} ${y0 + 3.2}, ${-x0 - 0.5} ${y0 + 10.6} L ${-x0 - 0.5} ${y0 + archH - 0.6} Z`}
          />
        </clipPath>
      </defs>

      {/* Soft radiant divine aura pulsing warmly around Tirumala peak */}
      <circle cx="0" cy="-0.6" r={active ? '22.5' : '19'} fill="url(#divineAura)">
        <animate attributeName="r" values={active ? '20;24.5;20' : '17;20.5;17'} dur="4.2s" repeatCount="indefinite" />
      </circle>

      {/* Slowly rotating Prabhamandala sunburst rays radiating behind the arch */}
      <g opacity={active ? '0.94' : '0.68'}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 0 -1.4"
          to="360 0 -1.4"
          dur="44s"
          repeatCount="indefinite"
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * 15 * Math.PI) / 180;
          const r1 = 10.6;
          const r2 = i % 2 === 0 ? 15.8 : 13.4;
          return (
            <line
              key={i}
              x1={Math.cos(a) * r1}
              y1={-1.4 + Math.sin(a) * r1}
              x2={Math.cos(a) * r2}
              y2={-1.4 + Math.sin(a) * r2}
              stroke="#ffe57f"
              strokeWidth={i % 2 === 0 ? '0.52' : '0.28'}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Dark sanctum backdrop inside the Ananda Nilayam arch */}
      <path
        d={`M ${x0} ${y0 + archH} L ${x0} ${y0 + 10.6} C ${x0} ${y0 + 2.8}, -4.9 ${y0}, 0 ${y0} C 4.9 ${y0}, ${-x0} ${y0 + 2.8}, ${-x0} ${y0 + 10.6} L ${-x0} ${y0 + archH} Z`}
        fill="#0b0905"
      />

      {/* User's sacred Lord Sri Venkateswara Swamy golden portrait */}
      <g clipPath="url(#swamyArchClip)">
        <image
          href="/images/venkateswara-swamy.webp"
          x={x0 - 0.15}
          y={y0 + 0.15}
          width={archW + 0.3}
          height={archH - 0.2}
          preserveAspectRatio="xMidYMid slice"
        />

        {/* Warm breathing shimmer over the glowing camphor aarti flames */}
        <circle cx="4.3" cy="9.2" r="4.6" fill="url(#aartiGlow)">
          <animate attributeName="opacity" values="0.35;0.82;0.42;0.9;0.35" dur="2.1s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Ornate Ananda Nilayam golden temple arch frame */}
      <path
        d={`M ${x0} ${y0 + archH} L ${x0} ${y0 + 10.6} C ${x0} ${y0 + 2.8}, -4.9 ${y0}, 0 ${y0} C 4.9 ${y0}, ${-x0} ${y0 + 2.8}, ${-x0} ${y0 + 10.6} L ${-x0} ${y0 + archH} Z`}
        fill="none"
        stroke="url(#templeGold)"
        strokeWidth="0.95"
      />
      <path
        d={`M ${x0 + 0.7} ${y0 + archH - 0.5} L ${x0 + 0.7} ${y0 + 10.7} C ${x0 + 0.7} ${y0 + 3.6}, -4.4 ${y0 + 0.75}, 0 ${y0 + 0.75} C 4.4 ${y0 + 0.75}, ${-x0 - 0.7} ${y0 + 3.6}, ${-x0 - 0.7} ${y0 + 10.7} L ${-x0 - 0.7} ${y0 + archH - 0.5}`}
        fill="none"
        stroke="#fff3b8"
        strokeOpacity="0.65"
        strokeWidth="0.24"
        strokeDasharray="0.9 0.7"
      />

      {/* Temple Kalasha (golden finial spire) atop arch */}
      <circle cx="0" cy={y0 - 0.95} r="0.95" fill="url(#templeGold)" />
      <path d={`M 0 ${y0 - 2.6} L 0.58 ${y0 - 1.45} L -0.58 ${y0 - 1.45} Z`} fill="#fff3b8" />

      {/* Expanding golden blessing ripples radiating softly from Abhaya Mudra hand */}
      <g transform="translate(-2.0, 1.3)" pointerEvents="none">
        <circle r="1.4" fill="none" stroke="#ffe57f" strokeWidth="0.34">
          <animate attributeName="r" values="1.2;5.8;1.2" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.88;0;0.88" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle r="1.4" fill="none" stroke="#fff8d6" strokeWidth="0.24">
          <animate attributeName="r" values="1.2;7.6;1.2" dur="2.8s" begin="1.15s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.65;0;0.65" dur="2.8s" begin="1.15s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Sacred golden pedestal bar resting cleanly on Tirumala Hills */}
      <rect x={x0 - 1.0} y={y0 + archH - 0.35} width={archW + 2.0} height="1.55" rx="0.75" fill="#173212" stroke="url(#templeGold)" strokeWidth="0.5" />

      {/* Reverent label right above the temple Kalasha */}
      <text
        x="0"
        y={y0 - 3.9}
        textAnchor="middle"
        fontSize="1.9"
        fontWeight="700"
        letterSpacing="0.14"
        fill="#ffe885"
      >
        SRI VENKATESWARA SWAMY
      </text>
    </g>
  );
}

/**
 * Reverent golden temple arch depicting Sri Kalahasteeswara Swamy (sacred Vayu Lingam)
 * right at Srikalahasti on the map, radiating a warm Prabhamandala halo, diya lamp shimmer,
 * and blessing stream toward G7 Restaurant.
 */
function KalahasteeswaraSanctum({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  const archW = 16.0;
  const archH = 21.2;
  const x0 = -archW / 2;
  const y0 = -10.6;

  return (
    <g
      transform="translate(67.5, 44)"
      onClick={onSelect}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label="Sri Kalahasteeswara Swamy Temple — 9 km from G7 Restaurant"
    >
      <defs>
        <radialGradient id="kalahastiAura" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#ffe885" stopOpacity={active ? '0.78' : '0.48'} />
          <stop offset="48%" stopColor="#f5c518" stopOpacity={active ? '0.3' : '0.16'} />
          <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kalahastiGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff3b8" />
          <stop offset="50%" stopColor="#f2be22" />
          <stop offset="100%" stopColor="#9e6d12" />
        </linearGradient>
        <radialGradient id="kalahastiDiya" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c2" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <clipPath id="kalahastiArchClip">
          <path
            d={`M ${x0 + 0.45} ${y0 + archH - 0.45} L ${x0 + 0.45} ${y0 + 7.2} C ${x0 + 0.45} ${y0 + 2.2}, -3.6 ${y0 + 0.35}, 0 ${y0 + 0.35} C 3.6 ${y0 + 0.35}, ${-x0 - 0.45} ${y0 + 2.2}, ${-x0 - 0.45} ${y0 + 7.2} L ${-x0 - 0.45} ${y0 + archH - 0.45} Z`}
          />
        </clipPath>
      </defs>

      {/* Soft pulsing divine aura around Srikalahasti temple */}
      <circle cx="0" cy="-0.4" r={active ? '17.5' : '14.5'} fill="url(#kalahastiAura)">
        <animate attributeName="r" values={active ? '15.5;19;15.5' : '13.2;16;13.2'} dur="4.4s" repeatCount="indefinite" />
      </circle>

      {/* Slowly rotating Prabhamandala sunburst rays */}
      <g opacity={active ? '0.92' : '0.62'}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="360 0 -0.8"
          to="0 0 -0.8"
          dur="48s"
          repeatCount="indefinite"
        />
        {Array.from({ length: 20 }).map((_, i) => {
          const a = (i * 18 * Math.PI) / 180;
          const r1 = 8.4;
          const r2 = i % 2 === 0 ? 12.6 : 10.6;
          return (
            <line
              key={i}
              x1={Math.cos(a) * r1}
              y1={-0.8 + Math.sin(a) * r1}
              x2={Math.cos(a) * r2}
              y2={-0.8 + Math.sin(a) * r2}
              stroke="#ffe57f"
              strokeWidth={i % 2 === 0 ? '0.46' : '0.24'}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Dark sanctum backdrop */}
      <path
        d={`M ${x0} ${y0 + archH} L ${x0} ${y0 + 7.2} C ${x0} ${y0 + 2.0}, -3.9 ${y0}, 0 ${y0} C 3.9 ${y0}, ${-x0} ${y0 + 2.0}, ${-x0} ${y0 + 7.2} L ${-x0} ${y0 + archH} Z`}
        fill="#1a0b0d"
      />

      {/* User's sacred Sri Kalahasteeswara Swamy (Vayu Lingam) portrait */}
      <g clipPath="url(#kalahastiArchClip)">
        <image
          href="/images/srikalahasteeswara-swamy.webp"
          x={x0 - 0.1}
          y={y0 + 0.1}
          width={archW + 0.2}
          height={archH - 0.15}
          preserveAspectRatio="xMidYMid slice"
        />
        {/* Subtle breathing glow over the sacred Vayu Lingam lamps */}
        <circle cx="0" cy="-2.2" r="5.2" fill="url(#kalahastiDiya)">
          <animate attributeName="opacity" values="0.22;0.62;0.28;0.68;0.22" dur="2.6s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Ornate golden temple arch frame */}
      <path
        d={`M ${x0} ${y0 + archH} L ${x0} ${y0 + 7.2} C ${x0} ${y0 + 2.0}, -3.9 ${y0}, 0 ${y0} C 3.9 ${y0}, ${-x0} ${y0 + 2.0}, ${-x0} ${y0 + 7.2} L ${-x0} ${y0 + archH} Z`}
        fill="none"
        stroke="url(#kalahastiGold)"
        strokeWidth="0.9"
      />
      <path
        d={`M ${x0 + 0.6} ${y0 + archH - 0.4} L ${x0 + 0.6} ${y0 + 7.2} C ${x0 + 0.6} ${y0 + 2.6}, -3.4 ${y0 + 0.6}, 0 ${y0 + 0.6} C 3.4 ${y0 + 0.6}, ${-x0 - 0.6} ${y0 + 2.6}, ${-x0 - 0.6} ${y0 + 7.2} L ${-x0 - 0.6} ${y0 + archH - 0.4}`}
        fill="none"
        stroke="#fff3b8"
        strokeOpacity="0.6"
        strokeWidth="0.22"
        strokeDasharray="0.8 0.65"
      />

      {/* Temple Kalasha (golden finial) */}
      <circle cx="0" cy={y0 - 0.85} r="0.82" fill="url(#kalahastiGold)" />
      <path d={`M 0 ${y0 - 2.25} L 0.5 ${y0 - 1.3} L -0.5 ${y0 - 1.3} Z`} fill="#fff3b8" />

      {/* Sacred golden pedestal bar resting cleanly above Srikalahasti · 9 km pin */}
      <rect x={x0 - 0.85} y={y0 + archH - 0.3} width={archW + 1.7} height="1.35" rx="0.68" fill="#173212" stroke="url(#kalahastiGold)" strokeWidth="0.45" />

      {/* Label centered cleanly above Kalasha */}
      <text
        x="0"
        y={y0 - 3.3}
        textAnchor="middle"
        fontSize="1.72"
        fontWeight="700"
        letterSpacing="0.12"
        fill="#ffe885"
      >
        SRI KALAHASTISWARA
      </text>
    </g>
  );
}

/**
 * Interactive Srikalahasti & Tirupati Corridor Distance Map
 * Centered on our ONE flagship Pure Veg home: G7 Restaurant (Merlapaka Toll Plaza, Yerpedu)
 * Showcasing Lord Sri Venkateswara Swamy blessing from Tirumala Hills toward G7,
 * popular landmarks with non-overlapping distance HUD, and our famous G7 Spl. Dosa.
 */
export function SpiceMapSection({
  menuItems,
  onExploreDishQuery,
  onSelectDish,
}: SpiceMapSectionProps) {
  const [activePlace, setActivePlace] = useState<NearbyPlace>(
    NEARBY_PLACES.find((p) => p.id === 'tirumala-temple') || NEARBY_PLACES[0]
  );

  const famousDosa = useMemo(
    () =>
      menuItems.find((m) => m.name.toLowerCase().includes('g7 spl. dosa')) ||
      menuItems.find((m) => m.name.toLowerCase().includes('masala dosa')) ||
      menuItems[0],
    [menuItems]
  );

  const isTirumalaActive = activePlace.id === 'tirumala-temple';
  const isKalahastiActive = activePlace.id === 'srikalahasti';
  const blessingBeamPath = 'M 21.6 27.5 Q 37 31 50 52';
  const kalahastiBeamPath = 'M 63.0 44 Q 56 46 50 52';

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
                We have <strong className="text-white">one pure veg kitchen</strong> — blessed on the sacred Tirumala–Srikalahasti corridor at Merlapaka Toll Plaza. Tap any popular place on the map for distance, drive time &amp; our famous <strong className="text-[#f5c518]">G7 Spl. Dosa</strong>.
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

          {/* RIGHT: Illustrated Sacred Tirumala–Srikalahasti Corridor Map */}
          <div className="lg:col-span-7 relative mx-auto w-full max-w-[660px] aspect-[100/98]">
            <div className="absolute inset-0 rounded-[36px] bg-[radial-gradient(circle_at_30%_34%,rgba(245,197,24,0.22),rgba(20,44,21,0.92)_52%,rgba(12,26,13,0.98)_100%)] border border-[#e4bb67]/40 shadow-[0_32px_65px_-18px_rgba(0,0,0,0.62)] overflow-hidden">
              <svg
                viewBox="0 0 100 98"
                className="w-full h-full"
                aria-label="Interactive Tirumala & Srikalahasti corridor map with Lord Sri Venkateswara Swamy blessing G7 Restaurant"
              >
                <defs>
                  <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f5c518" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="blessBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff3b8" stopOpacity="0.78" />
                    <stop offset="55%" stopColor="#f5c518" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#f5c518" stopOpacity="0.06" />
                  </linearGradient>
                </defs>

                {/* Subtle cartographic grid lines */}
                {[20, 40, 60, 80].map((v) => (
                  <g key={`grid-${v}`} opacity="0.06">
                    <line x1={v} y1={0} x2={v} y2={98} stroke="#f3dc9f" strokeWidth="0.25" />
                    <line x1={0} y1={v} x2={100} y2={v} stroke="#f3dc9f" strokeWidth="0.25" />
                  </g>
                ))}

                {/* Stylized Tirumala Seven Hills topographic contours */}
                <g opacity="0.42" fill="none" stroke="#85a66c" strokeWidth="0.45">
                  <ellipse cx="17" cy="40" rx="23" ry="18.5" fill="#284628" fillOpacity="0.4" />
                  <ellipse cx="17" cy="40" rx="17" ry="13.5" />
                  <ellipse cx="17" cy="40" rx="11" ry="8.5" />
                </g>

                {/* Subtle sacred temple-forest tree tufts around the hills */}
                {[
                  [6, 46], [8.5, 49.5], [12, 52], [28, 46], [31, 41],
                  [7, 36], [29, 34], [58, 72], [55.5, 81], [72, 60],
                ].map(([tx, ty], i) => (
                  <circle
                    key={`tree-${i}`}
                    cx={tx}
                    cy={ty}
                    r="0.95"
                    fill="#3a6133"
                    fillOpacity="0.65"
                  />
                ))}

                {/* Shimmering Swarnamukhi River winding near Srikalahasti */}
                <path
                  d="M 52 96 C 56 80, 62 66, 65 53 C 68 41, 71 29, 77 18 C 82 9, 92 4, 99 2"
                  fill="none"
                  stroke="#3b8291"
                  strokeWidth="2.1"
                  strokeOpacity="0.46"
                  strokeLinecap="round"
                />
                <path
                  d="M 52 96 C 56 80, 62 66, 65 53 C 68 41, 71 29, 77 18 C 82 9, 92 4, 99 2"
                  fill="none"
                  stroke="#8ad2de"
                  strokeWidth="0.42"
                  strokeOpacity="0.5"
                  strokeDasharray="2 3"
                />
                <text
                  x="61"
                  y="79"
                  fontSize="1.95"
                  fill="#8ad2de"
                  opacity="0.7"
                  transform="rotate(-70 61 79)"
                  letterSpacing="0.22"
                >
                  SWARNAMUKHI RIVER
                </text>

                {/* Base NH-71 Highway Corridor */}
                <path
                  d="M 8 81 Q 25 72, 32 69 T 50 52 T 64 39 Q 72 32, 80 25"
                  fill="none"
                  stroke="#e4bb67"
                  strokeOpacity="0.28"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 8 81 Q 25 72, 32 69 T 50 52 T 64 39 Q 72 32, 80 25"
                  fill="none"
                  stroke="#f3dc9f"
                  strokeOpacity="0.55"
                  strokeWidth="0.35"
                  strokeDasharray="1.8 1.8"
                />

                {/* Golden bridge mark where NH-71 crosses Swarnamukhi River */}
                <line x1="65.8" y1="36.2" x2="68.5" y2="39.3" stroke="#f5c518" strokeWidth="0.55" strokeOpacity="0.7" />
                <line x1="63.5" y1="38.2" x2="66.2" y2="41.3" stroke="#f5c518" strokeWidth="0.55" strokeOpacity="0.7" />

                {/* Base NH-16 East Coast Highway */}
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
                  d="M 18 76 C 14 64, 19 54, 18 44"
                  fill="none"
                  stroke="#e4bb67"
                  strokeOpacity="0.38"
                  strokeWidth="1.15"
                  strokeDasharray="1.2 1.2"
                />

                {/* Highway Shields */}
                <g transform="translate(53.5, 41)">
                  <rect x="-4" y="-2" width="8" height="3.8" rx="1" fill="#0f2310" stroke="#e4bb67" strokeWidth="0.35" />
                  <text y="0.7" textAnchor="middle" fontSize="2" fill="#f5c518" fontWeight="700">NH-71</text>
                </g>
                <g transform="translate(84, 55)">
                  <rect x="-4" y="-2" width="8" height="3.8" rx="1" fill="#0f2310" stroke="#e4bb67" strokeWidth="0.35" />
                  <text y="0.7" textAnchor="middle" fontSize="2" fill="#f5c518" fontWeight="700">NH-16</text>
                </g>

                {/* Faint preview routes for idle landmarks */}
                {NEARBY_PLACES.filter((p) => p.id !== activePlace.id).map((p) => (
                  <path
                    key={`idle-${p.id}`}
                    d={p.routeD}
                    fill="none"
                    stroke="#f3dc9f"
                    strokeOpacity="0.2"
                    strokeWidth="0.4"
                    strokeDasharray="1.2 1.8"
                  />
                ))}

                {/* Active glowing highway route curve + animated light traveler dot */}
                <path
                  d={activePlace.routeD}
                  fill="none"
                  stroke="#f5c518"
                  strokeOpacity="0.32"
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

                {/* SACRED GOLDEN BLESSING STREAM flowing from Lord Venkateswara's hand → G7 Restaurant! */}
                <path
                  d={blessingBeamPath}
                  fill="none"
                  stroke="url(#blessBeam)"
                  strokeWidth={isTirumalaActive ? '3.4' : '2.1'}
                  strokeLinecap="round"
                  opacity={isTirumalaActive ? '0.92' : '0.6'}
                />
                <path
                  d={blessingBeamPath}
                  fill="none"
                  stroke="#fff5c0"
                  strokeWidth="0.42"
                  strokeDasharray="1.2 2.4"
                  opacity="0.8"
                />
                {/* Drifting golden flower-petal / divine light motes flowing down toward G7 */}
                {[0, 0.9, 1.8, 2.7, 3.6].map((delay, i) => (
                  <circle
                    key={`mote-${i}`}
                    r={i % 2 === 0 ? '0.95' : '0.65'}
                    fill={i % 2 === 0 ? '#ffe885' : '#ffbf69'}
                    opacity="0.9"
                  >
                    <animateMotion dur="4.5s" begin={`${delay}s`} repeatCount="indefinite" path={blessingBeamPath} />
                    <animate attributeName="opacity" values="0;1;0.9;0" dur="4.5s" begin={`${delay}s`} repeatCount="indefinite" />
                  </circle>
                ))}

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

                {/* SACRED GOLDEN BLESSING STREAM flowing from Sri Kalahasteeswara Swamy → G7 Restaurant */}
                <path
                  d={kalahastiBeamPath}
                  fill="none"
                  stroke="url(#blessBeam)"
                  strokeWidth={isKalahastiActive ? '3.2' : '2.0'}
                  strokeLinecap="round"
                  opacity={isKalahastiActive ? '0.92' : '0.58'}
                />
                <path
                  d={kalahastiBeamPath}
                  fill="none"
                  stroke="#fff5c0"
                  strokeWidth="0.4"
                  strokeDasharray="1.1 2.2"
                  opacity="0.78"
                />
                {[0.4, 1.9, 3.4].map((delay, i) => (
                  <circle
                    key={`kmote-${i}`}
                    r={i % 2 === 0 ? '0.85' : '0.6'}
                    fill={i % 2 === 0 ? '#ffe885' : '#ffbf69'}
                    opacity="0.9"
                  >
                    <animateMotion dur="4.2s" begin={`${delay}s`} repeatCount="indefinite" path={kalahastiBeamPath} />
                    <animate attributeName="opacity" values="0;1;0.9;0" dur="4.2s" begin={`${delay}s`} repeatCount="indefinite" />
                  </circle>
                ))}

                {/* LORD SRI VENKATESWARA SWAMY SANCTUM ATOP TIRUMALA HILLS */}
                <VenkateswaraSanctum active={isTirumalaActive} />

                {/* SRI KALAHASTISWARA SWAMY (VAYU LINGAM) SANCTUM AT SRIKALAHASTI */}
                <KalahasteeswaraSanctum
                  active={isKalahastiActive}
                  onSelect={() => {
                    const sk = NEARBY_PLACES.find((pl) => pl.id === 'srikalahasti');
                    if (sk) setActivePlace(sk);
                  }}
                />
              </svg>

              {/* Clickable hotspot overlay right over Lord Venkateswara Swamy to select Tirumala */}
              <button
                type="button"
                onClick={() => {
                  const tir = NEARBY_PLACES.find((p) => p.id === 'tirumala-temple');
                  if (tir) setActivePlace(tir);
                }}
                style={{ left: '18%', top: '26%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-28 rounded-full z-20 cursor-pointer focus:outline-none"
                aria-label="Lord Sri Venkateswara Swamy — Tirumala Temple (52 km)"
                title="Blessed by Lord Sri Venkateswara Swamy · Tap for Tirumala route"
              />

              {/* G7 Restaurant Home Beacon */}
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

              {/* Non-Overlapping Floating Active Route HUD (wide-open top-right sky, clear of Ask Raghavan!) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlace.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5c518] text-[#173212] shadow-xl border border-white/60"
                >
                  <Car className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[10.5px] sm:text-[11.5px] font-extrabold whitespace-nowrap">
                    {activePlace.shortName} → G7 · {activePlace.distanceKm} km · {activePlace.duration}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Bottom-left Sacred Compass Legend */}
              <div className="absolute left-3.5 bottom-3.5 sm:left-4 sm:bottom-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0f1f0c]/88 border border-[#e4bb67]/35 text-[9.5px] sm:text-[10px] text-[#f3dc9f]">
                <Compass className="w-3.5 h-3.5 text-[#f5c518]" />
                <span className="font-semibold tracking-wider uppercase">
                  <span className="gr-telugu font-bold tracking-normal">ఓం గోవిందా</span> · Tap any stop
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
