'use client';

import Link from 'next/link';
import {
  CALENDAR_2026,
  DRIVER_STANDINGS_2026,
  CONSTRUCTOR_STANDINGS_2026,
  DRIVERS_2026,
  TEAMS_2026,
  CIRCUITS_2026,
  DATA_META,
} from '@/lib/f1-2026-data';
import { MOCK_NEWS_ARTICLES } from '@/lib/mock-news';
import { F1OpeningAnimation } from '@/components/hero/F1OpeningAnimation';
import { VideoHero } from '@/components/hero/VideoHero';
import { CountdownTimer } from '@/components/layout/CountdownTimer';
import { PointsBar } from '@/components/layout/PointsBar';
import {
  Radio,
  Trophy,
  Calendar,
  ArrowRight,
  Shield,
  Clock,
  MapPin,
  Flag,
  Newspaper,
  ChevronRight,
  Users,
  Zap,
  BookOpen,
} from 'lucide-react';

export default function HomePage() {
  const nextUpcoming = CALENDAR_2026.find((r) => r.status === 'UPCOMING');
  const latestCompleted = [...CALENDAR_2026].reverse().find((r) => r.status === 'COMPLETED');
  const nextCircuit = nextUpcoming ? CIRCUITS_2026[nextUpcoming.circuitId] : null;

  const top3 = DRIVER_STANDINGS_2026.slice(0, 3);
  const top3Constructors = CONSTRUCTOR_STANDINGS_2026.slice(0, 3);
  const leaderMaxPoints = top3[0]?.points || 1;

  const featured = MOCK_NEWS_ARTICLES?.find((a) => a.featured) || MOCK_NEWS_ARTICLES?.[0];
  const completedCount = CALENDAR_2026.filter(r => r.status === 'COMPLETED').length;

  return (
    <div className="min-h-screen text-[#F4F6F8] bg-[#07080a] pb-24 selection:bg-[#E10600] selection:text-white">
      <F1OpeningAnimation />

      {/* ── HERO ── */}
      <section className="relative min-h-[680px] bg-[#050607] overflow-hidden border-b border-white/[0.06] flex items-center">
        <VideoHero />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-14 pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            {/* Left: editorial */}
            <div className="flex flex-col gap-4 pointer-events-auto">
              <div className="bg-[#050607]/85 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/[0.06]">
                <div className="flex items-center gap-2 mb-5">
                  <div className="h-5 w-[3px] rounded-full bg-[#E10600]" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-gray-400">
                    2026 FIA World Championship
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] animate-fade-up">
                  The New<br />
                  <span className="text-[#E10600]">Era</span> of F1
                </h1>

                <p className="text-sm sm:text-base text-gray-400 max-w-md leading-relaxed mt-4 animate-fade-up stagger-1">
                  {DATA_META.roundsCompleted} of {DATA_META.totalRounds} races complete. Antonelli leads the championship with {top3[0]?.points} points.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-5 animate-fade-up stagger-2">
                  <Link
                    href="/live"
                    className="inline-flex items-center justify-center gap-2 bg-[#E10600] text-white px-5 py-3 rounded-xl font-mono text-[11px] font-black uppercase tracking-wider transition-all duration-200 hover:bg-[#ff1801] hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(225,6,0,0.4)]"
                  >
                    <Radio size={14} className="animate-pulse" />
                    <span>Race Control</span>
                  </Link>

                  <Link
                    href="/standings"
                    className="inline-flex items-center justify-center gap-2 bg-white/[0.06] backdrop-blur text-white border border-white/[0.08] px-5 py-3 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-200 hover:bg-white/[0.1] hover:border-white/[0.15]"
                  >
                    <Trophy size={14} className="text-gray-400" />
                    <span>Standings</span>
                  </Link>

                  <Link
                    href="/calendar"
                    className="inline-flex items-center justify-center gap-2 bg-white/[0.06] backdrop-blur text-white border border-white/[0.08] px-5 py-3 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-200 hover:bg-white/[0.1] hover:border-white/[0.15]"
                  >
                    <Calendar size={14} className="text-gray-400" />
                    <span>Calendar</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: latest result card */}
            {latestCompleted && (
              <div className="pointer-events-auto animate-fade-up stagger-3">
                <Link
                  href={`/races/${latestCompleted.id}`}
                  className="block bg-[#050607]/85 backdrop-blur-xl p-5 rounded-2xl border border-white/[0.06] hover:border-[#E10600]/30 transition-all group"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Flag size={12} className="text-[#00d2be]" />
                    <span className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      Latest Result — Round {latestCompleted.round}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">{latestCompleted.flagEmoji} {latestCompleted.country}</div>
                      <div className="text-lg font-black text-white group-hover:text-[#E10600] transition-colors">{latestCompleted.name}</div>
                      {latestCompleted.winner && (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <Trophy size={12} className="text-[#ffd700]" />
                          <span className="text-sm font-bold text-white">{latestCompleted.winner}</span>
                        </div>
                      )}
                    </div>
                    <ChevronRight size={16} className="text-gray-600 group-hover:text-[#E10600] group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CHAMPIONSHIP BATTLE ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-white/[0.04]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-4 w-[3px] rounded-full bg-[#E10600]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E10600]">
                Championship Battle
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              2026 Title Contenders
            </h2>
          </div>
          <Link
            href="/standings"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
          >
            <span>Full Standings</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Top 3 drivers — podium layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[top3[1], top3[0], top3[2]].map((s, idx) => {
            if (!s) return null;
            const driver = DRIVERS_2026[s.driverId];
            const team = TEAMS_2026[s.teamId];
            if (!driver) return null;
            const isChampionshipLeader = s.position === 1;
            const teamColor = team?.color || '#e10600';

            return (
              <Link
                key={driver.id}
                href={`/drivers/${driver.id}`}
                className={`group relative rounded-2xl bg-[#0e1015] border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  isChampionshipLeader
                    ? 'border-[#E10600]/20 md:-mt-3 md:mb-3'
                    : 'border-white/[0.06] hover:border-white/[0.12]'
                }`}
              >
                <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${teamColor}, ${teamColor}44 70%, transparent)` }} />

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`flex items-center justify-center w-7 h-7 rounded-lg font-black font-mono text-xs ${
                        isChampionshipLeader
                          ? 'bg-[#E10600]/15 text-[#E10600] border border-[#E10600]/30'
                          : 'bg-white/[0.05] text-gray-400 border border-white/[0.08]'
                      }`}>
                        P{s.position}
                      </span>
                      <span className="text-base">{driver.flagEmoji}</span>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider"
                      style={{
                        backgroundColor: `${teamColor}12`,
                        color: teamColor,
                      }}
                    >
                      {team?.shortName}
                    </span>
                  </div>

                  {/* Driver portrait */}
                  <div className="relative h-32 flex items-end justify-center overflow-hidden mb-3">
                    {driver.imageUrl ? (
                      <img
                        src={driver.imageUrl}
                        alt={driver.name}
                        className="h-32 w-auto object-contain transform group-hover:scale-105 transition-all duration-500 drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-full bg-white/[0.04] flex items-center justify-center text-xl font-black text-white/20">
                        {driver.abbreviation}
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between">
                    <h3 className="text-base font-black text-white group-hover:text-[#E10600] transition-colors leading-tight">
                      {driver.name}
                    </h3>
                    <div className="text-right">
                      <span className="font-mono text-base font-black text-[#00d2be]">{s.points}</span>
                      <span className="text-[9px] text-gray-500 ml-0.5">PTS</span>
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <PointsBar points={s.points} maxPoints={leaderMaxPoints} color={teamColor} />
                  </div>

                  <div className="flex items-center justify-between mt-2.5 text-[10px] font-mono text-gray-500">
                    <span>{s.wins} Wins</span>
                    <span>{s.podiums} Podiums</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Top 3 Constructors Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {top3Constructors.map((cs) => {
            const team = TEAMS_2026[cs.teamId];
            if (!team) return null;
            return (
              <Link
                key={team.id}
                href={`/teams/${team.id}`}
                className="group relative overflow-hidden p-4 bg-[#0e1015] border border-white/[0.06] rounded-xl hover:border-white/[0.12] transition-all"
              >
                <div className="flex items-center gap-2 relative z-10">
                  <div className="w-1 h-8 rounded-full" style={{ backgroundColor: team.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black text-gray-500">P{cs.position}</span>
                      <span className="font-bold text-sm text-white group-hover:text-[#E10600] transition-colors truncate">{team.name}</span>
                    </div>
                    <span className="text-[10px] text-gray-500">{cs.wins} Wins &middot; {cs.podiums} Podiums</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-lg font-black text-[#00d2be]">{cs.points}</span>
                    <span className="text-[9px] text-gray-500 ml-0.5">PTS</span>
                  </div>
                </div>
                {team.carImageUrl && (
                  <div className="absolute -right-4 -bottom-2 h-16 opacity-[0.12] group-hover:opacity-25 transition-opacity duration-500 pointer-events-none">
                    <img src={team.carImageUrl} alt="" className="h-full w-auto object-contain" />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── NEXT RACE COUNTDOWN ── */}
      {nextUpcoming && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-white/[0.04]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-4 w-[3px] rounded-full bg-[#E10600]" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E10600]">Next Race</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Race Countdown</h2>
            </div>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
            >
              <span>Full Calendar</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0e1015]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#E10600]/[0.04] via-transparent to-transparent pointer-events-none" />

            <div className="relative p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs font-black text-[#E10600] bg-[#E10600]/10 px-2.5 py-1 rounded-lg border border-[#E10600]/20">
                      R{String(nextUpcoming.round).padStart(2, '0')}
                    </span>
                    <span className="text-2xl">{nextUpcoming.flagEmoji}</span>
                    <span className="text-xs font-mono text-gray-400 font-bold uppercase">
                      {nextUpcoming.country}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-2">
                    {nextUpcoming.name}
                  </h3>

                  {nextCircuit && (
                    <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-5">
                      <MapPin size={13} className="text-[#00d2be]" />
                      <span>{nextCircuit.name}, {nextCircuit.city}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                    <Calendar size={12} />
                    <span>
                      {new Date(nextUpcoming.startTime)
                        .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
                        .toUpperCase()}
                    </span>
                  </div>

                  {nextCircuit && (
                    <div className="grid grid-cols-3 gap-2 mt-5">
                      {[
                        { label: 'Length', value: `${nextCircuit.trackLength} km` },
                        { label: 'Laps', value: String(nextCircuit.laps) },
                        { label: 'Turns', value: String(nextCircuit.turns || '—') },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-black/30 rounded-lg p-2.5 border border-white/[0.04]">
                          <div className="text-[9px] text-gray-500 font-bold uppercase">{label}</div>
                          <div className="font-mono text-sm font-black text-white mt-0.5">{value}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center lg:items-end gap-3">
                  <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                    Lights Out In
                  </span>
                  <CountdownTimer targetDate={nextUpcoming.startTime} />
                  <Link
                    href={`/races/${nextUpcoming.id}`}
                    className="mt-3 inline-flex items-center gap-2 bg-[#E10600] text-white px-5 py-2.5 rounded-xl font-mono text-[11px] font-black uppercase tracking-wider hover:bg-[#ff1801] transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(225,6,0,0.3)]"
                  >
                    <Flag size={13} />
                    <span>Race Hub</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── QUICK LINKS ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-white/[0.04]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { href: '/drivers', icon: Users, label: 'Drivers', desc: `${Object.keys(DRIVERS_2026).length} competitors`, color: '#E10600' },
            { href: '/teams', icon: Shield, label: 'Teams', desc: `${Object.keys(TEAMS_2026).length} constructors`, color: '#00d2be' },
            { href: '/circuits', icon: Zap, label: 'Circuits', desc: `${Object.keys(CIRCUITS_2026).length} venues`, color: '#FF8000' },
            { href: '/results', icon: Flag, label: 'Results', desc: `${completedCount} races complete`, color: '#ffd700' },
          ].map(({ href, icon: Icon, label, desc, color }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-3 p-4 bg-[#0e1015] border border-white/[0.06] rounded-xl transition-all hover:-translate-y-0.5 border-l-2 border-l-transparent hover:border-l-current"
              style={{ '--tw-border-opacity': 1, color: 'inherit' } as React.CSSProperties}
              onMouseEnter={(e) => { e.currentTarget.style.borderLeftColor = color; e.currentTarget.style.boxShadow = `0 8px 24px -8px ${color}25`; e.currentTarget.style.borderColor = `${color}30`; e.currentTarget.style.borderLeftColor = color; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderLeftColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderLeftColor = 'transparent'; }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${color}12` }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <div>
                <div className="font-bold text-sm text-white group-hover:text-[#E10600] transition-colors">{label}</div>
                <div className="text-[10px] text-gray-500">{desc}</div>
              </div>
              <ChevronRight size={14} className="ml-auto text-gray-600 group-hover:text-[#E10600] group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── NEWS TEASER ── */}
      {featured && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-4 w-[3px] rounded-full bg-[#E10600]" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E10600]">Latest</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Paddock Headlines</h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
            >
              <span>All Stories</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <Link
            href="/news"
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#0e1015] border border-white/[0.06] hover:border-white/[0.12] transition-all"
          >
            <div className="lg:col-span-5 relative h-48 lg:h-auto overflow-hidden">
              <img
                src={featured.imageUrl}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-7 p-5 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-[#E10600] text-white">
                    {featured.category}
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
                    <Clock size={11} /> {featured.readTime}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-white leading-tight group-hover:text-[#00d2be] transition-colors mb-2">
                  {featured.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                  {featured.summary}
                </p>
              </div>
              <div className="flex items-center gap-1.5 mt-4 text-xs font-bold text-gray-400 group-hover:text-[#E10600] transition-colors">
                <span>Read Full Story</span>
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* More Headlines Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
            {MOCK_NEWS_ARTICLES.filter((a) => a.id !== featured.id).slice(0, 3).map((article) => (
              <Link
                key={article.id}
                href="/news"
                className="group bg-[#0e1015] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.12] transition-all hover:-translate-y-0.5"
              >
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-white/[0.08] text-gray-300">
                      {article.category}
                    </span>
                    <span className="text-[9px] text-gray-500 font-mono flex items-center gap-1">
                      <Clock size={9} /> {article.readTime}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white leading-tight line-clamp-2 group-hover:text-[#00d2be] transition-colors">
                    {article.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── HISTORY OF F1 TEASER ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-white/[0.04]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-4 w-[3px] rounded-full bg-[#E10600]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E10600]">
                Heritage
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              History of Formula 1
            </h2>
          </div>
          <Link
            href="/history"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
          >
            <span>Full Timeline</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Era timeline */}
        <div className="relative">
          {/* Connecting line with glow */}
          <div className="absolute left-[15px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E10600]/40 via-white/10 to-[#00d2be]/40 animate-glow-pulse" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { era: '1950s', title: 'The Beginning', desc: 'The FIA World Championship is born at Silverstone. Alfa Romeo, Ferrari, and Maserati dominate the early years.', color: '#E10600' },
              { era: '1960s-70s', title: 'Golden Age', desc: 'The sport matures with legendary drivers like Jim Clark, Jackie Stewart, and Niki Lauda pushing the limits of speed.', color: '#FF8000' },
              { era: '1980s', title: 'Turbo Era', desc: 'Turbocharged engines transform F1 with over 1000bhp qualifying modes. Ground effect and aero wars redefine car design.', color: '#ffd700' },
              { era: '1990s-2000s', title: 'Tech Revolution', desc: 'Senna, Prost, Schumacher. Active suspension, traction control, and the rise of electronics reshape competition.', color: '#00d2be' },
              { era: '2010s', title: 'Hybrid Era', desc: 'The 1.6L V6 turbo-hybrid power units arrive. Mercedes dominance, Hamilton\'s record-breaking career, and Verstappen\'s rise.', color: '#27F4D2' },
              { era: '2026', title: 'The New Era', desc: 'Revolutionary regulations: active aero, new power units with enhanced electric power, and a focus on closer racing.', color: '#E10600' },
            ].map((item, idx) => (
              <div
                key={item.era}
                className={`relative flex items-start gap-4 p-4 bg-[#0e1015] border border-white/[0.06] rounded-xl hover:border-white/[0.12] transition-all duration-300 group overflow-hidden ${
                  idx % 2 === 0 ? 'md:pr-10' : 'md:pl-10'
                }`}
              >
                {/* Shimmer overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-transparent via-white/[0.03] to-transparent translate-x-[-100%] group-hover:translate-x-[100%]" style={{ transition: 'opacity 0.5s, transform 0.8s' }} />

                {/* Color accent bar on left edge */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: item.color }} />

                <div
                  className="w-[30px] h-[30px] rounded-full shrink-0 flex items-center justify-center border-2 relative z-10 group-hover:scale-110 transition-transform duration-300"
                  style={{ borderColor: item.color, backgroundColor: `${item.color}15` }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-mono text-xs font-black" style={{ color: item.color }}>
                      {item.era}
                    </span>
                    <span className="text-sm font-bold text-white group-hover:text-[#E10600] transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/history"
            className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur text-white border border-white/[0.08] px-6 py-3 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-200 hover:bg-white/[0.1] hover:border-white/[0.15]"
          >
            <BookOpen size={14} className="text-[#E10600]" />
            <span>Explore Full F1 History</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* ── DATA SOURCE FOOTER ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center py-6 border-t border-white/[0.04]">
          <p className="text-[10px] text-gray-600 font-mono">
            Data sourced from {DATA_META.source} &middot; {DATA_META.roundsCompleted} of {DATA_META.totalRounds} rounds completed &middot; Updated {DATA_META.lastUpdated}
          </p>
        </div>
      </div>
    </div>
  );
}
