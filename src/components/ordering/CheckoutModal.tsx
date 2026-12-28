'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Award,
  Banknote,
  BedDouble,
  Clock,
  CreditCard,
  Loader2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  calculateOrderPricing,
  formatINR,
  FULFILLMENT_META,
  type FoodPaymentMethod,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { toast } from '@/hooks/use-toast';

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SCHEDULE_SLOTS = [
  'In 45 mins',
  'In 1 hour',
  'Today, 1:00 PM',
  'Today, 1:30 PM',
  'Today, 7:30 PM',
  'Today, 8:30 PM',
  'Today, 9:30 PM',
];

export function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  const router = useRouter();
  const {
    items,
    fulfillmentType,
    roomNumber,
    setRoomNumber,
    tableNumber,
    setTableNumber,
    deliveryPincode,
    setDeliveryPincode,
    isScheduled,
    scheduledFor,
    setSchedule,
    cutleryRequested,
    promoCode,
    tipAmount,
    getSubtotal,
    clearCart,
    addRecentOrderNumber,
  } = useFoodCartStore();

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryLandmark, setDeliveryLandmark] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<FoodPaymentMethod>(
    fulfillmentType === 'IN_ROOM' ? 'CHARGE_TO_ROOM' : 'UPI_RAZORPAY'
  );
  const [submitting, setSubmitting] = useState(false);

  const subtotal = getSubtotal();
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

  const paymentOptions: Array<{
    id: FoodPaymentMethod;
    label: string;
    subtitle: string;
    icon: React.ElementType;
    show: boolean;
  }> = [
    {
      id: 'UPI_RAZORPAY',
      label: 'UPI (GPay, PhonePe, Paytm)',
      subtitle: 'Instant payment via Razorpay gateway',
      icon: Smartphone,
      show: true,
    },
    {
      id: 'CARD_RAZORPAY',
      label: 'Credit / Debit Card',
      subtitle: 'Visa, Mastercard, RuPay & Netbanking',
      icon: CreditCard,
      show: true,
    },
    {
      id: 'CHARGE_TO_ROOM',
      label: 'Charge to Room Folio',
      subtitle: 'Settle at checkout — for staying guests',
      icon: BedDouble,
      show: fulfillmentType === 'IN_ROOM' || fulfillmentType === 'DINE_IN',
    },
    {
      id: 'PAY_ON_DELIVERY',
      label:
        fulfillmentType === 'PICKUP'
          ? 'Pay at Pickup Desk'
          : fulfillmentType === 'DINE_IN'
          ? 'Pay at Table'
          : 'Cash / Card on Delivery',
      subtitle: 'Pay with UPI, card, or cash on receipt',
      icon: Banknote,
      show: true,
    },
  ];

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fulfillmentType,
          paymentMethod,
          guestName,
          guestPhone,
          guestEmail: guestEmail || undefined,
          roomNumber: fulfillmentType === 'IN_ROOM' ? roomNumber : undefined,
          tableNumber: fulfillmentType === 'DINE_IN' ? tableNumber : undefined,
          deliveryAddress:
            fulfillmentType === 'DELIVERY' ? deliveryAddress : undefined,
          deliveryPincode:
            fulfillmentType === 'DELIVERY' ? deliveryPincode : undefined,
          deliveryLandmark:
            fulfillmentType === 'DELIVERY' ? deliveryLandmark : undefined,
          isScheduled,
          scheduledFor: isScheduled ? scheduledFor || SCHEDULE_SLOTS[0] : undefined,
          cutleryRequested,
          specialInstructions: specialInstructions || undefined,
          promoCode: pricing.promoValid ? promoCode : undefined,
          tipAmount,
          items: items.map((ci) => ({
            menuItemId: ci.menuItemId,
            quantity: ci.quantity,
            variantId: ci.variant?.id || null,
            addonIds: ci.addons.map((a) => a.id),
            spiceLevel: ci.spiceLevel,
            isJain: ci.isJain,
            specialNote: ci.specialNote || undefined,
          })),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        toast({
          title: 'Could not place order',
          description:
            result.error?.message || 'Please review your details and try again.',
          variant: 'destructive',
        });
        return;
      }

      const orderNumber = result.data.orderNumber;
      addRecentOrderNumber(orderNumber);
      clearCart();
      onOpenChange(false);

      toast({
        title: `Order ${orderNumber} Confirmed!`,
        description: result.paymentMeta
          ? 'Reserved at the G7 Culinary Desk. Live Razorpay checkout awaits production keys.'
          : 'Our chefs have received your order and begun preparing.',
      });

      router.push(`/order/track/${orderNumber}`);
    } catch (error) {
      console.error('Order submit error:', error);
      toast({
        title: 'Network error',
        description: 'Please check your connection or call +91 94917 08080.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[680px] p-0 overflow-hidden bg-g7-ivory border-g7-gold/35 max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 bg-g7-charcoal text-g7-ivory border-b border-g7-gold/30 shrink-0">
          <DialogHeader className="text-left space-y-1">
            <DialogTitle className="font-serif text-2xl sm:text-3xl font-normal text-g7-ivory">
              Complete Your Order
            </DialogTitle>
            <DialogDescription className="text-xs text-g7-gold">
              {FULFILLMENT_META[fulfillmentType].label} · {items.reduce((s, i) => s + i.quantity, 0)} items · Total {formatINR(pricing.totalAmount)}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handlePlaceOrder} className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Guest Details */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-g7-charcoal">Guest Details</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="guest-name" className="text-xs text-g7-charcoal/80">
                  Full Name *
                </Label>
                <Input
                  id="guest-name"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g., Arjun Reddy"
                  className="bg-white border-g7-gold/30"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="guest-phone" className="text-xs text-g7-charcoal/80">
                  Mobile Number (WhatsApp updates) *
                </Label>
                <Input
                  id="guest-phone"
                  required
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="bg-white border-g7-gold/30"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="guest-email" className="text-xs text-g7-charcoal/80">
                Email (optional — for GST invoice)
              </Label>
              <Input
                id="guest-email"
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="name@example.com"
                className="bg-white border-g7-gold/30"
              />
            </div>
          </div>

          {/* Dynamic Fulfillment Details */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-g7-charcoal">
              {FULFILLMENT_META[fulfillmentType].label} Details
            </h4>

            {fulfillmentType === 'IN_ROOM' && (
              <div className="space-y-1.5">
                <Label htmlFor="room-no" className="text-xs text-g7-charcoal/80">
                  Room / Suite Number *
                </Label>
                <Input
                  id="room-no"
                  required
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="e.g., 302 or Royal Suite 01"
                  className="bg-white border-g7-gold/30"
                />
              </div>
            )}

            {fulfillmentType === 'DINE_IN' && (
              <div className="space-y-1.5">
                <Label htmlFor="table-no" className="text-xs text-g7-charcoal/80">
                  Table Number *
                </Label>
                <Input
                  id="table-no"
                  required
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="e.g., G7-07 or Family Hall 04"
                  className="bg-white border-g7-gold/30"
                />
              </div>
            )}

            {fulfillmentType === 'PICKUP' && (
              <div className="bg-white rounded-xl border border-g7-gold/30 p-3.5 text-sm text-g7-charcoal/80">
                <p className="font-semibold text-g7-charcoal">
                  Pickup Location: G7 Hotels Main Lobby / Express Takeaway Desk
                </p>
                <p className="text-xs text-g7-charcoal/65 mt-0.5">
                  Merlapaka Toll Plaza, Yerpedu, Srikalahasti, AP – 517619
                </p>
              </div>
            )}

            {fulfillmentType === 'DELIVERY' && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="del-addr" className="text-xs text-g7-charcoal/80">
                    Delivery Address *
                  </Label>
                  <Textarea
                    id="del-addr"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="House / Flat No., Building, Street, Area"
                    rows={2}
                    className="bg-white border-g7-gold/30 resize-none"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="del-pin" className="text-xs text-g7-charcoal/80">
                      Pincode *
                    </Label>
                    <Input
                      id="del-pin"
                      required
                      value={deliveryPincode}
                      onChange={(e) =>
                        setDeliveryPincode(e.target.value.replace(/\D/g, '').slice(0, 6))
                      }
                      placeholder="517619"
                      className="bg-white border-g7-gold/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="del-land" className="text-xs text-g7-charcoal/80">
                      Landmark (optional)
                    </Label>
                    <Input
                      id="del-land"
                      value={deliveryLandmark}
                      onChange={(e) => setDeliveryLandmark(e.target.value)}
                      placeholder="Near temple road / gate"
                      className="bg-white border-g7-gold/30"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ASAP vs Schedule */}
            <div className="pt-2 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSchedule(false)}
                  className={cn(
                    'py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer',
                    !isScheduled
                      ? 'bg-g7-charcoal text-g7-gold border-g7-gold'
                      : 'bg-white text-g7-charcoal/75 border-g7-ivory-dark'
                  )}
                >
                  <Clock className="w-4 h-4" />
                  ASAP ({FULFILLMENT_META[fulfillmentType].etaLabel})
                </button>
                <button
                  type="button"
                  onClick={() => setSchedule(true, scheduledFor || SCHEDULE_SLOTS[0])}
                  className={cn(
                    'py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer',
                    isScheduled
                      ? 'bg-g7-charcoal text-g7-gold border-g7-gold'
                      : 'bg-white text-g7-charcoal/75 border-g7-ivory-dark'
                  )}
                >
                  <Clock className="w-4 h-4" />
                  Schedule Time
                </button>
              </div>
              {isScheduled && (
                <div className="flex flex-wrap gap-1.5">
                  {SCHEDULE_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSchedule(true, slot)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                        scheduledFor === slot
                          ? 'bg-g7-gold text-g7-charcoal border-g7-gold'
                          : 'bg-white text-g7-charcoal/75 border-g7-ivory-dark hover:border-g7-gold/50'
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-g7-charcoal">Payment Method</h4>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {paymentOptions
                .filter((p) => p.show)
                .map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={cn(
                        'text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer',
                        active
                          ? 'bg-white border-g7-gold ring-1 ring-g7-gold shadow-sm'
                          : 'bg-white/60 border-g7-ivory-dark hover:border-g7-gold/50'
                      )}
                    >
                      <div
                        className={cn(
                          'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
                          active
                            ? 'bg-g7-charcoal text-g7-gold'
                            : 'bg-g7-ivory text-g7-charcoal/60'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-g7-charcoal leading-tight">
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-g7-charcoal/60 mt-0.5">
                          {opt.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
            </div>
            {(paymentMethod === 'UPI_RAZORPAY' ||
              paymentMethod === 'CARD_RAZORPAY') && (
              <p className="text-[11px] text-g7-charcoal/65 bg-g7-charcoal/5 border border-g7-gold/25 rounded-lg px-3 py-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-g7-emerald shrink-0" />
                Secured for Razorpay checkout. In this demo environment, your order is reserved and confirmed at the culinary desk with payment marked pending until live gateway keys are connected.
              </p>
            )}
          </div>

          {/* Delivery / Order Instructions */}
          <div className="space-y-1.5">
            <Label htmlFor="order-note" className="text-xs text-g7-charcoal/80">
              Additional Instructions (optional)
            </Label>
            <Input
              id="order-note"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g., Ring gently, baby sleeping / Birthday message on box"
              className="bg-white border-g7-gold/30"
            />
          </div>

          {/* Compact Final Bill */}
          <div className="bg-white rounded-2xl border border-g7-gold/30 p-4 space-y-1.5 text-sm">
            <div className="flex justify-between text-g7-charcoal/70 text-xs">
              <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span>{formatINR(pricing.subtotal)}</span>
            </div>
            {pricing.discount > 0 && (
              <div className="flex justify-between text-emerald-700 text-xs font-medium">
                <span>Discount ({promoCode})</span>
                <span>− {formatINR(pricing.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-g7-charcoal/70 text-xs">
              <span>GST (5%), Packaging & Delivery</span>
              <span>{formatINR(pricing.gstAmount + pricing.packagingFee + pricing.deliveryFee)}</span>
            </div>
            {pricing.tipAmount > 0 && (
              <div className="flex justify-between text-g7-charcoal/70 text-xs">
                <span>Valet Tip</span>
                <span>{formatINR(pricing.tipAmount)}</span>
              </div>
            )}
            <div className="pt-2 mt-1 border-t border-g7-gold/25 flex justify-between items-center font-semibold text-base text-g7-charcoal">
              <span>Total Payable</span>
              <span>{formatINR(pricing.totalAmount)}</span>
            </div>
            <p className="text-[11px] text-g7-gold-dark flex items-center gap-1 pt-1">
              <Award className="w-3.5 h-3.5" />
              You will earn +{pricing.loyaltyPointsEarned} G7 Rewards points
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-full bg-g7-gold hover:bg-g7-gold-light text-g7-charcoal font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending to G7 Kitchen...
              </>
            ) : (
              <>Place Order · {formatINR(pricing.totalAmount)}</>
            )}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
