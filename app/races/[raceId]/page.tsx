import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CALENDAR_2026, CIRCUITS_2026, DRIVERS_2026, TEAMS_2026 } from '@/lib/f1-2026-data';
import { CIRCUIT_IMAGES } from '@/lib/circuit-media';
import { MOCK_LIVE_RACE } from '@/lib/mock-data';
import { formatShortDate } from '@/lib/utils';
import { ArrowLeft, Radio, Calendar, MapPin, Trophy, Info, Flag } from 'lucide-react';
import { TyreBadge } from '@/components/ui/TyreBadge';

interface RacePageProps {
  params: Promise<{ raceId: string }>;
}

export async function generateStaticParams() {
  return CALENDAR_2026.map(r => ({ raceId: r.id }));
}

export async function generateMetadata({ params }: RacePageProps) {
  const { raceId } = await params;
  const race = CALENDAR_2026.find(r => r.id === raceId);
  return { title: race ? `${race.name} — WILTZ F1` : 'Race — WILTZ F1' };
}

export default async function RacePage({ params }: RacePageProps) {
  const { raceId } = await params;
  const race = CALENDAR_2026.find(r => r.id === raceId);
  if (!race) notFound();

  const circuit = CIRCUITS_2026[race.circuitId];
  const circuitImage = CIRCUIT_IMAGES[race.circuitId];
  const isLive = race.status === 'LIVE';
  const isCompleted = race.status === 'COMPLETED';

  // Winner is stored as a name string, look up the driver object
  const winnerDriver = race.winner
    ? Object.values(DRIVERS_2026).find(d => d.name === race.winner)
    : null;
  const winnerTeam = winnerDriver ? TEAMS_2026[winnerDriver.teamId] : null;

  return (
    <div className="min-h-screen text-white pb-20">
      {/* Cinematic Race Header with Circuit Image */}
      <div className="relative border-b border-white/10 overflow-hidden min-h-[340px] sm:min-h-[400px]">
        {/* Circuit background image */}
        {circuitImage && (
          <img
            src={circuitImage}
            alt={circuit?.name || race.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {/* Dark gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/80 to-[#07080a]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a]/70 to-transparent" />

        {!circuitImage && (
          <div className="absolute inset-0 bg-gradient-to-b from-[#0e1015] via-[#07080a] to-[#07080a]" />
        )}

        {isLive && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#e10600] animate-pulse z-20" />
        )}

        <div className="absolute top-0 left-1/4 w-96 h-48 bg-[#e10600]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 relative z-10">
          <Link href="/results" className="inline-flex items-center gap-1.5 text-sm text-gray-300 hover:text-white mb-6 transition-colors drop-shadow-lg">
            <ArrowLeft size={14} />
            Results
          </Link>

          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl drop-shadow-lg">{race.flagEmoji}</span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 font-mono text-xs font-black text-white">
                    ROUND {race.round}
                  </span>
                  {isLive && (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e10600]/20 backdrop-blur-sm text-[#ff1801] border border-[#e10600]/50 text-[10px] font-black uppercase font-mono tracking-wider animate-pulse">
                      <Radio size={10} />
                      LIVE NOW
                    </span>
                  )}
                  {isCompleted && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 backdrop-blur-sm text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase font-mono">
                      FINAL
                    </span>
                  )}
                  {race.status === 'UPCOMING' && (
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/10 backdrop-blur-sm text-blue-400 border border-blue-500/30 text-[10px] font-bold uppercase font-mono">
                      UPCOMING
                    </span>
                  )}
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none animate-fade-up drop-shadow-xl">
                {race.name}
              </h1>

              <div className="flex items-center gap-4 mt-3 text-sm text-gray-300">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#00d2be]" />
                  {race.country}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-400" />
                  {formatShortDate(race.startTime)}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  2026 Season
                </span>
              </div>
            </div>

            {/* Right side: lap counter or winner badge */}
            {isLive && race.currentLap && (
              <div className="text-right bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl px-6 py-4">
                <div className="font-mono font-black text-4xl text-white tabular-nums">
                  L{race.currentLap}<span className="text-gray-600 text-2xl">/{race.totalLaps}</span>
                </div>
                <div className="text-green-400 text-xs font-bold uppercase font-mono mt-1">GREEN FLAG</div>
              </div>
            )}

            {isCompleted && winnerDriver && (
              <div className="bg-black/60 backdrop-blur-xl border border-yellow-400/20 rounded-2xl px-5 py-3 flex items-center gap-3 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
                <Trophy size={24} className="text-[#ffd700]" />
                <div>
                  <div className="text-[10px] text-yellow-400/80 uppercase font-bold tracking-wider">Winner</div>
                  <div className="font-black text-base text-white">{winnerDriver.name}</div>
                  <div className="text-xs font-bold" style={{ color: winnerTeam?.color }}>{winnerTeam?.shortName}</div>
                </div>
              </div>
            )}

            {isCompleted && !winnerDriver && race.winner && (
              <div className="bg-black/60 backdrop-blur-xl border border-yellow-400/20 rounded-2xl px-5 py-3 flex items-center gap-3">
                <Trophy size={24} className="text-[#ffd700]" />
                <div>
                  <div className="text-[10px] text-yellow-400/80 uppercase font-bold tracking-wider">Winner</div>
                  <div className="font-black text-base text-white">{race.winner}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-8">
        {/* Completed Race — Celebratory Winner Section */}
        {isCompleted && winnerDriver && (
          <section className="animate-fade-up">
            <div className="relative rounded-2xl overflow-hidden">
              {/* Gold glow background */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-yellow-400/30 via-yellow-600/20 to-yellow-400/30" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ffd700]/5 via-transparent to-[#ffd700]/5" />

              <div className="relative bg-[#0a0c10] rounded-2xl border border-yellow-400/20 overflow-hidden">
                {/* Top gold accent bar with team color blend */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#ffd700] via-[#ffd700]" style={{
                  backgroundImage: `linear-gradient(to right, #ffd700, ${winnerTeam?.color || '#ffd700'}, #ffd700)`
                }} />

                <div className="p-6 sm:p-8">
                  {/* Label */}
                  <div className="flex items-center gap-2 mb-6">
                    <Trophy size={18} className="text-yellow-400" />
                    <span className="text-xs font-black uppercase tracking-widest text-yellow-400">
                      Race Winner
                    </span>
                    <Trophy size={18} className="text-yellow-400" />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
                    {/* Large winner portrait */}
                    {winnerDriver.imageUrl && (
                      <div className="relative shrink-0">
                        {/* Gold glow behind portrait */}
                        <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-yellow-400/20 via-yellow-600/10 to-transparent blur-xl" />
                        <div className="relative">
                          <img
                            src={winnerDriver.imageUrl}
                            alt={winnerDriver.name}
                            className="w-36 h-36 sm:w-40 sm:h-40 rounded-full object-cover object-top shadow-2xl"
                            style={{
                              border: '3px solid',
                              borderColor: '#ffd700',
                              boxShadow: '0 0 40px rgba(255, 215, 0, 0.2), 0 0 80px rgba(255, 215, 0, 0.1)',
                            }}
                          />
                          {/* P1 badge overlaid */}
                          <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg">
                            <span className="font-mono font-black text-sm text-black">P1</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Winner info */}
                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
                        <span className="text-2xl">{winnerDriver.flagEmoji}</span>
                        <span className="text-xs font-mono text-gray-400">#{winnerDriver.number}</span>
                      </div>
                      <h3 className="font-black text-3xl sm:text-4xl text-white leading-tight tracking-tight">
                        {winnerDriver.name}
                      </h3>
                      <Link
                        href={`/teams/${winnerDriver.teamId}`}
                        className="text-base font-bold mt-2 inline-block hover:underline transition-colors"
                        style={{ color: winnerTeam?.color }}
                      >
                        {winnerTeam?.name}
                      </Link>
                      <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
                        <span className="text-xs font-mono text-gray-500">{winnerDriver.nationality}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        <span className="text-xs font-mono text-gray-500">{winnerTeam?.chassis}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        <span className="text-xs font-mono text-gray-500">{winnerTeam?.powerUnit}</span>
                      </div>
                    </div>
                  </div>

                  {/* Team car image */}
                  {winnerTeam?.carImageUrl && (
                    <div className="mt-6 pt-6 border-t border-white/5">
                      <div className="flex items-center gap-4">
                        <img
                          src={winnerTeam.carImageUrl}
                          alt={`${winnerTeam.name} car`}
                          className="h-16 sm:h-20 object-contain opacity-90"
                        />
                        <div className="text-xs text-gray-500 font-mono">
                          <div className="font-bold text-gray-400">{winnerTeam.chassis}</div>
                          <div>{winnerTeam.powerUnit}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Circuit Info Card */}
        {circuit && (
          <section className="animate-fade-up" style={{ animationDelay: '100ms' }}>
            <h2 className="text-xl font-black mb-4 uppercase tracking-tight flex items-center gap-2">
              <Info size={18} className="text-[#00d2be]" />
              Circuit Info
            </h2>
            <div className="bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
              {/* Circuit image strip */}
              {circuitImage && (
                <div className="relative h-32 sm:h-40 overflow-hidden">
                  <img
                    src={circuitImage}
                    alt={circuit.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1015] via-[#0e1015]/40 to-transparent" />
                  <div className="absolute bottom-3 left-6 flex items-center gap-2">
                    <MapPin size={14} className="text-[#00d2be]" />
                    <span className="text-sm font-bold text-white drop-shadow-lg">{circuit.city}, {circuit.country}</span>
                  </div>
                </div>
              )}
              <div className="p-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Circuit</div>
                    <div className="font-bold text-white">{circuit.name}</div>
                    {!circuitImage && (
                      <div className="text-xs text-gray-400 mt-0.5">{circuit.city}, {circuit.country}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Track Length</div>
                    <div className="font-mono font-bold text-white">{circuit.trackLength} km</div>
                    <div className="text-xs text-gray-400 mt-0.5">{circuit.laps} laps / {circuit.raceDistance} km</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Lap Record</div>
                    <div className="font-mono font-bold text-[#00d2be]">{circuit.lapRecord}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{circuit.lapRecordHolder} ({circuit.lapRecordYear})</div>
                  </div>
                  {circuit.turns && (
                    <div>
                      <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Turns</div>
                      <div className="font-mono font-bold text-white">{circuit.turns}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Live CTA */}
        {isLive && (
          <Link
            href="/live"
            className="inline-flex items-center gap-2.5 bg-[#e10600] text-white font-mono text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all duration-200 hover:bg-[#ff1801] hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(225,6,0,0.5)]"
          >
            <Radio size={16} className="animate-pulse" />
            Watch Live Leaderboard
          </Link>
        )}

        {/* Race positions (live) */}
        {isLive && (
          <section className="animate-fade-up" style={{ animationDelay: '100ms' }}>
            <h2 className="text-xl font-black mb-4 uppercase tracking-tight">
              Current Race Order — Lap {race.currentLap}
            </h2>
            <div className="bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
              <div className="divide-y divide-white/5">
                {MOCK_LIVE_RACE.positions.slice(0, 10).map((pos) => {
                  const driver = DRIVERS_2026[pos.driverId] ?? null;
                  const team = driver ? TEAMS_2026[driver.teamId] : null;
                  return (
                    <div key={pos.driverId} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition-colors">
                      <span className="w-6 font-mono font-bold text-gray-500 text-sm text-right shrink-0">{pos.position}</span>
                      <div
                        className="w-1 h-8 rounded-full shrink-0"
                        style={{ backgroundColor: team?.color || '#e10600' }}
                      />
                      <span>{driver?.flagEmoji ?? ''}</span>
                      <div className="flex-1">
                        <div className="font-bold text-sm">{driver?.name ?? pos.driverId}</div>
                        <div className="text-xs" style={{ color: team?.color }}>{team?.name ?? ''}</div>
                      </div>
                      <TyreBadge compound={pos.tyre} size="sm" />
                      <span className="font-mono text-sm text-gray-400 w-20 text-right">{pos.gapToLeader}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Upcoming */}
        {race.status === 'UPCOMING' && (
          <div className="relative rounded-2xl overflow-hidden animate-fade-up">
            {circuitImage && (
              <>
                <img
                  src={circuitImage}
                  alt={circuit?.name || race.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#07080a]/80 backdrop-blur-sm" />
              </>
            )}
            {!circuitImage && (
              <div className="absolute inset-0 bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08]" />
            )}
            <div className="relative p-12 text-center">
              <div className="text-5xl mb-4">{race.flagEmoji}</div>
              <h2 className="text-xl font-bold mb-2">Race not yet started</h2>
              <p className="text-gray-400 text-sm">
                Check back on {formatShortDate(race.startTime)} for live timing.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
