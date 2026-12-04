'use client';

import { useState } from 'react';
import { LiveRaceData } from '@/types/f1';
import { MOCK_DRIVERS, MOCK_TEAMS } from '@/lib/mock-data';
import { formatPositionChange } from '@/lib/utils';
import { Trophy, Zap, ChevronUp, ChevronDown } from 'lucide-react';

interface LeaderboardProps {
  data: LiveRaceData;
  onSelectDriver?: (driver: typeof MOCK_DRIVERS[string]) => void;
}

function getTyreCircleColor(compound: string): string {
  switch (compound) {
    case 'SOFT': return '#E10600';
    case 'MEDIUM': return '#FACC15';
    case 'HARD': return '#FFFFFF';
    case 'INTERMEDIATE': return '#16A34A';
    case 'WET': return '#2563EB';
    default: return '#6B7280';
  }
}

export function Leaderboard({ data, onSelectDriver }: LeaderboardProps) {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);

  const handleRowClick = (driverId: string) => {
    const next = selectedDriver === driverId ? null : driverId;
    setSelectedDriver(next);
    if (next && MOCK_DRIVERS[next]) {
      onSelectDriver?.(MOCK_DRIVERS[next]);
    }
  };

  return (
    <div className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
      {/* Table header */}
      <div className="hidden md:grid grid-cols-[3.5rem_1fr_8rem_4rem_3.5rem_6.5rem_3rem_5rem] gap-2 px-5 py-3 bg-[var(--w-bg)] border-b border-[var(--w-border)] text-[10px] font-mono font-bold text-[var(--w-text-muted)] tracking-[0.14em] uppercase">
        <span className="text-center">POS</span>
        <span className="pl-2">DRIVER</span>
        <span>TEAM</span>
        <span className="text-center">TYRE</span>
        <span className="text-right">LAP</span>
        <span className="text-right">INTERVAL</span>
        <span className="text-center">PIT</span>
        <span className="text-right">STATUS</span>
      </div>

      <div>
        {data.positions.map((pos, idx) => {
          const driver = MOCK_DRIVERS[pos.driverId];
          const team = MOCK_TEAMS[driver?.teamId ?? ''];
          const posChange = formatPositionChange(pos.position, pos.previousPosition);
          const isLeader = pos.position === 1;
          const hasFastestLap = pos.driverId === data.fastestLap?.driverId;
          const isSelected = selectedDriver === pos.driverId;
          const isDNF = pos.status === 'DNF' || pos.status === 'OUT';
          const teamColor = team?.color ?? '#444';

          if (!driver) return null;

          const gapColor =
            posChange.gained > 0
              ? 'text-emerald-700'
              : posChange.gained < 0
              ? 'text-red-600'
              : 'text-[var(--w-text)]';

          return (
            <button
              key={pos.driverId}
              onClick={() => handleRowClick(pos.driverId)}
              className={`
                w-full text-left transition-colors duration-150 cursor-pointer relative group
                ${idx % 2 === 0 ? 'bg-white' : 'bg-[var(--w-bg)]/45'}
                ${isLeader ? 'bg-amber-50/70' : ''}
                ${isSelected ? 'bg-red-50/80' : 'hover:bg-[var(--w-bg)]'}
                ${isDNF ? 'opacity-45' : ''}
                border-b border-[var(--w-border)] last:border-b-0
              `}
            >
              {/* Team color stripe */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ backgroundColor: teamColor }}
              />

              {/* Mobile layout */}
              <div className="md:hidden flex items-center gap-3 pl-4 pr-4 py-3">
                <div className="flex flex-col items-center w-8 shrink-0">
                  <span className={`font-mono font-bold text-lg leading-none ${isLeader ? 'text-amber-600' : 'text-[var(--w-text)]'}`}>
                    {pos.position}
                  </span>
                  {posChange.gained !== 0 && (
                    <span className={`text-[10px] font-bold ${posChange.gained > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      {posChange.label}
                    </span>
                  )}
                </div>

                {driver.imageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={driver.imageUrl}
                    alt={driver.name}
                    className="w-10 h-10 rounded-full bg-[var(--w-bg)] border-2 object-cover object-top shrink-0"
                    style={{ borderColor: teamColor }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs text-[var(--w-text-secondary)] bg-[var(--w-raised)] border-2 shrink-0"
                    style={{ borderColor: teamColor }}
                  >
                    {driver.abbreviation}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-[var(--w-text)]">{driver.abbreviation}</span>
                    <span className="text-[11px] text-[var(--w-text-muted)] font-mono">#{driver.number}</span>
                    {hasFastestLap && (
                      <span className="flex items-center gap-0.5 px-1 py-0.5 rounded text-[9px] font-bold bg-purple-100 text-purple-800">
                        <Zap size={8} /> FL
                      </span>
                    )}
                    {isLeader && <Trophy size={12} className="text-amber-500" />}
                  </div>
                  <span className="text-[11px] font-medium text-[var(--w-text-secondary)] truncate">{team?.shortName}</span>
                </div>

                <div className="text-right flex flex-col items-end gap-1">
                  <span className={`font-mono text-xs font-bold ${gapColor}`}>{pos.gapToLeader}</span>
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold border border-black/15"
                      style={{
                        backgroundColor: getTyreCircleColor(pos.tyre),
                        color: pos.tyre === 'HARD' || pos.tyre === 'MEDIUM' ? '#000' : '#fff',
                      }}
                    >
                      {pos.tyre[0]}
                    </div>
                    <span className="text-[10px] text-[var(--w-text-muted)] font-mono">{pos.tyreAge}L</span>
                  </div>
                </div>
              </div>

              {/* Desktop layout */}
              <div className="hidden md:grid grid-cols-[3.5rem_1fr_8rem_4rem_3.5rem_6.5rem_3rem_5rem] gap-2 items-center px-5 py-3">
                <div className="flex items-center justify-center gap-1">
                  <span className={`font-mono font-bold text-lg leading-none ${isLeader ? 'text-amber-600' : 'text-[var(--w-text)]'}`}>
                    {pos.position}
                  </span>
                  {posChange.gained > 0 && <ChevronUp size={13} className="text-emerald-700" />}
                  {posChange.gained < 0 && <ChevronDown size={13} className="text-red-600" />}
                </div>

                <div className="flex items-center gap-3 min-w-0 pl-2">
                  {driver.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={driver.imageUrl}
                      alt={driver.name}
                      className="w-9 h-9 rounded-full bg-[var(--w-bg)] border-2 object-cover object-top shrink-0"
                      style={{ borderColor: teamColor }}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-[10px] text-[var(--w-text-secondary)] bg-[var(--w-raised)] border-2 shrink-0"
                      style={{ borderColor: teamColor }}
                    >
                      {driver.abbreviation}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[var(--w-text)] tracking-wide">{driver.abbreviation}</span>
                      <span className="hidden xl:block text-xs text-[var(--w-text-secondary)] truncate">{driver.name}</span>
                      {hasFastestLap && (
                        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                          <Zap size={8} /> FL
                        </span>
                      )}
                      {isLeader && <Trophy size={12} className="text-amber-500 shrink-0" />}
                    </div>
                    <span className="text-[11px] text-[var(--w-text-muted)] font-mono">#{driver.number}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold truncate">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: teamColor }} />
                  <span className="truncate text-[var(--w-text-secondary)]">{team?.shortName}</span>
                </div>

                <div className="flex items-center justify-center gap-1.5">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border border-black/15"
                    style={{
                      backgroundColor: getTyreCircleColor(pos.tyre),
                      color: pos.tyre === 'HARD' || pos.tyre === 'MEDIUM' ? '#000' : '#fff',
                    }}
                    title={`${pos.tyre} - ${pos.tyreAge} laps old`}
                  >
                    {pos.tyre[0]}
                  </div>
                  <span className="font-mono text-[11px] text-[var(--w-text-muted)]">{pos.tyreAge}</span>
                </div>

                <div className="text-right font-mono text-xs text-[var(--w-text-secondary)] tabular-nums">
                  {pos.lap}
                </div>

                <div className={`text-right font-mono text-xs font-bold tabular-nums ${gapColor}`}>
                  {isLeader ? (
                    <span className="text-amber-700 text-[11px] font-bold">LEADER</span>
                  ) : (
                    pos.gapToLeader
                  )}
                </div>

                <div className="text-center font-mono text-xs text-[var(--w-text-secondary)] tabular-nums">
                  {pos.pitStops}
                </div>

                <div className="text-right">
                  <span
                    className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${
                      pos.status === 'RUNNING'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : pos.status === 'PIT'
                        ? 'bg-blue-50 text-blue-800 border border-blue-200'
                        : pos.status === 'DNF' || pos.status === 'OUT'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : pos.status === 'DSQ'
                        ? 'bg-orange-50 text-orange-700 border border-orange-200'
                        : 'bg-[var(--w-raised)] text-[var(--w-text-muted)]'
                    }`}
                  >
                    {pos.status}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
