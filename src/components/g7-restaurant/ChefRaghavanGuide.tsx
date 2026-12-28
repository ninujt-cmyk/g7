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

/**
 * Full-body shaded traditional South Indian G7 Host ("Raghavan")
 * Matches Asha's exact 118×236 full-body proportions & traditional attire style
 * (crisp cream shirt, gold-bordered veshti, forest-green & gold angavastram,
 * sandalwood-kumkum tilak, warm smile, Kolhapuri sandals) with 6 expressive poses.
 *
 * NOTE: If you later place 6 transparent 3D cutouts at:
 *   /public/images/host/{wave,namaste,point,thumbs,plate,think}.webp
 * simply flip USE_CUSTOM_HOST_IMAGES to true for instant photorealistic swap.
 */
const USE_CUSTOM_HOST_IMAGES = false;

function G7HostFigure({ pose, className = '' }: { pose: ChefPose; className?: string }) {
  if (USE_CUSTOM_HOST_IMAGES) {
    return (
      <img
        src={`/images/host/${pose}.webp`}
        alt={`G7 Host ${pose}`}
        className={className}
      />
    );
  }

  return (
    <svg viewBox="0 0 140 280" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="hSkin" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#eab07a" />
          <stop offset="58%" stopColor="#cf8952" />
          <stop offset="100%" stopColor="#9c5b2b" />
        </radialGradient>
        <radialGradient id="hSkinDeep" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#d99760" />
          <stop offset="100%" stopColor="#8d4e21" />
        </radialGradient>
        <linearGradient id="hShirt" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ece4d6" />
          <stop offset="38%" stopColor="#fcfaf5" />
          <stop offset="72%" stopColor="#f4eee2" />
          <stop offset="100%" stopColor="#dbd1bf" />
        </linearGradient>
        <linearGradient id="hVeshti" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e6dfd0" />
          <stop offset="30%" stopColor="#fbf8f1" />
          <stop offset="68%" stopColor="#f2ece0" />
          <stop offset="100%" stopColor="#d6ccb9" />
        </linearGradient>
        <linearGradient id="hShawl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2c5f24" />
          <stop offset="50%" stopColor="#1b3e15" />
          <stop offset="100%" stopColor="#0f260b" />
        </linearGradient>
        <linearGradient id="hZari" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff2b3" />
          <stop offset="48%" stopColor="#d8a328" />
          <stop offset="100%" stopColor="#946610" />
        </linearGradient>
        <radialGradient id="hHair" cx="45%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#4f4842" />
          <stop offset="55%" stopColor="#2b2521" />
          <stop offset="100%" stopColor="#161210" />
        </radialGradient>
        <linearGradient id="hLeather" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7a4320" />
          <stop offset="100%" stopColor="#47230d" />
        </linearGradient>
      </defs>

      {/* Grounded contact shadow */}
      <ellipse cx="70" cy="272" rx="34" ry="5.5" fill="#180e04" fillOpacity="0.28" />

      {/* Feet & Kolhapuri Leather Sandals */}
      <g>
        {/* Right foot */}
        <path d="M46 254 L62 254 L63 268 Q54 273 43 269 Q40 264 46 254 Z" fill="url(#hSkinDeep)" />
        <path d="M41 268 Q53 274 64 268 L64 271 Q53 276 41 271 Z" fill="url(#hLeather)" />
        <path d="M45 262 Q54 257 62 263" stroke="url(#hLeather)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        {/* Left foot */}
        <path d="M78 254 L94 254 Q100 264 97 269 Q86 273 77 268 Z" fill="url(#hSkinDeep)" />
        <path d="M76 268 Q87 274 99 268 L99 271 Q87 276 76 271 Z" fill="url(#hLeather)" />
        <path d="M78 263 Q86 257 95 262" stroke="url(#hLeather)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </g>

      {/* Traditional Cream-White Veshti (Dhoti) with Woven Double Gold Zari Borders */}
      <path
        d="M38 156 L102 156 L103 256 Q70 262 37 256 Z"
        fill="url(#hVeshti)"
        stroke="#c9bda8"
        strokeWidth="1"
      />
      {/* Soft vertical drapery folds */}
      <path d="M52 162 Q50 212 52 257" stroke="#d5cab6" strokeWidth="1.6" fill="none" strokeOpacity="0.65" />
      <path d="M70 162 Q71 210 69 258" stroke="#cfc3ad" strokeWidth="1.8" fill="none" strokeOpacity="0.6" />
      <path d="M88 162 Q90 210 87 256" stroke="#d5cab6" strokeWidth="1.5" fill="none" strokeOpacity="0.65" />
      {/* Vertical overlap zari stripe */}
      <rect x="48" y="158" width="2.4" height="99" fill="url(#hZari)" opacity="0.92" />
      <rect x="52" y="158" width="0.9" height="99" fill="url(#hZari)" opacity="0.72" />
      {/* Bottom double gold zari border */}
      <path d="M37 248 Q70 253 103 248 L103 252.5 Q70 257.5 37 252.5 Z" fill="url(#hZari)" />
      <path d="M37 245 Q70 250 103 245" stroke="url(#hZari)" strokeWidth="1" fill="none" />

      {/* Back / Left Arm */}
      {pose !== 'namaste' && (
        <g>
          {/* Sleeve */}
          <path
            d="M96 86 Q116 96 122 126 L104 132 Q98 112 91 102 Z"
            fill="url(#hShirt)"
            stroke="#c9bda8"
            strokeWidth="0.9"
          />
          {/* Forearm & hand */}
          <path
            d="M112 126 Q119 152 110 170"
            stroke="url(#hSkin)"
            strokeWidth="13.5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="109" cy="173" rx="6.8" ry="8.5" transform="rotate(10 109 173)" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.8" />
        </g>
      )}

      {/* Crisp Off-White Cotton Shirt Torso */}
      <path
        d="M36 90 C38 78, 52 72, 70 72 C88 72, 102 78, 104 90 L106 164 Q70 171 34 164 Z"
        fill="url(#hShirt)"
        stroke="#c9bda8"
        strokeWidth="1.1"
      />
      {/* Subtle chest pocket + hem crease */}
      <path d="M77 104 L91 104 L91 120 Q84 123 77 120 Z" fill="none" stroke="#d5cab7" strokeWidth="0.9" />
      <line x1="70" y1="90" x2="70" y2="165" stroke="#d1c6b2" strokeWidth="1" />
      {/* Shirt collar */}
      <path d="M55 74 L70 92 L58 95 L50 80 Z" fill="#fffdf8" stroke="#c9bda8" strokeWidth="0.9" />
      <path d="M85 74 L70 92 L82 95 L90 80 Z" fill="#fffdf8" stroke="#c9bda8" strokeWidth="0.9" />
      {/* Pearlescent buttons */}
      {[101, 114, 127, 140, 153].map((by) => (
        <circle key={by} cx="70" cy={by} r="1.8" fill="#fff" stroke="#b8ab96" strokeWidth="0.7" />
      ))}

      {/* Iconic Forest-Green & Gold-Zari Shoulder Towel (Angavastram) */}
      <path
        d="M78 73 Q92 75 96 86 L97 148 Q86 151 78 148 L79 86 Q77 77 78 73 Z"
        fill="url(#hShawl)"
        stroke="#0f230a"
        strokeWidth="0.8"
      />
      {/* Subtle fabric fold highlights */}
      <path d="M84 79 L84 146" stroke="#36702d" strokeWidth="1.6" strokeOpacity="0.45" />
      <path d="M90 82 L90 146" stroke="#0d2109" strokeWidth="1.4" strokeOpacity="0.45" />
      {/* Woven golden zari double border at bottom edge & side */}
      <rect x="78.5" y="140" width="18" height="3.2" fill="url(#hZari)" />
      <rect x="78.5" y="137.4" width="18" height="1.1" fill="url(#hZari)" />
      <rect x="92.5" y="81" width="1.6" height="62" fill="url(#hZari)" opacity="0.85" />

      {/* Warm Neck with soft collar shadow */}
      <path d="M58 60 L82 60 L82 78 Q70 86 58 78 Z" fill="url(#hSkinDeep)" />

      {/* Expressive Shaded 3D-feel South Indian Head */}
      {/* Ears */}
      <ellipse cx="45" cy="48" rx="4.6" ry="6.8" fill="url(#hSkinDeep)" stroke="#8c5024" strokeWidth="0.7" />
      <ellipse cx="95" cy="48" rx="4.6" ry="6.8" fill="url(#hSkinDeep)" stroke="#8c5024" strokeWidth="0.7" />
      {/* Face oval */}
      <ellipse cx="70" cy="45" rx="23.5" ry="25" fill="url(#hSkin)" stroke="#8d5024" strokeWidth="1" />
      {/* Soft warm forehead & nose bridge highlight */}
      <ellipse cx="66" cy="30" rx="10" ry="5" fill="#ffd9ad" fillOpacity="0.28" />
      {/* Rosy warm cheeks */}
      <ellipse cx="53" cy="52" rx="5.2" ry="3.2" fill="#e07a5f" fillOpacity="0.26" />
      <ellipse cx="87" cy="52" rx="5.2" ry="3.2" fill="#e07a5f" fillOpacity="0.26" />

      {/* Thick salt-and-pepper wavy South Indian hair */}
      <path
        d="M45 45 C42 29, 50 14, 70 14 C90 14, 98 29, 95 45 C92 31, 86 24, 76 26 C64 28, 56 26, 49 32 C47 36, 46 41, 45 45 Z"
        fill="url(#hHair)"
        stroke="#161210"
        strokeWidth="0.8"
      />
      {/* Subtle distinguished silver temple streaks */}
      <path d="M47 38 Q50 32 54 31" stroke="#b5b0a8" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M93 38 Q90 32 86 31" stroke="#b5b0a8" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* Warm sandalwood & kumkum Tilak */}
      <circle cx="70" cy="32.5" r="3.1" fill="#f6e3a1" stroke="#d4a02a" strokeWidth="0.4" />
      <circle cx="70" cy="32.5" r="1.45" fill="#d93829" />

      {/* Expressive dark warm eyes with whites & bright catchlights */}
      <g>
        <ellipse cx="59.5" cy="43.5" rx="4.4" ry="3.4" fill="#fffdf6" />
        <ellipse cx="80.5" cy="43.5" rx="4.4" ry="3.4" fill="#fffdf6" />
        <circle cx="60" cy="43.5" r="2.7" fill="#231710" />
        <circle cx="80" cy="43.5" r="2.7" fill="#231710" />
        <circle cx="61.2" cy="42.4" r="1" fill="#ffffff" />
        <circle cx="81.2" cy="42.4" r="1" fill="#ffffff" />
        {/* Warm eyebrows */}
        <path d="M53.5 37.5 Q59.5 33.8 65.5 37" stroke="#231c18" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M74.5 37 Q80.5 33.8 86.5 37.5" stroke="#231c18" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Rounded soft nose */}
      <path d="M70 44 Q73.5 51 69 53 Q66.5 53.5 66 52" stroke="#8e5124" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Iconic Lush Handlebar Moustache & Warm Gentle Smile */}
      <path
        d="M55 56 Q62 51 70 55 Q78 51 85 56 Q79 60.5 70 57.5 Q61 60.5 55 56 Z"
        fill="#241c17"
      />
      <path
        d="M61 60.2 Q70 66.5 79 60.2"
        stroke="#733922"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />

      {/* Expressive Right Pose Arm */}
      {pose === 'namaste' ? (
        <g>
          <path d="M40 90 Q24 106 38 124 L61 114" stroke="url(#hShirt)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M100 90 Q116 106 102 124 L79 114" stroke="url(#hShirt)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="67" cy="108" rx="5.5" ry="12" transform="rotate(-10 67 108)" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
          <ellipse cx="73" cy="108" rx="5.5" ry="12" transform="rotate(10 73 108)" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
        </g>
      ) : pose === 'plate' ? (
        <g>
          <path d="M42 90 Q24 100 22 124" stroke="url(#hShirt)" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M23 125 Q24 114 33 105" stroke="url(#hSkin)" strokeWidth="12.5" strokeLinecap="round" fill="none" />
          {/* Golden steaming brass plate with G7 Spl. Dosa */}
          <ellipse cx="32" cy="96" rx="22" ry="7" fill="url(#hZari)" stroke="#7a520c" strokeWidth="1.2" />
          <path d="M16 95 Q32 82 48 95 Z" fill="#c98016" stroke="#854b09" strokeWidth="0.8" />
          <path d="M26 84 Q25 78 28 74 M34 83 Q33 77 36 73" stroke="#fff" strokeWidth="1.5" strokeOpacity="0.85" fill="none" strokeLinecap="round" />
        </g>
      ) : pose === 'thumbs' ? (
        <g>
          <path d="M42 90 Q22 104 26 126" stroke="url(#hShirt)" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M26 122 L28 96" stroke="url(#hSkin)" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="28" cy="90" r="8.2" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
          <rect x="24.5" y="73" width="6.5" height="14" rx="3.2" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
        </g>
      ) : pose === 'point' ? (
        <g>
          <path d="M42 90 Q20 100 18 118" stroke="url(#hShirt)" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M20 116 L18 82" stroke="url(#hSkin)" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="18" cy="77" r="7.5" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
          <rect x="15" y="59" width="5.6" height="15" rx="2.8" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.8" />
        </g>
      ) : pose === 'think' ? (
        <g>
          <path d="M42 90 Q26 106 38 118 L54 78" stroke="url(#hShirt)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="56" cy="72" r="7.2" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
        </g>
      ) : (
        <g>
          {/* Classic warm waving hello hand (mirrors Anna's exact welcome pose!) */}
          <path d="M42 90 Q22 104 20 120" stroke="url(#hShirt)" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M21 114 L22 72" stroke="url(#hSkin)" strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="22" cy="64" rx="8.8" ry="10.2" transform="rotate(-12 22 64)" fill="url(#hSkin)" stroke="#8c5024" strokeWidth="0.9" />
          {/* Friendly open fingers */}
          {[-20, -8, 4, 16].map((ang, i) => (
            <rect
              key={i}
              x={20 + (i - 1.5) * 3.8}
              y={48 + Math.abs(i - 1.5) * 1.4}
              width="3.6"
              height="10.5"
              rx="1.8"
              transform={`rotate(${ang - 8} ${22 + (i - 1.5) * 3.8} 58)`}
              fill="url(#hSkin)"
              stroke="#8c5024"
              strokeWidth="0.5"
            />
          ))}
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

  const pickDish = (kind: SuggestKind): MenuItemDTO | null => {
    if (menuItems.length === 0) return null;
    const hr = new Date().getHours();
    const match = (it: MenuItemDTO) => {
      if (kind === 'veg') return it.isJainAvailable && it.course !== 'beverage' && it.course !== 'dessert';
      if (kind === 'spicy') return it.spicy >= 2 || /karam|65|chilli|chilly|schezwan|kolhapuri|pepper/i.test(it.name);
      if (kind === 'sweet') return it.course === 'dessert' || /lassi|juice|ice cream/i.test(it.name);
      if (kind === 'popular') return it.featured;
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
    const dish =
      kind === 'popular' && famousDosa && !shownIdsRef.current.includes(famousDosa.id)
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

  useEffect(() => {
    if (menuItems.length === 0 || !armedHelloRef.current) return;
    armedHelloRef.current = false;
    const showTimer = setTimeout(() => setReady(true), 1800);
    const helloTimer = setTimeout(() => {
      say(
        tableCode
          ? `Namaskaram, table ${tableCode}! I’m Raghavan. Tap me any time for a suggestion.`
          : 'Namaskaram! I’m Raghavan. Tap me any time for a suggestion.',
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

  useEffect(() => {
    if (!cheerEvent) return;
    const n = addCountRef.current++;
    const r = cheerEvent.rect;
    let cheered = false;

    if (r && r.width > 0 && r.top >= -40 && r.top <= window.innerHeight) {
      const isPhone = window.innerWidth <= 820;
      const W = isPhone ? 190 : 260;
      const H = isPhone ? 118 : 156;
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
      <div
        className={`gr-anna ${ready ? 'ready' : ''} ${talking ? 'on talk' : ''}`}
        aria-live="polite"
      >
        <div
          key={popKey}
          className="gr-anna-bubble"
          role="dialog"
          aria-label="Raghavan suggests"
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
          data-pose={pose}
          onClick={cycleAskChef}
          aria-label="Ask Raghavan for a suggestion"
        >
          <G7HostFigure pose={pose} className="gr-anna-fig-svg" />
        </button>
      </div>

      <div
        key={cheer.key}
        className={`gr-cheer ${cheer.on ? 'on' : ''} ${cheer.flip ? 'flip' : ''}`}
        style={{ left: `${cheer.x}px`, top: `${cheer.y}px` }}
        aria-live="polite"
      >
        <G7HostFigure pose="thumbs" className="gr-cheer-fig" />
        <p>{cheer.text}</p>
      </div>
    </>
  );
}
