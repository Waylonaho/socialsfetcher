import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Creator Tool Access Alternatives',
  description: 'A comparison of shared-account group buys and browser-based access for creator and marketing tools, including practical security considerations.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
