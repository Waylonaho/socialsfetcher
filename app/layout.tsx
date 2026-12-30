import type { Metadata, Viewport } from 'next';
import './globals.css';
import InstallPrompt from '@/components/InstallPrompt';
import SiteFooter from '@/components/SiteFooter';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

export const viewport: Viewport = {
  themeColor: '#4f46e5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.socialsfetcher.com'),
  title: {
    default: 'SocialsFetcher — Free Creator Video Tools, Safe-Zone Overlays & Bitrate Calculators',
    template: '%s | SocialsFetcher',
  },
  description:
    'Free browser tools for short-form creators: check 9:16 safe zones, test video hooks, calculate sharp export bitrates, time teleprompter scripts, and save clean MP4s.',
  openGraph: {
    type: 'website',
    siteName: 'SocialsFetcher',
    title: 'SocialsFetcher — Free Short-Form Video Tools & 2026 Safe-Zone Guides',
    description:
      'Test 9:16 safe-zone overlays, score your 3-second hook, calculate sharp export bitrates, and download free CapCut/Premiere templates.',
    url: 'https://www.socialsfetcher.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SocialsFetcher — Free Short-Form Video Tools & 2026 Safe-Zone Guides',
    description:
      'Test 9:16 safe-zone overlays, score your 3-second hook, calculate sharp export bitrates, and download free CapCut/Premiere templates.',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'SocialsFetcher',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SocialsFetcher',
    url: 'https://www.socialsfetcher.com',
    description:
      'Free browser tools for short-form video creators: 9:16 safe-zone overlays, bitrate calculators, teleprompter timer, and 2026 RPM benchmarks.',
  };

  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen flex flex-col justify-between">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <div className="flex-grow">{children}</div>
        <SiteFooter />
        <InstallPrompt />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
