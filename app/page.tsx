'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

export default function HomePage() {
  const OPUSCLIP_LINK = "https://opus.pro/?via=waylon";
  const EPIDEMIC_LINK = "https://share.epidemicsound.com/mvog5c";

  const [url, setUrl] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setStatus('loading');
    setDownloadUrl('');

    try {
      const res = await fetch('/api/fetch-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: url }),
      });

      const data = await res.json();

      if (data.success && data.downloadUrl) {
        setDownloadUrl(data.downloadUrl);
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      {/* Mandatory FTC / Partner Disclosure */}
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software partner links on this page.</span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-12 text-center w-full">
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-950 border border-indigo-700/60 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Creator Command Center • 2026 Engine
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Extract Clean 1080p Video Streams <br className="hidden sm:inline" />
          <span className="text-indigo-400">Without Watermarks</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Paste any public TikTok, Instagram Reel, YouTube Short, or X clip URL below to extract raw video containers or auto-repurpose footage for cross-posting.
        </p>

        {/* Downloader Form Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl mb-12 max-w-2xl mx-auto">
          <form onSubmit={handleFetch} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste video URL (TikTok, Reels, Shorts, X)..."
                required
                className="flex-grow px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-sm transition shadow-lg disabled:opacity-50 shrink-0"
              >
                {status === 'loading' ? 'Extracting...' : 'Fetch Media'}
              </button>
            </div>
          </form>

          {/* Real Download + Affiliate Bridge */}
          {status === 'success' && downloadUrl && (
            <div className="mt-6 p-5 rounded-xl bg-slate-950 border border-emerald-500/40 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Stream Extract Ready
                </span>
                <span className="text-[11px] text-slate-500">1080p MP4 Format</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition text-center shadow-md flex items-center justify-center gap-1"
                >
                  ⬇️ Download Real MP4 File
                </a>

                <a
                  href={OPUSCLIP_LINK}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition text-center shadow-md flex items-center justify-center gap-1"
                >
                  ✨ Auto-Crop &amp; Caption in OpusClip →
                </a>
              </div>
            </div>
          )}

          {/* Fallback State */}
          {status === 'error' && (
            <div className="mt-6 p-5 rounded-xl bg-slate-950 border border-amber-500/40 text-left space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-0.5 rounded uppercase">
                  Restricted Media Notice
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Direct server extraction was restricted for this specific link. You can still clip, edit, and reframe this video using our partner AI tool:
              </p>
              <a
                href={OPUSCLIP_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition shadow-md"
              >
                Process Clip in OpusClip Free →
              </a>
            </div>
          )}
        </div>

        {/* Full Creator Pre-Flight & Post-Production Suite (All 7 Tools + 2026 Specs) */}
        <section className="mt-12 text-left space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white">Daily Creator Production Suite</h2>
            <Link href="/specs" className="text-xs font-bold text-indigo-400 hover:text-indigo-300">
              2026 Video Specs Cheat Sheet →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
            <Link href="/tools/rpm-calculator" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition">
              <h3 className="font-bold text-white mb-1">2026 RPM &amp; Payout Calc</h3>
              <p className="text-slate-400">Estimate TikTok Rewards &amp; Shorts earnings per 1K views.</p>
            </Link>
            <Link href="/tools/copyright-checklist" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Copyright Risk Checker</h3>
              <p className="text-slate-400">Audit music licensing &amp; originality before publishing.</p>
            </Link>
            <Link href="/tools/creator-teleprompter" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Creator Teleprompter</h3>
              <p className="text-slate-400">Auto-scrolling WPM script timer with mirror mode.</p>
            </Link>
            <Link href="/tools/hook-scorer" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Viral Hook Scorer</h3>
              <p className="text-slate-400">Analyze your opening 3-second hook for scroll-stop power.</p>
            </Link>
            <Link href="/tools/safe-zone-canvas" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">9:16 Safe-Zone Overlay</h3>
              <p className="text-slate-400">Preview TikTok, Reels &amp; Shorts UI overlays before exporting.</p>
            </Link>
            <Link href="/tools/bitrate-calculator" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Bitrate &amp; File Size Calc</h3>
              <p className="text-slate-400">Prevent compression blur with exact Mbps export targets.</p>
            </Link>
            <Link href="/tools/studio-gear-configurator" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Studio Gear Configurator</h3>
              <p className="text-slate-400">Build an itemized lighting, mic, and camera rig for your budget.</p>
            </Link>
            <a
              href={EPIDEMIC_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/40 hover:border-indigo-400 transition"
            >
              <h3 className="font-bold text-indigo-300 mb-1">Royalty-Free Music Library ↗</h3>
              <p className="text-slate-400">55,000+ cleared tracks &amp; SFX (Free 30-day creator trial).</p>
            </a>
          </div>
        </section>

        {/* Platform Extractors */}
        <section className="mt-8 text-left space-y-4">
          <h2 className="text-lg font-bold text-white">Platform Video Extractors</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <Link href="/tiktok/download/no-watermark" className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition font-bold text-white">
              TikTok Saver →
            </Link>
            <Link href="/instagram/reels/downloader" className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition font-bold text-white">
              Reels Downloader →
            </Link>
            <Link href="/youtube/shorts/saver" className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition font-bold text-white">
              Shorts Saver →
            </Link>
            <Link href="/twitter/video/mp4" className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition font-bold text-white">
              X / Twitter MP4 →
            </Link>
          </div>
        </section>

        {/* Featured Creator Growth & Troubleshooting Playbooks (Direct Root Links for Fast Indexing) */}
        <section className="mt-10 text-left space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Featured Creator Playbooks &amp; Troubleshooting</h2>
            <Link href="/blog" className="text-xs font-bold text-indigo-400 hover:text-indigo-300">
              Browse All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
            <Link href="/blog/tiktok-shadowban-survival-guide" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">TikTok Shadowban &amp; 200-View Jail Fix</strong>
              <span className="text-slate-400">Diagnose algorithmic reach drops and reset account trust.</span>
            </Link>
            <Link href="/blog/build-passive-digital-income-stream-for-beginners" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">Build a Passive Digital Income Stream</strong>
              <span className="text-slate-400">Turn short-form organic views into automated digital sales.</span>
            </Link>
            <Link href="/blog/get-paid-managing-social-media-accounts-from-home" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">Get Paid Managing Social Accounts</strong>
              <span className="text-slate-400">Land monthly retainer clients using short-form editing workflows.</span>
            </Link>
            <Link href="/blog/how-to-save-an-x-video-with-permission" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">How to Save an X / Twitter Video Safely</strong>
              <span className="text-slate-400">Extract clean 1080p MP4 clips with creator attribution.</span>
            </Link>
            <Link href="/blog/cheapest-way-to-get-kalodata" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">Cheapest Way to Access Kalodata Analytics</strong>
              <span className="text-slate-400">Research viral TikTok Shop products without paying full enterprise rates.</span>
            </Link>
            <Link href="/blog/how-to-get-chatgpt-plus-cheaper" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">How to Get ChatGPT Plus &amp; AI Tools Cheaper</strong>
              <span className="text-slate-400">Bundle 50+ creator AI apps under a single monthly pass.</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
