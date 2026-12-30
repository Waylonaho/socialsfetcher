import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'TikTok Ad Agency Tool Checklist',
  description: 'A lean checklist for TikTok ad research, editing, reporting, and client workflows when starting a small advertising service.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
