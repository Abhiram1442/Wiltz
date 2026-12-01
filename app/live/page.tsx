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

  const lapProgress = race.currentLap && race.totalLaps
    ? (race.currentLap / race.totalLaps) * 100
    : 0;

  return (
    <div className="min-h-screen theme-red text-white pb-20">
      {/* Demo Mode Banner */}
      <div className="bg-amber-500/90 backdrop-blur-sm border-b border-amber-600">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex items-center justify-center gap-2.5">
          <AlertTriangle size={16} className="text-black shrink-0" />
          <span className="text-xs sm:text-sm font-medium text-black tracking-wide">
            Demo Mode &mdash; Simulated race data for demonstration purposes. Not connected to live timing.
          </span>
        </div>
      </div>

      {/* Sticky Race Progress Bar */}
      <div className="sticky top-16 z-40 bg-[var(--w-bg)]/95 backdrop-blur-xl border-b border-[var(--w-border)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex rounded-full h-2 w-2 bg-[var(--w-red)]" />
            <span className="font-mono text-xs font-medium text-white">{race.name}</span>
            <span className="text-[10px] text-[var(--w-text-secondary)] font-mono">
              Lap {race.currentLap ?? 0}/{race.totalLaps ?? 53}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-32 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--w-red)] transition-all duration-500"
                style={{ width: `${lapProgress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-[var(--w-text-secondary)] font-medium">
              {data.positions[0] ? DRIVERS_2026[data.positions[0].driverId]?.abbreviation : ''} P1
            </span>
          </div>
        </div>
      </div>

      {/* Race header */}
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

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-6">
        {/* Virtual Track View — primary visual */}
        <section aria-labelledby="virtual-track-heading" className="">
          <div className="flex items-center justify-between mb-3">
            <h2 id="virtual-track-heading" className="section-header">Virtual track view</h2>
            <span className="text-[11px] text-gray-400">Click any car marker or leaderboard row to focus</span>
          </div>
          <VirtualTrackView
            circuitKey="albert-park"
            selectedDriverId={selectedDriver?.id}
            onSelectDriver={(driver: Driver) => setSelectedDriver(driver)}
          />
        </section>

        {/* Selected Driver Drawer */}
        {selectedDriver && (
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-medium text-xl font-mono text-white shadow-lg"
                style={{ backgroundColor: teamColor }}
              >
                {selectedDriver.number}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-lg text-white">{selectedDriver.name}</h3>
                  <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-white/10 text-gray-300">
                    {selectedDriver.abbreviation}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{selectedDriver.team} &bull; {selectedDriver.nationality}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedDriver(null)}
              className="px-3 py-1.5 text-xs bg-white/10 hover:bg-white/20 text-white rounded-lg transition font-medium"
            >
              Clear Focus
            </button>
          </div>
        )}

        {/* Leaderboard */}
        <section aria-labelledby="leaderboard-heading" className="" style={{ animationDelay: '100ms' }}>
          <h2 id="leaderboard-heading" className="section-header mb-3">Race leaderboard</h2>
          <Leaderboard
            data={data}
            onSelectDriver={(driver: Driver) => setSelectedDriver(driver)}
          />
        </section>

        {/* Events + Gap Chart */}
        <div className="grid lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-6">
          <section aria-labelledby="events-heading" className="" style={{ animationDelay: '150ms' }}>
            <h2 id="events-heading" className="section-header mb-3">Live events</h2>
            <RaceEventFeed events={data.events} />
          </section>

          <section aria-labelledby="gap-heading" className="" style={{ animationDelay: '200ms' }}>
            <h2 id="gap-heading" className="section-header mb-3">Gap chart</h2>
            <GapVisualization positions={data.positions} maxDrivers={12} />
          </section>
        </div>

        {/* Race History */}
        <section className="relative rounded-2xl overflow-hidden" style={{ animationDelay: '220ms' }}>
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CIRCUIT_TRACK_IMAGES[circuit.id] || CIRCUIT_TRACK_IMAGES['albert_park'] || ''}
              alt=""
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--w-bg)] via-[var(--w-bg)]/80 to-[var(--w-bg)]/60" />
          </div>
          <div className="relative z-10 p-6 md:p-8">
            <h2 className="section-header mb-4 flex items-center gap-2">
              <Clock size={14} className="text-[var(--w-text-muted)]" />
              Race history — {circuit.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-black/40 backdrop-blur rounded-xl p-4 border border-[var(--w-border)]">
                <div className="text-[11px] font-mono text-[var(--w-text-muted)] mb-1">Total laps</div>
                <div className="text-lg font-medium text-white">{circuit.laps}</div>
              </div>
              <div className="bg-black/40 backdrop-blur rounded-xl p-4 border border-[var(--w-border)]">
                <div className="text-[11px] font-mono text-[var(--w-text-muted)] mb-1">Lap record</div>
                <div className="text-lg font-medium text-[var(--w-red)]">{circuit.lapRecord ?? 'N/A'}</div>
                <div className="text-[10px] text-gray-400 mt-0.5">{circuit.lapRecordHolder} ({circuit.lapRecordYear})</div>
              </div>
              <div className="bg-black/40 backdrop-blur rounded-xl p-4 border border-[var(--w-border)]">
                <div className="text-[11px] font-mono text-[var(--w-text-muted)] mb-1">Circuit length</div>
                <div className="text-lg font-medium text-white">{circuit.trackLength} km</div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom panels */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <section className="">
            {data.fastestLap && <FastestLapCard fastestLap={data.fastestLap} />}
          </section>
          <section className="">
            <PitStopTracker pitStops={data.pitStops} />
          </section>
          <section className="">
            <TyreStrategy positions={data.positions} />
          </section>
          <section className="">
            <CircuitInfoCard circuit={circuit} weather={data.weather} />
          </section>
        </div>
      </div>
    </div>
  );
}
