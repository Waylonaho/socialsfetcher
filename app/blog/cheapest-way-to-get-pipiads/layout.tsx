import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'PiPiADS Access and Research Guide',
  description: 'A practical look at PiPiADS research workflows, plan considerations, ad discovery, product research, and shared-account risks.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
