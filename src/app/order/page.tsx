'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChefHat,
  Clock,
  Leaf,
  Search,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/input';
import { FulfillmentSelector } from '@/components/ordering/FulfillmentSelector';
import { DishCard, FeaturedDishCard } from '@/components/ordering/DishCard';
import { DishCustomizeModal } from '@/components/ordering/DishCustomizeModal';
import { CartDrawer } from '@/components/ordering/CartDrawer';
import { FloatingCartBar } from '@/components/ordering/FloatingCartBar';
import { CheckoutModal } from '@/components/ordering/CheckoutModal';
import { CravingMoodRail, type MoodTile } from '@/components/ordering/CravingMoodRail';
import { ActiveOrderBanner } from '@/components/ordering/ActiveOrderBanner';
import type {
  FulfillmentType,
  MenuItemDTO,
  RestaurantDTO,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { toast } from '@/hooks/use-toast';

function OrderOnlineContent() {
  const searchParams = useSearchParams();
  const { setFulfillmentType, setRoomNumber, setTableNumber } = useFoodCartStore();

  const [restaurants, setRestaurants] = useState<RestaurantDTO[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItemDTO[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [jainOnly, setJainOnly] = useState(false);
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [activeMoodId, setActiveMoodId] = useState<string | null>(null);

  const [customizingItem, setCustomizingItem] = useState<MenuItemDTO | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Sync deep-link query params (QR codes, dining links, etc.)
  useEffect(() => {
    const modeParam = searchParams.get('mode')?.toUpperCase();
    const validModes: Record<string, FulfillmentType> = {
      ROOM: 'IN_ROOM',
      IN_ROOM: 'IN_ROOM',
      PICKUP: 'PICKUP',
      TAKEAWAY: 'PICKUP',
      DELIVERY: 'DELIVERY',
      DINE_IN: 'DINE_IN',
      TABLE: 'DINE_IN',
    };
    if (modeParam && validModes[modeParam]) {
      setFulfillmentType(validModes[modeParam]);
    }
    const roomParam = searchParams.get('room');
    if (roomParam) setRoomNumber(roomParam);
    const tableParam = searchParams.get('table');
    if (tableParam) setTableNumber(tableParam);
    const restParam = searchParams.get('restaurant');
    if (restParam) setSelectedRestaurantId(restParam);
    const dietParam = searchParams.get('diet');
    if (dietParam === 'veg') setVegOnly(true);
    if (dietParam === 'jain') setJainOnly(true);
    const qParam = searchParams.get('q');
    if (qParam) setSearchQuery(qParam);
  }, [searchParams, setFulfillmentType, setRoomNumber, setTableNumber]);

  // Load real data from SQLite APIs
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [restRes, menuRes] = await Promise.all([
          fetch('/api/restaurants?includeMenu=false'),
          fetch('/api/menu?includeUnavailable=true'),
        ]);
        const restJson = await restRes.json();
        const menuJson = await menuRes.json();
        if (restJson.success) setRestaurants(restJson.data);
        if (menuJson.success) setMenuItems(menuJson.data);
      } catch (err) {
        console.error('Failed to load dining data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const featuredItems = useMemo(
    () => menuItems.filter((i) => i.featured && i.available).slice(0, 8),
    [menuItems]
  );

  // Categories scoped to active restaurant
  const categories = useMemo(() => {
    const scoped =
      selectedRestaurantId === 'all'
        ? menuItems
        : menuItems.filter((i) => i.restaurantId === selectedRestaurantId);
    return Array.from(new Set(scoped.map((i) => i.category)));
  }, [menuItems, selectedRestaurantId]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (
        selectedRestaurantId !== 'all' &&
        item.restaurantId !== selectedRestaurantId
      ) {
        return false;
      }
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (vegOnly && !item.isVeg) return false;
      if (jainOnly && !item.isJainAvailable) return false;
      if (
        glutenFreeOnly &&
        !item.dietary.some((d) => d.toLowerCase().includes('gluten-free'))
      ) {
        return false;
      }
      if (
        bestsellerOnly &&
        !item.tags.some((t) =>
          ['bestseller', 'signature', "chef's pick", 'chef’s pick'].includes(
            t.toLowerCase()
          )
        )
      ) {
        return false;
      }
      if (q) {
        const hit =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.restaurantName.toLowerCase().includes(q) ||
          item.dietary.some((d) => d.toLowerCase().includes(q)) ||
          item.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [
    menuItems,
    selectedRestaurantId,
    selectedCategory,
    vegOnly,
    jainOnly,
    glutenFreeOnly,
    bestsellerOnly,
    searchQuery,
  ]);

  // Group filtered dishes by category for editorial presentation
  const groupedSections = useMemo(() => {
    const map = new Map<string, MenuItemDTO[]>();
    for (const item of filteredItems) {
      const list = map.get(item.category) || [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  const activeFilterCount =
    (vegOnly ? 1 : 0) +
    (jainOnly ? 1 : 0) +
    (glutenFreeOnly ? 1 : 0) +
    (bestsellerOnly ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    (selectedCategory !== 'all' ? 1 : 0);

  const resetFilters = () => {
    setVegOnly(false);
    setJainOnly(false);
    setGlutenFreeOnly(false);
    setBestsellerOnly(false);
    setSearchQuery('');
    setSelectedCategory('all');
    setActiveMoodId(null);
  };

  const handleSelectMood = (tile: MoodTile) => {
    if (activeMoodId === tile.id) {
      resetFilters();
      return;
    }
    setActiveMoodId(tile.id);
    setSelectedRestaurantId('all');
    setSelectedCategory(tile.action.category || 'all');
    setVegOnly(Boolean(tile.action.vegOnly));
    setJainOnly(Boolean(tile.action.jainOnly));
    setBestsellerOnly(Boolean(tile.action.bestsellerOnly));
    setGlutenFreeOnly(false);
    setSearchQuery(tile.action.search || '');
    const menuEl = document.getElementById('g7-menu-browser');
    if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const menuJsonLd = useMemo(() => {
    if (restaurants.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'FoodEstablishment',
      name: 'G7 Hotels Dining & Culinary',
      url: 'https://www.g7hotels.in/order',
      telephone: '+919491708080',
      servesCuisine: ['Indian', 'Rayalaseema', 'South Indian', 'Mughlai', 'Continental', 'Satvik'],
      priceRange: '₹₹–₹₹₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Merlapaka Toll Plaza, Yerpedu',
        addressLocality: 'Srikalahasti',
        addressRegion: 'Andhra Pradesh',
        postalCode: '517619',
        addressCountry: 'IN',
      },
      hasMenu: {
        '@type': 'Menu',
        name: 'G7 Hotels Online Ordering Menu',
        hasMenuItem: menuItems.slice(0, 15).map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          offers: {
            '@type': 'Offer',
            price: item.price,
            priceCurrency: 'INR',
          },
        })),
      },
    };
  }, [restaurants, menuItems]);

  return (
    <div className="min-h-screen flex flex-col bg-g7-ivory">
      <Header />
      {menuJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
        />
      )}

      {/* Editorial Hero */}
      <section className="relative pt-32 pb-24 sm:pt-36 sm:pb-28 overflow-hidden bg-g7-charcoal text-g7-ivory">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80"
          alt="G7 Hotels fine dining table"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-g7-charcoal via-g7-charcoal/70 to-g7-charcoal/80" />

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-g7-gold/15 border border-g7-gold/40 text-g7-gold text-xs uppercase tracking-[0.2em] font-semibold mb-5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              100% Pure Veg · Direct Ordering
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="font-serif text-4xl sm:text-6xl font-light leading-[1.08] text-white mb-4"
            >
              Fine Dining, Delivered{' '}
              <span className="italic text-g7-gold">With Grace</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-g7-ivory/80 max-w-2xl leading-relaxed mb-6"
            >
              Order 121 freshly cooked 100% Pure Veg dishes — morning tiffins, crispy starters, royal paneer curries, dum biryanis, fresh juices &amp; eggless ice creams — zero aggregator markups.
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-g7-ivory/80"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-g7-gold" />
                Tamper-Sealed Luxury Packaging
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-400" />
                Dedicated Satvik &amp; Jain Prep
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-g7-gold" />
                Earn 5 G7 Rewards / ₹100
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overlapping Fulfillment Mode Bar */}
      <div className="container mx-auto px-4 -mt-12 relative z-20 mb-10">
        <FulfillmentSelector />
      </div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 pb-28 space-y-12">
        {/* Live Active / Recent Order Banner */}
        <ActiveOrderBanner />

        {/* Promo Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { code: 'DIRECT10', title: '10% Off Direct', desc: 'Orders above ₹999 · Max ₹500' },
            { code: 'FIRSTFEAST', title: 'Flat ₹150 Off', desc: 'First online order above ₹799' },
            { code: 'G7ROYAL', title: '15% Off Feasts', desc: 'Family & celebration orders above ₹1,999' },
          ].map((p) => (
            <div
              key={p.code}
              className="bg-white border border-g7-gold/25 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-sm"
            >
              <div>
                <p className="font-serif text-lg text-g7-charcoal leading-tight">
                  {p.title}
                </p>
                <p className="text-xs text-g7-charcoal/60">{p.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  useFoodCartStore.getState().setPromoCode(p.code);
                  useFoodCartStore.getState().setCartOpen(true);
                  toast({
                    title: `Promo ${p.code} applied`,
                    description: p.desc,
                  });
                }}
                className="px-3 py-1.5 rounded-lg bg-g7-ivory hover:bg-g7-gold hover:text-g7-charcoal border border-dashed border-g7-gold text-[11px] font-bold tracking-wider text-g7-charcoal shrink-0 transition-colors cursor-pointer"
                title={`Click to apply ${p.code}`}
              >
                {p.code}
              </button>
            </div>
          ))}
        </div>

        {/* Explore by Mood & Craving */}
        <CravingMoodRail activeMoodId={activeMoodId} onSelectMood={handleSelectMood} />

        {/* Kitchen / Outlet Selector */}
        {restaurants.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-g7-gold-dark font-semibold mb-1">
                  Choose Your Kitchen
                </p>
                <h2 className="font-serif text-3xl text-g7-charcoal font-light">
                  Multi-Kitchen Single Bag
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {/* All Kitchens Card */}
              <button
                type="button"
                onClick={() => {
                  setSelectedRestaurantId('all');
                  setSelectedCategory('all');
                }}
                className={cn(
                  'text-left p-4 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer',
                  selectedRestaurantId === 'all'
                    ? 'bg-g7-charcoal text-g7-ivory border-g7-gold shadow-lg'
                    : 'bg-white text-g7-charcoal border-g7-ivory-dark hover:border-g7-gold/60'
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center',
                      selectedRestaurantId === 'all'
                        ? 'bg-g7-gold/20 text-g7-gold'
                        : 'bg-g7-ivory text-g7-charcoal'
                    )}
                  >
                    <UtensilsCrossed className="w-5 h-5" />
                  </div>
                  <span
                    className={cn(
                      'text-xs font-semibold px-2.5 py-0.5 rounded-full',
                      selectedRestaurantId === 'all'
                        ? 'bg-g7-gold text-g7-charcoal'
                        : 'bg-g7-ivory text-g7-charcoal/70'
                    )}
                  >
                    {menuItems.length} dishes
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-xl leading-tight">All G7 Kitchens</h3>
                  <p
                    className={cn(
                      'text-xs mt-1',
                      selectedRestaurantId === 'all'
                        ? 'text-g7-ivory/70'
                        : 'text-g7-charcoal/60'
                    )}
                  >
                    Mix dishes freely across all outlets in one order
                  </p>
                </div>
              </button>

              {restaurants.map((r) => {
                const active = selectedRestaurantId === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setSelectedRestaurantId(r.id);
                      setSelectedCategory('all');
                    }}
                    className={cn(
                      'text-left rounded-2xl border overflow-hidden transition-all cursor-pointer group flex flex-col',
                      active
                        ? 'bg-g7-charcoal text-g7-ivory border-g7-gold shadow-lg'
                        : 'bg-white text-g7-charcoal border-g7-ivory-dark hover:border-g7-gold/60'
                    )}
                  >
                    <div className="relative h-20 w-full overflow-hidden">
                      <img
                        src={r.images[0]}
                        alt={r.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                      <span className="absolute bottom-2 left-3 text-[10px] font-semibold text-white/95 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-g7-gold" />
                        {r.isOpen24x7 ? 'Open 24/7' : r.todayHoursLabel}
                      </span>
                    </div>
                    <div className="p-3.5 flex-1">
                      <h3 className="font-serif text-lg leading-tight mb-0.5">
                        {r.name}
                      </h3>
                      <p
                        className={cn(
                          'text-[11px] line-clamp-1',
                          active ? 'text-g7-ivory/70' : 'text-g7-charcoal/60'
                        )}
                      >
                        {r.cuisine.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Chef's Signature Spotlight Carousel */}
        {featuredItems.length > 0 && selectedRestaurantId === 'all' && !searchQuery && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-g7-gold-dark" />
              <h2 className="font-serif text-3xl text-g7-charcoal font-light">
                Chef’s Signature Spotlight
              </h2>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3 -mx-4 px-4 snap-x">
              {featuredItems.map((item) => (
                <div key={item.id} className="snap-start">
                  <FeaturedDishCard
                    item={item}
                    onCustomize={setCustomizingItem}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Sticky Filter & Category Rail */}
        <section id="g7-menu-browser" className="sticky top-[72px] z-30 scroll-mt-20 bg-g7-ivory/95 backdrop-blur-md py-3 -mx-4 px-4 border-y border-g7-gold/20 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-g7-charcoal/45" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dosa, paneer, thali, biryani, coffee..."
                className="pl-10 pr-9 h-10 rounded-full bg-white border-g7-gold/30 focus-visible:ring-g7-gold text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-g7-charcoal/40 hover:text-g7-charcoal cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Dietary Toggles */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {/* 100% Pure Veg Certification Pill */}
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-700/30 shrink-0 shadow-sm">
                <span className="w-3.5 h-3.5 rounded-[3px] border-[1.5px] border-emerald-700 bg-white inline-flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
                </span>
                <span className="text-xs font-semibold text-emerald-900 whitespace-nowrap">
                  100% Pure Veg
                </span>
              </span>

              <button
                type="button"
                onClick={() => setJainOnly((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0',
                  jainOnly
                    ? 'bg-g7-emerald text-white border-g7-emerald shadow-sm'
                    : 'bg-white text-g7-charcoal border-g7-ivory-dark hover:border-g7-emerald/50'
                )}
              >
                <Leaf className="w-3.5 h-3.5" />
                Satvik / Jain
              </button>

              <button
                type="button"
                onClick={() => setBestsellerOnly((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0',
                  bestsellerOnly
                    ? 'bg-g7-charcoal text-g7-gold border-g7-gold shadow-sm'
                    : 'bg-white text-g7-charcoal border-g7-ivory-dark hover:border-g7-gold/60'
                )}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Bestsellers
              </button>

              <button
                type="button"
                onClick={() => setGlutenFreeOnly((v) => !v)}
                className={cn(
                  'px-3.5 py-2 rounded-full border text-xs font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0',
                  glutenFreeOnly
                    ? 'bg-g7-charcoal text-g7-gold border-g7-gold shadow-sm'
                    : 'bg-white text-g7-charcoal border-g7-ivory-dark hover:border-g7-gold/60'
                )}
              >
                Gluten-Free
              </button>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-g7-gold-dark hover:underline whitespace-nowrap px-2 cursor-pointer"
                >
                  Reset ({activeFilterCount})
                </button>
              )}
            </div>
          </div>

          {/* Category Pill Rail */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border',
                selectedCategory === 'all'
                  ? 'bg-g7-gold text-g7-charcoal border-g7-gold font-semibold'
                  : 'bg-white/70 text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
              )}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border',
                  selectedCategory === cat
                    ? 'bg-g7-gold text-g7-charcoal border-g7-gold font-semibold'
                    : 'bg-white/70 text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Dish Listing */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-[380px] rounded-2xl bg-white border border-g7-ivory-dark animate-pulse"
              />
            ))}
          </div>
        ) : groupedSections.length === 0 ? (
          <div className="bg-white rounded-3xl border border-g7-gold/25 py-16 px-6 text-center shadow-sm">
            <UtensilsCrossed className="w-12 h-12 text-g7-gold/50 mx-auto mb-3" />
            <h3 className="font-serif text-3xl text-g7-charcoal mb-2">
              No dishes match your filters
            </h3>
            <p className="text-sm text-g7-charcoal/65 mb-6 max-w-md mx-auto">
              Try relaxing your dietary filter or searching a different keyword.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-g7-charcoal text-g7-gold text-sm font-semibold cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedSections.map(([categoryName, categoryItems]) => (
              <section key={categoryName} className="space-y-5">
                <div className="flex items-end justify-between border-b border-g7-gold/25 pb-2.5">
                  <div>
                    <h2 className="font-serif text-3xl text-g7-charcoal font-light">
                      {categoryName}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-g7-charcoal/55">
                    {categoryItems.length}{' '}
                    {categoryItems.length === 1 ? 'dish' : 'dishes'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {categoryItems.map((item) => (
                      <DishCard
                        key={item.id}
                        item={item}
                        showKitchenLabel={selectedRestaurantId === 'all'}
                        onCustomize={setCustomizingItem}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Interactive Modals & Drawers */}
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
      <FloatingCartBar />
    </div>
  );
}

export default function OrderOnlinePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-g7-ivory flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-g7-gold border-t-transparent animate-spin" />
        </div>
      }
    >
      <OrderOnlineContent />
    </Suspense>
  );
}
