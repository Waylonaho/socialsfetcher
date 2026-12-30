import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: '4K and 1080p Video Extractor',
  description: 'Paste a public video URL to request an available MP4 stream, with support for high-resolution workflows and authorized archiving.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
