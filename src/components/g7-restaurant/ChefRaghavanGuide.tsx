'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { MenuItemDTO } from '@/lib/food-ordering';

export type ChefPose = 'wave' | 'namaste' | 'point' | 'thumbs' | 'plate' | 'think';
type SuggestKind = 'popular' | 'surprise' | 'veg' | 'spicy' | 'sweet';

const KINDS: SuggestKind[] = ['popular', 'surprise', 'veg', 'spicy', 'sweet'];

const CHEER_LINES = [
  'Wow, super! A right choice.',
  'Super choice! You’ll love it.',
  'Wah! Very good choice.',
  'Excellent pick, super tasty!',
];

const ADD_SHORT_LINES = [
  'Super choice!',
  'Very good, very good!',
  'You know your food!',
  'Ah, that one is lovely.',
];

/** Tall waist-up illustrated South Indian Pure Veg Chef Raghavan (mirrors Asha's 118×236 host proportions) */
function ChefWaistUp({ pose, className = '' }: { pose: ChefPose; className?: string }) {
  return (
    <svg
      viewBox="0 0 118 228"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="grAnnaCoat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#244f1c" />
          <stop offset="55%" stopColor="#173212" />
          <stop offset="100%" stopColor="#0d1f0a" />
        </linearGradient>
        <linearGradient id="grAnnaSkin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d99a64" />
          <stop offset="100%" stopColor="#b16e3a" />
        </linearGradient>
        <linearGradient id="grAnnaHat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eee6d5" />
        </linearGradient>
      </defs>

      {/* Waist-up Crisp Executive Chef Coat + Apron */}
      <path
        d="M24 228 L28 118 C29 102, 42 94, 59 94 C76 94, 89 102, 90 118 L94 228 Z"
        fill="url(#grAnnaCoat)"
        stroke="#f5c518"
        strokeWidth="2"
      />
      {/* Traditional white apron folded cleanly at lower waist */}
      <path
        d="M31 154 L87 154 L90 228 L28 228 Z"
        fill="#faf7f0"
        stroke="#d8ceb7"
        strokeWidth="1.2"
      />
      <rect x="28" y="151" width="62" height="7" rx="3" fill="#f5c518" stroke="#9e6d12" strokeWidth="1" />

      {/* Double-breasted white crisp shirt collar + gold buttons */}
      <path d="M46 95 L59 118 L72 95 Z" fill="#fffdf6" stroke="#e4bb67" strokeWidth="1.4" />
      <circle cx="59" cy="127" r="2.6" fill="#f5c518" stroke="#8a5e10" strokeWidth="0.6" />
      <circle cx="59" cy="140" r="2.6" fill="#f5c518" stroke="#8a5e10" strokeWidth="0.6" />
      {/* G7 golden lapel emblem */}
      <circle cx="43" cy="116" r="5" fill="#f5c518" stroke="#173212" strokeWidth="1" />
      <text x="43" y="118.2" textAnchor="middle" fontSize="6" fontWeight="800" fill="#173212" transform="scale(-1, 1) translate(-86, 0)">G7</text>

      {/* Neck */}
      <rect x="49" y="81" width="20" height="17" rx="7" fill="url(#grAnnaSkin)" />

      {/* Warm friendly smiling face */}
      <circle cx="59" cy="63" r="23" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="1.3" />
      {/* Ears */}
      <ellipse cx="35.5" cy="65" rx="4.2" ry="5.5" fill="#c7834e" />
      <ellipse cx="82.5" cy="65" rx="4.2" ry="5.5" fill="#c7834e" />
      {/* Neat dark hair */}
      <path d="M36.5 56 C35 45, 43 40, 59 40 C75 40, 83 45, 81.5 56 Z" fill="#231a14" />

      {/* Sparkling warm eyes */}
      <ellipse cx="50" cy="62" rx="3" ry="3.5" fill="#1b120c" />
      <ellipse cx="68" cy="62" rx="3" ry="3.5" fill="#1b120c" />
      <circle cx="51" cy="60.6" r="1.1" fill="#fff" />
      <circle cx="69" cy="60.6" r="1.1" fill="#fff" />
      {/* Friendly arched eyebrows */}
      <path d="M44.5 55.5 Q50 52 55 55" stroke="#231a14" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M63 55 Q68 52 73.5 55.5" stroke="#231a14" strokeWidth="2.1" strokeLinecap="round" fill="none" />

      {/* Traditional crisp tiny tilak */}
      <circle cx="59" cy="52" r="2.1" fill="#d93829" />
      <circle cx="44.5" cy="69" r="3.4" fill="#e07a5f" fillOpacity="0.28" />
      <circle cx="73.5" cy="69" r="3.4" fill="#e07a5f" fillOpacity="0.28" />

      {/* Nose */}
      <path d="M59 62 Q61.5 68 58 69.5" stroke="#8b5228" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      {/* Classic friendly handlebar moustache & bright warm smile */}
      <path
        d="M46.5 72.8 Q53 67.5 59 72 Q65 67.5 71.5 72.8 Q65 75.5 59 73 Q53 75.5 46.5 72.8 Z"
        fill="#231a14"
      />
      <path d="M51 77.5 Q59 83.5 67 77.5" stroke="#5b2313" strokeWidth="1.8" fill="#fffdf6" strokeLinecap="round" />

      {/* Tall crisp puffy Chef Toque Hat with G7 Gold Band */}
      <path
        d="M32 46 C22 35, 27 17, 42 18 C47 6, 71 6, 76 18 C91 17, 96 35, 86 46 Z"
        fill="url(#grAnnaHat)"
        stroke="#d5ccb7"
        strokeWidth="1.4"
      />
      <rect x="33" y="38" width="52" height="10.5" rx="4" fill="#ffffff" stroke="#d5ccb7" strokeWidth="1.1" />
      <rect x="33" y="44.5" width="52" height="4" rx="1.5" fill="#f5c518" />

      {/* Left arm relaxed */}
      {pose !== 'namaste' && (
        <path d="M27 118 Q18 144 26 172" stroke="#173212" strokeWidth="14" strokeLinecap="round" fill="none" />
      )}
      {pose !== 'namaste' && (
        <circle cx="27" cy="175" r="7" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="1" />
      )}

      {/* Expressive Right Pose Arm */}
      {pose === 'namaste' ? (
        <g>
          <path d="M28 118 Q44 136 55 118" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M90 118 Q74 136 63 118" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="56.5" cy="112" rx="4.8" ry="9.5" transform="rotate(-8 56.5 112)" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="0.9" />
          <ellipse cx="61.5" cy="112" rx="4.8" ry="9.5" transform="rotate(8 61.5 112)" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="0.9" />
        </g>
      ) : pose === 'plate' ? (
        <g>
          <path d="M90 118 Q103 128 97 104" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="96" cy="98" rx="18" ry="6" fill="#f5c518" stroke="#9e6d12" strokeWidth="1.4" />
          <ellipse cx="96" cy="95.5" rx="13.5" ry="3.8" fill="#c98016" />
          <path d="M91 88 Q89 81 92 77 M98 87 Q97 80 100 76" stroke="#fff" strokeWidth="1.6" strokeOpacity="0.9" fill="none" strokeLinecap="round" />
        </g>
      ) : pose === 'thumbs' ? (
        <g>
          <path d="M90 118 Q103 116 101 94" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="101" cy="89" r="7.5" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="1" />
          <rect x="98" y="75" width="6" height="12" rx="3" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="0.9" />
        </g>
      ) : pose === 'point' ? (
        <g>
          <path d="M90 118 Q106 108 109 86" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="109" cy="81" r="7" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="1" />
          <rect x="106.5" y="66" width="5" height="12" rx="2.5" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="0.8" />
        </g>
      ) : pose === 'think' ? (
        <g>
          <path d="M90 118 Q98 98 78 86" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="74" cy="84" r="6.8" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="1" />
        </g>
      ) : (
        <g>
          {/* Welcoming wave */}
          <path d="M90 118 Q105 106 106 80" stroke="#173212" strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="106" cy="74" rx="7.5" ry="9" transform="rotate(14 106 74)" fill="url(#grAnnaSkin)" stroke="#7a451c" strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}

export interface CheerEvent {
  item: MenuItemDTO;
  rect: { left: number; right: number; top: number; height: number; width: number } | null;
  ts: number;
}

interface ChefRaghavanGuideProps {
  menuItems: MenuItemDTO[];
  activeCategory: string | null;
  cheerEvent: CheerEvent | null;
  onSelectDish: (item: MenuItemDTO) => void;
  onQuickAdd: (item: MenuItemDTO, originEl?: HTMLElement | null) => void;
  tableCode?: string;
}

export function ChefRaghavanGuide({
  menuItems,
  activeCategory,
  cheerEvent,
  onSelectDish,
  onQuickAdd,
  tableCode,
}: ChefRaghavanGuideProps) {
  const [ready, setReady] = useState(false);
  const [talking, setTalking] = useState(false);
  const [pose, setPose] = useState<ChefPose>('wave');
  const [bubbleLine, setBubbleLine] = useState('');
  const [bubbleDish, setBubbleDish] = useState<MenuItemDTO | null>(null);
  const [popKey, setPopKey] = useState(0);

  // Floating #cheer popup right next to whichever dish card was just added!
  const [cheer, setCheer] = useState<{
    on: boolean;
    x: number;
    y: number;
    flip: boolean;
    text: string;
    key: number;
  }>({ on: false, x: 0, y: 0, flip: false, text: '', key: 0 });

  const kindIdxRef = useRef(0);
  const shownIdsRef = useRef<string[]>([]);
  const addCountRef = useRef(0);
  const talkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cheerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const armedHelloRef = useRef(true);

  const famousDosa = useMemo(
    () => menuItems.find((m) => m.name.toLowerCase().includes('g7 spl. dosa')) || menuItems[0] || null,
    [menuItems]
  );

  const say = (line: string, dish: MenuItemDTO | null, nextPose: ChefPose, ms = 6500) => {
    setPose(nextPose);
    setBubbleLine(line);
    setBubbleDish(dish);
    setPopKey((k) => k + 1);
    setReady(true);
    setTalking(true);
    if (talkTimerRef.current) clearTimeout(talkTimerRef.current);
    talkTimerRef.current = setTimeout(() => setTalking(false), ms);
  };

  // Pick a fresh smart dish by kind (mirrors Asha's exact annaPick logic)
  const pickDish = (kind: SuggestKind): MenuItemDTO | null => {
    if (menuItems.length === 0) return null;
    const hr = new Date().getHours();
    const match = (it: MenuItemDTO) => {
      if (kind === 'veg') return it.isJainAvailable && it.course !== 'beverage' && it.course !== 'dessert';
      if (kind === 'spicy') return it.spicy >= 2 || /karam|65|chilli|chilly|schezwan|kolhapuri|pepper/i.test(it.name);
      if (kind === 'sweet') return it.course === 'dessert' || /lassi|juice|ice cream/i.test(it.name);
      if (kind === 'popular') return it.featured;
      // Time-of-day surprise
      const c =
        hr < 11
          ? ['breakfast', 'beverage']
          : hr < 16
          ? ['main', 'rice', 'breakfast']
          : hr < 19
          ? ['starter', 'beverage', 'dessert']
          : ['main', 'rice', 'starter'];
      return c.includes(it.course || '');
    };
    let pool = menuItems.filter((it) => it.available && !shownIdsRef.current.includes(it.id) && match(it));
    if (pool.length === 0) {
      shownIdsRef.current = [];
      pool = menuItems.filter((it) => it.available && match(it));
    }
    const chosen = (pool.length ? pool : menuItems)[Math.floor(Math.random() * (pool.length || menuItems.length))];
    if (chosen) shownIdsRef.current.push(chosen.id);
    return chosen || null;
  };

  const cycleAskChef = () => {
    const kind = KINDS[kindIdxRef.current++ % KINDS.length];
    const dish = kind === 'popular' && famousDosa && !shownIdsRef.current.includes(famousDosa.id)
      ? (shownIdsRef.current.push(famousDosa.id), famousDosa)
      : pickDish(kind);
    if (!dish) return;
    const prefix: Record<SuggestKind, string> = {
      veg: 'Satvik pick:',
      spicy: 'Want real heat? Try',
      sweet: 'Something sweet?',
      popular: 'Everybody loves the',
      surprise: 'Trust me on this one:',
    };
    say(
      prefix[kind],
      dish,
      kind === 'popular' || kind === 'surprise' ? 'plate' : 'point',
      7000
    );
  };

  // Show peeking chef gently once menu loads & say Namaskaram after Giant Dosa intro finishes!
  useEffect(() => {
    if (menuItems.length === 0 || !armedHelloRef.current) return;
    armedHelloRef.current = false;
    const showTimer = setTimeout(() => setReady(true), 1800);
    const helloTimer = setTimeout(() => {
      say(
        tableCode
          ? `Namaskaram, table ${tableCode}! I’m Chef Raghavan. Tap me any time for a suggestion.`
          : 'Namaskaram! I’m Chef Raghavan. Tap me any time for a suggestion.',
        null,
        'wave',
        5500
      );
    }, 5500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(helloTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuItems.length]);

  // Category Drawer suggestion (mirrors Asha's exact annaOnCat!)
  useEffect(() => {
    if (!activeCategory || menuItems.length === 0) return;
    const t = setTimeout(() => {
      const list =
        activeCategory === '__SATVIK__'
          ? menuItems.filter((m) => m.isJainAvailable)
          : activeCategory === '__ALL__'
          ? menuItems.filter((m) => m.featured)
          : menuItems.filter((m) => m.category === activeCategory);
      const pick = list.find((m) => m.featured) || list[0];
      if (!pick) return;
      const lines: Record<string, string> = {
        'Hot Beverages': 'Coffee first! Try the',
        'Cold Beverages': 'Cool refresh:',
        Breakfast: 'Good morning! Try the',
        'Mini Tiffin': 'Best way to taste all:',
        'Lunch & Thalis': 'Pure wholesome feast:',
        Soups: 'Warm start:',
        Starters: 'Something crispy?',
        'Indian Breads': 'To scoop the curry:',
        'Main Course': 'Start with the',
        'Rice & Noodles': 'My favourite here:',
        'Ice Cream': 'Sweet ending?',
        __SATVIK__: 'Pure Satvik, zero onion/garlic:',
      };
      say(lines[activeCategory] || 'Try the', pick, 'point', 6000);
    }, 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  // Exact Asha #cheer popup anchored right next to the dish card added to bag + pairing follow-up!
  useEffect(() => {
    if (!cheerEvent) return;
    const n = addCountRef.current++;
    const r = cheerEvent.rect;
    let cheered = false;

    if (r && r.width > 0 && r.top >= -40 && r.top <= window.innerHeight) {
      const isPhone = window.innerWidth <= 820;
      const W = isPhone ? 190 : 256;
      const H = isPhone ? 116 : 152;
      const fitsRight = r.right + W - 36 < window.innerWidth;
      const rawX = fitsRight ? r.right - 36 : r.left - W + 36;
      const rawY = r.top + r.height * 0.35 - H / 2;
      const x = Math.max(8, Math.min(window.innerWidth - W - 8, rawX));
      const y = Math.max(72, Math.min(window.innerHeight - H - (isPhone ? 96 : 20), rawY));

      setCheer({
        on: true,
        x,
        y,
        flip: !fitsRight,
        text: CHEER_LINES[n % CHEER_LINES.length],
        key: Date.now(),
      });
      if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current);
      cheerTimerRef.current = setTimeout(() => {
        setCheer((prev) => ({ ...prev, on: false }));
      }, 2400);
      cheered = true;
    }

    // Suggest a smart pairing 2.3s later (exact annaOnAdd behavior!)
    const pairCat =
      cheerEvent.item.course === 'breakfast'
        ? 'Hot Beverages'
        : cheerEvent.item.course === 'main'
        ? 'Indian Breads'
        : cheerEvent.item.course === 'starter'
        ? 'Cold Beverages'
        : cheerEvent.item.course === 'rice'
        ? 'Starters'
        : 'Ice Cream';
    const pair = menuItems.find(
      (d) => d.id !== cheerEvent.item.id && d.category === pairCat && d.available
    );

    const followTimer = setTimeout(() => {
      if (pair && n % 2 === 0) {
        say('Goes great with that:', pair, 'point', 6000);
      } else if (!cheered) {
        say(ADD_SHORT_LINES[n % ADD_SHORT_LINES.length], null, 'thumbs', 3200);
      }
    }, cheered ? 2300 : 400);

    return () => clearTimeout(followTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cheerEvent?.ts]);

  return (
    <>
      {/* Exact Asha #anna: grounded waist-up host peeking at bottom-right! */}
      <div
        className={`gr-anna ${ready ? 'ready' : ''} ${talking ? 'on talk' : ''}`}
        aria-live="polite"
      >
        <div
          key={popKey}
          className="gr-anna-bubble"
          role="dialog"
          aria-label="Chef Raghavan suggests"
          onClick={(e) => {
            if (!(e.target as HTMLElement).closest('button')) setTalking(false);
          }}
        >
          <p className="gr-anna-say">
            {bubbleLine}
            {bubbleDish && (
              <>
                {' '}
                <button
                  type="button"
                  className="gr-anna-dish"
                  onClick={() => {
                    onSelectDish(bubbleDish);
                    setTalking(false);
                  }}
                >
                  {bubbleDish.name}
                </button>
                <button
                  type="button"
                  className="gr-anna-plus"
                  title={`Quick add ${bubbleDish.name}`}
                  aria-label={`Quick add ${bubbleDish.name}`}
                  onClick={(e) => {
                    onQuickAdd(bubbleDish, e.currentTarget);
                  }}
                >
                  +
                </button>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          className="gr-anna-fig"
          onClick={cycleAskChef}
          aria-label="Ask Chef Raghavan for a suggestion"
        >
          <ChefWaistUp pose={pose} className="gr-anna-fig-svg" />
        </button>
      </div>

      {/* Exact Asha #cheer: pops RIGHT NEXT to whichever dish card you just added! */}
      <div
        key={cheer.key}
        className={`gr-cheer ${cheer.on ? 'on' : ''} ${cheer.flip ? 'flip' : ''}`}
        style={{ left: `${cheer.x}px`, top: `${cheer.y}px` }}
        aria-live="polite"
      >
        <ChefWaistUp pose="thumbs" className="gr-cheer-fig" />
        <p>{cheer.text}</p>
      </div>
    </>
  );
}
