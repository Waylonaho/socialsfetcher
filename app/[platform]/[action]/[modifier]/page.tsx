import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import ToolClient from './ToolClient';

interface PageProps {
  params: Promise<{
    platform: string;
    action: string;
    modifier: string;
  }>;
}

// Primary high-intent combinations kept indexed in Google & sitemap.xml
export const INDEXED_PRIMARY_ROUTES = [
  { platform: 'tiktok', action: 'download', modifier: 'no-watermark' },
  { platform: 'tiktok', action: 'video', modifier: 'mp4' },
  { platform: 'tiktok', action: 'video', modifier: 'mp3' },
  { platform: 'instagram', action: 'reels', modifier: 'downloader' },
  { platform: 'instagram', action: 'video', modifier: 'mp4' },
  { platform: 'instagram', action: 'video', modifier: '1080p-hd' },
  { platform: 'youtube', action: 'shorts', modifier: 'saver' },
  { platform: 'youtube', action: 'video', modifier: 'mp4' },
  { platform: 'youtube', action: 'video', modifier: 'audio-extract' },
  { platform: 'twitter', action: 'video', modifier: 'mp4' },
  { platform: 'twitter', action: 'download', modifier: 'high-quality' },
  { platform: 'twitter', action: 'video', modifier: 'saver' },
];

function isIndexedPrimaryRoute(platform: string, action: string, modifier: string): boolean {
  return INDEXED_PRIMARY_ROUTES.some(
    (r) => r.platform === platform && r.action === action && r.modifier === modifier
  );
}

const PLATFORM_DETAILS: Record<
  string,
  {
    displayName: string;
    clipLabel: string;
    specsNote: string;
    tip: string;
  }
> = {
  tiktok: {
    displayName: 'TikTok',
    clipLabel: 'TikTok video',
    specsNote: '1080 × 1920 vertical MP4 (H.264) • Keep captions inside the 880 × 1350 px safe box.',
    tip: 'If you are saving one of your own TikTok drafts or published videos to repost on Reels or Shorts, grabbing the clean stream avoids the bouncing watermark overlay.',
  },
  instagram: {
    displayName: 'Instagram',
    clipLabel: 'Instagram Reel',
    specsNote: '1080 × 1920 vertical MP4 • 48 kHz AAC stereo audio.',
    tip: 'Instagram compresses re-uploaded clips heavily if the bitrate is too high—keep your final export around 8–12 Mbps before publishing.',
  },
  youtube: {
    displayName: 'YouTube',
    clipLabel: 'YouTube Short',
    specsNote: '1080 × 1920 (up to 60fps) • 320 kbps AAC audio.',
    tip: 'Use clean audio stems and original commentary when remixing or referencing clips so your Shorts stay eligible for revenue sharing.',
  },
  twitter: {
    displayName: 'X (Twitter)',
    clipLabel: 'X video clip',
    specsNote: '1080 × 1920 vertical or 1920 × 1080 landscape MP4.',
    tip: 'Always credit the original creator handle when quoting or reacting to public X video clips in your own commentary.',
  },
};

export async function generateStaticParams() {
  const platforms = ['tiktok', 'instagram', 'youtube', 'twitter'];
  const actions = ['download', 'reels', 'shorts', 'video'];
  const modifiers = [
    'no-watermark',
    'downloader',
    'saver',
    'mp4',
    'high-quality',
    '1080p-hd',
    'without-watermark',
    'audio-extract',
    'mp3',
  ];

  const paths = [];
  for (const platform of platforms) {
    for (const action of actions) {
      for (const modifier of modifiers) {
        paths.push({ platform, action, modifier });
      }
    }
  }
  return paths;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { platform, action, modifier } = await params;
  const info = PLATFORM_DETAILS[platform] || {
    displayName: platform.charAt(0).toUpperCase() + platform.slice(1),
    clipLabel: `${platform} video`,
  };
  const mName = modifier.replace(/-/g, ' ');
  const shouldIndex = isIndexedPrimaryRoute(platform, action, modifier);

  return {
    title: `${info.displayName} ${action.toUpperCase()} (${mName.toUpperCase()}) — Save Clean MP4s | SocialsFetcher`,
    description: `Save your public ${info.displayName} ${action} clips in clean ${mName} format for offline editing, backup, and cross-posting. Free browser tool—no login required.`,
    alternates: {
      canonical: `https://www.socialsfetcher.com/${platform}/${action}/${modifier}`,
    },
    robots: shouldIndex
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function DynamicToolPage({ params }: PageProps) {
  const { platform, action, modifier } = await params;
  const info = PLATFORM_DETAILS[platform] || {
    displayName: platform.charAt(0).toUpperCase() + platform.slice(1),
    clipLabel: `${platform} clip`,
    specsNote: '1080 × 1920 MP4 • Standard AAC audio.',
    tip: 'Always verify creator permissions and keep essential captions inside platform safe zones.',
  };
  const cleanMod = modifier.replace(/-/g, ' ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${info.displayName} ${action} (${cleanMod})`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software partner links.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-3xl mx-auto px-4 py-12 text-center w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex justify-center items-center gap-2">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <span className="capitalize text-slate-200">{info.displayName} {action} ({cleanMod})</span>
        </nav>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white capitalize tracking-tight">
          {info.displayName} {action} Saver <span className="text-indigo-400">({cleanMod})</span>
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
          Paste a public {info.displayName} link below to grab a clean MP4 copy of your video for offline editing, backup, or vertical re-framing.
        </p>

        {/* Client Interactivity Component */}
        <ToolClient platform={platform} action={action} modifier={modifier} />

        {/* Platform-Specific Editor Note */}
        <div className="mt-8 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-left text-xs space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-indigo-400 uppercase tracking-wider text-[10px]">
              {info.displayName} Format &amp; Safe-Zone Note
            </span>
            <span className="text-slate-400 font-mono text-[11px]">{info.specsNote}</span>
          </div>
          <p className="text-slate-300 leading-relaxed">{info.tip}</p>
        </div>

        {/* Simple 3-Step Walkthrough */}
        <section className="mt-12 text-left space-y-5 pt-8 border-t border-slate-800">
          <h2 className="text-xl font-bold text-white">How to Save a {info.displayName} Clip in 3 Steps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-indigo-400 block mb-1">1. Copy the Link</strong>
              <p className="text-slate-400">Open {info.displayName}, tap Share on the public post you want to save, and choose &ldquo;Copy Link&rdquo;.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-indigo-400 block mb-1">2. Paste &amp; Fetch</strong>
              <p className="text-slate-400">Drop the URL into the box above to pull the direct MP4 video stream in your browser.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-indigo-400 block mb-1">3. Check Safe Zones</strong>
              <p className="text-slate-400">Before re-uploading anywhere else, check your captions in our 9:16 Safe-Zone tool.</p>
            </div>
          </div>
        </section>

        {/* Cross-Link Utility Network */}
        <section className="mt-10 text-left border-t border-slate-800 pt-8 space-y-4">
          <h2 className="text-lg font-bold text-white">Next Steps Before You Post</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Link href="/tools/safe-zone-canvas" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">9:16 Safe-Zone Preview Tool</strong>
              <span className="text-slate-400">Make sure your captions stay clear of TikTok, Reels, and Shorts buttons.</span>
            </Link>
            <Link href="/specs" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">2026 Video Specs &amp; Bitrate Cheat Sheet</strong>
              <span className="text-slate-400">Use the exact export settings that prevent blurry uploads.</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
