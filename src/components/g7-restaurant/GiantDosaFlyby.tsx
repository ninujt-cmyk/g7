'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';

export type FlybyMode = 'top-roll' | 'top-vertical' | 'from-left' | 'from-right';

const MODE_POOL: FlybyMode[] = [
  'top-roll',
  'top-vertical',
  'top-roll',
  'from-left',
  'from-right',
];

function pickRandomMode(prev?: FlybyMode | null): FlybyMode {
  const candidates = prev ? MODE_POOL.filter((m) => m !== prev) : MODE_POOL;
  return candidates[Math.floor(Math.random() * candidates.length)] || 'top-roll';
}

interface GiantDosaFlybyProps {
  dish: MenuItemDTO | undefined;
  onSelectDish: (dish: MenuItemDTO) => void;
  replaySignal?: number;
}

/**
 * Epic full-screen entrance featuring G7's ACTUAL 5-foot giant Special Dosa cutouts:
 *  - top-roll: giant solo rolled paper dosa drops from top, pauses & zips back into top
 *  - top-vertical: massive 5-foot vertical steel tray drops from top & retracts upward
 *  - from-left / from-right: massive horizontal 8-bowl banana-leaf tray glides across screen
 */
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
    setMode(pickRandomMode(forcedPrev));
    setRunId((n) => n + 1);
    setVisible(true);
  };

  useEffect(() => {
    // Preload all 3 transparent WebP assets immediately so entrance is razor crisp
    ['/images/dishes/giant-dosa-horizontal.webp', '/images/dishes/giant-dosa-roll.webp', '/images/dishes/giant-dosa-vertical.webp'].forEach((src) => {
      const i = new window.Image();
      i.src = src;
    });
    const startTimer = setTimeout(() => launch(null), 950);
    return () => clearTimeout(startTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (replaySignal > 0) launch(mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replaySignal]);

  useEffect(() => {
    if (!visible) return;
    const endMs = mode === 'top-vertical' ? 4400 : mode === 'top-roll' ? 4200 : 4000;
    const t = setTimeout(() => setVisible(false), endMs);
    return () => clearTimeout(t);
  }, [visible, runId, mode]);

  const dishName = dish?.name || 'G7 Spl. Dosa';
  const dishPrice = dish?.price ?? 250;

  return (
    <div
      aria-hidden={!visible}
      className="fixed inset-0 z-[70] pointer-events-none overflow-hidden"
    >
      <AnimatePresence>
        {visible && mode === 'top-roll' && (
          <motion.div
            key={`${runId}-top-roll`}
            initial={{ y: '-55vh', opacity: 0.96, scale: 0.92 }}
            animate={{
              y: ['-55vh', '26vh', '30vh', '24vh', '-58vh'],
              scale: [0.92, 1.03, 1.06, 1.02, 0.9],
              opacity: [0.96, 1, 1, 1, 0.85],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4.0, times: [0, 0.28, 0.52, 0.75, 1], ease: 'easeInOut' }}
            onClick={() => {
              setVisible(false);
              if (dish) onSelectDish(dish);
            }}
            className="absolute left-1/2 -translate-x-1/2 top-0 flex flex-col items-center pointer-events-auto cursor-pointer group w-[92vw] max-w-[1080px]"
            title={`Tap to order ${dishName}`}
          >
            {/* Subtle warm golden aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-6 -inset-y-8 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.5)_0%,rgba(224,123,37,0.22)_48%,transparent_72%)] blur-2xl pointer-events-none"
            />
            <motion.img
              src="/images/dishes/giant-dosa-roll.webp"
              alt={`Giant rolled ${dishName}`}
              animate={{ rotate: [-3, 2, -1.5, 2, -3] }}
              transition={{ duration: 4.0, times: [0, 0.28, 0.52, 0.75, 1], ease: 'easeInOut' }}
              className="relative w-full h-auto object-contain drop-shadow-[0_32px_42px_rgba(0,0,0,0.55)] group-hover:scale-[1.03] transition-transform"
              draggable={false}
            />
            <div className="relative mt-4 px-5 py-2 rounded-full bg-[#173212]/95 border-2 border-[#f5c518] text-[#fff6d6] shadow-2xl flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-[#f5c518]" />
              <span className="gr-serif text-base sm:text-lg font-bold text-[#f5c518]">
                {dishName} · {formatINR(dishPrice)}
              </span>
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-white/80">
                · Tap to order our giant legend!
              </span>
            </div>
          </motion.div>
        )}

        {visible && mode === 'top-vertical' && (
          <motion.div
            key={`${runId}-top-vertical`}
            initial={{ y: '-96vh', opacity: 0.96, scale: 0.95 }}
            animate={{
              y: ['-96vh', '4vh', '6vh', '3vh', '-98vh'],
              scale: [0.95, 1, 1.03, 1, 0.94],
              opacity: [0.96, 1, 1, 1, 0.85],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4.2, times: [0, 0.28, 0.52, 0.74, 1], ease: 'easeInOut' }}
            onClick={() => {
              setVisible(false);
              if (dish) onSelectDish(dish);
            }}
            className="absolute left-1/2 -translate-x-1/2 top-0 flex items-center gap-3 pointer-events-auto cursor-pointer group"
            title={`Tap to order ${dishName}`}
          >
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="absolute -inset-6 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.48)_0%,rgba(224,123,37,0.2)_50%,transparent_74%)] blur-2xl pointer-events-none"
              />
              <img
                src="/images/dishes/giant-dosa-vertical.webp"
                alt={`Giant vertical tray ${dishName}`}
                className="relative h-[78vh] w-auto object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.62)] group-hover:scale-[1.02] transition-transform"
                draggable={false}
              />
              <div className="relative mt-2 px-4 py-1.5 rounded-full bg-[#173212]/95 border-2 border-[#f5c518] text-[#fff6d6] shadow-2xl flex items-center gap-2 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 text-[#f5c518]" />
                <span className="gr-serif text-sm sm:text-base font-bold text-[#f5c518]">
                  Giant {dishName} · {formatINR(dishPrice)}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {visible && (mode === 'from-left' || mode === 'from-right') && (
          <motion.div
            key={`${runId}-${mode}`}
            initial={{ x: mode === 'from-left' ? '-115vw' : '115vw', y: '22vh', opacity: 0.98 }}
            animate={{
              x: mode === 'from-left'
                ? ['-115vw', '-14vw', '0vw', '14vw', '115vw']
                : ['115vw', '14vw', '0vw', '-14vw', '-115vw'],
              y: ['22vh', '20vh', '24vh', '20vh', '22vh'],
              opacity: [0.95, 1, 1, 1, 0.88],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3.9, times: [0, 0.28, 0.5, 0.72, 1], ease: 'easeInOut' }}
            onClick={() => {
              setVisible(false);
              if (dish) onSelectDish(dish);
            }}
            className="absolute left-1/2 -translate-x-1/2 top-0 flex flex-col items-center pointer-events-auto cursor-pointer group w-[92vw] max-w-[1040px]"
            title={`Tap to order ${dishName}`}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-x-6 -inset-y-8 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.48)_0%,rgba(224,123,37,0.2)_48%,transparent_72%)] blur-2xl pointer-events-none"
            />
            <img
              src="/images/dishes/giant-dosa-horizontal.webp"
              alt={`Giant horizontal tray ${dishName}`}
              className="relative w-full h-auto object-contain drop-shadow-[0_36px_48px_rgba(0,0,0,0.6)] group-hover:scale-[1.02] transition-transform"
              draggable={false}
            />
            <div className="relative mt-3 px-5 py-2 rounded-full bg-[#173212]/95 border-2 border-[#f5c518] text-[#fff6d6] shadow-2xl flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-[#f5c518]" />
              <span className="gr-serif text-base sm:text-lg font-bold text-[#f5c518]">
                {dishName} · {formatINR(dishPrice)}
              </span>
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-white/80">
                · Served with 8 accompaniments
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
