'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Leaf, Minus, Plus, Share2, ShoppingBag, X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import {
  formatINR,
  type DishVariant,
  type MenuItemDTO,
  type SelectedAddon,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { toast } from '@/hooks/use-toast';
import {
  resolveDishIngredients,
  type IngredientAsset,
} from '@/lib/ingredient-resolver';

function getOriginLabel(item: MenuItemDTO): string {
  const c = item.category.toLowerCase();
  const t = `${item.name} ${item.description}`.toLowerCase();
  if (c === 'breakfast' || c === 'mini tiffin') return 'SOUTH INDIAN · PURE VEG TIFFINS';
  if (c === 'lunch & thalis') return 'SRIKALAHASTI · SATVIK MEALS';
  if (c === 'soups') return 'HOT PURE VEG SOUPS';
  if (t.includes('manchurian') || t.includes('chilly') || t.includes('chilli') || t.includes('schezwan') || t.includes('noodles') || t.includes('fried rice')) return 'INDO-CHINESE WOK · PURE VEG';
  if (c === 'starters') return 'ANDHRA & CRISPY STARTERS';
  if (c === 'indian breads') return 'TANDOOR & TAWA BREADS';
  if (t.includes('kolhapuri')) return 'KOLHAPUR · SPICED GRAVY';
  if (t.includes('biryani') || t.includes('pulao')) return 'HYDERABAD & DECCAN · PURE VEG';
  if (c === 'main course') return 'ROYAL PANEER & KAJU KITCHEN';
  if (c === 'hot beverages' || c === 'cold beverages') return '24/7 REFRESHMENTS & KAAPI';
  if (c === 'ice cream') return '100% EGGLESS CREAMERY';
  return 'G7 PURE VEG KITCHEN';
}

function getNewToItCopy(item: MenuItemDTO): string {
  const t = `${item.name}`.toLowerCase();
  if (t.includes('dosa')) return 'A golden, paper-crisp rice-and-lentil crepe cooked hot on a cast-iron tawa, served with fresh chutney and sambar.';
  if (t.includes('biryani')) return 'Fragrant aged basmati layered with marinated herbs, saffron milk, and slow-steamed beneath a flaky sealed crust.';
  if (t.includes('satvik') || t.includes('thali')) return 'A wholesome, balanced South Indian feast platter prepared strictly without onion or garlic — bright, soothing, and pure.';
  if (t.includes('paneer 65') || t.includes('gobi 65')) return 'Crisp golden South Indian bites tossed hot with Guntur red chilli, curry leaves, and zesty lemon.';
  if (t.includes('dal')) return 'Creamy whole black lentils simmered overnight on gentle embers and finished with white butter and warm tomato.';
  if (t.includes('ice cream')) return 'Rich, velvety 100% eggless cream scoop churned smooth for pure nostalgic delight.';
  if (t.includes('kaapi')) return 'South India’s iconic brass-filter coffee decoction poured high with frothy organic A2 farm milk.';
  return item.description;
}

const SPICE_OPTIONS: Array<{ label: 'Mild' | 'Medium' | 'Guntur Fiery'; display: string }> = [
  { label: 'Mild', display: 'Mild' },
  { label: 'Medium', display: 'Medium' },
  { label: 'Guntur Fiery', display: 'Andhra Hot' },
];

interface G7DishSheetProps {
  item: MenuItemDTO | null;
  allItems: MenuItemDTO[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSwitchDish: (dish: MenuItemDTO) => void;
}

export function G7DishSheet({
  item,
  allItems,
  open,
  onOpenChange,
  onSwitchDish,
}: G7DishSheetProps) {
  const addItem = useFoodCartStore((s) => s.addItem);

  const [activeIngr, setActiveIngr] = useState<IngredientAsset | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<DishVariant | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [spiceLevel, setSpiceLevel] = useState<'Mild' | 'Medium' | 'Guntur Fiery'>('Medium');
  const [isJain, setIsJain] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item && open) {
      setActiveIngr(null);
      setSelectedVariant(item.variants?.[0] || null);
      setSelectedAddons([]);
      setSpiceLevel(
        item.spicy >= 3 ? 'Guntur Fiery' : item.spicy === 2 ? 'Medium' : 'Mild'
      );
      setIsJain(false);
      setQuantity(1);
    }
  }, [item, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onOpenChange]);

  const ingredients = useMemo(() => (item ? resolveDishIngredients(item, 6) : []), [item]);

  const pairingDishes = useMemo(() => {
    if (!item) return [];
    const others = allItems.filter((d) => d.id !== item.id && d.available);
    const wantByCourse: Record<string, string[]> = {
      breakfast: ['Hot Beverages', 'Cold Beverages', 'Breakfast'],
      starter: ['Rice & Noodles', 'Soups', 'Cold Beverages'],
      bread: ['Main Course', 'Starters', 'Cold Beverages'],
      main: ['Indian Breads', 'Rice & Noodles', 'Ice Cream'],
      rice: ['Starters', 'Soups', 'Cold Beverages'],
      beverage: ['Breakfast', 'Starters', 'Ice Cream'],
      dessert: ['Hot Beverages', 'Starters', 'Cold Beverages'],
    };
    const desired = wantByCourse[item.course || ''] || ['Hot Beverages', 'Starters', 'Indian Breads'];
    const picked: MenuItemDTO[] = [];
    const seenCat = new Set<string>();
    for (const cat of desired) {
      const match = others.find((d) => d.category === cat && d.featured) || others.find((d) => d.category === cat);
      if (match && !picked.some((p) => p.id === match.id)) {
        picked.push(match);
        seenCat.add(cat);
      }
    }
    for (const d of others) {
      if (picked.length >= 4) break;
      if (!picked.some((p) => p.id === d.id) && !seenCat.has(d.category) && d.featured) {
        picked.push(d);
        seenCat.add(d.category);
      }
    }
    return picked.length >= 2 ? picked : others.slice(0, 4);
  }, [item, allItems]);

  const toggleAddon = (addon: { id: string; name: string; price: number }) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, { id: addon.id, name: addon.name, price: addon.price }]
    );
  };

  const handleAdd = () => {
    if (!item) return;
    addItem({
      item,
      variant: selectedVariant,
      addons: selectedAddons,
      spiceLevel: item.spicy > 0 ? spiceLevel : null,
      isJain,
      quantity,
    });
    toast({
      title: 'Added to your G7 bag',
      description: `${quantity} × ${item.name}${selectedVariant ? ` (${selectedVariant.name})` : ''}`,
    });
    onOpenChange(false);
  };

  const variantDelta = selectedVariant ? selectedVariant.priceDelta : 0;
  const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = (item?.price || 0) + variantDelta + addonTotal;
  const totalPrice = unitPrice * quantity;

  return (
    <AnimatePresence>
      {open && item && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          {/* Blurred Dark Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-[#0f170e]/55 backdrop-blur-sm"
          />

          {/* Asha-Style 2-Column Editorial Dish Sheet (.sheet) */}
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
            className="gr-sheet relative z-10 w-full max-w-[940px] max-h-[calc(100vh-36px)] bg-white rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_50px_90px_-30px_rgba(0,0,0,0.65)] grid grid-cols-1 md:grid-cols-2"
          >
            {/* Floating Share & Close Buttons */}
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
              <button
                type="button"
                aria-label="Share this dish"
                onClick={async () => {
                  const shareText = `${item.name} (${formatINR(item.price)}) — 100% Pure Veg at G7 Restaurant, Srikalahasti`;
                  const shareUrl = 'https://www.g7hotels.in/#menu';
                  if (navigator.share) {
                    try {
                      await navigator.share({ title: item.name, text: shareText, url: shareUrl });
                      return;
                    } catch {
                      // user cancelled or unavailable
                    }
                  }
                  try {
                    await navigator.clipboard.writeText(`${shareText} · ${shareUrl}`);
                    toast({ title: 'Dish details copied!', description: 'Share it directly on WhatsApp or messages.' });
                  } catch {
                    toast({ title: shareText });
                  }
                }}
                className="w-10 h-10 rounded-full bg-white/95 border border-[#ebe6dc] hover:border-[#bf8d30] text-[#173212] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close dish details"
                className="w-10 h-10 rounded-full bg-white/95 border border-[#ebe6dc] hover:border-[#173212] text-[#173212] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* LEFT COLUMN (.mcol): Staggered Ingredient Flat-Lay + Learning Box + Big Photo */}
            <div className="flex flex-col bg-white md:border-r border-[#ebe6dc] overflow-hidden max-h-[42vh] md:max-h-[calc(100vh-36px)]">
              <div className="p-4 sm:p-5 pb-3 shrink-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#96681f]">
                  WHAT’S IN IT{' '}
                  <span className="normal-case tracking-normal text-[#6d6a62] font-normal">
                    · tap to learn
                  </span>
                </p>

                {/* Alternating UP / DOWN Ingredient Stem Strip */}
                <div
                  className="grid gap-1 mt-2.5 h-[132px]"
                  style={{
                    gridTemplateColumns: `repeat(${ingredients.length}, minmax(0, 1fr))`,
                  }}
                >
                  {ingredients.map((ing, i) => {
                    const isDown = i % 2 === 1;
                    const isOn = activeIngr?.key === ing.key;
                    return (
                      <button
                        key={ing.key}
                        type="button"
                        onClick={() => setActiveIngr(isOn ? null : ing)}
                        className={cn(
                          'relative flex flex-col items-center min-w-0 cursor-pointer group focus:outline-none',
                          isDown && 'flex-col-reverse'
                        )}
                      >
                        <motion.span
                          initial={{ opacity: 0, y: isDown ? 6 : -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.25 + i * 0.06, duration: 0.35 }}
                          className={cn(
                            'text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.08em] leading-tight text-center transition-colors px-0.5 line-clamp-2',
                            isOn
                              ? 'text-[#173212]'
                              : 'text-[#3a3a33] group-hover:text-[#173212]'
                          )}
                        >
                          {ing.name}
                        </motion.span>

                        <motion.span
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: 0.2 + i * 0.06, duration: 0.35 }}
                          style={{
                            transformOrigin: isDown ? '50% 100%' : '50% 0%',
                          }}
                          className={cn(
                            'flex-1 w-px my-1 min-h-[12px] transition-colors',
                            isOn ? 'bg-[#173212]' : 'bg-[#28281e]/35'
                          )}
                        />

                        <motion.span
                          initial={{ opacity: 0, scale: 0.45, y: isDown ? -10 : 10 }}
                          animate={{
                            opacity: 1,
                            scale: isOn ? 1.14 : 1,
                            y: isOn ? -3 : 0,
                          }}
                          transition={{
                            delay: 0.14 + i * 0.06,
                            type: 'spring',
                            stiffness: 320,
                            damping: 20,
                          }}
                          style={{
                            borderColor: isOn ? '#173212' : ing.accent,
                          }}
                          className="w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full border-2 overflow-hidden bg-white shadow-[5px_8px_12px_-4px_rgba(0,0,0,0.28)] shrink-0 p-[2px]"
                        >
                          <img
                            src={ing.image}
                            alt={ing.name}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </motion.span>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Ingredient Explanation Box (.ingr-note) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIngr?.key || 'hint'}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="mt-2.5 min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-[#faf8f4] border border-[#ebe6dc] text-[12px] leading-snug text-[#4b4840]"
                  >
                    {activeIngr ? (
                      <>
                        <b className="text-[#173212]">{activeIngr.name}:</b>{' '}
                        {activeIngr.note}
                      </>
                    ) : (
                      'New to these? Tap any ingredient and we’ll tell you what it is.'
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Big Rounded Dish Photo filling bottom left */}
              <div className="flex-1 min-h-[150px] px-3 pb-3 hidden md:flex">
                <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#f6f2ea]">
                  <motion.img
                    key={item.image}
                    initial={{ scale: 1.06, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.55 }}
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Story, Heat Pills, Goes Well With, Customize & Real Add CTA */}
            <div className="overflow-y-auto max-h-[54vh] md:max-h-[calc(100vh-36px)] p-5 sm:p-8 pr-6 space-y-4">
              <div className="pr-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#96681f] mb-1.5">
                  {getOriginLabel(item)}
                </p>
                <h3 className="gr-serif text-3xl sm:text-[38px] font-medium text-[#173212] leading-[1.05]">
                  {item.name}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <span className="gr-serif text-2xl font-semibold text-[#173212]">
                    {formatINR(item.price)}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded bg-[#1f8a4c] text-white">
                    PURE VEG
                  </span>
                  {item.isJainAvailable && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded bg-[#eef6e8] text-[#173212] border border-[#cfe3c6]">
                      SATVIK / JAIN
                    </span>
                  )}
                  {item.dietary.some((d) => d.toLowerCase().includes('gluten')) && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded bg-[#fbf1d8] text-[#6a4a12]">
                      GLUTEN-FREE
                    </span>
                  )}
                </div>
              </div>

              <p className="text-[13.5px] text-[#4b4840] leading-relaxed">
                {item.description}
              </p>

              {/* Warm Cream "New to it?" Callout Box */}
              <div className="rounded-2xl bg-[#fbf1d8]/85 border border-[#f0e0b2] px-4 py-3 text-[13px] text-[#4a3a10] leading-relaxed">
                <b className="text-[#173212]">New to it?</b> {getNewToItCopy(item)}
              </div>

              {/* Spice Levels 3-Pill Selector (matching Asha's exact rose Andhra Hot pill!) */}
              {item.spicy > 0 && (
                <div className="space-y-2 pt-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#96681f]">
                    Spice Levels
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {SPICE_OPTIONS.map((opt) => {
                      const active = spiceLevel === opt.label;
                      const isHot = opt.label === 'Guntur Fiery';
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setSpiceLevel(opt.label)}
                          className={cn(
                            'relative py-2 px-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border',
                            active
                              ? isHot
                                ? 'text-[#b8382b] border-[#d56a5c]/60'
                                : 'text-[#f3dc9f] border-[#173212]'
                              : isHot
                              ? 'bg-[#fbe6e1]/55 text-[#b8382b]/80 border-transparent hover:border-[#d56a5c]/40'
                              : 'bg-[#f6f2ea] text-[#4b4840] border-transparent hover:border-[#bf8d30]/50'
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="g7DishSpiceActivePill"
                              className={cn(
                                'absolute inset-0 rounded-full shadow-sm',
                                isHot ? 'bg-[#fbe6e1]' : 'bg-[#173212]'
                              )}
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            />
                          )}
                          <span className="relative z-10">{opt.display}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-[#6d6a62]">
                    Choose your level right here before adding to bag.
                  </p>
                </div>
              )}

              {/* Portion Variants */}
              {item.variants.length > 1 && (
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#96681f]">
                    Portion Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.variants.map((v) => {
                      const active = selectedVariant?.id === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={cn(
                            'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                            active
                              ? 'bg-[#173212] text-[#f3dc9f] border-[#173212]'
                              : 'bg-[#faf8f4] text-[#1f1e1a] border-[#ebe6dc] hover:border-[#bf8d30]'
                          )}
                        >
                          {v.name} · {formatINR(item.price + v.priceDelta)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Jain / Satvik Toggle */}
              {item.isJainAvailable && (
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-[#eef6e8]/80 border border-[#cfe3c6]">
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#173212]">
                    <Leaf className="w-3.5 h-3.5 text-[#1f8a4c]" />
                    Prepare Satvik / Jain (No Onion, No Garlic)
                  </span>
                  <Switch checked={isJain} onCheckedChange={setIsJain} />
                </div>
              )}

              {/* Compact Add-ons */}
              {item.addons.length > 0 && (
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#96681f]">
                    Add Extras
                  </span>
                  <div className="space-y-1.5">
                    {item.addons.map((addon) => {
                      const checked = selectedAddons.some((a) => a.id === addon.id);
                      return (
                        <label
                          key={addon.id}
                          className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#faf8f4] border border-[#ebe6dc] text-xs cursor-pointer hover:border-[#bf8d30]/60"
                        >
                          <span className="flex items-center gap-2 text-[#1f1e1a]">
                            <Checkbox
                              checked={checked}
                              onCheckedChange={() => toggleAddon(addon)}
                              className="border-[#bf8d30] data-[state=checked]:bg-[#173212] data-[state=checked]:border-[#173212]"
                            />
                            {addon.name}
                          </span>
                          <span className="font-semibold text-[#173212]">
                            {addon.price > 0 ? `+ ${formatINR(addon.price)}` : 'Free'}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* GOES WELL WITH Horizontal Pairing Chips */}
              {pairingDishes.length > 0 && (
                <div className="space-y-2 pt-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#96681f]">
                    Goes well with
                  </span>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {pairingDishes.map((pair) => (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => onSwitchDish(pair)}
                        className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full bg-white border border-[#ebe6dc] hover:border-[#173212] text-xs font-medium text-[#173212] whitespace-nowrap shrink-0 transition-colors cursor-pointer shadow-sm"
                      >
                        <img
                          src={pair.image}
                          alt={pair.name}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <span>
                          {pair.name.split(' ').slice(0, 3).join(' ')} ·{' '}
                          <strong>{formatINR(pair.price)}</strong>
                        </span>
                        <ArrowRight className="w-3 h-3 text-[#96681f]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Soft Sage Action Footer Box (.howto upgraded with live ordering!) */}
              <div className="mt-2 rounded-2xl bg-[#f4f8ef] border border-[#dce8d4] p-3.5 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center bg-white border border-[#dce8d4] rounded-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-10 flex items-center justify-center hover:bg-[#f6f2ea] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5 text-[#173212]" />
                  </button>
                  <span className="min-w-[26px] text-center text-sm font-bold text-[#173212]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="w-9 h-10 flex items-center justify-center hover:bg-[#f6f2ea] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#173212]" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 min-w-[180px] h-10 px-5 rounded-full bg-[#173212] hover:bg-[#2c4a2c] text-[#f3dc9f] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#f5c518]" />
                  <span>Add to Order · {formatINR(totalPrice)}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
