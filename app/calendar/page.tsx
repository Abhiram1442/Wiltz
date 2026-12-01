'use client';

import { useState } from 'react';
import { CALENDAR_2026, CIRCUITS_2026, DRIVERS_2026 } from '@/lib/f1-2026-data';
import { CIRCUIT_IMAGES } from '@/lib/circuit-media';
import { generateGoogleCalendarUrl, downloadICS } from '@/lib/calendar-utils';
import { PageHeader } from '@/components/layout/PageHeader';
import {
  Calendar as CalendarIcon, MapPin, Flag, ChevronRight, CheckCircle2, Radio,
  Clock, Trophy, CalendarPlus, Download,
} from 'lucide-react';
import Link from 'next/link';
import { formatShortDate } from '@/lib/utils';
import type { Race } from '@/types/f1';

/** Look up a driver by their full name (used to get the winner's headshot). */
function findDriverByName(name: string) {
  return Object.values(DRIVERS_2026).find(
    (d) => d.name === name || d.name.endsWith(name),
  );
}

function getMonthLabel(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/**
 * Determine if a race is "today" based on the data context.
 * Qatar GP (Round 22, Nov 29 2026) is race day today per the data file.
 */
function isRaceDay(race: Race): boolean {
  const raceDate = new Date(race.startTime);
  const today = new Date();
  return (
    raceDate.getUTCFullYear() === today.getUTCFullYear() &&
    raceDate.getUTCMonth() === today.getUTCMonth() &&
    raceDate.getUTCDate() === today.getUTCDate()
  );
}

function getDaysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function CalendarPage() {
  const [filter, setFilter] = useState<'ALL' | 'UPCOMING' | 'COMPLETED'>('ALL');

  const filteredRaces = CALENDAR_2026.filter((race) => {
    if (filter === 'ALL') return true;
    return race.status === filter;
  });

  const grouped = filteredRaces.reduce<Record<string, typeof filteredRaces>>((acc, race) => {
    const key = getMonthLabel(race.startTime);
    if (!acc[key]) acc[key] = [];
    acc[key].push(race);
    return acc;
  }, {});

  const completedCount = CALENDAR_2026.filter((r) => r.status === 'COMPLETED').length;
  const upcomingCount = CALENDAR_2026.filter((r) => r.status === 'UPCOMING').length;

  return (
    <div className="min-h-screen theme-red text-white pb-24">
      <PageHeader
        label="2026 FIA Formula One Season"
        title="2026 Championship Calendar"
        description={`${CALENDAR_2026.length} Grand Prix destinations across the globe. ${completedCount} completed, ${upcomingCount} remaining.`}
      >
        <div className="flex items-center gap-2">
          {(['ALL', 'UPCOMING', 'COMPLETED'] as const).map((mode) => {
            const count = mode === 'ALL' ? CALENDAR_2026.length : mode === 'UPCOMING' ? upcomingCount : completedCount;
            return (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all border ${
                  filter === mode
                    ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                    : 'bg-[var(--w-raised)] text-[var(--w-text-muted)] border-[var(--w-border)] hover:text-white'
                }`}
              >
                {mode === 'ALL' ? `All ${count} races` : mode === 'UPCOMING' ? `Upcoming (${count})` : `Completed (${count})`}
              </button>
            );
          })}
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
        {/* Season Progress Bar */}
        <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono font-medium text-[var(--w-text-muted)] flex items-center gap-2">
              <Flag size={12} className="text-[var(--w-red)]" />
              Season progress
            </span>
            <span className="text-xs font-mono font-medium text-white">
              {completedCount} / {CALENDAR_2026.length} Races
            </span>
          </div>
          <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--w-red)] transition-all duration-1000"
              style={{ width: `${(completedCount / CALENDAR_2026.length) * 100}%` }}
            />
            {/* Upcoming race marker */}
            {upcomingCount > 0 && (
              <div
                className="absolute top-0 h-full w-0.5 bg-[var(--w-text-muted)]"
                style={{ left: `${((completedCount + 0.5) / CALENDAR_2026.length) * 100}%` }}
              />
            )}
          </div>
          <div className="flex items-center justify-between mt-2 text-[10px] font-mono text-[var(--w-text-muted)]">
            <span className="flex items-center gap-1"><CheckCircle2 size={10} className="text-emerald-400" /> {completedCount} Complete</span>
            <span className="flex items-center gap-1"><Radio size={10} className="text-[var(--w-red)]" /> {upcomingCount} Remaining</span>
          </div>
        </div>

        {Object.entries(grouped).map(([month, races]) => (
          <section key={month}>
            <div className="sticky top-16 z-10 py-3 -mx-4 px-4 md:-mx-8 md:px-8 bg-[var(--w-bg)]/90 backdrop-blur-md border-b border-[var(--w-border)] mb-6">
              <h2 className="text-sm font-medium text-[var(--w-text-secondary)] flex items-center gap-2">
                <CalendarIcon size={14} className="text-[var(--w-red)]" />
                {month}
                <span className="text-[10px] font-mono text-[var(--w-text-muted)] ml-1">
                  {races.length} {races.length === 1 ? 'race' : 'races'}
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {races.map((race, i) => {
                const isCompleted = race.status === 'COMPLETED';
                const isToday = isRaceDay(race);
                const isUpcoming = race.status === 'UPCOMING' && !isToday;
                const circuit = CIRCUITS_2026[race.circuitId];
                const daysUntil = getDaysUntil(race.startTime);

                const circuitImage = CIRCUIT_IMAGES[race.circuitId];
                const winnerDriver = isCompleted && race.winner ? findDriverByName(race.winner) : undefined;

                return (
                  <div
                    key={race.id}
                    className={`group rounded-xl f1-card-interactive flex flex-col justify-between overflow-hidden border transition-all duration-300 ${
                      isToday
                        ? 'border-[var(--w-red)]'
                        : 'border-[var(--w-border)] hover:border-[rgba(238,240,245,0.12)]'
                    }`}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {/* Circuit background image hero */}
                    <Link href={`/circuits/${race.circuitId}`} className="block">
                      <div className="relative">
                        {/* Background image */}
                        <div className="relative h-40 overflow-hidden">
                          {circuitImage ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={circuitImage}
                              alt={circuit ? `${circuit.city}, ${circuit.country}` : race.country}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                              loading="lazy"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-[var(--w-surface)]" />
                          )}

                          {/* Gradient overlays */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[var(--w-bg)] via-[var(--w-bg)]/70 to-transparent" />
                          <div className="absolute inset-0 bg-gradient-to-r from-[var(--w-bg)]/50 to-transparent" />

                          {/* Top status bar overlaid */}
                          <div
                            className={`absolute top-0 left-0 right-0 h-1 z-10 ${
                              isToday
                                ? 'bg-[var(--w-red)]'
                                : isCompleted
                                  ? 'bg-emerald-500/70'
                                  : 'bg-gradient-to-r from-[var(--w-text-muted)]/50 to-transparent'
                            }`}
                          />

                          {/* Round badge + status overlaid on image */}
                          <div className="absolute top-3 left-0 right-0 px-4 flex items-center justify-between z-10">
                            <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm border border-[var(--w-border)] font-mono text-xs font-medium text-white">
                              R{race.round}
                            </span>

                            <div className="flex items-center gap-1.5">
                              {isToday && (
                                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e10600]/30 backdrop-blur-sm text-[#ff1801] border border-[#e10600]/50 text-[10px] font-medium font-mono">
                                  <Radio size={10} />
                                  LIVE
                                </span>
                              )}
                              {isCompleted && (
                                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-sm text-emerald-400 border border-emerald-500/30 text-[10px] font-medium font-mono">
                                  <CheckCircle2 size={11} />
                                  FINAL
                                </span>
                              )}
                              {isUpcoming && (
                                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--w-text-muted)]/15 backdrop-blur-sm text-[var(--w-text-secondary)] border border-[var(--w-text-muted)]/30 text-[10px] font-medium font-mono">
                                  <Clock size={11} />
                                  {daysUntil > 0 ? `${daysUntil}D` : 'SOON'}
                                </span>
                              )}
                              <span className="text-xl drop-shadow-lg">{race.flagEmoji}</span>
                            </div>
                          </div>

                          {/* Race name overlaid at bottom of image */}
                          <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 z-10">
                            <h3 className="text-xl font-medium text-white tracking-tight leading-snug group-hover:text-[var(--w-red)] transition-colors drop-shadow-lg">
                              {race.name}
                            </h3>
                            <p className="text-[11px] text-[var(--w-text-secondary)] flex items-center gap-1.5 mt-1">
                              <MapPin size={11} className="text-[var(--w-text-muted)] shrink-0" />
                              <span>{circuit ? `${circuit.name}, ${circuit.city}` : race.country}</span>
                            </p>
                          </div>
                        </div>

                        {/* Card body */}
                        <div className="p-5 pt-4">
                          {/* Info grid */}
                          <div className="bg-black/40 border border-[var(--w-border)] rounded-xl p-3 grid grid-cols-3 gap-3 text-xs font-mono">
                            <div>
                              <div className="text-[10px] text-[var(--w-text-muted)] font-medium font-sans flex items-center gap-1">
                                <CalendarIcon size={10} className="text-[var(--w-text-muted)]" />
                                <span>Date</span>
                              </div>
                              <div className="text-white font-medium mt-0.5">
                                {formatShortDate(race.startTime)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-[var(--w-text-muted)] font-medium font-sans flex items-center gap-1">
                                <Flag size={10} className="text-[var(--w-text-muted)]" />
                                <span>Laps</span>
                              </div>
                              <div className="text-[var(--w-text)] font-medium mt-0.5">
                                {circuit ? `${circuit.laps}` : '—'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-[var(--w-text-muted)] font-medium font-sans flex items-center gap-1">
                                <Clock size={10} className="text-[var(--w-text-muted)]" />
                                <span>Time</span>
                              </div>
                              <div className="text-white font-medium mt-0.5">
                                {new Date(race.startTime).toLocaleTimeString('en-GB', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  timeZoneName: 'short',
                                })}
                              </div>
                            </div>
                          </div>

                          {/* Winner for completed races */}
                          {isCompleted && race.winner && (
                            <div className="mt-3 flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-500/10 via-amber-500/5 to-transparent rounded-xl border border-yellow-500/20">
                              {winnerDriver?.imageUrl && (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={winnerDriver.imageUrl}
                                  alt={race.winner}
                                  className="w-10 h-10 rounded-full object-cover object-top border-2 border-yellow-500/40 bg-black/50"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="text-[10px] font-mono font-medium text-[var(--w-text-muted)] flex items-center gap-1">
                                  <Trophy size={10} />
                                  Winner
                                </div>
                                <div className="text-sm font-medium text-white truncate">{race.winner}</div>
                              </div>
                            </div>
                          )}

                          {/* Race day highlight */}
                          {isToday && (
                            <div className="mt-3 p-2.5 bg-[#e10600]/10 border border-[#e10600]/30 rounded-lg text-center">
                              <span className="text-xs font-medium text-[var(--w-red)]">
                                Lights out today!
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>

                    {/* Footer with calendar actions */}
                    <div className="px-6 py-3 bg-black/40 border-t border-[var(--w-border)] flex items-center justify-between">
                      <Link
                        href={`/circuits/${race.circuitId}`}
                        className="text-xs font-medium text-[var(--w-text-muted)] hover:text-white transition flex items-center gap-1"
                      >
                        Circuit profile
                        <ChevronRight size={14} className="text-[var(--w-red)]" />
                      </Link>

                      {/* Add to calendar buttons — only for upcoming/today races */}
                      {!isCompleted && (
                        <div className="flex items-center gap-1.5">
                          <a
                            href={generateGoogleCalendarUrl(race)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Add to Google Calendar"
                            className="p-1.5 rounded-lg bg-white/5 border border-[var(--w-border)] text-[var(--w-text-muted)] hover:text-white hover:border-[var(--w-text-muted)]/50 transition-all"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <CalendarPlus size={14} />
                          </a>
                          <button
                            title="Download ICS"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              downloadICS(race);
                            }}
                            className="p-1.5 rounded-lg bg-white/5 border border-[var(--w-border)] text-[var(--w-text-muted)] hover:text-white hover:border-[var(--w-text-muted)]/50 transition-all"
                          >
                            <Download size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
