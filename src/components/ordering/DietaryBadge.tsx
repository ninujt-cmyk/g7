'use client';

import React from 'react';
import { Flame, Leaf, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * FSSAI-compliant Pure Veg indicator square emblem (G7 Restaurant is 100% Pure Veg)
 */
export function FssaiMark({
  isVeg,
  isEgg = false,
  size = 'sm',
  className,
}: {
  isVeg: boolean;
  isEgg?: boolean;
  size?: 'xs' | 'sm';
  className?: string;
}) {
  const outer = size === 'xs' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dot = size === 'xs' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  const borderColor = isEgg
    ? 'border-amber-600'
    : isVeg
    ? 'border-emerald-700'
    : 'border-rose-700';
  const dotColor = isEgg
    ? 'bg-amber-600'
    : isVeg
    ? 'bg-emerald-700'
    : 'bg-rose-700';

  const label = isEgg
    ? 'Contains Egg'
    : isVeg
    ? 'Vegetarian'
    : 'Non-Vegetarian';

  return (
    <span
      title={label}
      aria-label={label}
      className={cn(
        'inline-flex items-center justify-center rounded-[3px] border-[1.5px] bg-white shrink-0',
        outer,
        borderColor,
        className
      )}
    >
      <span className={cn('rounded-full', dot, dotColor)} />
    </span>
  );
}

export function SpiceMeter({ level }: { level: number }) {
  if (!level || level <= 0) return null;
  const labels = ['', 'Mild', 'Medium', 'Guntur Fiery'];
  return (
    <span
      title={`Spice Level: ${labels[Math.min(level, 3)]}`}
      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200/80 px-1.5 py-0.5 rounded-full"
    >
      {[...Array(Math.min(level, 3))].map((_, i) => (
        <Flame key={i} className="w-3 h-3 fill-amber-600 text-amber-600" />
      ))}
      <span className="ml-0.5 hidden sm:inline">{labels[Math.min(level, 3)]}</span>
    </span>
  );
}

export function JainChip({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-g7-emerald bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full whitespace-nowrap">
      <Leaf className="w-3 h-3 text-g7-emerald" />
      {compact ? 'Jain' : 'Jain / Satvik'}
    </span>
  );
}

export function DishTagBadge({ tag }: { tag: string }) {
  const isPremium =
    tag.toLowerCase().includes('signature') ||
    tag.toLowerCase().includes('chef') ||
    tag.toLowerCase().includes('royal');
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-[10px] tracking-[0.08em] uppercase font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm shadow-sm whitespace-nowrap',
        isPremium
          ? 'bg-g7-charcoal/90 text-g7-gold border border-g7-gold/40'
          : 'bg-white/95 text-g7-charcoal border border-black/5'
      )}
    >
      {isPremium && <Sparkles className="w-2.5 h-2.5 text-g7-gold" />}
      {tag}
    </span>
  );
}
