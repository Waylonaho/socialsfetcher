import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Start a TikTok Ad Agency Under $30/Month in Tools',
  description: 'The lean software stack solo founders use to run a TikTok ads agency: ad spy data, editing and reporting without enterprise prices.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
