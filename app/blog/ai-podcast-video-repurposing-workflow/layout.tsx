import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'AI Podcast Repurposing Workflow',
  description: 'A workflow for turning long podcast recordings into vertical clips with hook selection, speaker framing, captions, and batch exports.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
