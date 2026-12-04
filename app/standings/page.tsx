'use client';

import { useState } from 'react';
import { DRIVER_STANDINGS_2026, CONSTRUCTOR_STANDINGS_2026, DRIVERS_2026, TEAMS_2026, DATA_META } from '@/lib/f1-2026-data';
import { PageHeader } from '@/components/layout/PageHeader';
import { PointsBar } from '@/components/layout/PointsBar';
import Link from 'next/link';
import { Trophy, TrendingUp } from 'lucide-react';

export default function StandingsPage() {
  const [tab, setTab] = useState<'DRIVERS' | 'CONSTRUCTORS'>('DRIVERS');

  const leaderPoints = DRIVER_STANDINGS_2026[0]?.points ?? 1;
  const constructorLeaderPoints = CONSTRUCTOR_STANDINGS_2026[0]?.points ?? 1;

  return (
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-20">
      <PageHeader
        label="World Championship Table"
        title="2026 FIA Standings"
        description="Official season standings across drivers and constructors."
        icon={Trophy}
      >
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setTab('DRIVERS')}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
              tab === 'DRIVERS'
                ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                : 'bg-[var(--w-bg)] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)]'
            }`}
          >
            Drivers Championship
          </button>
          <button
            onClick={() => setTab('CONSTRUCTORS')}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
              tab === 'CONSTRUCTORS'
                ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                : 'bg-[var(--w-bg)] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)]'
            }`}
          >
            Constructors Championship
          </button>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        {/* Championship Progress */}
        <div className="mb-8 bg-white border border-[var(--w-border)] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--w-text-secondary)]">
              <TrendingUp size={14} className="text-[var(--w-red)]" />
              Season Progress
            </div>
            <span className="text-xs font-mono font-bold text-[var(--w-text)]">
              {DATA_META.roundsCompleted} / {DATA_META.totalRounds} Rounds
            </span>
          </div>
          <div className="w-full h-2 bg-[var(--w-raised)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--w-red)] transition-all duration-1000"
              style={{ width: `${(DATA_META.roundsCompleted / DATA_META.totalRounds) * 100}%` }}
            />
          </div>
          {tab === 'DRIVERS' && DRIVER_STANDINGS_2026[0] && DRIVER_STANDINGS_2026[1] && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--w-border)]">
              <span className="text-xs font-mono uppercase text-[var(--w-text-muted)]">Title Gap</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--w-text)]">
                  {DRIVERS_2026[DRIVER_STANDINGS_2026[0].driverId]?.abbreviation}
                </span>
                <span className="font-mono font-bold text-sm text-[var(--w-red)]">
                  +{DRIVER_STANDINGS_2026[0].points - DRIVER_STANDINGS_2026[1].points} PTS
                </span>
                <span className="text-xs text-[var(--w-text-secondary)]">
                  over {DRIVERS_2026[DRIVER_STANDINGS_2026[1].driverId]?.abbreviation}
                </span>
              </div>
            </div>
          )}
          {tab === 'CONSTRUCTORS' && CONSTRUCTOR_STANDINGS_2026[0] && CONSTRUCTOR_STANDINGS_2026[1] && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--w-border)]">
              <span className="text-xs font-mono uppercase text-[var(--w-text-muted)]">Title Gap</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--w-text)]">
                  {TEAMS_2026[CONSTRUCTOR_STANDINGS_2026[0].teamId]?.shortName}
                </span>
                <span className="font-mono font-bold text-sm text-[var(--w-red)]">
                  +{CONSTRUCTOR_STANDINGS_2026[0].points - CONSTRUCTOR_STANDINGS_2026[1].points} PTS
                </span>
                <span className="text-xs text-[var(--w-text-secondary)]">
                  over {TEAMS_2026[CONSTRUCTOR_STANDINGS_2026[1].teamId]?.shortName}
                </span>
              </div>
            </div>
          )}
        </div>

        {tab === 'DRIVERS' ? (
          <div className="space-y-8 animate-fade-in" key="drivers">
            {/* Top 3 Podium */}
            <div className="grid md:grid-cols-3 gap-5 items-end">
              {[1, 0, 2].map((idx) => {
                const s = DRIVER_STANDINGS_2026[idx];
                if (!s) return null;
                const driver = DRIVERS_2026[s.driverId];
                const team = TEAMS_2026[s.teamId];
                if (!driver) return null;
                const isLeader = idx === 0;

                return (
                  <Link
                    key={s.driverId}
                    href={`/drivers/${driver.id}`}
                    className={`group relative bg-white border rounded-2xl overflow-hidden transition-all ${
                      isLeader
                        ? 'border-[var(--w-border-strong)] shadow-[0_14px_34px_-16px_rgba(17,18,22,0.18)] md:order-2 md:-mt-4 md:pb-1'
                        : idx === 1
                        ? 'border-[var(--w-border)] shadow-sm md:order-1 hover:border-[var(--w-border-strong)]'
                        : 'border-[var(--w-border)] shadow-sm md:order-3 hover:border-[var(--w-border-strong)]'
                    }`}
                  >
                    <div className="h-[3px] w-full" style={{ backgroundColor: team?.color }} />

                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <span
                          className={`font-mono text-2xl font-bold ${
                            isLeader ? 'text-[var(--w-red)]' : 'text-[var(--w-text)]'
                          }`}
                        >
                          P{s.position}
                        </span>
                        <span className="text-sm font-bold font-mono text-[var(--w-text)]">{s.points} PTS</span>
                      </div>

                      <div className="flex items-center gap-4 my-4">
                        {driver.imageUrl && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={driver.imageUrl}
                            alt={driver.name}
                            className={`rounded-full object-cover object-top bg-[var(--w-bg)] border-2 border-[var(--w-border)] shrink-0 ${
                              isLeader ? 'w-20 h-20' : 'w-16 h-16'
                            }`}
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs text-[var(--w-text-secondary)] flex items-center gap-1 font-medium">
                            <span>{driver.flagEmoji}</span>
                            <span>{driver.nationality}</span>
                          </div>
                          <h3
                            className={`font-display font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-tight group-hover:text-[var(--w-red)] transition-colors ${
                              isLeader ? 'text-2xl' : 'text-xl'
                            }`}
                          >
                            {driver.name}
                          </h3>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: team?.color }} />
                            <span className="text-xs font-medium text-[var(--w-text-secondary)] truncate">{team?.shortName}</span>
                          </div>
                        </div>
                      </div>

                      <PointsBar points={s.points} maxPoints={leaderPoints} color={team?.color} />

                      <div className="flex items-center justify-between text-xs text-[var(--w-text-secondary)] pt-3 mt-3 border-t border-[var(--w-border)] font-mono">
                        <span>{s.wins} Wins</span>
                        <span>{s.podiums} Podiums</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Complete Driver Table */}
            <div className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
              <div className="hidden sm:grid grid-cols-[3rem_1fr_10rem_1fr_5rem_4rem_4rem] gap-2 px-6 py-3 bg-[var(--w-bg)] border-b border-[var(--w-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-text-muted)]">
                <span>Pos</span>
                <span>Driver</span>
                <span>Team</span>
                <span></span>
                <span className="text-right">Points</span>
                <span className="text-right">Wins</span>
                <span className="text-right">Pods</span>
              </div>

              <div className="divide-y divide-[var(--w-border)]">
                {DRIVER_STANDINGS_2026.map((s) => {
                  const driver = DRIVERS_2026[s.driverId];
                  const team = TEAMS_2026[s.teamId];
                  if (!driver) return null;
                  const isLeader = s.position === 1;

                  return (
                    <Link
                      key={s.driverId}
                      href={`/drivers/${s.driverId}`}
                      className={`flex sm:grid grid-cols-[3rem_1fr_10rem_1fr_5rem_4rem_4rem] gap-2 items-center px-6 py-3.5 hover:bg-[var(--w-bg)] transition-colors ${
                        isLeader ? 'bg-red-50/40' : ''
                      }`}
                    >
                      <div>
                        <span
                          className={`font-mono font-bold text-sm ${
                            isLeader ? 'text-[var(--w-red)]' : 'text-[var(--w-text-secondary)]'
                          }`}
                        >
                          {s.position}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 min-w-0">
                        {driver.imageUrl && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={driver.imageUrl}
                            alt={driver.name}
                            className="w-8 h-8 rounded-full object-cover object-top border border-[var(--w-border)] bg-[var(--w-bg)] shrink-0"
                          />
                        )}
                        <span className="font-semibold text-sm text-[var(--w-text)] truncate">{driver.name}</span>
                        {isLeader && <Trophy size={13} className="text-[var(--w-red)] shrink-0" />}
                      </div>

                      <div className="text-xs font-medium truncate hidden sm:flex items-center gap-2 text-[var(--w-text-secondary)]">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: team?.color }} />
                        <span className="truncate">{team?.shortName}</span>
                      </div>

                      <div className="hidden sm:block">
                        <PointsBar points={s.points} maxPoints={leaderPoints} color={team?.color} height="h-1.5" />
                      </div>

                      <div className="text-right font-mono font-bold text-sm text-[var(--w-text)] ml-auto sm:ml-0">
                        {s.points}
                      </div>
                      <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] hidden sm:block">{s.wins}</div>
                      <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] hidden sm:block">{s.podiums}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in" key="constructors">
            {/* Top 3 Constructor Podium */}
            <div className="grid md:grid-cols-3 gap-5 items-end">
              {[1, 0, 2].map((idx) => {
                const s = CONSTRUCTOR_STANDINGS_2026[idx];
                if (!s) return null;
                const team = TEAMS_2026[s.teamId];
                if (!team) return null;
                const isLeader = idx === 0;

                return (
                  <Link
                    key={s.teamId}
                    href={`/teams/${s.teamId}`}
                    className={`relative bg-white border rounded-2xl overflow-hidden transition-all group ${
                      isLeader
                        ? 'border-[var(--w-border-strong)] shadow-[0_14px_34px_-16px_rgba(17,18,22,0.18)] md:order-2 md:-mt-4 md:pb-1'
                        : idx === 1
                        ? 'border-[var(--w-border)] shadow-sm md:order-1 hover:border-[var(--w-border-strong)]'
                        : 'border-[var(--w-border)] shadow-sm md:order-3 hover:border-[var(--w-border-strong)]'
                    }`}
                  >
                    <div className="h-[3px] w-full" style={{ backgroundColor: team.color }} />

                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <span
                          className={`font-mono text-2xl font-bold ${
                            isLeader ? 'text-[var(--w-red)]' : 'text-[var(--w-text)]'
                          }`}
                        >
                          P{s.position}
                        </span>
                        <span className="text-sm font-bold font-mono text-[var(--w-text)]">{s.points} PTS</span>
                      </div>

                      <div className="my-4">
                        <h3
                          className={`font-display font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-tight group-hover:text-[var(--w-red)] transition-colors ${
                            isLeader ? 'text-2xl' : 'text-xl'
                          }`}
                        >
                          {team.name}
                        </h3>
                        <p className="text-xs text-[var(--w-text-secondary)] mt-1">{team.base}</p>
                        <div className="flex items-center gap-2 mt-2.5">
                          {team.drivers.map((dId) => {
                            const d = DRIVERS_2026[dId];
                            return d ? (
                              <span
                                key={dId}
                                className="text-xs font-mono font-semibold text-[var(--w-text)] bg-[var(--w-bg)] border border-[var(--w-border)] px-2 py-0.5 rounded"
                              >
                                {d.abbreviation}
                              </span>
                            ) : null;
                          })}
                        </div>
                      </div>

                      <PointsBar points={s.points} maxPoints={constructorLeaderPoints} color={team.color} />

                      <div className="flex items-center justify-between text-xs text-[var(--w-text-secondary)] pt-3 mt-3 border-t border-[var(--w-border)] font-mono">
                        <span>{s.wins} Wins</span>
                        <span>{s.podiums} Podiums</span>
                        {team.championships ? <span>{team.championships} Titles</span> : null}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Full Constructor Table */}
            <div className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
              <div className="hidden sm:grid grid-cols-[3rem_1fr_8rem_1fr_5rem_4rem_4rem] gap-2 px-6 py-3 bg-[var(--w-bg)] border-b border-[var(--w-border)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-text-muted)]">
                <span>Pos</span>
                <span>Constructor</span>
                <span>Drivers</span>
                <span></span>
                <span className="text-right">Points</span>
                <span className="text-right">Wins</span>
                <span className="text-right">Pods</span>
              </div>

              <div className="divide-y divide-[var(--w-border)]">
                {CONSTRUCTOR_STANDINGS_2026.map((s) => {
                  const team = TEAMS_2026[s.teamId];
                  if (!team) return null;
                  const isLeader = s.position === 1;

                  return (
                    <Link
                      key={s.teamId}
                      href={`/teams/${s.teamId}`}
                      className={`flex sm:grid grid-cols-[3rem_1fr_8rem_1fr_5rem_4rem_4rem] gap-2 items-center px-6 py-4 hover:bg-[var(--w-bg)] transition-colors ${
                        isLeader ? 'bg-red-50/40' : ''
                      }`}
                    >
                      <div>
                        <span
                          className={`font-mono font-bold text-sm ${
                            isLeader ? 'text-[var(--w-red)]' : 'text-[var(--w-text-secondary)]'
                          }`}
                        >
                          {s.position}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-1.5 h-6 rounded-full shrink-0" style={{ backgroundColor: team.color }} />
                        <span className="font-semibold text-sm sm:text-base text-[var(--w-text)] truncate">{team.name}</span>
                      </div>

                      <div className="text-xs text-[var(--w-text-secondary)] font-mono hidden sm:block">
                        {team.drivers.map((dId) => DRIVERS_2026[dId]?.abbreviation).filter(Boolean).join(' / ')}
                      </div>

                      <div className="hidden sm:block">
                        <PointsBar points={s.points} maxPoints={constructorLeaderPoints} color={team.color} height="h-1.5" />
                      </div>

                      <div className="text-right font-mono font-bold text-sm sm:text-base text-[var(--w-text)] ml-auto sm:ml-0">
                        {s.points}
                      </div>
                      <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] hidden sm:block">{s.wins}</div>
                      <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] hidden sm:block">{s.podiums}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
