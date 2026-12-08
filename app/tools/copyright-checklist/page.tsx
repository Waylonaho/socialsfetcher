'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

type AudioSource = 'tiktok_library' | 'commercial_song' | 'epidemic_licensed' | 'original_voice';
type VisualSource = 'original_camera' | 'reposted_clip' | 'transformative_commentary';
type AccountType = 'personal_organic' | 'monetized_creator' | 'brand_sponsored';

export default function CopyrightChecklistPage() {
  const AMAZON_TAG = 'socialsfetcher-20';
  const EPIDEMIC_LINK = 'https://share.epidemicsound.com/mvog5c';
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';

  const [audioSource, setAudioSource] = useState<AudioSource>('tiktok_library');
  const [visualSource, setVisualSource] = useState<VisualSource>('original_camera');
  const [accountType, setAccountType] = useState<AccountType>('monetized_creator');
  const [crossPosting, setCrossPosting] = useState<boolean>(true);

  const evaluateRisk = () => {
    let riskScore = 0;
    const flags: { level: 'high' | 'warn' | 'safe'; title: string; detail: string }[] = [];

    if (audioSource === 'commercial_song') {
      riskScore += 55;
      flags.push({
        level: 'high',
        title: 'Commercial Song / Unlicensed Audio File',
        detail:
          'Baking a mainstream song directly into your video file usually triggers automated Content ID muting, blocked monetization, or copyright claims on YouTube Shorts, Reels, and TikTok.',
      });
    } else if (audioSource === 'tiktok_library') {
      if (crossPosting) {
        riskScore += 45;
        flags.push({
          level: 'high',
          title: 'Cross-Posting In-App Audio Risk',
          detail:
            'TikTok in-app sounds are only licensed inside TikTok. Saving that video and uploading it to Reels or YouTube Shorts frequently leads to muted audio or demonetization.',
        });
      }
      if (accountType === 'brand_sponsored' || accountType === 'monetized_creator') {
        riskScore += 30;
        flags.push({
          level: 'warn',
          title: 'Sponsored & Monetized Audio Restriction',
          detail:
            'Standard trending sounds are generally restricted for paid brand deals, Spark Ads, or business profiles without a commercial license.',
        });
      }
      if (!crossPosting && accountType === 'personal_organic') {
        flags.push({
          level: 'safe',
          title: 'Typically Safe for Single-App Organic Posts',
          detail:
            'Generally fine for non-sponsored organic posts inside that one app, as long as you do not export and repost the audio elsewhere.',
        });
      }
    } else if (audioSource === 'epidemic_licensed') {
      flags.push({
        level: 'safe',
        title: 'Cleared for Cross-Platform & Sponsored Use',
        detail:
          'Tracks licensed through Epidemic Sound (with your channels linked) are cleared for YouTube, TikTok, Instagram, and sponsored brand content.',
      });
    } else {
      flags.push({
        level: 'safe',
        title: 'Original Voiceover / Self-Produced Audio',
        detail:
          'Recording your own voiceover or original audio avoids third-party music claims and keeps your video eligible for creator payouts.',
      });
    }

    if (visualSource === 'reposted_clip') {
      riskScore += 45;
      flags.push({
        level: 'high',
        title: 'Unedited Repost / Compilation Flag',
        detail:
          'TikTok Creator Rewards and YouTube Shorts typically disqualify unedited re-uploads. Add spoken commentary, face-cam reactions, or meaningful edits so the clip is clearly yours.',
      });
    } else if (visualSource === 'transformative_commentary') {
      riskScore += 10;
      flags.push({
        level: 'warn',
        title: 'Make Sure Your Commentary Leads the Clip',
        detail:
          'Keep your voiceover, on-screen breakdown, and pacing front-and-center so viewers clearly get original commentary rather than a raw mirror of someone else’s video.',
      });
    } else {
      flags.push({
        level: 'safe',
        title: 'Original Camera / Screen Recording',
        detail: 'Filming your own footage or screen walkthrough passes platform originality checks cleanly.',
      });
    }

    const finalRisk = Math.min(95, riskScore);
    const status =
      finalRisk >= 45 ? 'HIGH MUTE / CLAIM RISK' : finalRisk >= 20 ? 'DOUBLE-CHECK BEFORE POSTING' : 'LOOKS GOOD TO POST';

    return { finalRisk, status, flags };
  };

  const audit = evaluateRisk();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software &amp; music licensing partner links.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Copyright &amp; Mute Risk Checker</span>
        </nav>

        <div className="flex items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-indigo-950 border border-indigo-700/60 text-indigo-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Pre-Upload Audio &amp; Originality Check
          </span>
          <span className="text-slate-400">• TikTok Creator Rewards, Shorts &amp; Reels</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Short-Form Copyright &amp; Mute Risk Checker
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-3xl leading-relaxed">
          Nothing kills momentum faster than spending hours editing a video only to have the audio muted or disqualified from payouts. Answer four quick questions below to spot common music and repost pitfalls before you publish.
        </p>

        {/* Interactive Audit Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-7 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                1. Where did your background music or audio come from?
              </label>
              <select
                value={audioSource}
                onChange={(e) => setAudioSource(e.target.value as AudioSource)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="tiktok_library">In-App TikTok / Reels Trending Sound</option>
                <option value="commercial_song">Commercial Song / MP3 Saved from Another Video</option>
                <option value="epidemic_licensed">Epidemic Sound / Direct Royalty-Free License</option>
                <option value="original_voice">Original Voiceover / No Background Music</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                2. What kind of video footage are you posting?
              </label>
              <select
                value={visualSource}
                onChange={(e) => setVisualSource(e.target.value as VisualSource)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="original_camera">Original Camera / Phone Recording</option>
                <option value="transformative_commentary">Reaction / Commentary / Podcast Clip with Voiceover</option>
                <option value="reposted_clip">Unedited Repost / Compilation Clip</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                3. How are you monetizing this post?
              </label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value as AccountType)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="monetized_creator">Creator Payouts (YouTube Shorts / TikTok Rewards)</option>
                <option value="brand_sponsored">Sponsored Brand Deal / Business Account</option>
                <option value="personal_organic">Personal Account (Just Growing / Not Monetized)</option>
              </select>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={crossPosting}
                onChange={(e) => setCrossPosting(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-xs text-slate-200 font-medium">
                I plan to post this same video file across multiple apps (TikTok + Reels + Shorts)
              </span>
            </label>
          </div>

          <div className="lg:col-span-5 bg-slate-900 p-6 rounded-2xl border border-indigo-500/40 shadow-xl space-y-5">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Pre-Upload Check Result
              </span>
              <div
                className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                  audit.finalRisk >= 45
                    ? 'text-red-400'
                    : audit.finalRisk >= 20
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {audit.status}
              </div>
              <span className="text-xs text-slate-400 mt-1 block">
                Estimated Mute / Flag Risk: <strong className="text-white">{audit.finalRisk}%</strong> (general guidance, not legal advice)
              </span>
            </div>

            <div className="space-y-3">
              {audit.flags.map((flag, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                    flag.level === 'high'
                      ? 'bg-red-950/30 border-red-800/60 text-red-200'
                      : flag.level === 'warn'
                      ? 'bg-amber-950/30 border-amber-800/60 text-amber-200'
                      : 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200'
                  }`}
                >
                  <strong className="block">
                    {flag.level === 'high' ? '🚨 ' : flag.level === 'warn' ? '⚠️ ' : '✅ '}
                    {flag.title}
                  </strong>
                  <p className="leading-relaxed opacity-90">{flag.detail}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-indigo-950/50 border border-indigo-500/40 space-y-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                Worry-Free Music &amp; Sound Effects
              </span>
              <h3 className="text-xs font-bold text-white">
                Keep Your Audio Safe Across Every App &amp; Brand Deal
              </h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Get unlimited access to 55,000+ studio tracks and 250,000+ sound effects cleared for YouTube, TikTok, Reels, and sponsored posts.
              </p>
              <a
                href={EPIDEMIC_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-2.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-md mt-2"
              >
                Start Free 30-Day Epidemic Sound Trial →
              </a>
            </div>
          </div>
        </div>

        {/* Transformative Editing Bridge (OpusClip) */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-purple-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="space-y-1 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
              Originality &amp; Clip Editing
            </span>
            <h2 className="text-base font-bold text-white">
              Turn Long Podcasts into Dynamic Vertical Clips with OpusClip
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Automatically reframe horizontal speakers, add animated captions, and tighten cuts so your podcast or commentary clips feel native to vertical feeds.
            </p>
          </div>
          <a
            href={OPUSCLIP_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition shrink-0 shadow-md"
          >
            Repurpose Clips in OpusClip →
          </a>
        </section>

        {/* Amazon Associates Original Voiceover & Audio Hardware */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 mb-8 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Crisp Voiceover Gear
            </span>
            <span className="text-xs text-slate-400">Amazon Studio Picks</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Record Clean Voiceovers That Stand Out in Busy Feeds
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Adding your own clear voiceover commentary is one of the easiest ways to turn reaction or news clips into original, monetizable videos:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-indigo-400 font-bold block mb-1">1. USB Podcast &amp; Voiceover Mic Kits</span>
                <p className="text-slate-400 mb-3">Plug-and-play mics with boom arms for warm, clear commentary tracks without room echo.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=usb+podcast+microphone+boom+arm+kit&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Check Voiceover Mics on Amazon →
              </a>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-indigo-400 font-bold block mb-1">2. Closed-Back Studio Headphones</span>
                <p className="text-slate-400 mb-3">Hear your exact voice-to-music levels so background music never drowns out what you&apos;re saying.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=closed+back+studio+monitoring+headphones&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Check Studio Headphones on Amazon →
              </a>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 text-center pt-1">
            As an Amazon Associate I earn from qualifying purchases.
          </p>
        </section>

        <WorkflowBar />
      </main>
    </div>
  );
}
