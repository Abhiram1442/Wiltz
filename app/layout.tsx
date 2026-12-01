import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Wiltz — 2026 Formula 1 Championship',
  description: 'Wiltz: F1 coverage — live timing, standings, driver profiles, team data, circuit guides, and the complete 2026 season calendar.',
  keywords: ['Formula 1', 'F1', 'Wiltz', '2026', 'championship', 'live timing', 'standings', 'drivers', 'teams', 'circuits'],
  openGraph: {
    title: 'Wiltz — 2026 Formula 1 Championship',
    description: 'Live timing, standings, driver profiles and the complete 2026 season.',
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
      <body className={`${geist.variable} ${geistMono.variable} antialiased bg-[var(--w-bg)] text-white min-h-screen`}>
        <Navigation />
        <main className="min-h-screen page-enter">
          {children}
        </main>
        <footer className="border-t border-white/[0.08] bg-[var(--w-bg)]">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-1">
                <div className="flex items-center gap-2.5 mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.png" alt="Wiltz" width={32} height={32} className="rounded-lg" />
                  <div>
                    <span className="font-medium text-sm text-white block leading-none">Wiltz</span>
                    <span className="text-[11px] font-mono text-[#6b7280]">Motorsport</span>
                  </div>
                </div>
                <p className="text-xs text-[#6b7280] leading-relaxed">
                  Formula 1 coverage with verified championship data and real-time insights.
                </p>
              </div>

              <div>
                <h4 className="text-[12px] font-medium text-[#6b7280] mb-3">Championship</h4>
                <ul className="space-y-1.5 text-xs text-[#6b7280]">
                  <li><a href="/standings">Standings</a></li>
                  <li><a href="/results">Results</a></li>
                  <li><a href="/calendar">Calendar</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[12px] font-medium text-[#6b7280] mb-3">Explore</h4>
                <ul className="space-y-1.5 text-xs text-[#6b7280]">
                  <li><a href="/drivers">Drivers</a></li>
                  <li><a href="/teams">Teams</a></li>
                  <li><a href="/circuits">Circuits</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[12px] font-medium text-[#6b7280] mb-3">Live</h4>
                <ul className="space-y-1.5 text-xs text-[#6b7280]">
                  <li><a href="/live">Race control</a></li>
                  <li><a href="/news">News</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-[#6b7280]">
                &copy; 2026 Wiltz. Not affiliated with Formula 1, FIA, or Formula One World Championship Limited.
              </p>
              <p className="text-[11px] text-[#6b7280] font-mono">
                Data: Jolpica-F1 API &middot; Season 2026
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
