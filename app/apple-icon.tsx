import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0b0e13',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '104px',
            height: '104px',
            border: '11px solid #e8b33c',
            color: '#f4f6f8',
            fontSize: '62px',
            fontWeight: 800,
            fontFamily: 'sans-serif',
            letterSpacing: '-0.04em',
          }}
        >
          SF
        </div>
      </div>
    ),
    { ...size }
  );
}
