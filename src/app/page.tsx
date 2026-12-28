import type { Metadata } from 'next';
import { G7RestaurantClient } from '@/components/g7-restaurant/G7RestaurantClient';

export const metadata: Metadata = {
  title: 'G7 Restaurant · Pure Veg | Taste, Trust & Purity — In Every Bowl',
  description:
    'Explore 121 official 100% Pure Vegetarian dishes at G7 Restaurant, Yerpedu (Srikalahasti–Tirupati highway). Famous Giant G7 Spl. Dosa, morning tiffins, royal paneer curries, dum biryanis, fresh juices, 24/7 coffee & eggless ice creams.',
  keywords: [
    'G7 Restaurant',
    'G7 Hotels',
    'G7 Special Dosa',
    'pure veg restaurant Tirupati',
    'pure veg restaurant Srikalahasti',
    'Yerpedu highway veg dining',
    'Satvik Jain food Tirupati',
    'South Indian tiffins Yerpedu',
  ],
  openGraph: {
    title: 'G7 Restaurant · 100% Pure Veg Dining | G7 Hotels',
    description:
      'Taste | Trust | Purity — In Every Bowl. 121 authentic pure vegetarian dishes with real ingredient stories & live online ordering.',
    url: 'https://www.g7hotels.in',
    siteName: 'G7 Hotels',
    type: 'website',
    images: [
      {
        url: '/images/dishes/g7-spl-dosa.webp',
        width: 800,
        height: 600,
        alt: 'G7 Restaurant Famous Giant 5-Foot G7 Special Dosa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'G7 Restaurant · 100% Pure Veg Dining | G7 Hotels',
    description:
      'Famous Giant G7 Spl. Dosa & 121 pure veg dishes at Merlapaka Toll Plaza, Yerpedu, Srikalahasti. Open 24 hours.',
    images: ['/images/dishes/g7-spl-dosa.webp'],
  },
};

const RESTAURANT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'G7 Restaurant · Pure Veg',
  url: 'https://www.g7hotels.in',
  image: 'https://www.g7hotels.in/images/dishes/g7-spl-dosa.webp',
  servesCuisine: ['South Indian', 'North Indian', 'Andhra Pure Veg', 'Indo-Chinese Vegetarian', 'Satvik'],
  priceRange: '₹20 - ₹299',
  acceptsReservations: true,
  menu: 'https://www.g7hotels.in/order',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Merlapaka Toll Plaza, Yerpedu',
    addressLocality: 'Srikalahasti',
    addressRegion: 'Andhra Pradesh',
    postalCode: '517619',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.699556,
    longitude: 79.6131993,
  },
  hasMap: 'https://maps.app.goo.gl/ZTG5DtgHkzhs5imD8',
  sameAs: ['https://maps.app.goo.gl/ZTG5DtgHkzhs5imD8'],
  openingHours: 'Mo-Su 00:00-23:59',
  telephone: '+91-94917-08080',
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(RESTAURANT_JSON_LD) }}
      />
      <G7RestaurantClient />
    </>
  );
}
