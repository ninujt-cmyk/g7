import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'G7 Restaurant | Heirloom Andhra, Satvik & Royal Indian Dining',
  description:
    'Experience G7 Restaurant in Yerpedu, Srikalahasti & Tirupati. Interactive overhead table menu, spice map of India, fiery Rayalaseema heat meter, Satvik/Jain kitchen, and live online ordering.',
};

export default function G7RestaurantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
