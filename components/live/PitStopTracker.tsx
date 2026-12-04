import { PitStop } from '@/types/f1';
import { MOCK_DRIVERS } from '@/lib/mock-data';
import { TyreBadge } from '@/components/ui/TyreBadge';
import { ArrowRight } from 'lucide-react';

interface PitStopTrackerProps {
  pitStops: PitStop[];
}

export function PitStopTracker({ pitStops }: PitStopTrackerProps) {
  const sorted = [...pitStops].sort((a, b) => b.lap - a.lap);

  return (
    <div className="f1-card overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--w-border)] bg-[var(--w-bg)]/50">
        <h2 className="section-header mb-0">PIT STOPS</h2>
      </div>

      <div className="hidden sm:grid grid-cols-[1fr_2.5rem_2.5rem_auto_4rem] gap-2 px-4 py-2 border-b border-[var(--w-border)] text-[10px] font-mono font-bold text-[var(--w-text-muted)]">
        <span>DRIVER</span>
        <span>LAP</span>
        <span>STOP</span>
        <span>TYRES</span>
        <span className="text-right">TIME</span>
      </div>

      <div className="divide-y divide-[var(--w-border)] max-h-60 overflow-y-auto">
        {sorted.map((stop) => {
          const driver = MOCK_DRIVERS[stop.driverId];
          if (!driver) return null;

          return (
            <div key={stop.id} className="px-4 py-2.5">
              {/* Mobile */}
              <div className="sm:hidden flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--w-text)]">{driver.flagEmoji} {driver.abbreviation}</span>
                  <span className="text-xs text-[var(--w-text-muted)] font-mono">L{stop.lap} · #{stop.stopNumber}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TyreBadge compound={stop.oldTyre} size="sm" />
                  <ArrowRight size={10} className="text-[var(--w-text-muted)]" />
                  <TyreBadge compound={stop.newTyre} size="sm" />
                  <span className="text-xs font-mono font-semibold text-[var(--w-text)] ml-1">{stop.pitLaneTime}</span>
                </div>
              </div>

              {/* Desktop */}
              <div className="hidden sm:grid grid-cols-[1fr_2.5rem_2.5rem_auto_4rem] gap-2 items-center">
                <div className="flex items-center gap-1.5">
                  <span>{driver.flagEmoji}</span>
                  <span className="font-bold text-xs text-[var(--w-text)]">{driver.abbreviation}</span>
                </div>
                <span className="font-mono text-xs text-[var(--w-text-secondary)]">{stop.lap}</span>
                <span className="font-mono text-xs text-[var(--w-text-secondary)]">{stop.stopNumber}</span>
                <div className="flex items-center gap-1">
                  <TyreBadge compound={stop.oldTyre} size="sm" />
                  <ArrowRight size={10} className="text-[var(--w-text-muted)]" aria-hidden="true" />
                  <TyreBadge compound={stop.newTyre} size="sm" />
                </div>
                <span className="font-mono text-xs font-semibold text-[var(--w-text)] text-right">{stop.pitLaneTime}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
