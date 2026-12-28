'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BellOff,
  BellRing,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';

type ChefPose = 'wave' | 'namaste' | 'point' | 'thumbs' | 'plate';
type ChefSide = 'right' | 'left';

interface SectionScript {
  id: string;
  side: ChefSide;
  yOffset: number; // px from bottom-24
  pose: ChefPose;
  text: string;
  ctaLabel?: string;
  ctaAction?: 'dosa' | 'satvik' | 'spicy' | 'sweet' | 'map' | 'surprise';
}

const SECTION_SCRIPTS: SectionScript[] = [
  {
    id: 'specials',
    side: 'right',
    yOffset: 0,
    pose: 'wave',
    text: 'Namaskaram! I’m Chef Raghavan. Tap any dish for its real ingredient story — or ask me for a pick!',
    ctaLabel: 'Surprise me',
    ctaAction: 'surprise',
  },
  {
    id: 'spotlight',
    side: 'left',
    yOffset: 24,
    pose: 'plate',
    text: 'Our crown jewel of Srikalahasti! Tap “Explode Ingredients” to see every pure ghee layer in G7 Spl. Dosa.',
    ctaLabel: 'Order G7 Spl. Dosa',
    ctaAction: 'dosa',
  },
  {
    id: 'menu',
    side: 'right',
    yOffset: 8,
    pose: 'point',
    text: 'All 121 dishes are 100% Pure Veg! Looking for Satvik/Jain, fiery Guntur spice, or a cool scoop?',
    ctaLabel: 'Pure Satvik / Jain',
    ctaAction: 'satvik',
  },
  {
    id: 'map',
    side: 'left',
    yOffset: 30,
    pose: 'namaste',
    text: 'ॐ नमो वेंकटेशाय! Tap any sacred stop on the map for driving distance straight to our Srikalahasti home.',
    ctaLabel: 'Try famous dosa',
    ctaAction: 'dosa',
  },
  {
    id: 'shop',
    side: 'right',
    yOffset: 16,
    pose: 'point',
    text: 'Pure wild forest honey & G7 staples — sweet enough to carry home on your highway drive!',
    ctaLabel: 'Sweet finale',
    ctaAction: 'sweet',
  },
  {
    id: 'banquet',
    side: 'left',
    yOffset: 12,
    pose: 'wave',
    text: 'Hosting a darshan lunch, wedding, or family dinner? We cook pure veg feasts with love.',
    ctaLabel: 'Spicy starter?',
    ctaAction: 'spicy',
  },
  {
    id: 'visit',
    side: 'right',
    yOffset: 0,
    pose: 'namaste',
    text: 'We’re right at Merlapaka Toll Plaza, NH-71. Drive safe — hot filter coffee is waiting for you!',
    ctaLabel: 'Surprise me',
    ctaAction: 'surprise',
  },
];

const CHEER_LINES = [
  'Wah! Super choice — cooked fresh in pure ghee!',
  'Excellent pick! Your table is going to love this.',
  'Ooh, one of my kitchen favourites!',
  'Superb taste! Should we pair it with hot coffee?',
];

/** Expressive South Indian Chef Raghavan SVG character with animated blinking & poses */
function ChefAvatar({ pose, flip }: { pose: ChefPose; flip: boolean }) {
  return (
    <svg
      viewBox="0 0 88 92"
      className="w-16 h-[68px] sm:w-[78px] sm:h-[82px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.42)]"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chefCoat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1f4419" />
          <stop offset="100%" stopColor="#0f230c" />
        </linearGradient>
        <linearGradient id="chefSkin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d99a64" />
          <stop offset="100%" stopColor="#b5713c" />
        </linearGradient>
        <linearGradient id="chefHat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#efe9da" />
        </linearGradient>
      </defs>

      {/* Soft floating shadow */}
      <ellipse cx="44" cy="87" rx="22" ry="4" fill="#000" fillOpacity="0.22" />

      {/* Crisp Forest-Green & Gold Executive Chef Coat */}
      <path
        d="M22 84 C22 65, 28 57, 44 57 C60 57, 66 65, 66 84 Z"
        fill="url(#chefCoat)"
        stroke="#f5c518"
        strokeWidth="1.6"
      />
      {/* White crisp inner collar + gold buttons */}
      <path d="M35 57 L44 68 L53 57" fill="#fffdf6" stroke="#e4bb67" strokeWidth="1" />
      <circle cx="44" cy="73" r="1.6" fill="#f5c518" />
      <circle cx="44" cy="79" r="1.6" fill="#f5c518" />
      {/* Tiny G7 lapel pin */}
      <circle cx="34" cy="67" r="2.8" fill="#f5c518" stroke="#173212" strokeWidth="0.7" />
      <text x="34" y="68.3" textAnchor="middle" fontSize="3.4" fontWeight="800" fill="#173212">G7</text>

      {/* Neck & Warm Smiling Head */}
      <rect x="38" y="51" width="12" height="9" rx="4" fill="url(#chefSkin)" />
      <circle cx="44" cy="41" r="14.5" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="1" />
      {/* Ears */}
      <circle cx="29.5" cy="42" r="3" fill="#c7834e" />
      <circle cx="58.5" cy="42" r="3" fill="#c7834e" />

      {/* Subtle neat hair sides */}
      <path d="M30 37 C29 31, 33 27, 44 27 C55 27, 59 31, 58 37" fill="#231a14" />

      {/* Warm eyes */}
      <ellipse cx="38.5" cy="40" rx="1.9" ry="2.2" fill="#1b120c" />
      <ellipse cx="49.5" cy="40" rx="1.9" ry="2.2" fill="#1b120c" />
      <circle cx="39.2" cy="39.2" r="0.65" fill="#fff" />
      <circle cx="50.2" cy="39.2" r="0.65" fill="#fff" />
      {/* Expressive happy eyebrows */}
      <path d="M35.5 36.2 Q38.5 34.4 41.2 36" stroke="#231a14" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M46.8 36 Q49.5 34.4 52.5 36.2" stroke="#231a14" strokeWidth="1.3" strokeLinecap="round" fill="none" />

      {/* Tiny sacred vermilion tilak */}
      <circle cx="44" cy="34.2" r="1.25" fill="#d93829" />

      {/* Rosy warm cheeks */}
      <circle cx="35.2" cy="44" r="2.2" fill="#e07a5f" fillOpacity="0.32" />
      <circle cx="52.8" cy="44" r="2.2" fill="#e07a5f" fillOpacity="0.32" />

      {/* Iconic friendly chef handlebar moustache + bright smile */}
      <path
        d="M36.5 46.5 Q40.5 43.2 44 46.2 Q47.5 43.2 51.5 46.5 Q47.5 48.2 44 46.8 Q40.5 48.2 36.5 46.5 Z"
        fill="#231a14"
      />
      <path d="M39.5 49.2 Q44 53 48.5 49.2" stroke="#5b2313" strokeWidth="1.4" fill="#fffdf6" strokeLinecap="round" />

      {/* Tall crisp puffy Chef Toque Hat with G7 Gold Band */}
      <path
        d="M27 29 C21 22, 24 12, 33 13 C36 6, 52 6, 55 13 C64 12, 67 22, 61 29 Z"
        fill="url(#chefHat)"
        stroke="#d6cdb8"
        strokeWidth="1"
      />
      <rect x="28" y="25" width="32" height="6.2" rx="2.5" fill="#ffffff" stroke="#d6cdb8" strokeWidth="0.8" />
      <rect x="28" y="28.8" width="32" height="2.4" rx="1" fill="#f5c518" />

      {/* Dynamic Expressive Arms / Poses! */}
      {pose === 'namaste' ? (
        <g>
          <path d="M24 68 Q34 74 41 64" stroke="#1f4419" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M64 68 Q54 74 47 64" stroke="#1f4419" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="42.5" cy="61" rx="3" ry="5.5" transform="rotate(-10 42.5 61)" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="0.6" />
          <ellipse cx="45.5" cy="61" rx="3" ry="5.5" transform="rotate(10 45.5 61)" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="0.6" />
        </g>
      ) : pose === 'plate' ? (
        <g>
          <path d="M64 68 Q71 65 73 56" stroke="#1f4419" strokeWidth="6.5" strokeLinecap="round" fill="none" />
          <ellipse cx="73" cy="54" rx="10" ry="3.6" fill="#f5c518" stroke="#9e6d12" strokeWidth="0.9" />
          <ellipse cx="73" cy="52.6" rx="7.5" ry="2.2" fill="#d99426" />
          <path d="M70 48 Q69 44 71 42 M75 48 Q74 44 76 42" stroke="#fff" strokeWidth="1" strokeOpacity="0.85" fill="none" strokeLinecap="round" />
        </g>
      ) : pose === 'thumbs' ? (
        <g>
          <motion.g
            animate={{ rotate: [0, -10, 8, 0] }}
            transition={{ duration: 0.7, repeat: 2 }}
            style={{ transformOrigin: '65px 68px' }}
          >
            <path d="M64 68 Q72 60 71 50" stroke="#1f4419" strokeWidth="6.5" strokeLinecap="round" fill="none" />
            <circle cx="71" cy="48" r="4.2" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="0.6" />
            <rect x="69.5" y="40.5" width="3.2" height="6.5" rx="1.6" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="0.5" />
          </motion.g>
        </g>
      ) : (
        <motion.g
          animate={pose === 'wave' ? { rotate: [0, 14, -8, 14, 0] } : { rotate: [0, 6, 0] }}
          transition={{ duration: pose === 'wave' ? 1.4 : 2.2, repeat: Infinity, repeatDelay: 2.5 }}
          style={{ transformOrigin: '64px 66px' }}
        >
          <path d="M64 67 Q73 60 76 48" stroke="#1f4419" strokeWidth="6.5" strokeLinecap="round" fill="none" />
          <circle cx="76.5" cy="46" r="4.4" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="0.6" />
          {pose === 'point' && (
            <rect x="75" y="38.5" width="3" height="7" rx="1.5" fill="url(#chefSkin)" stroke="#7a451c" strokeWidth="0.5" />
          )}
        </motion.g>
      )}
    </svg>
  );
}

interface ChefRaghavanGuideProps {
  menuItems: MenuItemDTO[];
  lastAddedDish: { item: MenuItemDTO; ts: number } | null;
  onSelectDish: (item: MenuItemDTO) => void;
  onPickMood: (mood: 'satvik' | 'spicy' | 'sweet') => void;
}

export function ChefRaghavanGuide({
  menuItems,
  lastAddedDish,
  onSelectDish,
  onPickMood,
}: ChefRaghavanGuideProps) {
  const [activeScript, setActiveScript] = useState<SectionScript>(SECTION_SCRIPTS[0]);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [overrideText, setOverrideText] = useState<string | null>(null);
  const [overridePose, setOverridePose] = useState<ChefPose | null>(null);
  const [recommendedDish, setRecommendedDish] = useState<MenuItemDTO | null>(null);
  const [cheerCount, setCheerCount] = useState(0);
  const [vw, setVw] = useState(1280);
  const quietTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seenSectionsRef = useRef<Set<string>>(new Set());

  const famousDosa = useMemo(
    () => menuItems.find((m) => m.name.toLowerCase().includes('g7 spl. dosa')) || menuItems[0] || null,
    [menuItems]
  );

  // Track viewport width so Chef glides smoothly right ↔ left across any screen size
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Restore mute preference cleanly
  useEffect(() => {
    try {
      setMuted(sessionStorage.getItem('g7-chef-mute') === '1');
    } catch {}
  }, []);

  const showBubbleTemporarily = (ms = 6500) => {
    if (quietTimerRef.current) clearTimeout(quietTimerRef.current);
    setBubbleOpen(true);
    quietTimerRef.current = setTimeout(() => {
      setBubbleOpen(false);
      setOverrideText(null);
      setOverridePose(null);
    }, ms);
  };

  // Welcome greeting shortly after page load
  useEffect(() => {
    const t = setTimeout(() => {
      if (!muted) showBubbleTemporarily(6000);
    }, 5600); // waits until giant dosa intro settles
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Roam smoothly across left/right sides as user scrolls past each section!
  useEffect(() => {
    const elements = SECTION_SCRIPTS.map((sc) => ({
      sc,
      el: document.getElementById(sc.id),
    })).filter((x): x is { sc: SectionScript; el: HTMLElement } => Boolean(x.el));

    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;
        const hit = elements.find((x) => x.el === visible[0].target);
        if (!hit) return;

        setActiveScript(hit.sc);
        setOverrideText(null);
        setOverridePose(null);

        if (!muted && !seenSectionsRef.current.has(hit.sc.id)) {
          seenSectionsRef.current.add(hit.sc.id);
          if (hit.sc.id !== 'specials') {
            showBubbleTemporarily(6500);
          }
        }
      },
      { threshold: [0.35, 0.55] }
    );

    elements.forEach(({ el }) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  // Cheer excitedly whenever the user adds a dish to the bag!
  useEffect(() => {
    if (!lastAddedDish) return;
    setCheerCount((c) => c + 1);
    if (muted) return;
    const line = CHEER_LINES[cheerCount % CHEER_LINES.length];
    setOverrideText(`${line} Added ${lastAddedDish.item.name}!`);
    setOverridePose('thumbs');

    // Smart pairing suggestion inside Chef's bubble!
    const wantCat =
      lastAddedDish.item.course === 'breakfast'
        ? 'Hot Beverages'
        : lastAddedDish.item.course === 'main'
        ? 'Indian Breads'
        : lastAddedDish.item.course === 'starter'
        ? 'Cold Beverages'
        : 'Ice Cream';
    const pair = menuItems.find((d) => d.id !== lastAddedDish.item.id && d.category === wantCat && d.available);
    setRecommendedDish(pair || famousDosa);
    showBubbleTemporarily(6800);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastAddedDish?.ts]);

  const pickSurpriseDish = () => {
    const hr = new Date().getHours();
    const wanted =
      hr < 11
        ? ['Breakfast', 'Hot Beverages']
        : hr < 16
        ? ['Lunch & Thalis', 'Rice & Noodles']
        : hr < 19
        ? ['Starters', 'Hot Beverages', 'Ice Cream']
        : ['Main Course', 'Rice & Noodles', 'Indian Breads'];
    const pool = menuItems.filter((m) => m.available && wanted.includes(m.category));
    const chosen = (pool.length ? pool : menuItems)[Math.floor(Math.random() * (pool.length || menuItems.length))];
    if (chosen) {
      setRecommendedDish(chosen);
      setOverrideText(`Chef’s ${hr < 11 ? 'morning' : hr < 16 ? 'lunch' : hr < 19 ? 'evening' : 'dinner'} pick: try our ${chosen.name}!`);
      setOverridePose('plate');
      showBubbleTemporarily(8500);
    }
  };

  const runAction = (action?: SectionScript['ctaAction']) => {
    if (!action) return;
    if (action === 'dosa' && famousDosa) {
      onSelectDish(famousDosa);
      setBubbleOpen(false);
    } else if (action === 'satvik') {
      onPickMood('satvik');
      setBubbleOpen(false);
    } else if (action === 'spicy') {
      onPickMood('spicy');
      setBubbleOpen(false);
    } else if (action === 'sweet') {
      onPickMood('sweet');
      setBubbleOpen(false);
    } else if (action === 'surprise') {
      pickSurpriseDish();
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    try {
      sessionStorage.setItem('g7-chef-mute', next ? '1' : '0');
    } catch {}
    if (next) setBubbleOpen(false);
    else showBubbleTemporarily(4500);
  };

  const isLeft = activeScript.side === 'left';
  const currentPose = overridePose || activeScript.pose;
  const currentText = overrideText || activeScript.text;

  const targetX = isLeft ? 0 : Math.max(0, vw - (vw < 640 ? 96 : 116));

  return (
    <motion.div
      initial={false}
      animate={{
        x: targetX,
        y: -activeScript.yOffset,
      }}
      transition={{ type: 'spring', stiffness: 95, damping: 17, mass: 0.9 }}
      className="fixed left-4 bottom-[144px] md:bottom-[92px] z-40 flex flex-col items-center pointer-events-none"
    >
      {/* Smart Roaming Speech Bubble */}
      <AnimatePresence>
        {bubbleOpen && (
          <motion.div
            key={`${activeScript.id}-${overrideText || 'base'}`}
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className={`absolute bottom-[106%] pointer-events-auto w-[262px] sm:w-[292px] rounded-[22px] bg-white border-2 border-[#bf8d30]/60 shadow-[0_22px_50px_-10px_rgba(0,0,0,0.45)] p-4 text-[#1f1e1a] space-y-3 ${
              isLeft ? 'left-0 origin-bottom-left' : 'right-0 origin-bottom-right'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#96681f]">
                  Chef Raghavan · Live Guide
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-1 rounded-full hover:bg-[#f6f2ea] text-[#6d6a62] hover:text-[#173212] cursor-pointer"
                  title={muted ? 'Unmute chef tips' : 'Pause auto tips'}
                  aria-label={muted ? 'Unmute chef tips' : 'Pause auto tips'}
                >
                  {muted ? <BellRing className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setBubbleOpen(false)}
                  className="p-1 rounded-full hover:bg-[#f6f2ea] text-[#6d6a62] hover:text-[#173212] cursor-pointer"
                  aria-label="Close chef message"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-[#3b3831]">
              {currentText}
            </p>

            {/* Optional Recommended / Paired Dish Chip */}
            {recommendedDish && (
              <button
                type="button"
                onClick={() => {
                  onSelectDish(recommendedDish);
                  setBubbleOpen(false);
                }}
                className="w-full rounded-xl bg-[#fff8e1] hover:bg-[#f5c518]/30 border border-[#e4bb67] p-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer"
              >
                <img
                  src={recommendedDish.image}
                  alt={recommendedDish.name}
                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="gr-serif text-sm font-bold text-[#173212] truncate">
                    {recommendedDish.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[#96681f]">
                    {formatINR(recommendedDish.price)} · Tap to view
                  </p>
                </div>
              </button>
            )}

            {/* Quick Concierge Chips */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {activeScript.ctaLabel && activeScript.ctaAction && (
                <button
                  type="button"
                  onClick={() => runAction(activeScript.ctaAction)}
                  className="px-2.5 py-1 rounded-full bg-[#173212] text-[#f5c518] text-[10.5px] font-bold hover:bg-[#2c4a2c] cursor-pointer transition-colors"
                >
                  {activeScript.ctaLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => { onPickMood('satvik'); setBubbleOpen(false); }}
                className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#173212] border border-emerald-200 text-[10.5px] font-semibold cursor-pointer"
              >
                Satvik / Jain
              </button>
              <button
                type="button"
                onClick={() => { onPickMood('spicy'); setBubbleOpen(false); }}
                className="px-2.5 py-1 rounded-full bg-amber-50 text-[#b8382b] border border-amber-200 text-[10.5px] font-semibold cursor-pointer"
              >
                Spicy
              </button>
              <button
                type="button"
                onClick={pickSurpriseDish}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#faf8f4] text-[#96681f] border border-[#e8dfc9] text-[10.5px] font-semibold cursor-pointer"
              >
                <Utensils className="w-2.5 h-2.5" />
                Pick for me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clicking Chef Raghavan toggles his bubble & wakes up a fresh tip */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08, y: -3 }}
        whileTap={{ scale: 0.94 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => {
          if (bubbleOpen) {
            setBubbleOpen(false);
          } else {
            setRecommendedDish(null);
            showBubbleTemporarily(9000);
          }
        }}
        className="relative pointer-events-auto group flex flex-col items-center cursor-pointer focus:outline-none"
        aria-label="Ask Chef Raghavan — your roaming G7 guide"
      >
        <ChefAvatar pose={currentPose} flip={isLeft} />
        <span className="-mt-1.5 px-2.5 py-0.5 rounded-full bg-[#173212] border border-[#f5c518] text-[#f5c518] text-[9.5px] font-bold uppercase tracking-[0.14em] shadow-lg whitespace-nowrap">
          {bubbleOpen ? 'Hide Tips' : 'Chef Help'}
        </span>
      </motion.button>
    </motion.div>
  );
}
