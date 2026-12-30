import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build a Passive Digital Income Stream: Beginner Plan',
  description: 'A plain, step-by-step plan to a first digital product and daily sales — no tech background needed. What to sell, where, and in what order.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
