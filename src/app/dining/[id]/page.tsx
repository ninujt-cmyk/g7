'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Award,
  Calendar,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Mail,
  Phone,
  Plus,
  ShoppingBag,
  Star,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FssaiMark, JainChip, SpiceMeter } from '@/components/ordering/DietaryBadge';
import { DishCustomizeModal } from '@/components/ordering/DishCustomizeModal';
import { CartDrawer } from '@/components/ordering/CartDrawer';
import { FloatingCartBar } from '@/components/ordering/FloatingCartBar';
import { CheckoutModal } from '@/components/ordering/CheckoutModal';
import {
  formatINR,
  type MenuItemDTO,
  type RestaurantDTO,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';

export default function RestaurantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const restaurantId = params.id as string;

  const [restaurant, setRestaurant] = useState<RestaurantDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const [customizingItem, setCustomizingItem] = useState<MenuItemDTO | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const addItem = useFoodCartStore((s) => s.addItem);

  useEffect(() => {
    const fetchRestaurant = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/restaurants/${restaurantId}`);
        const json = await res.json();
        if (res.ok && json.success) {
          setRestaurant(json.data);
        } else {
          setRestaurant(null);
        }
      } catch (error) {
        console.error('Error fetching restaurant:', error);
        setRestaurant(null);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurant();
  }, [restaurantId]);

  const menuItems = restaurant?.menuItems || [];

  const groupedMenu = useMemo(() => {
    const map = new Map<string, MenuItemDTO[]>();
    for (const item of menuItems) {
      const list = map.get(item.category) || [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [menuItems]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-g7-ivory">
        <Header />
        <main className="flex-1 flex items-center justify-center pt-28">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-g7-gold mx-auto mb-4" />
            <p className="text-g7-charcoal/60">Loading restaurant details...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col bg-g7-ivory">
        <Header />
        <main className="flex-1 flex items-center justify-center pt-28">
          <div className="text-center">
            <UtensilsCrossed className="h-16 w-16 mx-auto text-g7-gold/30 mb-4" />
            <h2 className="font-serif text-2xl text-g7-charcoal mb-2">
              Restaurant Not Found
            </h2>
            <Button onClick={() => router.push('/dining')} variant="outline">
              Back to Dining
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-g7-ivory">
      <Header />

      {/* Breadcrumb */}
      <nav className="bg-white border-b border-g7-gold/20 pt-28">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-g7-charcoal/60 hover:text-g7-gold-dark">
              Home
            </Link>
            <span className="text-g7-gold">/</span>
            <Link href="/dining" className="text-g7-charcoal/60 hover:text-g7-gold-dark">
              Dining
            </Link>
            <span className="text-g7-gold">/</span>
            <span className="text-g7-gold-dark font-medium">{restaurant.name}</span>
          </div>
        </div>
      </nav>

      <main className="flex-1 pb-24">
        {/* Image Gallery */}
        <section className="bg-white">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <img
                  src={restaurant.images[currentImageIndex] || '/images/dining/fine-dining.jpg'}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                {restaurant.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentImageIndex(
                          currentImageIndex === 0
                            ? restaurant.images.length - 1
                            : currentImageIndex - 1
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-g7-gold hover:text-g7-charcoal rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentImageIndex(
                          currentImageIndex === restaurant.images.length - 1
                            ? 0
                            : currentImageIndex + 1
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-g7-gold hover:text-g7-charcoal rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-g7-gold text-g7-charcoal font-semibold">
                    {restaurant.priceRangeSymbol}
                  </Badge>
                  <Badge variant="secondary" className="bg-black/75 text-white">
                    <Clock className="w-3 h-3 mr-1 text-g7-gold" />
                    {restaurant.isOpen24x7 ? 'Open 24/7' : restaurant.todayHoursLabel}
                  </Badge>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFavorite(!isFavorite)}
                  aria-label="Save favorite"
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center cursor-pointer"
                >
                  <Heart
                    className={cn(
                      'h-5 w-5',
                      isFavorite ? 'fill-red-500 text-red-500' : 'text-g7-charcoal'
                    )}
                  />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 content-start">
                {restaurant.images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentImageIndex(index)}
                    className={cn(
                      'relative aspect-[4/3] overflow-hidden rounded-xl transition-all cursor-pointer',
                      currentImageIndex === index
                        ? 'ring-2 ring-g7-gold ring-offset-2'
                        : 'hover:opacity-85'
                    )}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Details & Orderable Menu */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-4 w-4',
                            i < Math.floor(restaurant.rating)
                              ? 'fill-g7-gold text-g7-gold'
                              : 'fill-gray-200 text-gray-200'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-g7-charcoal/65">
                      {restaurant.rating} ({restaurant.reviewCount} reviews)
                    </span>
                  </div>
                  <h1 className="font-serif text-4xl md:text-5xl text-g7-charcoal mb-4 font-light">
                    {restaurant.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-5 text-sm text-g7-charcoal/70">
                    <div className="flex items-center gap-2">
                      <UtensilsCrossed className="h-4 w-4 text-g7-gold-dark" />
                      <span>{restaurant.cuisine.join(' • ')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-g7-gold-dark" />
                      <span>Capacity: {restaurant.capacity}</span>
                    </div>
                    {restaurant.dressCode && (
                      <Badge variant="outline" className="border-g7-gold/40">
                        {restaurant.dressCode}
                      </Badge>
                    )}
                  </div>
                </div>

                <Separator className="my-6" />

                <p className="text-g7-charcoal/80 leading-relaxed mb-8">
                  {restaurant.description}
                </p>

                {restaurant.chef && (
                  <div className="mb-8 p-5 bg-white rounded-2xl border border-g7-gold/25 flex items-start gap-4">
                    <img
                      src={restaurant.chef.image}
                      alt={restaurant.chef.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-g7-gold/40 shrink-0"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-g7-gold-dark font-semibold flex items-center gap-1">
                        <ChefHat className="w-3.5 h-3.5" />
                        {restaurant.chef.title}
                      </p>
                      <h3 className="font-serif text-2xl text-g7-charcoal">
                        {restaurant.chef.name}
                      </h3>
                      <p className="text-sm text-g7-charcoal/70 mt-1">
                        {restaurant.chef.bio}
                      </p>
                    </div>
                  </div>
                )}

                <Tabs defaultValue="menu" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-white border border-g7-gold/25">
                    <TabsTrigger value="menu">Orderable Menu ({menuItems.length})</TabsTrigger>
                    <TabsTrigger value="info">Features &amp; Dietary</TabsTrigger>
                    <TabsTrigger value="hours">Hours</TabsTrigger>
                  </TabsList>

                  <TabsContent value="menu" className="mt-6 space-y-8">
                    {groupedMenu.map(([cat, dishes]) => (
                      <div key={cat} className="space-y-3">
                        <h3 className="font-serif text-2xl text-g7-charcoal border-b border-g7-gold/25 pb-2">
                          {cat}
                        </h3>
                        <div className="bg-white rounded-2xl border border-g7-ivory-dark divide-y divide-g7-ivory-dark overflow-hidden">
                          {dishes.map((dish) => (
                            <div
                              key={dish.id}
                              onClick={() => dish.available && setCustomizingItem(dish)}
                              className="p-4 flex gap-4 hover:bg-g7-ivory/50 transition-colors cursor-pointer"
                            >
                              <img
                                src={dish.image}
                                alt={dish.name}
                                className="w-24 h-24 rounded-xl object-cover shrink-0 bg-g7-ivory-dark"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap mb-1">
                                  <FssaiMark isVeg={dish.isVeg} isEgg={dish.isEgg} size="xs" />
                                  {dish.isJainAvailable && <JainChip compact />}
                                  <SpiceMeter level={dish.spicy} />
                                </div>
                                <h4 className="font-serif text-xl text-g7-charcoal leading-tight">
                                  {dish.name}
                                </h4>
                                <p className="text-xs text-g7-charcoal/65 line-clamp-2 mt-1">
                                  {dish.description}
                                </p>
                                <div className="mt-2.5 flex items-center justify-between gap-2">
                                  <span className="font-semibold text-base text-g7-charcoal">
                                    {formatINR(dish.price)}
                                  </span>
                                  {dish.available ? (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (dish.variants.length > 1 || dish.addons.length > 0) {
                                          setCustomizingItem(dish);
                                        } else {
                                          addItem({ item: dish, quantity: 1 });
                                        }
                                      }}
                                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-g7-gold text-g7-charcoal text-xs font-semibold hover:bg-g7-gold-light cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                      Add
                                    </button>
                                  ) : (
                                    <span className="text-xs text-rose-700 font-medium">
                                      Sold Out
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="info" className="mt-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="border-g7-gold/25">
                        <CardContent className="p-6">
                          <h3 className="font-serif text-xl text-g7-charcoal mb-4">
                            Signature Features
                          </h3>
                          <ul className="space-y-2">
                            {restaurant.features.map((feature, index) => (
                              <li key={index} className="flex items-center gap-2 text-sm text-g7-charcoal/75">
                                <Award className="h-4 w-4 text-g7-gold-dark" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                      <Card className="border-g7-gold/25">
                        <CardContent className="p-6">
                          <h3 className="font-serif text-xl text-g7-charcoal mb-4">
                            Dietary Options
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {restaurant.dietaryOptions.map((option, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="border-g7-emerald/30 text-g7-emerald bg-emerald-50/50"
                              >
                                {option}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="hours" className="mt-6">
                    <Card className="border-g7-gold/25">
                      <CardContent className="p-6 space-y-2.5 text-sm">
                        <h3 className="font-serif text-xl text-g7-charcoal mb-3">
                          Opening Hours
                        </h3>
                        {Object.entries(restaurant.openingHours).map(([day, val]) => (
                          <div key={day} className="flex justify-between items-center border-b border-g7-ivory-dark last:border-0 pb-2">
                            <span className="text-g7-charcoal capitalize font-medium">{day}</span>
                            <span className="text-g7-charcoal/70">
                              {typeof val === 'string'
                                ? val
                                : val?.closed
                                ? 'Closed'
                                : `${val?.open} – ${val?.close}`}
                            </span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sticky Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-28 p-6 border-g7-gold/30 shadow-lg space-y-4">
                  <h3 className="font-serif text-2xl text-g7-charcoal">
                    Dine or Order Online
                  </h3>
                  <Button
                    asChild
                    className="w-full bg-g7-gold text-g7-charcoal hover:bg-g7-gold-light py-6 font-semibold"
                  >
                    <Link href={`/order?restaurant=${restaurant.id}`}>
                      <ShoppingBag className="mr-2 h-5 w-5" />
                      Order Online From Here
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-g7-charcoal/25 text-g7-charcoal hover:bg-g7-charcoal hover:text-g7-ivory py-5"
                  >
                    <Link href={`/booking?restaurant=${restaurant.id}`}>
                      <Calendar className="mr-2 h-4 w-4" />
                      Reserve a Table
                    </Link>
                  </Button>
                  <Separator className="my-4" />
                  <div className="space-y-3 text-sm">
                    <h4 className="font-medium text-g7-charcoal">Culinary Desk</h4>
                    <a
                      href="tel:+919491708080"
                      className="flex items-center gap-3 text-g7-charcoal/70 hover:text-g7-gold-dark"
                    >
                      <Phone className="h-4 w-4 text-g7-gold-dark" />
                      <span>+91 94917 08080</span>
                    </a>
                    <a
                      href="mailto:dining@g7hotels.in"
                      className="flex items-center gap-3 text-g7-charcoal/70 hover:text-g7-gold-dark"
                    >
                      <Mail className="h-4 w-4 text-g7-gold-dark" />
                      <span>dining@g7hotels.in</span>
                    </a>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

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
