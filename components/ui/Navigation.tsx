'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Radio, Menu, X, Trophy, Calendar, Users, Shield, Compass,
  Newspaper, BarChart3, Flag, BookOpen, Search, ArrowRight,
} from 'lucide-react';
import {
  DRIVERS_2026,
  TEAMS_2026,
  CIRCUITS_2026,
  CALENDAR_2026,
} from '@/lib/f1-2026-data';

interface NavLink {
  href: string;
  label: string;
  icon: typeof BarChart3;
  isLive?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home', icon: BarChart3 },
  { href: '/live', label: 'Live', isLive: true, icon: Radio },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/results', label: 'Results', icon: Flag },
  { href: '/standings', label: 'Standings', icon: Trophy },
  { href: '/drivers', label: 'Drivers', icon: Users },
  { href: '/teams', label: 'Teams', icon: Shield },
  { href: '/circuits', label: 'Circuits', icon: Compass },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/history', label: 'History', icon: BookOpen },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const nextRace = useMemo(
    () => CALENDAR_2026.find((r) => r.status === 'UPCOMING') || CALENDAR_2026[CALENDAR_2026.length - 1],
    [],
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        drivers: Object.values(DRIVERS_2026).slice(0, 4),
        teams: Object.values(TEAMS_2026).slice(0, 3),
        circuits: Object.values(CIRCUITS_2026).slice(0, 3),
        races: CALENDAR_2026.filter((r) => r.status === 'UPCOMING').slice(0, 2),
      };
    }
    return {
      drivers: Object.values(DRIVERS_2026)
        .filter((d) => d.name.toLowerCase().includes(q) || d.abbreviation.toLowerCase().includes(q) || d.team.toLowerCase().includes(q))
        .slice(0, 5),
      teams: Object.values(TEAMS_2026)
        .filter((t) => t.name.toLowerCase().includes(q) || t.shortName.toLowerCase().includes(q))
        .slice(0, 4),
      circuits: Object.values(CIRCUITS_2026)
        .filter((c) => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q) || c.city.toLowerCase().includes(q))
        .slice(0, 4),
      races: CALENDAR_2026
        .filter((r) => r.name.toLowerCase().includes(q) || r.country.toLowerCase().includes(q))
        .slice(0, 4),
    };
  }, [query]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const navigateTo = (href: string) => {
    setSearchOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-150 ${
          scrolled
            ? 'bg-[#0f0406]/95 backdrop-blur-xl shadow-[0_8px_28px_-10px_rgba(0,0,0,0.85)]'
            : 'bg-[#120507]/85 backdrop-blur-md'
        } border-b border-[var(--w-border)]`}
      >
        {/* Top Crimson-Black Gradient Accent Bar */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#e10600] via-[#a30508] to-[#1a0507]" />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-14 gap-3">
            {/* Brand Masthead */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="WILTZ"
                width={36}
                height={36}
                className="w-9 h-9 object-contain rounded-lg bg-[#140507] p-0.5 border border-[var(--w-border-strong)]"
              />
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-white leading-none">
                  WILTZ
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--w-text-muted)] hidden sm:inline border-l border-[var(--w-border)] pl-2">
                  F1 &middot; 2026
                </span>
              </div>
            </Link>

            {/* Streamlined Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {NAV_LINKS.map(({ href, label, isLive }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`
                      relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors duration-150
                      ${active
                        ? 'text-white font-semibold bg-white/[0.06]'
                        : 'text-[var(--w-text-secondary)] hover:text-white hover:bg-white/[0.04]'
                      }
                      ${isLive && !active ? 'text-[#ff3b35]' : ''}
                    `}
                  >
                    {isLive && (
                      <span className="flex h-1.5 w-1.5 relative">
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--w-red)]" />
                      </span>
                    )}
                    <span>{label}</span>
                    {active && (
                      <span className="absolute -bottom-[11px] left-2 right-2 h-[2px] bg-[var(--w-red)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls: Live Race Ticker Pill + Quick-Jump Search */}
            <div className="flex items-center gap-2 shrink-0">
              {nextRace && (
                <Link
                  href="/live"
                  className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#2e070b] to-[#160507] text-white border border-[var(--w-border-strong)] hover:border-[var(--w-red)] transition-colors text-[11px] font-mono"
                  title="Open Live Race Control"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--w-red)] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--w-red)]" />
                  </span>
                  <span className="font-semibold tracking-wide">
                    RD {String(nextRace.round).padStart(2, '0')} &middot; {nextRace.country.toUpperCase()}
                  </span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#1c080b] hover:bg-[#2a0c11] border border-[var(--w-border)] text-xs text-[var(--w-text-secondary)] hover:text-white transition-colors cursor-pointer"
                aria-label="Quick search"
              >
                <Search size={14} />
                <span className="hidden sm:inline text-[12px]">Jump to...</span>
                <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0b0405] border border-[var(--w-border)] rounded text-[var(--w-text-muted)]">
                  ⌘K
                </kbd>
              </button>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 text-[var(--w-text-secondary)] hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors duration-150"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#120507] border-t border-[var(--w-border)] px-4 py-4 animate-slide-down shadow-2xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_LINKS.map(({ href, label, isLive, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`
                      relative flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium border transition-colors duration-150
                      ${active
                        ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                        : 'bg-[#1c080b] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-white'
                      }
                    `}
                  >
                    <Icon size={15} className={isLive && !active ? 'text-[#ff3b35]' : ''} />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Quick-Jump Spotlight Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 animate-fade-in"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-[#16080b] border border-[var(--w-border-strong)] rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--w-border)] bg-[#0f0406]">
              <Search size={16} className="text-[var(--w-red)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search drivers, teams, circuits, or Grand Prix..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-[var(--w-text-muted)] focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="px-2 py-1 text-[11px] font-mono text-[var(--w-text-muted)] bg-[#1f0a0e] border border-[var(--w-border)] rounded hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto divide-y divide-[var(--w-border)]">
              {searchResults.drivers.length > 0 && (
                <div className="p-3">
                  <div className="px-2 pb-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-text-muted)]">
                    Drivers
                  </div>
                  <div className="space-y-1">
                    {searchResults.drivers.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => navigateTo(`/drivers/${d.id}`)}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/[0.06] text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span>{d.flagEmoji}</span>
                          <span className="text-sm font-medium text-white">{d.name}</span>
                          <span className="text-xs font-mono text-[var(--w-text-muted)]">#{d.number}</span>
                        </div>
                        <span className="text-xs text-[var(--w-text-secondary)] flex items-center gap-1">
                          {d.team} <ArrowRight size={12} />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.teams.length > 0 && (
                <div className="p-3">
                  <div className="px-2 pb-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-text-muted)]">
                    Constructors
                  </div>
                  <div className="space-y-1">
                    {searchResults.teams.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => navigateTo(`/teams/${t.id}`)}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/[0.06] text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                          <span className="text-sm font-medium text-white">{t.name}</span>
                        </div>
                        <span className="text-xs font-mono text-[var(--w-text-muted)] flex items-center gap-1">
                          {t.chassis} <ArrowRight size={12} />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.circuits.length > 0 && (
                <div className="p-3">
                  <div className="px-2 pb-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-text-muted)]">
                    Circuits
                  </div>
                  <div className="space-y-1">
                    {searchResults.circuits.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => navigateTo(`/circuits/${c.id}`)}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/[0.06] text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span>{c.flagEmoji}</span>
                          <span className="text-sm font-medium text-white">{c.name}</span>
                        </div>
                        <span className="text-xs text-[var(--w-text-muted)] flex items-center gap-1">
                          {c.city} <ArrowRight size={12} />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.races.length > 0 && (
                <div className="p-3">
                  <div className="px-2 pb-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-text-muted)]">
                    Grand Prix
                  </div>
                  <div className="space-y-1">
                    {searchResults.races.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => navigateTo(`/races/${r.id}`)}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/[0.06] text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span>{r.flagEmoji}</span>
                          <span className="text-sm font-medium text-white">{r.name}</span>
                        </div>
                        <span className="text-xs font-mono text-[var(--w-text-muted)] flex items-center gap-1">
                          R{r.round} <ArrowRight size={12} />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.drivers.length === 0 &&
                searchResults.teams.length === 0 &&
                searchResults.circuits.length === 0 &&
                searchResults.races.length === 0 && (
                  <div className="p-8 text-center text-sm text-[var(--w-text-muted)]">
                    No matching drivers, constructors, or circuits for &ldquo;{query}&rdquo;.
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
