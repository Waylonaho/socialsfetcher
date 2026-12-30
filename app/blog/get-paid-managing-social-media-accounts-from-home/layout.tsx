import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Managing Social Accounts From Home',
  description: 'An overview of social media management work, including posting, replies, short-form publishing, client outreach, and retainer planning.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
