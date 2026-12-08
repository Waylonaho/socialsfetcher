'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import WorkflowBar from '@/components/WorkflowBar';

interface GearItem {
  category: string;
  name: string;
  why: string;
  amazonQuery: string;
}

export default function StudioGearConfiguratorPage() {
  const AMAZON_TAG = 'socialsfetcher-20';

  const [format, setFormat] = useState<'tiktok' | 'youtube' | 'faceless'>('tiktok');
  const [environment, setEnvironment] = useState<'bedroom' | 'office' | 'mobile'>('bedroom');
  const [budget, setBudget] = useState<'budget' | 'mid' | 'pro'>('budget');

  const getRecommendedGear = (): GearItem[] => {
    const items: GearItem[] = [];

    // 1. Lighting Selection
    if (environment === 'bedroom' || environment === 'office') {
      if (budget === 'budget') {
        items.push({
          category: 'Lighting',
          name: 'Clip-On Bi-Color LED Panel Light',
          why: 'Cleans up grainy low-light phone footage without taking up floor space in a small room.',
          amazonQuery: 'clip+on+led+video+light+for+phone',
        });
      } else {
        items.push({
          category: 'Lighting',
          name: 'Softbox Key Light & Desk Arm Stand',
          why: 'Gives you soft, even studio lighting so your video stays crisp after social app compression.',
          amazonQuery: 'softbox+key+light+kit+desktop',
        });
      }
    } else {
      items.push({
        category: 'Lighting',
        name: 'MagSafe Pocket LED Fill Light',
        why: 'Snaps right onto your phone for clean fill light while walking or filming on location.',
        amazonQuery: 'magsafe+portable+led+video+light',
      });
    }

    // 2. Audio Selection
    if (format === 'faceless') {
      items.push({
        category: 'Audio',
        name: 'USB Cardioid Voiceover Mic & Boom Arm',
        why: 'Clean, close-up voice clarity is everything when your voice carries the entire video.',
        amazonQuery: 'usb+podcast+microphone+boom+arm+kit',
      });
    } else if (budget === 'budget') {
      items.push({
        category: 'Audio',
        name: 'Plug-and-Play Wireless Clip-On Mics (USB-C / iOS)',
        why: 'Gives you crisp voice audio across the room with zero cables or receiver setup.',
        amazonQuery: 'wireless+lavalier+microphone+for+phone+usb+c',
      });
    } else if (budget === 'mid') {
      items.push({
        category: 'Audio',
        name: 'Dual Wireless Mic System (DJI Mic 2 / Hollyland)',
        why: 'Includes onboard backup recording so a sudden loud laugh or wind gust never ruins a take.',
        amazonQuery: 'dji+mic+2+wireless+lavalier+microphone',
      });
    } else {
      items.push({
        category: 'Audio',
        name: 'XLR Dynamic Broadcast Mic & Audio Interface',
        why: 'Rich, broadcast-grade vocal tone that rejects background fan and room noise.',
        amazonQuery: 'xlr+dynamic+microphone+audio+interface+bundle',
      });
    }

    // 3. Tripod / Stabilization
    if (environment === 'mobile') {
      items.push({
        category: 'Camera Mount',
        name: '3-Axis Phone Tracking Gimbal (DJI / Insta360)',
        why: 'Smooths out footsteps and keeps your face centered inside the 9:16 safe box while moving.',
        amazonQuery: 'smartphone+gimbal+stabilizer+tracking',
      });
    } else {
      items.push({
        category: 'Camera Mount',
        name: '360° Rotating Vertical & Horizontal Phone Tripod',
        why: 'Flip between vertical 9:16 and widescreen 16:9 in one second without unscrewing your phone.',
        amazonQuery: 'rotating+vertical+phone+tripod+stand',
      });
    }

    // 4. Storage
    if (budget === 'budget') {
      items.push({
        category: 'Storage',
        name: '1TB USB-C Portable SSD (SanDisk / Samsung)',
        why: 'Offload heavy 60fps clips fast so your phone never runs out of storage mid-shoot.',
        amazonQuery: 'sandisk+extreme+1tb+portable+ssd',
      });
    } else {
      items.push({
        category: 'Storage',
        name: '2TB Rugged Portable SSD + 8TB Desktop Backup Drive',
        why: 'Edit off the fast SSD today and archive your finished master videos safely at home.',
        amazonQuery: 'external+desktop+hard+drive+8tb',
      });
    }

    return items;
  };

  const gearList = getRecommendedGear();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 text-center text-[11px] text-slate-400">
        <span>Disclosure: As an Amazon Associate I earn from qualifying purchases.</span>
      </div>

      <SiteHeader />

      <main className="flex-grow max-w-4xl mx-auto px-4 py-10 text-left w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Studio Gear Configurator</span>
        </nav>

        <div className="flex items-center gap-2 mb-4 text-xs font-semibold">
          <span className="bg-amber-950 border border-amber-700/60 text-amber-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Practical Creator Gear Picker
          </span>
          <span className="text-slate-400">• No bloated shopping lists</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white tracking-tight">
          Creator Studio Gear Configurator
        </h1>

        <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
          You don&apos;t need a $3,000 camera to make great videos—good audio and one clean light matter way more. Pick your video style, room setup, and budget below for a simple 4-piece gear checklist.
        </p>

        {/* Configurator Controls */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 mb-10 shadow-xl space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              1. What Are You Filming Most?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFormat('tiktok')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  format === 'tiktok'
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                TikTok / Reels / Shorts (9:16)
              </button>
              <button
                type="button"
                onClick={() => setFormat('youtube')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  format === 'youtube'
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                YouTube Talking Head / Podcast
              </button>
              <button
                type="button"
                onClick={() => setFormat('faceless')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  format === 'faceless'
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Faceless / Voiceover Channel
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              2. Where Do You Film?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setEnvironment('bedroom')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  environment === 'bedroom'
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Small Bedroom / Desk Corner
              </button>
              <button
                type="button"
                onClick={() => setEnvironment('office')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  environment === 'office'
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Dedicated Office / Studio Room
              </button>
              <button
                type="button"
                onClick={() => setEnvironment('mobile')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  environment === 'mobile'
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                On-the-Go / Outdoor Walking
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              3. Your Budget Range
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setBudget('budget')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  budget === 'budget'
                    ? 'bg-amber-600 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Starter Kit (~$50 – $150)
              </button>
              <button
                type="button"
                onClick={() => setBudget('mid')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  budget === 'mid'
                    ? 'bg-amber-600 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Creator Upgrade (~$150 – $400)
              </button>
              <button
                type="button"
                onClick={() => setBudget('pro')}
                className={`p-3 rounded-xl border text-xs font-bold transition text-left ${
                  budget === 'pro'
                    ? 'bg-amber-600 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Full Studio Setup ($500+)
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Itemized Recommendations */}
        <section className="space-y-4 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Your Recommended 4-Piece Setup
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gearList.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-950 text-indigo-400 border border-indigo-800 inline-block mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold text-white mb-1">{item.name}</h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">{item.why}</p>
                </div>

                <a
                  href={`https://www.amazon.com/s?k=${item.amazonQuery}&tag=${AMAZON_TAG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full text-center py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition shadow-md"
                >
                  Check Price on Amazon →
                </a>
              </div>
            ))}
          </div>
        </section>

        <WorkflowBar />
      </main>
    </div>
  );
}
