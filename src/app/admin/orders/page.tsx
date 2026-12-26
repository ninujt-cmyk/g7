'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  ExternalLink,
  Minus,
  Plus,
  RefreshCw,
  Search,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  formatINR,
  FULFILLMENT_META,
  ORDER_STATUS_META,
  type FoodOrderDTO,
  type FoodOrderStatus,
  type MenuItemDTO,
} from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import { FssaiMark } from '@/components/ordering/DietaryBadge';
import { toast } from '@/hooks/use-toast';

const NEXT_STATUS: Partial<Record<FoodOrderStatus, FoodOrderStatus>> = {
  CONFIRMED: 'PREPARING',
  PREPARING: 'QUALITY_CHECK',
  QUALITY_CHECK: 'READY',
  READY: 'COMPLETED',
  OUT_FOR_DELIVERY: 'COMPLETED',
};

function playKitchenChime() {
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [880, 1174.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.6);
    });
  } catch {
    // Browser blocked autoplay audio before interaction
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<FoodOrderDTO[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItemDTO[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const knownOrderIdsRef = useRef<Set<string> | null>(null);
  const soundEnabledRef = useRef(true);
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const loadOrders = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const [oRes, mRes] = await Promise.all([
        fetch('/api/orders', { cache: 'no-store' }),
        fetch('/api/menu?includeUnavailable=true', { cache: 'no-store' }),
      ]);
      const oJson = await oRes.json();
      const mJson = await mRes.json();
      if (oJson.success) {
        const incoming: FoodOrderDTO[] = oJson.data;
        if (knownOrderIdsRef.current !== null) {
          const newCount = incoming.filter(
            (o) => !knownOrderIdsRef.current!.has(o.id)
          ).length;
          if (newCount > 0) {
            if (soundEnabledRef.current) playKitchenChime();
            toast({
              title: `${newCount} new order${newCount > 1 ? 's' : ''} received!`,
              description: 'Scroll top of queue to confirm and start preparing.',
            });
          }
        }
        knownOrderIdsRef.current = new Set(incoming.map((o) => o.id));
        setOrders(incoming);
      }
      if (mJson.success) setMenuItems(mJson.data);
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadOrders(false);
    const interval = setInterval(() => loadOrders(true), 10000);
    return () => clearInterval(interval);
  }, []);

  const patchOrder = async (
    orderNumber: string,
    payload: {
      status?: FoodOrderStatus;
      paymentStatus?: 'PENDING' | 'PAID';
      estimatedMinutes?: number;
    },
    successTitle?: string
  ) => {
    try {
      const res = await fetch(`/api/orders/${orderNumber}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        setOrders((prev) =>
          prev.map((o) => (o.orderNumber === orderNumber ? json.data : o))
        );
        if (successTitle) {
          toast({ title: orderNumber, description: successTitle });
        }
      }
    } catch {
      toast({
        title: 'Update failed',
        description: 'Could not update order. Retry in a moment.',
        variant: 'destructive',
      });
    }
  };

  const toggleMenuAvailability = async (item: MenuItemDTO) => {
    const nextVal = !item.available;
    setMenuItems((prev) =>
      prev.map((m) => (m.id === item.id ? { ...m, available: nextVal } : m))
    );
    try {
      const res = await fetch(`/api/menu/${item.id}/availability`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ available: nextVal }),
      });
      if (!res.ok) throw new Error('Failed');
      toast({
        title: item.name,
        description: nextVal ? 'Marked Available' : 'Marked Sold Out (86’d)',
      });
    } catch {
      setMenuItems((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, available: item.available } : m))
      );
      toast({ title: 'Could not update item', variant: 'destructive' });
    }
  };

  const stats = useMemo(() => {
    const active = orders.filter(
      (o) => o.status !== 'COMPLETED' && o.status !== 'CANCELLED'
    ).length;
    const revenue = orders
      .filter((o) => o.status !== 'CANCELLED')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const preparing = orders.filter((o) => o.status === 'PREPARING').length;
    const soldOut = menuItems.filter((m) => !m.available).length;
    return { active, revenue, preparing, soldOut };
  }, [orders, menuItems]);

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'ALL' && o.status !== statusFilter) return false;
      if (q) {
        return (
          o.orderNumber.toLowerCase().includes(q) ||
          o.guestName.toLowerCase().includes(q) ||
          o.guestPhone.toLowerCase().includes(q) ||
          (o.roomNumber && o.roomNumber.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [orders, statusFilter, query]);

  return (
    <div className="min-h-screen flex flex-col bg-g7-ivory">
      <Header />
      <main className="flex-1 container mx-auto px-4 pt-32 pb-20 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-g7-gold-dark font-semibold mb-1">
              Kitchen Display System
            </p>
            <h1 className="font-serif text-4xl text-g7-charcoal font-light">
              Live Culinary Orders
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSoundEnabled((prev) => {
                  const next = !prev;
                  if (next) playKitchenChime();
                  return next;
                });
              }}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold cursor-pointer transition-colors',
                soundEnabled
                  ? 'bg-g7-emerald text-white border-g7-emerald'
                  : 'bg-white text-g7-charcoal/70 border-g7-ivory-dark'
              )}
              title="Toggle new order chime alert"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              {soundEnabled ? 'Bell On' : 'Muted'}
            </button>
            <button
              type="button"
              onClick={() => loadOrders(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-g7-gold/40 text-xs font-semibold text-g7-charcoal hover:bg-g7-gold/10 cursor-pointer"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', refreshing && 'animate-spin')} />
              Refresh Queue
            </button>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-g7-charcoal text-g7-gold text-xs font-semibold"
            >
              Open Guest Menu
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Orders', value: stats.active },
            { label: 'Currently Preparing', value: stats.preparing },
            { label: 'Total Revenue', value: formatINR(stats.revenue) },
            { label: 'Sold Out (86’d) Dishes', value: stats.soldOut },
          ].map((k) => (
            <div
              key={k.label}
              className="bg-white rounded-2xl border border-g7-gold/25 p-5 shadow-sm"
            >
              <p className="text-xs uppercase tracking-wider text-g7-charcoal/55">
                {k.label}
              </p>
              <p className="font-serif text-3xl text-g7-charcoal mt-1">{k.value}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="queue" className="space-y-6">
          <TabsList className="bg-white border border-g7-gold/25">
            <TabsTrigger value="queue" className="gap-2">
              <ChefHat className="w-4 h-4" />
              Order Queue ({orders.length})
            </TabsTrigger>
            <TabsTrigger value="menu" className="gap-2">
              <UtensilsCrossed className="w-4 h-4" />
              Menu Availability ({menuItems.length})
            </TabsTrigger>
          </TabsList>

          {/* Orders Queue */}
          <TabsContent value="queue" className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-g7-charcoal/40" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search order #, guest, room..."
                  className="pl-9 bg-white border-g7-gold/30"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'ALL',
                  'CONFIRMED',
                  'PREPARING',
                  'QUALITY_CHECK',
                  'READY',
                  'OUT_FOR_DELIVERY',
                  'COMPLETED',
                  'CANCELLED',
                ].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                      statusFilter === st
                        ? 'bg-g7-charcoal text-g7-gold border-g7-gold'
                        : 'bg-white text-g7-charcoal/70 border-g7-ivory-dark'
                    )}
                  >
                    {st === 'ALL' ? 'All' : st.replaceAll('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center text-sm text-g7-charcoal/60">
                Loading queue...
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-g7-gold/25 py-16 text-center">
                <ChefHat className="w-10 h-10 text-g7-gold/50 mx-auto mb-3" />
                <p className="font-serif text-2xl text-g7-charcoal mb-1">
                  No orders in this queue
                </p>
                <p className="text-sm text-g7-charcoal/60">
                  Place a test order from{' '}
                  <Link href="/order" className="underline text-g7-gold-dark">
                    /order
                  </Link>{' '}
                  to see it chime and appear here live.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredOrders.map((o) => {
                  const defaultNext = NEXT_STATUS[o.status];
                  const nextForDelivery =
                    o.status === 'READY' && o.fulfillmentType === 'DELIVERY'
                      ? 'OUT_FOR_DELIVERY'
                      : defaultNext;
                  const isPaid = o.paymentStatus === 'PAID';
                  return (
                    <div
                      key={o.id}
                      className="bg-white rounded-2xl border border-g7-gold/25 p-5 shadow-sm flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-sm font-bold text-g7-charcoal">
                                {o.orderNumber}
                              </span>
                              <Badge
                                variant="outline"
                                className="border-g7-gold/50 text-g7-gold-dark text-[10px]"
                              >
                                {FULFILLMENT_META[o.fulfillmentType].shortLabel}
                              </Badge>
                              <Badge className="bg-g7-charcoal text-g7-gold text-[10px]">
                                {ORDER_STATUS_META[o.status].label}
                              </Badge>
                              <Badge
                                className={cn(
                                  'text-[10px]',
                                  isPaid
                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                    : 'bg-amber-100 text-amber-800 border-amber-200'
                                )}
                              >
                                {o.paymentStatus}
                              </Badge>
                            </div>
                            <p className="text-xs text-g7-charcoal/65 mt-1">
                              {o.guestName} · {o.guestPhone}
                              {o.roomNumber ? ` · Room ${o.roomNumber}` : ''}
                              {o.tableNumber ? ` · Table ${o.tableNumber}` : ''}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-semibold text-base text-g7-charcoal">
                              {formatINR(o.totalAmount)}
                            </p>
                            {/* Quick ETA stepper */}
                            <div className="inline-flex items-center gap-1 mt-1 bg-g7-ivory rounded-full px-1.5 py-0.5 border border-g7-ivory-dark">
                              <button
                                type="button"
                                title="Reduce ETA by 5m"
                                onClick={() =>
                                  patchOrder(
                                    o.orderNumber,
                                    { estimatedMinutes: Math.max(5, o.estimatedMinutes - 5) },
                                    `ETA updated to ${Math.max(5, o.estimatedMinutes - 5)} mins`
                                  )
                                }
                                className="w-4 h-4 flex items-center justify-center rounded-full hover:bg-g7-gold/30 cursor-pointer"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="text-[10px] font-semibold text-g7-charcoal flex items-center gap-0.5 px-1">
                                <Clock className="w-2.5 h-2.5 text-g7-gold-dark" />
                                {o.estimatedMinutes}m
                              </span>
                              <button
                                type="button"
                                title="Add 10m to ETA"
                                onClick={() =>
                                  patchOrder(
                                    o.orderNumber,
                                    { estimatedMinutes: Math.min(180, o.estimatedMinutes + 10) },
                                    `ETA updated to ${Math.min(180, o.estimatedMinutes + 10)} mins`
                                  )
                                }
                                className="w-4 h-4 flex items-center justify-center rounded-full hover:bg-g7-gold/30 cursor-pointer"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="bg-g7-ivory/65 rounded-xl p-3 space-y-1.5 text-xs">
                          {o.items.map((item) => (
                            <div key={item.id} className="flex justify-between gap-2">
                              <span className="flex items-center gap-1.5 text-g7-charcoal">
                                <FssaiMark isVeg={item.isVeg} size="xs" />
                                <strong>{item.quantity}×</strong> {item.itemName}
                                {item.variantName ? ` (${item.variantName})` : ''}
                                {item.dietaryNote && (
                                  <span className="text-g7-emerald font-semibold">[JAIN]</span>
                                )}
                              </span>
                              <span className="text-g7-charcoal/65 shrink-0">
                                {formatINR(item.lineTotal)}
                              </span>
                            </div>
                          ))}
                        </div>

                        {o.specialInstructions && (
                          <p className="text-xs italic text-amber-800 bg-amber-50 rounded-lg px-3 py-1.5">
                            Note: “{o.specialInstructions}”
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-g7-ivory-dark">
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/order/track/${o.orderNumber}`}
                            className="text-xs font-medium text-g7-gold-dark hover:underline inline-flex items-center gap-1"
                          >
                            Guest Tracker
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                          {!isPaid && o.status !== 'CANCELLED' && (
                            <button
                              type="button"
                              onClick={() =>
                                patchOrder(
                                  o.orderNumber,
                                  { paymentStatus: 'PAID' },
                                  'Payment marked as PAID'
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Mark Paid
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {o.status !== 'COMPLETED' && o.status !== 'CANCELLED' && (
                            <button
                              type="button"
                              onClick={() =>
                                patchOrder(o.orderNumber, { status: 'CANCELLED' }, 'Order cancelled')
                              }
                              className="px-3 py-1.5 rounded-full text-xs border border-rose-200 text-rose-700 hover:bg-rose-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                          {nextForDelivery && (
                            <button
                              type="button"
                              onClick={() =>
                                patchOrder(
                                  o.orderNumber,
                                  { status: nextForDelivery },
                                  `Status set to ${ORDER_STATUS_META[nextForDelivery].label}`
                                )
                              }
                              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-g7-gold text-g7-charcoal hover:bg-g7-gold-light cursor-pointer"
                            >
                              Mark → {ORDER_STATUS_META[nextForDelivery].label}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Menu Availability (86) */}
          <TabsContent value="menu">
            <div className="bg-white rounded-2xl border border-g7-gold/25 divide-y divide-g7-ivory-dark overflow-hidden">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-g7-ivory/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <FssaiMark isVeg={item.isVeg} size="xs" />
                        <p className="font-medium text-sm text-g7-charcoal truncate">
                          {item.name}
                        </p>
                      </div>
                      <p className="text-xs text-g7-charcoal/55">
                        {item.restaurantName} · {item.category} · {formatINR(item.price)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={cn(
                        'text-xs font-semibold',
                        item.available ? 'text-emerald-700' : 'text-rose-700'
                      )}
                    >
                      {item.available ? 'Available' : 'Sold Out'}
                    </span>
                    <Switch
                      checked={item.available}
                      onCheckedChange={() => toggleMenuAvailability(item)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}
