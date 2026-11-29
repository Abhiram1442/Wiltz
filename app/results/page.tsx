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
  const completed = CALENDAR_2026.filter(r => r.status === 'COMPLETED').reverse();

  return (
    <div className="min-h-screen text-white pb-20">
      <PageHeader
        label="2026 Season"
        title="2026 Race Results"
        description="Complete race results, winners, and podium finishes for the 2026 FIA Formula One World Championship."
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-8">
          <Trophy size={14} className="text-yellow-400" />
          <span>{completed.length} Races Completed</span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {completed.map((race, i) => {
            const winnerName = race.winner;
            const winnerEntry = winnerName
              ? Object.values(DRIVERS_2026).find(d => d.name === winnerName)
              : null;
            const winnerTeam = winnerEntry ? TEAMS_2026[winnerEntry.teamId] : null;
            const circuitImage = CIRCUIT_IMAGES[race.circuitId];
            const teamColor = winnerTeam?.color || '#e10600';

            return (
              <Link
                key={race.id}
                href={`/races/${race.id}`}
                className="group relative block rounded-2xl overflow-hidden animate-fade-up transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
                style={{
                  animationDelay: `${i * 60}ms`,
                  boxShadow: `0 0 0 1px rgba(255,255,255,0.07)`,
                }}
              >
                {/* Circuit background image */}
                {circuitImage && (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${circuitImage})` }}
                  />
                )}

                {/* Dark gradient overlays for readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

                {/* Team color glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 60px ${teamColor}15, 0 4px 30px ${teamColor}20`,
                  }}
                />

                {/* Top accent bar with team color */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, ${teamColor}, transparent)` }}
                />

                {/* Content */}
                <div className="relative z-10 flex items-stretch min-h-[160px]">
                  {/* Left: Round badge + race info */}
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10">
                          <div className="text-center leading-none">
                            <div className="text-[8px] font-bold text-gray-400 uppercase">RND</div>
                            <div className="font-mono font-black text-base text-white">{race.round}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25">
                          <Flag size={9} className="text-emerald-400" />
                          <span className="text-[9px] font-bold text-emerald-400 uppercase font-mono tracking-wide">Final</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-2xl">{race.flagEmoji}</span>
                        <h3 className="font-black text-lg text-white leading-tight group-hover:text-[#e10600] transition-colors line-clamp-1">
                          {race.name}
                        </h3>
                      </div>

                      <p className="text-xs text-gray-400 font-medium">
                        {race.country} &middot; {formatShortDate(race.startTime)}
                      </p>
                    </div>

                    {/* Mobile: winner name below race info */}
                    {winnerEntry && (
                      <div className="flex items-center gap-2 mt-3 sm:hidden">
                        <Trophy size={12} className="text-yellow-400" />
                        <span className="text-sm font-bold text-white">{winnerEntry.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Right: Winner showcase (hidden on small screens, replaced by name-only above) */}
                  {winnerEntry && (
                    <div className="hidden sm:flex items-center gap-4 pr-5 pl-3">
                      {/* Winner info */}
                      <div className="text-right shrink-0">
                        <div className="flex items-center justify-end gap-1.5 mb-1">
                          <Trophy size={13} className="text-yellow-400" />
                          <span className="text-[9px] font-black text-yellow-400/80 uppercase tracking-wider font-mono">Winner</span>
                        </div>
                        <div className="font-black text-base text-white leading-tight">{winnerEntry.name}</div>
                        <div className="text-xs font-bold mt-0.5" style={{ color: teamColor }}>
                          {winnerTeam?.shortName}
                        </div>
                        <div className="text-[10px] text-gray-500 font-mono mt-1">#{winnerEntry.number}</div>
                      </div>

                      {/* Winner portrait with gold ring */}
                      {winnerEntry.imageUrl && (
                        <div className="relative shrink-0">
                          {/* Gold glow behind portrait */}
                          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-yellow-400/40 via-amber-500/20 to-yellow-600/10 blur-md" />
                          {/* Gold border ring (gradient via wrapper) */}
                          <div
                            className="relative rounded-full p-[2.5px]"
                            style={{ background: 'linear-gradient(135deg, #ffd700, #b8860b, #ffd700)' }}
                          >
                            <img
                              src={winnerEntry.imageUrl}
                              alt={winnerEntry.name}
                              className="w-[72px] h-[72px] rounded-full object-cover object-top bg-black"
                              style={{
                                boxShadow: `0 0 20px ${teamColor}30, 0 4px 12px rgba(0,0,0,0.5)`,
                              }}
                            />
                          </div>
                          {/* Small team color dot */}
                          <div
                            className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-black"
                            style={{ backgroundColor: teamColor }}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {!winnerEntry && winnerName && (
                    <div className="hidden sm:flex items-center gap-2 pr-5">
                      <Trophy size={14} className="text-yellow-400" />
                      <span className="font-bold text-sm text-white">{winnerName}</span>
                    </div>
                  )}

                  {/* Chevron */}
                  <div className="hidden sm:flex items-center pr-4">
                    <ChevronRight size={18} className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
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
