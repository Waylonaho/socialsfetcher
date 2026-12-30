'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

export default function HomePage() {
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';
  const EPIDEMIC_LINK = 'https://share.epidemicsound.com/mvog5c';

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
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software partner links on this page.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-12 text-center w-full">
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-950 border border-indigo-700/60 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Free Browser Tools for Short-Form Creators
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Save Clean 1080p Video Clips <br className="hidden sm:inline" />
          <span className="text-indigo-400">Without Watermarks</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Paste a public TikTok, Instagram Reel, YouTube Short, or X link below to grab a clean MP4 copy for offline editing, backup, or vertical re-framing—no login or app install needed.
        </p>

        {/* Downloader Form Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl mb-12 max-w-2xl mx-auto">
          <form onSubmit={handleFetch} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste a public TikTok, Reels, Shorts, or X video link..."
                required
                className="flex-grow px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-sm transition shadow-lg disabled:opacity-50 shrink-0"
              >
                {status === 'loading' ? 'Fetching...' : 'Get MP4'}
              </button>
            </div>
          </form>

          {/* Real Download + Affiliate Bridge */}
          {status === 'success' && downloadUrl && (
            <div className="mt-6 p-5 rounded-xl bg-slate-950 border border-emerald-500/40 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Your Video Is Ready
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
                  ⬇️ Download MP4 File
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
                  Direct Download Blocked by Platform
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                This platform blocked direct server fetching for that specific link. You can still import, crop, and caption the clip using our partner AI editor:
              </p>
              <a
                href={OPUSCLIP_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition shadow-md"
              >
                Edit &amp; Reframe in OpusClip Free →
              </a>
            </div>
          )}
        </div>

        {/* Full Creator Pre-Flight & Post-Production Suite (All 7 Tools + 2026 Specs) */}
        <section className="mt-12 text-left space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white">Free Creator Editing &amp; Planning Tools</h2>
            <Link href="/specs" className="text-xs font-bold text-indigo-400 hover:text-indigo-300">
              2026 Video Specs Cheat Sheet →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
            <Link href="/tools/hook-scorer" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">1. Video Hook Scorer</h3>
              <p className="text-slate-400">Test your first 3 seconds before filming and get sharper openers.</p>
            </Link>
            <Link href="/tools/creator-teleprompter" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">2. Creator Teleprompter</h3>
              <p className="text-slate-400">Auto-scrolling script timer with mirror mode and WPM speed control.</p>
            </Link>
            <Link href="/tools/safe-zone-canvas" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">3. 9:16 Safe-Zone Preview</h3>
              <p className="text-slate-400">Check that captions stay clear of TikTok, Reels &amp; Shorts buttons.</p>
            </Link>
            <Link href="/tools/bitrate-calculator" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">4. Bitrate &amp; File Size Calc</h3>
              <p className="text-slate-400">Stop blurry uploads with the exact Mbps export targets for your clip.</p>
            </Link>
            <Link href="/tools/rpm-calculator" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition">
              <h3 className="font-bold text-white mb-1">2026 RPM &amp; Payout Calc</h3>
              <p className="text-slate-400">Estimate TikTok Rewards, Shorts &amp; sponsor rates across 15 niches.</p>
            </Link>
            <Link href="/tools/copyright-checklist" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Copyright Risk Checker</h3>
              <p className="text-slate-400">Check music licensing and clip rules before posting monetized videos.</p>
            </Link>
            <Link href="/tools/studio-gear-configurator" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <h3 className="font-bold text-white mb-1">Studio Gear Configurator</h3>
              <p className="text-slate-400">Build a clean mic, light, and tripod setup that fits your budget.</p>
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

        {/* Free 2026 Creator Download Strip */}
        <section className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-500/40 text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
              Free 2026 Creator Downloads
            </span>
            <h2 className="text-base font-bold text-white">
              Grab Our Safe-Zone PNG Overlays, 50-Hook Playbook &amp; Sponsorship Media Kit
            </h2>
            <p className="text-xs text-slate-400">
              No signup wall—download the transparent CapCut/Premiere overlays or fillable brand rate card in one click.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold shrink-0">
            <a
              href="/downloads/socialsfetcher-safe-zones-2026.zip"
              download
              className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition"
            >
              ⬇️ Safe-Zone PNGs
            </a>
            <a
              href="/downloads/socialsfetcher-viral-hook-playbook-2026.pdf"
              download
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              ⬇️ Hook Playbook
            </a>
            <a
              href="/downloads/socialsfetcher-creator-media-kit-2026.pdf"
              download
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              ⬇️ Media Kit PDF
            </a>
          </div>
        </section>

        {/* Platform Extractors */}
        <section className="mt-8 text-left space-y-4">
          <h2 className="text-lg font-bold text-white">Save Clips by Platform</h2>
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

        {/* Featured Creator Growth & Troubleshooting Playbooks */}
        <section className="mt-10 text-left space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Popular Creator Guides &amp; Fixes</h2>
            <Link href="/blog" className="text-xs font-bold text-indigo-400 hover:text-indigo-300">
              Browse All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
            <Link href="/blog/tiktok-shadowban-survival-guide" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">TikTok Shadowban &amp; 200-View Jail Fix</strong>
              <span className="text-slate-400">Figure out why views stalled and how to reset account momentum.</span>
            </Link>
            <Link href="/blog/build-passive-digital-income-stream-for-beginners" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">Build a Passive Digital Income Stream</strong>
              <span className="text-slate-400">Turn short-form organic views into simple digital product sales.</span>
            </Link>
            <Link href="/blog/get-paid-managing-social-media-accounts-from-home" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">Get Paid Managing Social Accounts</strong>
              <span className="text-slate-400">Land monthly retainer clients using short-form editing workflows.</span>
            </Link>
            <Link href="/blog/how-to-save-an-x-video-with-permission" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">How to Save an X / Twitter Video Safely</strong>
              <span className="text-slate-400">Grab clean 1080p MP4 clips with proper creator attribution.</span>
            </Link>
            <Link href="/blog/cheapest-way-to-get-kalodata" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">Cheapest Way to Access Kalodata Analytics</strong>
              <span className="text-slate-400">Research trending TikTok Shop products without full enterprise fees.</span>
            </Link>
            <Link href="/blog/how-to-get-chatgpt-plus-cheaper" className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <strong className="text-white block mb-1">How to Get ChatGPT Plus &amp; AI Tools Cheaper</strong>
              <span className="text-slate-400">Bundle 50+ creator AI apps under one monthly pass.</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
