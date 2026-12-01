'use client';

import { useState } from 'react';
import { LivePosition, LiveRaceData } from '@/types/f1';
import { MOCK_DRIVERS, MOCK_TEAMS } from '@/lib/mock-data';
import { TyreBadge } from '@/components/ui/TyreBadge';
import { formatPositionChange, getDriverStatusColor } from '@/lib/utils';
import { Trophy, Zap, ChevronUp, ChevronDown, Minus } from 'lucide-react';

interface LeaderboardProps {
  data: LiveRaceData;
  onSelectDriver?: (driver: typeof MOCK_DRIVERS[string]) => void;
}

function getTyreCircleColor(compound: string): string {
  switch (compound) {
    case 'SOFT': return '#EF4444';
    case 'MEDIUM': return '#FACC15';
    case 'HARD': return '#E5E7EB';
    case 'INTERMEDIATE': return '#22C55E';
    case 'WET': return '#3B82F6';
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
    <div className="bg-[#0a0b0e] border border-white/[0.04] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
      {/* Table header */}
      <div className="hidden md:grid grid-cols-[3rem_1fr_7.5rem_3.5rem_3rem_6rem_3rem_4.5rem] gap-2 px-5 py-3 bg-[#0d0e12] border-b border-white/[0.06] text-[9px] font-black text-[#5a6070] uppercase tracking-[0.15em]">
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

          // Gap color coding: green for gaining positions, red for losing
          const gapColor = posChange.gained > 0
            ? 'text-[#00E676]'
            : posChange.gained < 0
            ? 'text-[#FF5252]'
            : 'text-white';

          return (
            <button
              key={pos.driverId}
              onClick={() => handleRowClick(pos.driverId)}
              className={`
                w-full text-left transition-all duration-200 cursor-pointer relative group
                ${idx % 2 === 0 ? 'bg-[#0a0b0e]' : 'bg-[#0d0e13]'}
                ${isLeader ? 'bg-gradient-to-r from-[#FFD700]/[0.08] via-[#FFD700]/[0.03] to-transparent' : ''}
                ${isSelected ? 'bg-[#E10600]/[0.08]' : 'hover:bg-white/[0.03]'}
                ${isDNF ? 'opacity-35' : ''}
                border-b border-white/[0.03] last:border-b-0
              `}
            >
              {/* Team color stripe on the left */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ backgroundColor: teamColor }}
              />

              {/* Mobile layout */}
              <div className="md:hidden flex items-center gap-3 pl-4 pr-4 py-3">
                {/* Position number */}
                <div className="flex flex-col items-center w-8 shrink-0">
                  <span className={`font-mono font-black text-lg leading-none ${
                    isLeader ? 'text-[#FFD700]' : 'text-white'
                  }`}>
                    {pos.position}
                  </span>
                  {posChange.gained !== 0 && (
                    <span className={`text-[9px] font-bold ${posChange.gained > 0 ? 'text-[#00E676]' : 'text-[#FF5252]'}`}>
                      {posChange.label}
                    </span>
                  )}
                </div>

                {/* Driver face */}
                {driver.imageUrl ? (
                  <img
                    src={driver.imageUrl}
                    alt={driver.name}
                    className="w-10 h-10 rounded-full bg-black/60 border-2 object-cover object-top shrink-0 shadow-lg"
                    style={{ borderColor: teamColor }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-black text-xs text-white/60 bg-white/[0.05] border-2 shrink-0"
                    style={{ borderColor: teamColor }}
                  >
                    {driver.abbreviation}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-sm text-white">{driver.abbreviation}</span>
                    <span className="text-[10px] text-[#5a6070] font-mono">#{driver.number}</span>
                    {hasFastestLap && (
                      <span className="flex items-center gap-0.5 px-1 py-0.5 rounded text-[8px] font-black bg-purple-500/20 text-purple-300">
                        <Zap size={8} /> FL
                      </span>
                    )}
                    {isLeader && <Trophy size={11} className="text-[#FFD700]" />}
                  </div>
                  <span className="text-[10px] truncate" style={{ color: teamColor }}>{team?.shortName}</span>
                </div>

                <div className="text-right flex flex-col items-end gap-1">
                  <span className={`font-mono text-xs font-bold ${gapColor}`}>{pos.gapToLeader}</span>
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black animate-[rotateTrack_4s_linear_infinite]"
                      style={{ backgroundColor: getTyreCircleColor(pos.tyre), color: pos.tyre === 'HARD' || pos.tyre === 'MEDIUM' ? '#000' : '#fff' }}
                    >
                      {pos.tyre[0]}
                    </div>
                    <span className="text-[9px] text-[#5a6070] font-mono">{pos.tyreAge}L</span>
                  </div>
                </div>
              </div>

              {/* Desktop layout */}
              <div className="hidden md:grid grid-cols-[3rem_1fr_7.5rem_3.5rem_3rem_6rem_3rem_4.5rem] gap-2 items-center pl-5 pr-5 py-3">
                {/* POS — large bold number with position change indicator */}
                <div className="flex items-center justify-center gap-1">
                  <span className={`font-mono font-black text-xl leading-none ${
                    isLeader ? 'text-[#FFD700] drop-shadow-[0_0_6px_rgba(255,215,0,0.4)]' : 'text-white'
                  }`}>
                    {pos.position}
                  </span>
                  {posChange.gained > 0 && (
                    <ChevronUp size={12} className="text-[#00E676] -ml-0.5" />
                  )}
                  {posChange.gained < 0 && (
                    <ChevronDown size={12} className="text-[#FF5252] -ml-0.5" />
                  )}
                </div>

                {/* DRIVER — prominent face image */}
                <div className="flex items-center gap-3 min-w-0 pl-2">
                  {driver.imageUrl ? (
                    <img
                      src={driver.imageUrl}
                      alt={driver.name}
                      className="w-9 h-9 rounded-full bg-black/60 border-2 object-cover object-top shrink-0 shadow-lg group-hover:scale-105 transition-transform"
                      style={{ borderColor: teamColor }}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-black text-[10px] text-white/40 bg-white/[0.04] border-2 shrink-0"
                      style={{ borderColor: teamColor }}
                    >
                      {driver.abbreviation}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-white tracking-wide">{driver.abbreviation}</span>
                      <span className="hidden xl:block text-[11px] text-[#8890a0] truncate">{driver.name}</span>
                      {hasFastestLap && (
                        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[8px] font-black bg-purple-500/20 text-purple-300 border border-purple-500/20">
                          <Zap size={8} /> FL
                        </span>
                      )}
                      {isLeader && (
                        <Trophy size={12} className="text-[#FFD700] shrink-0 drop-shadow-[0_0_4px_rgba(255,215,0,0.5)]" />
                      )}
                    </div>
                    <span className="text-[10px] text-[#5a6070] font-mono">#{driver.number}</span>
                  </div>
                </div>

                {/* TEAM */}
                <div className="flex items-center gap-2 text-xs font-bold truncate">
                  {team?.logoUrl && (
                    <img src={team.logoUrl} alt={team.name} className="h-4 w-auto max-w-[24px] object-contain shrink-0 opacity-80 animate-[rotateTrack_6s_linear_infinite]" />
                  )}
                  <span className="truncate text-[11px]" style={{ color: teamColor }}>{team?.shortName}</span>
                </div>

                {/* TYRE — colored circle */}
                <div className="flex items-center justify-center gap-1.5">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black shadow-sm animate-[rotateTrack_4s_linear_infinite]"
                    style={{
                      backgroundColor: getTyreCircleColor(pos.tyre),
                      color: pos.tyre === 'HARD' || pos.tyre === 'MEDIUM' ? '#000' : '#fff',
                    }}
                    title={`${pos.tyre} - ${pos.tyreAge} laps old`}
                  >
                    {pos.tyre[0]}
                  </div>
                  <span className="font-mono text-[9px] text-[#5a6070]">{pos.tyreAge}</span>
                </div>

                {/* LAP */}
                <div className="text-right font-mono text-[11px] text-[#5a6070] tabular-nums">
                  {pos.lap}
                </div>

                {/* GAP — color coded */}
                <div className={`text-right font-mono text-xs font-bold tabular-nums ${gapColor}`}>
                  {isLeader ? (
                    <span className="text-[#FFD700] text-[10px] font-black tracking-wider">LEADER</span>
                  ) : (
                    pos.gapToLeader
                  )}
                </div>

                {/* PITS */}
                <div className="text-center font-mono text-[11px] text-[#5a6070] tabular-nums">
                  {pos.pitStops}
                </div>

                {/* STATUS */}
                <div className="text-right">
                  <span className={`text-[9px] font-black font-mono px-2 py-0.5 rounded-sm tracking-wider ${
                    pos.status === 'RUNNING' ? 'bg-emerald-500/10 text-emerald-400' :
                    pos.status === 'PIT' ? 'bg-blue-500/15 text-blue-400' :
                    pos.status === 'DNF' || pos.status === 'OUT' ? 'bg-red-500/15 text-red-400' :
                    pos.status === 'DSQ' ? 'bg-orange-500/15 text-orange-400' :
                    'bg-white/5 text-[#5a6070]'
                  }`}>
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
