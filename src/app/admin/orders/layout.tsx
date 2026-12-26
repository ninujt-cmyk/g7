import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kitchen & Order Queue | G7 Hotels Staff',
  description: 'Manage incoming online food orders, update preparation status, and toggle menu availability.',
};

export default function AdminOrdersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
