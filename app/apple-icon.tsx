import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
        <rect width="64" height="64" rx="8" fill="#0b0e13" />
        <rect x="14" y="14" width="36" height="36" fill="none" stroke="#e8b33c" strokeWidth="4" />
        <path d="M24 24h14l-9 8h8l-9 8h-4" fill="none" stroke="#f4f6f8" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
    ),
    { ...size },
  );
}
