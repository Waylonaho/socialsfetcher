import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Simple Guide to Smartphone Sanity for Boomers',
  description: 'Tiny text, surprise taps, spam texts — fixed in plain English. Step-by-step phone settings that make calls, texts and photos easier.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
