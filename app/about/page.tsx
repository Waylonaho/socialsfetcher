import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'About SocialsFetcher — How We Build & Test Our Creator Tools',
  description:
    'Why we built SocialsFetcher, how we measure 9:16 safe-zone overlays and export bitrates on real phones, and how we keep every tool free without paywalls.',
  alternates: {
    canonical: 'https://www.socialsfetcher.com/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on partner links on this site.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-3xl mx-auto px-4 py-12 text-left space-y-8 w-full">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950 border border-indigo-800 px-3 py-1 rounded-full">
            About SocialsFetcher
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4 tracking-tight">
            Practical Tools for Creators Who Actually Edit &amp; Post
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            <strong>SocialsFetcher.com</strong> was built to fix an everyday headache: trying to make a clean vertical video shouldn&apos;t require opening six spammy tabs full of pop-up ads just to check safe zones, calculate bitrates, time a script, or grab a clean backup of your own clip.
          </p>
          <p className="text-slate-400 text-sm leading-relaxed mt-3">
            Everything here is designed to load fast on a phone or laptop, run directly in your browser without forcing an account signup, and give you straight numbers you can actually use.
          </p>
        </div>

        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-xl font-bold text-white">How We Test Our Numbers &amp; Templates</h2>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <li>
              <strong className="text-indigo-400">1. Real Phone Screenshots for Safe Zones:</strong> The pixel margins in our <Link href="/tools/safe-zone-canvas" className="underline text-white">9:16 Safe-Zone Preview Tool</Link> and <Link href="/specs" className="underline text-white">downloadable PNG overlays</Link> are measured against live TikTok, Instagram Reels, and YouTube Shorts interfaces so your subtitles don&apos;t end up buried behind like buttons or caption bars.
            </li>
            <li>
              <strong className="text-indigo-400">2. Export Bitrate Testing:</strong> Social apps re-compress oversized video files aggressively. Our <Link href="/tools/bitrate-calculator" className="underline text-white">Bitrate Calculator</Link> targets the practical upload sweet spots for CapCut, Premiere Pro, and DaVinci Resolve so your 1080p exports stay sharp.
            </li>
            <li>
              <strong className="text-indigo-400">3. Your Scripts Stay in Your Browser:</strong> Tools like the <Link href="/tools/creator-teleprompter" className="underline text-white">Creator Teleprompter</Link>, <Link href="/tools/hook-scorer" className="underline text-white">Hook Scorer</Link>, and <Link href="/tools/copyright-checklist" className="underline text-white">Copyright Risk Checker</Link> run client-side on your device. We don&apos;t store or read your unpublished scripts or screenshots.
            </li>
            <li>
              <strong className="text-indigo-400">4. Source-Backed Payout Ranges:</strong> Our <Link href="/tools/rpm-calculator" className="underline text-white">2026 RPM &amp; Payout Calculator</Link> pairs official TikTok Creator Rewards and YouTube Shorts eligibility rules with documented sponsorship benchmarks—and clearly labels modeled estimates so you aren&apos;t misled by inflated hype numbers.
            </li>
          </ul>
        </section>

        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-xl font-bold text-white">How SocialsFetcher Stays Free</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We don&apos;t lock calculators behind paywalls or require your email just to download a PNG template. Instead, SocialsFetcher is supported by affiliate partnerships—including the <strong>Amazon Services LLC Associates Program</strong>, <strong>Epidemic Sound</strong>, and <strong>OpusClip</strong>. When you click a recommended editing app or piece of studio gear and decide to try or buy it, we may earn a small referral commission at no extra cost to you.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <h2 className="text-lg font-bold text-white">Questions, Corrections, or Brand Partnerships</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Spotted a UI margin change after an app update, or want to inquire about sponsoring a creator tool? Reach out anytime at{' '}
            <a href="mailto:partners@socialsfetcher.com" className="text-indigo-400 font-semibold underline">
              partners@socialsfetcher.com
            </a>.
          </p>
        </section>

        <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
          <Link href="/specs" className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition">
            Open 2026 Video Specs Cheat Sheet →
          </Link>
          <Link href="/blog" className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition">
            Read Creator Guides →
          </Link>
        </div>
      </main>
    </div>
  );
}
