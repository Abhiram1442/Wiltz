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
  title: 'WILTZ — 2026 Formula 1 Championship',
  description: 'WILTZ: Premium F1 coverage — live timing, standings, driver profiles, team showcases, circuit guides, and the complete 2026 season calendar.',
  keywords: ['Formula 1', 'F1', 'Wiltz', '2026', 'championship', 'live timing', 'standings', 'drivers', 'teams', 'circuits'],
  openGraph: {
    title: 'WILTZ — 2026 Formula 1 Championship',
    description: 'The definitive motorsport experience. Live timing, verified data, immersive design.',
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
      <body className={`${geist.variable} ${geistMono.variable} antialiased bg-[#07080a] text-white min-h-screen`}>
        <Navigation />
        <main className="min-h-screen page-enter">
          {children}
        </main>
        <footer className="relative border-t border-white/[0.06] bg-[#07080a] overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e10600]/40 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#e10600]/[0.03] blur-3xl rounded-full pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-1">
                <div className="flex items-center gap-2.5 mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.png" alt="WILTZ" width={32} height={32} className="rounded-lg" style={{ mixBlendMode: 'screen' }} />
                  <div>
                    <span className="font-black text-sm text-white uppercase tracking-tight block leading-none">WILTZ</span>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Motorsport</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Premium Formula 1 coverage with verified championship data, immersive design, and real-time insights.
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Championship</h4>
                <ul className="space-y-1.5 text-xs text-gray-500">
                  <li><a href="/standings" className="hover:text-white transition-colors">Standings</a></li>
                  <li><a href="/results" className="hover:text-white transition-colors">Results</a></li>
                  <li><a href="/calendar" className="hover:text-white transition-colors">Calendar</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Explore</h4>
                <ul className="space-y-1.5 text-xs text-gray-500">
                  <li><a href="/drivers" className="hover:text-white transition-colors">Drivers</a></li>
                  <li><a href="/teams" className="hover:text-white transition-colors">Teams</a></li>
                  <li><a href="/circuits" className="hover:text-white transition-colors">Circuits</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Live</h4>
                <ul className="space-y-1.5 text-xs text-gray-500">
                  <li><a href="/live" className="hover:text-white transition-colors">Race Control</a></li>
                  <li><a href="/news" className="hover:text-white transition-colors">News</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-gray-600">
                &copy; 2026 WILTZ. Not affiliated with Formula 1, FIA, or Formula One World Championship Limited.
              </p>
              <p className="text-[10px] text-gray-700 font-mono">
                Data: Jolpica-F1 API &middot; Season 2026
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
