'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { MenuItemDTO } from '@/lib/food-ordering';

export type ChefPose = 'wave' | 'namaste' | 'point' | 'thumbs' | 'plate' | 'think';
type SuggestKind = 'popular' | 'surprise' | 'veg' | 'spicy' | 'sweet';

const ALL_POSES: ChefPose[] = ['wave', 'namaste', 'point', 'thumbs', 'plate', 'think'];
const KINDS: SuggestKind[] = ['popular', 'surprise', 'veg', 'spicy', 'sweet'];

const CHEER_LINES = [
  'Wow, super! A right choice.',
  'Super choice! You’ll love it.',
  'Ahaa! Very good choice.',
  'Excellent pick, super tasty!',
];

const ADD_SHORT_LINES = [
  'Super choice!',
  'Very good, very good!',
  'You know your food!',
  'Ah, that one is lovely.',
];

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

/**
 * Exact Asha "Ask Anna" choreography starring G7's own 3D Pixar-style host Raghavan.
 * Uses 6 transparent, baseline-aligned local WebP cutouts under /public/images/host/*.webp
 * with a 2-layer crossfade stack, gentle breathing, half-peeking idle state, minimal serif
 * speech bubble with clickable dish link, and #cheer popup anchored beside added dish cards.
 */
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

  // Exact Asha 2-layer crossfade stack (.a1 / .a2 + flip class)
  const [layerA, setLayerA] = useState<ChefPose>('wave');
  const [layerB, setLayerB] = useState<ChefPose>('namaste');
  const [showB, setShowB] = useState(false);
  const showBRef = useRef(false);
  const poseRef = useRef<ChefPose>('wave');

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
  const prevTableRef = useRef<string | undefined>(tableCode);

  const famousDosa = useMemo(
    () => menuItems.find((m) => m.name.toLowerCase().includes('g7 spl. dosa')) || menuItems[0] || null,
    [menuItems]
  );

  // Allow Escape key to dismiss Raghavan's speech bubble
  useEffect(() => {
    if (!talking) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTalking(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [talking]);

  // Greet personally whenever a new dining table code is linked
  useEffect(() => {
    if (tableCode && tableCode !== prevTableRef.current && menuItems.length > 0) {
      prevTableRef.current = tableCode;
      say(
        `Table ${tableCode} linked! Browse the menu or tap me for a fresh pick:`,
        famousDosa,
        'namaste',
        6500
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableCode]);

  // Preload all 6 transparent 3D WebP poses (~142 KB total) so pose changes are instant
  useEffect(() => {
    ALL_POSES.forEach((p) => {
      const img = new window.Image();
      img.src = `/images/host/${p}.webp`;
    });
  }, []);

  const switchPose = (next: ChefPose) => {
    if (poseRef.current === next) return;
    poseRef.current = next;
    setPose(next);
    if (showBRef.current) {
      setLayerA(next);
      showBRef.current = false;
      setShowB(false);
    } else {
      setLayerB(next);
      showBRef.current = true;
      setShowB(true);
    }
  };

  const say = (line: string, dish: MenuItemDTO | null, nextPose: ChefPose, ms = 6500) => {
    switchPose(nextPose);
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

  const suggestForKind = (kind: SuggestKind) => {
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
    const poseForKind: Record<SuggestKind, ChefPose> = {
      popular: 'plate',
      surprise: 'think',
      veg: 'namaste',
      spicy: 'point',
      sweet: 'thumbs',
    };
    say(prefix[kind], dish, poseForKind[kind], 8500);
  };

  const cycleAskChef = () => {
    const kind = KINDS[kindIdxRef.current++ % KINDS.length];
    suggestForKind(kind);
  };

  // Welcome greeting after Giant Dosa entrance finishes
  useEffect(() => {
    if (menuItems.length === 0 || !armedHelloRef.current) return;
    armedHelloRef.current = false;
    const showTimer = setTimeout(() => setReady(true), 1600);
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

  // Tailored category drawer pick (1.2s after drawer opens)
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

  // Exact Asha #cheer popup anchored right next to the dish card added to bag!
  useEffect(() => {
    if (!cheerEvent) return;
    const n = addCountRef.current++;
    const r = cheerEvent.rect;
    let cheered = false;

    if (r && r.width > 0 && r.top >= -40 && r.top <= window.innerHeight) {
      const isPhone = window.innerWidth <= 820;
      const W = isPhone ? 196 : 270;
      const H = isPhone ? 124 : 162;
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
          <button
            type="button"
            className="gr-anna-x"
            aria-label="Close suggestion"
            onClick={(e) => {
              e.stopPropagation();
              setTalking(false);
            }}
          >
            ×
          </button>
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
          <div className="gr-anna-opts" aria-label="Quick suggestions">
            {([
              ['popular', 'Popular'],
              ['veg', 'Satvik'],
              ['spicy', 'Spicy'],
              ['sweet', 'Sweet'],
              ['surprise', 'Surprise'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                className="gr-anna-opt"
                onClick={(e) => {
                  e.stopPropagation();
                  suggestForKind(k);
                }}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`gr-anna-fig ${showB ? 'flip' : ''}`}
          data-pose={pose}
          onClick={cycleAskChef}
          aria-label="Ask Raghavan for a suggestion"
        >
          <img
            src={`/images/host/${layerA}.webp`}
            alt="G7 Host Raghavan"
            className="gr-anna-img gr-a1"
            draggable={false}
          />
          <img
            src={`/images/host/${layerB}.webp`}
            alt=""
            className="gr-anna-img gr-a2"
            draggable={false}
          />
        </button>
      </div>

      <div
        key={cheer.key}
        className={`gr-cheer ${cheer.on ? 'on' : ''} ${cheer.flip ? 'flip' : ''}`}
        style={{ left: `${cheer.x}px`, top: `${cheer.y}px` }}
        role="status"
        aria-live="polite"
      >
        <img
          src="/images/host/thumbs.webp"
          alt=""
          className="gr-cheer-img"
          draggable={false}
        />
        <p>{cheer.text}</p>
      </div>
    </>
  );
}
