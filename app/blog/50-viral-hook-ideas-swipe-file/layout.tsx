import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: '50 Short-Form Hook Ideas',
  description: 'A swipe file of opening formulas for TikTok, Reels, and Shorts, with examples for negative-result, hidden-secret, and contrarian hooks.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
