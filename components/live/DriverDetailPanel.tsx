'use client';

import { Driver, LivePosition, FastestLap } from '@/types/f1';
import { MOCK_TEAMS, MOCK_DRIVER_STANDINGS, MOCK_SEASON_STATS, MOCK_CAREER_STATS } from '@/lib/mock-data';
import { TyreBadge } from '@/components/ui/TyreBadge';
import { formatPositionChange, getDriverStatusColor } from '@/lib/utils';
import { X, Zap } from 'lucide-react';

interface DriverDetailPanelProps {
  driver: Driver;
  position: LivePosition;
  fastestLap: FastestLap | null;
  onClose: () => void;
}

export function DriverDetailPanel({ driver, position, fastestLap, onClose }: DriverDetailPanelProps) {
  const team = MOCK_TEAMS[driver.teamId];
  const posChange = formatPositionChange(position.position, position.previousPosition);
  const statusColor = getDriverStatusColor(position.status);
  const standing = MOCK_DRIVER_STANDINGS.find((s) => s.driverId === driver.id);
  const careerStats = MOCK_CAREER_STATS[driver.id];
  const seasonStats = MOCK_SEASON_STATS[driver.id];

  return (
    <div className="f1-card overflow-hidden h-fit sticky top-20">
      {/* Header */}
      <div
        className="relative p-4 pb-3 border-b border-[var(--w-border)]"
        style={{ borderLeft: `4px solid ${team?.color ?? '#e10600'}` }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-[var(--w-text-muted)] hover:text-[var(--w-text)] transition-colors p-1"
          aria-label="Close driver panel"
        >
          <X size={16} />
        </button>
        <div className="flex items-start gap-3">
          <div className="text-3xl font-bold text-[var(--w-text-muted)]/40 leading-none font-mono">
            {driver.number}
          </div>
          <div>
            <div className="text-xs text-[var(--w-text-secondary)] mb-0.5">
              {driver.flagEmoji} {driver.nationality}
            </div>
            <h2 className="text-lg font-bold text-[var(--w-text)] leading-tight">{driver.name}</h2>
            <p className="text-xs font-semibold text-[var(--w-text-secondary)]">{team?.name}</p>
          </div>
        </div>
      </div>

      {/* Current race state */}
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-2.5">
          <StatBox label="POSITION" value={`P${position.position}`} accent />
          <StatBox label="START" value={`P${position.previousPosition}`} />
          <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-2 text-center">
            <div className={`text-xl font-bold font-mono ${posChange.color}`} aria-label={`Position change ${posChange.label}`}>
              {posChange.symbol}
              {posChange.gained !== 0 ? ` ${Math.abs(posChange.gained)}` : ''}
            </div>
            <div className="text-[10px] font-mono text-[var(--w-text-muted)] mt-1">CHANGE</div>
          </div>
        </div>

        <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-3 space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold text-[var(--w-text-muted)]">GAP TO LEADER</span>
            <span className="font-mono text-sm font-bold text-[var(--w-text)]">{position.gapToLeader}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold text-[var(--w-text-muted)]">GAP AHEAD</span>
            <span className="font-mono text-sm text-[var(--w-text-secondary)]">{position.gapToCarAhead}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-3">
            <div className="text-[10px] font-mono font-bold text-[var(--w-text-muted)] mb-2">CURRENT TYRE</div>
            <div className="flex items-center gap-2">
              <TyreBadge compound={position.tyre} size="lg" />
              <div>
                <div className="text-xs font-bold text-[var(--w-text)]">{position.tyre}</div>
                <div className="text-[11px] text-[var(--w-text-secondary)]">{position.tyreAge} laps</div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-3">
            <div className="text-[10px] font-mono font-bold text-[var(--w-text-muted)] mb-1">STATUS</div>
            <div className={`text-sm font-bold ${statusColor}`}>{position.status}</div>
            <div className="text-[10px] font-mono font-bold text-[var(--w-text-muted)] mt-2 mb-0.5">PIT STOPS</div>
            <div className="text-sm font-bold font-mono text-[var(--w-text)]">{position.pitStops}</div>
          </div>
        </div>

        <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-3 space-y-2">
          <div className="text-[10px] font-mono font-bold text-[var(--w-text-muted)]">LAP TIMES</div>
          <div className="flex justify-between">
            <span className="text-xs text-[var(--w-text-secondary)]">Current</span>
            <span className="font-mono text-xs font-semibold text-[var(--w-text)]">{position.currentLapTime ?? '—'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-[var(--w-text-secondary)]">Best</span>
            <span className="font-mono text-xs font-semibold text-[var(--w-text)]">{position.bestLapTime ?? '—'}</span>
          </div>
          {position.driverId === fastestLap?.driverId && (
            <div className="flex items-center gap-1.5 pt-1 border-t border-[var(--w-border)]">
              <Zap size={12} className="text-purple-700" />
              <span className="text-xs text-purple-700 font-semibold">Fastest lap holder</span>
              <span className="font-mono text-xs text-purple-700 ml-auto">{fastestLap.time}</span>
            </div>
          )}
        </div>

        {standing && (
          <div>
            <div className="section-header mb-2">SEASON</div>
            <div className="grid grid-cols-3 gap-2">
              <MiniStat label="POS" value={`P${standing.position}`} />
              <MiniStat label="PTS" value={standing.points.toString()} />
              <MiniStat label="WINS" value={standing.wins.toString()} />
              <MiniStat label="PODS" value={standing.podiums.toString()} />
              <MiniStat label="POLES" value={(standing.poles ?? seasonStats?.poles ?? 0).toString()} />
              <MiniStat label="FL" value={(standing.fastestLaps ?? seasonStats?.fastestLaps ?? 0).toString()} />
            </div>
          </div>
        )}

        {careerStats && (
          <div>
            <div className="section-header mb-2">CAREER</div>
            <div className="grid grid-cols-3 gap-2">
              <MiniStat label="STARTS" value={(careerStats.starts ?? careerStats.raceStarts ?? 0).toString()} />
              <MiniStat label="WINS" value={careerStats.wins.toString()} />
              <MiniStat label="PODS" value={careerStats.podiums.toString()} />
              <MiniStat label="POLES" value={(careerStats.poles ?? careerStats.polePositions ?? 0).toString()} />
              <MiniStat label="FL" value={careerStats.fastestLaps.toString()} />
              <MiniStat label="WDCs" value={(careerStats.championships ?? careerStats.worldChampionships ?? 0).toString()} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-2 text-center">
      <div className={`text-xl font-bold font-mono ${accent ? 'text-[var(--w-red)]' : 'text-[var(--w-text)]'}`}>{value}</div>
      <div className="text-[10px] font-mono text-[var(--w-text-muted)] mt-1">{label}</div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg px-2 py-1.5 text-center">
      <div className="text-sm font-bold font-mono text-[var(--w-text)]">{value}</div>
      <div className="text-[9px] font-mono text-[var(--w-text-muted)] mt-0.5">{label}</div>
    </div>
  );
}
