'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

const NICHE_MULTIPLIERS: Record<string, { label: string; cpmLow: number; cpmHigh: number }> = {
  finance: { label: 'Personal Finance, Credit & Investing', cpmLow: 35, cpmHigh: 65 },
  ai_tech: { label: 'AI Tools, Software & Tech Reviews', cpmLow: 28, cpmHigh: 55 },
  business: { label: 'Side Hustles, Marketing & B2B', cpmLow: 30, cpmHigh: 55 },
  beauty_fitness: { label: 'Fitness, Skincare & Wellness', cpmLow: 20, cpmHigh: 38 },
  lifestyle: { label: 'Lifestyle, DIY, Auto & Home', cpmLow: 16, cpmHigh: 30 },
  entertainment: { label: 'Comedy, Gaming & General Clips', cpmLow: 10, cpmHigh: 20 },
};

export default function MediaKitBuilderPage() {
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';
  const EPIDEMIC_LINK = 'https://share.epidemicsound.com/mvog5c';

  const [handle, setHandle] = useState('@yourhandle');
  const [platform, setPlatform] = useState<'TikTok' | 'Instagram Reels' | 'YouTube Shorts'>('TikTok');
  const [nicheKey, setNicheKey] = useState<string>('ai_tech');
  const [medianViews, setMedianViews] = useState<number>(25000);
  const [engagementRate, setEngagementRate] = useState<number>(6.5);
  const [audienceGeo, setAudienceGeo] = useState<string>('68% US / UK / Canada');
  const [copiedType, setCopiedType] = useState<'card' | 'pitch' | null>(null);

  const niche = NICHE_MULTIPLIERS[nicheKey] || NICHE_MULTIPLIERS.lifestyle;
  const engBonus = engagementRate >= 7 ? 1.2 : engagementRate >= 4 ? 1.0 : 0.85;

  const singleLow = Math.max(100, Math.round(((medianViews / 1000) * niche.cpmLow * engBonus) / 25) * 25);
  const singleHigh = Math.max(singleLow + 50, Math.round(((medianViews / 1000) * niche.cpmHigh * engBonus) / 25) * 25);

  const bundleLow = Math.round((singleLow * 2.5) / 25) * 25;
  const bundleHigh = Math.round((singleHigh * 2.5) / 25) * 25;

  const usageFeeLow = Math.round((singleLow * 0.35) / 25) * 25;
  const usageFeeHigh = Math.round((singleHigh * 0.35) / 25) * 25;

  const rateCardSummary = `${handle} — 2026 Short-Form Creator Media Kit (${platform})
• Niche: ${niche.label}
• Median Views (Last 15 Posts): ${medianViews.toLocaleString()}
• Engagement Rate: ${engagementRate}% | Top Audience: ${audienceGeo}
• 1 Dedicated Short-Form Video (30–60s): $${singleLow.toLocaleString()} – $${singleHigh.toLocaleString()}
• 3-Video Campaign Bundle (Best Value): $${bundleLow.toLocaleString()} – $${bundleHigh.toLocaleString()}
• 30-Day Paid Spark Ads / Whitelisting Add-On: +$${usageFeeLow.toLocaleString()} – $${usageFeeHigh.toLocaleString()}/mo`;

  const pitchEmail = `Subject: Quick collab idea for [Brand Name] (${medianViews.toLocaleString()} avg views on ${platform})

Hi [First Name],

I've been following [Brand Name] and really like how you're approaching [specific product/feature].

I run ${handle} on ${platform} in the ${niche.label.toLowerCase()} space, where my recent videos average ${medianViews.toLocaleString()} views with a ${engagementRate}% engagement rate (${audienceGeo}).

I have an idea for a 45-second vertical video showing how [Brand Name] solves [specific pain point] for my audience. For a single dedicated integration (including link-in-bio placement), my standard rate is $${singleLow.toLocaleString()}–$${singleHigh.toLocaleString()}, or $${bundleLow.toLocaleString()} for a 3-video test series.

Want me to send over a 2-sentence hook concept and my full media kit PDF?

Best,
[Your Name]
${handle}`;

  const handleCopy = async (text: string, type: 'card' | 'pitch') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2200);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on partner links on this page.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Creator Rate Card &amp; Media Kit Builder</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-emerald-950 border border-emerald-700/60 text-emerald-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Brand Deal Pricing &amp; Pitch Tool
          </span>
          <span className="text-slate-400">• Based on 2026 median-view CPM benchmarks</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Creator Sponsorship Rate Card &amp; Pitch Builder
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-3xl leading-relaxed">
          Brands care far more about your <strong>median views over your last 15 videos</strong> than your total follower count. Plug in your numbers below to estimate realistic sponsorship rates and copy a clean outreach pitch in one click.
        </p>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          {/* Inputs (Left 6 Cols) */}
          <div className="lg:col-span-6 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Your Creator Handle
                </label>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@yourhandle"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Primary Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as 'TikTok' | 'Instagram Reels' | 'YouTube Shorts')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="TikTok">TikTok</option>
                  <option value="Instagram Reels">Instagram Reels</option>
                  <option value="YouTube Shorts">YouTube Shorts</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Content Niche
              </label>
              <select
                value={nicheKey}
                onChange={(e) => setNicheKey(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              >
                {Object.entries(NICHE_MULTIPLIERS).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Median Views (Last 15 Videos)
                </label>
                <span className="text-xs font-mono font-bold text-indigo-400">
                  {medianViews.toLocaleString()} views
                </span>
              </div>
              <input
                type="range"
                min="2500"
                max="250000"
                step="2500"
                value={medianViews}
                onChange={(e) => setMedianViews(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>2.5K</span>
                <span>50K</span>
                <span>150K</span>
                <span>250K+</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Engagement Rate (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="30"
                  value={engagementRate}
                  onChange={(e) => setEngagementRate(Number(e.target.value) || 1)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Top Audience Location
                </label>
                <input
                  type="text"
                  value={audienceGeo}
                  onChange={(e) => setAudienceGeo(e.target.value)}
                  placeholder="e.g., 70% US / UK / CA"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Calculated Rate Card Output (Right 6 Cols) */}
          <div className="lg:col-span-6 bg-slate-900 p-6 rounded-2xl border border-emerald-500/40 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Typical 2026 Rate Card Ranges
              </span>
              <span className="text-[11px] text-slate-400">
                ~${niche.cpmLow}–${niche.cpmHigh} CPM niche range
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[11px] text-slate-400 block mb-1">1 Dedicated Video</span>
                <strong className="text-lg font-extrabold text-white font-mono">
                  ${singleLow.toLocaleString()}–${singleHigh.toLocaleString()}
                </strong>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-emerald-700/50">
                <span className="text-[11px] text-emerald-300 block mb-1">3-Video Bundle</span>
                <strong className="text-lg font-extrabold text-emerald-400 font-mono">
                  ${bundleLow.toLocaleString()}–${bundleHigh.toLocaleString()}
                </strong>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[11px] text-slate-400 block mb-1">30-Day Spark Ads</span>
                <strong className="text-lg font-extrabold text-indigo-300 font-mono">
                  +${usageFeeLow.toLocaleString()}–${usageFeeHigh.toLocaleString()}
                </strong>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Rates vary by deliverables, exclusivity, and audience buying power—use these ranges as a starting anchor and offer a 3-video bundle so brands get lower cost per view while you lock in a larger retainer.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleCopy(rateCardSummary, 'card')}
                className="flex-grow py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
              >
                {copiedType === 'card' ? '✓ Rate Card Copied!' : '📋 Copy Rate Card Summary'}
              </button>
              <a
                href="/downloads/socialsfetcher-creator-media-kit-2026.pdf"
                download
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs transition text-center"
              >
                ⬇️ Download Fillable PDF Kit
              </a>
            </div>
          </div>
        </div>

        {/* Ready-to-Send Brand Pitch Template */}
        <section className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">Ready-to-Send Brand Outreach Pitch</h2>
              <p className="text-xs text-slate-400">
                Pre-filled with your handle, median views, and calculated rate range—just swap in the brand name.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(pitchEmail, 'pitch')}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition"
            >
              {copiedType === 'pitch' ? '✓ Pitch Email Copied!' : '📋 Copy Pitch Email'}
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
            {pitchEmail}
          </pre>
        </section>

        {/* Partner Software Strip */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-slate-900 border border-purple-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                Deliver Polished Sponsor Clips Faster
              </span>
              <h3 className="text-base font-bold text-white mt-1 mb-1">
                Turn Long Demos into Clean 9:16 Sponsor Cuts with OpusClip
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Brands love fast turnaround. Drop your raw product walkthrough into OpusClip to tighten pacing, center your framing, and add clean safe-zone captions.
              </p>
            </div>
            <a
              href={OPUSCLIP_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block text-center py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition"
            >
              Try OpusClip Free →
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-indigo-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                Commercial Music Clearance
              </span>
              <h3 className="text-base font-bold text-white mt-1 mb-1">
                Use Brand-Safe Music on Every Sponsored Video
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                In-app trending sounds are generally restricted for paid brand deals and Spark Ads. Clear your sponsored videos with Epidemic Sound&apos;s commercial library.
              </p>
            </div>
            <a
              href={EPIDEMIC_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block text-center py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition"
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
