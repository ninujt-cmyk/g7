'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BedDouble,
  Clock,
  Leaf,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/common/HeroSection';
import { RestaurantCard } from '@/components/dining/RestaurantCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { RestaurantDTO } from '@/lib/food-ordering';
import { cn } from '@/lib/utils';

export default function DiningPage() {
  const [restaurants, setRestaurants] = useState<RestaurantDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('all');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const loadRestaurants = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/restaurants?includeMenu=false');
        const json = await res.json();
        if (json.success) {
          setRestaurants(json.data);
        }
      } catch (err) {
        console.error('Error fetching restaurants:', err);
      } finally {
        setLoading(false);
      }
    };
    loadRestaurants();
  }, []);

  const allCuisines = useMemo(() => {
    const set = new Set<string>();
    restaurants.forEach((r) => r.cuisine.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [restaurants]);

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = restaurants.filter((r) => {
      if (
        selectedCuisine !== 'all' &&
        !r.cuisine.some((c) => c.toLowerCase() === selectedCuisine.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const hit =
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.cuisine.some((c) => c.toLowerCase().includes(q)) ||
          r.mealTypes.some((m) => m.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    const priceWeight = (sym: string) => sym.length;
    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-low')
        return priceWeight(a.priceRangeSymbol) - priceWeight(b.priceRangeSymbol);
      if (sortBy === 'price-high')
        return priceWeight(b.priceRangeSymbol) - priceWeight(a.priceRangeSymbol);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured);
    });
  }, [restaurants, searchQuery, selectedCuisine, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-g7-ivory">
      <Header />

      <PageHero
        title="Dining & Restaurants"
        subtitle="Exquisite Culinary Experiences"
        backgroundImage="/images/dining/fine-dining.jpg"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Dining' },
        ]}
      />

      <main className="flex-1 container mx-auto px-4 py-12 space-y-12">
        {/* Signature Online Food Ordering Banner */}
        <section className="rounded-3xl bg-g7-charcoal text-g7-ivory border border-g7-gold/40 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-g7-gold/15 blur-3xl pointer-events-none" />
          <div className="relative grid lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-g7-gold/20 border border-g7-gold/40 text-g7-gold text-xs font-semibold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" />
                Order Direct · Zero Markups
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-white leading-tight">
                G7 Signature Dining,{' '}
                <span className="italic text-g7-gold">Ordered Online</span>
              </h2>
              <p className="text-sm sm:text-base text-g7-ivory/80 max-w-xl leading-relaxed">
                From white-glove In-Room Dining to express highway pickup at Merlapaka Toll Plaza and Satvik/Jain pilgrim thalis — mix dishes from all 3 kitchens in a single bag.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href="/order?mode=room"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-g7-gold hover:text-g7-charcoal text-xs font-medium border border-white/20 transition-colors"
                >
                  <BedDouble className="w-3.5 h-3.5" />
                  In-Room Dining
                </Link>
                <Link
                  href="/order?mode=pickup"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-g7-gold hover:text-g7-charcoal text-xs font-medium border border-white/20 transition-colors"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Express Pickup
                </Link>
                <Link
                  href="/order?mode=delivery"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-g7-gold hover:text-g7-charcoal text-xs font-medium border border-white/20 transition-colors"
                >
                  <Truck className="w-3.5 h-3.5" />
                  Local Delivery
                </Link>
                <Link
                  href="/order?diet=jain"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-g7-emerald/80 hover:bg-g7-emerald text-xs font-medium border border-emerald-400/30 transition-colors"
                >
                  <Leaf className="w-3.5 h-3.5" />
                  Satvik &amp; Jain
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col sm:flex-row lg:flex-col gap-3 items-stretch lg:items-end justify-center">
              <Button
                asChild
                className="h-13 px-8 rounded-full bg-g7-gold text-g7-charcoal hover:bg-g7-gold-light font-semibold text-base shadow-xl"
              >
                <Link href="/order">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Order Food Online
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 px-7 rounded-full border-g7-gold/60 text-g7-gold hover:bg-g7-gold hover:text-g7-charcoal font-medium"
              >
                <Link href="/g7-restaurant">
                  Explore G7 Restaurant
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-xs text-g7-ivory/65 text-center lg:text-right">
                Use code <strong className="text-g7-gold">DIRECT10</strong> for 10% off orders above ₹999
              </p>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-g7-charcoal/45" />
              <Input
                placeholder="Search restaurants, cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-full bg-white border-g7-gold/30"
              />
            </div>

            <div className="flex items-center gap-3">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] bg-white border-g7-gold/30 rounded-full">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Cuisine Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCuisine('all')}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                selectedCuisine === 'all'
                  ? 'bg-g7-charcoal text-g7-gold border-g7-gold'
                  : 'bg-white text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
              )}
            >
              All Cuisines
            </button>
            {allCuisines.map((cuisine) => (
              <button
                key={cuisine}
                type="button"
                onClick={() => setSelectedCuisine(cuisine)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                  selectedCuisine === cuisine
                    ? 'bg-g7-charcoal text-g7-gold border-g7-gold'
                    : 'bg-white text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
                )}
              >
                {cuisine}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl h-96 animate-pulse border border-g7-ivory-dark"
                />
              ))}
            </div>
          ) : filteredRestaurants.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-g7-gold/25">
              <UtensilsCrossed className="h-12 w-12 mx-auto text-g7-gold/40 mb-4" />
              <h3 className="font-serif text-2xl text-g7-charcoal mb-2">
                No restaurants found
              </h3>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCuisine('all');
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} {...restaurant} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
