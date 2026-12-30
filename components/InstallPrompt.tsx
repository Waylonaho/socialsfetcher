'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';

type Platform = 'ios' | 'android';
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};
type NavigatorWithStandalone = Navigator & { standalone?: boolean };

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    return window.matchMedia('(display-mode: standalone)').matches || Boolean((window.navigator as NavigatorWithStandalone).standalone);
  } catch {
    return Boolean((window.navigator as NavigatorWithStandalone).standalone);
  }
}

function wasDismissed(): boolean {
  try {
    return window.localStorage.getItem('sf_pwa_dismissed') === 'true';
  } catch {
    return false;
  }
}

function rememberDismissed(): void {
  try {
    window.localStorage.setItem('sf_pwa_dismissed', 'true');
  } catch {
    // The in-memory state still hides the prompt when storage is unavailable.
  }
}

function detectPlatform(): Platform | null {
  const ua = window.navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/android/.test(ua)) return 'android';
  return null;
}

function subscribeNoop() {
  return () => {};
}

let cachedDetectedPlatform: Platform | null | undefined;

function getDetectedPlatform(): Platform | null {
  if (cachedDetectedPlatform !== undefined) return cachedDetectedPlatform;
  cachedDetectedPlatform = isStandalone() || wasDismissed() ? null : detectPlatform();
  return cachedDetectedPlatform;
}

function getServerPlatform(): Platform | null {
  return null;
}

export default function InstallPrompt() {
  // Null is the SSR snapshot; the client snapshot detects the platform after
  // hydration without calling setState synchronously in an effect.
  const detectedPlatform = useSyncExternalStore(subscribeNoop, getDetectedPlatform, getServerPlatform);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [platformOverride, setPlatformOverride] = useState<Platform | null>(null);
  const platform = deferredPrompt ? 'android' : platformOverride ?? detectedPlatform;

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      if (isStandalone() || wasDismissed()) return;

      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setPlatformOverride('android');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    setDeferredPrompt(null);
    rememberDismissed();
  };

  const handleAndroidInstall = async () => {
    if (!deferredPrompt) return;

    const prompt = deferredPrompt;
    setDeferredPrompt(null);
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === 'accepted') {
        setDismissed(true);
        rememberDismissed();
      } else {
        setPlatformOverride(null);
      }
    } catch {
      // The browser may reject a stale or already-consumed install event.
      setPlatformOverride(null);
    }
  };

  if (dismissed || !platform) return null;

  return (
    <div
      role="dialog"
      aria-label="Install SocialsFetcher"
      className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto p-4 rounded-md bg-slate-900/95 backdrop-blur border border-slate-700 shadow-2xl text-left"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block mb-0.5">1-Tap Mobile App</span>
          <h4 className="text-xs font-bold text-white mb-1">Add SocialsFetcher to Home Screen</h4>
          {platform === 'ios' ? (
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Tap the <strong className="text-white">Share icon (⍐)</strong> in Safari&apos;s bottom bar, then scroll down and tap <strong className="text-white">&quot;Add to Home Screen&quot;</strong>.
            </p>
          ) : (
            <p className="text-[11px] text-slate-300 leading-relaxed">Install our lightweight web app for instant access to video extractors, safe-zone overlays, and teleprompter tools.</p>
          )}
        </div>
        <button type="button" onClick={handleDismiss} aria-label="Close install prompt" className="text-slate-400 hover:text-white text-sm font-bold px-1.5">
          ✕
        </button>
      </div>
      {platform === 'android' && deferredPrompt && (
        <button type="button" onClick={handleAndroidInstall} className="mt-3 w-full py-2 px-4 rounded-md bg-amber-500 hover:bg-amber-400 text-white font-bold text-xs transition">
          Install App Now
        </button>
      )}
    </div>
  );
}
