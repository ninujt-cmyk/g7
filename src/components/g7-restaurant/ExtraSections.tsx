'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  QrCode,
  Star,
  X,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { formatINR, type FulfillmentType, type MenuItemDTO } from '@/lib/food-ordering';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  CULINARY_TRIVIA,
  GUEST_REVIEWS,
  JOURNEY_STEPS,
  OPENING_HOURS,
} from './g7-restaurant-data';

/* -------------------------------------------------------------------------- */
/* 1. MOODY SPOTLIGHT DISH — LEFT STORY + RIGHT GLASS HEAT PANEL (.heat)      */
/* -------------------------------------------------------------------------- */
export function SpotlightSection({
  dish,
  onOpenDish,
}: {
  dish: MenuItemDTO | undefined;
  onOpenDish: (dish: MenuItemDTO) => void;
}) {
  const [heatLevel, setHeatLevel] = useState<0 | 1 | 2>(2);
  const levels = [
    {
      name: 'Mild',
      desc: 'Gentle warmth. All the heirloom flavour, none of the fire.',
      flames: 1,
      color: '#e2a11b',
    },
    {
      name: 'Medium',
      desc: 'How most of India eats it daily — lively, aromatic, balanced.',
      flames: 2,
      color: '#e07b25',
    },
    {
      name: 'Andhra Hot',
      desc: 'The real Guntur thing. You have been warned.',
      flames: 3,
      color: '#b8382b',
    },
  ];

  const heroImg =
    dish?.image ||
    '/images/dishes/south-thali.webp';

  return (
    <section
      id="spotlight"
      className="relative min-h-[600px] bg-[#0f1c0f] text-[#f6f2ea] overflow-hidden flex items-center"
    >
      <img
        src={heroImg}
        alt={dish?.name || 'Fiery Andhra Specialty'}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,22,10,.92) 0%, rgba(10,22,10,.72) 40%, rgba(10,22,10,.28) 72%, rgba(10,22,10,.6) 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="hidden md:block absolute left-1/2 bottom-16 w-28 h-28 rounded-full bg-white/15 blur-2xl gr-steam"
      />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
        {/* LEFT: Story + Price + Tags + Gold Button */}
        <div className="w-full lg:w-[min(520px,48%)] space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4bb67]">
            This week’s spotlight
          </p>
          <h2 className="gr-serif text-4xl sm:text-6xl font-medium text-white leading-[0.98]">
            {dish?.name || 'Ghee Karam Dosa'}
          </h2>
          <p className="text-sm sm:text-base text-[#f6f2ea]/82 leading-relaxed">
            {dish?.description ||
              'Stone-ground Guntur chilies, Srikalahasti heirloom spices, and slow clay-oven sear.'}
          </p>

          {dish && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="gr-serif text-3xl text-white font-semibold">
                {formatINR(dish.price)}
              </span>
              {dish.isVeg && (
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded bg-[#2f7a32] text-white">
                  VEG
                </span>
              )}
              {dish.isJainAvailable && (
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded bg-[#4c7a2b] text-white">
                  SATVIK / JAIN
                </span>
              )}
              {dish.dietary.some((d) => d.toLowerCase().includes('gluten')) && (
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded bg-[#bf8d30] text-[#173212]">
                  GLUTEN-FREE
                </span>
              )}
            </div>
          )}

          {dish && (
            <button
              type="button"
              onClick={() => onOpenDish(dish)}
              className="mt-2 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[#e4bb67] hover:bg-[#f3dc9f] text-[#173212] font-semibold text-sm shadow-xl transition-all cursor-pointer"
            >
              See &amp; customize this dish
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* RIGHT: Dedicated Translucent Dark Glass Heat Panel (.heat) */}
        <div className="w-full lg:w-[340px] rounded-[26px] bg-[#0f170e]/75 backdrop-blur-xl border border-[#e4bb67]/30 p-6 space-y-4 shadow-2xl">
          <h4 className="gr-serif text-2xl text-white font-medium">
            Pick your heat
          </h4>

          <div className="space-y-2.5">
            {levels.map((lvl, idx) => {
              const active = heatLevel === idx;
              return (
                <button
                  key={lvl.name}
                  type="button"
                  onClick={() => setHeatLevel(idx as 0 | 1 | 2)}
                  className={cn(
                    'w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer',
                    active
                      ? 'bg-white/15 border-[#f5c518] shadow-md'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-white">
                      {lvl.name}
                    </span>
                    <span className="flex items-center gap-0.5">
                      {[1, 2, 3].map((n) => (
                        <Flame
                          key={n}
                          className="w-3.5 h-3.5"
                          style={{
                            color: n <= lvl.flames ? lvl.color : 'rgba(255,255,255,0.2)',
                            fill: n <= lvl.flames ? lvl.color : 'transparent',
                          }}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-white/70 leading-snug">
                    {lvl.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] text-[#e4bb67]/85 leading-relaxed pt-1">
            Starters, curries, biryanis &amp; spicy dosas can all be made at your preferred heat level.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. PEEKING JOURNEY CAROUSEL (#why)                                         */
/* -------------------------------------------------------------------------- */
export function JourneyCarousel() {
  const [idx, setIdx] = useState(0);
  const step = JOURNEY_STEPS[idx];
  const nextStep = JOURNEY_STEPS[(idx + 1) % JOURNEY_STEPS.length];

  return (
    <section
      id="why"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-2">
              Why G7 · how it’s made
            </p>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium leading-tight">
              From the spice jar{' '}
              <em className="italic text-[#96681f]">to your table.</em>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="gr-serif text-3xl text-[#173212] font-semibold mr-2">
              {step.num}
              <span className="text-[#6d6a62] text-xl"> / 0{JOURNEY_STEPS.length}</span>
            </span>
            <button
              type="button"
              onClick={() => setIdx((p) => (p === 0 ? JOURNEY_STEPS.length - 1 : p - 1))}
              aria-label="Previous step"
              className="w-10 h-10 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#173212]" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((p) => (p + 1) % JOURNEY_STEPS.length)}
              aria-label="Next step"
              className="w-10 h-10 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active card + faded peeking next card (Asha .jr-stage feel) */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
                className="h-full grid md:grid-cols-12 bg-[#f6f2ea] rounded-[30px] overflow-hidden border border-[#ebe6dc]"
              >
                <div className="md:col-span-6 h-[270px] md:h-[380px]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                  <span className="gr-serif text-5xl text-[#bf8d30]/70 font-medium leading-none">
                    {step.num}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#96681f]">
                    {step.kicker}
                  </span>
                  <h3 className="gr-serif text-3xl text-[#173212] font-medium leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4b4840] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Faded Peek of Next Slide */}
          <button
            type="button"
            onClick={() => setIdx((p) => (p + 1) % JOURNEY_STEPS.length)}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between text-left rounded-[30px] p-6 bg-[#f6f2ea]/55 border border-[#ebe6dc] opacity-55 hover:opacity-100 transition-opacity cursor-pointer overflow-hidden"
          >
            <div>
              <span className="gr-serif text-4xl text-[#bf8d30]">{nextStep.num}</span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#96681f] font-semibold mt-2">
                Up Next · {nextStep.kicker}
              </p>
              <h4 className="gr-serif text-2xl text-[#173212] mt-2 leading-tight">
                {nextStep.title}
              </h4>
            </div>
            <img
              src={nextStep.image}
              alt={nextStep.title}
              className="w-full h-36 rounded-2xl object-cover mt-4"
            />
          </button>
        </div>

        {/* Clickable progress line + step dots (Asha .jr-dots / .jr-line feel) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            {JOURNEY_STEPS.map((s, i) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Go to step ${s.num}: ${s.title}`}
                className={cn(
                  'h-2 rounded-full transition-all cursor-pointer',
                  i === idx ? 'w-10 bg-[#173212]' : 'w-2.5 bg-[#e2d8c0] hover:bg-[#bf8d30]'
                )}
              />
            ))}
          </div>
          <div className="flex-1 max-w-md h-1 rounded-full bg-[#ebe6dc] overflow-hidden hidden sm:block">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#173212] via-[#bf8d30] to-[#f5c518]"
              animate={{ width: `${((idx + 1) / JOURNEY_STEPS.length) * 100}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#96681f] font-semibold">
            {step.kicker}
          </span>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ARTISAN PANTRY & GHEE SHOP WITH ANIMATED BEES (#shop)                   */
/* -------------------------------------------------------------------------- */
function TinyBee({ className, idSuffix }: { className?: string; idSuffix: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      className={cn('drop-shadow-[0_6px_6px_rgba(25,14,0,0.45)] pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`abd-${idSuffix}`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffe16a" />
          <stop offset="55%" stopColor="#d99714" />
          <stop offset="100%" stopColor="#7a4405" />
        </radialGradient>
        <radialGradient id={`thx-${idSuffix}`} cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6c4b1e" />
          <stop offset="55%" stopColor="#35210b" />
          <stop offset="100%" stopColor="#140c04" />
        </radialGradient>
        <linearGradient id={`wing-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#f9f1d8" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#e5cf93" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Delicate legs tucked beneath thorax */}
      <g stroke="#1c1106" strokeWidth="1.25" strokeLinecap="round" fill="none">
        <path d="M24 30 Q21 35 18 37" />
        <path d="M28 31 Q27 37 25 39" />
        <path d="M33 30 Q35 36 39 38" />
        <path d="M22 28 Q17 32 14 33" />
      </g>

      {/* Translucent veined fluttering rear wing */}
      <g className="gr-bee-wing-r">
        <ellipse cx="38" cy="14" rx="11.5" ry="5.2" transform="rotate(-24 38 14)" fill={`url(#wing-${idSuffix})`} stroke="#8b6b36" strokeWidth="0.65" />
        <path d="M30 18 Q37 13 46 10 M33 17 Q39 16 44 15" stroke="#8b6b36" strokeWidth="0.4" strokeOpacity="0.55" fill="none" />
      </g>

      {/* Translucent veined fluttering front wing */}
      <g className="gr-bee-wing-l">
        <ellipse cx="22" cy="12" rx="13.5" ry="5.8" transform="rotate(26 22 12)" fill={`url(#wing-${idSuffix})`} stroke="#7a5a29" strokeWidth="0.7" />
        <path d="M29 19 Q21 12 11 7 M26 18 Q19 14 13 13 M22 13 Q18 10 15 9" stroke="#7a5a29" strokeWidth="0.45" strokeOpacity="0.6" fill="none" />
      </g>

      {/* Stinger */}
      <path d="M51 28.5 L57 30.2 L50.8 31.2 Z" fill="#1b1106" />

      {/* Realistic shaded curved honeybee abdomen with natural black bands */}
      <ellipse cx="41" cy="27.5" rx="12" ry="7.4" transform="rotate(10 41 27.5)" fill={`url(#abd-${idSuffix})`} stroke="#382208" strokeWidth="0.75" />
      <path d="M34 20.8 Q36.8 27 33.8 33.5" stroke="#180e04" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M39.5 20.6 Q42.8 27.5 39.2 34.4" stroke="#180e04" strokeWidth="2.9" strokeLinecap="round" fill="none" />
      <path d="M45 21.6 Q47.8 27.8 44.5 33.8" stroke="#180e04" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M49.5 23.6 Q51.4 27.8 49 31.8" stroke="#180e04" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Glossy sunlight highlight along top of abdomen */}
      <ellipse cx="41" cy="23.6" rx="7.2" ry="1.6" transform="rotate(10 41 23.6)" fill="#fff4b8" fillOpacity="0.48" />

      {/* Fuzzy dark golden-brown thorax */}
      <ellipse cx="26.5" cy="25.5" rx="7.5" ry="6.6" fill={`url(#thx-${idSuffix})`} stroke="#140c04" strokeWidth="0.6" />
      <path d="M22 22.5 C24.5 19.5, 29 19.8, 31 22.5" stroke="#d19a2a" strokeWidth="1.2" strokeOpacity="0.55" fill="none" />
      <path d="M21 25 C24 22.5, 29 22.5, 32 25" stroke="#c78b1b" strokeWidth="1" strokeOpacity="0.45" fill="none" />

      {/* Head & compound eye */}
      <circle cx="17.8" cy="25.2" r="4.8" fill="#180f05" />
      <ellipse cx="16.2" cy="24.5" rx="2.1" ry="2.8" fill="#090603" />
      <circle cx="15.4" cy="23.5" r="0.65" fill="#fffdf6" fillOpacity="0.7" />

      {/* Delicate segmented antennae */}
      <path d="M15.2 21.8 Q11.5 17.5 8 18.2" stroke="#1a1006" strokeWidth="1.15" strokeLinecap="round" fill="none" />
      <path d="M16.8 20.8 Q14.5 15.5 11.2 14.5" stroke="#1a1006" strokeWidth="1.15" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function PantryShopSection({
  pantryItems,
  onSelectDish,
  onQuickAdd,
}: {
  pantryItems: MenuItemDTO[];
  onSelectDish: (item: MenuItemDTO) => void;
  onQuickAdd?: (item: MenuItemDTO, el?: HTMLElement | null) => void;
}) {
  return (
    <section
      id="shop"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-[32px] bg-gradient-to-br from-[#fff6dc] via-[#f6e9c7] to-[#f5c518]/50 border border-[#e8dfc9] p-4 shadow-xl">
            <div className="relative overflow-hidden rounded-[24px]">
              <img
                src="/images/dishes/wild-honey.webp"
                alt="Golden raw wild honey dripping from wooden dipper into glass jar"
                loading="lazy"
                decoding="async"
                className="w-full h-[370px] object-cover"
              />
              {/* Subtle warm amber rim glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#3a1f05]/45 via-transparent to-[#f5c518]/12 pointer-events-none"
              />
              {/* Delicate curved dotted pollen trails */}
              <svg
                viewBox="0 0 400 370"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                aria-hidden="true"
              >
                <path d="M 38 78 Q 105 32, 185 88 T 318 68" fill="none" stroke="#fff3c4" strokeWidth="1.2" strokeDasharray="3 7" />
                <path d="M 340 215 Q 275 168, 225 225 T 95 255" fill="none" stroke="#ffe794" strokeWidth="1.1" strokeDasharray="2 8" />
              </svg>
            </div>

            {/* 7 lifelike animated honeybees hovering around the dripping honey & card edges */}
            <TinyBee idSuffix="1" className="w-11 h-8 absolute top-6 left-6 gr-bee-1 z-20" />
            <TinyBee idSuffix="2" className="w-10 h-7 absolute top-16 right-6 gr-bee-2 z-20" />
            <TinyBee idSuffix="3" className="w-9 h-7 absolute top-36 left-2 gr-bee-3 z-20" />
            <TinyBee idSuffix="4" className="w-12 h-9 absolute top-44 right-14 gr-bee-4 z-20" />
            <TinyBee idSuffix="5" className="w-7 h-5 absolute bottom-20 left-12 gr-bee-5 z-20" />
            <TinyBee idSuffix="6" className="w-8 h-6 absolute -top-2 right-24 gr-bee-6 z-20" />
            <TinyBee idSuffix="7" className="w-9 h-7 absolute bottom-12 right-5 gr-bee-7 z-20" />

            <span className="absolute bottom-7 left-7 px-3.5 py-1.5 rounded-full bg-[#173212] text-[#f5c518] text-[11px] font-semibold uppercase tracking-[0.18em] shadow-lg border border-[#f5c518]/40 z-20">
              Pure Wild Forest Honey
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-2">
              Take G7 Home
            </p>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium mb-3">
              Wild Honey &amp;{' '}
              <em className="italic text-[#96681f]">Artisan Staples.</em>
            </h2>
            <p className="text-sm sm:text-base text-[#5d594d] max-w-xl leading-relaxed">
              Carry the golden sweetness of Srikalahasti home on your highway journey — raw forest honey, pure cow ghee classics, filter kaapi, and our famous G7 Spl. Dosa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {pantryItems.slice(0, 4).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectDish(item)}
                className="group bg-[#faf8f4] hover:bg-white rounded-[22px] p-3.5 border border-[#ebe6dc] hover:border-[#bf8d30] transition-all flex gap-3 items-center cursor-pointer shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="gr-serif text-lg font-semibold text-[#173212] line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#6d6a62] line-clamp-1 mt-0.5">
                    {item.servingSize || item.category}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-semibold text-sm text-[#173212]">
                      {formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      aria-label={`Quick add ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onQuickAdd) onQuickAdd(item, e.currentTarget);
                        else onSelectDish(item);
                      }}
                      className="w-7 h-7 rounded-full border border-[#173212]/25 hover:bg-[#173212] hover:text-[#f5c518] group-hover:border-[#bf8d30] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. BANQUET & DECOR — NUMBERED .bq-it LIST (#banquet)                       */
/* -------------------------------------------------------------------------- */
export function BanquetSection() {
  const items = [
    { no: '01', title: 'Banquet hall', desc: 'The Royal Grand Ballroom next to the restaurant — up to 500 guests.' },
    { no: '02', title: 'Décor services', desc: 'Flowers, brass lamps, mandap backdrops & table styling planned with you.' },
    { no: '03', title: 'Satvik & royal catering', desc: 'Dedicated Jain, temple-style, and Andhra feast buffets or live counters.' },
  ];

  return (
    <section
      id="banquet"
      className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
            Banquets &amp; Private Dining
          </p>
          <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium leading-[1.06]">
            Celebrate with us.{' '}
            <em className="italic text-[#96681f]">We cook, we decorate.</em>
          </h2>
          <p className="text-sm sm:text-base text-[#5d594d] leading-relaxed max-w-lg">
            Weddings, engagement lunches, poojas, family reunions &amp; corporate galas. Our kitchen caters the feast, and our décor team dresses the hall for your occasion.
          </p>

          <div className="space-y-2.5 pt-2">
            {items.map((it) => (
              <div
                key={it.no}
                className="grid grid-cols-[44px_1fr] gap-x-3.5 p-4 rounded-2xl bg-[#faf8f4] hover:bg-[#f6f2ea] border border-[#ebe6dc]/70 transition-colors"
              >
                <span className="gr-serif text-2xl font-semibold text-[#bf8d30] row-span-2 self-center">
                  {it.no}
                </span>
                <b className="text-sm font-semibold text-[#173212]">{it.title}</b>
                <p className="text-xs text-[#5d594d] mt-0.5">{it.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] text-sm font-semibold transition-colors"
            >
              Explore Banquet Hall
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919491708080"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#173212]/25 text-[#173212] hover:border-[#bf8d30] text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#96681f]" />
              Call Catering Desk
            </a>
            <a
              href="https://wa.me/919491708080?text=Namaskaram%20G7%20Restaurant%2C%20I%20would%20like%20to%20enquire%20about%20Banquet%20Hall%20%26%20Pure%20Veg%20Catering."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#1f8a4c] hover:bg-[#176c3a] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Quote
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[30px] overflow-hidden shadow-2xl border border-[#ebe6dc]">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=80"
              alt="The Royal Grand Ballroom Banquet Setup"
              loading="lazy"
              decoding="async"
              className="w-full h-[380px] sm:h-[460px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. WAYS TO ORDER — PHOTO CARDS + LAPTOP QR SCAN CARD (#ways)               */
/* -------------------------------------------------------------------------- */
export function WaysToOrderSection({
  onSelectMode,
  onOpenQr,
}: {
  onSelectMode: (mode: FulfillmentType) => void;
  onOpenQr: () => void;
}) {
  const ways = [
    {
      small: 'Staying guests',
      title: 'In-room dining',
      desc: 'White-glove tray service delivered straight to your suite.',
      cta: 'Order to room',
      img: '/images/rooms/luxury-room.jpg',
      action: () => onSelectMode('IN_ROOM'),
    },
    {
      small: 'On the highway',
      title: 'Express pickup',
      desc: 'Pre-order for Merlapaka Toll Plaza and skip the wait.',
      cta: 'Pre-order now',
      img: '/images/dishes/g7-spl-dosa.webp',
      action: () => onSelectMode('PICKUP'),
    },
    {
      small: 'At your doorstep',
      title: 'Local delivery',
      desc: 'Temperature-sealed delivery across Yerpedu & Srikalahasti.',
      cta: 'Check pincode',
      img: '/images/dishes/veg-biryani.webp',
      action: () => onSelectMode('DELIVERY'),
    },
    {
      small: 'Seated with us',
      title: 'Table QR order',
      desc: 'Link your table code to order straight to your server.',
      cta: 'Enter table code',
      img: '/images/dining/fine-dining.jpg',
      action: onOpenQr,
    },
    {
      small: 'Dine in style',
      title: 'Book a table',
      desc: 'Reserve a serene family table at G7 Pure Veg Spice House.',
      cta: 'Reserve now',
      img: '/images/dishes/south-thali.webp',
      href: '/booking',
    },
    {
      small: 'Big celebrations',
      title: 'Banquet & catering',
      desc: 'Bespoke weddings, darshan lunches & corporate galas.',
      cta: 'Plan event',
      img: '/images/hero/hero-1.jpg',
      href: '/events',
    },
  ];

  return (
    <section
      id="ways"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1360px] mx-auto space-y-10">
        {/* Header with Laptop QR Scan Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-2">
              How to order
            </p>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium leading-tight">
              Order online,{' '}
              <em className="italic text-[#96681f]">or call for the rest.</em>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="flex items-center gap-4 text-left p-3 pr-5 rounded-[20px] bg-white border border-[#ebe6dc] hover:border-[#bf8d30] shadow-sm transition-colors cursor-pointer max-w-[380px]"
          >
            <div className="w-16 h-16 rounded-xl bg-[#173212] text-[#f5c518] flex items-center justify-center shrink-0">
              <QrCode className="w-9 h-9" />
            </div>
            <div>
              <b className="block text-sm text-[#173212]">On a laptop or at a table?</b>
              <p className="text-xs text-[#6d6a62] mt-0.5">
                Tap here to link your table code and order seamlessly.
              </p>
            </div>
          </button>
        </div>

        {/* Full-Bleed Photo Cards with Dark Overlay & Pill CTA */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ways.map((w) => {
            const card = (
              <div className="group relative h-[320px] rounded-[26px] overflow-hidden text-left shadow-lg cursor-pointer">
                <img
                  src={w.img}
                  alt={w.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f170e]/92 via-[#0f170e]/35 to-[#0f170e]/20" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                  <span className="self-start text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25">
                    {w.small}
                  </span>
                  <div className="space-y-2.5">
                    <h3 className="gr-serif text-3xl font-medium leading-none">
                      {w.title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed max-w-[260px]">
                      {w.desc}
                    </p>
                    <span className="inline-flex items-center gap-1.5 mt-1 px-4 py-2 rounded-full bg-white text-[#173212] text-xs font-bold group-hover:bg-[#f5c518] transition-colors">
                      {w.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );

            return w.href ? (
              <Link key={w.title} href={w.href} className="block">
                {card}
              </Link>
            ) : (
              <button key={w.title} type="button" onClick={w.action} className="block w-full text-left">
                {card}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TableQrModal({
  open,
  onOpenChange,
  onBindTable,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onBindTable: (tableCode: string) => void;
}) {
  const [tableInput, setTableInput] = useState('G7-07');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] bg-white border-[#ebe6dc] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="gr-serif text-3xl text-[#173212] font-medium">
            Table QR Ordering
          </DialogTitle>
          <DialogDescription className="text-sm text-[#5d594d]">
            Enter the code printed on your table card (e.g. G7-07, SH-04) to sync your bag directly with your server.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="h-40 rounded-2xl bg-[#173212] flex flex-col items-center justify-center text-[#f3dc9f] gap-2 border border-[#bf8d30]/40">
            <QrCode className="w-16 h-16 text-[#f5c518]" />
            <span className="text-[11px] uppercase tracking-[0.2em]">Direct Table Sync</span>
          </div>
          <Input
            value={tableInput}
            onChange={(e) => setTableInput(e.target.value.toUpperCase())}
            placeholder="Table number (e.g. G7-07)"
            className="h-11 text-center font-semibold tracking-wider uppercase border-[#bf8d30]/50"
          />
          <button
            type="button"
            onClick={() => {
              if (!tableInput.trim()) return;
              onBindTable(tableInput.trim());
              onOpenChange(false);
            }}
            className="w-full h-11 rounded-full bg-[#173212] text-[#f5c518] font-semibold text-sm hover:bg-[#2c4a2c] cursor-pointer"
          >
            Link Table {tableInput || ''} &amp; Browse Menu
          </button>
          <button
            type="button"
            onClick={async () => {
              const code = (tableInput.trim() || 'G7-07').toUpperCase();
              const url = `https://www.g7hotels.in/?table=${encodeURIComponent(code)}`;
              try {
                await navigator.clipboard.writeText(url);
                toast({ title: `Table ${code} link copied!`, description: url });
              } catch {
                toast({ title: 'Copy link manually', description: url });
              }
            }}
            className="w-full h-9 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] text-xs font-semibold text-[#173212] cursor-pointer transition-colors"
          >
            Copy Shareable Link (?table={tableInput || 'G7-07'})
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. TRIVIA, STORY WITH SCRIPT MEANING CARD, REVIEWS (#trivia, #story)       */
/* -------------------------------------------------------------------------- */
const GOOGLE_MAPS_SHORT_URL = 'https://maps.app.goo.gl/ZTG5DtgHkzhs5imD8';

interface LiveGoogleState {
  live: boolean;
  mapsUrl: string;
  rating: number | null;
  reviewCount: number | null;
  reviews: Array<{
    id: string;
    authorName: string;
    authorPhoto?: string;
    rating: number;
    text: string;
    relativeTime: string;
    googleUri?: string;
  }>;
}

function GoogleBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
    </svg>
  );
}

export function TriviaAndStorySection() {
  const [triviaIdx, setTriviaIdx] = useState(0);
  const [triviaPaused, setTriviaPaused] = useState(false);

  useEffect(() => {
    if (triviaPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      setTriviaIdx((prev) => (prev + 1) % CULINARY_TRIVIA.length);
    }, 7000);
    return () => clearInterval(t);
  }, [triviaPaused]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('g7_table_club_email');
      if (saved) {
        setNewsletterEmail(saved);
        setJoined(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);
  const [googleState, setGoogleState] = useState<LiveGoogleState>({
    live: false,
    mapsUrl: GOOGLE_MAPS_SHORT_URL,
    rating: null,
    reviewCount: null,
    reviews: [],
  });

  useEffect(() => {
    let active = true;
    fetch('/api/google-reviews')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.live) {
          setGoogleState(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const fact = CULINARY_TRIVIA[triviaIdx];
  const showingLiveGoogle = googleState.live && googleState.reviews.length > 0;

  return (
    <>
      <section
        id="trivia"
        onMouseEnter={() => setTriviaPaused(true)}
        onMouseLeave={() => setTriviaPaused(false)}
        className="py-20 px-5 sm:px-10 lg:px-16 bg-white border-y border-[#ebe6dc]"
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#96681f]">
            ~ Tasty trivia ~
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={triviaIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-3"
            >
              <h2 className="gr-serif text-3xl sm:text-5xl text-[#173212] font-medium leading-tight">
                {fact.q}
              </h2>
              <p className="text-sm sm:text-base text-[#5d594d] max-w-2xl mx-auto leading-relaxed">
                {fact.a}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setTriviaIdx((p) => (p === 0 ? CULINARY_TRIVIA.length - 1 : p - 1))}
              className="w-9 h-9 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] flex items-center justify-center cursor-pointer"
              aria-label="Previous fact"
            >
              <ChevronLeft className="w-4 h-4 text-[#173212]" />
            </button>
            <div className="flex gap-1.5">
              {CULINARY_TRIVIA.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setTriviaIdx(i)}
                  className={cn(
                    'h-2 rounded-full transition-all cursor-pointer',
                    i === triviaIdx ? 'w-7 bg-[#173212]' : 'w-2 bg-[#ebe6dc]'
                  )}
                  aria-label={`Fact ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTriviaIdx((p) => (p + 1) % CULINARY_TRIVIA.length)}
              className="w-9 h-9 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] flex items-center justify-center cursor-pointer"
              aria-label="Next fact"
            >
              <ChevronRight className="w-4 h-4 text-[#173212]" />
            </button>
          </div>
        </div>
      </section>

      <section id="story" className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white">
        <div className="max-w-[1360px] mx-auto space-y-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 rounded-[30px] overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80"
                alt="G7 Executive Chef Raghavan"
                loading="lazy"
                decoding="async"
                className="w-full h-[410px] object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
                Our story
              </p>
              <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
                The warmth{' '}
                <em className="italic text-[#96681f]">in every plate.</em>
              </h2>
              <p className="text-sm sm:text-base text-[#4b4840] leading-relaxed">
                Born at the sacred crossroads of Tirumala and Srikalahasti, G7 Restaurant treats cooking as devotion. Every dish honours its real home — the biryani of Hyderabad, the fiery chilies of Rayalaseema, the Satvik temple thalis of Tirupati, and the frothy filter coffee of Madras.
              </p>

              {/* 4-Stat Editorial Pure Veg Credentials Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  { num: '121', label: 'Pure Veg Dishes' },
                  { num: '72', label: 'Satvik & Jain' },
                  { num: '24/7', label: 'Open Every Day' },
                  { num: '4.2★', label: 'Google Rated' },
                ].map((st) => (
                  <div
                    key={st.label}
                    className="rounded-2xl bg-[#faf8f4] border border-[#ebe6dc] px-4 py-3 text-center"
                  >
                    <p className="gr-serif text-2xl sm:text-3xl font-semibold text-[#173212] leading-none">
                      {st.num}
                    </p>
                    <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#96681f] font-semibold mt-1">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Asha-style Cultural Script Meaning Callout Box (.meaning) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-[20px] bg-white border border-[#ebe6dc] shadow-sm">
                <b className="gr-telugu text-3xl sm:text-4xl text-[#173212] font-semibold shrink-0 leading-none">
                  ఆతిథ్యం
                </b>
                <span className="text-xs sm:text-sm text-[#5d594d] leading-relaxed">
                  <em className="not-italic font-semibold text-[#173212]"><span className="gr-telugu">అతిథి దేవో భవ</span> (Atithi Devo Bhava)</em> — in Telugu tradition it means{' '}
                  <em className="not-italic font-semibold text-[#173212]">“the guest is divine.”</em>{' '}
                  It is the promise carried onto every G7 plate.
                </span>
              </div>
            </div>
          </div>

          <div id="reviews" className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-1 inline-flex items-center gap-2">
                  <GoogleBadgeIcon />
                  {showingLiveGoogle ? 'Verified 5-Star Google Reviews' : 'Guest Highlights · Find Us On Google Maps'}
                </p>
                <h3 className="gr-serif text-3xl sm:text-4xl text-[#173212] font-medium">
                  Loved by pilgrims, families &amp; gourmands.
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#faf8f4] border border-[#e8dfc9] text-xs sm:text-sm font-bold text-[#173212]">
                  <Star className="w-4 h-4 fill-[#f5c518] text-[#f5c518]" />
                  {(showingLiveGoogle && googleState.rating ? googleState.rating : 4.2).toFixed(1)} / 5
                  {showingLiveGoogle && googleState.reviewCount ? ` (${googleState.reviewCount} Google reviews)` : ' on Google'}
                </span>
                <a
                  href={googleState.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#173212] hover:bg-[#2c4a2c] text-[#f5c518] text-xs font-semibold shadow-sm transition-colors"
                >
                  <GoogleBadgeIcon />
                  Read All Reviews on Google
                </a>
                <a
                  href={googleState.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#bf8d30]/60 bg-white hover:bg-[#fff8e1] text-[#173212] text-xs font-semibold transition-colors"
                >
                  <Star className="w-3.5 h-3.5 fill-[#f5c518] text-[#f5c518]" />
                  Rate Us on Google
                </a>
              </div>
            </div>

            {showingLiveGoogle ? (
              <div className="grid md:grid-cols-3 gap-5">
                {googleState.reviews.map((r) => (
                  <a
                    key={r.id}
                    href={r.googleUri || googleState.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[24px] bg-[#faf8f4] hover:bg-white border border-[#ebe6dc] hover:border-[#bf8d30] p-6 space-y-4 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-[#f5c518] text-[#f5c518]" />
                          ))}
                        </div>
                        <GoogleBadgeIcon />
                      </div>
                      <p className="text-sm text-[#1f1e1a] leading-relaxed">“{r.text}”</p>
                    </div>
                    <div className="pt-3 border-t border-[#ebe6dc] flex items-center gap-3">
                      {r.authorPhoto && (
                        <img
                          src={r.authorPhoto}
                          alt={r.authorName}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover shrink-0 border border-[#e8dfc9]"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#173212] truncate">{r.authorName}</p>
                        <p className="text-xs text-[#6d6a62]">{r.relativeTime} · Verified Google</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-5">
                {GUEST_REVIEWS.map((r) => (
                  <div
                    key={r.name}
                    className="rounded-[24px] bg-[#faf8f4] border border-[#ebe6dc] p-6 space-y-4"
                  >
                    <div className="flex gap-0.5">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#f5c518] text-[#f5c518]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#1f1e1a] leading-relaxed">“{r.quote}”</p>
                    <div className="pt-2 border-t border-[#ebe6dc]">
                      <p className="font-semibold text-sm text-[#173212]">{r.name}</p>
                      <p className="text-xs text-[#6d6a62]">{r.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-[28px] bg-[#173212] text-[#f6f2ea] p-6 sm:p-10 lg:pr-28 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h3 className="gr-serif text-3xl text-white">We’d love to stay in touch.</h3>
                <p className="text-sm text-[#f6f2ea]/75 mt-1">
                  Seasonal festival menus, Sunday biryani drops &amp; dining privileges.
                </p>
              </div>
              {joined ? (
                <span className="px-5 py-2.5 rounded-full bg-[#f5c518] text-[#173212] text-sm font-semibold">
                  Welcome to G7 Table Club!
                </span>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const cleaned = newsletterEmail.trim();
                    if (!cleaned || !cleaned.includes('@')) {
                      toast({ title: 'Please enter a valid email address' });
                      return;
                    }
                    try {
                      window.localStorage.setItem('g7_table_club_email', cleaned);
                    } catch {
                      // ignore storage errors
                    }
                    setJoined(true);
                    toast({
                      title: 'Welcome to G7 Table Club!',
                      description: 'You are subscribed for seasonal menus & festival specials.',
                    });
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[380px]"
                >
                  <Input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 rounded-full bg-white/10 border-[#e4bb67]/40 text-white placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-full bg-[#f5c518] text-[#173212] font-semibold text-sm shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. VISIT + SCROLL-SAFE GOOGLE MAP SHIELD (#visit)                          */
/* -------------------------------------------------------------------------- */
export function VisitMapSection() {
  const [mapLive, setMapLive] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setIstTime('');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="visit"
      className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
                Visit us
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10.5px] font-bold text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                Open Now · 24 Hrs{istTime ? ` · ${istTime} IST` : ''}
              </span>
            </div>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
              Come hungry.
            </h2>
            <p className="text-sm sm:text-base text-[#5d594d] leading-relaxed">
              Merlapaka Toll Plaza, Yerpedu, Srikalahasti, Andhra Pradesh – 517619
              <br />
              Minutes from Srikalahasti Temple &amp; the Tirupati highway corridor.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="tel:+919491708080"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173212] hover:text-[#96681f]"
              >
                <Phone className="w-4 h-4 text-[#96681f]" />
                +91 94917 08080
              </a>
              <a
                href="mailto:dining@g7hotels.in"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173212] hover:text-[#96681f]"
              >
                <Mail className="w-4 h-4 text-[#96681f]" />
                dining@g7hotels.in
              </a>
            </div>
          </div>

          <div className="rounded-[24px] bg-[#faf8f4] border border-[#ebe6dc] divide-y divide-[#ebe6dc]">
            {OPENING_HOURS.map((h) => (
              <div key={h.day} className="p-4 flex items-center justify-between gap-4 text-sm">
                <div>
                  <p className="font-semibold text-[#173212]">{h.day}</p>
                  <p className="text-[11px] text-[#96681f] font-medium">{h.note}</p>
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#4b4840] whitespace-nowrap">
                  {h.hours}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 relative min-h-[420px] rounded-[28px] overflow-hidden border border-[#ebe6dc] shadow-xl bg-[#f6f2ea]">
          <iframe
            title="G7 Hotels Restaurant Map"
            src="https://maps.google.com/maps?q=13.699556,79.6131993&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
          />

          {!mapLive && (
            <button
              type="button"
              onClick={() => setMapLive(true)}
              aria-label="Activate interactive map"
              className="absolute inset-0 z-10 cursor-pointer bg-transparent"
            />
          )}

          {!mapLive ? (
            <span className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-3.5 py-1.5 rounded-full bg-[#0f170e]/80 text-white text-[10px] font-semibold uppercase tracking-[0.18em]">
              Click map to explore
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setMapLive(false)}
              className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-[#173212] text-[#f3dc9f] text-xs font-semibold shadow cursor-pointer"
            >
              Lock Map Scroll
            </button>
          )}

          <div
            className={cn(
              'absolute left-4 right-4 bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-2xl border border-[#ebe6dc] flex flex-wrap items-center gap-4 transition-all duration-500',
              mapLive ? 'translate-y-[140%] opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
            )}
          >
            <div className="w-11 h-11 rounded-full bg-[#173212] text-[#e4bb67] flex items-center justify-center shrink-0 gr-pin-bounce">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-[180px]">
              <p className="gr-serif text-xl font-semibold text-[#173212] leading-tight">
                G7 Restaurant · Tirupati Corridor
              </p>
              <p className="text-xs text-[#4b4840]">
                Merlapaka Toll Plaza, Yerpedu, AP – 517619 · Open 24 Hours · MJX7+R7
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/ZTG5DtgHkzhs5imD8"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#173212] text-[#f3dc9f] text-xs font-semibold shrink-0 hover:bg-[#2c4a2c]"
            >
              Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. OBSIDIAN FOOTER WITH GIANT HOVER-LIFT WORDMARK (#0f170e)                */
/* -------------------------------------------------------------------------- */
export function RestaurantWordmarkFooter() {
  const letters = 'G7 RESTAURANT'.split('');

  return (
    <footer className="bg-[#0f170e] text-[#a9ad9d] pt-16 pb-24 md:pb-8 px-5 sm:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto space-y-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="G7 Hotels"
                className="w-10 h-10 rounded-full object-cover border border-[#bf8d30]/40"
              />
              <div>
                <p className="gr-serif text-xl text-white leading-none">G7 Restaurant</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#e4bb67] mt-1">
                  By G7 Hotels
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed">
              100% Pure Veg · Taste | Trust | Purity — In Every Bowl. Srikalahasti, Tirupati Corridor.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e4bb67] font-semibold mb-3">
              Explore
            </p>
            <Link href="/order" className="block hover:text-white transition-colors">Order Food Online</Link>
            <Link href="/dining" className="block hover:text-white transition-colors">All G7 Kitchens</Link>
            <Link href="/rooms" className="block hover:text-white transition-colors">Rooms &amp; Suites</Link>
            <Link href="/events" className="block hover:text-white transition-colors">Banquets &amp; Events</Link>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e4bb67] font-semibold mb-3">
              Jump To
            </p>
            <a href="#specials" className="block hover:text-white transition-colors">Today’s Specials</a>
            <a href="#menu" className="block hover:text-white transition-colors">Full Menu</a>
            <a href="#map" className="block hover:text-white transition-colors">Route Map</a>
            <a href="#visit" className="block hover:text-white transition-colors">Visit &amp; Hours</a>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e4bb67] font-semibold mb-3">
              Guest Desk
            </p>
            <a href="tel:+919491708080" className="block hover:text-white">+91 94917 08080</a>
            <a href="mailto:dining@g7hotels.in" className="block hover:text-white">dining@g7hotels.in</a>
            <Link href="/admin/orders" className="block text-[#e4bb67]/80 hover:text-[#e4bb67]">
              Kitchen Display (Staff)
            </Link>
          </div>
        </div>

        <div
          aria-label="G7 RESTAURANT"
          className="border-t border-white/10 pt-8 pb-4 text-center select-none overflow-hidden"
        >
          <p className="gr-serif font-medium text-[clamp(2.4rem,10.5vw,9.2rem)] leading-none tracking-[0.04em] text-[#f3dc9f]/90 whitespace-nowrap">
            {letters.map((ch, i) => (
              <span key={`${ch}-${i}`} className="gr-wordmark-letter">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a9ad9d]/75 border-t border-white/10 pt-5">
          <span>© {new Date().getFullYear()} G7 Hotels · All rights reserved.</span>
          <Link href="/rooms" className="hover:text-[#e4bb67]">
            Explore Rooms &amp; Suites →
          </Link>
        </div>
      </div>
    </footer>
  );
}

