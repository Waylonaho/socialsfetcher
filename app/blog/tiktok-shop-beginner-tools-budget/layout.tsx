import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TikTok Shop Beginner Software Stack Under $30/Month',
  description: 'Launching on TikTok Shop? The budget tool stack for finding products, checking competitors and tracking sales — without guessing.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
