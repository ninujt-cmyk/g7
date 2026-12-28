import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Order Pure Veg Food Online | G7 Hotels Dining, In-Room & Highway Pickup',
  description:
    'Order 121 official 100% Pure Vegetarian dishes directly from G7 Tiffins & Morning Kitchen, G7 Pure Veg Spice House & 24/7 Beverages & Creamery. In-room dining, Merlapaka Toll Plaza pickup, or local delivery.',
  openGraph: {
    title: 'Order 100% Pure Veg Food Online | G7 Hotels',
    description:
      'Zero aggregator markups. Tiffins, dosas, royal paneer curries, dum biryanis, fresh juices & eggless ice creams.',
    url: 'https://www.g7hotels.in/order',
    siteName: 'G7 Hotels',
    type: 'website',
    images: [
      {
        url: '/images/dishes/paneer-butter-masala.webp',
        width: 640,
        height: 480,
        alt: 'G7 Pure Veg Spice House — Paneer Butter Masala',
      },
    ],
  },
};

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
