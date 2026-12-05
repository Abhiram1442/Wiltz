'use client';

import { useState } from 'react';
import { MOCK_LIVE_RACE } from '@/lib/mock-data';
import { DRIVERS_2026, TEAMS_2026 } from '@/lib/f1-2026-data';
import { CIRCUIT_TRACK_IMAGES } from '@/lib/circuit-media';
import { RaceHeader } from '@/components/live/RaceHeader';
import { Leaderboard } from '@/components/live/Leaderboard';
import { RaceEventFeed } from '@/components/live/RaceEventFeed';
import { FastestLapCard } from '@/components/live/FastestLapCard';
import { PitStopTracker } from '@/components/live/PitStopTracker';
import { CircuitInfoCard } from '@/components/live/CircuitInfoCard';
import { GapVisualization } from '@/components/live/GapVisualization';
import { TyreStrategy } from '@/components/live/TyreStrategy';
import { VirtualTrackView } from '@/components/live/VirtualTrackView';
import { AlertTriangle, Clock } from 'lucide-react';
import { Driver } from '@/types/f1';

export default function LivePage() {
  const data = MOCK_LIVE_RACE;
  const race = data.race;
  const circuit = data.circuit;

  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);

  const team = selectedDriver ? TEAMS_2026[selectedDriver.teamId] : null;
  const teamColor = team ? team.color : '#e10600';

  const lapProgress =
    race.currentLap && race.totalLaps ? (race.currentLap / race.totalLaps) * 100 : 0;

  return (
    <div className="min-h-screen text-[var(--w-text)] pb-20">
      {/* Demo Mode Notice */}
      <div className="bg-amber-500/15 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex items-center justify-center gap-2.5">
          <AlertTriangle size={15} className="text-amber-400 shrink-0" />
          <span className="text-xs font-mono text-amber-200">
            <strong>SIMULATED RACE CONTROL</strong> &mdash; Demonstration timing feed. Not connected to live FIA telemetry.
          </span>
        </div>
      </div>

      {/* Sticky Race Progress Strip */}
      <div className="sticky top-[59px] z-40 bg-[#120508]/95 backdrop-blur-xl border-b border-[var(--w-border)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex rounded-full h-2 w-2 bg-[var(--w-red)]" />
            <span className="font-display text-base font-bold uppercase tracking-tight text-white">
              {race.name}
            </span>
            <span className="text-xs text-[var(--w-text-secondary)] font-mono">
              Lap {race.currentLap ?? 0}/{race.totalLaps ?? 53}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-28 sm:w-36 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--w-red)] transition-all duration-500"
                style={{ width: `${lapProgress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-white font-bold">
              {data.positions[0] ? DRIVERS_2026[data.positions[0].driverId]?.abbreviation : ''} P1
            </span>
          </div>
        </div>
      </div>

      {/* Race Header */}
      <RaceHeader
        raceName={race.name}
        circuitName={circuit.name}
        country={race.country}
        currentLap={race.currentLap ?? 0}
        totalLaps={race.totalLaps ?? 53}
        raceStatus={race.raceStatus ?? 'GREEN_FLAG'}
        lastUpdated={data.lastUpdated}
        dataSource={data.dataSource}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
        {/* Virtual Track View */}
        <section aria-labelledby="virtual-track-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 id="virtual-track-heading" className="section-header mb-0">
              Virtual track view
            </h2>
            <span className="text-xs font-mono text-[var(--w-text-muted)]">
              Click any car marker or leaderboard row to focus telemetry
            </span>
          </div>
          <VirtualTrackView
            circuitKey="albert-park"
            selectedDriverId={selectedDriver?.id}
            onSelectDriver={(driver: Driver) => setSelectedDriver(driver)}
          />
        </section>

        {/* Selected Driver Focus Card */}
        {selectedDriver && (
          <div className="bg-[var(--w-surface)] border border-[var(--w-border-strong)] rounded-2xl p-4 sm:p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl font-mono text-white shadow-sm"
                style={{ backgroundColor: teamColor }}
              >
                {selectedDriver.number}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    {selectedDriver.name}
                  </h3>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--w-raised)] border border-[var(--w-border)] text-[var(--w-text-secondary)]">
                    {selectedDriver.abbreviation}
                  </span>
                </div>
                <p className="text-xs text-[var(--w-text-secondary)]">
                  {selectedDriver.team} &bull; {selectedDriver.nationality}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedDriver(null)}
              className="px-3.5 py-2 text-xs bg-[var(--w-raised)] hover:bg-white/10 text-white border border-[var(--w-border)] rounded-lg transition font-mono font-semibold"
            >
              Clear Focus
            </button>
          </div>
        )}

        {/* Leaderboard */}
        <section aria-labelledby="leaderboard-heading">
          <h2 id="leaderboard-heading" className="section-header">
            Race timing &amp; classification
          </h2>
          <Leaderboard
            data={data}
            onSelectDriver={(driver: Driver) => setSelectedDriver(driver)}
          />
        </section>

        {/* Events + Gap Chart */}
        <div className="grid lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-6">
          <section aria-labelledby="events-heading">
            <h2 id="events-heading" className="section-header">
              Race control log
            </h2>
            <RaceEventFeed events={data.events} />
          </section>

          <section aria-labelledby="gap-heading">
            <h2 id="gap-heading" className="section-header">
              Interval ladder
            </h2>
            <GapVisualization positions={data.positions} maxDrivers={12} />
          </section>
        </div>

        {/* Circuit Dossier Strip */}
        <section className="relative rounded-2xl overflow-hidden bg-[var(--w-surface)] border border-[var(--w-border)]">
          <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CIRCUIT_TRACK_IMAGES[circuit.id] || CIRCUIT_TRACK_IMAGES['albert_park'] || ''}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 p-6 md:p-8">
            <h2 className="section-header mb-4 flex items-center gap-2">
              <Clock size={14} className="text-[var(--w-red)]" />
              Venue Profile &mdash; {circuit.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[var(--w-raised)] rounded-xl p-4 border border-[var(--w-border)]">
                <div className="text-[11px] font-mono uppercase text-[var(--w-text-muted)] mb-1">Total laps</div>
                <div className="text-2xl font-bold font-mono text-white">{circuit.laps}</div>
              </div>
              <div className="bg-[var(--w-raised)] rounded-xl p-4 border border-[var(--w-border)]">
                <div className="text-[11px] font-mono uppercase text-[var(--w-text-muted)] mb-1">Lap record</div>
                <div className="text-2xl font-bold font-mono text-[#ff3b35]">{circuit.lapRecord ?? 'N/A'}</div>
                <div className="text-xs text-[var(--w-text-secondary)] mt-0.5">
                  {circuit.lapRecordHolder} ({circuit.lapRecordYear})
                </div>
              </div>
              <div className="bg-[var(--w-raised)] rounded-xl p-4 border border-[var(--w-border)]">
                <div className="text-[11px] font-mono uppercase text-[var(--w-text-muted)] mb-1">Circuit length</div>
                <div className="text-2xl font-bold font-mono text-white">{circuit.trackLength} km</div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom panels */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <section>{data.fastestLap && <FastestLapCard fastestLap={data.fastestLap} />}</section>
          <section><PitStopTracker pitStops={data.pitStops} /></section>
          <section><TyreStrategy positions={data.positions} /></section>
          <section><CircuitInfoCard circuit={circuit} weather={data.weather} /></section>
        </div>
      </div>
    </div>
  );
}
