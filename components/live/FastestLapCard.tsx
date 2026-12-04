import { FastestLap } from '@/types/f1';
import { MOCK_DRIVERS } from '@/lib/mock-data';
import { Zap } from 'lucide-react';

interface FastestLapCardProps {
  fastestLap: FastestLap;
}

export function FastestLapCard({ fastestLap }: FastestLapCardProps) {
  const driver = MOCK_DRIVERS[fastestLap.driverId];
  if (!driver) return null;

  return (
    <div className="f1-card overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--w-border)] bg-[var(--w-bg)]/50 flex items-center gap-2">
        <Zap size={14} className="text-purple-700" aria-hidden="true" />
        <h2 className="section-header mb-0">FASTEST LAP</h2>
      </div>
      <div className="p-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center shrink-0">
          <Zap size={18} className="text-purple-700" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">{driver.flagEmoji}</span>
            <span className="font-bold text-sm text-[var(--w-text)] truncate">{driver.name}</span>
          </div>
          <div className="text-xs text-[var(--w-text-secondary)]">
            {MOCK_DRIVERS[fastestLap.driverId]?.team} &middot; Lap {fastestLap.lap}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-lg font-bold text-purple-700">{fastestLap.time}</div>
          {fastestLap.speed && (
            <div className="text-xs font-mono text-[var(--w-text-muted)]">{fastestLap.speed} km/h</div>
          )}
        </div>
      </div>
    </div>
  );
}
