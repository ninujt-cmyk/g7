'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';

export type FlybyMode = 'top-boomerang' | 'from-left' | 'from-right' | 'top-arc';

const MODE_POOL: FlybyMode[] = [
  'top-boomerang',
  'top-boomerang',
  'top-boomerang',
  'from-left',
  'from-right',
  'top-arc',
];

function pickRandomMode(prev?: FlybyMode | null): FlybyMode {
  const candidates = prev ? MODE_POOL.filter((m) => m !== prev) : MODE_POOL;
  return candidates[Math.floor(Math.random() * candidates.length)] || 'top-boomerang';
}

interface GiantDosaFlybyProps {
  dish: MenuItemDTO | undefined;
  onSelectDish: (dish: MenuItemDTO) => void;
  replaySignal?: number;
}

export function GiantDosaFlyby({
  dish,
  onSelectDish,
  replaySignal = 0,
}: GiantDosaFlybyProps) {
  const [mode, setMode] = useState<FlybyMode | null>(null);
  const [runId, setRunId] = useState(0);
  const [visible, setVisible] = useState(false);

  const launch = (forcedPrev?: FlybyMode | null) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const chosen = pickRandomMode(forcedPrev);
    setMode(chosen);
    setRunId((n) => n + 1);
    setVisible(true);
  };

  // Auto-launch once on every page load / refresh!
  useEffect(() => {
    const startTimer = setTimeout(() => {
      launch(null);
    }, 1100);
    return () => clearTimeout(startTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-launch on manual replay signal (alternates direction cleanly)
  useEffect(() => {
    if (replaySignal > 0) {
      launch(mode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replaySignal]);

  // Cleanly unmount after animation finishes so nothing lingers in DOM
  useEffect(() => {
    if (!visible) return;
    const endMs = mode === 'top-boomerang' ? 4300 : mode === 'top-arc' ? 4200 : 3900;
    const t = setTimeout(() => setVisible(false), endMs);
    return () => clearTimeout(t);
  }, [visible, runId, mode]);

  const imgSrc = dish?.image || '/images/dishes/masala-dosa.webp';
  const dishName = dish?.name || 'G7 Spl. Dosa';
  const dishPrice = dish?.price ?? 250;

  // Motion choreography keyframes per trajectory
  const motionConfig = (() => {
    switch (mode) {
      case 'from-left':
        return {
          duration: 3.7,
          times: [0, 0.25, 0.5, 0.75, 1],
          initial: { x: '-110vw', y: '34vh', rotate: -540, scale: 0.9, opacity: 1 },
          animate: {
            x: ['-110vw', '-20vw', '5vw', '35vw', '115vw'],
            y: ['34vh', '22vh', '36vh', '24vh', '32vh'],
            rotate: [-540, -180, 120, 420, 760],
            scale: [0.85, 1.04, 1.12, 1.04, 0.9],
            opacity: [0.95, 1, 1, 1, 0.85],
          },
          posClass: 'left-1/2 -translate-x-1/2 top-0',
          label: 'Rolling Across · Huge G7 Spl. Dosa!',
        };
      case 'from-right':
        return {
          duration: 3.7,
          times: [0, 0.25, 0.5, 0.75, 1],
          initial: { x: '110vw', y: '30vh', rotate: 540, scale: 0.9, opacity: 1 },
          animate: {
            x: ['110vw', '22vw', '-6vw', '-36vw', '-115vw'],
            y: ['30vh', '40vh', '24vh', '36vh', '28vh'],
            rotate: [540, 180, -120, -420, -760],
            scale: [0.85, 1.04, 1.12, 1.04, 0.9],
            opacity: [0.95, 1, 1, 1, 0.85],
          },
          posClass: 'left-1/2 -translate-x-1/2 top-0',
          label: 'Fresh From Tawa · G7 Spl. Dosa!',
        };
      case 'top-arc':
        return {
          duration: 4.0,
          times: [0, 0.3, 0.55, 0.78, 1],
          initial: { x: '-38vw', y: '-55vh', rotate: -260, scale: 0.8, opacity: 1 },
          animate: {
            x: ['-38vw', '-14vw', '4vw', '24vw', '42vw'],
            y: ['-55vh', '20vh', '34vh', '16vh', '-58vh'],
            rotate: [-260, -25, 22, 180, 420],
            scale: [0.8, 1.08, 1.16, 1.05, 0.8],
            opacity: [0.95, 1, 1, 1, 0.85],
          },
          posClass: 'left-1/2 -translate-x-1/2 top-0',
          label: 'SO BIG! · G7 Spl. Dosa',
        };
      case 'top-boomerang':
      default:
        return {
          duration: 4.1,
          times: [0, 0.28, 0.5, 0.72, 1],
          initial: { x: '0vw', y: '-58vh', rotate: -380, scale: 0.82, opacity: 1 },
          animate: {
            x: ['0vw', '-2vw', '2vw', '-1vw', '0vw'],
            y: ['-58vh', '22vh', '27vh', '20vh', '-62vh'],
            rotate: [-380, -14, 14, -10, 380],
            scale: [0.82, 1.1, 1.18, 1.08, 0.82],
            opacity: [0.95, 1, 1, 1, 0.85],
          },
          posClass: 'left-1/2 -translate-x-1/2 top-0',
          label: 'Srikalahasti’s Biggest Legend!',
        };
    }
  })();

  return (
    <div
      aria-hidden={!visible}
      className="fixed inset-0 z-[70] pointer-events-none overflow-hidden"
    >
      <AnimatePresence>
        {visible && mode && (
          <motion.div
            key={`${runId}-${mode}`}
            initial={{ x: motionConfig.initial.x, y: motionConfig.initial.y, scale: motionConfig.initial.scale, opacity: motionConfig.initial.opacity }}
            animate={{ x: motionConfig.animate.x, y: motionConfig.animate.y, scale: motionConfig.animate.scale, opacity: motionConfig.animate.opacity }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{
              duration: motionConfig.duration,
              times: motionConfig.times,
              ease: 'easeInOut',
            }}
            className={`absolute ${motionConfig.posClass} flex flex-col items-center pointer-events-auto cursor-pointer group`}
            onClick={() => {
              setVisible(false);
              if (dish) onSelectDish(dish);
            }}
            title={`Tap to order ${dishName}`}
          >
            {/* Glowing golden halo + independently spinning giant brass dosa platter */}
            <motion.div
              initial={{ rotate: motionConfig.initial.rotate }}
              animate={{ rotate: motionConfig.animate.rotate }}
              transition={{
                duration: motionConfig.duration,
                times: motionConfig.times,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-6 sm:-inset-8 rounded-full bg-[radial-gradient(circle,rgba(245,197,24,0.68)_0%,rgba(224,123,37,0.32)_48%,transparent_72%)] blur-xl"
              />
              <div className="relative w-[220px] h-[220px] sm:w-[310px] sm:h-[310px] lg:w-[360px] lg:h-[360px] rounded-full p-2 sm:p-2.5 bg-gradient-to-br from-[#fff3b8] via-[#f5c518] to-[#9e6d12] shadow-[0_32px_70px_-10px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#173212]/40 bg-[#173212]">
                  <img
                    src={imgSrc}
                    alt={`Giant ${dishName}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-2 h-16 bg-gradient-to-b from-white/30 to-transparent blur-lg rounded-full"
                />
              </div>
            </motion.div>

            {/* Crisp Floating Ribbon Counter-Badge */}
            <div className="mt-3 px-4 py-1.5 rounded-full bg-[#173212]/95 border-2 border-[#f5c518] text-[#fff6d6] shadow-2xl flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-[#f5c518]" />
              <span className="gr-serif text-sm sm:text-base font-bold tracking-wide text-[#f5c518]">
                {dishName} · {formatINR(dishPrice)}
              </span>
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.16em] text-white/80">
                · {motionConfig.label}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
