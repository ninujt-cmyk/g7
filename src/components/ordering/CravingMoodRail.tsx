'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MoodTile {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  action: {
    search?: string;
    category?: string;
    jainOnly?: boolean;
    vegOnly?: boolean;
    bestsellerOnly?: boolean;
  };
}

const MOOD_TILES: MoodTile[] = [
  {
    id: 'biryani',
    label: 'Royal Biryani',
    subtitle: 'Handi Dum & Saffron',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    action: { category: 'Biryanis & Rice' },
  },
  {
    id: 'satvik',
    label: 'Satvik & Jain',
    subtitle: 'No Onion · No Garlic',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80',
    action: { jainOnly: true, vegOnly: true },
  },
  {
    id: 'breakfast',
    label: '24/7 South Indian',
    subtitle: 'Ghee Podi Dosa & Kaapi',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
    action: { category: 'Breakfast' },
  },
  {
    id: 'grill',
    label: 'Grill & Tapas',
    subtitle: 'Wood-Fired Plates',
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=600&q=80',
    action: { category: 'Small Plates & Grill' },
  },
  {
    id: 'feast',
    label: 'Celebration Box',
    subtitle: 'Complete Family Feast',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
    action: { category: 'Celebration Boxes' },
  },
  {
    id: 'dessert',
    label: 'Sweet Finales',
    subtitle: 'Rasmalai & Chocolate',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    action: { category: 'Desserts' },
  },
];

interface CravingMoodRailProps {
  activeMoodId: string | null;
  onSelectMood: (tile: MoodTile) => void;
}

export function CravingMoodRail({ activeMoodId, onSelectMood }: CravingMoodRailProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-g7-gold-dark font-semibold flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Curated For Your Craving
          </p>
          <h2 className="font-serif text-3xl text-g7-charcoal font-light">
            Explore by Mood
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {MOOD_TILES.map((tile) => {
          const active = activeMoodId === tile.id;
          return (
            <motion.button
              key={tile.id}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectMood(tile)}
              className={cn(
                'group relative h-32 rounded-2xl overflow-hidden text-left cursor-pointer border transition-all shadow-sm',
                active
                  ? 'border-g7-gold ring-2 ring-g7-gold shadow-lg'
                  : 'border-g7-ivory-dark hover:border-g7-gold/60'
              )}
            >
              <img
                src={tile.image}
                alt={tile.label}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className={cn(
                  'absolute inset-0 transition-opacity',
                  active
                    ? 'bg-gradient-to-t from-g7-charcoal/95 via-g7-charcoal/50 to-g7-gold/20'
                    : 'bg-gradient-to-t from-black/85 via-black/35 to-transparent'
                )}
              />
              <div className="absolute bottom-2.5 left-3 right-3 text-white">
                <p className="font-serif text-base leading-tight font-medium">
                  {tile.label}
                </p>
                <p className="text-[10px] text-g7-gold/95 truncate mt-0.5">
                  {tile.subtitle}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
