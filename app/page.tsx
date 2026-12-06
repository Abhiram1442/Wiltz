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
import { CircuitMotionHero } from '@/components/hero/CircuitMotionHero';
import { CountdownTimer } from '@/components/layout/CountdownTimer';
import { PointsBar } from '@/components/layout/PointsBar';
import {
  Trophy,
  Calendar,
  ArrowRight,
  ArrowUpRight,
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
  const leaderDriver = top3[0] ? DRIVERS_2026[top3[0].driverId] : null;

  const featured = MOCK_NEWS_ARTICLES?.find((a) => a.featured) || MOCK_NEWS_ARTICLES?.[0];
  const secondaryArticles = MOCK_NEWS_ARTICLES.filter((a) => a.id !== featured?.id).slice(0, 3);
  const completedCount = CALENDAR_2026.filter((r) => r.status === 'COMPLETED').length;

  return (
    <div className="min-h-screen text-[var(--w-text)] pb-20">
      {/* Frame 1 Full-Bleed Motion Circuit Hero */}
      <section className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] border-b border-[var(--w-border)] flex flex-col justify-between overflow-hidden">
        <CircuitMotionHero />

        {/* Left Editorial Hero Copy */}
        <div className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-14 sm:pt-20 pb-8 relative z-10 flex-1 flex flex-col justify-center">
          <div className="max-w-xl">
            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#e13626] mb-4">
              {DATA_META.season} FIA World Championship
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-[88px] font-extrabold uppercase tracking-tight text-[#e8e6e6] leading-[0.88]">
              The New
              <br />
              Era Of F1.
            </h1>

            <p className="text-sm sm:text-base text-[#cbd2da] max-w-md leading-relaxed mt-5">
              {DATA_META.roundsCompleted} of {DATA_META.totalRounds} races complete.
              <br />
              {leaderDriver?.name.split(' ').pop() || 'Antonelli'} leads the charge with {top3[0]?.points} points.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-8">
              <Link
                href="/drivers"
                className="inline-flex items-center gap-2 bg-[#f0442c] hover:bg-[#e10600] text-white px-6 py-3.5 rounded-lg text-xs font-semibold tracking-wide transition-colors shadow-[0_12px_28px_-6px_rgba(225,6,0,0.6)]"
              >
                <span>Explore the championship</span>
                <ArrowUpRight size={14} />
              </Link>

              <Link
                href="/standings"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#c83a2d] hover:text-[#ff4b3e] transition-colors"
              >
                <span>View standings</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Frosted Telemetry Stats Strip */}
        <div className="max-w-7xl w-full mx-auto px-4 md:px-8 pb-6 relative z-10">
          <div className="rounded-xl bg-[#0b0405]/82 backdrop-blur-xl border border-white/[0.08] px-5 sm:px-7 py-4 grid grid-cols-2 lg:grid-cols-12 items-center gap-4">
            <div className="lg:col-span-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7c747a] font-semibold">
                The Season So Far
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mt-1 tabular-nums">
                {DATA_META.roundsCompleted} / {DATA_META.totalRounds} rounds complete
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/[0.08] lg:pl-6">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7c747a] font-semibold">
                Latest Result / Round {latestCompleted?.round || DATA_META.roundsCompleted}
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mt-1 truncate">
                {latestCompleted?.name || 'Qatar Grand Prix'}
              </div>
            </div>

            <div className="lg:col-span-3 lg:border-l lg:border-white/[0.08] lg:pl-6">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7c747a] font-semibold">
                Race Winner
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mt-1 truncate">
                {latestCompleted?.winner || 'Andrea Kimi Antonelli'}
              </div>
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <Link
                href={latestCompleted ? `/races/${latestCompleted.id}` : '/results'}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c83a2d] hover:text-[#ff4b3e] transition-colors"
              >
                <span>Race results</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Headlines Cover Spread */}
      {featured && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-[var(--w-border)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="section-header">Editorial &amp; Paddock Dispatch</div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                Top Headlines
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[#ff3b35] transition-colors"
            >
              All stories &amp; videos
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Story */}
            <Link
              href="/news"
              className="lg:col-span-7 group bg-[var(--w-surface)] backdrop-blur-md border border-[var(--w-border)] rounded-2xl overflow-hidden hover:border-[var(--w-border-strong)] transition-all flex flex-col"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--w-red)] text-white">
                  {featured.category}
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--w-text-muted)] mb-2">
                    <Clock size={12} />
                    <span>{featured.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white leading-tight group-hover:text-[#ff3b35] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed mt-3 line-clamp-2">
                    {featured.summary}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 mt-5 pt-4 border-t border-[var(--w-border)] text-xs font-mono font-semibold text-white">
                  Read dispatch <ArrowRight size={13} className="text-[var(--w-red)]" />
                </div>
              </div>
            </Link>

            {/* Right Story Column */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[var(--w-border)] bg-[var(--w-surface)] backdrop-blur-md border border-[var(--w-border)] rounded-2xl overflow-hidden">
              {secondaryArticles.map((article) => (
                <Link
                  key={article.id}
                  href="/news"
                  className="group p-5 flex gap-4 items-center hover:bg-white/[0.04] transition-colors flex-1"
                >
                  <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 bg-[#140608]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#ff3b35]">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--w-text-muted)]">&middot; {article.readTime}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#ff3b35] transition-colors">
                      {article.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Championship Battle */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-[var(--w-border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="section-header">Championship Standings</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              2026 Title Contenders
            </h2>
          </div>
          <Link
            href="/standings"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[#ff3b35] transition-colors"
          >
            Full standings table
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Top 3 drivers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6 items-end">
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
                className={`group relative rounded-2xl bg-[var(--w-surface)] backdrop-blur-md border overflow-hidden transition-all duration-150 ${
                  isLeader
                    ? 'border-[var(--w-red)]/50 shadow-[0_18px_42px_-16px_rgba(225,6,0,0.35)] md:-mt-3'
                    : 'border-[var(--w-border)] hover:border-[var(--w-border-strong)]'
                }`}
              >
                <div className="h-[3px] w-full" style={{ backgroundColor: teamColor }} />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex items-center justify-center px-2.5 h-7 rounded-md font-mono text-xs font-bold ${
                          isLeader
                            ? 'bg-[var(--w-red)] text-white'
                            : 'bg-[var(--w-raised)] text-white border border-[var(--w-border)]'
                        }`}
                      >
                        P{s.position}
                      </span>
                      <span className="text-lg">{driver.flagEmoji}</span>
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold border"
                      style={{ backgroundColor: `${teamColor}18`, borderColor: `${teamColor}45`, color: teamColor }}
                    >
                      {team?.shortName}
                    </span>
                  </div>

                  {/* Driver portrait on crimson-black studio stage */}
                  <div className="relative h-36 flex items-end justify-center overflow-hidden rounded-xl editorial-portrait-stage mb-4 border border-[var(--w-border)]">
                    {driver.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={driver.imageUrl}
                        alt={driver.name}
                        className="h-36 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.8)]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-full bg-[var(--w-raised)] flex items-center justify-center text-xl font-bold text-[var(--w-text-muted)]">
                        {driver.abbreviation}
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#ff3b35] transition-colors">
                      {driver.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-lg font-bold tabular-nums text-white">{s.points}</span>
                      <span className="text-[11px] font-mono text-[var(--w-text-muted)] ml-1">pts</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <PointsBar points={s.points} maxPoints={leaderMaxPoints} color={teamColor} />
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--w-border)] text-xs font-mono text-[var(--w-text-secondary)] tabular-nums">
                    <span>{s.wins} wins</span>
                    <span>{s.podiums} podiums</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Top 3 constructors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {top3Constructors.map((cs) => {
            const team = TEAMS_2026[cs.teamId];
            if (!team) return null;
            return (
              <Link
                key={team.id}
                href={`/teams/${team.id}`}
                className="group flex items-center gap-4 p-4 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl transition-all hover:border-[var(--w-border-strong)] hover:bg-[var(--w-raised)]"
              >
                <div className="w-1 h-9 rounded-full shrink-0" style={{ backgroundColor: team.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--w-text-muted)] tabular-nums">
                      P{cs.position}
                    </span>
                    <span className="font-semibold text-sm text-white truncate group-hover:text-[#ff3b35] transition-colors">
                      {team.name}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--w-text-secondary)]">
                    {cs.wins} wins &middot; {cs.podiums} podiums
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-bold tabular-nums text-white">{cs.points}</span>
                  <span className="text-[11px] font-mono text-[var(--w-text-muted)] ml-1">pts</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Next Race Dossier */}
      {nextUpcoming && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-b border-[var(--w-border)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="section-header">Next On The Calendar</div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                Grand Prix Countdown
              </h2>
            </div>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[#ff3b35] transition-colors"
            >
              Full 2026 schedule
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--w-border)] bg-[var(--w-surface)] backdrop-blur-md p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs font-bold text-white bg-[var(--w-red)] px-2.5 py-1 rounded">
                    ROUND {String(nextUpcoming.round).padStart(2, '0')}
                  </span>
                  <span className="text-2xl">{nextUpcoming.flagEmoji}</span>
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--w-text-secondary)]">
                    {nextUpcoming.country}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none mb-2">
                  {nextUpcoming.name}
                </h3>

                {nextCircuit && (
                  <div className="flex items-center gap-1.5 text-sm text-[var(--w-text-secondary)] mb-4">
                    <MapPin size={14} className="text-[var(--w-red)]" />
                    <span>{nextCircuit.name}, {nextCircuit.city}</span>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs font-mono text-[var(--w-text-muted)]">
                  <Calendar size={13} />
                  <span>
                    {new Date(nextUpcoming.startTime).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                {nextCircuit && (
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    {[
                      { label: 'Track Length', value: `${nextCircuit.trackLength} km` },
                      { label: 'Race Laps', value: String(nextCircuit.laps) },
                      { label: 'Corners', value: String(nextCircuit.turns || '—') },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-[var(--w-raised)] rounded-xl p-3 border border-[var(--w-border)]">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--w-text-muted)]">{label}</div>
                        <div className="font-mono text-base font-bold text-white mt-0.5 tabular-nums">{value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col items-start lg:items-end gap-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--w-text-muted)]">
                  Lights out in
                </span>
                <CountdownTimer targetDate={nextUpcoming.startTime} />
                <Link
                  href={`/races/${nextUpcoming.id}`}
                  className="mt-2 inline-flex items-center gap-2 bg-[var(--w-red)] text-white px-6 py-3 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--w-red-hover)]"
                >
                  <Flag size={14} />
                  Open Race Hub
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Paddock Directory */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-b border-[var(--w-border)]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { href: '/drivers', label: 'Drivers', desc: `${Object.keys(DRIVERS_2026).length} active competitors` },
            { href: '/teams', label: 'Constructors', desc: `${Object.keys(TEAMS_2026).length} 2026 teams` },
            { href: '/circuits', label: 'Circuits', desc: `${Object.keys(CIRCUITS_2026).length} venues` },
            { href: '/results', label: 'Results', desc: `${completedCount} races scored` },
          ].map(({ href, label, desc }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-3 p-5 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl transition-all hover:border-[var(--w-border-strong)] hover:bg-[var(--w-raised)]"
            >
              <div>
                <div className="font-display text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#ff3b35] transition-colors">
                  {label}
                </div>
                <div className="text-xs text-[var(--w-text-secondary)] mt-0.5">{desc}</div>
              </div>
              <ChevronRight size={16} className="ml-auto text-[var(--w-text-muted)] group-hover:text-[#ff3b35] group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Heritage Timeline Teaser */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="section-header">Archive &amp; Heritage</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              History of Formula 1
            </h2>
          </div>
          <Link
            href="/history"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[#ff3b35] transition-colors"
          >
            Explore full archive
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { era: '1950s', title: 'The Beginning', desc: 'The FIA World Championship is born at Silverstone. Alfa Romeo, Ferrari, and Maserati lead the charge.' },
            { era: '1960s–70s', title: 'Golden Age', desc: 'Clark, Stewart, and Lauda push rear-engine chassis and ground-effect aerodynamics into uncharted territory.' },
            { era: '1980s', title: 'Turbo Era', desc: '1,000+ bhp qualifying engines, carbon monocoques, and the iconic Senna vs. Prost duels.' },
            { era: '1990s–2000s', title: 'Tech Revolution', desc: 'High-revving V10s, telemetry breakthroughs, and Schumacher rewriting the Ferrari record book.' },
            { era: '2010s', title: 'Hybrid Era', desc: 'Turbo-hybrid efficiency above 50%, Mercedes dominance, Hamilton’s milestones, and Verstappen’s rise.' },
            { era: '2026', title: 'The New Era', desc: 'Active aerodynamics, 50/50 electric-ICE power units, sustainable fuel, and closer wheel-to-wheel battles.' },
          ].map((item) => (
            <div
              key={item.era}
              className="p-5 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono text-xs font-bold text-[#ff3b35] bg-[var(--w-red)]/15 px-2 py-0.5 rounded border border-[var(--w-red)]/30">
                  {item.era}
                </span>
                <span className="font-display text-lg font-bold uppercase text-white">
                  {item.title}
                </span>
              </div>
              <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/history"
            className="inline-flex items-center gap-2 bg-[var(--w-surface)] text-white border border-[var(--w-border-strong)] px-6 py-3 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--w-raised)]"
          >
            <BookOpen size={14} className="text-[var(--w-red)]" />
            Read Complete F1 Archive
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </div>
  );
}
