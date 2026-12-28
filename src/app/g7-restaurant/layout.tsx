import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'G7 Restaurant · Pure Veg | Taste, Trust & Purity — In Every Bowl',
  description:
    'Explore 121 official 100% Pure Vegetarian dishes at G7 Restaurant, Yerpedu (Srikalahasti–Tirupati highway). Morning tiffins, ghee karam dosas, royal paneer curries, dum biryanis, fresh juices, 24/7 coffee & eggless ice creams.',
  keywords: [
    'G7 Restaurant',
    'pure veg restaurant Tirupati',
    'pure veg restaurant Srikalahasti',
    'Yerpedu highway veg dining',
    'Satvik Jain food Tirupati',
    'South Indian tiffins Yerpedu',
  ],
  openGraph: {
    title: 'G7 Restaurant · 100% Pure Veg Dining',
    description:
      'Taste | Trust | Purity — In Every Bowl. 121 authentic pure vegetarian dishes with real ingredient stories & live online ordering.',
    url: 'https://www.g7hotels.in/g7-restaurant',
    siteName: 'G7 Hotels',
    type: 'website',
    images: [
      {
        url: '/images/dishes/masala-dosa.webp',
        width: 640,
        height: 480,
        alt: 'G7 Restaurant Pure Veg Masala Dosa & South Indian Tiffins',
      },
    ],
  },
};

const RESTAURANT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'G7 Restaurant · Pure Veg',
  url: 'https://www.g7hotels.in/g7-restaurant',
  image: 'https://www.g7hotels.in/images/dishes/south-thali.webp',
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
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '1069',
  },
};

export default function G7RestaurantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(RESTAURANT_JSON_LD) }}
      />
      {children}
    </>
  );
}
