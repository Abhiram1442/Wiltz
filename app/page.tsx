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
  Clock,
  MapPin,
  Flag,
  ChevronRight,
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
    <div className="min-h-screen text-[var(--w-text)] bg-[var(--w-bg)] pb-24">
      <F1OpeningAnimation />

      {/* Hero */}
      <section className="relative min-h-[680px] bg-[#050607] overflow-hidden border-b border-[var(--w-border)] flex items-center">
        <VideoHero />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-8 py-16 pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div className="flex flex-col gap-4 pointer-events-auto">
              <div className="bg-[#050607]/85 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-[var(--w-border)]">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-4 w-[3px] rounded-sm bg-[var(--w-red)]" />
                  <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">
                    2026 FIA World Championship
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-medium tracking-tight text-white leading-[1.05]">
                  The New<br />
                  <span className="text-[var(--w-red)]">Era</span> of F1
                </h1>

                <p className="text-sm sm:text-[15px] text-[var(--w-text-secondary)] max-w-md leading-relaxed mt-4">
                  {DATA_META.roundsCompleted} of {DATA_META.totalRounds} races complete. Antonelli leads with {top3[0]?.points} points.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-6">
                  <Link
                    href="/live"
                    className="inline-flex items-center gap-2 bg-[var(--w-red)] text-white px-5 py-3 rounded-lg font-mono text-[12px] font-medium transition-colors duration-150 hover:bg-[#c80500]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    Race control
                  </Link>

                  <Link
                    href="/standings"
                    className="inline-flex items-center gap-2 bg-[var(--w-raised)] text-white border border-[var(--w-border)] px-5 py-3 rounded-lg font-mono text-[12px] font-medium transition-colors duration-150 hover:bg-[#1e2130]"
                  >
                    Standings
                  </Link>
                </div>
              </div>
            </div>

            {latestCompleted && (
              <div className="pointer-events-auto">
                <Link
                  href={`/races/${latestCompleted.id}`}
                  className="block bg-[#050607]/85 backdrop-blur-xl p-5 rounded-2xl border border-[var(--w-border)] transition-colors duration-150 hover:border-[rgba(238,240,245,0.12)] group"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Flag size={14} className="text-[var(--w-text-muted)]" />
                    <span className="font-mono text-[12px] text-[var(--w-text-muted)]">
                      Latest result — Round {latestCompleted.round}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[13px] text-[var(--w-text-muted)] mb-1">{latestCompleted.flagEmoji} {latestCompleted.country}</div>
                      <div className="text-lg font-medium text-white">{latestCompleted.name}</div>
                      {latestCompleted.winner && (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <Trophy size={14} className="text-[#ffd700]" />
                          <span className="text-sm font-medium text-white">{latestCompleted.winner}</span>
                        </div>
                      )}
                    </div>
                    <ChevronRight size={16} className="text-[var(--w-text-muted)]" />
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Championship */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 border-b border-[var(--w-border)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-4 w-[3px] rounded-sm bg-[var(--w-red)]" />
              <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">
                Championship battle
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-white">
              2026 Title Contenders
            </h2>
          </div>
          <Link
            href="/standings"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--w-text-muted)] hover:text-white transition-colors duration-150"
          >
            Full standings
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Top 3 drivers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[top3[1], top3[0], top3[2]].map((s) => {
            if (!s) return null;
            const driver = DRIVERS_2026[s.driverId];
            const team = TEAMS_2026[s.teamId];
            if (!driver) return null;
            const isLeader = s.position === 1;
            const teamColor = team?.color || '#e10600';

            return (
              <Link
                key={driver.id}
                href={`/drivers/${driver.id}`}
                className={`group relative rounded-xl bg-[var(--w-surface)] border overflow-hidden transition-colors duration-150 ${
                  isLeader
                    ? 'border-[var(--w-red)]/20 md:-mt-3 md:mb-3'
                    : 'border-[var(--w-border)] hover:border-[rgba(238,240,245,0.12)]'
                }`}
              >
                <div className="h-[2px] w-full" style={{ backgroundColor: teamColor }} />

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`flex items-center justify-center w-7 h-7 rounded-lg font-mono text-[12px] font-medium ${
                        isLeader
                          ? 'bg-[var(--w-red)]/10 text-[var(--w-red)] border border-[var(--w-red)]/20'
                          : 'bg-white/[0.04] text-[var(--w-text-muted)] border border-[var(--w-border)]'
                      }`}>
                        P{s.position}
                      </span>
                      <span className="text-base">{driver.flagEmoji}</span>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded text-[11px] font-mono font-medium"
                      style={{ backgroundColor: `${teamColor}12`, color: teamColor }}
                    >
                      {team?.shortName}
                    </span>
                  </div>

                  {/* Driver portrait — the moment */}
                  <div className="relative h-32 flex items-end justify-center overflow-hidden mb-3">
                    {driver.imageUrl ? (
                      <img
                        src={driver.imageUrl}
                        alt={driver.name}
                        className="h-32 w-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-full bg-white/[0.04] flex items-center justify-center text-xl font-medium text-white/20">
                        {driver.abbreviation}
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[15px] font-medium text-white leading-tight">
                      {driver.name}
                    </h3>
                    <div className="text-right">
                      <span className="font-mono text-[15px] font-medium tabular-nums text-white">{s.points}</span>
                      <span className="text-[11px] text-[var(--w-text-muted)] ml-1">pts</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <PointsBar points={s.points} maxPoints={leaderMaxPoints} color={teamColor} />
                  </div>

                  <div className="flex items-center justify-between mt-3 text-[12px] font-mono text-[var(--w-text-muted)] tabular-nums">
                    <span>{s.wins} wins</span>
                    <span>{s.podiums} podiums</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Top 3 constructors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {top3Constructors.map((cs) => {
            const team = TEAMS_2026[cs.teamId];
            if (!team) return null;
            return (
              <Link
                key={team.id}
                href={`/teams/${team.id}`}
                className="group flex items-center gap-4 p-4 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl transition-colors duration-150 hover:bg-[var(--w-raised)]"
              >
                <div className="w-[3px] h-8 rounded-full" style={{ backgroundColor: team.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] text-[var(--w-text-muted)] tabular-nums">P{cs.position}</span>
                    <span className="font-medium text-sm text-white">{team.name}</span>
                  </div>
                  <span className="text-[12px] text-[var(--w-text-muted)]">{cs.wins} wins · {cs.podiums} podiums</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-medium tabular-nums text-white">{cs.points}</span>
                  <span className="text-[11px] text-[var(--w-text-muted)] ml-1">pts</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Next race */}
      {nextUpcoming && (
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 border-b border-[var(--w-border)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-4 w-[3px] rounded-sm bg-[var(--w-red)]" />
                <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">Next race</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium text-white">Race Countdown</h2>
            </div>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--w-text-muted)] hover:text-white transition-colors duration-150"
            >
              Full calendar
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="rounded-xl border border-[var(--w-border)] bg-[var(--w-surface)]">
            <div className="p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-[12px] font-medium text-[var(--w-red)] bg-[var(--w-red)]/8 px-2.5 py-1 rounded-lg border border-[var(--w-red)]/15">
                      R{String(nextUpcoming.round).padStart(2, '0')}
                    </span>
                    <span className="text-2xl">{nextUpcoming.flagEmoji}</span>
                    <span className="text-[13px] font-mono text-[var(--w-text-muted)]">
                      {nextUpcoming.country}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-medium text-white leading-tight mb-2">
                    {nextUpcoming.name}
                  </h3>

                  {nextCircuit && (
                    <div className="flex items-center gap-1.5 text-[14px] text-[var(--w-text-secondary)] mb-5">
                      <MapPin size={14} className="text-[var(--w-text-muted)]" />
                      <span>{nextCircuit.name}, {nextCircuit.city}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-[12px] font-mono text-[var(--w-text-muted)]">
                    <Calendar size={12} />
                    <span>
                      {new Date(nextUpcoming.startTime)
                        .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  {nextCircuit && (
                    <div className="grid grid-cols-3 gap-2 mt-5">
                      {[
                        { label: 'Length', value: `${nextCircuit.trackLength} km` },
                        { label: 'Laps', value: String(nextCircuit.laps) },
                        { label: 'Turns', value: String(nextCircuit.turns || '—') },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-[var(--w-raised)] rounded-lg p-3 border border-[var(--w-border)]">
                          <div className="text-[11px] text-[var(--w-text-muted)]">{label}</div>
                          <div className="font-mono text-sm font-medium text-white mt-0.5 tabular-nums">{value}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center lg:items-end gap-4">
                  <span className="text-[12px] font-mono text-[var(--w-text-muted)]">
                    Lights out in
                  </span>
                  <CountdownTimer targetDate={nextUpcoming.startTime} />
                  <Link
                    href={`/races/${nextUpcoming.id}`}
                    className="mt-2 inline-flex items-center gap-2 bg-[var(--w-red)] text-white px-5 py-3 rounded-lg font-mono text-[12px] font-medium transition-colors duration-150 hover:bg-[#c80500]"
                  >
                    <Flag size={14} />
                    Race hub
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quick links */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 border-b border-[var(--w-border)]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { href: '/drivers', label: 'Drivers', desc: `${Object.keys(DRIVERS_2026).length} competitors` },
            { href: '/teams', label: 'Teams', desc: `${Object.keys(TEAMS_2026).length} constructors` },
            { href: '/circuits', label: 'Circuits', desc: `${Object.keys(CIRCUITS_2026).length} venues` },
            { href: '/results', label: 'Results', desc: `${completedCount} races complete` },
          ].map(({ href, label, desc }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-3 p-4 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl transition-colors duration-150 hover:bg-[var(--w-raised)]"
            >
              <div>
                <div className="font-medium text-sm text-white">{label}</div>
                <div className="text-[12px] text-[var(--w-text-muted)]">{desc}</div>
              </div>
              <ChevronRight size={14} className="ml-auto text-[var(--w-text-muted)]" />
            </Link>
          ))}
        </div>
      </section>

      {/* News */}
      {featured && (
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-4 w-[3px] rounded-sm bg-[var(--w-red)]" />
                <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">Latest</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium text-white">Headlines</h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--w-text-muted)] hover:text-white transition-colors duration-150"
            >
              All stories
              <ArrowRight size={12} />
            </Link>
          </div>

          <Link
            href="/news"
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-[var(--w-surface)] border border-[var(--w-border)] transition-colors duration-150 hover:border-[rgba(238,240,245,0.12)]"
          >
            <div className="lg:col-span-5 relative h-48 lg:h-auto overflow-hidden">
              <img
                src={featured.imageUrl}
                alt={featured.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-5 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-[var(--w-red)] text-white">
                    {featured.category}
                  </span>
                  <span className="text-[12px] text-[var(--w-text-muted)] font-mono flex items-center gap-1">
                    <Clock size={12} /> {featured.readTime}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-medium text-white leading-tight mb-2">
                  {featured.title}
                </h3>
                <p className="text-[13px] text-[var(--w-text-secondary)] leading-relaxed line-clamp-2">
                  {featured.summary}
                </p>
              </div>
              <div className="flex items-center gap-1.5 mt-4 text-[12px] text-[var(--w-text-muted)]">
                Read full story
                <ArrowRight size={12} />
              </div>
            </div>
          </Link>

          {/* More articles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {MOCK_NEWS_ARTICLES.filter((a) => a.id !== featured.id).slice(0, 3).map((article) => (
              <Link
                key={article.id}
                href="/news"
                className="group bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[rgba(238,240,245,0.12)]"
              >
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.06] text-[var(--w-text-secondary)]">
                      {article.category}
                    </span>
                    <span className="text-[11px] text-[var(--w-text-muted)] font-mono flex items-center gap-1">
                      <Clock size={10} /> {article.readTime}
                    </span>
                  </div>
                  <h4 className="text-[13px] font-medium text-white leading-tight line-clamp-2">
                    {article.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* History teaser */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 border-b border-[var(--w-border)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-4 w-[3px] rounded-sm bg-[var(--w-red)]" />
              <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">Heritage</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-white">
              History of Formula 1
            </h2>
          </div>
          <Link
            href="/history"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--w-text-muted)] hover:text-white transition-colors duration-150"
          >
            Full timeline
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute left-[15px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-[var(--w-border)]" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { era: '1950s', title: 'The Beginning', desc: 'The FIA World Championship is born at Silverstone. Alfa Romeo, Ferrari, and Maserati dominate the early years.', color: '#e10600' },
              { era: '1960s–70s', title: 'Golden Age', desc: 'The sport matures with legendary drivers like Jim Clark, Jackie Stewart, and Niki Lauda pushing the limits.', color: '#e10600' },
              { era: '1980s', title: 'Turbo Era', desc: 'Turbocharged engines transform F1 with over 1,000 bhp qualifying modes. Ground effect and aero wars redefine car design.', color: '#e10600' },
              { era: '1990s–2000s', title: 'Tech Revolution', desc: 'Senna, Prost, Schumacher. Active suspension, traction control, and the rise of electronics reshape competition.', color: '#e10600' },
              { era: '2010s', title: 'Hybrid Era', desc: 'The 1.6L V6 turbo-hybrid power units arrive. Mercedes dominance, Hamilton\'s records, and Verstappen\'s rise.', color: '#e10600' },
              { era: '2026', title: 'The New Era', desc: 'Active aerodynamics, new power units with enhanced electric power, and a focus on closer racing.', color: '#e10600' },
            ].map((item, idx) => (
              <div
                key={item.era}
                className={`relative flex items-start gap-4 p-4 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl transition-colors duration-150 hover:bg-[var(--w-raised)] ${
                  idx % 2 === 0 ? 'md:pr-10' : 'md:pl-10'
                }`}
              >
                <div className="w-[3px] self-stretch rounded-full bg-[var(--w-red)] shrink-0 opacity-40" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-mono text-[12px] font-medium text-[var(--w-red)]">
                      {item.era}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--w-text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/history"
            className="inline-flex items-center gap-2 bg-[var(--w-raised)] text-white border border-[var(--w-border)] px-6 py-3 rounded-lg font-mono text-[12px] font-medium transition-colors duration-150 hover:bg-[#1e2130]"
          >
            <BookOpen size={14} className="text-[var(--w-text-muted)]" />
            Explore full history
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* Data source */}
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center py-6 border-t border-[var(--w-border)]">
          <p className="text-[12px] text-[var(--w-text-muted)] font-mono">
            Data sourced from {DATA_META.source} · {DATA_META.roundsCompleted} of {DATA_META.totalRounds} rounds · Updated {DATA_META.lastUpdated}
          </p>
        </div>
      </div>
    </div>
  );
}
