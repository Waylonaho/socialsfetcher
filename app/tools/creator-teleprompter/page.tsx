'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

const DEFAULT_SCRIPT =
  "Stop scrolling if your short-form videos keep stalling at 200 views.\n\nMost viewers decide whether to swipe away in the first two or three seconds—before you ever reach your main point.\n\nInstead of opening with 'Hey guys, welcome back,' start directly with the mistake they want to avoid or the result they want.\n\nSave this script timer and test a tighter opening on your next video.";

function readStored(key: string): string | null {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function readStoredNumber(key: string, fallback: number, min: number, max: number): number {
  const value = Number(readStored(key));
  return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
}

function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The editor remains usable if storage is unavailable.
  }
}

function subscribeNoop() {
  return () => {};
}

type StoredTeleprompterState = {
  script: string;
  wpm: number;
  fontSize: number;
  isMirrored: boolean;
};

const DEFAULT_STORED_STATE: StoredTeleprompterState = {
  script: DEFAULT_SCRIPT,
  wpm: 145,
  fontSize: 36,
  isMirrored: false,
};

let cachedStoredState: StoredTeleprompterState | null = null;

function getStoredState(): StoredTeleprompterState {
  const storedScript = readStored('sf_teleprompter_script');
  const nextState = {
    script: storedScript ?? DEFAULT_SCRIPT,
    wpm: readStoredNumber('sf_teleprompter_wpm', 145, 90, 220),
    fontSize: readStoredNumber('sf_teleprompter_size', 36, 22, 64),
    isMirrored: readStored('sf_teleprompter_mirror') === 'true',
  };
  if (
    !cachedStoredState ||
    cachedStoredState.script !== nextState.script ||
    cachedStoredState.wpm !== nextState.wpm ||
    cachedStoredState.fontSize !== nextState.fontSize ||
    cachedStoredState.isMirrored !== nextState.isMirrored
  ) {
    cachedStoredState = nextState;
  }
  return cachedStoredState;
}

function getServerStoredState(): StoredTeleprompterState {
  return DEFAULT_STORED_STATE;
}

export default function CreatorTeleprompterPage() {
  const AMAZON_TAG = 'socialsfetcher-20';
  const OPUSCLIP_LINK = 'https://opus.pro/?via=waylon';

  // Show the server defaults during hydration, then read the saved draft.
  // Local overrides take precedence only after the user edits a field.
  const storedState = useSyncExternalStore(subscribeNoop, getStoredState, getServerStoredState);
  const [scriptOverride, setScriptOverride] = useState<string | null>(null);
  const [wpmOverride, setWpmOverride] = useState<number | null>(null);
  const [fontSizeOverride, setFontSizeOverride] = useState<number | null>(null);
  const [isMirroredOverride, setIsMirroredOverride] = useState<boolean | null>(null);
  const script = scriptOverride ?? storedState.script;
  const wpm = wpmOverride ?? storedState.wpm;
  const fontSize = fontSizeOverride ?? storedState.fontSize;
  const isMirrored = isMirroredOverride ?? storedState.isMirrored;
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Save only the field the user changed; hydration never writes defaults.
  const setScript = (value: string) => {
    setScriptOverride(value);
    writeStored('sf_teleprompter_script', value);
  };
  const setWpm = (value: number) => {
    setWpmOverride(value);
    writeStored('sf_teleprompter_wpm', String(value));
  };
  const setFontSize = (value: number) => {
    setFontSizeOverride(value);
    writeStored('sf_teleprompter_size', String(value));
  };
  const setIsMirrored = (value: boolean) => {
    setIsMirroredOverride(value);
    writeStored('sf_teleprompter_mirror', String(value));
  };

  const wordCount = script.trim() ? script.trim().split(/\s+/).length : 0;
  const estimatedSeconds = Math.round((wordCount / wpm) * 60);

  useEffect(() => {
    if (!isScrolling) return;

    const pixelsPerSecond = (wpm / 60) * (fontSize * 0.65);
    let lastTime = performance.now();
    let animationFrameId: number;

    const step = (now: number) => {
      const deltaSeconds = (now - lastTime) / 1000;
      lastTime = now;

      if (scrollerRef.current) {
        scrollerRef.current.scrollTop += pixelsPerSecond * deltaSeconds;
        const { scrollTop, scrollHeight, clientHeight } = scrollerRef.current;
        if (scrollTop + clientHeight >= scrollHeight - 2) {
          setIsScrolling(false);
          return;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isScrolling, wpm, fontSize]);

  const handleReset = () => {
    setIsScrolling(false);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0;
    }
  };

  const handleLoadSample = () => {
    setScript(DEFAULT_SCRIPT);
    handleReset();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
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
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Creator Teleprompter &amp; Script Timer</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
          <span className="bg-amber-500 border border-slate-700 text-amber-300 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
            Step 2 • Film Smoothly
          </span>
          <span className="text-slate-400">• Auto-saves your script &amp; speed on this device</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Creator Teleprompter &amp; Script Timer
        </h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-3xl leading-relaxed">
          Keep your eyes right on the camera lens without stumbling over your lines. Paste your script below to check how many seconds it takes to read, pick a comfortable scroll speed, and hit Play.
        </p>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Word Count</span>
            <span className="text-xl sm:text-2xl font-extrabold text-white font-mono">{wordCount} words</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Est. Video Length</span>
            <span className={`text-xl sm:text-2xl font-extrabold font-mono ${estimatedSeconds <= 60 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {estimatedSeconds}s
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Reading Speed</span>
            <span className="text-xl sm:text-2xl font-extrabold text-amber-300 font-mono">{wpm} WPM</span>
          </div>
        </div>

        <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-black flex flex-col justify-between p-4 sm:p-8' : 'rounded-md bg-black border-2 border-slate-800 shadow-2xl overflow-hidden mb-8'}`}>
          <div className="bg-slate-900 border-b border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsScrolling(!isScrolling)}
                aria-pressed={isScrolling}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition ${isScrolling ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'}`}
              >
                {isScrolling ? '⏸ Pause' : '▶ Start Scroll'}
              </button>
              <button type="button" onClick={handleReset} className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition">
                ↺ Top
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label htmlFor="teleprompter-speed" className="flex items-center gap-2 text-slate-300">
                <span>Speed:</span>
                <input id="teleprompter-speed" aria-label="Reading speed in words per minute" type="range" min="90" max="220" step="5" value={wpm} onChange={(e) => setWpm(Number(e.target.value))} className="w-20 accent-amber-400 cursor-pointer" />
              </label>

              <label htmlFor="teleprompter-text-size" className="flex items-center gap-2 text-slate-300">
                <span>Text Size:</span>
                <input id="teleprompter-text-size" aria-label="Teleprompter text size" type="range" min="22" max="64" step="2" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-20 accent-amber-400 cursor-pointer" />
              </label>

              <button type="button" onClick={() => setIsMirrored(!isMirrored)} aria-pressed={isMirrored} className={`px-3 py-1.5 rounded-lg font-bold border transition ${isMirrored ? 'bg-amber-500 border-slate-700 text-white' : 'bg-slate-950 border-slate-700 text-slate-400'}`}>
                🪞 Mirror
              </button>

              <button type="button" onClick={() => setIsFullscreen(!isFullscreen)} aria-pressed={isFullscreen} className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold transition">
                {isFullscreen ? '✕ Exit Fullscreen' : '⛶ Fullscreen'}
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-1/3 left-0 right-0 border-y border-slate-700 bg-slate-800/40 h-16 pointer-events-none flex items-center justify-between px-3">
              <span className="text-[10px] font-mono text-amber-300 uppercase">▶ Keep Eyes Here</span>
              <span className="text-[10px] font-mono text-amber-300 uppercase">◀</span>
            </div>

            <div ref={scrollerRef} aria-label="Teleprompter script preview" tabIndex={0} style={{ fontSize: `${fontSize}px`, transform: isMirrored ? 'scaleX(-1)' : 'none' }} className={`${isFullscreen ? 'h-[75vh]' : 'h-[360px]'} overflow-y-auto px-6 sm:px-14 py-28 text-center font-bold leading-snug text-white whitespace-pre-wrap select-none`}>
              {script || 'Paste your script in the box below to start scrolling...'}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-md border border-slate-800 mb-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="script-editor" className="text-xs font-bold uppercase tracking-wider text-slate-300">Your Script (Saved Automatically in Browser)</label>
            <div className="flex items-center gap-4 text-xs">
              {savedNotice && <span className="text-emerald-400 font-semibold" role="status">Sample loaded!</span>}
              <button type="button" onClick={handleLoadSample} className="text-amber-300 text-amber-300 transition font-semibold">Load Sample Script</button>
              <button type="button" onClick={() => setScript('')} className="text-slate-400 hover:text-red-400 transition">Clear</button>
            </div>
          </div>
          <textarea id="script-editor" rows={7} value={script} onChange={(e) => setScript(e.target.value)} placeholder="Paste or type your video script here..." className="w-full p-4 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm leading-relaxed focus:outline-none focus:border-amber-400" />
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 rounded-md bg-slate-900 border border-slate-700 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-amber-300 bg-amber-500 border border-slate-700 px-2.5 py-0.5 rounded-sm uppercase">Look Straight Into the Lens</span>
              <h2 className="text-lg font-bold text-white mt-2 mb-1">Phone Teleprompter Hoods &amp; Bluetooth Remotes</h2>
              <p className="text-xs text-slate-300 leading-relaxed">Pair <strong>Mirror Mode</strong> above with a compact beam-splitter teleprompter hood so your text reflects directly over your camera lens—no eye-darting from side to side.</p>
            </div>
            <div className="space-y-2 pt-2">
              <a href={`https://www.amazon.com/s?k=portable+teleprompter+for+iphone+and+dslr+camera&tag=${AMAZON_TAG}`} target="_blank" rel="noopener noreferrer sponsored" className="block text-center py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-white font-bold text-xs transition">Shop Teleprompter Rigs on Amazon →</a>
              <a href={`https://www.amazon.com/s?k=bluetooth+scrolling+ring+remote+teleprompter&tag=${AMAZON_TAG}`} target="_blank" rel="noopener noreferrer sponsored" className="block text-center py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition">Shop Bluetooth Scroll Remotes →</a>
            </div>
          </div>

          <div className="p-6 rounded-md bg-slate-900 border border-slate-700 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold text-amber-300 bg-amber-500 border border-slate-700 px-2.5 py-0.5 rounded-sm uppercase">Faster Editing</span>
              <h2 className="text-lg font-bold text-white mt-2 mb-1">Trim Pauses &amp; Add Captions Automatically</h2>
              <p className="text-xs text-slate-300 leading-relaxed">Finished filming a longer talking-head take? Drop your raw file into OpusClip to cut out dead air, frame your face in 9:16, and add clean captions inside safe zones.</p>
            </div>
            <a href={OPUSCLIP_LINK} target="_blank" rel="noopener noreferrer sponsored" className="block text-center py-3 px-4 rounded-xl bg-amber-500 bg-amber-500 text-white font-bold text-xs transition shadow-md">Auto-Edit &amp; Caption in OpusClip Free →</a>
          </div>
        </section>

        <WorkflowBar activeStep={2} />
      </main>
    </div>
  );
}
