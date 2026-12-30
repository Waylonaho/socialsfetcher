import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Creator Studio Gear Configurator (Free)',
  description: 'Pick your video style, room and budget to get a mic, light and tripod setup that fits. Plain prices, no $3,000 camera upsell. Free tool.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
