import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'AI Doodle Explainer Video Workflow',
  description: 'A workflow for turning a script or clip into a hand-drawn explainer with sketch paths, pacing, captions, and an MP4 export.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
