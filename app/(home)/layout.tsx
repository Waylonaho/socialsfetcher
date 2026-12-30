import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'SocialsFetcher — Free Creator Video Tools & 2026 Specs' },
  description:
    'Free browser tools for short-form creators: check 9:16 safe zones, test hooks, calculate export bitrates, time teleprompter scripts, and save clean MP4s.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
