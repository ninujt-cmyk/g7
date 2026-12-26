'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChefHat,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import {
  formatINR,
  FULFILLMENT_META,
  ORDER_STATUS_META,
  type FoodOrderDTO,
  type MenuItemDTO,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { useFoodCartStore } from '@/store/foodCartStore';
import { toast } from '@/hooks/use-toast';
import { FssaiMark } from './DietaryBadge';

const STEPS = [
  {
    step: 1,
    title: 'Order Confirmed',
    subtitle: 'Received by G7 Culinary Desk',
    icon: CheckCircle2,
  },
  {
    step: 2,
    title: 'Chef Preparing',
    subtitle: 'Crafted fresh with heirloom spices',
    icon: ChefHat,
  },
  {
    step: 3,
    title: 'Quality Check & Seal',
    subtitle: 'Temperature & hygiene sealed',
    icon: ShieldCheck,
  },
  {
    step: 4,
    title: 'Ready / On the Way',
    subtitle: 'Dispatched with our hospitality valet',
    icon: Truck,
  },
  {
    step: 5,
    title: 'Served & Completed',
    subtitle: 'Enjoy your G7 dining experience',
    icon: UtensilsCrossed,
  },
];

export function OrderTracker({ orderNumber }: { orderNumber: string }) {
  const router = useRouter();
  const { addItem, setCartOpen, setFulfillmentType, addRecentOrderNumber } =
    useFoodCartStore();

  const [order, setOrder] = useState<FoodOrderDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [reordering, setReordering] = useState(false);

  const fetchOrder = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const res = await fetch(`/api/orders/${orderNumber}`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error?.message || 'Order not found');
      } else {
        setOrder(json.data);
        addRecentOrderNumber(json.data.orderNumber);
        setError('');
      }
    } catch {
      setError('Unable to reach server. Please retry.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrder(false);
    const interval = setInterval(() => fetchOrder(true), 12000);
    return () => clearInterval(interval);
  }, [orderNumber]);

  const handleReorder = async () => {
    if (!order) return;
    setReordering(true);
    try {
      const res = await fetch('/api/menu?includeUnavailable=false');
      const json = await res.json();
      const catalog: MenuItemDTO[] = json.success ? json.data : [];
      const catalogMap = new Map(catalog.map((m) => [m.id, m]));

      let addedCount = 0;
      for (const line of order.items) {
        if (!line.menuItemId) continue;
        const found = catalogMap.get(line.menuItemId);
        if (!found || !found.available) continue;

        const variant = line.variantName
          ? found.variants.find((v) => v.name === line.variantName) || found.variants[0] || null
          : found.variants[0] || null;
        const addons = line.selectedAddons
          .map((sa) => found.addons.find((a) => a.id === sa.id))
          .filter(Boolean) as Array<{ id: string; name: string; price: number }>;

        addItem({
          item: found,
          variant,
          addons,
          spiceLevel:
            line.spiceLevel === 'Mild' ||
            line.spiceLevel === 'Medium' ||
            line.spiceLevel === 'Guntur Fiery'
              ? line.spiceLevel
              : null,
          isJain: Boolean(line.dietaryNote?.toLowerCase().includes('jain')),
          specialNote: line.specialNote || '',
          quantity: line.quantity,
        });
        addedCount += line.quantity;
      }

      if (addedCount === 0) {
        toast({
          title: 'Items unavailable',
          description: 'Please explore our live menu to pick fresh dishes.',
          variant: 'destructive',
        });
        return;
      }

      setFulfillmentType(order.fulfillmentType);
      setCartOpen(true);
      toast({
        title: `${addedCount} dish${addedCount > 1 ? 'es' : ''} added back!`,
        description: 'Review your bag and place your repeat order anytime.',
      });
      router.push('/order');
    } catch {
      toast({
        title: 'Could not reorder',
        description: 'Please try again in a moment.',
        variant: 'destructive',
      });
    } finally {
      setReordering(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-g7-gold border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-g7-charcoal/70 text-sm">Fetching live kitchen status...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-lg mx-auto py-20 text-center bg-white rounded-3xl border border-g7-gold/25 p-8 shadow-sm">
        <XCircle className="w-12 h-12 text-rose-600 mx-auto mb-3" />
        <h2 className="font-serif text-3xl text-g7-charcoal mb-2">Order Not Found</h2>
        <p className="text-sm text-g7-charcoal/70 mb-6">{error || 'Please double check your order number.'}</p>
        <Link
          href="/order"
          className="inline-flex items-center px-6 py-3 rounded-full bg-g7-charcoal text-g7-gold text-sm font-semibold"
        >
          Back to Order Online
        </Link>
      </div>
    );
  }

  const meta = ORDER_STATUS_META[order.status];
  const currentStep = meta.step;
  const isCancelled = order.status === 'CANCELLED';
  const cgst = Math.round(order.gstAmount / 2);
  const sgst = order.gstAmount - cgst;
  const invoiceDate = new Date(order.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* PRINT-ONLY LUXURY GST TAX INVOICE */}
      <div className="print-only bg-white p-8 text-black border border-gray-300">
        <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl tracking-wide">G7 HOTELS</h1>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-600">
              Luxury &amp; Fine Dining · Tax Invoice
            </p>
            <p className="text-xs text-gray-700 mt-2">
              Merlapaka Toll Plaza, Yerpedu, Srikalahasti, Andhra Pradesh – 517619
              <br />
              Tel: +91 94917 08080 · dining@g7hotels.in
              <br />
              SAC Code: 996331 (Restaurant &amp; Hospitality Services)
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-bold text-sm">Invoice #{order.orderNumber}</p>
            <p>Date: {invoiceDate}</p>
            <p>Mode: {FULFILLMENT_META[order.fulfillmentType].label}</p>
            <p>Payment: {order.paymentMethod.replaceAll('_', ' ')} ({order.paymentStatus})</p>
          </div>
        </div>

        <div className="mb-6 text-xs">
          <p className="font-bold uppercase tracking-wider text-gray-500 mb-1">Billed To</p>
          <p className="font-semibold text-sm">{order.guestName}</p>
          <p>{order.guestPhone}{order.guestEmail ? ` · ${order.guestEmail}` : ''}</p>
          {order.roomNumber && <p>Room / Suite: {order.roomNumber}</p>}
          {order.tableNumber && <p>Table: {order.tableNumber}</p>}
          {order.deliveryAddress && (
            <p>
              {order.deliveryAddress}
              {order.deliveryLandmark ? `, ${order.deliveryLandmark}` : ''}
              {order.deliveryPincode ? ` – ${order.deliveryPincode}` : ''}
            </p>
          )}
        </div>

        <table className="w-full text-xs border-collapse mb-6">
          <thead>
            <tr className="border-y border-black text-left">
              <th className="py-2">Dish / Description</th>
              <th className="py-2">Kitchen</th>
              <th className="py-2 text-center">Qty</th>
              <th className="py-2 text-right">Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-2">
                  <div className="font-medium">{item.itemName}</div>
                  {item.variantName && <div className="text-gray-600">{item.variantName}</div>}
                  {item.selectedAddons.length > 0 && (
                    <div className="text-gray-600">
                      + {item.selectedAddons.map((a) => a.name).join(', ')}
                    </div>
                  )}
                </td>
                <td className="py-2 text-gray-600">{item.restaurantName}</td>
                <td className="py-2 text-center">{item.quantity}</td>
                <td className="py-2 text-right">{formatINR(item.lineTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto w-72 space-y-1 text-xs">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(order.subtotal)}</span></div>
          {order.discount > 0 && (
            <div className="flex justify-between"><span>Discount ({order.promoCode})</span><span>− {formatINR(order.discount)}</span></div>
          )}
          {order.packagingFee > 0 && (
            <div className="flex justify-between"><span>Eco Packaging</span><span>{formatINR(order.packagingFee)}</span></div>
          )}
          {order.deliveryFee > 0 && (
            <div className="flex justify-between"><span>Delivery Fee</span><span>{formatINR(order.deliveryFee)}</span></div>
          )}
          <div className="flex justify-between"><span>CGST (2.5%)</span><span>{formatINR(cgst)}</span></div>
          <div className="flex justify-between"><span>SGST (2.5%)</span><span>{formatINR(sgst)}</span></div>
          {order.tipAmount > 0 && (
            <div className="flex justify-between"><span>Valet Appreciation</span><span>{formatINR(order.tipAmount)}</span></div>
          )}
          <div className="flex justify-between border-t-2 border-black pt-2 mt-2 font-bold text-sm">
            <span>Grand Total</span>
            <span>{formatINR(order.totalAmount)}</span>
          </div>
        </div>

        <p className="mt-8 text-[10px] text-gray-500 text-center border-t pt-3">
          Thank you for dining directly with G7 Hotels. This is a computer-generated receipt.
        </p>
      </div>

      {/* ON-SCREEN INTERACTIVE TRACKER */}
      <div className="space-y-6 no-print">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-g7-charcoal text-g7-ivory border border-g7-gold/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-g7-gold/10 blur-2xl pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-g7-gold/20 border border-g7-gold/40 text-g7-gold text-xs font-semibold tracking-wider uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Order #{order.orderNumber}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white mb-2">
                {meta.label}
              </h1>
              <p className="text-sm text-g7-ivory/75 max-w-xl">
                {meta.description}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {!isCancelled && order.status !== 'COMPLETED' && (
                <div className="text-center bg-white/5 border border-g7-gold/30 rounded-2xl px-5 py-3.5">
                  <Clock className="w-5 h-5 text-g7-gold mx-auto mb-1" />
                  <p className="font-serif text-3xl text-white leading-none">
                    {order.isScheduled && order.scheduledFor
                      ? order.scheduledFor
                      : `${order.estimatedMinutes}m`}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-g7-ivory/60 mt-1">
                    {order.isScheduled ? 'Scheduled' : 'Est. Time'}
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => fetchOrder(true)}
                title="Refresh status"
                className="w-11 h-11 rounded-full border border-g7-gold/40 flex items-center justify-center text-g7-gold hover:bg-g7-gold/15 transition-colors cursor-pointer"
              >
                <RefreshCw className={cn('w-4 h-4', refreshing && 'animate-spin')} />
              </button>
            </div>
          </div>

          {!isCancelled && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                {STEPS.map((s) => {
                  const Icon = s.icon;
                  const done = currentStep >= s.step;
                  const active = currentStep === s.step;
                  return (
                    <div key={s.step} className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center border transition-all shrink-0',
                          active
                            ? 'bg-g7-gold text-g7-charcoal border-g7-gold ring-4 ring-g7-gold/25 scale-105'
                            : done
                            ? 'bg-g7-emerald text-white border-emerald-500/60'
                            : 'bg-white/5 text-white/35 border-white/15'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p
                          className={cn(
                            'text-xs font-semibold',
                            active ? 'text-g7-gold' : done ? 'text-white' : 'text-white/45'
                          )}
                        >
                          {s.title}
                        </p>
                        <p className="text-[10px] text-white/50 hidden sm:block mt-0.5">
                          {s.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-2xl border border-g7-gold/25 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-g7-ivory-dark mb-4">
              <h2 className="font-serif text-2xl text-g7-charcoal">Order Summary</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-g7-ivory border border-g7-gold/30 text-g7-charcoal font-medium">
                  {FULFILLMENT_META[order.fulfillmentType].label}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border border-g7-charcoal/20 text-g7-charcoal hover:border-g7-gold hover:bg-g7-ivory cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  GST Invoice
                </button>
              </div>
            </div>

            <div className="divide-y divide-g7-ivory-dark">
              {order.items.map((item) => (
                <div key={item.id} className="py-3 flex justify-between gap-4">
                  <div className="flex gap-3">
                    <FssaiMark isVeg={item.isVeg} size="xs" className="mt-1" />
                    <div>
                      <p className="text-sm font-medium text-g7-charcoal">
                        {item.quantity} × {item.itemName}
                      </p>
                      <p className="text-[11px] text-g7-charcoal/55">
                        {item.restaurantName}
                        {item.variantName ? ` · ${item.variantName}` : ''}
                      </p>
                      {item.selectedAddons.length > 0 && (
                        <p className="text-[11px] text-g7-charcoal/60">
                          + {item.selectedAddons.map((a) => a.name).join(', ')}
                        </p>
                      )}
                      {item.dietaryNote && (
                        <p className="text-[11px] text-g7-emerald font-medium">
                          {item.dietaryNote}
                        </p>
                      )}
                      {item.specialNote && (
                        <p className="text-[11px] italic text-g7-charcoal/55">
                          Note: “{item.specialNote}”
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-g7-charcoal whitespace-nowrap">
                    {formatINR(item.lineTotal)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-g7-gold/25 space-y-1.5 text-sm">
              <div className="flex justify-between text-g7-charcoal/70">
                <span>Subtotal</span>
                <span>{formatINR(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({order.promoCode})</span>
                  <span>− {formatINR(order.discount)}</span>
                </div>
              )}
              {order.packagingFee > 0 && (
                <div className="flex justify-between text-g7-charcoal/70">
                  <span>Packaging</span>
                  <span>{formatINR(order.packagingFee)}</span>
                </div>
              )}
              {order.deliveryFee > 0 && (
                <div className="flex justify-between text-g7-charcoal/70">
                  <span>Delivery</span>
                  <span>{formatINR(order.deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-g7-charcoal/70">
                <span>CGST (2.5%) + SGST (2.5%)</span>
                <span>{formatINR(order.gstAmount)}</span>
              </div>
              {order.tipAmount > 0 && (
                <div className="flex justify-between text-g7-charcoal/70">
                  <span>Valet Tip</span>
                  <span>{formatINR(order.tipAmount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-g7-ivory-dark flex justify-between font-semibold text-lg text-g7-charcoal">
                <span>Total</span>
                <span>{formatINR(order.totalAmount)}</span>
              </div>
            </div>

            {order.loyaltyPointsEarned > 0 && (
              <div className="mt-4 bg-g7-ivory rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs text-g7-gold-dark font-medium">
                <Award className="w-4 h-4 shrink-0" />
                <span>
                  You earned <strong>+{order.loyaltyPointsEarned} G7 Rewards points</strong> with this direct order.
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-g7-gold/25 p-5 space-y-3 shadow-sm">
              <h3 className="font-serif text-xl text-g7-charcoal">Service Info</h3>
              <div className="space-y-2 text-xs text-g7-charcoal/75">
                <p>
                  <strong className="text-g7-charcoal">Guest:</strong> {order.guestName} ({order.guestPhone})
                </p>
                {order.roomNumber && (
                  <p>
                    <strong className="text-g7-charcoal">Room / Suite:</strong> {order.roomNumber}
                  </p>
                )}
                {order.tableNumber && (
                  <p>
                    <strong className="text-g7-charcoal">Table:</strong> {order.tableNumber}
                  </p>
                )}
                {order.deliveryAddress && (
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-g7-gold-dark mt-0.5 shrink-0" />
                    <span>
                      {order.deliveryAddress}
                      {order.deliveryLandmark ? `, ${order.deliveryLandmark}` : ''}
                      {order.deliveryPincode ? ` – ${order.deliveryPincode}` : ''}
                    </span>
                  </p>
                )}
                <p>
                  <strong className="text-g7-charcoal">Payment:</strong>{' '}
                  {order.paymentMethod.replaceAll('_', ' ')} ({order.paymentStatus})
                </p>
                <p>
                  <strong className="text-g7-charcoal">Cutlery:</strong>{' '}
                  {order.cutleryRequested ? 'Eco-friendly included' : 'Opted out'}
                </p>
                {order.specialInstructions && (
                  <p className="italic pt-1">“{order.specialInstructions}”</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleReorder}
              disabled={reordering}
              className="w-full py-3 rounded-full bg-g7-gold hover:bg-g7-gold-light text-g7-charcoal font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {reordering ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RotateCcw className="w-4 h-4" />
              )}
              One-Tap Reorder This Meal
            </button>

            <div className="bg-g7-charcoal text-g7-ivory rounded-2xl border border-g7-gold/30 p-5 space-y-3">
              <h3 className="font-serif text-xl text-g7-gold">Need Assistance?</h3>
              <p className="text-xs text-g7-ivory/75">
                Our 24/7 Culinary Concierge is here for special requests or ETA questions.
              </p>
              <a
                href="tel:+919491708080"
                className="w-full py-2.5 px-4 rounded-full bg-white/10 hover:bg-g7-gold hover:text-g7-charcoal text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call +91 94917 08080
              </a>
              <a
                href={`https://wa.me/919491708080?text=${encodeURIComponent(
                  `Hi G7 Hotels, checking on my food order #${order.orderNumber}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-g7-emerald hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                WhatsApp Concierge
              </a>
            </div>

            <Link
              href="/order"
              className="block w-full py-3 rounded-full text-center border border-g7-gold text-g7-charcoal hover:bg-g7-gold font-semibold text-sm transition-colors"
            >
              Browse Full Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
