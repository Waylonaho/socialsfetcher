import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Creator Studio Gear Configurator',
  description: 'Choose a video format, filming environment, and budget to get a practical checklist covering lighting, audio, mounting, and storage.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
