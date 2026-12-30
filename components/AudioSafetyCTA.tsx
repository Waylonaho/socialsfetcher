import React from 'react';

export default function AudioSafetyCTA() {
  const EPIDEMIC_LINK = "https://share.epidemicsound.com/mvog5c";

  return (
    <aside className="my-8 p-6 rounded-md bg-slate-900 border border-amber-500/40 shadow-sm text-left space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-0.5 rounded-sm">
          Copyright &amp; Monetization Protection
        </span>
        <span className="text-[11px] text-slate-400">Partner Recommendation</span>
      </div>

      <h3 className="text-lg font-bold text-white">
        Avoid Muted Videos &amp; Copyright Strikes When Reposting
      </h3>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        Extracted trending audio from TikTok or Instagram Reels is only licensed for in-app use—re-uploading it to YouTube Shorts or monetized channels often triggers instant muting or Content ID claims. Soundtrack your edits with <strong>55,000+ royalty-free tracks and 250,000+ sound effects</strong> cleared forever across every platform.
      </p>

      <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <a
          href={EPIDEMIC_LINK}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="py-3 px-5 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs text-center transition shadow-sm"
        >
          Try Epidemic Sound Free for 30 Days →
        </a>
        <span className="text-[11px] text-slate-400">
          Includes full stem downloads &amp; commercial clearance.
        </span>
      </div>
    </aside>
  );
}
