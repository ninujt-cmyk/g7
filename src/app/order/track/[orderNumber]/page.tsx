'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { OrderTracker } from '@/components/ordering/OrderTracker';

export default function TrackOrderPage() {
  const params = useParams();
  const orderNumber = String(params.orderNumber || '');

  return (
    <div className="min-h-screen flex flex-col bg-g7-ivory">
      <Header />
      <main className="flex-1 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto mb-5">
          <Link
            href="/order"
            className="inline-flex items-center gap-1.5 text-sm text-g7-charcoal/70 hover:text-g7-gold-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </Link>
        </div>
        <OrderTracker orderNumber={orderNumber} />
      </main>
      <Footer />
    </div>
  );
}
