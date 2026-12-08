'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

export default function BitrateCalculatorPage() {
  const AMAZON_TAG = 'socialsfetcher-20';
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';

  const [duration, setDuration] = useState<number>(30);
  const [resolution, setResolution] = useState<'1080p' | '4k'>('1080p');
  const [frameRate, setFrameRate] = useState<'30fps' | '60fps'>('60fps');
  const [platform, setPlatform] = useState<'tiktok' | 'reels' | 'shorts'>('tiktok');

  const getRecommendedBitrate = (): number => {
    if (resolution === '1080p') {
      return frameRate === '60fps' ? 12 : 8;
    }
    return frameRate === '60fps' ? 45 : 30;
  };

  const targetBitrate = getRecommendedBitrate();
  // File size in MB = ((Bitrate in Mbps * duration in seconds) / 8) * 1.05 for AAC audio overhead
  const estimatedSizeMB = Math.max(1, Math.round(((targetBitrate * duration) / 8) * 1.05));

  const platformAdvice = {
    tiktok: {
      name: 'TikTok',
      limitNote: 'Max 287 MB from iPhone app / 500 MB from desktop browser.',
      warning:
        estimatedSizeMB > 287
          ? 'Heads up: This file is over TikTok’s 287 MB iOS limit. Switch to 1080p 60fps or upload from desktop.'
          : 'Fits comfortably under TikTok’s mobile upload limit without heavy compression.',
    },
    reels: {
      name: 'Instagram Reels',
      limitNote: 'Sweet spot is 1080p at 8–12 Mbps (max 4 GB).',
      warning:
        resolution === '4k'
          ? 'Tip: Instagram downscales 4K Reels to 1080p anyway—exporting in 1080p at 10–12 Mbps usually looks sharper.'
          : 'Ideal export size for crisp Instagram Reels playback.',
    },
    shorts: {
      name: 'YouTube Shorts',
      limitNote: 'Supports both 1080p (12–15 Mbps) and true 4K (30–45 Mbps).',
      warning: 'YouTube preserves high-bitrate 60fps files well—great for both 1080p and 4K uploads.',
    },
  }[platform];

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
          <span className="text-slate-200">Video Bitrate &amp; File Size Calculator</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-indigo-950 border border-indigo-700/60 text-indigo-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Step 4 • Sharp Export Settings
          </span>
          <span className="text-slate-400">• Stop blurry uploads on TikTok, Reels &amp; Shorts</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Video Bitrate &amp; File Size Calculator
        </h1>

        <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed max-w-3xl">
          Exporting at too low a bitrate makes your video look blocky, while exporting way too high forces social apps to crush your file on upload. Dial in your clip length below to get the exact export numbers for CapCut, Premiere Pro, or DaVinci Resolve.
        </p>

        {/* Interactive Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Controls Panel (Left Side - 7 Columns) */}
          <div className="lg:col-span-7 space-y-6 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
            {/* Step 1: Target Platform */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                1. Where Are You Posting?
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPlatform('tiktok')}
                  className={`py-3 px-2 rounded-xl text-xs font-bold transition border ${
                    platform === 'tiktok'
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  TikTok
                </button>
                <button
                  type="button"
                  onClick={() => setPlatform('reels')}
                  className={`py-3 px-2 rounded-xl text-xs font-bold transition border ${
                    platform === 'reels'
                      ? 'bg-purple-600 border-purple-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  Reels
                </button>
                <button
                  type="button"
                  onClick={() => setPlatform('shorts')}
                  className={`py-3 px-2 rounded-xl text-xs font-bold transition border ${
                    platform === 'shorts'
                      ? 'bg-red-600 border-red-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  Shorts
                </button>
              </div>
            </div>

            {/* Step 2: Duration Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  2. How Long Is Your Video?
                </label>
                <span className="text-xs font-mono text-indigo-400 font-bold">{duration} Seconds</span>
              </div>
              <input
                type="range"
                min="5"
                max="180"
                step="5"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>5s</span>
                <span>60s (Creator Rewards)</span>
                <span>120s</span>
                <span>180s</span>
              </div>
            </div>

            {/* Step 3: Resolution & Frame Rate Selectors */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  3. Resolution
                </label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value as '1080p' | '4k')}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-semibold focus:outline-none focus:border-indigo-500"
                >
                  <option value="1080p">1080p (1080 × 1920)</option>
                  <option value="4k">4K (2160 × 3840)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  4. Frame Rate
                </label>
                <select
                  value={frameRate}
                  onChange={(e) => setFrameRate(e.target.value as '30fps' | '60fps')}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-semibold focus:outline-none focus:border-indigo-500"
                >
                  <option value="60fps">60 FPS (Smooth Motion)</option>
                  <option value="30fps">30 FPS (Standard)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Summary Box (Right Side - 5 Columns) */}
          <div className="lg:col-span-5 bg-slate-900 p-6 rounded-2xl border border-indigo-500/40 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                Recommended Export Numbers
              </h2>
              <Link href="/specs" className="text-[11px] text-slate-400 hover:text-white underline">
                Full Spec Sheet →
              </Link>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Export Bitrate (H.264):</span>
                <span className="text-lg font-extrabold text-emerald-400 font-mono">{targetBitrate} Mbps</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Estimated File Size:</span>
                <span className="text-lg font-extrabold text-indigo-400 font-mono">~{estimatedSizeMB} MB</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
              <strong className="text-white block">{platformAdvice.name} Upload Check</strong>
              <p className="text-slate-400">{platformAdvice.limitNote}</p>
              <p className="text-emerald-300 pt-1">{platformAdvice.warning}</p>
            </div>

            <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/40 space-y-2">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                Skip Manual Export Settings
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                OpusClip automatically exports 1080p MP4 clips tuned to social upload limits so you don&apos;t have to tweak bitrate sliders.
              </p>
              <a
                href={OPUSCLIP_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block text-center py-2.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition shadow-md mt-2"
              >
                Auto-Export Clips in OpusClip →
              </a>
            </div>
          </div>
        </div>

        {/* Amazon Storage & Vault Hardware Recommendations */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 mb-10 shadow-xl space-y-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Keep Your Phone &amp; Laptop Fast
            </span>
            <span className="text-xs text-slate-400">Amazon Storage Picks</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Don&apos;t Let 60fps Video Files Max Out Your Device Storage
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Shooting 1080p and 4K clips at 60fps fills up phone and laptop drives fast. Offload your raw clips onto a fast USB-C SSD so your editor never lags:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-indigo-400 font-bold block mb-1">1. Portable 1TB / 2TB Rugged USB-C SSDs</span>
                <p className="text-slate-400 mb-3">Fast enough to edit directly off the drive in CapCut, Premiere Pro, or DaVinci Resolve.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=portable+ssd+1tb+2tb+rugged+usb+c&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block text-center py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Check Portable SSDs on Amazon →
              </a>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-indigo-400 font-bold block mb-1">2. Desktop Backup Hard Drives (8TB – 12TB)</span>
                <p className="text-slate-400 mb-3">Keep a clean archive of every published master video and raw project folder at home.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=external+desktop+hard+drive+8tb+12tb&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block text-center py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
              >
                Check Desktop Drives on Amazon →
              </a>
            </div>
          </div>
        </section>

        <WorkflowBar activeStep={4} />
      </main>
    </div>
  );
}
