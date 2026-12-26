'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Leaf, Minus, Plus, ShoppingBag, X } from 'lucide-react';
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

interface IngredientInfo {
  id: string;
  label: string;
  color: string;
  accent: string;
  note: string;
  emoji: string;
}

const INGREDIENT_BANK: Record<string, IngredientInfo> = {
  batter:   { id: 'batter',   label: 'Fermented Batter', color: '#f3f1ea', accent: '#c9c2b2', note: 'Heirloom rice and urad dal soaked & stone-ground, naturally fermented overnight for crisp edges and soft lift.', emoji: '🥣' },
  ghee:     { id: 'ghee',     label: 'A2 Desi Ghee',     color: '#f8e6b6', accent: '#e2a11b', note: 'Small-batch bilona cow ghee from Rayalaseema farms — nutty, golden, and rich in warm aroma.', emoji: '🧈' },
  podi:     { id: 'podi',     label: 'Curry-Leaf Podi',  color: '#6b7d39', accent: '#3d5220', note: 'Stone-roasted lentils, wild Srikalahasti curry leaves, and mild red spice — pure umami dust.', emoji: '🌿' },
  chilli:   { id: 'chilli',   label: 'Guntur Chilli',    color: '#fbe6e1', accent: '#b8382b', note: 'Sun-cured Andhra Sannam chilies prized for vibrant warmth and a sweet berry-like finish.', emoji: '🌶️' },
  turmeric: { id: 'turmeric', label: 'Turmeric',         color: '#fff0b8', accent: '#e2a11b', note: 'Freshly ground golden rhizome bringing earthy brightness and natural healing warmth.', emoji: '✨' },
  mustard:  { id: 'mustard',  label: 'Mustard Seeds',    color: '#ede7da', accent: '#4f4030', note: 'Popped hot in ghee at the start of every tadka to release crisp, nutty depth.', emoji: '⚫' },
  curry:    { id: 'curry',    label: 'Curry Leaves',     color: '#e2efd6', accent: '#4c7a2b', note: 'Fresh citrusy sprigs plucked daily — unmistakable perfume of every South Indian kitchen.', emoji: '🍃' },
  saffron:  { id: 'saffron',  label: 'Kashmiri Saffron', color: '#fff3e6', accent: '#e07b25', note: 'Hand-picked Pampore gold threads steeped in warm milk for luminous floral richness.', emoji: '🌼' },
  basmati:  { id: 'basmati',  label: 'Aged Basmati',     color: '#faf6ee', accent: '#c9b896', note: 'Two-year aged long-grain rice that steams feathery-light inside dough-sealed dum handis.', emoji: '🍚' },
  cardamom: { id: 'cardamom', label: 'Green Cardamom',   color: '#eef0e2', accent: '#8a9f4a', note: 'Fragrant Idukki pods lending delicate eucalyptus sweetness to biryanis, kaapi & desserts.', emoji: '🫛' },
  rose:     { id: 'rose',     label: 'Kannauj Rose',     color: '#fbeaf0', accent: '#b5566a', note: 'Hydro-distilled damask rose petals for delicate perfume without artificial syrup.', emoji: '🌹' },
  coffee:   { id: 'coffee',   label: 'Chikmagalur Roast',color: '#efe6dc', accent: '#5a3a22', note: 'Single-estate shade-grown arabica slow-dripped through traditional brass filters.', emoji: '☕' },
  onion:    { id: 'onion',    label: 'Caramel Shallots', color: '#f6e9ec', accent: '#8a4a6e', note: 'Sweet local shallots browned slowly for silky body and crisp golden birista garnish.', emoji: '🧅' },
  tamarind: { id: 'tamarind', label: 'Aged Tamarind',    color: '#efe2d8', accent: '#6e3d22', note: 'Tangy orchard pulp giving Andhra curries and pulihora their signature bright finish.', emoji: '🫙' },
  garlic:   { id: 'garlic',   label: 'Roasted Garlic',   color: '#f7f3eb', accent: '#b9b096', note: 'Slow-toasted cloves mellowed into sweet buttery warmth for bold marinades and naan.', emoji: '🧄' },
  coconut:  { id: 'coconut',  label: 'Fresh Coconut',    color: '#f6f7f2', accent: '#9cc58e', note: 'Grated daily for cool, velvety chutneys that balance Guntur chilli heat effortlessly.', emoji: '🥥' },
  nuts:     { id: 'nuts',     label: 'Toasted Cashews',  color: '#fbf3e4', accent: '#c99a45', note: 'Lightly roasted Andhra cashews & pistachios bringing creamy crunch and royal sheen.', emoji: '🥜' },
  herb:     { id: 'herb',     label: 'Mint & Coriander', color: '#e6f2e2', accent: '#2f7a32', note: 'Garden-fresh cooling herbs folded into layers of biryani, raita, and marinades.', emoji: '🌱' },
  cocoa:    { id: 'cocoa',    label: '70% Dark Cocoa',   color: '#ebe2dc', accent: '#4a2e22', note: 'Single-origin bittersweet couverture baked just until the center flows molten.', emoji: '🍫' },
  pepper:   { id: 'pepper',   label: 'Tellicherry Pepper',color: '#ecebe6', accent: '#3d3b33', note: 'Late-harvest Malabar berries cracked coarse for bright, piney spice heat.', emoji: '🫚' },
};

function getDishIngredients(item: MenuItemDTO): IngredientInfo[] {
  const txt = `${item.name} ${item.description} ${item.category}`.toLowerCase();
  const picks: string[] = [];

  if (txt.includes('dosa') || txt.includes('idli')) {
    picks.push('batter', 'ghee', 'podi', 'coconut', 'mustard', 'curry');
  } else if (txt.includes('biryani')) {
    picks.push('basmati', 'saffron', 'onion', 'herb', 'cardamom', 'ghee');
  } else if (txt.includes('lamb') || txt.includes('nihari') || txt.includes('prawn') || txt.includes('chicken')) {
    picks.push('chilli', 'garlic', 'turmeric', 'pepper', 'curry', 'ghee');
  } else if (txt.includes('satvik') || txt.includes('thali')) {
    picks.push('ghee', 'tamarind', 'curry', 'coconut', 'mustard', 'nuts');
  } else if (txt.includes('kaapi') || txt.includes('coffee')) {
    picks.push('coffee', 'cardamom', 'ghee', 'coconut');
  } else if (txt.includes('rasmalai') || txt.includes('lassi')) {
    picks.push('saffron', 'rose', 'cardamom', 'nuts', 'ghee');
  } else if (txt.includes('chocolate') || txt.includes('fondant')) {
    picks.push('cocoa', 'nuts', 'coffee', 'cardamom');
  } else if (txt.includes('dal') || txt.includes('paneer') || txt.includes('galouti')) {
    picks.push('ghee', 'turmeric', 'chilli', 'cardamom', 'nuts', 'herb');
  } else if (txt.includes('naan') || txt.includes('bread')) {
    picks.push('garlic', 'ghee', 'herb', 'mustard');
  } else if (txt.includes('mezze') || txt.includes('quinoa') || txt.includes('burrata')) {
    picks.push('herb', 'pepper', 'garlic', 'nuts', 'turmeric');
  } else {
    picks.push('turmeric', 'chilli', 'curry', 'mustard', 'ghee', 'herb');
  }

  return picks
    .slice(0, 6)
    .map((k) => INGREDIENT_BANK[k])
    .filter(Boolean);
}

function getOriginLabel(item: MenuItemDTO): string {
  const t = `${item.name} ${item.description}`.toLowerCase();
  if (t.includes('rayalaseema') || t.includes('guntur')) return 'RAYALASEEMA · ANDHRA';
  if (t.includes('nellore')) return 'NELLORE COAST · ANDHRA';
  if (t.includes('tirupati') || t.includes('srikalahasti') || t.includes('satvik')) return 'SRIKALAHASTI · TIRUPATI';
  if (t.includes('kumbakonam')) return 'KUMBAKONAM · TAMIL NADU';
  if (t.includes('biryani') || t.includes('nihari')) return 'HYDERABAD & DECCAN';
  if (t.includes('galouti') || t.includes('dal g7')) return 'LUCKNOW & AWADH';
  if (t.includes('saffron') || t.includes('rasmalai')) return 'KASHMIR & ROYAL INDIA';
  if (t.includes('harissa') || t.includes('mezze') || t.includes('burrata') || t.includes('risotto')) return 'GLOBAL GRILL & CAFE';
  return 'G7 SIGNATURE KITCHEN';
}

function getNewToItCopy(item: MenuItemDTO): string {
  const t = `${item.name}`.toLowerCase();
  if (t.includes('dosa')) return 'A golden, paper-crisp rice-and-lentil crepe finished in pure A2 ghee and dusted with aromatic spiced lentil podi.';
  if (t.includes('biryani')) return 'Fragrant aged basmati layered with marinated herbs, saffron milk, and slow-steamed beneath a flaky sealed crust.';
  if (t.includes('satvik') || t.includes('thali')) return 'A wholesome, balanced South Indian feast platter prepared strictly without onion or garlic — bright, soothing, and pure.';
  if (t.includes('lamb')) return 'Succulent bone-in lamb chops rubbed with smoky Guntur spices and flame-seared in a traditional clay tandoor.';
  if (t.includes('dal')) return 'Creamy whole black lentils simmered overnight on gentle embers and finished with white butter and warm tomato.';
  if (t.includes('rasmalai')) return 'Pillowy milk-cheese dumplings soaked in chilled saffron rabri with crushed pistachio and delicate rose perfume.';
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

  const [activeIngr, setActiveIngr] = useState<IngredientInfo | null>(null);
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

  const ingredients = useMemo(() => (item ? getDishIngredients(item) : []), [item]);

  const pairingDishes = useMemo(() => {
    if (!item) return [];
    const others = allItems.filter((d) => d.id !== item.id && d.available);
    const preferred = others.filter(
      (d) =>
        d.course === 'beverage' ||
        d.course === 'bread' ||
        d.course === 'dessert' ||
        d.course === 'starter'
    );
    return (preferred.length >= 2 ? preferred : others).slice(0, 4);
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
            {/* Floating Close Button */}
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white/95 border border-[#ebe6dc] hover:border-[#173212] text-[#173212] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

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
                    const isOn = activeIngr?.id === ing.id;
                    return (
                      <button
                        key={ing.id}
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
                          {ing.label}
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
                            backgroundColor: ing.color,
                            borderColor: isOn ? '#173212' : ing.accent,
                          }}
                          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center text-lg sm:text-xl shadow-[5px_7px_10px_-3px_rgba(0,0,0,0.22)] shrink-0"
                        >
                          <span aria-hidden="true">{ing.emoji}</span>
                        </motion.span>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Ingredient Explanation Box (.ingr-note) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIngr?.id || 'hint'}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="mt-2.5 min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-[#faf8f4] border border-[#ebe6dc] text-[12px] leading-snug text-[#4b4840]"
                  >
                    {activeIngr ? (
                      <>
                        <b className="text-[#173212]">{activeIngr.label}:</b>{' '}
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
                  {item.isVeg && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded bg-[#1f8a4c] text-white">
                      VEG
                    </span>
                  )}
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
                            'py-2 px-2 rounded-full text-xs font-semibold transition-all cursor-pointer border',
                            active
                              ? isHot
                                ? 'bg-[#fbe6e1] text-[#b8382b] border-[#d56a5c]/60 shadow-sm'
                                : 'bg-[#173212] text-[#f3dc9f] border-[#173212] shadow-sm'
                              : isHot
                              ? 'bg-[#fbe6e1]/55 text-[#b8382b]/80 border-transparent hover:border-[#d56a5c]/40'
                              : 'bg-[#f6f2ea] text-[#4b4840] border-transparent hover:border-[#bf8d30]/50'
                          )}
                        >
                          {opt.display}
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
