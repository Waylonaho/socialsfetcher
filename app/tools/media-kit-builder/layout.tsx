import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Creator Rate Card and Media Kit',
  description: 'Enter platform, niche, median views, engagement, and audience details to generate rate-card ranges and a brand outreach email.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
