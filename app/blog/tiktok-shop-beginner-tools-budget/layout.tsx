import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'TikTok Shop Beginner Tool Stack',
  description: 'A starter workflow for product research, competitor checks, content planning, and sales tracking on TikTok Shop.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
