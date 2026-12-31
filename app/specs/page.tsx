import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import QuickCopyBar from '@/components/QuickCopyBar';
import Image from 'next/image';
import WorkflowBar from '@/components/WorkflowBar';

export const metadata: Metadata = {
  title: '2026 Video Upload Specs & Safe-Zone Cheat Sheet (TikTok, Reels, Shorts & X)',
  description:
    'The exact export settings, bitrates, file size limits, and screen safe-zone margins so your vertical videos stay sharp and readable on TikTok, Reels, YouTube Shorts, and X.',
  alternates: {
    canonical: 'https://www.socialsfetcher.com/specs',
  },
};

export default function VideoSpecsReferencePage() {
  const EPIDEMIC_LINK = 'https://share.epidemicsound.com/mvog5c';
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: '2026 Social Media Video Specs, Bitrates & Safe-Zone Dimensions',
    description:
      'Updated 2026 upload specs, screen safe zones, audio settings, and bitrate targets for TikTok, Instagram Reels, YouTube Shorts, and X.',
    author: {
      '@type': 'Organization',
      name: 'SocialsFetcher',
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
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on partner links on this page.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">2026 Video Specs &amp; Safe-Zone Cheat Sheet</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-amber-950 border border-amber-700/60 text-amber-400 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
            2026 Creator Cheat Sheet
          </span>
          <span className="text-slate-400">• Tested across iOS, Android &amp; Desktop uploads</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          2026 Video Export Specs &amp; Safe-Zone Cheat Sheet
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-3xl leading-relaxed">
          Ever export a crystal-clear video only to watch it turn blurry or get covered up by buttons after you post? Use these export numbers and screen margins for <strong>TikTok, Instagram Reels, YouTube Shorts, and X</strong> so your videos stay crisp and easy to read.
        </p>

        {/* Free Downloadable Creator Pack */}
        <section className="mb-10 p-6 rounded-md bg-slate-900 border border-amber-500/40 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-950 border border-amber-700/60 px-2.5 py-0.5 rounded-sm">
              Free Editing &amp; Growth Pack (No Email Required)
            </span>
            <span className="text-xs text-slate-400">Works in CapCut, Premiere &amp; DaVinci Resolve</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            2026 downloads: safe-zone PNG overlays, hook playbook, and media kit
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Drop the transparent 1080 × 1920 PNG guides directly onto a track above your edit so you don&apos;t place captions behind the like buttons or caption bar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold">
            <a
              href="/downloads/socialsfetcher-safe-zones-2026.zip"
              download
              className="py-3 px-4 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-center transition"
            >
              ⬇️ Safe-Zone PNG Pack (.ZIP)
            </a>
            <a
              href="/downloads/socialsfetcher-viral-hook-playbook-2026.pdf"
              download
              className="py-3 px-4 rounded-md bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-center transition"
            >
              ⬇️ 50-Hook Retention Playbook (PDF)
            </a>
            <a
              href="/downloads/socialsfetcher-creator-media-kit-2026.pdf"
              download
              className="py-3 px-4 rounded-md bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-center transition"
            >
              ⬇️ Sponsorship Media Kit (PDF)
            </a>
          </div>
        </section>

        {/* Visual 4-Card Safe-Zone PNG Preview Gallery */}
        <section className="mb-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Visual 1080 × 1920 Safe-Zone Guide Previews
            </h2>
            <a
              href="/downloads/socialsfetcher-safe-zones-2026.zip"
              download
              className="text-xs font-bold text-amber-400 hover:text-amber-300 underline"
            >
              Download All 4 Transparent PNGs (.ZIP) →
            </a>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Here is what each transparent overlay inside the free zip pack looks like when placed above your 9:16 timeline:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                title: 'TikTok Safe Zone',
                sub: 'Safe: 880 × 1350 px',
                img: '/images/safe-zones/tiktok-safe-zone-1080x1920.png',
              },
              {
                title: 'Instagram Reels',
                sub: 'Safe: 885 × 1320 px',
                img: '/images/safe-zones/instagram-reels-safe-zone-1080x1920.png',
              },
              {
                title: 'YouTube Shorts',
                sub: 'Safe: 870 × 1420 px',
                img: '/images/safe-zones/youtube-shorts-safe-zone-1080x1920.png',
              },
              {
                title: 'Universal Master',
                sub: 'Safe: 870 × 1290 px',
                img: '/images/safe-zones/universal-master-safe-zone-1080x1920.png',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-3 rounded-md bg-slate-900 border border-slate-800 flex flex-col items-center text-center space-y-2"
              >
                <div className="w-full aspect-[9/16] rounded-md bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center">
                  <Image
                    src={card.img}
                    alt={`${card.title} 1080x1920 overlay guide`}
                    width={1080}
                    height={1920}
                    unoptimized
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <strong className="text-xs text-white block">{card.title}</strong>
                  <span className="text-[11px] font-mono text-emerald-400">{card.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Master Spec Comparison Table */}
        <section className="mb-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            1. Best Export Settings by Platform (2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            If you export at a massive 50 Mbps bitrate, social apps aggressively compress your file on upload and smear fine details. Stick inside these typical sweet spots so the platform preserves your sharpness:
          </p>
          <div className="overflow-x-auto rounded-md border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-300 uppercase">
                <tr>
                  <th className="p-4">Platform</th>
                  <th className="p-4">Resolution</th>
                  <th className="p-4">Sweet-Spot Bitrate</th>
                  <th className="p-4">Max File Size</th>
                  <th className="p-4">Audio Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950 text-slate-300">
                <tr>
                  <td className="p-4 font-bold text-white">TikTok</td>
                  <td className="p-4 font-mono">1080 × 1920 (9:16)</td>
                  <td className="p-4 text-emerald-400 font-mono">10–14 Mbps (60fps)</td>
                  <td className="p-4">287 MB (iOS) / 500 MB (Web)</td>
                  <td className="p-4">AAC, 44.1/48 kHz, 192+ kbps</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Instagram Reels</td>
                  <td className="p-4 font-mono">1080 × 1920 (9:16)</td>
                  <td className="p-4 text-emerald-400 font-mono">8–12 Mbps (30/60fps)</td>
                  <td className="p-4">Up to 4 GB (60 mins max)</td>
                  <td className="p-4">AAC, 48 kHz Stereo, 128–256 kbps</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">YouTube Shorts</td>
                  <td className="p-4 font-mono">1080 × 1920 / 4K</td>
                  <td className="p-4 text-emerald-400 font-mono">12–15 Mbps (1080p) / 45 Mbps (4K)</td>
                  <td className="p-4">Up to 256 GB (3 mins max)</td>
                  <td className="p-4">AAC, 48 kHz, 320 kbps</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">X (Twitter)</td>
                  <td className="p-4 font-mono">1080 × 1920 or 1920 × 1080</td>
                  <td className="p-4 text-emerald-400 font-mono">8–12 Mbps (60fps)</td>
                  <td className="p-4">512 MB (Free) / 8 GB (Premium)</td>
                  <td className="p-4">AAC, 44.1 kHz, 128+ kbps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Safe Zone Pixel Margins Table */}
        <section className="mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              2. Where Buttons Cover Your Video (1080 × 1920 Margins)
            </h2>
            <Link
              href="/tools/safe-zone-canvas"
              className="text-xs font-bold text-amber-400 hover:text-amber-300"
            >
              Preview Your Screenshot Live →
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            If you post the same clip to all three apps, keep your text and faces inside the <strong>Universal Center Safe Box (870 × 1290 px)</strong>—leaving 210 px at the top, 420 px at the bottom, 60 px on the left, and 150 px on the right:
          </p>

          <div className="overflow-x-auto rounded-md border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-300 uppercase">
                <tr>
                  <th className="p-4">Platform</th>
                  <th className="p-4">Top (Search / Tabs)</th>
                  <th className="p-4">Bottom (Captions / Audio)</th>
                  <th className="p-4">Right (Like / Share Icons)</th>
                  <th className="p-4">Safe Box Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950 text-slate-300">
                <tr>
                  <td className="p-4 font-bold text-white">TikTok</td>
                  <td className="p-4 font-mono text-amber-400">150 px</td>
                  <td className="p-4 font-mono text-red-400">420 px</td>
                  <td className="p-4 font-mono text-amber-400">140 px</td>
                  <td className="p-4 font-mono text-emerald-400">880 × 1350 px</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Instagram Reels</td>
                  <td className="p-4 font-mono text-amber-400">210 px</td>
                  <td className="p-4 font-mono text-red-400">390 px</td>
                  <td className="p-4 font-mono text-amber-400">135 px</td>
                  <td className="p-4 font-mono text-emerald-400">885 × 1320 px</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">YouTube Shorts</td>
                  <td className="p-4 font-mono text-amber-400">140 px</td>
                  <td className="p-4 font-mono text-red-400">360 px</td>
                  <td className="p-4 font-mono text-amber-400">150 px</td>
                  <td className="p-4 font-mono text-emerald-400">870 × 1420 px</td>
                </tr>
                <tr className="bg-slate-900/50">
                  <td className="p-4 font-bold text-amber-300">Universal Master (All 3)</td>
                  <td className="p-4 font-mono text-amber-400">210 px</td>
                  <td className="p-4 font-mono text-red-400">420 px</td>
                  <td className="p-4 font-mono text-amber-400">150 px</td>
                  <td className="p-4 font-mono text-emerald-400">870 × 1290 px</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick-Copy Render Presets */}
        <QuickCopyBar
          title="1-Click Export & Naming Presets"
          items={[
            { label: 'Universal 1080p Vertical Export', value: '1080x1920 | H.264 High | 60fps | 12 Mbps CBR | AAC 48kHz' },
            { label: 'Clean Project File Name', value: '2026-12_Platform_HookTopic_1080p60_MASTER.mp4' },
            { label: 'Universal Safe-Zone Margins', value: 'Top: 210px | Bottom: 420px | Left: 60px | Right: 150px' },
            { label: 'FTC Affiliate Disclosure Line', value: 'Disclosure: As an Amazon Associate I earn from qualifying purchases.' },
          ]}
        />

        {/* Dual Software Conversion Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
          <div className="p-6 rounded-md bg-slate-900 border border-amber-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                Skip Manual Cropping
              </span>
              <h3 className="text-base font-bold text-white mt-1 mb-1">
                Let OpusClip Frame Your Speakers &amp; Captions Automatically
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Paste a long YouTube or podcast link and OpusClip automatically tracks faces, keeps captions out of the bottom danger zone, and exports ready-to-post 1080p clips.
              </p>
            </div>
            <a
              href={OPUSCLIP_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block text-center py-3 px-4 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition"
            >
              Try OpusClip Auto-Framing Free →
            </a>
          </div>

          <div className="p-6 rounded-md bg-slate-900 border border-amber-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                Copyright-Safe Music &amp; SFX
              </span>
              <h3 className="text-base font-bold text-white mt-1 mb-1">
                Clean Audio Tracks That Won&apos;t Mute Your Videos
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Grab 48 kHz studio tracks and subtle transition sound effects cleared for YouTube Shorts, TikTok Creator Rewards, and sponsored brand deals.
              </p>
            </div>
            <a
              href={EPIDEMIC_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block text-center py-3 px-4 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition"
            >
              Start Free 30-Day Epidemic Sound Trial →
            </a>
          </div>
        </section>

        <WorkflowBar />
      </main>
    </div>
  );
}
