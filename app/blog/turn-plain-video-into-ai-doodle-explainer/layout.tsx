import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Turn Plain Video Into an AI Doodle Explainer',
  description: 'The 3-click workflow that converts a flat talking-head clip into a high-retention doodle explainer with captions and motion.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
