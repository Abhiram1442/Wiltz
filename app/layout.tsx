import type { Metadata } from 'next';
import { Geist, Geist_Mono, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/ui/Navigation';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const barlowCondensed = Barlow_Condensed({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Wiltz — 2026 Formula 1 Editorial & Live Timing',
  description: 'Wiltz: Formula 1 coverage — live race timing, standings, driver dossiers, constructor engineering, circuit guides, and the 2026 season calendar.',
  keywords: ['Formula 1', 'F1', 'Wiltz', '2026', 'championship', 'live timing', 'standings', 'drivers', 'teams', 'circuits'],
  openGraph: {
    title: 'Wiltz — 2026 Formula 1 Editorial & Live Timing',
    description: 'Live timing, standings, driver dossiers and the complete 2026 Formula 1 season.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geist.variable} ${geistMono.variable} ${barlowCondensed.variable} antialiased text-[var(--w-text)] min-h-screen flex flex-col`}
      >
        <Navigation />
        <main className="flex-1 page-enter">
          {children}
        </main>
        <footer className="border-t border-[var(--w-border)] bg-[#0b0405]/95 backdrop-blur-xl mt-auto">
          <div className="h-[3px] w-full bg-gradient-to-r from-[var(--w-red)] via-[#8b0000] to-transparent" />
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--w-border)]">
              <div className="md:col-span-4 pr-4">
                <div className="flex items-center gap-3 mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.png" alt="Wiltz" width={40} height={40} className="w-10 h-10 object-contain rounded-lg border border-[var(--w-border-strong)] bg-[#140507] p-0.5" />
                  <div>
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-white block leading-none">
                      WILTZ
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--w-red)] font-semibold">
                      Motorsport Journal &middot; Vol. 26
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed max-w-xs">
                  Independent Formula 1 coverage pairing championship reporting with precision telemetry, circuit dossiers, and full-season archives.
                </p>
              </div>

              <div className="md:col-span-2">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-white mb-3">
                  Championship
                </h4>
                <ul className="space-y-2 text-xs text-[var(--w-text-secondary)]">
                  <li><a href="/standings">Standings Table</a></li>
                  <li><a href="/results">Race Results</a></li>
                  <li><a href="/calendar">Season Calendar</a></li>
                </ul>
              </div>

              <div className="md:col-span-3">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-white mb-3">
                  Paddock Directory
                </h4>
                <ul className="space-y-2 text-xs text-[var(--w-text-secondary)]">
                  <li><a href="/drivers">2026 Driver Lineup</a></li>
                  <li><a href="/teams">Constructor Teams &amp; Cars</a></li>
                  <li><a href="/circuits">Championship Circuits</a></li>
                </ul>
              </div>

              <div className="md:col-span-3">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-white mb-3">
                  Broadcast &amp; Archive
                </h4>
                <ul className="space-y-2 text-xs text-[var(--w-text-secondary)]">
                  <li><a href="/live">Live Race Control</a></li>
                  <li><a href="/news">Editorial Headlines</a></li>
                  <li><a href="/history">Formula 1 History</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-[var(--w-text-muted)]">
                &copy; 2026 Wiltz Motorsport. Unofficial publication — not affiliated with Formula 1, FIA, or FOWC.
              </p>
              <p className="text-[11px] text-[var(--w-text-muted)] font-mono">
                Source: Jolpica-F1 API &middot; Season 2026 Edition
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
