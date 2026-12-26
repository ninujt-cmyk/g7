'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  Clock,
  Star,
  ArrowRight,
  Calendar,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getTodayHoursLabel } from '@/lib/food-ordering';

interface RestaurantCardProps {
  id: string;
  name: string;
  description: string;
  cuisine: string[];
  images: string[];
  priceRange: string;
  priceRangeSymbol?: string;
  mealTypes: string[];
  openingHours?: Record<string, any>;
  todayHoursLabel?: string;
  isOpen24x7?: boolean;
  chef?: {
    name: string;
    title: string;
  } | null;
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  tableBookingEnabled?: boolean;
  dishCount?: number;
}

const priceRangeLabels: Record<string, string> = {
  $: '$ - Casual Dining',
  $$: '$$ - Contemporary',
  $$$: '$$$ - Upscale Dining',
  $$$$: '$$$$ - Luxury Fine Dining',
};

export function RestaurantCard({
  id,
  name,
  description,
  cuisine,
  images,
  priceRange,
  priceRangeSymbol,
  mealTypes,
  openingHours,
  todayHoursLabel,
  isOpen24x7,
  chef,
  rating,
  reviewCount,
  featured,
  tableBookingEnabled = true,
  dishCount,
}: RestaurantCardProps) {
  const symbol = priceRangeSymbol || priceRange;
  const hoursInfo = todayHoursLabel
    ? { label: todayHoursLabel, isOpen24x7: Boolean(isOpen24x7) }
    : getTodayHoursLabel(openingHours);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="overflow-hidden border border-g7-ivory-dark shadow-lg hover:shadow-2xl hover:border-g7-gold/40 transition-all duration-500 group-hover:-translate-y-1 bg-white">
        {/* Image */}
        <Link href={`/dining/${id}`} className="block">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={images[0] || '/images/dining/fine-dining.jpg'}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {featured && (
                <Badge className="bg-g7-gold text-g7-charcoal font-semibold">
                  Signature Venue
                </Badge>
              )}
              <Badge variant="secondary" className="bg-black/70 text-white">
                {priceRangeLabels[symbol] || symbol}
              </Badge>
            </div>

            {/* Rating */}
            {rating && (
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                <Star className="h-4 w-4 fill-g7-gold text-g7-gold" />
                <span className="font-semibold text-sm text-g7-charcoal">
                  {rating}
                </span>
                {reviewCount && (
                  <span className="text-g7-charcoal/60 text-xs">
                    ({reviewCount})
                  </span>
                )}
              </div>
            )}

            {/* Open Hours */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              {typeof dishCount === 'number' && dishCount > 0 && (
                <Badge className="bg-g7-emerald/90 text-white backdrop-blur-sm">
                  {dishCount} orderable dishes
                </Badge>
              )}
              <Badge
                variant="secondary"
                className={cn(
                  'bg-white/95 text-g7-charcoal backdrop-blur-sm ml-auto'
                )}
              >
                <Clock className="h-3 w-3 mr-1 text-g7-gold-dark" />
                {hoursInfo.isOpen24x7 ? 'Open 24/7' : hoursInfo.label}
              </Badge>
            </div>
          </div>
        </Link>

        {/* Content */}
        <CardContent className="p-6">
          <Link href={`/dining/${id}`}>
            <h3 className="font-serif text-2xl text-g7-charcoal mb-2 group-hover:text-g7-gold-dark transition-colors">
              {name}
            </h3>
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-xs text-g7-charcoal/70 mb-3">
            <span className="inline-flex items-center gap-1">
              <UtensilsCrossed className="h-3.5 w-3.5 text-g7-gold-dark" />
              {cuisine.join(' • ')}
            </span>
            {chef && (
              <span className="text-g7-charcoal/60">• {chef.name}</span>
            )}
          </div>

          <p className="text-sm text-g7-charcoal/75 mb-4 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Meal Types */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {mealTypes.slice(0, 4).map((meal) => (
              <Badge
                key={meal}
                variant="outline"
                className="border-g7-gold/30 text-g7-charcoal/70 text-[11px]"
              >
                {meal}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <Button
              asChild
              className="flex-1 bg-g7-gold text-g7-charcoal hover:bg-g7-gold-light font-semibold"
            >
              <Link href={`/order?restaurant=${id}`}>
                <ShoppingBag className="mr-1.5 h-4 w-4" />
                Order Online
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="flex-1 border-g7-charcoal/25 text-g7-charcoal hover:bg-g7-charcoal hover:text-g7-ivory"
            >
              <Link href={`/dining/${id}`}>
                View Menu
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
            {tableBookingEnabled && (
              <Button
                asChild
                variant="outline"
                size="icon"
                title="Reserve a Table"
                className="border-g7-gold/60 text-g7-charcoal hover:bg-g7-gold hover:text-g7-charcoal shrink-0"
              >
                <Link href={`/booking?restaurant=${id}`}>
                  <Calendar className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function FeaturedRestaurantCard({
  id,
  name,
  cuisine,
  image,
  priceRange,
}: {
  id: string;
  name: string;
  cuisine: string[];
  image: string;
  priceRange: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer"
    >
      <Link href={`/dining/${id}`}>
        <div className="relative w-full h-full">
          <img
            src={image || '/images/dining/fine-dining.jpg'}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <Badge className="bg-g7-gold text-g7-charcoal mb-3">{priceRange}</Badge>
          <h3 className="font-serif text-2xl text-white mb-2 group-hover:text-g7-gold transition-colors">
            {name}
          </h3>
          <p className="text-white/80 text-sm mb-3">{cuisine.join(' • ')}</p>
          <div className="flex items-center gap-2 text-g7-gold">
            <ArrowRight className="h-5 w-5 transform group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
