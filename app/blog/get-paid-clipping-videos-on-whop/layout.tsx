import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Paid Clipping Videos on Whop: How It Works',
  description: 'Where clipping gigs are posted, what brands pay per clip, and how to automate most of the cutting and captioning with AI tools.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
