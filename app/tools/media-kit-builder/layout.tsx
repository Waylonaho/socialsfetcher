import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Creator Rate Card & Media Kit Builder (Free)',
  description: 'Enter your handle, niche and median views to get brand-deal rates and a ready-to-send pitch email. Copy both in one click. Free, no signup.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
