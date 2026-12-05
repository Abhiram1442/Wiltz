import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CALENDAR_2026, CIRCUITS_2026, DRIVERS_2026, TEAMS_2026 } from '@/lib/f1-2026-data';
import { CIRCUIT_IMAGES } from '@/lib/circuit-media';
import { MOCK_LIVE_RACE } from '@/lib/mock-data';
import { formatShortDate } from '@/lib/utils';
import { ArrowLeft, Radio, Calendar, MapPin, Trophy, Info } from 'lucide-react';
import { TyreBadge } from '@/components/ui/TyreBadge';

interface RacePageProps {
  params: Promise<{ raceId: string }>;
}

export async function generateStaticParams() {
  return CALENDAR_2026.map((r) => ({ raceId: r.id }));
}

export async function generateMetadata({ params }: RacePageProps) {
  const { raceId } = await params;
  const race = CALENDAR_2026.find((r) => r.id === raceId);
  return { title: race ? `${race.name} — WILTZ F1` : 'Race — WILTZ F1' };
}

export default async function RacePage({ params }: RacePageProps) {
  const { raceId } = await params;
  const race = CALENDAR_2026.find((r) => r.id === raceId);
  if (!race) notFound();

  const circuit = CIRCUITS_2026[race.circuitId];
  const circuitImage = CIRCUIT_IMAGES[race.circuitId];
  const isLive = race.status === 'LIVE';
  const isCompleted = race.status === 'COMPLETED';

  const winnerDriver = race.winner
    ? Object.values(DRIVERS_2026).find((d) => d.name === race.winner)
    : null;
  const winnerTeam = winnerDriver ? TEAMS_2026[winnerDriver.teamId] : null;

  return (
    <div className="min-h-screen text-[var(--w-text)] pb-20">
      {/* Photographic Race Header */}
      <div className="relative bg-[#130508] border-b border-[var(--w-border)] overflow-hidden min-h-[300px] sm:min-h-[360px] flex items-end">
        {circuitImage && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={circuitImage}
            alt={circuit?.name || race.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0405] via-black/75 to-black/40" />

        {isLive && <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--w-red)] z-20" />}

        <div className="max-w-5xl w-full mx-auto px-4 md:px-8 py-10 relative z-10">
          <Link href="/results" className="inline-flex items-center gap-1.5 text-sm font-mono text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={14} />
            Results Archive
          </Link>

          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{race.flagEmoji}</span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-sm border border-white/15 font-mono text-xs font-bold text-white">
                    ROUND {race.round}
                  </span>
                  {isLive && (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--w-red)] text-white text-[10px] font-bold font-mono">
                      <Radio size={10} /> LIVE NOW
                    </span>
                  )}
                  {isCompleted && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-bold font-mono">
                      FINAL
                    </span>
                  )}
                  {race.status === 'UPCOMING' && (
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-white text-[10px] font-bold font-mono">
                      UPCOMING
                    </span>
                  )}
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.95]">
                {race.name}
              </h1>

              <div className="flex items-center gap-4 mt-3 text-sm text-white/80 font-mono">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {race.country}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {formatShortDate(race.startTime)}
                </span>
              </div>
            </div>

            {isLive && race.currentLap && (
              <div className="text-right bg-black/75 backdrop-blur-xl border border-white/15 rounded-2xl px-6 py-4">
                <div className="font-mono font-bold text-4xl text-white tabular-nums">
                  L{race.currentLap}<span className="text-white/50 text-2xl">/{race.totalLaps}</span>
                </div>
                <div className="text-emerald-400 text-xs font-bold font-mono mt-1">GREEN FLAG</div>
              </div>
            )}

            {isCompleted && (winnerDriver || race.winner) && (
              <div className="bg-black/75 backdrop-blur-xl border border-amber-400/35 rounded-2xl px-5 py-3 flex items-center gap-3">
                <Trophy size={22} className="text-amber-400" />
                <div>
                  <div className="text-[10px] text-amber-300 font-mono uppercase font-bold">Winner</div>
                  <div className="font-bold text-base text-white">{winnerDriver?.name || race.winner}</div>
                  {winnerTeam && (
                    <div className="text-xs font-semibold" style={{ color: winnerTeam.color }}>{winnerTeam.shortName}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-8">
        {/* Completed Race Winner Card */}
        {isCompleted && winnerDriver && (
          <section className="bg-[var(--w-surface)] rounded-2xl border border-amber-400/30 overflow-hidden">
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: winnerTeam?.color || '#e10600' }}
            />
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <Trophy size={17} className="text-amber-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                  Official Grand Prix Winner
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
                {winnerDriver.imageUrl && (
                  <div className="relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={winnerDriver.imageUrl}
                      alt={winnerDriver.name}
                      className="w-36 h-36 rounded-full object-cover object-top bg-[#0b0405] border-4 border-amber-400"
                    />
                    <div className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center shadow">
                      <span className="font-mono font-bold text-xs text-black">P1</span>
                    </div>
                  </div>
                )}

                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
                    <span className="text-2xl">{winnerDriver.flagEmoji}</span>
                    <span className="text-xs font-mono text-[var(--w-text-muted)]">#{winnerDriver.number}</span>
                  </div>
                  <h3 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white leading-none">
                    {winnerDriver.name}
                  </h3>
                  <Link
                    href={`/teams/${winnerDriver.teamId}`}
                    className="text-sm font-bold mt-2 inline-block hover:underline"
                    style={{ color: winnerTeam?.color || '#ff3b35' }}
                  >
                    {winnerTeam?.name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-3 mt-3 justify-center sm:justify-start text-xs font-mono text-[var(--w-text-secondary)]">
                    <span>{winnerDriver.nationality}</span>
                    <span>&middot;</span>
                    <span>{winnerTeam?.chassis}</span>
                    <span>&middot;</span>
                    <span>{winnerTeam?.powerUnit}</span>
                  </div>
                </div>
              </div>

              {winnerTeam?.carImageUrl && (
                <div className="mt-6 pt-6 border-t border-[var(--w-border)] flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={winnerTeam.carImageUrl}
                    alt={`${winnerTeam.name} car`}
                    className="h-16 sm:h-20 object-contain"
                  />
                  <div className="text-xs text-[var(--w-text-secondary)] font-mono">
                    <div className="font-bold text-white">{winnerTeam.chassis}</div>
                    <div>{winnerTeam.powerUnit}</div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Circuit Info Card */}
        {circuit && (
          <section>
            <h2 className="section-header flex items-center gap-2">
              <Info size={14} className="text-[var(--w-red)]" />
              Circuit Information
            </h2>
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-2xl overflow-hidden">
              {circuitImage && (
                <div className="relative h-36 overflow-hidden bg-[#140507]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={circuitImage} alt={circuit.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute bottom-3 left-6 flex items-center gap-2">
                    <MapPin size={14} className="text-[var(--w-red)]" />
                    <span className="text-sm font-bold text-white">{circuit.city}, {circuit.country}</span>
                  </div>
                </div>
              )}
              <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-bold mb-1">Circuit</div>
                  <div className="font-bold text-white">{circuit.name}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-bold mb-1">Track Length</div>
                  <div className="font-mono font-bold text-white">{circuit.trackLength} km</div>
                  <div className="text-xs text-[var(--w-text-secondary)] mt-0.5">{circuit.laps} laps / {circuit.raceDistance} km</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-bold mb-1">Lap Record</div>
                  <div className="font-mono font-bold text-white">{circuit.lapRecord}</div>
                  <div className="text-xs text-[var(--w-text-secondary)] mt-0.5">{circuit.lapRecordHolder} ({circuit.lapRecordYear})</div>
                </div>
                {circuit.turns && (
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-bold mb-1">Turns</div>
                    <div className="font-mono font-bold text-white">{circuit.turns}</div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {isLive && (
          <Link
            href="/live"
            className="inline-flex items-center gap-2.5 bg-[var(--w-red)] text-white font-mono text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-xl hover:bg-[var(--w-red-hover)] transition-colors"
          >
            <Radio size={16} />
            Open Live Race Control
          </Link>
        )}

        {isLive && (
          <section>
            <h2 className="section-header">Current Race Order &mdash; Lap {race.currentLap}</h2>
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-2xl overflow-hidden divide-y divide-[var(--w-border)]">
              {MOCK_LIVE_RACE.positions.slice(0, 10).map((pos) => {
                const driver = DRIVERS_2026[pos.driverId] ?? null;
                const team = driver ? TEAMS_2026[driver.teamId] : null;
                return (
                  <div key={pos.driverId} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition-colors">
                    <span className="w-6 font-mono font-bold text-[var(--w-text-secondary)] text-sm text-right shrink-0">{pos.position}</span>
                    <div className="w-1 h-8 rounded-full shrink-0" style={{ backgroundColor: team?.color || '#e10600' }} />
                    <span>{driver?.flagEmoji ?? ''}</span>
                    <div className="flex-1">
                      <div className="font-bold text-sm text-white">{driver?.name ?? pos.driverId}</div>
                      <div className="text-xs" style={{ color: team?.color }}>{team?.name ?? ''}</div>
                    </div>
                    <TyreBadge compound={pos.tyre} size="sm" />
                    <span className="font-mono text-sm text-[var(--w-text-secondary)] w-20 text-right">{pos.gapToLeader}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {race.status === 'UPCOMING' && (
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">{race.flagEmoji}</div>
            <h2 className="font-display text-3xl font-extrabold uppercase text-white mb-2">
              Race Weekend Upcoming
            </h2>
            <p className="text-[var(--w-text-secondary)] text-sm">
              Check back on {formatShortDate(race.startTime)} for full classification and timing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
