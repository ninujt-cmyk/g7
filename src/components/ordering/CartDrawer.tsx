'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  calculateOrderPricing,
  formatINR,
  FULFILLMENT_META,
  PROMO_CODES,
  type MenuItemDTO,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { FssaiMark } from './DietaryBadge';

interface CartDrawerProps {
  upsellItems?: MenuItemDTO[];
  onProceedToCheckout: () => void;
}

const TIP_OPTIONS = [0, 30, 50, 100];

export function CartDrawer({
  upsellItems = [],
  onProceedToCheckout,
}: CartDrawerProps) {
  const {
    items,
    fulfillmentType,
    isCartOpen,
    setCartOpen,
    incrementItem,
    decrementItem,
    removeItem,
    addItem,
    clearCart,
    cutleryRequested,
    setCutleryRequested,
    promoCode,
    setPromoCode,
    tipAmount,
    setTipAmount,
    getSubtotal,
    getTotalItems,
    getEstimatedPrepMinutes,
  } = useFoodCartStore();

  const [promoInput, setPromoInput] = useState(promoCode);
  const subtotal = getSubtotal();
  const totalItems = getTotalItems();
  const etaMinutes = getEstimatedPrepMinutes();

  const pricing = useMemo(
    () =>
      calculateOrderPricing({
        subtotal,
        fulfillmentType,
        promoCode,
        tipAmount,
      }),
    [subtotal, fulfillmentType, promoCode, tipAmount]
  );

  // Group items by kitchen
  const groupedByKitchen = useMemo(() => {
    const map = new Map<string, typeof items>();
    for (const item of items) {
      const list = map.get(item.restaurantName) || [];
      list.push(item);
      map.set(item.restaurantName, list);
    }
    return Array.from(map.entries());
  }, [items]);

  // Suggest items not already in cart (beverages / desserts / starters)
  const smartUpsells = useMemo(() => {
    const inCartIds = new Set(items.map((i) => i.menuItemId));
    return upsellItems
      .filter(
        (u) =>
          u.available &&
          !inCartIds.has(u.id) &&
          (u.course === 'beverage' ||
            u.course === 'dessert' ||
            u.course === 'bread' ||
            u.featured)
      )
      .slice(0, 4);
  }, [upsellItems, items]);

  const handleApplyPromo = (codeOverride?: string) => {
    const target = (codeOverride ?? promoInput).trim().toUpperCase();
    setPromoInput(target);
    setPromoCode(target);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-[440px] p-0 flex flex-col bg-g7-ivory border-l border-g7-gold/30"
      >
        {/* Header */}
        <SheetHeader className="px-5 py-4 bg-g7-charcoal text-g7-ivory shrink-0 border-b border-g7-gold/30 text-left space-y-1">
          <div className="flex items-center justify-between pr-6">
            <SheetTitle className="font-serif text-2xl font-normal text-g7-ivory flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-g7-gold" />
              Your Dining Bag
            </SheetTitle>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-g7-ivory/60 hover:text-g7-gold transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <SheetDescription className="text-xs text-g7-ivory/70">
            {totalItems > 0
              ? `${totalItems} item${totalItems > 1 ? 's' : ''} · ${FULFILLMENT_META[fulfillmentType].label} · Est. ${etaMinutes} min`
              : 'Handcrafted culinary delights from G7 Hotels kitchens'}
          </SheetDescription>
        </SheetHeader>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-g7-gold/15 border border-g7-gold/30 flex items-center justify-center mb-5">
              <Utensils className="w-9 h-9 text-g7-gold-dark" />
            </div>
            <h3 className="font-serif text-2xl text-g7-charcoal mb-2">
              Your bag awaits
            </h3>
            <p className="text-sm text-g7-charcoal/65 max-w-[260px] mb-6 leading-relaxed">
              Explore 100% Pure Veg dishes from G7 Tiffins & Morning Kitchen, G7 Pure Veg Spice House & G7 Beverages & Creamery.
            </p>
            <Link
              href="/order"
              onClick={() => setCartOpen(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-g7-charcoal text-g7-ivory hover:bg-g7-gold hover:text-g7-charcoal font-medium text-sm transition-all"
            >
              Browse Full Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Free Delivery Progress Banner */}
            {fulfillmentType === 'DELIVERY' && (
              <div className="px-5 py-2.5 bg-g7-emerald/10 border-b border-g7-emerald/20 text-xs flex items-center gap-2 text-g7-emerald shrink-0">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                {pricing.freeDeliveryUnlocked ? (
                  <span className="font-medium">
                    Complimentary local delivery unlocked!
                  </span>
                ) : (
                  <span>
                    Add <strong>{formatINR(pricing.amountForFreeDelivery)}</strong> more for free local delivery.
                  </span>
                )}
              </div>
            )}

            {/* Scrollable Bag Contents */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {groupedByKitchen.map(([kitchenName, kitchenItems]) => (
                <div key={kitchenName} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="h-px flex-1 bg-g7-gold/30" />
                    <span className="text-[11px] uppercase tracking-[0.16em] text-g7-gold-dark font-semibold whitespace-nowrap">
                      {kitchenName}
                    </span>
                    <span className="h-px flex-1 bg-g7-gold/30" />
                  </div>

                  <div className="bg-white rounded-2xl border border-g7-ivory-dark divide-y divide-g7-ivory-dark overflow-hidden shadow-sm">
                    {kitchenItems.map((ci) => (
                      <div key={ci.cartKey} className="p-3.5 flex gap-3">
                        <img
                          src={ci.image}
                          alt={ci.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-g7-ivory-dark"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-1.5 min-w-0">
                              <FssaiMark isVeg={ci.isVeg} size="xs" className="mt-1" />
                              <h4 className="font-medium text-sm text-g7-charcoal leading-snug line-clamp-1">
                                {ci.name}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(ci.cartKey)}
                              aria-label={`Remove ${ci.name}`}
                              className="text-g7-charcoal/35 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Customization Meta */}
                          <div className="mt-0.5 space-y-0.5 text-[11px] text-g7-charcoal/60">
                            {ci.variant && <p>{ci.variant.name}</p>}
                            {ci.addons.length > 0 && (
                              <p>+ {ci.addons.map((a) => a.name).join(', ')}</p>
                            )}
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {ci.isJain && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-g7-emerald font-medium">
                                  Jain / Satvik
                                </span>
                              )}
                              {ci.spiceLevel && (
                                <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 font-medium">
                                  {ci.spiceLevel}
                                </span>
                              )}
                            </div>
                            {ci.specialNote && (
                              <p className="italic text-g7-charcoal/55">
                                “{ci.specialNote}”
                              </p>
                            )}
                          </div>

                          {/* Price + Stepper */}
                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="font-semibold text-sm text-g7-charcoal">
                              {formatINR(ci.unitTotal * ci.quantity)}
                            </span>
                            <div className="inline-flex items-center rounded-full border border-g7-gold/50 bg-g7-ivory overflow-hidden">
                              <button
                                type="button"
                                onClick={() => decrementItem(ci.cartKey)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-g7-gold/20 cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3 text-g7-charcoal" />
                              </button>
                              <span className="min-w-[22px] text-center text-xs font-semibold text-g7-charcoal">
                                {ci.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementItem(ci.cartKey)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-g7-gold/20 cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3 text-g7-charcoal" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Complete Your Meal Upsell Strip */}
              {smartUpsells.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-g7-charcoal/70 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-g7-gold-dark" />
                    Pair With Your Meal
                  </p>
                  <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-1 px-1">
                    {smartUpsells.map((u) => (
                      <div
                        key={u.id}
                        className="min-w-[165px] bg-white border border-g7-ivory-dark rounded-xl p-2 flex flex-col justify-between shadow-sm shrink-0"
                      >
                        <div className="flex gap-2 items-center">
                          <img
                            src={u.image}
                            alt={u.name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-g7-charcoal line-clamp-1">
                              {u.name}
                            </p>
                            <p className="text-xs font-semibold text-g7-gold-dark">
                              {formatINR(u.price)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              item: u,
                              variant: u.variants?.[0] || null,
                              addons: [],
                              quantity: 1,
                            })
                          }
                          className="mt-2 w-full py-1 rounded-lg bg-g7-ivory hover:bg-g7-gold hover:text-g7-charcoal text-xs font-semibold text-g7-charcoal border border-g7-gold/30 transition-colors cursor-pointer"
                        >
                          + Quick Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Promo Code Box */}
              <div className="bg-white rounded-2xl border border-g7-ivory-dark p-3.5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-g7-charcoal/70 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-g7-gold-dark" />
                  Apply Dining Privilege
                </p>
                <div className="flex gap-2">
                  <Input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="DIRECT10, FIRSTFEAST..."
                    className="h-9 text-xs bg-g7-ivory/60 border-g7-gold/30 uppercase"
                  />
                  {promoCode && pricing.promoValid ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPromoCode('');
                        setPromoInput('');
                      }}
                      className="px-3 h-9 rounded-md border border-g7-ivory-dark text-xs font-medium text-g7-charcoal/70 hover:text-rose-600 cursor-pointer flex items-center gap-1"
                    >
                      <X className="w-3 h-3" />
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApplyPromo()}
                      className="px-4 h-9 rounded-md bg-g7-charcoal text-g7-gold text-xs font-semibold hover:bg-g7-charcoal-light cursor-pointer"
                    >
                      Apply
                    </button>
                  )}
                </div>
                {promoCode && (
                  <p
                    className={cn(
                      'text-[11px] flex items-center gap-1',
                      pricing.promoValid ? 'text-emerald-700' : 'text-amber-700'
                    )}
                  >
                    {pricing.promoValid && <Check className="w-3 h-3" />}
                    {pricing.promoMessage}
                  </p>
                )}
                {!pricing.promoValid && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {Object.values(PROMO_CODES).map((p) => (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => handleApplyPromo(p.code)}
                        className="text-[10px] px-2 py-1 rounded-full bg-g7-ivory border border-g7-gold/30 text-g7-charcoal/80 hover:border-g7-gold hover:bg-g7-gold/15 transition-colors cursor-pointer"
                      >
                        {p.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Eco Cutlery & Staff Appreciation Tip */}
              <div className="bg-white rounded-2xl border border-g7-ivory-dark p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-g7-charcoal">
                      Include eco-friendly cutlery
                    </p>
                    <p className="text-[11px] text-g7-charcoal/55">
                      Help G7 reduce single-use waste
                    </p>
                  </div>
                  <Switch
                    checked={cutleryRequested}
                    onCheckedChange={setCutleryRequested}
                  />
                </div>
                <div className="pt-2 border-t border-g7-ivory-dark">
                  <p className="text-xs font-semibold text-g7-charcoal mb-2 flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-g7-gold-dark" />
                    Thank your hospitality valet (optional)
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {TIP_OPTIONS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTipAmount(t)}
                        className={cn(
                          'py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                          tipAmount === t
                            ? 'bg-g7-charcoal text-g7-gold border-g7-gold'
                            : 'bg-g7-ivory/60 text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
                        )}
                      >
                        {t === 0 ? 'None' : formatINR(t)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bill Details */}
              <div className="bg-white rounded-2xl border border-g7-ivory-dark p-4 space-y-2 text-sm">
                <div className="flex justify-between text-g7-charcoal/75">
                  <span>Item Subtotal</span>
                  <span>{formatINR(pricing.subtotal)}</span>
                </div>
                {pricing.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Privilege Discount ({promoCode})</span>
                    <span>− {formatINR(pricing.discount)}</span>
                  </div>
                )}
                {pricing.packagingFee > 0 && (
                  <div className="flex justify-between text-g7-charcoal/75">
                    <span>Eco Gourmet Packaging</span>
                    <span>{formatINR(pricing.packagingFee)}</span>
                  </div>
                )}
                {fulfillmentType === 'DELIVERY' && (
                  <div className="flex justify-between text-g7-charcoal/75">
                    <span>Local Valet Delivery</span>
                    <span className={pricing.deliveryFee === 0 ? 'text-emerald-700 font-medium' : ''}>
                      {pricing.deliveryFee === 0 ? 'FREE' : formatINR(pricing.deliveryFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-g7-charcoal/75">
                  <span>Restaurant GST (5%)</span>
                  <span>{formatINR(pricing.gstAmount)}</span>
                </div>
                {pricing.tipAmount > 0 && (
                  <div className="flex justify-between text-g7-charcoal/75">
                    <span>Valet Appreciation</span>
                    <span>{formatINR(pricing.tipAmount)}</span>
                  </div>
                )}
                <div className="pt-2.5 border-t border-g7-gold/25 flex justify-between font-semibold text-base text-g7-charcoal">
                  <span>To Pay</span>
                  <span>{formatINR(pricing.totalAmount)}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-dashed border-g7-ivory-dark flex items-center gap-1.5 text-[11px] text-g7-gold-dark font-medium">
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    Earn <strong>+{pricing.loyaltyPointsEarned} G7 Rewards points</strong> on this direct order
                  </span>
                </div>
              </div>
            </div>

            {/* Sticky Checkout Button */}
            <div className="p-4 bg-white border-t border-g7-gold/25 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onProceedToCheckout();
                }}
                className="w-full h-12 rounded-full bg-g7-charcoal text-g7-ivory hover:bg-g7-charcoal-light px-5 flex items-center justify-between font-semibold text-sm shadow-xl border border-g7-gold/50 transition-all cursor-pointer active:scale-[0.99]"
              >
                <span className="flex items-center gap-2">
                  <span>Proceed to Checkout</span>
                </span>
                <span className="flex items-center gap-1.5 text-g7-gold">
                  {formatINR(pricing.totalAmount)}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
