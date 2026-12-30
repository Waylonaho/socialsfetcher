import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Kalodata Access and Feature Guide',
  description: 'An overview of Kalodata research workflows, including TikTok Shop product signals, creator tracking, and subscription access options.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
