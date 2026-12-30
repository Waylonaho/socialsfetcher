import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Turn a 1-Hour Podcast Into 15 Shorts With AI',
  description: 'The step-by-step workflow podcasters use to cut one long episode into 15 vertical clips in minutes, instead of 12 hours of manual editing.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
