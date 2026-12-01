'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Radio, Menu, X, Trophy, Calendar, Users, Shield, Compass,
  Newspaper, BarChart3, Flag, BookOpen,
} from 'lucide-react';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#07080a]/95 backdrop-blur-xl shadow-xl shadow-black/40' : 'bg-[#07080a]/80 backdrop-blur-md'
    } border-b border-white/[0.06]`}>
      {/* Racing stripe */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#e10600] to-transparent w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-white/30 w-1/4 animate-track-beam opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="WILTZ" width={36} height={36} className="rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ mixBlendMode: 'screen' }} />
            <div className="flex items-baseline gap-1.5">
              <span className="text-white font-black text-base tracking-tight uppercase">WILTZ</span>
              <span className="text-[9px] font-mono font-bold text-gray-500 tracking-widest uppercase hidden sm:inline">
                F1 &middot; 2026
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map(({ href, label, isLive }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`
                    relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200
                    ${active
                      ? 'text-white bg-white/[0.08]'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                    }
                    ${isLive && !active ? 'text-[#e10600]' : ''}
                  `}
                >
                  {isLive && (
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e10600] opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#e10600]" />
                    </span>
                  )}
                  <span>{label}</span>
                  {active && (
                    <div className="absolute -bottom-[9px] left-2 right-2 h-[2px] bg-[#e10600] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07080a]/98 backdrop-blur-2xl border-b border-white/[0.06] px-4 py-3 animate-slide-down">
          <div className="grid grid-cols-3 gap-1.5">
            {NAV_LINKS.map(({ href, label, isLive, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`
                    relative flex flex-col items-center gap-1 p-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-200
                    ${active
                      ? 'text-white bg-[#e10600]/15 border border-[#e10600]/30 shadow-[0_0_12px_rgba(225,6,0,0.15)]'
                      : 'text-gray-500 hover:text-white hover:bg-white/[0.06] border border-white/[0.04]'
                    }
                  `}
                >
                  <Icon size={16} className={active ? 'text-[#e10600]' : isLive ? 'text-[#e10600]' : 'text-gray-500'} />
                  <span>{label}</span>
                  {isLive && (
                    <span className="absolute top-1.5 right-1.5 flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e10600] opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#e10600]" />
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
