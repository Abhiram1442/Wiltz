import { LivePosition } from '@/types/f1';
import { MOCK_DRIVERS, MOCK_TEAMS } from '@/lib/mock-data';
import { TyreBadge } from '@/components/ui/TyreBadge';

interface GapVisualizationProps {
  positions: LivePosition[];
  maxDrivers?: number;
}

export function GapVisualization({ positions, maxDrivers = 10 }: GapVisualizationProps) {
  const running = positions
    .filter((p) => p.status === 'RUNNING' || p.status === 'PIT')
    .slice(0, maxDrivers);

  return (
    <div className="f1-card overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--w-border)] bg-[var(--w-bg)]/50">
        <h2 className="section-header mb-0">GAP VISUALIZATION</h2>
        <p className="text-[11px] font-mono text-[var(--w-text-muted)] mt-1">Time gap to race leader</p>
      </div>

      <div className="p-4 space-y-0">
        {running.map((pos) => {
          const driver = MOCK_DRIVERS[pos.driverId];
          const team = MOCK_TEAMS[driver?.teamId ?? ''];
          const isLeader = pos.position === 1;
          const isLapped = pos.gapToLeader.includes('LAP');

          if (!driver) return null;

          return (
            <div key={pos.driverId}>
              {!isLeader && (
                <div className="flex items-center gap-2 py-1 pl-8">
                  <div className="h-4 w-0.5 bg-[var(--w-border-strong)] ml-3" aria-hidden="true" />
                  <span className={`text-xs font-mono ${isLapped ? 'text-orange-700 font-semibold' : 'text-[var(--w-text-secondary)]'}`}>
                    {pos.gapToLeader}
                    <span className="text-[var(--w-text-muted)] ml-1.5 text-[10px]">
                      {isLapped ? 'LAP GAP' : 'TIME GAP'}
                    </span>
                  </span>
                </div>
              )}

              <div
                className={`flex items-center gap-3 py-2 px-3 rounded-lg ${isLeader ? 'bg-amber-50 border border-amber-200' : ''}`}
              >
                <span
                  className={`w-5 text-center font-mono text-sm font-bold shrink-0 ${
                    isLeader ? 'text-amber-700' : 'text-[var(--w-text-muted)]'
                  }`}
                >
                  {pos.position}
                </span>

                <div
                  className="w-1 h-7 rounded-full shrink-0"
                  style={{ backgroundColor: team?.color ?? '#444' }}
                  aria-hidden="true"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">{driver.flagEmoji}</span>
                    <span className="font-bold text-sm tracking-wide text-[var(--w-text)]">{driver.abbreviation}</span>
                    <span className="text-xs text-[var(--w-text-secondary)] hidden sm:block truncate">{driver.name}</span>
                  </div>
                </div>

                <TyreBadge compound={pos.tyre} age={pos.tyreAge} size="sm" showAge />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
