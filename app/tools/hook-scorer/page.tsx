'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

export default function HookScorerPage() {
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';
  const TOOLSUITE_VIP_LINK = 'https://whop.com/toolsuite/buy-vip?a=aptdiocese';

  const [hookText, setHookText] = useState<string>(
    'Stop wasting 3 hours editing vertical videos manually when this free workflow cuts it to 4 minutes.'
  );
  const [niche, setNiche] = useState<string>('Creator Growth');

  const analyzeHook = (text: string) => {
    const clean = text.trim();
    if (!clean) {
      return { score: 0, spokenSeconds: 0, feedback: [], rewrites: [] };
    }

    const words = clean.split(/\s+/);
    const wordCount = words.length;
    const spokenSeconds = Number(((wordCount / 150) * 60).toFixed(1));
    const lower = clean.toLowerCase();

    let score = 62;
    const feedback: { type: 'good' | 'warn'; msg: string }[] = [];

    // 1. Pacing Check (Ideal hook is 7 to 18 words / under 4.5 seconds)
    if (wordCount >= 7 && wordCount <= 18) {
      score += 14;
      feedback.push({
        type: 'good',
        msg: `Great length (${wordCount} words / ~${spokenSeconds}s out loud). People hear your whole point before their thumb swipes.`,
      });
    } else if (wordCount > 18) {
      score -= 12;
      feedback.push({
        type: 'warn',
        msg: `A little long (${wordCount} words / ~${spokenSeconds}s). Try trimming it under 16 words so you get to the payoff faster.`,
      });
    } else {
      score -= 5;
      feedback.push({
        type: 'warn',
        msg: `Very short (${wordCount} words). Pair this with bold on-screen text so viewers immediately know what is at stake.`,
      });
    }

    // 2. Weak Intro Detector
    const weakOpeners = ['hey guys', 'welcome back', 'today i want to', 'in this video', 'so basically'];
    if (weakOpeners.some((phrase) => lower.startsWith(phrase))) {
      score -= 22;
      feedback.push({
        type: 'warn',
        msg: 'Slow warm-up intro ("Hey guys / In this video"). Cut the greeting and start right on the problem or result.',
      });
    } else {
      score += 8;
      feedback.push({
        type: 'good',
        msg: 'No wasted greeting—jumps straight into why the viewer should care.',
      });
    }

    // 3. Curiosity / Contrast Trigger Check
    const powerWords = ['stop', 'mistake', 'secret', 'never', 'why', 'how', 'free', 'steal', 'exact', 'without', 'truth', 'nobody'];
    const hits = powerWords.filter((pw) => lower.includes(pw));
    if (hits.length > 0) {
      score += Math.min(16, hits.length * 6);
      feedback.push({
        type: 'good',
        msg: `Strong attention words used (${hits.join(', ')}).`,
      });
    } else {
      feedback.push({
        type: 'warn',
        msg: 'Try adding a contrast or curiosity word (like "Stop", "Why", "Without", or "Mistake") to create tension.',
      });
    }

    // 4. Specificity (Numbers / Metrics)
    if (/\d+/.test(clean)) {
      score += 8;
      feedback.push({
        type: 'good',
        msg: 'Includes specific numbers, which makes your promise feel concrete and believable.',
      });
    }

    const finalScore = Math.max(15, Math.min(99, score));
    const topic = niche.trim() || 'your niche';

    const rewrites = [
      `Stop making this #1 ${topic} mistake if you want results without wasting hours.`,
      `I tested 3 ${topic} workflows so you don't have to—here is the only one that actually works:`,
      `If you're still doing ${topic} the old way, watch the next 15 seconds closely.`,
    ];

    return { score: finalScore, spokenSeconds, feedback, rewrites };
  };

  const result = analyzeHook(hookText);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software partner links.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-4xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Viral Hook Scorer</span>
        </nav>

        <div className="flex items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-indigo-950 border border-indigo-700/60 text-indigo-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Step 1 • First 3 Seconds Check
          </span>
          <span className="text-slate-400">• TikTok, Reels &amp; Shorts</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Video Hook Scorer &amp; Opener Tester
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-3xl leading-relaxed">
          Most viewers decide whether to keep watching or swipe away in the first three seconds. Paste your opening line below to see how fast it reads out loud and get sharper variations to test.
        </p>

        {/* Input Card */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Your Opening Line (First 1–2 Sentences)
              </label>
              <textarea
                rows={3}
                value={hookText}
                onChange={(e) => setHookText(e.target.value)}
                placeholder="Type what you plan to say or put on screen in the first 3 seconds..."
                className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Your Topic or Niche
              </label>
              <input
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g., Fitness, AI Tools, Cooking"
                className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
              <Link
                href="/tools/creator-teleprompter"
                className="mt-3 block text-center py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 font-bold text-xs transition"
              >
                Film This in Teleprompter →
              </Link>
            </div>
          </div>
        </div>

        {/* Score & Feedback */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-4 bg-slate-900 p-6 rounded-2xl border border-indigo-500/40 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Hook Strength Score
            </span>
            <div
              className={`text-6xl font-extrabold font-mono mb-2 ${
                result.score >= 80
                  ? 'text-emerald-400'
                  : result.score >= 60
                  ? 'text-amber-400'
                  : 'text-red-400'
              }`}
            >
              {result.score}<span className="text-2xl text-slate-500">/100</span>
            </div>
            <span className="text-xs text-slate-300">
              Takes about <strong>{result.spokenSeconds}s</strong> to say out loud
            </span>
          </div>

          <div className="lg:col-span-8 bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              What Works &amp; What to Tighten Up
            </h2>
            {result.feedback.length === 0 ? (
              <p className="text-xs text-slate-500">Type an opening line above to see instant feedback.</p>
            ) : (
              <ul className="space-y-2.5 text-xs">
                {result.feedback.map((item, idx) => (
                  <li
                    key={idx}
                    className={`p-3 rounded-xl border ${
                      item.type === 'good'
                        ? 'bg-emerald-950/30 border-emerald-800/50 text-emerald-200'
                        : 'bg-amber-950/30 border-amber-800/50 text-amber-200'
                    }`}
                  >
                    {item.type === 'good' ? '✓ ' : '⚠ '}
                    {item.msg}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* High-Retention Rewrites */}
        {result.rewrites.length > 0 && (
          <section className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-10 space-y-3">
            <h2 className="text-sm font-bold text-white">3 Alternative Openers You Can A/B Test</h2>
            <div className="space-y-2.5">
              {result.rewrites.map((rw, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-200"
                >
                  <span>&ldquo;{rw}&rdquo;</span>
                  <button
                    type="button"
                    onClick={() => setHookText(rw)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold shrink-0 transition"
                  >
                    Score This
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Free 5-Page Viral Hook Playbook PDF Download Card */}
        <section className="mb-10 p-6 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/40 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-950 border border-indigo-700/60 px-2.5 py-0.5 rounded-full">
              Free 5-Page PDF Field Guide
            </span>
            <h2 className="text-lg font-bold text-white">
              The 2026 Short-Form Retention &amp; Viral Hook Playbook
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Includes 50 fill-in-the-blank &ldquo;Say + Show&rdquo; hook starters across 5 niches, a second-by-second 60-second pacing map, and our 90-second pre-publish checklist[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span)[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span).
            </p>
          </div>
          <a
            href="/downloads/socialsfetcher-viral-hook-playbook-2026.pdf"
            download
            className="py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shrink-0 transition shadow-md"
          >
            ⬇️ Download Hook Playbook (PDF)
          </a>
        </section>

        {/* Dual SaaS Monetization Bridge */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-slate-900 border border-purple-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                Automatic Clip Finder
              </span>
              <h3 className="text-base font-bold text-white mt-1 mb-1">
                Pull the Strongest Hooks Out of Long Videos with OpusClip
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Upload a podcast or YouTube video and OpusClip automatically finds the highest-retention moments, scores each hook, and formats them for vertical feeds.
              </p>
            </div>
            <a
              href={OPUSCLIP_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block text-center py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition"
            >
              Find Viral Hooks with OpusClip →
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-indigo-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                All-In-One Creator Bundle
              </span>
              <h3 className="text-base font-bold text-white mt-1 mb-1">
                Research Viral Hooks with ChatGPT Plus &amp; Kalodata
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get scriptwriting AI, TikTok Shop product analytics, and pro design apps inside one discounted creator workspace.
              </p>
            </div>
            <a
              href={TOOLSUITE_VIP_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block text-center py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition"
            >
              Explore ToolSuite VIP Access →
            </a>
          </div>
        </section>

        <WorkflowBar activeStep={1} />
      </main>
    </div>
  );
}
