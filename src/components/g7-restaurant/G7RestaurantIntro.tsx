'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const MEMORIES = [
  { place: 'SRIKALAHASTI', sub: 'Sacred Heritage', at: 0.1 },
  { place: 'TIRUMALA', sub: 'Satvik Tradition', at: 0.75 },
  { place: 'HYDERABAD', sub: 'Royal Dum Craft', at: 1.4 },
  { place: 'MYSURU', sub: 'A2 Ghee & Gold', at: 2.05 },
  { place: 'MALABAR', sub: 'Spice & Coffee', at: 2.65 },
];

export function G7RestaurantIntro() {
  const [visible, setVisible] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('nointro')) return;
    const force = params.has('intro');
    let seen = false;
    try {
      seen = sessionStorage.getItem('g7-rest-intro-seen') === '1';
    } catch {
      seen = false;
    }
    if (seen && !force) return;

    setVisible(true);
    try {
      sessionStorage.setItem('g7-rest-intro-seen', '1');
    } catch {}

    const timers: ReturnType<typeof setTimeout>[] = [];
    MEMORIES.forEach((m, i) => {
      if (i === 0) return;
      timers.push(setTimeout(() => setStepIndex(i), m.at * 1000));
    });
    timers.push(setTimeout(() => setOpening(true), 3350));
    timers.push(setTimeout(() => setVisible(false), 4350));

    return () => timers.forEach(clearTimeout);
  }, []);

  const skip = () => {
    setOpening(true);
    setTimeout(() => setVisible(false), 450);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: opening ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{ background: '#dcae55', color: '#173212' }}
        >
          {/* Decorative concentric antique gold rings */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: opening ? 2.4 : 1, opacity: opening ? 0 : 0.4 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute w-[72vmin] h-[72vmin] rounded-full border-2 border-[#b07f25]"
          />
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: opening ? 2.8 : 1, opacity: opening ? 0 : 0.22 }}
            transition={{ duration: 1.0, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
            className="absolute w-[92vmin] h-[92vmin] rounded-full border border-[#b07f25]"
          />

          {/* Jharokha Indian Arch Frame */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: opening ? 4.2 : 1, opacity: opening ? 0.15 : 1 }}
            transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative flex flex-col items-center text-center px-10 py-14 border-2 border-[#173212]/30"
            style={{
              borderRadius: '999px 999px 28px 28px',
              background:
                'radial-gradient(circle at 50% 35%, rgba(255,248,220,0.45), rgba(220,174,85,0) 70%)',
            }}
          >
            <img
              src="/logo.jpg"
              alt="G7 Hotels"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#173212]/40 shadow-lg mb-5"
            />

            <p className="text-[11px] font-semibold tracking-[0.38em] uppercase text-[#173212]/75 mb-2">
              100% Pure Vegetarian
            </p>
            <h2
              className="text-4xl sm:text-6xl font-medium tracking-tight text-[#173212] leading-none mb-6"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              G7 Restaurant
            </h2>

            <div className="h-14 flex flex-col items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={MEMORIES[stepIndex].place}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.36 }}
                  className="text-center"
                >
                  <p className="text-xs sm:text-sm font-semibold tracking-[0.32em] text-[#173212]">
                    {MEMORIES[stepIndex].place}
                  </p>
                  <p
                    className="italic text-lg text-[#173212]/75"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    {MEMORIES[stepIndex].sub}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-6 text-[10px] tracking-[0.26em] uppercase text-[#173212]/65">
              Pure Veg · Taste | Trust | Purity
            </p>
          </motion.div>

          <button
            type="button"
            onClick={skip}
            className="absolute bottom-8 px-5 py-2 rounded-full border border-[#173212]/35 bg-[#173212]/10 hover:bg-[#173212] hover:text-[#f3dc9f] text-xs font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
