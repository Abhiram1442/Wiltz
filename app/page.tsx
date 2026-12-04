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
import { VideoHero } from '@/components/hero/VideoHero';
import { CountdownTimer } from '@/components/layout/CountdownTimer';
import { PointsBar } from '@/components/layout/PointsBar';
import {
  Trophy,
  Calendar,
  ArrowRight,
  Clock,
  MapPin,
  Flag,
  ChevronRight,
  BookOpen,
  Radio,
} from 'lucide-react';

export default function HomePage() {
  const nextUpcoming = CALENDAR_2026.find((r) => r.status === 'UPCOMING');
  const latestCompleted = [...CALENDAR_2026].reverse().find((r) => r.status === 'COMPLETED');
  const nextCircuit = nextUpcoming ? CIRCUITS_2026[nextUpcoming.circuitId] : null;

  const top3 = DRIVER_STANDINGS_2026.slice(0, 3);
  const top3Constructors = CONSTRUCTOR_STANDINGS_2026.slice(0, 3);
  const leaderMaxPoints = top3[0]?.points || 1;
  const leaderDriver = top3[0] ? DRIVERS_2026[top3[0].driverId] : null;
  const leaderTeam = top3Constructors[0] ? TEAMS_2026[top3Constructors[0].teamId] : null;

  const featured = MOCK_NEWS_ARTICLES?.find((a) => a.featured) || MOCK_NEWS_ARTICLES?.[0];
  const secondaryArticles = MOCK_NEWS_ARTICLES.filter((a) => a.id !== featured?.id).slice(0, 3);
  const completedCount = CALENDAR_2026.filter((r) => r.status === 'COMPLETED').length;

  return (
    <div className="min-h-screen text-[var(--w-text)] bg-[var(--w-bg)] pb-20">
      {/* Editorial Issue Strip */}
      <div className="bg-[var(--w-raised)] border-b border-[var(--w-border)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--w-text-secondary)]">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-[var(--w-red)]">ISSUE NO. {DATA_META.roundsCompleted}</span>
            <span className="text-[var(--w-border-strong)]">|</span>
            <span>2026 FIA FORMULA ONE WORLD CHAMPIONSHIP</span>
          </div>
          <div>
            {DATA_META.roundsCompleted} OF {DATA_META.totalRounds} ROUNDS COMPLETE &middot; UPDATED {DATA_META.lastUpdated}
          </div>
        </div>
      </div>

      {/* Magazine Cover Hero */}
      <section className="bg-white border-b border-[var(--w-border)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Editorial Masthead Copy */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-[var(--w-bg)] border border-[var(--w-border)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--w-red)]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--w-text-secondary)]">
                    Championship Cover Story
                  </span>
                </div>

                <h1 className="font-display text-5xl sm:text-7xl xl:text-[84px] font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-[0.92]">
                  The New <span className="text-[var(--w-red)]">Era</span>
                  <br />
                  Of Formula 1
                </h1>

                <p className="text-base sm:text-lg text-[var(--w-text-secondary)] max-w-xl leading-relaxed mt-5">
                  Active aerodynamics, hybrid parity, and a generational title fight. {leaderDriver?.name || 'Antonelli'} commands the 2026 standings with {top3[0]?.points} points after {DATA_META.roundsCompleted} rounds.
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-8">
                  <Link
                    href="/live"
                    className="inline-flex items-center gap-2.5 bg-[var(--w-red)] text-white px-6 py-3.5 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--w-red-hover)] shadow-sm"
                  >
                    <Radio size={14} />
                    Enter Race Control
                  </Link>

                  <Link
                    href="/standings"
                    className="inline-flex items-center gap-2 bg-white text-[var(--w-text)] border border-[var(--w-border-strong)] px-6 py-3.5 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--w-bg)]"
                  >
                    Standings Table
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Ruled Editorial Summary Strip */}
              <div className="grid grid-cols-3 gap-4 pt-8 mt-10 border-t border-[var(--w-border)]">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--w-text-muted)]">
                    Drivers Leader
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold uppercase text-[var(--w-text)] mt-0.5 truncate">
                    {leaderDriver?.name.split(' ').pop() || 'Antonelli'}
                  </div>
                  <div className="text-xs font-mono text-[var(--w-red)] font-semibold">
                    {top3[0]?.points} PTS
                  </div>
                </div>

                <div className="border-l border-[var(--w-border)] pl-4">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--w-text-muted)]">
                    Constructors
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold uppercase text-[var(--w-text)] mt-0.5 truncate">
                    {leaderTeam?.shortName || 'Mercedes'}
                  </div>
                  <div className="text-xs font-mono text-[var(--w-text-secondary)] font-semibold">
                    {top3Constructors[0]?.points} PTS
                  </div>
                </div>

                <div className="border-l border-[var(--w-border)] pl-4">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--w-text-muted)]">
                    Next Circuit
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold uppercase text-[var(--w-text)] mt-0.5 truncate">
                    {nextUpcoming?.country || 'Qatar'}
                  </div>
                  <div className="text-xs font-mono text-[var(--w-text-secondary)]">
                    RD {String(nextUpcoming?.round || 22).padStart(2, '0')}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Framed Broadcast Showcase + Latest Result */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative flex-1 min-h-[320px] rounded-2xl overflow-hidden bg-[#0e1015] border border-[var(--w-border-strong)] shadow-[0_20px_50px_-20px_rgba(17,18,22,0.35)] flex flex-col justify-between p-6">
                <VideoHero />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold text-white uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--w-red)]" />
                    2026 Broadcast Feed
                  </span>
                  <Link
                    href="/live"
                    className="text-[11px] font-mono text-white/80 hover:text-white underline underline-offset-4"
                  >
                    Open Timing &rarr;
                  </Link>
                </div>

                {latestCompleted && (
                  <Link
                    href={`/races/${latestCompleted.id}`}
                    className="relative z-10 mt-auto block bg-black/75 backdrop-blur-xl p-4 sm:p-5 rounded-xl border border-white/15 hover:border-white/30 transition-colors group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70">
                        <Flag size={11} className="text-[var(--w-red)]" />
                        Latest Result &middot; Round {latestCompleted.round}
                      </span>
                      <ChevronRight size={14} className="text-white/60 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="text-xs text-white/75 mb-0.5">
                          {latestCompleted.flagEmoji} {latestCompleted.country}
                        </div>
                        <div className="font-display text-2xl font-bold uppercase text-white tracking-tight">
                          {latestCompleted.name}
                        </div>
                      </div>
                      {latestCompleted.winner && (
                        <div className="text-right shrink-0">
                          <div className="text-[10px] font-mono uppercase text-amber-300 flex items-center justify-end gap-1">
                            <Trophy size={11} /> Winner
                          </div>
                          <div className="text-sm font-semibold text-white">{latestCompleted.winner}</div>
                        </div>
                      )}
                    </div>
                  </Link>
                )}
              </div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
                Top Headlines
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[var(--w-red)] transition-colors"
            >
              All stories &amp; videos
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Story */}
            <Link
              href="/news"
              className="lg:col-span-7 group bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm hover:border-[var(--w-border-strong)] hover:shadow-md transition-all flex flex-col"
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
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--w-text)] leading-tight group-hover:text-[var(--w-red)] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed mt-3 line-clamp-2">
                    {featured.summary}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 mt-5 pt-4 border-t border-[var(--w-border)] text-xs font-mono font-semibold text-[var(--w-text)]">
                  Read dispatch <ArrowRight size={13} className="text-[var(--w-red)]" />
                </div>
              </div>
            </Link>

            {/* Right Story Column */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[var(--w-border)] bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
              {secondaryArticles.map((article) => (
                <Link
                  key={article.id}
                  href="/news"
                  className="group p-5 flex gap-4 items-center hover:bg-[var(--w-bg)]/60 transition-colors flex-1"
                >
                  <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 bg-[var(--w-raised)]">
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
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-red)]">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--w-text-muted)]">&middot; {article.readTime}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-[var(--w-text)] leading-snug line-clamp-2 group-hover:text-[var(--w-red)] transition-colors">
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
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
              2026 Title Contenders
            </h2>
          </div>
          <Link
            href="/standings"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[var(--w-red)] transition-colors"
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
                className={`group relative rounded-2xl bg-white border overflow-hidden transition-all duration-150 ${
                  isLeader
                    ? 'border-[var(--w-border-strong)] shadow-[0_14px_34px_-16px_rgba(17,18,22,0.18)] md:-mt-3'
                    : 'border-[var(--w-border)] shadow-sm hover:border-[var(--w-border-strong)]'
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
                            : 'bg-[var(--w-raised)] text-[var(--w-text)] border border-[var(--w-border)]'
                        }`}
                      >
                        P{s.position}
                      </span>
                      <span className="text-lg">{driver.flagEmoji}</span>
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-[var(--w-bg)] border border-[var(--w-border)] text-[var(--w-text)]"
                    >
                      {team?.shortName}
                    </span>
                  </div>

                  {/* Driver portrait on light studio stage */}
                  <div className="relative h-36 flex items-end justify-center overflow-hidden rounded-xl editorial-portrait-stage mb-4">
                    {driver.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={driver.imageUrl}
                        alt={driver.name}
                        className="h-36 w-auto object-contain drop-shadow-[0_10px_14px_rgba(17,18,22,0.18)]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-full bg-[var(--w-raised)] flex items-center justify-center text-xl font-bold text-[var(--w-text-muted)]">
                        {driver.abbreviation}
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--w-text)] group-hover:text-[var(--w-red)] transition-colors">
                      {driver.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-lg font-bold tabular-nums text-[var(--w-text)]">{s.points}</span>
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
                className="group flex items-center gap-4 p-4 bg-white border border-[var(--w-border)] rounded-xl transition-all hover:border-[var(--w-border-strong)] hover:shadow-sm"
              >
                <div className="w-1 h-9 rounded-full shrink-0" style={{ backgroundColor: team.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--w-text-muted)] tabular-nums">
                      P{cs.position}
                    </span>
                    <span className="font-semibold text-sm text-[var(--w-text)] truncate group-hover:text-[var(--w-red)] transition-colors">
                      {team.name}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--w-text-secondary)]">
                    {cs.wins} wins &middot; {cs.podiums} podiums
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-bold tabular-nums text-[var(--w-text)]">{cs.points}</span>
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
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
                Grand Prix Countdown
              </h2>
            </div>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[var(--w-red)] transition-colors"
            >
              Full 2026 schedule
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--w-border)] bg-white shadow-sm p-6 md:p-10">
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

                <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-none mb-2">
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
                      <div key={label} className="bg-[var(--w-bg)] rounded-xl p-3 border border-[var(--w-border)]">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--w-text-muted)]">{label}</div>
                        <div className="font-mono text-base font-bold text-[var(--w-text)] mt-0.5 tabular-nums">{value}</div>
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
                  className="mt-2 inline-flex items-center gap-2 bg-[#111216] text-white px-6 py-3 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--w-red)]"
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
              className="group flex items-center gap-3 p-5 bg-white border border-[var(--w-border)] rounded-xl transition-all hover:border-[var(--w-border-strong)] hover:shadow-sm"
            >
              <div>
                <div className="font-display text-xl font-bold uppercase tracking-tight text-[var(--w-text)] group-hover:text-[var(--w-red)] transition-colors">
                  {label}
                </div>
                <div className="text-xs text-[var(--w-text-secondary)] mt-0.5">{desc}</div>
              </div>
              <ChevronRight size={16} className="ml-auto text-[var(--w-text-muted)] group-hover:text-[var(--w-red)] group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Heritage Timeline Teaser */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="section-header">Archive &amp; Heritage</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
              History of Formula 1
            </h2>
          </div>
          <Link
            href="/history"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--w-text-secondary)] hover:text-[var(--w-red)] transition-colors"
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
              className="p-5 bg-white border border-[var(--w-border)] rounded-xl"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono text-xs font-bold text-[var(--w-red)] bg-red-50 px-2 py-0.5 rounded border border-red-100">
                  {item.era}
                </span>
                <span className="font-display text-lg font-bold uppercase text-[var(--w-text)]">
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
            className="inline-flex items-center gap-2 bg-white text-[var(--w-text)] border border-[var(--w-border-strong)] px-6 py-3 rounded-lg font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--w-raised)]"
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
