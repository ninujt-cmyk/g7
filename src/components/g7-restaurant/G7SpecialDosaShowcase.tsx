'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Clock,
  Flame,
  Layers,
  Plus,
  RotateCw,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';

interface OrbitIngredient {
  id: string;
  label: string;
  note: string;
  image: string;
  angleDeg: number;
  radiusPct: number;
}

const DOSA_INGREDIENTS: OrbitIngredient[] = [
  {
    id: 'ghee',
    label: 'Pure Cow Ghee',
    note: 'Generously spooned onto the cast-iron tawa for deep golden crispness and nutty temple aroma.',
    image: '/images/ingredients/ghee.webp',
    angleDeg: -135,
    radiusPct: 43,
  },
  {
    id: 'paneer',
    label: 'Spiced Farm Paneer',
    note: 'Soft crumbled paneer tossed warm with toasted cumin, herbs & mild golden masala.',
    image: '/images/ingredients/paneer.webp',
    angleDeg: -45,
    radiusPct: 44,
  },
  {
    id: 'cashew',
    label: 'Roasted Cashews',
    note: 'Crunchy golden Andhra cashews folded straight into the royal filling for luxury bite.',
    image: '/images/ingredients/cashew.webp',
    angleDeg: 10,
    radiusPct: 45,
  },
  {
    id: 'chilli',
    label: 'Guntur Karam',
    note: 'Our signature sun-dried Guntur red chilli chutney brushed across the crispy inner fold.',
    image: '/images/ingredients/red-chilli.webp',
    angleDeg: 58,
    radiusPct: 43,
  },
  {
    id: 'curry',
    label: 'Fresh Curry Leaves',
    note: 'Crackling citrusy sprigs tempered hot right before plating for unmistakable aroma.',
    image: '/images/ingredients/curry-leaves.webp',
    angleDeg: 126,
    radiusPct: 44,
  },
  {
    id: 'coconut',
    label: 'Coconut Chutney',
    note: 'Freshly stone-ground every morning to cool and lift every fiery crispy bite.',
    image: '/images/ingredients/coconut.webp',
    angleDeg: 174,
    radiusPct: 44,
  },
];

const HEAT_MODES = [
  {
    id: 'mild',
    label: 'Golden Mild',
    desc: 'Silky cow ghee, sweet cashews & gentle herb warmth.',
    flames: 1,
    aura: 'rgba(245, 197, 24, 0.34)',
    ring: '#f5c518',
    bgGrad: 'radial-gradient(circle at 68% 48%, rgba(245,197,24,0.22), rgba(14,32,12,0.96) 58%, #071207 100%)',
    chipBg: '#f5c518',
    chipText: '#173212',
  },
  {
    id: 'medium',
    label: 'Classic Spice',
    desc: 'Our crowd-favourite Srikalahasti balance — bright, aromatic, crisp.',
    flames: 2,
    aura: 'rgba(224, 123, 37, 0.38)',
    ring: '#e07b25',
    bgGrad: 'radial-gradient(circle at 68% 48%, rgba(224,123,37,0.26), rgba(16,28,11,0.96) 58%, #071207 100%)',
    chipBg: '#e07b25',
    chipText: '#ffffff',
  },
  {
    id: 'fire',
    label: 'Guntur Fire',
    desc: 'Bold fiery red karam roast brushed generously. True Andhra legend!',
    flames: 3,
    aura: 'rgba(205, 58, 38, 0.44)',
    ring: '#e24a36',
    bgGrad: 'radial-gradient(circle at 68% 48%, rgba(205,58,38,0.28), rgba(20,16,12,0.96) 58%, #090c07 100%)',
    chipBg: '#cd3a26',
    chipText: '#ffffff',
  },
] as const;

const SPARKLES = [
  { x: 18, y: 24, s: 5, d: 0.0, t: 3.8 },
  { x: 82, y: 18, s: 6, d: 0.7, t: 4.4 },
  { x: 12, y: 70, s: 4, d: 1.4, t: 3.5 },
  { x: 88, y: 66, s: 6, d: 0.4, t: 4.2 },
  { x: 46, y: 12, s: 4, d: 1.9, t: 3.9 },
  { x: 64, y: 86, s: 5, d: 1.1, t: 4.6 },
  { x: 30, y: 88, s: 3.5, d: 2.2, t: 3.6 },
  { x: 76, y: 40, s: 4, d: 0.9, t: 4.1 },
];

export function G7SpecialDosaShowcase({
  dish,
  onOpenDish,
  onQuickAdd,
  onReplayRoll,
}: {
  dish: MenuItemDTO | undefined;
  onOpenDish: (dish: MenuItemDTO) => void;
  onQuickAdd: (dish: MenuItemDTO, originEl?: HTMLElement | null) => void;
  onReplayRoll?: () => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [exploded, setExploded] = useState(true);
  const [heatIdx, setHeatIdx] = useState<0 | 1 | 2>(1);
  const [activeIng, setActiveIng] = useState<OrbitIngredient | null>(DOSA_INGREDIENTS[0]);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));
  }, []);

  // Scroll-linked kinetic typography watermark
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-8%', '10%']);
  const plateScrollY = useTransform(scrollYProgress, [0, 1], [32, -28]);

  // Smooth 3D pointer tilt on the floating dosa stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), {
    stiffness: 180,
    damping: 22,
  });
  const sheenX = useSpring(useTransform(mx, [-0.5, 0.5], [10, 90]), {
    stiffness: 160,
    damping: 24,
  });
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX}% 30%, rgba(255,255,255,0.32), transparent 55%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const heat = HEAT_MODES[heatIdx];
  const imgSrc = dish?.image || '/images/dishes/masala-dosa.webp';
  const dishName = dish?.name || 'G7 Spl. Dosa';
  const dishPrice = dish?.price ?? 250;

  return (
    <section
      ref={sectionRef}
      id="spotlight"
      className="relative scroll-mt-24 py-20 sm:py-28 lg:py-32 px-5 sm:px-10 lg:px-16 text-[#f6f2ea] overflow-hidden gr-grain transition-all duration-700"
      style={{ background: heat.bgGrad }}
    >
      {/* Kinetic Giant Serif Watermark drifting horizontally on scroll */}
      <motion.div
        aria-hidden="true"
        style={{ x: prefersReduced ? 0 : watermarkX }}
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap gr-serif italic font-semibold text-[18vw] leading-none text-white/[0.035] tracking-tight"
      >
        G7 Special Dosa · Crown Jewel ·
      </motion.div>

      {/* Ambient Floating Golden Ghee Sparkles */}
      {!prefersReduced &&
        SPARKLES.map((sp, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            animate={{
              y: [0, -24, 0],
              opacity: [0.2, 0.95, 0.2],
              scale: [0.7, 1.25, 0.7],
            }}
            transition={{
              duration: sp.t,
              delay: sp.d,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${sp.x}%`,
              top: `${sp.y}%`,
              width: sp.s,
              height: sp.s,
              backgroundColor: heat.ring,
              boxShadow: `0 0 14px ${heat.ring}`,
            }}
            className="pointer-events-none absolute rounded-full"
          />
        ))}

      <div className="relative z-10 max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT: Editorial Story, Stats, Spice Heat Morph & Instant Order */}
        <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10.5px] font-bold uppercase tracking-[0.22em] border shadow-lg transition-colors duration-500"
              style={{
                borderColor: `${heat.ring}80`,
                backgroundColor: `${heat.ring}1f`,
                color: '#fff4cf',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: heat.ring }} />
              Srikalahasti’s Most Famous Plate
            </span>

            <h2 className="gr-serif text-5xl sm:text-6xl xl:text-[68px] font-medium text-white leading-[0.98]">
              The Iconic{' '}
              <em
                className="italic block mt-1 transition-colors duration-500"
                style={{ color: heat.ring }}
              >
                {dishName}.
              </em>
            </h2>

            <p className="text-sm sm:text-base text-[#f6f2ea]/82 leading-relaxed max-w-md">
              Poured whisper-thin on a seasoned cast-iron tawa, basted in pure cow ghee, brushed with sun-dried Guntur karam, and folded around warm spiced paneer &amp; roasted cashews.
            </p>
          </motion.div>

          {/* Crisp Luxury Proof Metrics */}
          <div className="grid grid-cols-3 gap-3 max-w-md">
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 p-3">
              <div className="flex items-center gap-1 text-[#f5c518] text-xs font-semibold mb-0.5">
                <Star className="w-3.5 h-3.5 fill-[#f5c518]" />
                4.9
              </div>
              <p className="text-[10.5px] text-white/65">Signature Legend</p>
            </div>
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 p-3">
              <div className="flex items-center gap-1 text-white text-xs font-semibold mb-0.5">
                <Clock className="w-3.5 h-3.5 text-[#f5c518]" />
                12 min
              </div>
              <p className="text-[10.5px] text-white/65">Crisp Off Tawa</p>
            </div>
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 p-3">
              <div className="flex items-center gap-1 text-white text-xs font-semibold mb-0.5">
                <Utensils className="w-3.5 h-3.5 text-[#f5c518]" />
                100%
              </div>
              <p className="text-[10.5px] text-white/65">Pure Cow Ghee</p>
            </div>
          </div>

          {/* Interactive Spice Aura Morph Switcher */}
          <div className="rounded-[24px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-4 space-y-3 max-w-md">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/70">
                Choose Your Heat Mood
              </span>
              <span className="inline-flex items-center gap-0.5">
                {[0, 1, 2].map((i) => (
                  <Flame
                    key={i}
                    className="w-3.5 h-3.5 transition-all duration-300"
                    style={{
                      color: i < heat.flames ? heat.ring : 'rgba(255,255,255,0.2)',
                      fill: i < heat.flames ? heat.ring : 'transparent',
                    }}
                  />
                ))}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {HEAT_MODES.map((m, idx) => {
                const isAct = heatIdx === idx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setHeatIdx(idx as 0 | 1 | 2)}
                    className={`py-2 px-2 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${
                      isAct
                        ? 'shadow-lg scale-[1.03] border-transparent'
                        : 'bg-white/[0.04] text-white/80 border-white/15 hover:border-white/40'
                    }`}
                    style={isAct ? { backgroundColor: m.chipBg, color: m.chipText } : undefined}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={heat.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="text-xs text-white/78 leading-relaxed"
              >
                {heat.desc}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => dish && onQuickAdd(dish, e.currentTarget)}
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full font-bold text-sm shadow-[0_14px_34px_-10px_rgba(245,197,24,0.65)] transition-colors cursor-pointer"
              style={{ backgroundColor: heat.ring, color: heatIdx === 0 ? '#173212' : '#ffffff' }}
            >
              <Plus className="w-4 h-4" />
              Order {dishName} · {formatINR(dishPrice)}
            </motion.button>

            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-white/30 bg-white/[0.07] hover:bg-white/[0.15] text-white text-xs sm:text-sm font-semibold backdrop-blur transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4" style={{ color: heat.ring }} />
              {exploded ? 'Gather Ingredients' : 'Explode Ingredients'}
            </button>

            {onReplayRoll && (
              <button
                type="button"
                onClick={onReplayRoll}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[#f5c518]/45 bg-[#f5c518]/10 hover:bg-[#f5c518]/25 text-[#ffe885] text-xs font-semibold backdrop-blur transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Roll Giant Dosa!
              </button>
            )}
          </div>
        </div>

        {/* RIGHT: Jaw-Dropping 3D Floating Dosa Stage + Radial Exploding Real Ingredient Orbit */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center justify-center"
        >
          <motion.div
            style={{
              y: prefersReduced ? 0 : plateScrollY,
              perspective: 1100,
            }}
            className="relative w-full max-w-[560px] aspect-square flex items-center justify-center"
          >
            {/* Pulsing Cinematic Radial Spotlight Aura */}
            <motion.div
              aria-hidden="true"
              animate={{
                scale: exploded ? [1, 1.07, 1] : [0.95, 1.02, 0.95],
                opacity: [0.75, 1, 0.75],
              }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-4 rounded-full blur-3xl transition-colors duration-700"
              style={{ backgroundColor: heat.aura }}
            />

            {/* Slowly Rotating Sacred Golden Temple Sunburst Ring */}
            <motion.svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] pointer-events-none opacity-45"
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke={heat.ring}
                strokeWidth="0.45"
                strokeDasharray="2 4"
              />
              <circle
                cx="100"
                cy="100"
                r="76"
                fill="none"
                stroke="#fff6d6"
                strokeWidth="0.35"
                strokeDasharray="1 5"
              />
              {Array.from({ length: 24 }).map((_, i) => {
                const a = (i * 15 * Math.PI) / 180;
                const x1 = 100 + Math.cos(a) * 82;
                const y1 = 100 + Math.sin(a) * 82;
                const x2 = 100 + Math.cos(a) * (i % 2 === 0 ? 91 : 86);
                const y2 = 100 + Math.sin(a) * (i % 2 === 0 ? 91 : 86);
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={heat.ring}
                    strokeWidth={i % 2 === 0 ? '0.9' : '0.45'}
                    strokeLinecap="round"
                  />
                );
              })}
            </motion.svg>

            {/* Glowing Dashed Connector Lines radiating to each exploded real ingredient */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {DOSA_INGREDIENTS.map((ing) => {
                const rad = (ing.angleDeg * Math.PI) / 180;
                const tx = 50 + Math.cos(rad) * ing.radiusPct;
                const ty = 50 + Math.sin(rad) * ing.radiusPct;
                const isAct = activeIng?.id === ing.id;
                return (
                  <motion.line
                    key={ing.id}
                    x1="50"
                    y1="50"
                    initial={false}
                    animate={{
                      x2: exploded ? tx : 50,
                      y2: exploded ? ty : 50,
                      opacity: exploded ? (isAct ? 0.95 : 0.42) : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                    stroke={isAct ? '#fff8d6' : heat.ring}
                    strokeWidth={isAct ? '0.55' : '0.32'}
                    strokeDasharray="1.4 1.6"
                  />
                );
              })}
            </svg>

            {/* 3D Tiltable Centerpiece Platter */}
            <motion.button
              type="button"
              onClick={() => dish && onOpenDish(dish)}
              style={{
                rotateX: prefersReduced ? 0 : rotateX,
                rotateY: prefersReduced ? 0 : rotateY,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                scale: exploded ? 0.92 : 1.05,
              }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              className="relative z-10 w-[56%] sm:w-[58%] aspect-square rounded-full p-2.5 sm:p-3 cursor-pointer group focus:outline-none"
              aria-label={`Inspect ${dishName} recipe & customize`}
            >
              {/* Double Rim Golden Brass Frame */}
              <div
                className="w-full h-full rounded-full p-1 shadow-[0_32px_70px_-14px_rgba(0,0,0,0.85)] transition-all duration-500"
                style={{
                  background: `conic-gradient(from 40deg, ${heat.ring}, #fff3c4, #8c6018, ${heat.ring})`,
                }}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#173212]">
                  <motion.img
                    src={imgSrc}
                    alt={dishName}
                    animate={prefersReduced ? undefined : { scale: [1, 1.06, 1] }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Dynamic glossy sheen gliding diagonally across the plate on pointer move */}
                  <motion.div
                    aria-hidden="true"
                    style={{ background: sheenBg }}
                    className="absolute inset-0 pointer-events-none mix-blend-overlay"
                  />

                  {/* Rising warm steam wisps */}
                  {!prefersReduced && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-4 h-24 bg-gradient-to-t from-transparent via-white/15 to-transparent blur-xl gr-steam pointer-events-none"
                    />
                  )}
                </div>
              </div>

              {/* Floating Crown Seal Pill hovering in 3D space above bottom edge */}
              <span
                style={{ transform: 'translateZ(42px)' }}
                className="absolute left-1/2 -translate-x-1/2 -bottom-3 whitespace-nowrap px-4 py-1.5 rounded-full bg-[#0c1d09]/95 border border-[#f5c518]/60 text-[#f5c518] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] shadow-2xl"
              >
                Tap to Customize · {formatINR(dishPrice)}
              </span>
            </motion.button>

            {/* 6 Real Photographic Ingredients BURSTING Radially Outward! */}
            {DOSA_INGREDIENTS.map((ing, idx) => {
              const rad = (ing.angleDeg * Math.PI) / 180;
              const targetX = Math.cos(rad) * ing.radiusPct;
              const targetY = Math.sin(rad) * ing.radiusPct;
              const isAct = activeIng?.id === ing.id;

              return (
                <motion.button
                  key={ing.id}
                  type="button"
                  onClick={() => {
                    setExploded(true);
                    setActiveIng(ing);
                  }}
                  onMouseEnter={() => setActiveIng(ing)}
                  initial={false}
                  animate={{
                    left: `${exploded ? 50 + targetX : 50}%`,
                    top: `${exploded ? 50 + targetY : 50}%`,
                    scale: exploded ? (isAct ? 1.16 : 1) : 0.15,
                    opacity: exploded ? 1 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 125,
                    damping: 16,
                    delay: exploded ? idx * 0.055 : 0,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 cursor-pointer focus:outline-none ${
                    !exploded ? 'pointer-events-none' : ''
                  }`}
                  aria-label={ing.label}
                >
                  <span
                    className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-full p-0.5 bg-white shadow-[0_14px_28px_-6px_rgba(0,0,0,0.65)] transition-all ${
                      isAct ? 'ring-2 ring-offset-2 ring-offset-[#122611]' : ''
                    }`}
                    style={isAct ? { boxShadow: `0 0 24px ${heat.ring}` } : undefined}
                  >
                    <img
                      src={ing.image}
                      alt={ing.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </span>
                  <span
                    className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[9.5px] sm:text-[10.5px] font-bold shadow-lg transition-colors ${
                      isAct
                        ? 'bg-[#f5c518] text-[#173212]'
                        : 'bg-[#0b1909]/92 text-[#f6f2ea] border border-white/15'
                    }`}
                  >
                    {ing.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Interactive Tasting Note Bar for the Selected Orbiting Ingredient */}
          <AnimatePresence mode="wait">
            {exploded && activeIng && (
              <motion.div
                key={activeIng.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-6 max-w-md w-full rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-3 flex items-center gap-3 shadow-xl"
              >
                <img
                  src={activeIng.image}
                  alt={activeIng.label}
                  className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-[#f5c518]"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5c518]">
                    {activeIng.label}
                  </p>
                  <p className="text-xs text-white/85 leading-snug">{activeIng.note}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Full-Width Real 5-Foot Horizontal Tray Showcase Banner */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        onClick={() => dish && onOpenDish(dish)}
        className="relative z-10 max-w-[1220px] mx-auto mt-16 sm:mt-20 w-full flex flex-col items-center gap-3 group cursor-pointer focus:outline-none"
        aria-label={`Explore the giant 5-foot ${dishName}`}
      >
        <p className="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#f5c518]/90">
          Real Scale · Table-Spanning Family Legend · 8 Fresh Accompaniments
        </p>
        <img
          src="/images/dishes/giant-dosa-horizontal.webp"
          alt={`Full-length giant ${dishName} on stainless-steel banana-leaf tray with 8 chutneys & sambar`}
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.68)] group-hover:scale-[1.02] transition-transform duration-500"
          draggable={false}
        />
      </motion.button>
    </section>
  );
}
