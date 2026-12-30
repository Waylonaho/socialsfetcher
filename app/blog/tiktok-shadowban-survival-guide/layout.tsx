import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'TikTok Reach Troubleshooting Guide',
  description: 'How to distinguish a possible account restriction from weak content, review posting signals, and improve videos before changing strategy.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
