import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Order Food Online | G7 Hotels Dining, In-Room & Highway Pickup',
  description:
    'Order signature Rayalaseema, Mughlai, Satvik/Jain & global dishes directly from G7 Hotels kitchens. Enjoy in-room dining, express pickup at Merlapaka Toll Plaza, or local delivery.',
};

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
