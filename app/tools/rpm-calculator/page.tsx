'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';
import benchmarkData from '@/data/rpm-benchmarks-2026.json';

type PlatformKey = 'tiktok_rewards' | 'youtube_shorts';

export default function RpmCalculatorPage() {
  const AMAZON_TAG = 'socialsfetcher-20';
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';
  const EPIDEMIC_LINK = 'https://share.epidemicsound.com/mvog5c';
  const TOOLSUITE_LINK = 'https://whop.com/toolsuite/buy-vip?a=aptdiocese';

  const niches = benchmarkData.niches;

  const [selectedNicheIndex, setSelectedNicheIndex] = useState<number>(0);
  const [platform, setPlatform] = useState<PlatformKey>('tiktok_rewards');
  const [monthlyViews, setMonthlyViews] = useState<number>(500000);
  const [qualifiedRate, setQualifiedRate] = useState<number>(
    niches[0].qualified_view_retention_5s_pct
  );
  const [incomeGoal, setIncomeGoal] = useState<number>(3000);

  const activeNiche = niches[selectedNicheIndex];

  const handleNicheChange = (idx: number) => {
    setSelectedNicheIndex(idx);
    setQualifiedRate(niches[idx].qualified_view_retention_5s_pct);
  };

  const effectiveRpm =
    platform === 'tiktok_rewards'
      ? activeNiche.tiktok_creator_rewards_rpm_usd
      : activeNiche.youtube_shorts_rpm_usd;

  const rpmRange =
    platform === 'tiktok_rewards'
      ? activeNiche.tiktok_creator_rewards_rpm_range_usd
      : activeNiche.youtube_shorts_rpm_range_usd;

  const qualifiedViews = Math.round(monthlyViews * (qualifiedRate / 100));
  const estimatedMonthlyEarnings = ((qualifiedViews / 1000) * effectiveRpm).toFixed(2);
  const estimatedYearlyEarnings = Math.round(Number(estimatedMonthlyEarnings) * 12);

  // Sponsorship Deal Value Estimate based on Brand Sponsorship CPM
  const estimatedSponsorValue = Math.round(
    (monthlyViews / 1000) * activeNiche.brand_sponsorship_cpm_usd * 0.25
  );

  // Reverse Goal Calculation
  const requiredQualifiedViews = (incomeGoal / effectiveRpm) * 1000;
  const requiredTotalViews = Math.round(requiredQualifiedViews / (qualifiedRate / 100));

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software &amp; creator partner links.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">2026 Short-Form RPM &amp; Payout Calculator</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-emerald-950 border border-emerald-700/60 text-emerald-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            15-Niche 2026 Planning Dataset
          </span>
          <span className="text-slate-500">• TikTok Creator Rewards, Shorts &amp; Brand CPMs</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          How Much Do TikTok &amp; YouTube Shorts Pay Per 1,000 Views?
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-3xl leading-relaxed">
          Model your monthly payouts across <strong>15 creator niches</strong> using 2026 TikTok Creator Rewards RPM ranges, YouTube Shorts revenue share benchmarks, and brand sponsorship CPMs.
        </p>

        {/* Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Inputs (7 Columns) */}
          <div className="lg:col-span-7 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                1. Select Monetization Program
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPlatform('tiktok_rewards')}
                  className={`py-3 px-3 rounded-xl text-xs font-bold transition border ${
                    platform === 'tiktok_rewards'
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  TikTok Creator Rewards (60s+)
                </button>
                <button
                  type="button"
                  onClick={() => setPlatform('youtube_shorts')}
                  className={`py-3 px-3 rounded-xl text-xs font-bold transition border ${
                    platform === 'youtube_shorts'
                      ? 'bg-red-600 border-red-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  YouTube Shorts Partner
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                2. Select Your Content Niche (15 Benchmarked Niches)
              </label>
              <select
                value={selectedNicheIndex}
                onChange={(e) => handleNicheChange(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              >
                {niches.map((item, idx) => (
                  <option key={item.niche} value={idx}>
                    {item.niche} — Est. ${item.tiktok_creator_rewards_rpm_usd.toFixed(2)} TikTok / ${item.youtube_shorts_rpm_usd.toFixed(2)} Shorts RPM
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                <strong>Niche Note:</strong> {activeNiche.notes}
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  3. Total Monthly Views
                </label>
                <span className="text-sm font-mono font-extrabold text-indigo-400">
                  {monthlyViews.toLocaleString()} views
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="10000000"
                step="50000"
                value={monthlyViews}
                onChange={(e) => setMonthlyViews(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>50K</span>
                <span>2.5M</span>
                <span>5M</span>
                <span>10M+</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  4. 5-Second Qualified View Retention (%)
                </label>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {qualifiedRate}% ({qualifiedViews.toLocaleString()} eligible views)
                </span>
              </div>
              <input
                type="range"
                min="25"
                max="95"
                step="1"
                value={qualifiedRate}
                onChange={(e) => setQualifiedRate(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="pt-2 border-t border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  5. Monthly Income Goal ($)
                </label>
                <span className="text-xs font-mono font-bold text-amber-400">
                  ${incomeGoal.toLocaleString()}/mo
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="20000"
                step="500"
                value={incomeGoal}
                onChange={(e) => setIncomeGoal(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Payout Results Card (5 Columns) */}
          <div className="lg:col-span-5 bg-slate-900 p-6 rounded-2xl border border-emerald-500/40 shadow-xl space-y-5">
            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Estimated Monthly Ad-Share Payout
              </span>
              <div className="text-4xl sm:text-5xl font-extrabold text-emerald-400 font-mono">
                ${Number(estimatedMonthlyEarnings).toLocaleString()}
              </div>
              <span className="text-xs text-slate-400 mt-1.5 block">
                ~${estimatedYearlyEarnings.toLocaleString()}/yr at{' '}
                <strong className="text-white">${effectiveRpm.toFixed(2)} RPM</strong>{' '}
                <span className="text-slate-500">
                  (Range: ${rpmRange[0]}–${rpmRange[1]})
                </span>
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-1 text-xs">
              <span className="text-indigo-400 font-bold uppercase text-[10px] tracking-wider block">
                Brand Sponsorship Benchmark ({activeNiche.niche})
              </span>
              <p className="text-slate-200 leading-relaxed">
                Typical niche sponsorship CPM:{' '}
                <strong className="text-white">${activeNiche.brand_sponsorship_cpm_usd} CPM</strong>{' '}
                (${activeNiche.brand_sponsorship_cpm_range_usd[0]}–${activeNiche.brand_sponsorship_cpm_range_usd[1]}). One sponsored integration at 25% of your monthly reach typically commands ~<strong>${estimatedSponsorValue.toLocaleString()}</strong>.
              </p>
              <a
                href="/downloads/socialsfetcher-creator-media-kit-2026.pdf"
                download
                className="inline-block mt-2 text-indigo-400 hover:text-indigo-300 font-bold underline"
              >
                ⬇️ Download Free 2026 Creator Media Kit &amp; Rate Card (PDF) →
              </a>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-1 text-xs">
              <span className="text-amber-400 font-bold uppercase text-[10px] tracking-wider block">
                Reverse Goal Target (${incomeGoal.toLocaleString()}/mo)
              </span>
              <p className="text-slate-200 leading-relaxed">
                You need roughly <strong className="text-white">{requiredTotalViews.toLocaleString()} total monthly views</strong> at this niche midpoint to reach ${incomeGoal.toLocaleString()}/month.
              </p>
            </div>

            {/* Monetization Stack Bridges */}
            <div className="space-y-3 pt-1">
              <a
                href={OPUSCLIP_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition shadow-md"
              >
                ✨ Turn 1 Long Video Into 10+ 60s Clips in OpusClip →
              </a>
              <a
                href={EPIDEMIC_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-md"
              >
                🎵 Protect Payouts With Epidemic Sound (30-Day Free Trial) →
              </a>
            </div>
          </div>
        </div>

        {/* Full 15-Niche Benchmark Reference Table */}
        <section className="space-y-4 mb-12">
          <h2 className="text-2xl font-bold text-white">
            2026 Creator RPM, 5-Second Retention &amp; Sponsorship CPM Table (15 Niches)
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Planning midpoints and scenario ranges compiled from official TikTok Creator Rewards and YouTube Shorts documentation alongside 2026 creator campaign benchmarks. Actual payouts vary by audience geography, watch duration, and deal scope.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 shadow-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-300 uppercase">
                <tr>
                  <th className="p-3.5">Niche</th>
                  <th className="p-3.5">TikTok Rewards RPM</th>
                  <th className="p-3.5">YouTube Shorts RPM</th>
                  <th className="p-3.5">5s Retention Est.</th>
                  <th className="p-3.5">Brand Sponsor CPM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950 text-slate-300">
                {niches.map((row) => (
                  <tr key={row.niche} className="hover:bg-slate-900/60">
                    <td className="p-3.5 font-bold text-white">{row.niche}</td>
                    <td className="p-3.5 font-mono text-emerald-400">
                      ${row.tiktok_creator_rewards_rpm_usd.toFixed(2)}{' '}
                      <span className="text-slate-500">
                        (${row.tiktok_creator_rewards_rpm_range_usd[0]}–${row.tiktok_creator_rewards_rpm_range_usd[1]})
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-indigo-400">
                      ${row.youtube_shorts_rpm_usd.toFixed(2)}{' '}
                      <span className="text-slate-500">
                        (${row.youtube_shorts_rpm_range_usd[0]}–${row.youtube_shorts_rpm_range_usd[1]})
                      </span>
                    </td>
                    <td className="p-3.5 font-mono">{row.qualified_view_retention_5s_pct}%</td>
                    <td className="p-3.5 font-mono text-amber-400">
                      ${row.brand_sponsorship_cpm_usd}{' '}
                      <span className="text-slate-500">
                        (${row.brand_sponsorship_cpm_range_usd[0]}–${row.brand_sponsorship_cpm_range_usd[1]})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Amazon Associates 60s Retention Gear Section */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-indigo-500/40 mb-10 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950 border border-indigo-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              60+ Second Retention Hardware
            </span>
            <span className="text-xs text-slate-400">Amazon Creator Picks</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Improve Your 5-Second Qualified View Rate With Studio Audio &amp; Lighting
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-indigo-400 font-bold block mb-1">1. Wireless Clip-On Lavalier Mics (USB-C / Lightning)</span>
                <p className="text-slate-400 mb-3">Cut room echo so talking-head hooks hold viewers past the 5-second qualified threshold.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=wireless+lavalier+microphone+for+iphone+usb+c&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Check Wireless Mics on Amazon →
              </a>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-indigo-400 font-bold block mb-1">2. Bi-Color LED Key Light &amp; Desk Stand Kits</span>
                <p className="text-slate-400 mb-3">Batch-film a week of 60-second videos in one sitting with consistent studio lighting.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=bi+color+led+video+light+desk+mount+kit&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Check Studio Lights on Amazon →
              </a>
            </div>
          </div>
        </section>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="text-xs space-y-1">
            <strong className="text-white text-sm block">Want to Earn Without Waiting for 10K Followers?</strong>
            <span className="text-slate-400">
              Read our guide on getting paid per view for clipping creator podcasts, or research viral products with{' '}
              <a href={TOOLSUITE_LINK} target="_blank" rel="noopener noreferrer sponsored" className="text-indigo-400 underline">
                ToolSuite VIP
              </a>.
            </span>
          </div>
          <Link
            href="/blog/get-paid-clipping-videos-on-whop"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs shrink-0 transition"
          >
            Read Whop Clipping Guide →
          </Link>
        </div>

        <WorkflowBar />
      </main>
    </div>
  );
}
