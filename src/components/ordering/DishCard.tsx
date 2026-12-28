'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Minus, Plus, SlidersHorizontal, Sparkles } from 'lucide-react';
import { formatINR, type MenuItemDTO } from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { DishTagBadge, FssaiMark, JainChip, SpiceMeter } from './DietaryBadge';

interface DishCardProps {
  item: MenuItemDTO;
  onCustomize: (item: MenuItemDTO) => void;
  showKitchenLabel?: boolean;
}

export function DishCard({
  item,
  onCustomize,
  showKitchenLabel = false,
}: DishCardProps) {
  const { addItem, decrementDishByMenuId, getDishTotalQty } = useFoodCartStore();
  const qty = getDishTotalQty(item.id);
  const hasCustomization =
    item.variants.length > 1 || item.addons.length > 0 || item.isJainAvailable;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.available) return;
    if (item.variants.length > 1 || item.addons.length > 0) {
      onCustomize(item);
      return;
    }
    addItem({
      item,
      variant: item.variants[0] || null,
      addons: [],
      spiceLevel: item.spicy >= 2 ? 'Medium' : 'Mild',
      isJain: false,
      quantity: 1,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3 }}
      onClick={() => item.available && onCustomize(item)}
      className={cn(
        'group bg-white rounded-2xl border border-g7-ivory-dark overflow-hidden shadow-sm hover:shadow-xl hover:border-g7-gold/45 transition-all duration-300 flex flex-col cursor-pointer',
        !item.available && 'opacity-65 grayscale-[30%] cursor-not-allowed'
      )}
    >
      {/* Image Header */}
      <div className="relative aspect-[4/3] overflow-hidden bg-g7-ivory-dark">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[82%]">
          {item.tags.slice(0, 1).map((tag) => (
            <DishTagBadge key={tag} tag={tag} />
          ))}
        </div>

        {/* Sold Out Overlay */}
        {!item.available && (
          <div className="absolute inset-0 bg-g7-charcoal/55 flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full bg-white text-g7-charcoal text-xs font-semibold uppercase tracking-widest shadow-md">
              Sold Out Today
            </span>
          </div>
        )}

        {/* Bottom Meta on Photo */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3 text-g7-gold" />
            <span>{item.prepTimeMinutes} min</span>
          </div>
          {item.calories && (
            <span className="text-[11px] font-medium bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-full">
              {item.calories} kcal
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* FSSAI + Kitchen + Dietary Row */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <FssaiMark isVeg={item.isVeg} isEgg={item.isEgg} />
            {item.isJainAvailable && <JainChip compact />}
            <SpiceMeter level={item.spicy} />
          </div>
          {showKitchenLabel && (
            <span className="text-[10px] uppercase tracking-[0.14em] text-g7-gold-dark font-semibold truncate">
              {item.restaurantName.includes('Tiffins') ? 'G7 Tiffins' : item.restaurantName.includes('Spice House') ? 'Spice House' : 'Beverages'}
            </span>
          )}
        </div>

        <h3 className="font-serif text-xl sm:text-[22px] leading-snug text-g7-charcoal group-hover:text-g7-gold-dark transition-colors mb-1.5">
          {item.name}
        </h3>

        <p className="text-sm text-g7-charcoal/65 line-clamp-2 leading-relaxed mb-3 flex-1">
          {item.description}
        </p>

        {item.servingSize && (
          <p className="text-[11px] text-g7-charcoal/50 mb-3">
            {item.servingSize}
          </p>
        )}

        {/* Footer Price + Action */}
        <div className="pt-3 border-t border-g7-ivory-dark flex items-center justify-between gap-3">
          <div>
            <span className="font-semibold text-lg text-g7-charcoal">
              {formatINR(item.price)}
            </span>
            {hasCustomization && (
              <span className="flex items-center gap-1 text-[10px] text-g7-charcoal/50 uppercase tracking-wider mt-0.5">
                <SlidersHorizontal className="w-2.5 h-2.5 text-g7-gold-dark" />
                Customisable
              </span>
            )}
          </div>

          {!item.available ? (
            <span className="text-xs font-medium text-g7-charcoal/45">
              Unavailable
            </span>
          ) : qty > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center bg-g7-charcoal text-g7-ivory rounded-full border border-g7-gold/50 shadow-md overflow-hidden"
            >
              <button
                type="button"
                aria-label={`Remove one ${item.name}`}
                onClick={() => decrementDishByMenuId(item.id)}
                className="w-8 h-9 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5 text-g7-gold" />
              </button>
              <span className="min-w-[26px] text-center text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                aria-label={`Add one more ${item.name}`}
                onClick={() => onCustomize(item)}
                className="w-8 h-9 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-g7-gold" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-g7-gold text-g7-charcoal font-semibold text-sm hover:bg-g7-gold-light active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Dramatic Spotlight Card for horizontal Chef's Signatures rail
 */
export function FeaturedDishCard({
  item,
  onCustomize,
}: {
  item: MenuItemDTO;
  onCustomize: (item: MenuItemDTO) => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={() => item.available && onCustomize(item)}
      className="group relative min-w-[285px] sm:min-w-[320px] h-[230px] rounded-2xl overflow-hidden shadow-lg cursor-pointer shrink-0 border border-g7-gold/25"
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-g7-charcoal/95 via-g7-charcoal/45 to-black/15" />

      <div className="absolute top-3 left-3 flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-g7-gold text-g7-charcoal text-[10px] font-bold uppercase tracking-wider">
          <Sparkles className="w-2.5 h-2.5" />
          Chef’s Pick
        </span>
        <FssaiMark isVeg={item.isVeg} isEgg={item.isEgg} size="xs" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <p className="text-[10px] uppercase tracking-[0.18em] text-g7-gold/90 mb-1">
          {item.restaurantName}
        </p>
        <h4 className="font-serif text-xl leading-tight mb-2 line-clamp-1">
          {item.name}
        </h4>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-base text-g7-ivory">
            {formatINR(item.price)}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-g7-gold hover:text-g7-charcoal backdrop-blur-md text-xs font-medium transition-colors border border-white/25">
            <Plus className="w-3.5 h-3.5" />
            Order
          </span>
        </div>
      </div>
    </motion.div>
  );
}
