import { ImageResponse } from 'next/og';

export const alt = 'SocialsFetcher — Free Creator Video Tools, 2026 Safe-Zone Overlays & Export Specs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0b0e13',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          color: '#f4f6f8',
          fontFamily: 'sans-serif',
          borderTop: '10px solid #e8b33c',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 800, letterSpacing: '-0.01em' }}>
            <span style={{ display: 'flex', color: '#f4f6f8' }}>Socials</span>
            <span style={{ display: 'flex', color: '#e8b33c' }}>Fetcher</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 19,
              fontWeight: 700,
              color: '#c9d2dc',
              border: '1px solid #3a434f',
              padding: '8px 16px',
              borderRadius: '4px',
            }}
          >
            2026 Creator Toolkit
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ display: 'flex', fontSize: 62, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#f4f6f8' }}>
            Free Creator Video Tools, 2026 Safe-Zone Overlays &amp; Export Specs
          </div>
          <div style={{ display: 'flex', fontSize: 25, color: '#aeb9c6', lineHeight: 1.4 }}>
            9:16 safe zones · Hook scorer · Bitrate calculator · Teleprompter · RPM benchmarks
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #2b333e',
            paddingTop: '24px',
            fontSize: 22,
            color: '#8b97a5',
          }}
        >
          <span style={{ display: 'flex', color: '#f4f6f8', fontWeight: 700 }}>socialsfetcher.com</span>
          <span style={{ display: 'flex', color: '#8b97a5' }}>Free in your browser · No signup</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
