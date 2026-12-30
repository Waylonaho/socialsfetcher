import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Faceless Channel Tool Stack',
  description: 'A practical software checklist for faceless YouTube, TikTok, and Reels workflows, from research and scripting to editing and reporting.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
