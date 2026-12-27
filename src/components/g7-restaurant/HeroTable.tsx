'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';
import { HERO_TICKER } from './g7-restaurant-data';

interface HeroTableProps {
  menuItems: MenuItemDTO[];
  onSelectDish: (item: MenuItemDTO) => void;
  onJumpToMenu: () => void;
  onJumpToBanquet: () => void;
  cartCount: number;
}

/**
 * Exact 12-piece overhead table choreography from Asha's Kitchen (.hero3 / #h3Table)
 * 8 clickable real dish plates + 4 floating botanical/cutlery garnishes.
 */
const DISH_SLOTS = [
  { key: 'biryani',  match: 'paneer biryani',       x: 31, y: 30, w: 30, r: -8,  z: 1.0, spin: 14,  d: 0.05 },
  { key: 'thali',    match: 'g7 spl. thali',        x: 78, y: 18, w: 24, r: 14,  z: 0.7, spin: -18, d: 0.18 },
  { key: 'dosa',     match: 'ghee karam dosa',      x: 63, y: 58, w: 33, r: -16, z: 0.9, spin: 10,  d: 0.30 },
  { key: 'idli',     match: 'idly (1) + vada',      x: 28, y: 80, w: 26, r: 8,   z: 0.8, spin: -12, d: 0.42 },
  { key: 'paneer',   match: 'paneer butter masala', x: 93, y: 80, w: 24, r: -6,  z: 0.6, spin: 16,  d: 0.54 },
  { key: 'coffee',   match: 'coffee',               x: 56, y: 22, w: 14, r: 0,   z: 1.2, spin: 24,  d: 0.64 },
  { key: 'pista',    match: 'pista ice cream',      x: 52, y: 90, w: 15, r: 10,  z: 1.1, spin: -20, d: 0.74 },
  { key: 'gobi',     match: 'gobi manchurian',      x: 19, y: 56, w: 14, r: 0,   z: 0.9, spin: 12,  d: 0.82 },
];

export function HeroTable({
  menuItems,
  onSelectDish,
  onJumpToMenu,
  onJumpToBanquet,
}: HeroTableProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [peekIndex, setPeekIndex] = useState<number>(-1);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [tableReady, setTableReady] = useState(false);

  const tablePlates = useMemo(() => {
    if (menuItems.length === 0) return [];
    const used = new Set<string>();
    return DISH_SLOTS.map((slot, idx) => {
      const matched =
        menuItems.find(
          (m) =>
            !used.has(m.id) &&
            (m.name.toLowerCase().includes(slot.match) ||
              m.category.toLowerCase().includes(slot.match))
        ) ||
        menuItems.find((m) => !used.has(m.id)) ||
        menuItems[idx % menuItems.length];
      if (matched) used.add(matched.id);
      return { slot, item: matched };
    });
  }, [menuItems]);

  // Trigger landing drop-in animation once dishes are ready
  useEffect(() => {
    if (tablePlates.length === 0) return;
    const t = setTimeout(() => setTableReady(true), 80);
    return () => clearTimeout(t);
  }, [tablePlates.length]);

  // Exact heroPeek() tour: cycles dish pills automatically starting at 3.2s
  useEffect(() => {
    if (tablePlates.length === 0) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth <= 820) return;

    let idx = 0;
    let stepTimer: ReturnType<typeof setTimeout>;
    const startTimer = setTimeout(function step() {
      if (idx >= tablePlates.length) {
        setPeekIndex(-1);
        return;
      }
      setPeekIndex(idx++);
      stepTimer = setTimeout(step, 1700);
    }, 3200);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(stepTimer);
    };
  }, [tablePlates.length]);

  // Live CSS-var physics for smooth 60fps mouse parallax + scroll rotation/lift
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const sy = Math.max(0, Math.min(1.2, window.scrollY / vh));
      el.style.setProperty('--sy', sy.toFixed(4));
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--px', px.toFixed(4));
      el.style.setProperty('--py', py.toFixed(4));
    };

    const onPointerLeave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section ref={heroRef} id="top" className="gr-hero3">
      {/* Diagonal Cream & Turmeric Tablecloth */}
      <div className="gr-h3-cloth" aria-hidden="true" />

      {/* Left Editorial Column — exact Asha .h3-text proportions */}
      <div className="gr-h3-text">
        <p className="gr-h3-kicker">
          100% Pure Veg · Taste | Trust | Purity
        </p>

        <h1 className="gr-h3-title">
          Every plate,
          <br />
          from its <em>own home.</em>
        </h1>

        <p className="gr-h3-lede">
          Taste, trust &amp; purity in every bowl. Crispy ghee karam dosas, royal paneer curries, wholesome South &amp; North Indian thalis, biryanis, wok noodles, and 24/7 coffee &amp; juices.
        </p>

        <div className="gr-h3-ctas">
          <button type="button" onClick={onJumpToMenu} className="gr-btn">
            See the menu
            <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" onClick={onJumpToBanquet} className="gr-btn gr-btn--line">
            Banquet &amp; catering
          </button>
        </div>

        <p className="gr-h3-order">
          <ShoppingBag className="w-[17px] h-[17px] shrink-0 text-[#173212]" />
          <span>In-room dining · Merlapaka pickup · Local delivery</span>
        </p>

        <p className="gr-h3-hint">Tap any dish on the table</p>
      </div>

      {/* Right Full-Bleed Table (position: absolute; width: 64%; right: 0; top: 0; bottom: 50px) */}
      <div
        className={`gr-h3-table ${tableReady ? 'is-in' : ''}`}
        id="h3Table"
      >
        {/* 8 Interactive Real Dish Plates (no white avatar rings — warm sunlit table shadows!) */}
        {tablePlates.map(({ slot, item }, idx) => {
          if (!item) return null;
          const isPeek = peekIndex === idx && hoveredKey === null;
          const isHov = hoveredKey === slot.key;

          return (
            <button
              key={slot.key}
              type="button"
              onClick={() => onSelectDish(item)}
              onMouseEnter={() => {
                setHoveredKey(slot.key);
                setPeekIndex(-1);
              }}
              onMouseLeave={() => setHoveredKey(null)}
              aria-label={`Open ${item.name} (${formatINR(item.price)})`}
              className={`gr-pc ${isPeek ? 'is-peek' : ''} ${isHov ? 'is-hov' : ''}`}
              style={
                {
                  '--x': `${slot.x}%`,
                  '--y': `${slot.y}%`,
                  '--w': `${slot.w}%`,
                  '--r': `${slot.r}deg`,
                  '--z': slot.z,
                  '--spin': slot.spin,
                  '--d': `${slot.d}s`,
                } as React.CSSProperties
              }
            >
              <img src={item.image} alt={item.name} className="gr-plate-img" />
              {/* Centered counter-rotating pill label (.pl) */}
              <span className="gr-pl">
                <em>{item.name.split(' ').slice(0, 3).join(' ')}</em>
                <b>{formatINR(item.price)}</b>
              </span>
            </button>
          );
        })}

        {/* 4 Floating Garnish Accents (lime, curryleaf, chilli, brass spoon) matching Asha depth 1.3–1.6 */}
        <i
          aria-hidden="true"
          className="gr-pc gr-g"
          style={{ '--x': '40%', '--y': '58%', '--w': '9.5%', '--r': '20deg', '--z': 1.5, '--spin': -40, '--d': '0.9s' } as React.CSSProperties}
        >
          <svg viewBox="0 0 100 100" className="w-full h-auto gr-garnish-svg">
            <circle cx="50" cy="50" r="44" fill="#d9c63b" />
            <circle cx="50" cy="50" r="38" fill="#faf4c0" />
            <circle cx="50" cy="50" r="33" fill="#c6d63b" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line key={deg} x1="50" y1="50" x2={50 + 34 * Math.cos((deg * Math.PI) / 180)} y2={50 + 34 * Math.sin((deg * Math.PI) / 180)} stroke="#faf4c0" strokeWidth="3.5" />
            ))}
            <circle cx="50" cy="50" r="5" fill="#faf4c0" />
          </svg>
        </i>

        <i
          aria-hidden="true"
          className="gr-pc gr-g"
          style={{ '--x': '93%', '--y': '42%', '--w': '13.5%', '--r': '30deg', '--z': 1.4, '--spin': 30, '--d': '0.96s' } as React.CSSProperties}
        >
          <svg viewBox="0 0 120 120" className="w-full h-auto gr-garnish-svg">
            <path d="M18 98 Q56 64 98 20" stroke="#1e3d12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="42" cy="56" rx="20" ry="9" transform="rotate(-35 42 56)" fill="#2f5a1b" />
            <ellipse cx="64" cy="40" rx="18" ry="8" transform="rotate(-30 64 40)" fill="#3f7324" />
            <ellipse cx="66" cy="70" rx="19" ry="8.5" transform="rotate(15 66 70)" fill="#2f5a1b" />
            <ellipse cx="86" cy="48" rx="17" ry="7.5" transform="rotate(20 86 48)" fill="#4c7a2b" />
            <ellipse cx="94" cy="24" rx="13" ry="6" transform="rotate(-40 94 24)" fill="#4c7a2b" />
          </svg>
        </i>

        <i
          aria-hidden="true"
          className="gr-pc gr-g"
          style={{ '--x': '44%', '--y': '8%', '--w': '12%', '--r': '-30deg', '--z': 1.6, '--spin': -26, '--d': '1.02s' } as React.CSSProperties}
        >
          <svg viewBox="0 0 120 60" className="w-full h-auto gr-garnish-svg">
            <path d="M100 18 C72 24, 42 30, 12 44 C38 42, 74 36, 102 28 C108 26, 107 17, 100 18 Z" fill="#b8382b" />
            <path d="M98 20 C74 26, 48 31, 24 40" stroke="#e35a44" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M103 22 C110 18, 115 12, 117 8" stroke="#2f5418" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        </i>

        <i
          aria-hidden="true"
          className="gr-pc gr-g"
          style={{ '--x': '74%', '--y': '94%', '--w': '14%', '--r': '-24deg', '--z': 1.3, '--spin': 22, '--d': '1.08s' } as React.CSSProperties}
        >
          <svg viewBox="0 0 160 50" className="w-full h-auto gr-garnish-svg">
            <defs>
              <linearGradient id="brassSpoon" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f3dc9f" />
                <stop offset="50%" stopColor="#bf8d30" />
                <stop offset="100%" stopColor="#7a5313" />
              </linearGradient>
            </defs>
            <ellipse cx="32" cy="25" rx="26" ry="15" fill="url(#brassSpoon)" />
            <ellipse cx="31" cy="24" rx="18" ry="9" fill="#96681f" opacity="0.45" />
            <path d="M56 22 L148 19 C155 19, 155 31, 148 31 L56 28 Z" fill="url(#brassSpoon)" />
          </svg>
        </i>
      </div>

      {/* Crisp WHITE Editorial Ticker matching Asha's Kitchen override */}
      <div className="gr-hero-ticker">
        <div className="gr-ticker-track">
          {[...HERO_TICKER, ...HERO_TICKER].map((word, idx) => (
            <span key={`${word}-${idx}`} className="gr-ticker-item">
              {word}
              <i>·</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
