'use client';

import React, { useEffect, useState } from 'react';
import { Clock, Flame, Leaf, Minus, Plus, Sparkles, UtensilsCrossed } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  formatINR,
  type DishVariant,
  type MenuItemDTO,
  type SelectedAddon,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { FssaiMark, JainChip, SpiceMeter } from './DietaryBadge';
import { toast } from '@/hooks/use-toast';

interface DishCustomizeModalProps {
  item: MenuItemDTO | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SPICE_OPTIONS: Array<'Mild' | 'Medium' | 'Guntur Fiery'> = [
  'Mild',
  'Medium',
  'Guntur Fiery',
];

export function DishCustomizeModal({
  item,
  open,
  onOpenChange,
}: DishCustomizeModalProps) {
  const { addItem } = useFoodCartStore();

  const [selectedVariant, setSelectedVariant] = useState<DishVariant | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [spiceLevel, setSpiceLevel] = useState<'Mild' | 'Medium' | 'Guntur Fiery'>('Medium');
  const [isJain, setIsJain] = useState(false);
  const [specialNote, setSpecialNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item && open) {
      setSelectedVariant(item.variants?.[0] || null);
      setSelectedAddons([]);
      setSpiceLevel(
        item.spicy >= 3 ? 'Guntur Fiery' : item.spicy === 2 ? 'Medium' : 'Mild'
      );
      setIsJain(false);
      setSpecialNote('');
      setQuantity(1);
    }
  }, [item, open]);

  if (!item) return null;

  const toggleAddon = (addon: { id: string; name: string; price: number }) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, { id: addon.id, name: addon.name, price: addon.price }]
    );
  };

  const variantDelta = selectedVariant ? selectedVariant.priceDelta : 0;
  const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + variantDelta + addonTotal;
  const totalPrice = unitPrice * quantity;

  const handleConfirmAdd = () => {
    addItem({
      item,
      variant: selectedVariant,
      addons: selectedAddons,
      spiceLevel: item.spicy > 0 ? spiceLevel : null,
      isJain,
      specialNote,
      quantity,
    });
    toast({
      title: 'Added to your G7 bag',
      description: `${quantity} × ${item.name}${selectedVariant ? ` (${selectedVariant.name})` : ''}`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[580px] p-0 overflow-hidden bg-g7-ivory border-g7-gold/30 max-h-[90vh] flex flex-col">
        {/* Hero Image */}
        <div className="relative h-52 sm:h-60 w-full shrink-0 overflow-hidden bg-g7-charcoal">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <FssaiMark isVeg={item.isVeg} isEgg={item.isEgg} />
              <span className="text-[11px] uppercase tracking-[0.16em] text-g7-gold font-semibold">
                {item.restaurantName}
              </span>
              {item.isJainAvailable && <JainChip compact />}
            </div>
            <DialogHeader className="text-left space-y-0">
              <DialogTitle className="font-serif text-2xl sm:text-3xl text-white leading-tight font-normal">
                {item.name}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Customize {item.name} before adding it to your food order bag.
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-5 space-y-6 flex-1">
          <div>
            <p className="text-sm text-g7-charcoal/80 leading-relaxed">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-g7-charcoal/65">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-g7-gold-dark" />
                {item.prepTimeMinutes} min prep
              </span>
              {item.servingSize && (
                <span className="inline-flex items-center gap-1">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-g7-gold-dark" />
                  {item.servingSize}
                </span>
              )}
              {item.calories && <span>{item.calories} kcal</span>}
              <SpiceMeter level={item.spicy} />
            </div>
            {item.allergens.length > 0 && (
              <p className="mt-2 text-[11px] text-amber-800/90 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1.5 inline-block">
                Contains: {item.allergens.join(', ')}
              </p>
            )}
          </div>

          {/* Portion / Variant Selector */}
          {item.variants.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-serif text-lg text-g7-charcoal">
                Select Portion
              </h4>
              <div className="grid gap-2">
                {item.variants.map((variant) => {
                  const active = selectedVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={cn(
                        'flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all cursor-pointer text-left',
                        active
                          ? 'bg-white border-g7-gold ring-1 ring-g7-gold shadow-sm'
                          : 'bg-white/60 border-g7-ivory-dark hover:border-g7-gold/50'
                      )}
                    >
                      <span className="flex items-center gap-2.5 font-medium text-g7-charcoal">
                        <span
                          className={cn(
                            'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                            active ? 'border-g7-gold' : 'border-g7-charcoal/30'
                          )}
                        >
                          {active && (
                            <span className="w-2 h-2 rounded-full bg-g7-gold" />
                          )}
                        </span>
                        {variant.name}
                      </span>
                      <span className="font-semibold text-g7-charcoal">
                        {formatINR(item.price + variant.priceDelta)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Spice Preference */}
          {item.spicy > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-serif text-lg text-g7-charcoal flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-600" />
                Spice Preference
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {SPICE_OPTIONS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSpiceLevel(lvl)}
                    className={cn(
                      'py-2 px-2 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer',
                      spiceLevel === lvl
                        ? 'bg-g7-charcoal text-g7-gold border-g7-gold shadow-sm'
                        : 'bg-white text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
                    )}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Satvik / Jain Toggle */}
          {item.isJainAvailable && (
            <div className="flex items-center justify-between gap-4 bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-4 py-3">
              <div className="flex items-start gap-2.5">
                <Leaf className="w-4 h-4 text-g7-emerald mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-g7-emerald">
                    Prepare Satvik / Jain Style
                  </p>
                  <p className="text-xs text-g7-charcoal/65">
                    Strictly prepared without onion, garlic, or root vegetables.
                  </p>
                </div>
              </div>
              <Switch checked={isJain} onCheckedChange={setIsJain} />
            </div>
          )}

          {/* Paid Add-ons */}
          {item.addons.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-serif text-lg text-g7-charcoal">
                Enhance Your Plate
              </h4>
              <div className="bg-white rounded-xl border border-g7-ivory-dark divide-y divide-g7-ivory-dark">
                {item.addons.map((addon) => {
                  const checked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <label
                      key={addon.id}
                      className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-g7-ivory/50 transition-colors"
                    >
                      <span className="flex items-center gap-3 text-sm text-g7-charcoal">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleAddon(addon)}
                          className="border-g7-gold/60 data-[state=checked]:bg-g7-gold data-[state=checked]:border-g7-gold data-[state=checked]:text-g7-charcoal"
                        />
                        <FssaiMark isVeg={addon.isVeg} size="xs" />
                        <span>{addon.name}</span>
                      </span>
                      <span className="text-sm font-medium text-g7-charcoal/80">
                        {addon.price > 0 ? `+ ${formatINR(addon.price)}` : 'Free'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Pairing Hint */}
          {item.pairings.length > 0 && (
            <div className="bg-g7-charcoal/5 border border-g7-gold/25 rounded-xl px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-g7-gold-dark font-semibold flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Sommelier & Chef Pairing
              </p>
              <p className="text-sm text-g7-charcoal/80">
                Best enjoyed with {item.pairings.join(' • ')}
              </p>
            </div>
          )}

          {/* Chef Note */}
          <div className="space-y-2">
            <label
              htmlFor="chef-note"
              className="font-serif text-lg text-g7-charcoal block"
            >
              Special Request for Chef
            </label>
            <Textarea
              id="chef-note"
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              placeholder="e.g., Less oil, extra crispy, dressing on the side, allergy alert..."
              className="bg-white border-g7-gold/25 focus-visible:ring-g7-gold text-sm resize-none"
              rows={2}
              maxLength={200}
            />
          </div>
        </div>

        {/* Sticky Footer Action */}
        <div className="px-5 py-4 bg-white border-t border-g7-gold/25 flex items-center gap-3 shrink-0">
          <div className="inline-flex items-center bg-g7-ivory border border-g7-gold/30 rounded-full overflow-hidden">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-11 flex items-center justify-center hover:bg-g7-ivory-dark transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4 text-g7-charcoal" />
            </button>
            <span className="min-w-[30px] text-center font-semibold text-sm text-g7-charcoal">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              className="w-10 h-11 flex items-center justify-center hover:bg-g7-ivory-dark transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4 text-g7-charcoal" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmAdd}
            className="flex-1 h-11 rounded-full bg-g7-charcoal text-g7-ivory hover:bg-g7-charcoal-light font-semibold text-sm px-5 flex items-center justify-between transition-all shadow-lg border border-g7-gold/40 cursor-pointer active:scale-[0.99]"
          >
            <span>Add to Order</span>
            <span className="text-g7-gold font-semibold">
              {formatINR(totalPrice)}
            </span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
