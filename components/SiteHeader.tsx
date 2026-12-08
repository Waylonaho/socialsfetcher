'use client';

import { useState } from 'react';
import Link from 'next/link';

const QUICK_ITEMS = [
  { title: 'Save Clean MP4 Video (No Watermark)', href: '/', tag: 'Tool' },
  { title: '2026 Video Export Specs & Safe-Zone Cheat Sheet', href: '/specs', tag: 'Cheat Sheet' },
  { title: 'Creator Rate Card & Media Kit Builder', href: '/tools/media-kit-builder', tag: 'New Tool' },
  { title: 'Download Safe-Zone PNG Overlay Pack (.ZIP)', href: '/downloads/socialsfetcher-safe-zones-2026.zip', tag: 'Free ZIP', download: true },
  { title: 'Download 50-Hook Retention Playbook (PDF)', href: '/downloads/socialsfetcher-viral-hook-playbook-2026.pdf', tag: 'Free PDF', download: true },
  { title: 'Download Creator Media Kit & Rate Card (PDF)', href: '/downloads/socialsfetcher-creator-media-kit-2026.pdf', tag: 'Free PDF', download: true },
  { title: '2026 Short-Form RPM & Payout Calculator (15 Niches)', href: '/tools/rpm-calculator', tag: 'Tool' },
  { title: 'Copyright & Mute Risk Checker', href: '/tools/copyright-checklist', tag: 'Tool' },
  { title: 'Creator Teleprompter & Script Timer', href: '/tools/creator-teleprompter', tag: 'Tool' },
  { title: 'Video Hook Scorer & Opener Tester', href: '/tools/hook-scorer', tag: 'Tool' },
  { title: '9:16 Safe-Zone Preview Tool', href: '/tools/safe-zone-canvas', tag: 'Tool' },
  { title: 'Video Bitrate & File Size Calculator', href: '/tools/bitrate-calculator', tag: 'Tool' },
  { title: 'Studio Gear Configurator', href: '/tools/studio-gear-configurator', tag: 'Tool' },
  { title: 'TikTok No-Watermark Saver', href: '/tiktok/download/no-watermark', tag: 'Saver' },
  { title: 'Instagram Reels Downloader', href: '/instagram/reels/downloader', tag: 'Saver' },
  { title: 'YouTube Shorts Saver', href: '/youtube/shorts/saver', tag: 'Saver' },
  { title: 'X / Twitter MP4 Saver', href: '/twitter/video/mp4', tag: 'Saver' },
  { title: 'Why Cross-Posted Video Looks Blurry (Fix)', href: '/blog/why-cross-posted-video-looks-blurry-fix', tag: 'Guide' },
  { title: 'Format Vertical Video Without Black Bars', href: '/blog/format-vertical-video-tiktok-reels-shorts-no-black-bars', tag: 'Guide' },
  { title: 'Get Paid Clipping Videos on Whop', href: '/blog/get-paid-clipping-videos-on-whop', tag: 'Guide' },
  { title: 'About SocialsFetcher & How We Test Tools', href: '/about', tag: 'About' },
];

export default function SiteHeader() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filtered = query.trim()
    ? QUICK_ITEMS.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <header className="border-b border-slate-800 bg-slate-900/85 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="text-xl font-extrabold text-indigo-400 shrink-0">
          Socials<span className="text-white">Fetcher</span>
        </Link>

        {/* Instant Search Input */}
        <div className="relative flex-grow max-w-xs sm:max-w-sm">
          <input
            type="search"
            value={query}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 180)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder="Search tools, specs, PDFs..."
            className="w-full px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />

          {open && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden z-50 text-left">
              {filtered.length === 0 ? (
                <div className="p-3 text-xs text-slate-400">
                  No matches. <Link href="/blog" className="text-indigo-400 underline">Browse all guides →</Link>
                </div>
              ) : (
                filtered.slice(0, 6).map((item) =>
                  item.download ? (
                    <a
                      key={item.href}
                      href={item.href}
                      download
                      className="flex items-center justify-between px-3.5 py-2.5 text-xs hover:bg-slate-800 border-b border-slate-800/60 last:border-none transition"
                    >
                      <span className="text-slate-100 font-medium truncate pr-2">{item.title}</span>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 shrink-0">
                        {item.tag}
                      </span>
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between px-3.5 py-2.5 text-xs hover:bg-slate-800 border-b border-slate-800/60 last:border-none transition"
                    >
                      <span className="text-slate-100 font-medium truncate pr-2">{item.title}</span>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-400 shrink-0">
                        {item.tag}
                      </span>
                    </Link>
                  )
                )
              )}
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-4 text-xs font-medium text-slate-400 shrink-0">
          <Link href="/specs" className="hover:text-indigo-400 transition">2026 Specs</Link>
          <Link href="/tools/rpm-calculator" className="hover:text-indigo-400 transition">RPM Calc</Link>
          <Link href="/tools/media-kit-builder" className="hover:text-emerald-400 transition text-emerald-300">Rate Card</Link>
          <Link href="/tools/hook-scorer" className="hover:text-indigo-400 transition">Hook Scorer</Link>
          <Link href="/tools/safe-zone-canvas" className="hover:text-indigo-400 transition">Safe-Zone</Link>
          <Link href="/blog" className="hover:text-indigo-400 transition">Guides</Link>
        </nav>

        {/* Mobile Tools Drawer Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white border border-slate-700 shrink-0 transition"
        >
          {mobileMenuOpen ? '✕ Close' : 'Tools ▾'}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900 px-4 py-4 space-y-3 text-left text-xs">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/specs"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-semibold"
            >
              2026 Specs &amp; PNGs
            </Link>
            <Link
              href="/tools/media-kit-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-emerald-700/60 text-emerald-300 font-semibold"
            >
              Rate Card &amp; Pitch
            </Link>
            <Link
              href="/tools/rpm-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-semibold"
            >
              RPM &amp; Payout Calc
            </Link>
            <Link
              href="/tools/hook-scorer"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-semibold"
            >
              Video Hook Scorer
            </Link>
            <Link
              href="/tools/creator-teleprompter"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-semibold"
            >
              Teleprompter Timer
            </Link>
            <Link
              href="/tools/safe-zone-canvas"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-semibold"
            >
              9:16 Safe-Zone Tool
            </Link>
            <Link
              href="/tools/bitrate-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-semibold"
            >
              Bitrate Calculator
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-indigo-300 font-semibold"
            >
              All Creator Guides →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
