import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Live Order Tracking | G7 Hotels Dining',
  description: 'Track your G7 Hotels culinary order in real time from chef preparation to delivery.',
};

export default function TrackOrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
