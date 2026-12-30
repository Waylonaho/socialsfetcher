import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faceless Channel Software Stack Under $30/Month',
  description: 'Run faceless YouTube, TikTok and Reels channels on one lean tool stack. The exact software, what each job costs, and what to skip.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
