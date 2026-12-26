'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Home,
  Leaf,
  Phone,
  Plus,
  Search,
  ShoppingBag,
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
import { DishCustomizeModal } from '@/components/ordering/DishCustomizeModal';
import { CartDrawer } from '@/components/ordering/CartDrawer';
import { CheckoutModal } from '@/components/ordering/CheckoutModal';
import { ActiveOrderBanner } from '@/components/ordering/ActiveOrderBanner';
import { G7RestaurantIntro } from '@/components/g7-restaurant/G7RestaurantIntro';
import { HeroTable } from '@/components/g7-restaurant/HeroTable';
import { SpiceMapSection } from '@/components/g7-restaurant/SpiceMapSection';
import {
  BanquetSection,
  ChefHostMascot,
  JourneyCarousel,
  PantryShopSection,
  RestaurantWordmarkFooter,
  SpotlightSection,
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

export default function G7RestaurantPage() {
  const {
    items,
    setCartOpen,
    addItem,
    setFulfillmentType,
    setTableNumber,
  } = useFoodCartStore();

  const [menuItems, setMenuItems] = useState<MenuItemDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [jainOnly, setJainOnly] = useState(false);
  const [activeCategorySheet, setActiveCategorySheet] = useState<string | null>(null);

  const [customizingItem, setCustomizingItem] = useState<MenuItemDTO | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [chefMessage, setChefMessage] = useState(
    'Namaste! Tap a mood below and I’ll guide you straight to the finest plate from our kitchen today.'
  );

  // Sync hydrated cart count
  useEffect(() => {
    setCartCount(items.reduce((sum, i) => sum + i.quantity, 0));
  }, [items]);

  // Load real menu catalog (DB + automatic Vercel fallback)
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

  // Scroll progress hairline
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Derived data sets
  const specials = useMemo(
    () => menuItems.filter((m) => m.featured && m.available).slice(0, 8),
    [menuItems]
  );

  const spotlightDish = useMemo(
    () =>
      menuItems.find((m) => m.name.toLowerCase().includes('rayalaseema')) ||
      menuItems.find((m) => m.spicy >= 2) ||
      menuItems[0],
    [menuItems]
  );

  const satvikItems = useMemo(
    () => menuItems.filter((m) => m.isJainAvailable),
    [menuItems]
  );

  const pantryItems = useMemo(() => {
    const preferred = menuItems.filter(
      (m) =>
        m.course === 'box' ||
        m.name.toLowerCase().includes('kaapi') ||
        m.name.toLowerCase().includes('ghee') ||
        m.name.toLowerCase().includes('rasmalai')
    );
    return preferred.length >= 4 ? preferred : menuItems.slice(0, 4);
  }, [menuItems]);

  const categories = useMemo(() => {
    const map = new Map<string, { name: string; count: number; image: string; vegCount: number }>();
    for (const item of menuItems) {
      const prev = map.get(item.category);
      if (prev) {
        prev.count += 1;
        if (item.isVeg) prev.vegCount += 1;
      } else {
        map.set(item.category, {
          name: item.category,
          count: 1,
          image: item.image,
          vegCount: item.isVeg ? 1 : 0,
        });
      }
    }
    return Array.from(map.values());
  }, [menuItems]);

  // Search results dropdown on main menu section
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

  // Dishes inside active category scene sheet
  const sheetDishes = useMemo(() => {
    if (!activeCategorySheet) return [];
    let list =
      activeCategorySheet === '__ALL__'
        ? menuItems
        : activeCategorySheet === '__SATVIK__'
        ? satvikItems
        : menuItems.filter((m) => m.category === activeCategorySheet);
    if (vegOnly) list = list.filter((m) => m.isVeg);
    if (jainOnly) list = list.filter((m) => m.isJainAvailable);
    return list;
  }, [activeCategorySheet, menuItems, satvikItems, vegOnly, jainOnly]);

  const handleQuickAdd = (item: MenuItemDTO) => {
    if (!item.available) return;
    if (item.variants.length > 1 || item.addons.length > 0) {
      setCustomizingItem(item);
      return;
    }
    addItem({ item, quantity: 1 });
    setChefMessage(`Wonderful choice! ${item.name} is freshly queued for your bag.`);
    toast({
      title: 'Added to G7 bag',
      description: `${item.name} · ${formatINR(item.price)}`,
    });
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChefMood = (mood: 'satvik' | 'spicy' | 'sweet') => {
    if (mood === 'satvik') {
      setJainOnly(true);
      setVegOnly(true);
      setActiveCategorySheet('__SATVIK__');
      setChefMessage('Our Satvik & Jain kitchen prepares pure onion-free, garlic-free plates.');
    } else if (mood === 'spicy') {
      if (spotlightDish) {
        jumpTo('spotlight');
        setChefMessage(`Try ${spotlightDish.name} — authentic Guntur chilli warmth!`);
      }
    } else {
      setVegOnly(false);
      setJainOnly(false);
      setActiveCategorySheet('Desserts');
      setChefMessage('Save room for Saffron Rose Rasmalai Tres Leches!');
    }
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
      {/* 0. Optional Gold Jharokha Arch Intro Curtain (once per session) */}
      <G7RestaurantIntro />

      {/* 1. Sticky Frosted Restaurant Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#ebe6dc]">
        {/* Tiny Live Status Top Bar */}
        <div className="bg-[#173212] text-[#f3dc9f] text-[11px] px-4 py-1.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
            Open Now · Lotus Kitchen 24/7 · Merlapaka Toll Plaza
          </span>
          <a
            href="tel:+919491708080"
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3" />
            +91 94917 08080
          </a>
        </div>

        {/* Main Header Bar */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#6d6a62] hover:text-[#173212] pr-2 border-r border-[#ebe6dc]"
              title="Back to G7 Hotels"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Hotels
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
                  Every Plate From Home
                </p>
              </div>
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#1f1e1a]/80">
            <button type="button" onClick={() => jumpTo('specials')} className="hover:text-[#173212] cursor-pointer">
              Specials
            </button>
            <button type="button" onClick={() => jumpTo('menu')} className="hover:text-[#173212] cursor-pointer">
              Menu
            </button>
            <button type="button" onClick={() => jumpTo('map')} className="hover:text-[#173212] cursor-pointer">
              Spice Map
            </button>
            <button type="button" onClick={() => jumpTo('banquet')} className="hover:text-[#173212] cursor-pointer">
              Banquet
            </button>
            <button type="button" onClick={() => jumpTo('visit')} className="hover:text-[#173212] cursor-pointer">
              Visit
            </button>
            <Link href="/order" className="text-[#96681f] font-semibold hover:underline">
              Full Order View
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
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
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <div className="h-[2.5px] w-full bg-[#ebe6dc]/50">
          <div
            className="h-full bg-gradient-to-r from-[#173212] via-[#bf8d30] to-[#f5c518] transition-[width] duration-75"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>

      {/* 2. Turmeric Yellow Overhead Dining Table Hero */}
      <HeroTable
        menuItems={menuItems}
        onSelectDish={(item) => setCustomizingItem(item)}
        onJumpToMenu={() => jumpTo('menu')}
        onOpenBag={() => setCartOpen(true)}
        cartCount={cartCount}
      />

      {/* Active / Recent Live Order Banner */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 pt-6 empty:hidden">
        <ActiveOrderBanner />
      </div>

      {/* 3. Today's Specials Rail */}
      <section
        id="specials"
        className="py-16 sm:py-24 px-5 sm:px-10 lg:px-16 bg-white"
      >
        <div className="max-w-[1320px] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-1.5">
                Fresh From The Tawa, Today
              </p>
              <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
                Chef’s Specials
              </h2>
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

          {loading ? (
            <div className="flex gap-5 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="min-w-[270px] h-[340px] rounded-[24px] bg-[#f6f2ea] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="flex gap-5 overflow-x-auto no-scrollbar pb-3 -mx-5 px-5 sm:mx-0 sm:px-0">
              {specials.map((dish) => (
                <motion.div
                  key={dish.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setCustomizingItem(dish)}
                  className="min-w-[265px] max-w-[265px] sm:min-w-[285px] sm:max-w-[285px] bg-white rounded-[24px] border border-[#ebe6dc] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col cursor-pointer shrink-0 group"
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
                          handleQuickAdd(dish);
                        }}
                        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full border border-[#173212]/25 hover:bg-[#173212] hover:text-[#f5c518] text-xs font-semibold text-[#173212] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Moody Dark Forest Spotlight Dish + Heat Meter */}
      <SpotlightSection
        dish={spotlightDish}
        onOpenDish={(dish) => setCustomizingItem(dish)}
      />

      {/* 5. Menu Section: Search + Satvik Band + Photo Category Tiles */}
      <section
        id="menu"
        className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white"
      >
        <div className="max-w-[1320px] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-1.5">
                {menuItems.length} Signature Plates Across 3 Kitchens
              </p>
              <h2 className="gr-serif text-4xl sm:text-6xl text-[#173212] font-medium leading-[1.02]">
                Your taste buds{' '}
                <span className="italic text-[#96681f]">will travel.</span>
              </h2>
            </div>

            {/* Smart Live Search */}
            <div className="relative w-full lg:w-[390px]">
              <Search className="w-4 h-4 text-[#6d6a62] absolute left-4 top-1/2 -translate-y-1/2" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dosa, biryani, lamb, Satvik..."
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

          {/* Satvik / Veg Highlight Band */}
          <div className="rounded-[26px] bg-gradient-to-r from-[#eef6e8] via-[#f4f8ef] to-[#eef6e8] border border-[#cfe3c6] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1f8a4c] text-white flex items-center justify-center shrink-0">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <p className="gr-serif text-2xl text-[#173212] font-semibold leading-tight">
                  {satvikItems.length} Dedicated Satvik &amp; Jain Dishes
                </p>
                <p className="text-xs sm:text-sm text-[#4b4840]">
                  Strictly prepared without onion or garlic — ideal for Tirupati &amp; Srikalahasti temple visits.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setVegOnly(true);
                setJainOnly(true);
                setActiveCategorySheet('__SATVIK__');
              }}
              className="px-6 py-2.5 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
            >
              View Satvik Menu →
            </button>
          </div>

          {/* Photo Category Tiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <motion.button
                key={cat.name}
                type="button"
                whileHover={{ y: -4 }}
                onClick={() => {
                  setVegOnly(false);
                  setJainOnly(false);
                  setActiveCategorySheet(cat.name);
                  setChefMessage(`Exploring ${cat.name} — tap any plate to customize spice, portion & Jain prep.`);
                }}
                className="group relative h-[240px] rounded-[26px] overflow-hidden text-left shadow-md hover:shadow-2xl transition-all cursor-pointer border border-[#ebe6dc]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0f170e]/75 via-[#0f170e]/20 to-[#0f170e]/70" />
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <h3 className="gr-serif text-2xl text-white font-medium leading-tight">
                    {cat.name}
                  </h3>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/95 text-[#173212] text-[11px] font-semibold shadow">
                    {cat.count} dish{cat.count > 1 ? 'es' : ''}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#f5c518] text-[#173212] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Spice Map of India (#1d3a1f Forest Green) */}
      <SpiceMapSection
        onExploreDishQuery={(query) => {
          setSearchQuery(query);
          jumpTo('menu');
        }}
      />

      {/* 7. Culinary Journey Carousel */}
      <JourneyCarousel />

      {/* 8. Artisan Pantry & Ghee Shop with Fluttering Bees */}
      <PantryShopSection
        pantryItems={pantryItems}
        onSelectDish={(item) => setCustomizingItem(item)}
      />

      {/* 9. Banquet & Décor Showcase */}
      <BanquetSection />

      {/* 10. Ways to Order */}
      <WaysToOrderSection
        onSelectMode={handleFulfillmentShortcut}
        onOpenQr={() => setQrModalOpen(true)}
      />

      {/* 11 & 12. Trivia, Heritage Story, Reviews & Newsletter */}
      <TriviaAndStorySection />

      {/* 13. Visit Us + Scroll-Safe Google Map */}
      <VisitMapSection />

      {/* 14. Giant Wordmark Obsidian Footer */}
      <RestaurantWordmarkFooter />

      {/* Mobile Bottom App Tab Bar */}
      <nav
        aria-label="G7 Restaurant Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#ebe6dc] grid grid-cols-5 h-16 px-2"
      >
        <button
          type="button"
          onClick={() => jumpTo('top')}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]"
        >
          <Home className="w-4 h-4" />
          Home
        </button>
        <button
          type="button"
          onClick={() => jumpTo('menu')}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]"
        >
          <UtensilsCrossed className="w-4 h-4" />
          Menu
        </button>
        <button
          type="button"
          onClick={() => jumpTo('map')}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]"
        >
          <Compass className="w-4 h-4" />
          Spices
        </button>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]"
        >
          <ShoppingBag className="w-4 h-4" />
          Bag
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-4 min-w-[16px] h-4 px-1 rounded-full bg-[#f5c518] text-[#173212] text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <a
          href="tel:+919491708080"
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#173212]"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
      </nav>

      {/* Ask Chef Raghavan Peeking Mascot */}
      <ChefHostMascot message={chefMessage} onPickSuggestion={handleChefMood} />

      {/* Category Menu Scene Drawer */}
      <Sheet
        open={Boolean(activeCategorySheet)}
        onOpenChange={(open) => !open && setActiveCategorySheet(null)}
      >
        <SheetContent
          side="right"
          className="w-full sm:max-w-[520px] p-0 flex flex-col bg-[#faf8f4] border-l border-[#ebe6dc]"
        >
          <SheetHeader className="px-6 py-5 bg-[#173212] text-[#f6f2ea] text-left shrink-0">
            <SheetTitle className="gr-serif text-3xl text-white font-medium flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#f5c518]" />
              {activeCategorySheet === '__ALL__'
                ? 'All G7 Dishes'
                : activeCategorySheet === '__SATVIK__'
                ? 'Satvik & Jain Menu'
                : activeCategorySheet}
            </SheetTitle>
            <SheetDescription className="text-xs text-[#f3dc9f]">
              {sheetDishes.length} plate{sheetDishes.length === 1 ? '' : 's'} ready to customize &amp; order
            </SheetDescription>

            {/* Quick Inline Dietary Filters */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <label className="inline-flex items-center gap-2 text-xs text-white cursor-pointer">
                <Switch
                  checked={vegOnly}
                  onCheckedChange={setVegOnly}
                  className="scale-75 data-[state=checked]:bg-[#4ade80]"
                />
                Pure Veg
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-white cursor-pointer">
                <Switch
                  checked={jainOnly}
                  onCheckedChange={setJainOnly}
                  className="scale-75 data-[state=checked]:bg-[#f5c518]"
                />
                Satvik / Jain
              </label>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {sheetDishes.length === 0 ? (
              <div className="text-center py-16 text-sm text-[#6d6a62]">
                No dishes match those dietary toggles in this category.
              </div>
            ) : (
              sheetDishes.map((dish) => (
                <div
                  key={dish.id}
                  onClick={() => dish.available && setCustomizingItem(dish)}
                  className={cn(
                    'bg-white rounded-2xl border border-[#ebe6dc] p-3.5 flex gap-3.5 hover:border-[#bf8d30] transition-colors cursor-pointer shadow-sm',
                    !dish.available && 'opacity-60'
                  )}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-24 h-24 rounded-xl object-cover shrink-0 bg-[#f6f2ea]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap mb-1">
                      <FssaiMark isVeg={dish.isVeg} isEgg={dish.isEgg} size="xs" />
                      {dish.isJainAvailable && <JainChip compact />}
                      <SpiceMeter level={dish.spicy} />
                    </div>
                    <h4 className="gr-serif text-xl font-semibold text-[#173212] leading-tight">
                      {dish.name}
                    </h4>
                    <p className="text-xs text-[#6d6a62] line-clamp-2 mt-0.5">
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
                          handleQuickAdd(dish);
                        }}
                        className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#f5c518] text-[#173212] text-xs font-bold hover:bg-[#ffe375] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Built-in Table QR Binder */}
      <TableQrModal
        open={qrModalOpen}
        onOpenChange={setQrModalOpen}
        onBindTable={(tableCode) => {
          setFulfillmentType('DINE_IN');
          setTableNumber(tableCode);
          setActiveCategorySheet('__ALL__');
          setChefMessage(`Table ${tableCode} linked! Browse and send dishes directly to your server.`);
          toast({
            title: `Table ${tableCode} linked!`,
            description: 'Your bag is now set to Dine-In table ordering.',
          });
        }}
      />

      {/* Reused Live Order Modals */}
      <DishCustomizeModal
        item={customizingItem}
        open={Boolean(customizingItem)}
        onOpenChange={(open) => !open && setCustomizingItem(null)}
      />
      <CartDrawer
        upsellItems={menuItems}
        onProceedToCheckout={() => setCheckoutOpen(true)}
      />
      <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </div>
  );
}
