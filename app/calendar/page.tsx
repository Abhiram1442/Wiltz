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

function findDriverByName(name: string) {
  return Object.values(DRIVERS_2026).find(
    (d) => d.name === name || d.name.endsWith(name),
  );
}

function getMonthLabel(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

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
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-24">
      <PageHeader
        label="2026 FIA Formula One Season"
        title="2026 Championship Calendar"
        description={`${CALENDAR_2026.length} Grand Prix destinations across the globe. ${completedCount} completed, ${upcomingCount} remaining.`}
        icon={CalendarIcon}
      >
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'UPCOMING', 'COMPLETED'] as const).map((mode) => {
            const count = mode === 'ALL' ? CALENDAR_2026.length : mode === 'UPCOMING' ? upcomingCount : completedCount;
            return (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all border ${
                  filter === mode
                    ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                    : 'bg-[var(--w-bg)] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)]'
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
        <div className="bg-white border border-[var(--w-border)] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono font-semibold text-[var(--w-text-secondary)] flex items-center gap-2">
              <Flag size={13} className="text-[var(--w-red)]" />
              Season progress
            </span>
            <span className="text-xs font-mono font-bold text-[var(--w-text)]">
              {completedCount} / {CALENDAR_2026.length} Races
            </span>
          </div>
          <div className="relative w-full h-2.5 bg-[var(--w-raised)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--w-red)] transition-all duration-1000"
              style={{ width: `${(completedCount / CALENDAR_2026.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2.5 text-[11px] font-mono text-[var(--w-text-muted)]">
            <span className="flex items-center gap-1">
              <CheckCircle2 size={11} className="text-emerald-600" /> {completedCount} Complete
            </span>
            <span className="flex items-center gap-1">
              <Radio size={11} className="text-[var(--w-red)]" /> {upcomingCount} Remaining
            </span>
          </div>
        </div>

        {Object.entries(grouped).map(([month, races]) => (
          <section key={month}>
            <div className="sticky top-[59px] z-10 py-3 -mx-4 px-4 md:-mx-8 md:px-8 bg-[var(--w-bg)]/95 backdrop-blur-md border-b border-[var(--w-border)] mb-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[var(--w-text)] flex items-center gap-2">
                <CalendarIcon size={15} className="text-[var(--w-red)]" />
                {month}
                <span className="text-xs font-mono font-normal text-[var(--w-text-muted)] ml-1">
                  ({races.length} {races.length === 1 ? 'race' : 'races'})
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {races.map((race) => {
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
                    className={`group rounded-2xl bg-white flex flex-col justify-between overflow-hidden border transition-all duration-200 shadow-sm hover:shadow-md ${
                      isToday
                        ? 'border-[var(--w-red)] ring-1 ring-[var(--w-red)]/30'
                        : 'border-[var(--w-border)] hover:border-[var(--w-border-strong)]'
                    }`}
                  >
                    <Link href={`/races/${race.id}`} className="block">
                      <div className="relative">
                        <div className="relative h-40 overflow-hidden bg-[#111216]">
                          {circuitImage ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={circuitImage}
                              alt={circuit ? `${circuit.city}, ${circuit.country}` : race.country}
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              loading="lazy"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-[#1a1d26]" />
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

                          <div
                            className={`absolute top-0 left-0 right-0 h-1 z-10 ${
                              isToday ? 'bg-[var(--w-red)]' : isCompleted ? 'bg-emerald-500' : 'bg-white/40'
                            }`}
                          />

                          <div className="absolute top-3 left-0 right-0 px-4 flex items-center justify-between z-10">
                            <span className="px-2.5 py-0.5 rounded bg-black/75 backdrop-blur-sm border border-white/20 font-mono text-xs font-bold text-white">
                              R{race.round}
                            </span>

                            <div className="flex items-center gap-1.5">
                              {isToday && (
                                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--w-red)] text-white text-[10px] font-bold font-mono">
                                  <Radio size={10} /> LIVE
                                </span>
                              )}
                              {isCompleted && (
                                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold font-mono">
                                  <CheckCircle2 size={10} /> FINAL
                                </span>
                              )}
                              {isUpcoming && (
                                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/20 text-white text-[10px] font-bold font-mono">
                                  <Clock size={10} /> {daysUntil > 0 ? `${daysUntil}D` : 'SOON'}
                                </span>
                              )}
                              <span className="text-xl drop-shadow">{race.flagEmoji}</span>
                            </div>
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 px-5 pb-3.5 z-10">
                            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white leading-none group-hover:text-red-300 transition-colors">
                              {race.name}
                            </h3>
                            <p className="text-[11px] text-white/80 flex items-center gap-1.5 mt-1">
                              <MapPin size={11} className="shrink-0" />
                              <span className="truncate">{circuit ? `${circuit.name}, ${circuit.city}` : race.country}</span>
                            </p>
                          </div>
                        </div>

                        <div className="p-5 pt-4">
                          <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-xl p-3 grid grid-cols-3 gap-2 text-xs font-mono">
                            <div>
                              <div className="text-[10px] text-[var(--w-text-muted)] font-sans flex items-center gap-1">
                                <CalendarIcon size={10} /> Date
                              </div>
                              <div className="text-[var(--w-text)] font-semibold mt-0.5">
                                {formatShortDate(race.startTime)}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-[var(--w-text-muted)] font-sans flex items-center gap-1">
                                <Flag size={10} /> Laps
                              </div>
                              <div className="text-[var(--w-text)] font-semibold mt-0.5">
                                {circuit ? `${circuit.laps}` : '—'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-[var(--w-text-muted)] font-sans flex items-center gap-1">
                                <Clock size={10} /> Time
                              </div>
                              <div className="text-[var(--w-text)] font-semibold mt-0.5">
                                {new Date(race.startTime).toLocaleTimeString('en-GB', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </div>
                            </div>
                          </div>

                          {isCompleted && race.winner && (
                            <div className="mt-3 flex items-center gap-3 p-3 bg-amber-50/70 rounded-xl border border-amber-200">
                              {winnerDriver?.imageUrl && (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={winnerDriver.imageUrl}
                                  alt={race.winner}
                                  className="w-10 h-10 rounded-full object-cover object-top border border-amber-300 bg-white"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="text-[10px] font-mono font-bold uppercase text-amber-700 flex items-center gap-1">
                                  <Trophy size={10} /> Winner
                                </div>
                                <div className="text-sm font-bold text-[var(--w-text)] truncate">{race.winner}</div>
                              </div>
                            </div>
                          )}

                          {isToday && (
                            <div className="mt-3 p-2.5 bg-red-50 border border-red-200 rounded-lg text-center">
                              <span className="text-xs font-mono font-bold text-[var(--w-red)]">
                                LIGHTS OUT TODAY
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>

                    <div className="px-5 py-3 bg-[var(--w-bg)]/60 border-t border-[var(--w-border)] flex items-center justify-between">
                      <Link
                        href={`/circuits/${race.circuitId}`}
                        className="text-xs font-mono font-semibold text-[var(--w-text-secondary)] hover:text-[var(--w-red)] transition flex items-center gap-1"
                      >
                        Circuit profile
                        <ChevronRight size={13} className="text-[var(--w-red)]" />
                      </Link>

                      {!isCompleted && (
                        <div className="flex items-center gap-1.5">
                          <a
                            href={generateGoogleCalendarUrl(race)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Add to Google Calendar"
                            className="p-1.5 rounded-lg bg-white border border-[var(--w-border)] text-[var(--w-text-secondary)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)] transition-all"
                          >
                            <CalendarPlus size={14} />
                          </a>
                          <button
                            title="Download ICS"
                            onClick={() => downloadICS(race)}
                            className="p-1.5 rounded-lg bg-white border border-[var(--w-border)] text-[var(--w-text-secondary)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)] transition-all"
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
