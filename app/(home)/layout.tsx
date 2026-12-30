import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: { absolute: 'SocialsFetcher Creator Video Tools' },
  description: 'Browser tools for short-form creators: save public video links as MP4, check safe zones, score hooks, time scripts, and plan exports.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
