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
    <div className="min-h-screen theme-red text-white">
      <PageHeader label="World Championship Table" title="2026 FIA Standings">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTab('DRIVERS')}
            className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all border ${
              tab === 'DRIVERS'
                ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                : 'bg-[var(--w-raised)] text-[var(--w-text-muted)] border-[var(--w-border)] hover:text-white'
            }`}
          >
            Drivers Championship
          </button>
          <button
            onClick={() => setTab('CONSTRUCTORS')}
            className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all border ${
              tab === 'CONSTRUCTORS'
                ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                : 'bg-[var(--w-raised)] text-[var(--w-text-muted)] border-[var(--w-border)] hover:text-white'
            }`}
          >
            Constructors Championship
          </button>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Championship Progress */}
        <div className="mb-8 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-[var(--w-text-muted)]">
              <TrendingUp size={14} className="text-[var(--w-text-muted)]" />
              Season Progress
            </div>
            <span className="text-xs font-mono font-medium text-white">
              {DATA_META.roundsCompleted} / {DATA_META.totalRounds} Rounds
            </span>
          </div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--w-red)] transition-all duration-1000"
              style={{ width: `${(DATA_META.roundsCompleted / DATA_META.totalRounds) * 100}%` }}
            />
          </div>
          {tab === 'DRIVERS' && DRIVER_STANDINGS_2026[0] && DRIVER_STANDINGS_2026[1] && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--w-border)]">
              <span className="text-[11px] font-medium text-[var(--w-text-muted)]">Title Gap</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-white">{DRIVERS_2026[DRIVER_STANDINGS_2026[0].driverId]?.abbreviation}</span>
                <span className="font-mono font-medium text-[var(--w-text)]">
                  +{DRIVER_STANDINGS_2026[0].points - DRIVER_STANDINGS_2026[1].points} PTS
                </span>
                <span className="text-xs font-medium text-[var(--w-text-muted)]">over {DRIVERS_2026[DRIVER_STANDINGS_2026[1].driverId]?.abbreviation}</span>
              </div>
            </div>
          )}
          {tab === 'CONSTRUCTORS' && CONSTRUCTOR_STANDINGS_2026[0] && CONSTRUCTOR_STANDINGS_2026[1] && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--w-border)]">
              <span className="text-[11px] font-medium text-[var(--w-text-muted)]">Title Gap</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-white">{TEAMS_2026[CONSTRUCTOR_STANDINGS_2026[0].teamId]?.shortName}</span>
                <span className="font-mono font-medium text-[var(--w-text)]">
                  +{CONSTRUCTOR_STANDINGS_2026[0].points - CONSTRUCTOR_STANDINGS_2026[1].points} PTS
                </span>
                <span className="text-xs font-medium text-[var(--w-text-muted)]">over {TEAMS_2026[CONSTRUCTOR_STANDINGS_2026[1].teamId]?.shortName}</span>
              </div>
            </div>
          )}
        </div>

        {tab === 'DRIVERS' ? (
          <div className="space-y-6 animate-fade-in" key="drivers">
            {/* Top 3 Podium — P2 | P1 (elevated) | P3 */}
            <div className="grid md:grid-cols-3 gap-4 mb-8 items-end">
              {[1, 0, 2].map((idx) => {
                const s = DRIVER_STANDINGS_2026[idx];
                if (!s) return null;
                const driver = DRIVERS_2026[s.driverId];
                const team = TEAMS_2026[s.teamId];
                if (!driver) return null;
                const isChampionshipLeader = idx === 0;

                return (
                  <div
                    key={s.driverId}
                    className={`relative bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl overflow-hidden transition-all ${
                      isChampionshipLeader ? 'md:order-2 md:-mt-4 md:pb-2' : idx === 1 ? 'md:order-1' : 'md:order-3'
                    }`}
                  >
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: team?.color }}
                    />

                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <span className={`font-mono text-3xl font-medium ${
                          isChampionshipLeader ? 'text-[var(--w-red)]' : 'text-[var(--w-text)]'
                        }`}>
                          P{s.position}
                        </span>
                        <span className="text-sm font-medium font-mono text-[var(--w-text-secondary)]">{s.points} PTS</span>
                      </div>

                      <div className="flex items-center gap-4 my-4">
                        {driver.imageUrl && (
                          <img
                            src={driver.imageUrl}
                            alt={driver.name}
                            className={`rounded-full object-cover object-top border-2 border-[var(--w-border)] shrink-0 ${
                              isChampionshipLeader ? 'w-20 h-20' : 'w-16 h-16'
                            }`}
                          />
                        )}
                        <div>
                          <div className="text-xs text-[var(--w-text-secondary)] flex items-center gap-1 font-medium">
                            <span>{driver.flagEmoji}</span>
                            <span>{driver.nationality}</span>
                          </div>
                          <h3 className={`font-medium text-white leading-tight ${isChampionshipLeader ? 'text-xl' : 'text-lg'}`}>
                            {driver.name}
                          </h3>
                          <Link href={`/teams/${s.teamId}`} className="text-xs font-medium mt-0.5 hover:underline" style={{ color: team?.color }}>
                            {team?.name}
                          </Link>
                        </div>
                      </div>

                      <PointsBar points={s.points} maxPoints={leaderPoints} color={team?.color} />

                      <div className="flex items-center justify-between text-xs text-[var(--w-text-secondary)] pt-3 mt-3 border-t border-[var(--w-border)] font-mono">
                        <span>{s.wins} Wins</span>
                        <span>{s.podiums} Podiums</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Complete Driver Table */}
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl overflow-hidden">
              <div className="hidden sm:grid grid-cols-[3rem_1fr_8rem_1fr_5rem_4rem_4rem] gap-2 px-6 py-3 border-b border-[var(--w-border)] text-[10px] font-medium text-[var(--w-text-muted)]">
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
                    <div
                      key={s.driverId}
                      className={`flex sm:grid grid-cols-[3rem_1fr_8rem_1fr_5rem_4rem_4rem] gap-2 items-center px-6 py-3.5 hover:bg-white/5 transition-colors ${
                        isLeader ? 'bg-white/[0.02]' : ''
                      }`}
                    >
                      <div>
                        <span className={`font-mono font-medium text-sm ${
                          s.position === 1 ? 'text-[var(--w-red)]' : 'text-[var(--w-text-muted)]'
                        }`}>
                          {s.position}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 min-w-0">
                        {driver.imageUrl && (
                          <img
                            src={driver.imageUrl}
                            alt={driver.name}
                            className="w-7 h-7 rounded-full object-cover object-top border border-white/10 shrink-0"
                          />
                        )}
                        <span className="font-medium text-sm text-white truncate">{driver.name}</span>
                        {isLeader && <Trophy size={13} className="text-[var(--w-red)] shrink-0" />}
                      </div>

                      <div className="text-xs font-medium truncate hidden sm:block">
                        <Link href={`/teams/${s.teamId}`} className="hover:underline" style={{ color: team?.color }}>
                          {team?.name}
                        </Link>
                      </div>

                      <div className="hidden sm:block">
                        <PointsBar points={s.points} maxPoints={leaderPoints} color={team?.color} height="h-1" />
                      </div>

                      <div className="text-right font-mono font-medium text-sm text-white">{s.points}</div>
                      <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] hidden sm:block">{s.wins}</div>
                      <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] hidden sm:block">{s.podiums}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in" key="constructors">
            {/* Top 3 Constructor Podium — P2 | P1 (elevated) | P3 */}
            <div className="grid md:grid-cols-3 gap-4 mb-8 items-end">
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
                    className={`relative bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl overflow-hidden transition-all hover:border-white/20 group ${
                      isLeader ? 'md:order-2 md:-mt-4 md:pb-2' : idx === 1 ? 'md:order-1' : 'md:order-3'
                    }`}
                  >
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: team.color }}
                    />

                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <span className={`font-mono text-3xl font-medium ${
                          isLeader ? 'text-[var(--w-red)]' : 'text-[var(--w-text)]'
                        }`}>
                          P{s.position}
                        </span>
                        <span className="text-sm font-medium font-mono text-[var(--w-text-secondary)]">{s.points} PTS</span>
                      </div>

                      <div className="my-4">
                        <h3 className={`font-medium text-white leading-tight group-hover:text-[var(--w-text-secondary)] transition-colors ${isLeader ? 'text-xl' : 'text-lg'}`}>
                          {team.name}
                        </h3>
                        <p className="text-xs text-[var(--w-text-secondary)] mt-1 font-medium">
                          {team.base}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          {team.drivers.map((dId) => {
                            const d = DRIVERS_2026[dId];
                            return d ? (
                              <span key={dId} className="text-xs font-mono text-[var(--w-text-secondary)] bg-white/5 px-2 py-0.5 rounded">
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
                        {team.championships && <span>{team.championships} Titles</span>}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Full Constructor Table */}
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl overflow-hidden">
              <div className="hidden sm:grid grid-cols-[3rem_1fr_8rem_1fr_5rem_4rem_4rem] gap-2 px-6 py-3 border-b border-[var(--w-border)] text-[10px] font-medium text-[var(--w-text-muted)]">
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
                      className={`flex sm:grid grid-cols-[3rem_1fr_8rem_1fr_5rem_4rem_4rem] gap-2 items-center px-6 py-4 hover:bg-white/5 transition-colors ${
                        isLeader ? 'bg-white/[0.02]' : ''
                      }`}
                    >
                      <div>
                        <span className={`font-mono font-medium text-sm ${
                          s.position === 1 ? 'text-[var(--w-red)]' : 'text-[var(--w-text-muted)]'
                        }`}>
                          {s.position}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-1 h-6 rounded-full shrink-0"
                          style={{ backgroundColor: team.color }}
                        />
                        <span className="font-medium text-base text-white truncate">{team.name}</span>
                      </div>

                      <div className="text-xs text-[var(--w-text-secondary)] font-mono hidden sm:block">
                        {team.drivers.map(dId => DRIVERS_2026[dId]?.abbreviation).filter(Boolean).join(' / ')}
                      </div>

                      <div className="hidden sm:block">
                        <PointsBar points={s.points} maxPoints={constructorLeaderPoints} color={team.color} height="h-1" />
                      </div>

                      <div className="text-right font-mono font-medium text-base text-white">{s.points}</div>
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
