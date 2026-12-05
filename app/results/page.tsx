import { CALENDAR_2026, DRIVERS_2026, TEAMS_2026 } from '@/lib/f1-2026-data';
import { CIRCUIT_IMAGES } from '@/lib/circuit-media';
import { PageHeader } from '@/components/layout/PageHeader';
import Link from 'next/link';
import { formatShortDate } from '@/lib/utils';
import { Trophy, ChevronRight, Flag } from 'lucide-react';

export const metadata = {
  title: '2026 Race Results — WILTZ F1',
};

export default function ResultsPage() {
  const completed = CALENDAR_2026.filter((r) => r.status === 'COMPLETED').reverse();

  return (
    <div className="min-h-screen text-[var(--w-text)] pb-20">
      <PageHeader
        label="2026 Season Archive"
        title="2026 Race Results"
        description="Complete race classifications, Grand Prix winners, and podium reports across the 2026 FIA Formula One World Championship."
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--w-text-secondary)] mb-8">
          <Trophy size={14} className="text-amber-400" />
          <span>{completed.length} Races Completed</span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {completed.map((race) => {
            const winnerName = race.winner;
            const winnerEntry = winnerName
              ? Object.values(DRIVERS_2026).find((d) => d.name === winnerName)
              : null;
            const winnerTeam = winnerEntry ? TEAMS_2026[winnerEntry.teamId] : null;
            const circuitImage = CIRCUIT_IMAGES[race.circuitId];
            const teamColor = winnerTeam?.color || '#e10600';

            return (
              <Link
                key={race.id}
                href={`/races/${race.id}`}
                className="group relative block rounded-2xl overflow-hidden border border-[var(--w-border)] bg-[#140507] transition-all duration-300 hover:border-[var(--w-border-strong)]"
              >
                {circuitImage && (
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url(${circuitImage})` }}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-[#0e0305]/95 via-black/80 to-black/60" />

                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ backgroundColor: teamColor }}
                />

                <div className="relative z-10 flex items-stretch min-h-[164px]">
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15">
                          <div className="text-center leading-none">
                            <div className="text-[8px] font-mono text-white/70">RND</div>
                            <div className="font-mono font-bold text-base text-white">{race.round}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35">
                          <Flag size={9} className="text-emerald-300" />
                          <span className="text-[10px] font-bold text-emerald-300 font-mono">FINAL</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{race.flagEmoji}</span>
                        <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white leading-none group-hover:text-[#ff3b35] transition-colors line-clamp-1">
                          {race.name}
                        </h3>
                      </div>

                      <p className="text-xs text-white/75 font-mono">
                        {race.country} &middot; {formatShortDate(race.startTime)}
                      </p>
                    </div>

                    {winnerEntry && (
                      <div className="flex items-center gap-2 mt-3 sm:hidden">
                        <Trophy size={12} className="text-amber-400" />
                        <span className="text-sm font-bold text-white">{winnerEntry.name}</span>
                      </div>
                    )}
                  </div>

                  {winnerEntry && (
                    <div className="hidden sm:flex items-center gap-4 pr-5 pl-3">
                      <div className="text-right shrink-0">
                        <div className="flex items-center justify-end gap-1.5 mb-0.5">
                          <Trophy size={12} className="text-amber-400" />
                          <span className="text-[10px] font-bold text-amber-300 font-mono uppercase">Winner</span>
                        </div>
                        <div className="font-bold text-base text-white leading-tight">{winnerEntry.name}</div>
                        <div className="text-xs font-semibold mt-0.5" style={{ color: teamColor }}>
                          {winnerTeam?.shortName} &middot; #{winnerEntry.number}
                        </div>
                      </div>

                      {winnerEntry.imageUrl && (
                        <div className="relative shrink-0">
                          <div
                            className="relative rounded-full p-[2px]"
                            style={{ backgroundColor: teamColor }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={winnerEntry.imageUrl}
                              alt={winnerEntry.name}
                              className="w-[68px] h-[68px] rounded-full object-cover object-top bg-black"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {!winnerEntry && winnerName && (
                    <div className="hidden sm:flex items-center gap-2 pr-5">
                      <Trophy size={14} className="text-amber-400" />
                      <span className="font-bold text-sm text-white">{winnerName}</span>
                    </div>
                  )}

                  <div className="hidden sm:flex items-center pr-4">
                    <ChevronRight size={18} className="text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
