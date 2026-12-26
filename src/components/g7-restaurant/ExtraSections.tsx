'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Calendar,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Flame,
  Mail,
  MapPin,
  Phone,
  Plus,
  QrCode,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Users,
  X,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { formatINR, type FulfillmentType, type MenuItemDTO } from '@/lib/food-ordering';
import { cn } from '@/lib/utils';
import {
  CULINARY_TRIVIA,
  GUEST_REVIEWS,
  JOURNEY_STEPS,
  OPENING_HOURS,
} from './g7-restaurant-data';

/* -------------------------------------------------------------------------- */
/* 1. MOODY SPOTLIGHT DISH + INTERACTIVE HEAT METER (#0f1c0f)                 */
/* -------------------------------------------------------------------------- */
export function SpotlightSection({
  dish,
  onOpenDish,
}: {
  dish: MenuItemDTO | undefined;
  onOpenDish: (dish: MenuItemDTO) => void;
}) {
  const [heatLevel, setHeatLevel] = useState<0 | 1 | 2>(2);
  const levels = [
    {
      name: 'Mild',
      desc: 'All heirloom spice aroma with gentle warmth — ideal for kids & relaxed palates.',
      pct: 33,
      color: '#e2a11b',
    },
    {
      name: 'Medium',
      desc: 'How most of Andhra & Telangana enjoys it daily — vibrant, balanced, lingering.',
      pct: 66,
      color: '#e07b25',
    },
    {
      name: 'Andhra Hot',
      desc: 'Authentic Guntur Sannam fire with tangy curry leaf lift. You have been warned.',
      pct: 100,
      color: '#b8382b',
    },
  ];

  const active = levels[heatLevel];
  const heroImg =
    dish?.image ||
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80';

  return (
    <section
      id="spotlight"
      className="relative min-h-[580px] bg-[#0f1c0f] text-[#f6f2ea] overflow-hidden flex items-center"
    >
      <img
        src={heroImg}
        alt={dish?.name || 'Fiery Andhra Specialty'}
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1c0f] via-[#0f1c0f]/85 to-[#0f1c0f]/35" />

      {/* Subtle steam animation wisps */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-1/4 bottom-20 w-24 h-24 rounded-full bg-white/15 blur-2xl gr-steam"
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-20 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4bb67] flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#e07b25]" />
            This Week’s Spotlight
          </p>
          <h2 className="gr-serif text-4xl sm:text-6xl font-medium text-white leading-[1.02]">
            {dish?.name || 'Rayalaseema Royal Lamb Chops'}
          </h2>
          <p className="text-sm sm:text-base text-[#f6f2ea]/80 max-w-xl leading-relaxed">
            {dish?.description ||
              'Stone-ground Guntur chilies, Srikalahasti heirloom spices, and slow clay-oven sear.'}
          </p>

          {/* Interactive Heat Meter */}
          <div className="max-w-lg pt-3 space-y-3 bg-white/5 border border-[#bf8d30]/30 rounded-2xl p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e4bb67]">
                Pick Your Heat Level
              </span>
              <span
                className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: active.color }}
              >
                {active.name}
              </span>
            </div>

            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <motion.div
                animate={{ width: `${active.pct}%`, backgroundColor: active.color }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className="h-full rounded-full"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {levels.map((lvl, idx) => (
                <button
                  key={lvl.name}
                  type="button"
                  onClick={() => setHeatLevel(idx as 0 | 1 | 2)}
                  className={cn(
                    'py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer',
                    heatLevel === idx
                      ? 'bg-[#f5c518] text-[#173212] border-[#f5c518]'
                      : 'bg-transparent text-white/75 border-white/20 hover:border-[#e4bb67]'
                  )}
                >
                  {lvl.name}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#f6f2ea]/75 leading-relaxed">{active.desc}</p>
          </div>

          {dish && (
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenDish(dish)}
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[#f5c518] text-[#173212] hover:bg-[#ffe375] font-bold text-sm shadow-xl transition-all cursor-pointer"
              >
                Order This Dish · {formatINR(dish.price)}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CULINARY JOURNEY CAROUSEL (#why)                                        */
/* -------------------------------------------------------------------------- */
export function JourneyCarousel() {
  const [idx, setIdx] = useState(0);
  const step = JOURNEY_STEPS[idx];

  return (
    <section
      id="why"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1320px] mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-2">
              Why G7 Restaurant
            </p>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium leading-tight">
              From the spice jar{' '}
              <span className="italic text-[#96681f]">to your table.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="gr-serif text-3xl text-[#173212] font-semibold mr-2">
              {step.num}
              <span className="text-[#6d6a62] text-xl"> / 0{JOURNEY_STEPS.length}</span>
            </span>
            <button
              type="button"
              onClick={() =>
                setIdx((p) => (p === 0 ? JOURNEY_STEPS.length - 1 : p - 1))
              }
              aria-label="Previous step"
              className="w-10 h-10 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#173212]" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((p) => (p + 1) % JOURNEY_STEPS.length)}
              aria-label="Next step"
              className="w-10 h-10 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-12 gap-8 items-center bg-[#f6f2ea] rounded-[30px] overflow-hidden border border-[#ebe6dc]"
          >
            <div className="lg:col-span-6 h-[290px] sm:h-[400px]">
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-12 space-y-4">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#96681f]">
                Step {step.num} · {step.kicker}
              </span>
              <h3 className="gr-serif text-3xl sm:text-4xl text-[#173212] font-medium leading-tight">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4b4840] leading-relaxed">
                {step.text}
              </p>
              <div className="flex gap-2 pt-4">
                {JOURNEY_STEPS.map((s, i) => (
                  <button
                    key={s.num}
                    type="button"
                    aria-label={`Go to step ${s.num}`}
                    onClick={() => setIdx(i)}
                    className={cn(
                      'h-2 rounded-full transition-all cursor-pointer',
                      i === idx ? 'w-10 bg-[#173212]' : 'w-2.5 bg-[#bf8d30]/40'
                    )}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ARTISAN PANTRY & GHEE SHOP WITH ANIMATED BEES (#shop)                   */
/* -------------------------------------------------------------------------- */
function TinyBee({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      className={cn('w-8 h-6 drop-shadow', className)}
      aria-hidden="true"
    >
      <ellipse className="gr-bee-wing" cx="14" cy="9" rx="7" ry="4" fill="#fffdf6" fillOpacity="0.88" stroke="#bf8d30" strokeWidth="0.6" />
      <ellipse className="gr-bee-wing" cx="21" cy="8" rx="6" ry="3.5" fill="#fffdf6" fillOpacity="0.8" stroke="#bf8d30" strokeWidth="0.6" />
      <ellipse cx="18" cy="17" rx="10" ry="6" fill="#f5c518" stroke="#173212" strokeWidth="1.2" />
      <path d="M13 12 v10 M18 11 v12 M23 12 v10" stroke="#173212" strokeWidth="2.1" />
      <circle cx="9" cy="16" r="1.4" fill="#173212" />
    </svg>
  );
}

export function PantryShopSection({
  pantryItems,
  onSelectDish,
}: {
  pantryItems: MenuItemDTO[];
  onSelectDish: (item: MenuItemDTO) => void;
}) {
  return (
    <section
      id="shop"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
        {/* Sunlit visual with fluttering bees */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#fff6dc] via-[#f6e9c7] to-[#f5c518]/45 border border-[#e8dfc9] p-4 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80"
              alt="G7 A2 Ghee & Celebration Hampers"
              className="w-full h-[360px] object-cover rounded-[24px]"
            />
            <TinyBee className="absolute top-10 left-8 gr-bee-1" />
            <TinyBee className="absolute top-24 right-10 gr-bee-2" />
            <span className="absolute bottom-7 left-7 px-3.5 py-1.5 rounded-full bg-[#173212] text-[#f3dc9f] text-[11px] font-semibold uppercase tracking-[0.18em] shadow">
              Pure A2 Bilona Craft
            </span>
          </div>
        </div>

        {/* Take-home Orderable Picks */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-2">
              Take G7 Home
            </p>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium mb-3">
              Signature Boxes &amp;{' '}
              <span className="italic text-[#96681f]">Artisan Staples.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5d594d] max-w-xl leading-relaxed">
              Carry the aroma of G7 Restaurant home on your highway journey — celebration feast hampers, filter kaapi flasks, and A2 ghee classics.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {pantryItems.slice(0, 4).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectDish(item)}
                className="group bg-[#faf8f4] hover:bg-white rounded-[22px] p-3.5 border border-[#ebe6dc] hover:border-[#bf8d30] transition-all flex gap-3 items-center cursor-pointer shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="gr-serif text-lg font-semibold text-[#173212] line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#6d6a62] line-clamp-1 mt-0.5">
                    {item.servingSize || item.category}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-semibold text-sm text-[#173212]">
                      {formatINR(item.price)}
                    </span>
                    <span className="w-7 h-7 rounded-full border border-[#173212]/25 group-hover:bg-[#173212] group-hover:text-[#f5c518] flex items-center justify-center transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. BANQUET & DECOR SHOWCASE (#banquet)                                     */
/* -------------------------------------------------------------------------- */
export function BanquetSection() {
  return (
    <section
      id="banquet"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
            Banquets &amp; Private Dining
          </p>
          <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium leading-[1.06]">
            Celebrate with us.{' '}
            <span className="italic text-[#96681f]">We cook, we decorate.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#5d594d] leading-relaxed max-w-lg">
            From intimate temple-side family lunches to 500-guest royal weddings in The Royal Grand Ballroom — G7 handles bespoke Satvik buffets, floral décor, and brassware table service.
          </p>
          <ul className="space-y-2.5 text-sm text-[#1f1e1a] pt-1">
            {[
              'The Royal Grand Ballroom · Up to 500 Guests',
              'Dedicated Jain, Satvik & Regional Andhra Menus',
              'In-House Floral Décor, Brass Lamps & Live Counters',
            ].map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#bf8d30]" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#173212] text-[#f3dc9f] hover:bg-[#2c4a2c] text-sm font-semibold transition-colors"
            >
              Explore Banquet Hall
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919491708080"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#173212]/25 text-[#173212] hover:border-[#bf8d30] text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#96681f]" />
              Call Catering Desk
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[30px] overflow-hidden shadow-2xl border border-[#ebe6dc]">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=80"
              alt="The Royal Grand Ballroom Banquet Setup"
              className="w-full h-[360px] sm:h-[440px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. WAYS TO ORDER + BUILT-IN TABLE QR MODAL (#ways)                         */
/* -------------------------------------------------------------------------- */
export function WaysToOrderSection({
  onSelectMode,
  onOpenQr,
}: {
  onSelectMode: (mode: FulfillmentType) => void;
  onOpenQr: () => void;
}) {
  const ways = [
    {
      title: 'In-Room Dining',
      desc: 'White-glove tray service straight to your suite.',
      icon: BedDouble,
      action: () => onSelectMode('IN_ROOM'),
      cta: 'Order to Room',
    },
    {
      title: 'Table QR Order',
      desc: 'Enter or scan your dining table code to order instantly.',
      icon: QrCode,
      action: onOpenQr,
      cta: 'Scan / Enter Table',
    },
    {
      title: 'Express Pickup',
      desc: 'Skip the wait at Merlapaka Toll Plaza highway desk.',
      icon: ShoppingBag,
      action: () => onSelectMode('PICKUP'),
      cta: 'Pre-Order Pickup',
    },
    {
      title: 'Local Delivery',
      desc: 'Sealed gourmet delivery across Yerpedu & Srikalahasti.',
      icon: Truck,
      action: () => onSelectMode('DELIVERY'),
      cta: 'Check Pincode',
    },
    {
      title: 'Book a Table',
      desc: 'Reserve crystal-lit dining at The Golden Leaf.',
      icon: Calendar,
      href: '/booking',
      cta: 'Reserve Now',
    },
    {
      title: 'Event Catering',
      desc: 'Bespoke menus for weddings, darshans & corporate galas.',
      icon: Users,
      href: '/events',
      cta: 'Plan Event',
    },
  ];

  return (
    <section
      id="ways"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-[#f6f2ea] border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1320px] mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-2">
            Order Your Way
          </p>
          <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
            Six effortless ways to enjoy G7.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ways.map((w) => {
            const Icon = w.icon;
            const inner = (
              <div className="h-full bg-white rounded-[24px] p-6 border border-[#ebe6dc] hover:border-[#bf8d30] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-5 gr-spot-card">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#173212] text-[#f5c518] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="gr-serif text-2xl text-[#173212] font-semibold mb-1.5">
                    {w.title}
                  </h3>
                  <p className="text-sm text-[#5d594d] leading-relaxed">{w.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#96681f]">
                  {w.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            );
            return w.href ? (
              <Link key={w.title} href={w.href} className="block h-full">
                {inner}
              </Link>
            ) : (
              <button
                key={w.title}
                type="button"
                onClick={w.action}
                className="text-left block h-full cursor-pointer"
              >
                {inner}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TableQrModal({
  open,
  onOpenChange,
  onBindTable,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onBindTable: (tableCode: string) => void;
}) {
  const [tableInput, setTableInput] = useState('GL-07');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] bg-white border-[#ebe6dc] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="gr-serif text-3xl text-[#173212] font-medium">
            Table QR Ordering
          </DialogTitle>
          <DialogDescription className="text-sm text-[#5d594d]">
            Enter the code printed on your table card (e.g. GL-07, LC-04) to sync your bag directly with your server.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="h-40 rounded-2xl bg-[#173212] flex flex-col items-center justify-center text-[#f3dc9f] gap-2 border border-[#bf8d30]/40">
            <QrCode className="w-16 h-16 text-[#f5c518]" />
            <span className="text-[11px] uppercase tracking-[0.2em]">
              Direct Table Sync
            </span>
          </div>
          <Input
            value={tableInput}
            onChange={(e) => setTableInput(e.target.value.toUpperCase())}
            placeholder="Table number (e.g. GL-07)"
            className="h-11 text-center font-semibold tracking-wider uppercase border-[#bf8d30]/50"
          />
          <button
            type="button"
            onClick={() => {
              if (!tableInput.trim()) return;
              onBindTable(tableInput.trim());
              onOpenChange(false);
            }}
            className="w-full h-11 rounded-full bg-[#173212] text-[#f5c518] font-semibold text-sm hover:bg-[#2c4a2c] cursor-pointer"
          >
            Link Table {tableInput || ''} &amp; Browse Menu
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. TRIVIA, STORY, REVIEWS (#trivia, #story, #reviews)                      */
/* -------------------------------------------------------------------------- */
export function TriviaAndStorySection() {
  const [triviaIdx, setTriviaIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const fact = CULINARY_TRIVIA[triviaIdx];

  return (
    <>
      {/* Trivia */}
      <section
        id="trivia"
        className="py-20 px-5 sm:px-10 lg:px-16 bg-white border-y border-[#ebe6dc]"
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
            Kitchen Folklore &amp; Trivia
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={triviaIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-3"
            >
              <h2 className="gr-serif text-3xl sm:text-5xl text-[#173212] font-medium leading-tight">
                {fact.q}
              </h2>
              <p className="text-sm sm:text-base text-[#5d594d] max-w-2xl mx-auto leading-relaxed">
                {fact.a}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                setTriviaIdx((p) => (p === 0 ? CULINARY_TRIVIA.length - 1 : p - 1))
              }
              className="w-9 h-9 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] flex items-center justify-center cursor-pointer"
              aria-label="Previous trivia"
            >
              <ChevronLeft className="w-4 h-4 text-[#173212]" />
            </button>
            <div className="flex gap-1.5">
              {CULINARY_TRIVIA.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setTriviaIdx(i)}
                  className={cn(
                    'h-2 rounded-full transition-all cursor-pointer',
                    i === triviaIdx ? 'w-7 bg-[#173212]' : 'w-2 bg-[#ebe6dc]'
                  )}
                  aria-label={`Trivia ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTriviaIdx((p) => (p + 1) % CULINARY_TRIVIA.length)}
              className="w-9 h-9 rounded-full border border-[#ebe6dc] hover:border-[#bf8d30] flex items-center justify-center cursor-pointer"
              aria-label="Next trivia"
            >
              <ChevronRight className="w-4 h-4 text-[#173212]" />
            </button>
          </div>
        </div>
      </section>

      {/* Story + Reviews */}
      <section id="story" className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white">
        <div className="max-w-[1320px] mx-auto space-y-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 rounded-[30px] overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80"
                alt="G7 Executive Chef Raghavan"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
                Our Philosophy
              </p>
              <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
                The warmth in{' '}
                <span className="italic text-[#96681f]">every plate.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#4b4840] leading-relaxed">
                Born at the sacred crossroads of Tirumala and Srikalahasti, G7 Restaurant treats hospitality as devotion. Every dish honours its regional home — whether a temple-pure Satvik breakfast served at dawn or a slow-braised Rayalaseema feast shared under the stars.
              </p>
              <p className="text-sm font-semibold text-[#173212]">
                — Chef Raghavan Pillai, Executive Culinary Director
              </p>
            </div>
          </div>

          {/* Reviews */}
          <div id="reviews" className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f] mb-1">
                  Guest Voices
                </p>
                <h3 className="gr-serif text-3xl sm:text-4xl text-[#173212] font-medium">
                  Loved by pilgrims, families &amp; gourmands.
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#173212]">
                <Star className="w-4 h-4 fill-[#f5c518] text-[#f5c518]" />
                4.9 / 5 Average Rating
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {GUEST_REVIEWS.map((r) => (
                <div
                  key={r.name}
                  className="rounded-[24px] bg-[#faf8f4] border border-[#ebe6dc] p-6 space-y-4"
                >
                  <div className="flex gap-0.5">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f5c518] text-[#f5c518]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#1f1e1a] leading-relaxed">“{r.quote}”</p>
                  <div className="pt-2 border-t border-[#ebe6dc]">
                    <p className="font-semibold text-sm text-[#173212]">{r.name}</p>
                    <p className="text-xs text-[#6d6a62]">{r.tag}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stay in touch strip */}
            <div className="rounded-[28px] bg-[#173212] text-[#f6f2ea] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h3 className="gr-serif text-3xl text-white">We’d love to stay in touch.</h3>
                <p className="text-sm text-[#f6f2ea]/75 mt-1">
                  Seasonal festival menus, Sunday biryani drops &amp; dining privileges.
                </p>
              </div>
              {joined ? (
                <span className="px-5 py-2.5 rounded-full bg-[#f5c518] text-[#173212] text-sm font-semibold">
                  Welcome to G7 Table Club!
                </span>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) setJoined(true);
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[380px]"
                >
                  <Input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 rounded-full bg-white/10 border-[#e4bb67]/40 text-white placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-full bg-[#f5c518] text-[#173212] font-semibold text-sm shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. VISIT + SCROLL-SAFE GOOGLE MAP SHIELD (#visit)                          */
/* -------------------------------------------------------------------------- */
export function VisitMapSection() {
  const [mapLive, setMapLive] = useState(false);

  return (
    <section
      id="visit"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-white border-t border-[#ebe6dc]"
    >
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#96681f]">
              Visit Us
            </p>
            <h2 className="gr-serif text-4xl sm:text-5xl text-[#173212] font-medium">
              Come hungry.
            </h2>
            <p className="text-sm sm:text-base text-[#5d594d] leading-relaxed">
              Merlapaka Toll Plaza, Yerpedu, Srikalahasti, Andhra Pradesh – 517619
              <br />
              Minutes from Srikalahasti Temple &amp; the Tirupati highway corridor.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:+919491708080"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173212] hover:text-[#96681f]"
              >
                <Phone className="w-4 h-4 text-[#96681f]" />
                +91 94917 08080
              </a>
              <a
                href="mailto:dining@g7hotels.in"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173212] hover:text-[#96681f]"
              >
                <Mail className="w-4 h-4 text-[#96681f]" />
                dining@g7hotels.in
              </a>
            </div>
          </div>

          <div className="rounded-[24px] bg-[#faf8f4] border border-[#ebe6dc] divide-y divide-[#ebe6dc]">
            {OPENING_HOURS.map((h) => (
              <div key={h.day} className="p-4 flex items-center justify-between gap-4 text-sm">
                <div>
                  <p className="font-semibold text-[#173212]">{h.day}</p>
                  <p className="text-[11px] text-[#96681f] font-medium">{h.note}</p>
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#4b4840] whitespace-nowrap">
                  {h.hours}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll-safe Google Map with click-to-unlock shield */}
        <div className="lg:col-span-7 relative min-h-[420px] rounded-[28px] overflow-hidden border border-[#ebe6dc] shadow-xl bg-[#f6f2ea]">
          <iframe
            title="G7 Hotels Restaurant Map"
            src="https://maps.google.com/maps?q=Merlapaka%20Toll%20Plaza%20Yerpedu%20Srikalahasti%20Andhra%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
          />

          {/* Transparent click shield prevents hijacking page scroll */}
          {!mapLive && (
            <button
              type="button"
              onClick={() => setMapLive(true)}
              aria-label="Activate interactive map"
              className="absolute inset-0 z-10 cursor-pointer bg-transparent"
            />
          )}

          {/* Hint chip */}
          {!mapLive ? (
            <span className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-3.5 py-1.5 rounded-full bg-[#0f170e]/80 text-white text-[10px] font-semibold uppercase tracking-[0.18em]">
              Click map to explore
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setMapLive(false)}
              className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-[#173212] text-[#f3dc9f] text-xs font-semibold shadow cursor-pointer"
            >
              Lock Map Scroll
            </button>
          )}

          {/* Floating Glass Card */}
          <div
            className={cn(
              'absolute left-4 right-4 bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-2xl border border-[#ebe6dc] flex flex-wrap items-center gap-4 transition-all duration-500',
              mapLive ? 'translate-y-[140%] opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
            )}
          >
            <div className="w-11 h-11 rounded-full bg-[#173212] text-[#e4bb67] flex items-center justify-center shrink-0 gr-pin-bounce">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-[180px]">
              <p className="gr-serif text-xl font-semibold text-[#173212] leading-tight">
                G7 Restaurant · Tirupati Corridor
              </p>
              <p className="text-xs text-[#4b4840]">
                Merlapaka Toll Plaza, Yerpedu, AP – 517619
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Merlapaka+Toll+Plaza+Yerpedu+Srikalahasti"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#173212] text-[#f3dc9f] text-xs font-semibold shrink-0 hover:bg-[#2c4a2c]"
            >
              Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. OBSIDIAN FOOTER WITH GIANT HOVER-LIFT WORDMARK (#0f170e)                */
/* -------------------------------------------------------------------------- */
export function RestaurantWordmarkFooter() {
  const letters = 'G7 RESTAURANT'.split('');

  return (
    <footer className="bg-[#0f170e] text-[#a9ad9d] pt-16 pb-8 px-5 sm:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto space-y-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="G7 Hotels"
                className="w-10 h-10 rounded-full object-cover border border-[#bf8d30]/40"
              />
              <div>
                <p className="gr-serif text-xl text-white leading-none">G7 Restaurant</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#e4bb67] mt-1">
                  By G7 Hotels
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed">
              Heirloom Rayalaseema, Satvik Temple Cuisine &amp; Royal Indian fine dining in Srikalahasti, AP.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e4bb67] font-semibold mb-3">
              Explore
            </p>
            <Link href="/order" className="block hover:text-white transition-colors">Order Food Online</Link>
            <Link href="/dining" className="block hover:text-white transition-colors">All G7 Kitchens</Link>
            <Link href="/rooms" className="block hover:text-white transition-colors">Rooms &amp; Suites</Link>
            <Link href="/events" className="block hover:text-white transition-colors">Banquets &amp; Events</Link>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e4bb67] font-semibold mb-3">
              Jump To
            </p>
            <a href="#specials" className="block hover:text-white transition-colors">Today’s Specials</a>
            <a href="#menu" className="block hover:text-white transition-colors">Full Menu</a>
            <a href="#map" className="block hover:text-white transition-colors">Spice Map</a>
            <a href="#visit" className="block hover:text-white transition-colors">Visit &amp; Hours</a>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e4bb67] font-semibold mb-3">
              Guest Desk
            </p>
            <a href="tel:+919491708080" className="block hover:text-white">+91 94917 08080</a>
            <a href="mailto:dining@g7hotels.in" className="block hover:text-white">dining@g7hotels.in</a>
            <Link href="/admin/orders" className="block text-[#e4bb67]/80 hover:text-[#e4bb67]">
              Kitchen Display (Staff)
            </Link>
          </div>
        </div>

        {/* Giant Animated Interactive Wordmark */}
        <div
          aria-label="G7 RESTAURANT"
          className="border-t border-white/10 pt-8 pb-4 text-center select-none overflow-hidden"
        >
          <p className="gr-serif font-medium text-[clamp(2.4rem,10.5vw,9.2rem)] leading-none tracking-[0.04em] text-[#f3dc9f]/90 whitespace-nowrap">
            {letters.map((ch, i) => (
              <span key={`${ch}-${i}`} className="gr-wordmark-letter">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a9ad9d]/75 border-t border-white/10 pt-5">
          <span>© {new Date().getFullYear()} G7 Hotels · All rights reserved.</span>
          <Link href="/" className="hover:text-[#e4bb67]">
            Return to G7 Hotels Main Site →
          </Link>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. ASK CHEF RAGHAVAN MASCOT (Unobtrusive right-side host)                  */
/* -------------------------------------------------------------------------- */
export function ChefHostMascot({
  message,
  onPickSuggestion,
}: {
  message: string;
  onPickSuggestion: (mood: 'satvik' | 'spicy' | 'sweet') => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-24 z-30 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            className="w-64 rounded-2xl bg-white border border-[#bf8d30]/45 shadow-2xl p-4 text-[#1f1e1a] space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#96681f]">
                Chef Raghavan Says
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[#6d6a62] hover:text-[#173212] cursor-pointer"
                aria-label="Close chef suggestions"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#4b4840]">{message}</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onPickSuggestion('satvik');
                  setOpen(false);
                }}
                className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#173212] border border-emerald-200 text-[11px] font-semibold cursor-pointer"
              >
                Pure Satvik
              </button>
              <button
                type="button"
                onClick={() => {
                  onPickSuggestion('spicy');
                  setOpen(false);
                }}
                className="px-2.5 py-1 rounded-full bg-amber-50 text-[#b8382b] border border-amber-200 text-[11px] font-semibold cursor-pointer"
              >
                Andhra Spicy
              </button>
              <button
                type="button"
                onClick={() => {
                  onPickSuggestion('sweet');
                  setOpen(false);
                }}
                className="px-2.5 py-1 rounded-full bg-[#faf8f4] text-[#96681f] border border-[#e8dfc9] text-[11px] font-semibold cursor-pointer"
              >
                Sweet Finale
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center gap-2 pl-3 pr-2 py-2 rounded-full bg-[#173212] text-[#f3dc9f] border border-[#bf8d30]/60 shadow-xl hover:scale-105 transition-transform cursor-pointer"
        aria-label="Ask Chef Raghavan"
      >
        <span className="text-xs font-semibold hidden sm:inline">Ask Chef</span>
        <span className="w-8 h-8 rounded-full bg-[#f5c518] text-[#173212] flex items-center justify-center">
          <ChefHat className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
