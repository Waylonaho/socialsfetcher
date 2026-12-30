import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'A Plain-English Smartphone Guide',
  description: 'Step-by-step phone settings for larger text, fewer accidental taps, easier calls and photos, and handling unwanted messages.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
