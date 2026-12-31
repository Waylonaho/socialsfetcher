'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

export default function SafeZoneCanvasPage() {
  const AMAZON_TAG = 'socialsfetcher-20';
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [activePlatform, setActivePlatform] = useState<'tiktok' | 'reels' | 'shorts'>('tiktok');
  const [opacity, setOpacity] = useState<number>(80);
  const [dragOver, setDragOver] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const platformSpecs = {
    tiktok: {
      name: 'TikTok',
      top: '150 px',
      bottom: '420 px',
      right: '140 px',
      safeArea: '880 × 1350 px',
      topPct: '7.8%',
      bottomPct: '21.9%',
      rightPct: '13%',
    },
    reels: {
      name: 'Instagram Reels',
      top: '210 px',
      bottom: '390 px',
      right: '135 px',
      safeArea: '885 × 1320 px',
      topPct: '10.9%',
      bottomPct: '20.3%',
      rightPct: '12.5%',
    },
    shorts: {
      name: 'YouTube Shorts',
      top: '140 px',
      bottom: '360 px',
      right: '150 px',
      safeArea: '870 × 1420 px',
      topPct: '7.3%',
      bottomPct: '18.8%',
      rightPct: '13.9%',
    },
  }[activePlatform];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn commissions on software partner links.
        </span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">9:16 Safe-Zone Preview Tool</span>
        </nav>

        <div className="flex items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-amber-950 border border-amber-700/60 text-amber-400 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
            Step 3 • Pre-Publish Check
          </span>
          <span className="text-slate-400">• TikTok, Reels &amp; Shorts</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          9:16 Safe-Zone Preview Tool
        </h1>

        <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed max-w-3xl">
          Drop a screenshot of your video below—or load our sample 1080 × 1920 guide—to see if your captions, hooks, or face will get covered up by the like buttons, caption box, or search bar before you post.
        </p>

        {/* Tool Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Controls Panel (Left Side - 5 Columns) */}
          <div className="lg:col-span-5 space-y-6 bg-slate-900 p-6 rounded-md border border-slate-800 shadow-sm">
            {/* Step 1: Select Platform */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                1. Pick the App You&apos;re Posting To
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setActivePlatform('tiktok')}
                  className={`py-3 px-2 rounded-md text-xs font-bold transition text-center border ${
                    activePlatform === 'tiktok'
                      ? 'bg-amber-600 border-amber-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  TikTok
                </button>
                <button
                  type="button"
                  onClick={() => setActivePlatform('reels')}
                  className={`py-3 px-2 rounded-md text-xs font-bold transition text-center border ${
                    activePlatform === 'reels'
                      ? 'bg-amber-600 border-amber-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  Reels
                </button>
                <button
                  type="button"
                  onClick={() => setActivePlatform('shorts')}
                  className={`py-3 px-2 rounded-md text-xs font-bold transition text-center border ${
                    activePlatform === 'shorts'
                      ? 'bg-red-600 border-red-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  Shorts
                </button>
              </div>
            </div>

            {/* Step 2: Upload Frame + 1-Click Sample Frame Toggle */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                2. Drop a Screenshot of Your Edit
              </label>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`p-5 border-2 border-dashed rounded-md text-center cursor-pointer transition ${
                  dragOver ? 'border-amber-500 bg-amber-950/40' : 'border-slate-700 bg-slate-950 hover:border-slate-600'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                <span className="text-2xl block mb-1">📷</span>
                <span className="text-xs font-bold text-slate-200 block mb-1">
                  Tap to choose or drag your 9:16 screenshot here
                </span>
                <span className="text-[10px] text-slate-500 block">PNG, JPG, or WEBP (1080 × 1920 works best)</span>
              </div>

              <div className="mt-2.5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setImageSrc('/images/safe-zones/universal-master-safe-zone-1080x1920.png')}
                  className="flex-grow py-2 px-3 rounded-md bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs transition"
                >
                  ⚡ Load Sample 1080 × 1920 Guide
                </button>
                {imageSrc && (
                  <button
                    type="button"
                    onClick={() => setImageSrc(null)}
                    className="py-2 px-3 rounded-md bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 text-xs transition"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Step 3: Overlay Opacity Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  3. Button Overlay Visibility
                </label>
                <span className="text-xs font-mono text-amber-400">{opacity}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Platform Blocked Zones */}
            <div className="p-4 rounded-md bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-slate-200 font-bold">{platformSpecs.name} Blocked Areas:</span>
                <span className="text-emerald-400 font-mono text-[11px]">Safe: {platformSpecs.safeArea}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Top Search / Tabs:</span>
                <span className="text-red-400 font-mono">Top {platformSpecs.top}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Bottom Caption &amp; Audio Bar:</span>
                <span className="text-amber-400 font-mono">Bottom {platformSpecs.bottom}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Right Like &amp; Share Buttons:</span>
                <span className="text-amber-400 font-mono">Right {platformSpecs.right}</span>
              </div>
            </div>

            {/* Downloadable PNG Overlay Pack for Editors */}
            <div className="p-4 rounded-md bg-amber-950/50 border border-amber-500/40 space-y-2">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                Use Inside Your Video Editor
              </span>
              <h4 className="text-xs font-bold text-white">Download Transparent 1080 × 1920 PNG Overlays</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Want to see these safe lines right inside CapCut, Premiere Pro, or DaVinci Resolve while you edit? Grab all 4 transparent PNG templates + setup guide free:
              </p>
              <a
                href="/downloads/socialsfetcher-safe-zones-2026.zip"
                download
                className="block text-center py-2.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition shadow-sm mt-2"
              >
                ⬇️ Download Safe-Zone PNG Pack (.ZIP)
              </a>
            </div>
          </div>

          {/* Interactive Phone Screen Canvas Preview (Right Side - 7 Columns) */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            <div className="relative w-[320px] h-[568px] sm:w-[360px] sm:h-[640px] rounded-[36px] bg-slate-900 border-8 border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between">
              {/* Uploaded Image Canvas Background */}
              {imageSrc ? (
                <>
                {/* eslint-disable-next-line @next/next/no-img-element -- user-uploaded blob preview, next/image cannot optimize it */}
                <img
                  src={imageSrc}
                  alt="Uploaded video frame preview"
                  className="absolute inset-0 w-full h-full object-cover z-0"
                />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-slate-950 z-0">
                  <span className="text-4xl mb-3 opacity-50">📱</span>
                  <span className="text-xs font-semibold text-slate-300 mb-1">
                    Preview Your Video Frame Here
                  </span>
                  <span className="text-[11px] text-slate-500 max-w-[220px]">
                    Upload a screenshot or tap &ldquo;Load Sample 1080 × 1920 Guide&rdquo; on the left to test safe zones.
                  </span>
                </div>
              )}

              {/* Dynamic Simulated UI Overlays */}
              <div
                className="absolute inset-0 pointer-events-none z-10 transition-opacity flex flex-col justify-between p-4"
                style={{ opacity: opacity / 100 }}
              >
                {/* Top Overlay Header */}
                <div className="w-full pt-2 flex justify-between items-center text-[10px] font-bold text-white">
                  <span>LIVE</span>
                  <div className="flex gap-3 bg-black/40 backdrop-blur px-3 py-1 rounded-sm">
                    <span className={activePlatform === 'tiktok' ? 'text-white underline' : 'text-slate-400'}>Following</span>
                    <span className="text-white">For You</span>
                  </div>
                  <span>🔍</span>
                </div>

                {/* Safe Box Indicator Matched to Platform */}
                <div
                  style={{
                    top: platformSpecs.topPct,
                    bottom: platformSpecs.bottomPct,
                    left: '5.5%',
                    right: platformSpecs.rightPct,
                  }}
                  className="absolute border-2 border-dashed border-emerald-400/90 rounded-md flex items-center justify-center pointer-events-none transition-all"
                >
                  <span className="bg-emerald-950/85 text-emerald-300 text-[10px] font-mono px-2.5 py-1 rounded border border-emerald-700/60 shadow text-center">
                    ✓ Safe Area ({platformSpecs.safeArea})
                  </span>
                </div>

                {/* Right Action Bar Icons */}
                <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4 text-white text-xs">
                  <div className="w-8 h-8 rounded-sm bg-slate-800/80 border border-slate-600 flex items-center justify-center font-bold">👤</div>
                  <div className="flex flex-col items-center"><span className="text-base">❤️</span><span className="text-[9px]">142K</span></div>
                  <div className="flex flex-col items-center"><span className="text-base">💬</span><span className="text-[9px]">1.8K</span></div>
                  <div className="flex flex-col items-center"><span className="text-base">🔖</span><span className="text-[9px]">24K</span></div>
                  <div className="flex flex-col items-center"><span className="text-base">🔄</span><span className="text-[9px]">Share</span></div>
                </div>

                {/* Bottom Caption & Audio Bar */}
                <div className="w-[78%] pb-3 space-y-1 text-left text-white">
                  <span className="text-xs font-bold block">@yourhandle • 2h ago</span>
                  <p className="text-[10px] text-slate-200 line-clamp-2 leading-tight">
                    Keep your subtitles above this description box so viewers can actually read them #creators #editing
                  </p>
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-300 pt-0.5">
                    <span>🎵</span>
                    <span className="truncate">Original Sound - Creator Studio Audio</span>
                  </div>
                </div>
              </div>
            </div>

            <span className="text-[11px] text-slate-400 mt-3 text-center">
              Keep all faces, headlines, and subtitles inside the dashed green box.
            </span>
          </div>
        </div>

        {/* Software & Gear Helpers */}
        <section className="p-6 sm:p-8 rounded-md bg-slate-900 border border-amber-500/40 mb-10 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
              Faster Vertical Framing
            </span>
            <span className="text-xs text-slate-400">Software &amp; Filming Gear</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Stop Manually Nudging Captions on Every Video
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Whether you want AI to place captions automatically or need a tripod that flips to vertical in one click, these tools save hours every week:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-md bg-slate-950 border border-amber-500/40 flex flex-col justify-between">
              <div>
                <span className="text-amber-400 font-bold block mb-1">1. OpusClip Auto-Captions</span>
                <p className="text-slate-400 mb-3">Automatically crops horizontal video to 9:16 and places animated captions inside safe margins.</p>
              </div>
              <a
                href={OPUSCLIP_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block text-center py-2 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold transition"
              >
                Try OpusClip Free →
              </a>
            </div>

            <div className="p-4 rounded-md bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-amber-400 font-bold block mb-1">2. 360° Vertical Phone Tripod</span>
                <p className="text-slate-400 mb-3">Flip between horizontal and native 9:16 vertical framing without unscrewing your phone.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=rotating+vertical+phone+tripod+stand&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block text-center py-2 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold transition"
              >
                Check Tripods on Amazon →
              </a>
            </div>

            <div className="p-4 rounded-md bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-amber-400 font-bold block mb-1">3. MagSafe Face-Tracking Gimbal</span>
                <p className="text-slate-400 mb-3">Keeps your face centered inside the green safe box automatically while you move around.</p>
              </div>
              <a
                href={`https://www.amazon.com/s?k=magsafe+phone+gimbal+stabilizer+tracking&tag=${AMAZON_TAG}`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block text-center py-2 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold transition"
              >
                Check Gimbals on Amazon →
              </a>
            </div>
          </div>
        </section>

        <WorkflowBar activeStep={3} />
      </main>
    </div>
  );
}
