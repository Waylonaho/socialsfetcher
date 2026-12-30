import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Safer Group-Buy Alternative for PiPiADS & Kalodata (2026)',
  description: 'Legacy group buys mean broken logins and laggy remote desktops. How to get PiPiADS, Kalodata and AI tools without sharing accounts.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
