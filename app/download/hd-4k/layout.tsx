import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '4K & 1080p Video Extractor — Highest Bitrate, No Watermark',
  description: 'Paste a public TikTok, Reels, Shorts or X link to pull the highest-bitrate MP4 available, without platform downsampling or watermarks.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
