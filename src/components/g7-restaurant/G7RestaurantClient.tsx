'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Home,
  Leaf,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Shuffle,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { FssaiMark, JainChip, SpiceMeter } from '@/components/ordering/DietaryBadge';
import { G7DishSheet } from '@/components/g7-restaurant/G7DishSheet';
import { CartDrawer } from '@/components/ordering/CartDrawer';
import { CheckoutModal } from '@/components/ordering/CheckoutModal';
import { ActiveOrderBanner } from '@/components/ordering/ActiveOrderBanner';
import { G7RestaurantIntro } from '@/components/g7-restaurant/G7RestaurantIntro';
import { HeroTable } from '@/components/g7-restaurant/HeroTable';
import { SpiceMapSection } from '@/components/g7-restaurant/SpiceMapSection';
import { G7SpecialDosaShowcase } from '@/components/g7-restaurant/G7SpecialDosaShowcase';
import { GiantDosaFlyby } from '@/components/g7-restaurant/GiantDosaFlyby';
import { ChefRaghavanGuide, type CheerEvent } from '@/components/g7-restaurant/ChefRaghavanGuide';
import {
  BanquetSection,
  JourneyCarousel,
  PantryShopSection,
  RestaurantWordmarkFooter,
  TableQrModal,
  TriviaAndStorySection,
  VisitMapSection,
  WaysToOrderSection,
} from '@/components/g7-restaurant/ExtraSections';
import {
  formatINR,
  type FulfillmentType,
  type MenuItemDTO,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { toast } from '@/hooks/use-toast';
import './g7-restaurant.css';

interface FlyOrb {
  id: number;
  src: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export function G7RestaurantClient() {
  const {
    items,
    setCartOpen,
    addItem,
    setFulfillmentType,
    setTableNumber,
  } = useFoodCartStore();

  const bagBtnRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const specialsRailRef = useRef<HTMLDivElement | null>(null);
  const [flyOrbs, setFlyOrbs] = useState<FlyOrb[]>([]);
  const [bagBump, setBagBump] = useState(false);
  const [dosaRollSignal, setDosaRollSignal] = useState(0);
  const [cheerEvent, setCheerEvent] = useState<CheerEvent | null>(null);

  const [menuItems, setMenuItems] = useState<MenuItemDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [jainOnly, setJainOnly] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState('');
  const [drawerSpicy, setDrawerSpicy] = useState(false);
  const [drawerBudget, setDrawerBudget] = useState(false);
  const [activeNav, setActiveNav] = useState<'specials' | 'menu' | 'map' | 'banquet' | 'visit'>('specials');
  const [activeCategorySheet, setActiveCategorySheet] = useState<string | null>(null);
  const [dayPart, setDayPart] = useState<'all' | 'morning' | 'noon' | 'evening' | 'sweet'>('all');

  const [customizingItem, setCustomizingItem] = useState<MenuItemDTO | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [linkedTable, setLinkedTable] = useState<string | undefined>(undefined);

  // Auto-bind table code when opened via physical table QR sticker (?table=G7-07)
  useEffect(() => {
    try {
      const code = new URLSearchParams(window.location.search).get('table')?.trim().toUpperCase();
      if (code && /^[A-Z0-9-]{2,12}$/.test(code)) {
        setFulfillmentType('DINE_IN');
        setTableNumber(code);
        setLinkedTable(code);
        toast({
          title: `Table ${code} linked!`,
          description: 'Dine-in ordering is ready for your table.',
        });
      }
    } catch {
      // ignore URL parse errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCartCount(items.reduce((sum, i) => sum + i.quantity, 0));
  }, [items]);

  // Keyboard shortcut: press "/" outside inputs to jump straight to dish search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      e.preventDefault();
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => searchInputRef.current?.focus(), 220);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const loadMenu = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/menu?includeUnavailable=true');
        const json = await res.json();
        if (json.success) setMenuItems(json.data);
      } catch (err) {
        console.error('Failed to load G7 Restaurant menu:', err);
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
      const ids: Array<'specials' | 'menu' | 'map' | 'banquet' | 'visit'> = ['specials', 'menu', 'map', 'banquet', 'visit'];
      let current: 'specials' | 'menu' | 'map' | 'banquet' | 'visit' = 'specials';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) current = id;
      }
      setActiveNav(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerFlyToBag = (item: MenuItemDTO, originEl?: HTMLElement | null) => {
    const bagRect = bagBtnRef.current?.getBoundingClientRect();
    const startRect = originEl?.getBoundingClientRect();
    if (!bagRect || !startRect) return;

    const orbId = Date.now() + Math.floor(Math.random() * 1000);
    setFlyOrbs((prev) => [
      ...prev,
      {
        id: orbId,
        src: item.image,
        startX: startRect.left + startRect.width / 2,
        startY: startRect.top + startRect.height / 2,
        endX: bagRect.left + bagRect.width / 2,
        endY: bagRect.top + bagRect.height / 2,
      },
    ]);

    setTimeout(() => {
      setFlyOrbs((prev) => prev.filter((o) => o.id !== orbId));
      setBagBump(true);
      setTimeout(() => setBagBump(false), 320);
    }, 620);
  };

  const specials = useMemo(
    () => menuItems.filter((m) => m.featured && m.available).slice(0, 8),
    [menuItems]
  );

  const spotlightDish = useMemo(
    () =>
      menuItems.find((m) => m.name.toLowerCase().includes('g7 spl. dosa')) ||
      menuItems.find((m) => m.name.toLowerCase().includes('paneer 65')) ||
      menuItems.find((m) => m.spicy >= 2) ||
      menuItems[0],
    [menuItems]
  );

  const satvikItems = useMemo(
    () => menuItems.filter((m) => m.isJainAvailable),
    [menuItems]
  );

  const qtyById = useMemo(() => {
    const map = new Map<string, number>();
    for (const ci of items) {
      map.set(ci.menuItemId, (map.get(ci.menuItemId) || 0) + ci.quantity);
    }
    return map;
  }, [items]);

  const allCategoryNames = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const m of menuItems) {
      if (!seen.has(m.category)) {
        seen.add(m.category);
        list.push(m.category);
      }
    }
    return list;
  }, [menuItems]);

  const pantryItems = useMemo(() => {
    const preferred = menuItems.filter(
      (m) =>
        m.name.toLowerCase().includes('g7 spl.') ||
        m.name.toLowerCase().includes('mini tiffin') ||
        m.name.toLowerCase().includes('kaju paneer') ||
        m.name.toLowerCase().includes('pomegranate')
    );
    return preferred.length >= 4 ? preferred : menuItems.slice(0, 4);
  }, [menuItems]);

  const categories = useMemo(() => {
    const map = new Map<string, { name: string; count: number; image: string; courses: Set<string> }>();
    for (const item of menuItems) {
      const course = (item.course || '').toLowerCase();
      const prev = map.get(item.category);
      if (prev) {
        prev.count += 1;
        if (course) prev.courses.add(course);
      } else {
        map.set(item.category, {
          name: item.category,
          count: 1,
          image: item.image,
          courses: new Set(course ? [course] : []),
        });
      }
    }
    const all = Array.from(map.values());
    if (dayPart === 'all') return all;
    const matchers: Record<string, string[]> = {
      morning: ['breakfast', 'beverage'],
      noon: ['main', 'rice', 'bread', 'box'],
      evening: ['starter', 'beverage'],
      sweet: ['dessert', 'beverage'],
    };
    const allowed = matchers[dayPart] || [];
    const filtered = all.filter((c) => allowed.some((a) => c.courses.has(a)));
    return filtered.length > 0 ? filtered : all;
  }, [menuItems, dayPart]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return menuItems
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.dietary.some((d) => d.toLowerCase().includes(q)) ||
          m.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [menuItems, searchQuery]);

  const sheetDishes = useMemo(() => {
    if (!activeCategorySheet) return [];
    let list =
      activeCategorySheet === '__ALL__'
        ? menuItems
        : activeCategorySheet === '__SATVIK__'
        ? satvikItems
        : menuItems.filter((m) => m.category === activeCategorySheet);
    if (jainOnly) list = list.filter((m) => m.isJainAvailable);
    if (drawerSpicy) list = list.filter((m) => m.spicy >= 2 || /karam|65|chilli|chilly|schezwan|kolhapuri|pepper/i.test(m.name));
    if (drawerBudget) list = list.filter((m) => m.price <= 150);
    const dq = drawerQuery.trim().toLowerCase();
    if (dq) {
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(dq) ||
          m.description.toLowerCase().includes(dq) ||
          m.tags.some((t) => t.toLowerCase().includes(dq))
      );
    }
    return list;
  }, [activeCategorySheet, menuItems, satvikItems, jainOnly, drawerSpicy, drawerBudget, drawerQuery]);

  const handleQuickAdd = (item: MenuItemDTO, originEl?: HTMLElement | null) => {
    if (!item.available) return;
    if (item.variants.length > 1 || item.addons.length > 0) {
      setCustomizingItem(item);
      return;
    }
    addItem({ item, quantity: 1 });
    triggerFlyToBag(item, originEl);
    const cardEl = originEl?.closest('.rounded-\\[26px\\], .rounded-2xl, button, div') || originEl;
    const r = cardEl?.getBoundingClientRect?.();
    setCheerEvent({
      item,
      rect: r ? { left: r.left, right: r.right, top: r.top, height: r.height, width: r.width } : null,
      ts: Date.now(),
    });
    toast({
      title: 'Added to G7 bag',
      description: `${item.name} · ${formatINR(item.price)}`,
    });
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFulfillmentShortcut = (mode: FulfillmentType) => {
    setFulfillmentType(mode);
    setCartOpen(true);
    toast({
      title: `Mode set to ${mode.replace('_', ' ')}`,
      description: 'Add your favorite dishes and proceed to checkout.',
    });
  };

  return (
    <div className="g7-rest min-h-screen relative">
      {/* 0. Gold Jharokha Arch Intro Curtain (once per session, ?intro to replay) */}
      <G7RestaurantIntro />

      {/* Giant Rolling G7 Spl. Dosa Flyby (top boomerang / left / right / arc on refresh!) */}
      <GiantDosaFlyby
        dish={spotlightDish}
        onSelectDish={(dish) => setCustomizingItem(dish)}
        replaySignal={dosaRollSignal}
      />

      {/* Fly-to-bag animated orbs */}
      <AnimatePresence>
        {flyOrbs.map((orb) => (
          <motion.img
            key={orb.id}
            src={orb.src}
            alt=""
            initial={{
              position: 'fixed',
              left: orb.startX - 24,
              top: orb.startY - 24,
              width: 48,
              height: 48,
              borderRadius: '9999px',
              objectFit: 'cover',
              scale: 1,
              opacity: 1,
              zIndex: 99,
              pointerEvents: 'none',
            }}
            animate={{
              left: orb.endX - 12,
              top: orb.endY - 12,
              scale: 0.28,
              opacity: 0.4,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="shadow-2xl ring-2 ring-[#f5c518]"
          />
        ))}
      </AnimatePresence>

      {/* 1. Sticky Frosted Restaurant Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#ebe6dc]">
        <div className="bg-[#faf8f4] border-b border-[#ebe6dc] text-[#4b4840] text-[11px] px-4 sm:px-8 h-8 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a4c] animate-pulse" />
            100% Pure Veg · Taste | Trust | Purity · Beverages 24/7
          </span>
          <a
            href="tel:+919491708080"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#173212] font-medium hover:text-[#96681f] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#96681f]" />
            +91 94917 08080
          </a>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/rooms"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#6d6a62] hover:text-[#173212] pr-2.5 border-r border-[#ebe6dc]"
            >
              Rooms &amp; Stay
            </Link>
            <a href="#top" className="flex items-center gap-2.5">
              <img
                src="/logo.jpg"
                alt="G7 Logo"
                className="w-9 h-9 rounded-full object-cover border border-[#bf8d30]/50"
              />
              <div>
                <p className="gr-serif text-xl font-semibold text-[#173212] leading-none">
                  G7 Restaurant
                </p>
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#96681f] font-semibold mt-0.5">
                  Pure Veg · In Every Bowl
                </p>
              </div>
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#1f1e1a]/80">
            {([
              ['specials', 'Specials'],
              ['menu', 'Menu'],
              ['map', 'Find Us'],
              ['banquet', 'Banquet'],
              ['visit', 'Visit'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => jumpTo(id)}
                className={cn(
                  'relative py-1 transition-colors cursor-pointer hover:text-[#173212]',
                  activeNav === id && 'text-[#173212] font-semibold'
                )}
              >
                {label}
                {activeNav === id && (
                  <motion.span
                    layoutId="grHeaderNavUnderline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#bf8d30]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            ))}
            <Link href="/order" className="text-[#96681f] font-semibold hover:underline">
              Full Order View
            </Link>
          </nav>

          <motion.button
            ref={bagBtnRef}
            type="button"
            aria-label={`Open order bag${cartCount > 0 ? ` (${cartCount} items)` : ''}`}
            animate={{ scale: bagBump ? 1.18 : 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] text-xs sm:text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#f5c518]" />
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#f5c518] text-[#173212] text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>

        <div className="h-[2.5px] w-full bg-[#ebe6dc]/50">
          <div
            className="h-full bg-gradient-to-r from-[#173212] via-[#bf8d30] to-[#f5c518] transition-[width] duration-75"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>

      {/* 2. Turmeric Yellow Overhead Table Hero */}
      <HeroTable
        menuItems={menuItems}
        onSelectDish={(item) => setCustomizingItem(item)}
        onJumpToMenu={() => jumpTo('menu')}
        onJumpToBanquet={() => jumpTo('banquet')}
        cartCount={cartCount}
      />

      {/* Live Order Status Banner */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 pt-6 empty:hidden">
        <ActiveOrderBanner />
      </div>

      {/* 3. Chef's Specials Horizontal Rail */}
      <section
        id="specials"
        className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-10 lg:px-16 bg-white"
      >
        <div className="max-w-[1360px] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-1.5">
                Today’s specials
              </p>
              <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
                Fresh from the tawa,{' '}
                <em className="italic text-[#96681f]">today.</em>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => specialsRailRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
                  aria-label="Scroll specials left"
                  className="w-9 h-9 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] bg-white flex items-center justify-center text-[#173212] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => specialsRailRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
                  aria-label="Scroll specials right"
                  className="w-9 h-9 rounded-full bg-[#173212] hover:bg-[#2c4a2c] flex items-center justify-center text-[#f5c518] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setActiveCategorySheet('__ALL__')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173212] hover:text-[#96681f] cursor-pointer"
              >
                Browse all {menuItems.length} dishes
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex gap-5 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="min-w-[270px] h-[340px] rounded-[24px] bg-[#f6f2ea] animate-pulse" />
              ))}
            </div>
          ) : (
            <div
              ref={specialsRailRef}
              className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-5 px-5 sm:mx-0 sm:px-0"
            >
              {specials.map((dish) => {
                const inBagQty = qtyById.get(dish.id) || 0;
                return (
                <motion.div
                  key={dish.id}
                  whileHover={{ y: -5 }}
                  onClick={() => setCustomizingItem(dish)}
                  className="snap-start min-w-[265px] max-w-[265px] sm:min-w-[285px] sm:max-w-[285px] bg-white rounded-[24px] border border-[#ebe6dc] hover:border-[#bf8d30]/70 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col cursor-pointer shrink-0 group"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#f6f2ea]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <FssaiMark isVeg={dish.isVeg} isEgg={dish.isEgg} size="xs" />
                      {dish.isJainAvailable && <JainChip compact />}
                    </div>
                    {inBagQty > 0 && (
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#173212] text-[#f5c518] text-[10.5px] font-bold shadow-md">
                        ×{inBagQty} in bag
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#96681f] font-semibold mb-1">
                      {dish.restaurantName}
                    </p>
                    <h3 className="gr-serif text-xl font-semibold text-[#173212] leading-snug mb-1 line-clamp-1">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-[#6d6a62] line-clamp-2 mb-4 flex-1">
                      {dish.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#ebe6dc]">
                      <span className="font-semibold text-base text-[#173212]">
                        {formatINR(dish.price)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickAdd(dish, e.currentTarget);
                        }}
                        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full border border-[#173212]/25 hover:bg-[#173212] hover:text-[#f5c518] text-xs font-semibold text-[#173212] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. SHOWSTOPPER: Cinematic 3D G7 Special Dosa Showcase with Exploding Real Ingredients */}
      <G7SpecialDosaShowcase
        dish={spotlightDish}
        onOpenDish={(dish) => setCustomizingItem(dish)}
        onQuickAdd={(dish, el) => handleQuickAdd(dish, el)}
        onReplayRoll={() => setDosaRollSignal((n) => n + 1)}
      />

      {/* 5. Menu Section: Search + Satvik Band with Mini Dish Circles + Vertical 3:4 Category Tiles */}
      <section
        id="menu"
        className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white"
      >
        <div className="max-w-[1360px] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-1.5">
                The menu · {menuItems.length} dishes
              </p>
              <h2 className="gr-serif text-4xl sm:text-6xl text-[#173212] font-medium leading-[1.02]">
                Your taste buds{' '}
                <em className="italic text-[#96681f]">will travel.</em>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => {
                  const pool = menuItems.filter((m) => m.available);
                  if (!pool.length) return;
                  const pick = pool[Math.floor(Math.random() * pool.length)];
                  setCustomizingItem(pick);
                  toast({
                    title: 'Chef picked a surprise!',
                    description: `${pick.name} · ${formatINR(pick.price)}`,
                  });
                }}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-[#f5c518] hover:bg-[#ffe16b] text-[#173212] text-xs font-bold shadow-sm transition-transform hover:scale-[1.03] shrink-0 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Surprise Me!
              </button>
              <div className="relative w-full sm:w-[340px] lg:w-[360px]">
              <Search className="w-4 h-4 text-[#6d6a62] absolute left-4 top-1/2 -translate-y-1/2" />
              <Input
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search G7 pure veg dishes"
                placeholder={`Search all ${menuItems.length} pure veg dishes (press /)`}
                className="pl-11 pr-10 h-12 rounded-full bg-[#f6f2ea] border-[#ebe6dc] focus-visible:ring-[#bf8d30] text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6d6a62] hover:text-[#173212] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {searchQuery.trim() && (
                <div className="absolute top-14 left-0 right-0 z-30 bg-white border border-[#ebe6dc] rounded-2xl shadow-2xl p-2 max-h-80 overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-[#6d6a62] p-4 text-center">
                      No dishes matched “{searchQuery}”.
                    </p>
                  ) : (
                    searchResults.map((res) => (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() => {
                          setCustomizingItem(res);
                          setSearchQuery('');
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-[#f6f2ea] flex items-center gap-3 cursor-pointer"
                      >
                        <img
                          src={res.image}
                          alt={res.name}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <FssaiMark isVeg={res.isVeg} size="xs" />
                            <p className="text-sm font-semibold text-[#173212] truncate">
                              {res.name}
                            </p>
                          </div>
                          <p className="text-[11px] text-[#6d6a62] truncate">
                            {res.restaurantName} · {res.category}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#173212]">
                          {formatINR(res.price)}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
              </div>
            </div>
          </div>

          {/* Exact Asha .vegan-band with 3 overlapping circular dish thumbnails */}
          <button
            type="button"
            onClick={() => {
              setJainOnly(true);
              setActiveCategorySheet('__SATVIK__');
            }}
            className="w-full text-left grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto_auto] items-center gap-4 p-4 sm:p-5 rounded-[22px] bg-gradient-to-r from-[#eef6e8] to-[#f7fbf3] border border-[#cfe3c6] hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span className="w-12 h-12 rounded-2xl bg-[#1f8a4c] text-white flex items-center justify-center shrink-0">
              <Leaf className="w-6 h-6" />
            </span>
            <div>
              <b className="gr-serif text-2xl text-[#173212] font-semibold leading-tight block">
                {satvikItems.length} Dedicated Satvik &amp; Jain Dishes
              </b>
              <p className="text-xs sm:text-sm text-[#4b4840]">
                Pure onion-free &amp; garlic-free kitchen for Tirupati &amp; Srikalahasti guests.
              </p>
            </div>
            <div className="hidden md:flex -space-x-3 pr-2">
              {satvikItems.slice(0, 3).map((item) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
              ))}
            </div>
            <span className="col-span-2 md:col-span-1 text-center px-5 py-2.5 rounded-full bg-[#173212] text-[#f3dc9f] text-xs font-semibold whitespace-nowrap">
              Explore Satvik →
            </span>
          </button>

          {/* Day-Part Menu Moment Switcher (Asha's renderDay rhythm) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'all', label: 'All Moments', sub: 'Full Day' },
              { id: 'morning', label: 'Morning Tiffins', sub: '7–11 AM' },
              { id: 'noon', label: 'Royal Noon', sub: 'Biryani & Mains' },
              { id: 'evening', label: 'Evening Grill', sub: 'Small Plates' },
              { id: 'sweet', label: 'Sweet Finales', sub: 'Ice Creams & Tea' },
            ].map((dp) => {
              const active = dayPart === dp.id;
              return (
                <button
                  key={dp.id}
                  type="button"
                  onClick={() => setDayPart(dp.id as typeof dayPart)}
                  className={cn(
                    'px-4 py-2 rounded-full border text-left transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2',
                    active
                      ? 'bg-[#173212] text-[#f3dc9f] border-[#173212] shadow-md'
                      : 'bg-white text-[#173212] border-[#ebe6dc] hover:border-[#bf8d30]'
                  )}
                >
                  <span className="text-xs font-semibold">{dp.label}</span>
                  <span className={cn('text-[10px]', active ? 'text-[#f5c518]' : 'text-[#6d6a62]')}>
                    {dp.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Editorial Vertical 3:4 Photo Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <motion.button
                key={cat.name}
                type="button"
                whileHover={{ y: -5 }}
                onClick={() => {
                  setJainOnly(false);
                  setActiveCategorySheet(cat.name);
                }}
                className="group relative aspect-[4/5] rounded-[26px] overflow-hidden text-left shadow-md hover:shadow-2xl transition-all cursor-pointer border border-[#ebe6dc]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0f170e]/75 via-transparent to-[#0f170e]/75" />
                <div className="absolute top-5 left-5 right-5">
                  <h3 className="gr-serif text-[28px] text-white font-medium leading-[1.08]">
                    {cat.name}
                  </h3>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-white text-[#173212] text-[11px] font-bold shadow">
                    {cat.count} dish{cat.count > 1 ? 'es' : ''}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#f5c518] text-[#173212] flex items-center justify-center group-hover:translate-x-1 transition-transform shadow">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Spice Map of India (Reversed Asha Layout: Card LEFT, Map RIGHT) */}
      <SpiceMapSection
        menuItems={menuItems}
        onExploreDishQuery={(query) => {
          setSearchQuery(query);
          jumpTo('menu');
        }}
        onSelectDish={(item) => setCustomizingItem(item)}
      />

      {/* 7. Peeking Culinary Journey Carousel */}
      <JourneyCarousel />

      {/* 8. Artisan Pantry & Ghee Shop with Fluttering Bees */}
      <PantryShopSection
        pantryItems={pantryItems}
        onSelectDish={(item) => setCustomizingItem(item)}
        onQuickAdd={(dish, el) => handleQuickAdd(dish, el)}
      />

      {/* 9. Banquet & Décor Showcase with Numbered Rows */}
      <BanquetSection />

      {/* 10. Ways to Order: Photo Cards + Laptop QR Card */}
      <WaysToOrderSection
        onSelectMode={handleFulfillmentShortcut}
        onOpenQr={() => setQrModalOpen(true)}
      />

      {/* 11 & 12. Trivia, Heritage Story (Sanskrit Callout), Reviews & Newsletter */}
      <TriviaAndStorySection />

      {/* 13. Visit Us + Scroll-Safe Google Map */}
      <VisitMapSection />

      {/* 14. Giant Interactive Wordmark Footer */}
      <RestaurantWordmarkFooter />

      {/* Mobile Bottom App Tab Bar */}
      <nav
        aria-label="G7 Restaurant Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#ebe6dc] grid grid-cols-5 h-16 px-2"
      >
        <button type="button" onClick={() => jumpTo('top')} className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]">
          <Home className="w-4 h-4" />
          Home
        </button>
        <button type="button" onClick={() => jumpTo('menu')} className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]">
          <UtensilsCrossed className="w-4 h-4" />
          Menu
        </button>
        <button type="button" onClick={() => jumpTo('map')} className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]">
          <Compass className="w-4 h-4" />
          Map
        </button>
        <button type="button" onClick={() => setCartOpen(true)} className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]">
          <ShoppingBag className="w-4 h-4" />
          Bag
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-4 min-w-[16px] h-4 px-1 rounded-full bg-[#f5c518] text-[#173212] text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <a href="tel:+919491708080" className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]">
          <Phone className="w-4 h-4" />
          Call
        </a>
      </nav>

      {/* Floating Back-to-Top Arrow (shows after scrolling down, clear of WhatsApp & Raghavan) */}
      <AnimatePresence>
        {scrollPct > 18 && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            onClick={() => jumpTo('top')}
            className="fixed left-4 bottom-36 md:bottom-20 z-30 w-10 h-10 rounded-full bg-[#173212] hover:bg-[#2c4a2c] text-[#f5c518] shadow-lg flex items-center justify-center border border-[#bf8d30]/50 cursor-pointer transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href="https://wa.me/919491708080?text=Hi%20G7%20Restaurant%2C%20I%20would%20like%20help%20with%20a%20food%20order%20or%20table%20reservation."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed left-4 bottom-20 md:bottom-6 z-30 w-12 h-12 rounded-full bg-[#1f8a4c] hover:bg-[#176c3a] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-110 border-2 border-white/80"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Exact Asha "Ask Anna" parity — peeking waist-up Chef Raghavan + #cheer popup next to added cards! */}
      <ChefRaghavanGuide
        menuItems={menuItems}
        activeCategory={activeCategorySheet}
        cheerEvent={cheerEvent}
        onSelectDish={(dish) => setCustomizingItem(dish)}
        onQuickAdd={(dish, el) => handleQuickAdd(dish, el)}
        tableCode={linkedTable}
      />

      {/* Sunlit Full-Width Category Menu Scene Drawer (Asha Scene Parity + Live Filters) */}
      <Sheet
        open={Boolean(activeCategorySheet)}
        onOpenChange={(open) => {
          if (!open) {
            setActiveCategorySheet(null);
            setDrawerQuery('');
            setDrawerSpicy(false);
            setDrawerBudget(false);
          }
        }}
      >
        <SheetContent
          side="right"
          className="w-full sm:max-w-[900px] p-0 flex flex-col bg-[#faf7ef] border-l border-[#e8dfc9]"
        >
          <SheetHeader className="relative px-5 sm:px-7 pt-5 pb-4 bg-gradient-to-br from-[#fff5cc] via-[#faf4df] to-[#f1f6e8] border-b border-[#e8dfc9] text-left shrink-0 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#f5c518]/25 blur-3xl"
            />
            <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-2 pr-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#96681f] mb-1">
                  <span className="w-2.5 h-2.5 rounded-[2px] border border-emerald-700 bg-white inline-flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
                  </span>
                  100% Pure Veg Menu Scene
                </span>
                <SheetTitle className="gr-serif text-3xl sm:text-4xl text-[#173212] font-semibold flex items-center gap-2 leading-none">
                  <Sparkles className="w-5 h-5 text-[#bf8d30]" />
                  {activeCategorySheet === '__ALL__'
                    ? 'All G7 Dishes'
                    : activeCategorySheet === '__SATVIK__'
                    ? 'Satvik & Jain Menu'
                    : activeCategorySheet}
                </SheetTitle>
                <SheetDescription className="text-xs text-[#5d594d] mt-1">
                  {sheetDishes.length} plate{sheetDishes.length === 1 ? '' : 's'} ready to customize · tap any dish for its ingredient story
                </SheetDescription>
              </div>
            </div>

            {/* Category Switcher Pills */}
            <div className="relative flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-3 pb-0.5">
              {[
                { key: '__ALL__', label: 'All' },
                { key: '__SATVIK__', label: 'Satvik / Jain' },
                ...allCategoryNames.map((c) => ({ key: c, label: c })),
              ].map((tab) => {
                const isAct = activeCategorySheet === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategorySheet(tab.key)}
                    className={cn(
                      'px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer border',
                      isAct
                        ? 'bg-[#173212] text-[#f5c518] border-[#173212] shadow-sm'
                        : 'bg-white/85 text-[#173212] border-[#e2d8c0] hover:border-[#bf8d30]'
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* In-Drawer Search & Dietary/Budget Filters */}
            <div className="relative flex flex-wrap items-center gap-2 pt-2.5">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="w-3.5 h-3.5 text-[#6d6a62] absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={drawerQuery}
                  onChange={(e) => setDrawerQuery(e.target.value)}
                  placeholder="Filter dishes in this section…"
                  aria-label="Filter dishes in drawer"
                  className="pl-9 pr-8 h-9 rounded-full bg-white/90 border-[#e2d8c0] text-xs"
                />
                {drawerQuery && (
                  <button
                    type="button"
                    onClick={() => setDrawerQuery('')}
                    aria-label="Clear drawer search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6d6a62] hover:text-[#173212] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-[#e2d8c0] text-[11px] font-semibold text-[#173212] cursor-pointer">
                <Switch
                  checked={jainOnly}
                  onCheckedChange={setJainOnly}
                  className="scale-75 data-[state=checked]:bg-emerald-700"
                />
                Satvik
              </label>

              <button
                type="button"
                onClick={() => setDrawerSpicy((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1 px-3 py-1.5 rounded-full border text-[11px] font-semibold cursor-pointer transition-colors',
                  drawerSpicy
                    ? 'bg-[#b8382b] text-white border-[#b8382b]'
                    : 'bg-white/90 text-[#173212] border-[#e2d8c0] hover:border-[#b8382b]/50'
                )}
              >
                <Flame className="w-3 h-3" />
                Spicy
              </button>

              <button
                type="button"
                onClick={() => setDrawerBudget((v) => !v)}
                className={cn(
                  'px-3 py-1.5 rounded-full border text-[11px] font-semibold cursor-pointer transition-colors',
                  drawerBudget
                    ? 'bg-[#bf8d30] text-[#173212] border-[#bf8d30]'
                    : 'bg-white/90 text-[#173212] border-[#e2d8c0] hover:border-[#bf8d30]'
                )}
              >
                Under ₹150
              </button>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {sheetDishes.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <p className="text-sm text-[#6d6a62]">
                  No dishes match those filters in this section.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerQuery('');
                    setDrawerSpicy(false);
                    setDrawerBudget(false);
                    setJainOnly(false);
                  }}
                  className="px-4 py-1.5 rounded-full bg-[#173212] text-[#f5c518] text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {sheetDishes.map((dish) => {
                  const inBagQty = qtyById.get(dish.id) || 0;
                  return (
                    <div
                      key={dish.id}
                      onClick={() => dish.available && setCustomizingItem(dish)}
                      className={cn(
                        'bg-white rounded-2xl border border-[#ebe6dc] p-3.5 flex gap-3.5 hover:border-[#bf8d30] hover:shadow-md transition-all cursor-pointer shadow-sm',
                        !dish.available && 'opacity-60'
                      )}
                    >
                      <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#f6f2ea]">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        {inBagQty > 0 && (
                          <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#173212] text-[#f5c518] text-[9.5px] font-bold shadow">
                            ×{inBagQty}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          <FssaiMark isVeg={dish.isVeg} isEgg={dish.isEgg} size="xs" />
                          {dish.isJainAvailable && <JainChip compact />}
                          <SpiceMeter level={dish.spicy} />
                        </div>
                        <h4 className="gr-serif text-lg sm:text-xl font-semibold text-[#173212] leading-tight line-clamp-1">
                          {dish.name}
                        </h4>
                        <p className="text-[11.5px] text-[#6d6a62] line-clamp-2 mt-0.5 flex-1">
                          {dish.description}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="font-semibold text-sm text-[#173212]">
                            {formatINR(dish.price)}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickAdd(dish, e.currentTarget);
                            }}
                            className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#f5c518] text-[#173212] text-xs font-bold hover:bg-[#ffe375] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            {inBagQty > 0 ? 'Add more' : 'Add'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <TableQrModal
        open={qrModalOpen}
        onOpenChange={setQrModalOpen}
        onBindTable={(tableCode) => {
          setFulfillmentType('DINE_IN');
          setTableNumber(tableCode);
          setLinkedTable(tableCode);
          setActiveCategorySheet('__ALL__');
          toast({
            title: `Table ${tableCode} linked!`,
            description: 'Your bag is now set to Dine-In table ordering.',
          });
        }}
      />

      <G7DishSheet
        item={customizingItem}
        allItems={menuItems}
        open={Boolean(customizingItem)}
        onOpenChange={(open) => !open && setCustomizingItem(null)}
        onSwitchDish={(nextDish) => setCustomizingItem(nextDish)}
      />
      <CartDrawer
        upsellItems={menuItems}
        onProceedToCheckout={() => setCheckoutOpen(true)}
      />
      <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </div>
  );
}
