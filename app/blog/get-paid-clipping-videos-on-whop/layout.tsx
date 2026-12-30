import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'How Video Clipping Gigs Work',
  description: 'Learn where clipping opportunities appear, how short-form deliverables are structured, and which editing steps can be assisted by AI.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
