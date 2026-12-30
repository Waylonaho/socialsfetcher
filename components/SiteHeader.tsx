'use client';

import { useState } from 'react';
import Link from 'next/link';

const QUICK_ITEMS = [
  { title: 'Save a public social video as MP4', href: '/', tag: 'Tool' },
  { title: '2026 Video Export Specs & Safe-Zone Cheat Sheet', href: '/specs', tag: 'Guide' },
  { title: 'Creator Rate Card & Media Kit Builder', href: '/tools/media-kit-builder', tag: 'Tool' },
  { title: 'Download Safe-Zone PNG Overlay Pack (.ZIP)', href: '/downloads/socialsfetcher-safe-zones-2026.zip', tag: 'Download', download: true },
  { title: 'Download Hook Retention Playbook (PDF)', href: '/downloads/socialsfetcher-viral-hook-playbook-2026.pdf', tag: 'Download', download: true },
  { title: 'Download Creator Media Kit & Rate Card (PDF)', href: '/downloads/socialsfetcher-creator-media-kit-2026.pdf', tag: 'Download', download: true },
  { title: '2026 Short-Form RPM & Payout Calculator', href: '/tools/rpm-calculator', tag: 'Tool' },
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
    ? QUICK_ITEMS.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <header className="sticky top-0 z-40 border-b border-[#303438] bg-[#111315]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="shrink-0 text-xl font-bold tracking-[-0.04em] text-[#f2a65a]">
          Socials<span className="text-[#fffdf8]">Fetcher</span>
        </Link>

        <div className="relative flex-grow max-w-xs sm:max-w-sm">
          <label htmlFor="site-search" className="sr-only">Search SocialsFetcher</label>
          <input
            id="site-search"
            type="search"
            value={query}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 180)}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            placeholder="Search tools and guides"
            className="w-full border border-[#474b4f] bg-[#1a1d20] px-3.5 py-2 text-xs text-[#fffdf8] placeholder-[#85898a] focus:border-[#f2a65a] focus:outline-none focus:ring-1 focus:ring-[#f2a65a]"
          />

          {open && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 overflow-hidden border border-[#474b4f] bg-[#1a1d20] text-left shadow-2xl">
              {filtered.length === 0 ? (
                <div className="p-3 text-xs text-[#b8b5ad]">No matches. <Link href="/blog" className="text-[#f2a65a] underline">Browse all guides →</Link></div>
              ) : (
                filtered.slice(0, 6).map((item) => item.download ? (
                  <a key={item.href} href={item.href} download className="flex items-center justify-between gap-3 border-b border-[#303438] px-3.5 py-3 text-xs transition last:border-none hover:bg-[#24282b]">
                    <span className="truncate font-medium text-[#f4f1ea]">{item.title}</span>
                    <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-[#f2a65a]">{item.tag}</span>
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className="flex items-center justify-between gap-3 border-b border-[#303438] px-3.5 py-3 text-xs transition last:border-none hover:bg-[#24282b]">
                    <span className="truncate font-medium text-[#f4f1ea]">{item.title}</span>
                    <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-[#f2a65a]">{item.tag}</span>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>

        <nav className="hidden shrink-0 items-center space-x-4 text-xs font-medium text-[#b8b5ad] lg:flex">
          <Link href="/specs" className="transition hover:text-[#f2a65a]">Specs</Link>
          <Link href="/tools/rpm-calculator" className="transition hover:text-[#f2a65a]">RPM Calc</Link>
          <Link href="/tools/media-kit-builder" className="transition hover:text-[#f2a65a]">Rate Card</Link>
          <Link href="/tools/hook-scorer" className="transition hover:text-[#f2a65a]">Hook Scorer</Link>
          <Link href="/tools/safe-zone-canvas" className="transition hover:text-[#f2a65a]">Safe-Zone</Link>
          <Link href="/blog" className="transition hover:text-[#f2a65a]">Guides</Link>
        </nav>

        <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-expanded={mobileMenuOpen} className="shrink-0 border border-[#474b4f] bg-[#1a1d20] px-3 py-2 text-xs font-bold text-[#f4f1ea] transition hover:border-[#f2a65a] lg:hidden">
          {mobileMenuOpen ? 'Close' : 'Tools'}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#303438] bg-[#1a1d20] px-4 py-4 text-left text-xs lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            <Link href="/specs" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">Specs &amp; downloads</Link>
            <Link href="/tools/media-kit-builder" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">Rate card tool</Link>
            <Link href="/tools/rpm-calculator" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">RPM calculator</Link>
            <Link href="/tools/hook-scorer" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">Hook scorer</Link>
            <Link href="/tools/creator-teleprompter" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">Teleprompter</Link>
            <Link href="/tools/safe-zone-canvas" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">Safe-zone tool</Link>
            <Link href="/tools/bitrate-calculator" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f4f1ea]">Bitrate calculator</Link>
            <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="border border-[#3b3f42] p-3 font-semibold text-[#f2a65a]">All guides →</Link>
          </div>
        </div>
      )}
    </header>
  );
}
