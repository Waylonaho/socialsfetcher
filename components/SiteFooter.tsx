import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-[#303438] bg-[#1a1d20] text-[#b8b5ad] text-xs">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 text-left sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="block text-lg font-bold tracking-[-0.04em] text-[#f2a65a]">Socials<span className="text-[#fffdf8]">Fetcher</span></Link>
          <p className="text-[11px] leading-5 text-[#a9aaa5]">Browser tools for short-form creators: review safe zones, test hooks, calculate export settings, time scripts, and save public video links when available.</p>
          <div className="pt-1 text-[11px]">
            <span className="mb-1 block font-semibold text-[#d8d4cb]">Questions or brand inquiries</span>
            <a href="mailto:partners@socialsfetcher.com" className="text-[#f2a65a] underline hover:text-[#ffc17a]">partners@socialsfetcher.com</a>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f4f1ea]">Tools</h3>
          <ul className="space-y-2 text-[11px]">
            <li><Link href="/tools/hook-scorer" className="hover:text-[#f2a65a]">Video Hook Scorer</Link></li>
            <li><Link href="/tools/creator-teleprompter" className="hover:text-[#f2a65a]">Teleprompter &amp; Script Timer</Link></li>
            <li><Link href="/tools/safe-zone-canvas" className="hover:text-[#f2a65a]">9:16 Safe-Zone Preview Tool</Link></li>
            <li><Link href="/tools/bitrate-calculator" className="hover:text-[#f2a65a]">Bitrate &amp; File Size Calculator</Link></li>
            <li><Link href="/tools/rpm-calculator" className="hover:text-[#f2a65a]">2026 RPM &amp; Payout Calculator</Link></li>
            <li><Link href="/tools/copyright-checklist" className="hover:text-[#f2a65a]">Copyright Risk Checker</Link></li>
            <li><Link href="/tools/studio-gear-configurator" className="hover:text-[#f2a65a]">Studio Gear Configurator</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f4f1ea]">Downloads &amp; savers</h3>
          <ul className="space-y-2 text-[11px]">
            <li><a href="/downloads/socialsfetcher-safe-zones-2026.zip" download className="hover:text-[#f2a65a]">Safe-Zone PNG Overlays (.ZIP)</a></li>
            <li><a href="/downloads/socialsfetcher-viral-hook-playbook-2026.pdf" download className="hover:text-[#f2a65a]">Hook Retention Playbook (PDF)</a></li>
            <li><a href="/downloads/socialsfetcher-creator-media-kit-2026.pdf" download className="hover:text-[#f2a65a]">Creator Media Kit &amp; Rate Card (PDF)</a></li>
            <li className="pt-1"><Link href="/tiktok/download/no-watermark" className="hover:text-[#f2a65a]">TikTok No-Watermark Saver</Link></li>
            <li><Link href="/instagram/reels/downloader" className="hover:text-[#f2a65a]">Instagram Reels Downloader</Link></li>
            <li><Link href="/youtube/shorts/saver" className="hover:text-[#f2a65a]">YouTube Shorts MP4 Saver</Link></li>
            <li><Link href="/twitter/video/mp4" className="hover:text-[#f2a65a]">X / Twitter Video Saver</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f4f1ea]">Guides &amp; transparency</h3>
          <ul className="space-y-2 text-[11px]">
            <li><Link href="/specs" className="hover:text-[#f2a65a]">2026 Video Specs Cheat Sheet</Link></li>
            <li><Link href="/about" className="hover:text-[#f2a65a]">About &amp; Testing Methodology</Link></li>
            <li><Link href="/blog" className="hover:text-[#f2a65a]">All Creator Guides</Link></li>
            <li><Link href="/privacy" className="hover:text-[#f2a65a]">Privacy Policy &amp; Terms</Link></li>
          </ul>
          <p className="pt-2 text-[10px] leading-5 text-[#85898a]">Disclosure: As an Amazon Associate I earn from qualifying purchases. Partner links may generate commissions at no extra cost to you.</p>
        </div>
      </div>

      <div className="border-t border-[#303438] px-4 py-4 text-center text-[11px] text-[#85898a]">© 2026 SocialsFetcher.com — Built for short-form creators.</div>
    </footer>
  );
}
