import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'SocialsFetcher — Free Short-Form Creator Tools & 2026 Video Specs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #020617 0%, #1e1b4b 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 76px',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
            Socials<span style={{ color: '#818cf8' }}>Fetcher</span>
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#a5b4fc',
              backgroundColor: 'rgba(79, 70, 229, 0.25)',
              border: '1px solid rgba(129, 140, 248, 0.4)',
              padding: '8px 20px',
              borderRadius: '999px',
            }}
          >
            2026 Creator Toolkit
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.02em' }}>
            Free Tools, Safe-Zone Overlays &amp; 2026 Specs for Video Creators
          </div>
          <div style={{ fontSize: 26, color: '#cbd5e1', lineHeight: 1.4 }}>
            9:16 Safe Zones • Hook Scorer • Bitrate Calc • Teleprompter • 15-Niche RPM Benchmarks
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '22px',
            fontSize: 22,
            color: '#94a3b8',
          }}
        >
          <span>socialsfetcher.com</span>
          <span style={{ color: '#34d399', fontWeight: 700 }}>
            100% Free Browser Utilities • No Signup Required
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
