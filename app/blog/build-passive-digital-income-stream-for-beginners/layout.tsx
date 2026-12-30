import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Digital Product Income: Beginner Plan',
  description: 'A beginner plan for choosing a digital product, setting up delivery, and building traffic from search and short-form content.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
