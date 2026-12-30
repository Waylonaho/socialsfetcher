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

  const toolCards = [
    { href: '/tools/hook-scorer', title: 'Video Hook Scorer', copy: 'Review the opening seconds of a script or video idea.' },
    { href: '/tools/creator-teleprompter', title: 'Creator Teleprompter', copy: 'Keep a script visible with a simple timer and speed control.' },
    { href: '/tools/safe-zone-canvas', title: '9:16 Safe-Zone Preview', copy: 'Check that text stays clear of platform controls.' },
    { href: '/tools/bitrate-calculator', title: 'Bitrate & File Size Calculator', copy: 'Estimate an export size from duration and bitrate.' },
    { href: '/tools/rpm-calculator', title: 'RPM & Payout Calculator', copy: 'Run estimates for short-form video revenue scenarios.' },
    { href: '/tools/copyright-checklist', title: 'Copyright Risk Checker', copy: 'Review common music and clip-use questions before posting.' },
    { href: '/tools/studio-gear-configurator', title: 'Studio Gear Configurator', copy: 'Compare a practical mic, light, and tripod setup.' },
  ];

  const guideCards = [
    { href: '/blog/tiktok-shadowban-survival-guide', title: 'Troubleshoot a TikTok Reach Drop', copy: 'A checklist for reviewing account and content signals.' },
    { href: '/blog/build-passive-digital-income-stream-for-beginners', title: 'Plan a Digital Product Workflow', copy: 'A practical starting point for turning content into a product.' },
    { href: '/blog/get-paid-managing-social-media-accounts-from-home', title: 'Manage Social Accounts for Clients', copy: 'Set up a repeatable short-form editing workflow.' },
    { href: '/blog/how-to-save-an-x-video-with-permission', title: 'Save an X Video With Permission', copy: 'Download and credit a clip responsibly.' },
    { href: '/blog/cheapest-way-to-get-kalodata', title: 'Compare TikTok Shop Analytics Options', copy: 'Questions to ask before choosing an analytics service.' },
    { href: '/blog/how-to-get-chatgpt-plus-cheaper', title: 'Compare Creator AI Tools', copy: 'A framework for comparing subscriptions and features.' },
  ];

  return (
    <div className="min-h-screen bg-[#111315] text-[#f4f1ea] font-sans">
      <div className="border-b border-[#303438] bg-[#1a1d20] px-4 py-2 text-center text-[11px] text-[#b8b5ad]">
        Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software partner links on this page.
      </div>

      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
        <section className="mx-auto max-w-4xl border-b border-[#303438] pb-12 text-center sm:pb-16">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#f2a65a]">Social video utility</p>
          <h1 className="max-w-3xl mx-auto text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[#fffdf8] sm:text-6xl">
            Save a public social video as an MP4.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#b8b5ad] sm:text-lg">
            Paste a TikTok, Instagram Reel, YouTube Short, or X link. The tool tries to prepare a downloadable copy without requiring a login or app install.
          </p>

          <div className="mx-auto mt-9 max-w-3xl border border-[#474b4f] bg-[#1a1d20] p-4 text-left sm:p-5">
            <form onSubmit={handleFetch} className="space-y-3">
              <label htmlFor="video-url" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#d8d4cb]">
                Public video URL
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="video-url"
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  required
                  className="min-w-0 flex-1 border border-[#555a5e] bg-[#111315] px-4 py-3 text-sm text-[#fffdf8] placeholder-[#777b7d] focus:border-[#f2a65a] focus:outline-none focus:ring-1 focus:ring-[#f2a65a]"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="border border-[#f2a65a] bg-[#f2a65a] px-6 py-3 text-sm font-bold text-[#171513] transition hover:bg-[#ffc17a] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === 'loading' ? 'Checking link…' : 'Get MP4'}
                </button>
              </div>
            </form>

            {status === 'success' && downloadUrl && (
              <div className="mt-5 border-t border-[#3a3e41] pt-5">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#9bd4b0]">Your file is ready</h2>
                  <span className="text-xs text-[#8f928f]">MP4 download</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a href={downloadUrl} target="_blank" rel="noopener noreferrer" download className="border border-[#9bd4b0] bg-[#9bd4b0] px-4 py-3 text-center text-xs font-bold text-[#162019] transition hover:bg-[#b5e5c5]">
                    Download MP4
                  </a>
                  <a href={OPUSCLIP_LINK} target="_blank" rel="noopener noreferrer sponsored" className="border border-[#555a5e] bg-[#24282b] px-4 py-3 text-center text-xs font-bold text-[#f4f1ea] transition hover:border-[#f2a65a] hover:text-[#ffc17a]">
                    Edit or reframe in OpusClip →
                  </a>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-5 border-t border-[#3a3e41] pt-5">
                <h2 className="text-sm font-bold text-[#f2c27b]">This link could not be fetched directly</h2>
                <p className="mt-2 text-xs leading-5 text-[#b8b5ad]">Some platforms block server downloads or require a different kind of link. You can try again with another public URL, or use the partner editor below.</p>
                <a href={OPUSCLIP_LINK} target="_blank" rel="noopener noreferrer sponsored" className="mt-4 block border border-[#555a5e] bg-[#24282b] px-4 py-3 text-center text-xs font-bold text-[#f4f1ea] transition hover:border-[#f2a65a] hover:text-[#ffc17a]">
                  Open OpusClip →
                </a>
              </div>
            )}
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[11px] leading-5 text-[#85898a]">Only download and reuse videos you have permission to save. Availability depends on the source platform and link.</p>
        </section>

        <section className="border-b border-[#303438] py-10 sm:py-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#f2a65a]">More tools</p>
              <h2 className="mt-1 text-xl font-bold text-[#fffdf8]">Useful checks for short-form video</h2>
            </div>
            <Link href="/specs" className="text-xs font-bold text-[#f2a65a] hover:text-[#ffc17a]">Video specs &amp; safe zones →</Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {toolCards.map((tool) => (
              <Link key={tool.href} href={tool.href} className="border border-[#3b3f42] bg-[#1a1d20] p-4 transition hover:border-[#f2a65a]">
                <h3 className="text-sm font-bold text-[#fffdf8]">{tool.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#a9aaa5]">{tool.copy}</p>
              </Link>
            ))}
            <a href={EPIDEMIC_LINK} target="_blank" rel="noopener noreferrer sponsored" className="border border-[#3b3f42] bg-[#1a1d20] p-4 transition hover:border-[#f2a65a]">
              <h3 className="text-sm font-bold text-[#fffdf8]">Music and sound library ↗</h3>
              <p className="mt-2 text-xs leading-5 text-[#a9aaa5]">Browse licensed music and sound effects through our partner link.</p>
            </a>
          </div>
        </section>

        <section className="border-b border-[#303438] py-10 sm:py-12">
          <div className="flex flex-col justify-between gap-5 border border-[#474b4f] bg-[#1a1d20] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#f2a65a]">Downloads</p>
              <h2 className="mt-1 text-lg font-bold text-[#fffdf8]">Reference files for your editing workflow</h2>
              <p className="mt-2 max-w-2xl text-xs leading-5 text-[#a9aaa5]">Download the safe-zone overlays, hook playbook, or creator media kit. No account is required.</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold sm:justify-end">
              <a href="/downloads/socialsfetcher-safe-zones-2026.zip" download className="border border-[#f2a65a] bg-[#f2a65a] px-3.5 py-2.5 text-[#171513] transition hover:bg-[#ffc17a]">Safe-zone PNGs</a>
              <a href="/downloads/socialsfetcher-viral-hook-playbook-2026.pdf" download className="border border-[#555a5e] px-3.5 py-2.5 text-[#f4f1ea] transition hover:border-[#f2a65a]">Hook playbook</a>
              <a href="/downloads/socialsfetcher-creator-media-kit-2026.pdf" download className="border border-[#555a5e] px-3.5 py-2.5 text-[#f4f1ea] transition hover:border-[#f2a65a]">Media kit PDF</a>
            </div>
          </div>
        </section>

        <section className="border-b border-[#303438] py-10 sm:py-12">
          <div className="mb-5 flex items-end justify-between gap-3">
            <h2 className="text-xl font-bold text-[#fffdf8]">Save by platform</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Link href="/tiktok/download/no-watermark" className="border border-[#3b3f42] bg-[#1a1d20] p-4 text-sm font-bold text-[#fffdf8] transition hover:border-[#f2a65a]">TikTok Saver →</Link>
            <Link href="/instagram/reels/downloader" className="border border-[#3b3f42] bg-[#1a1d20] p-4 text-sm font-bold text-[#fffdf8] transition hover:border-[#f2a65a]">Reels Downloader →</Link>
            <Link href="/youtube/shorts/saver" className="border border-[#3b3f42] bg-[#1a1d20] p-4 text-sm font-bold text-[#fffdf8] transition hover:border-[#f2a65a]">Shorts Saver →</Link>
            <Link href="/twitter/video/mp4" className="border border-[#3b3f42] bg-[#1a1d20] p-4 text-sm font-bold text-[#fffdf8] transition hover:border-[#f2a65a]">X / Twitter MP4 →</Link>
          </div>
        </section>

        <section className="pt-10 sm:pt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#f2a65a]">Guides</p>
              <h2 className="mt-1 text-xl font-bold text-[#fffdf8]">Practical creator notes</h2>
            </div>
            <Link href="/blog" className="text-xs font-bold text-[#f2a65a] hover:text-[#ffc17a]">Browse all guides →</Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {guideCards.map((guide) => (
              <Link key={guide.href} href={guide.href} className="border border-[#3b3f42] bg-[#1a1d20] p-4 transition hover:border-[#f2a65a]">
                <strong className="block text-sm text-[#fffdf8]">{guide.title}</strong>
                <span className="mt-2 block text-xs leading-5 text-[#a9aaa5]">{guide.copy}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
