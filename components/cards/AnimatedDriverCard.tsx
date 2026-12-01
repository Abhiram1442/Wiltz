'use client';

import { Driver, Team, DriverCareerStats } from '@/types/f1';
import Link from 'next/link';
import { Trophy, ChevronRight } from 'lucide-react';

interface AnimatedDriverCardProps {
  driver: Driver;
  team?: Team;
  rank: number;
  points: number;
  career?: DriverCareerStats;
}

export function AnimatedDriverCard({ driver, team, rank, points, career }: AnimatedDriverCardProps) {
  const teamColor = team?.color || '#e10600';

  return (
    <Link
      href={`/drivers/${driver.id}`}
      className="group relative rounded-xl bg-[var(--w-surface)] border border-[var(--w-border)] flex flex-col justify-between overflow-hidden transition-colors duration-160 hover:bg-[var(--w-raised)] hover:border-[rgba(238,240,245,0.12)]"
    >
      {/* Team color accent — solid 2px line */}
      <div className="h-[2px] w-full" style={{ backgroundColor: teamColor }} />

      <div className="p-5 relative z-10">
        {/* Rank + Flag + Team */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-black/40 border border-[var(--w-border)] text-xs font-medium font-mono text-[var(--w-text)]">
              P{rank}
            </span>
            <span className="text-lg" title={driver.nationality}>
              {driver.flagEmoji}
            </span>
          </div>

          <span
            className="px-2 py-0.5 rounded text-[11px] font-medium font-mono"
            style={{ color: teamColor }}
          >
            {team?.shortName || driver.team}
          </span>
        </div>

        {/* Driver portrait */}
        <div className="relative h-44 my-2 flex items-end justify-center overflow-hidden">
          {driver.imageUrl ? (
            <img
              src={driver.imageUrl}
              alt={driver.name}
              className="h-44 w-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
              loading="lazy"
            />
          ) : (
            <div className="h-32 w-32 rounded-full bg-white/5 flex items-center justify-center text-2xl font-medium text-white/30 border border-[var(--w-border)]">
              {driver.abbreviation}
            </div>
          )}
        </div>

        {/* Identity */}
        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <div className="text-[12px] font-mono text-[var(--w-text-muted)] flex items-center gap-1.5">
              <span>{driver.abbreviation}</span>
              <span className="text-white/20">&bull;</span>
              <span>#{driver.number}</span>
            </div>
            <div className="text-sm font-medium font-mono tabular-nums text-[var(--w-text)]">
              {points} <span className="text-[11px] text-[var(--w-text-muted)]">pts</span>
            </div>
          </div>

          <h3 className="text-lg font-medium text-[var(--w-text)] leading-tight mt-1">
            {driver.name}
          </h3>
        </div>

        {/* Career stats */}
        {career && (
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[var(--w-border)] text-center">
            <div className="bg-black/20 rounded-lg py-1.5 px-1">
              <div className="text-[11px] text-[var(--w-text-muted)]">Podiums</div>
              <div className="text-xs font-medium font-mono tabular-nums text-[var(--w-text)] mt-0.5">{career.podiums}</div>
            </div>
            <div className="bg-black/20 rounded-lg py-1.5 px-1">
              <div className="text-[11px] text-[var(--w-text-muted)]">GPs</div>
              <div className="text-xs font-medium font-mono tabular-nums text-[var(--w-text)] mt-0.5">{career.starts ?? career.raceStarts ?? 0}</div>
            </div>
            <div className="bg-black/20 rounded-lg py-1.5 px-1">
              <div className="text-[11px] text-[var(--w-text-muted)]">Titles</div>
              <div className="text-xs font-medium font-mono tabular-nums text-[var(--w-text)] mt-0.5 flex items-center justify-center gap-0.5">
                {(career.worldChampionships ?? career.championships ?? 0) > 0 ? (
                  <>
                    <Trophy size={11} className="text-[var(--w-text-muted)]" />
                    <span>{career.worldChampionships ?? career.championships ?? 0}</span>
                  </>
                ) : (
                  <span>0</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div className="px-5 py-2.5 bg-black/20 border-t border-[var(--w-border)] flex items-center justify-between text-[12px] font-normal text-[var(--w-text-muted)] relative z-10">
        <span>Profile</span>
        <ChevronRight size={14} />
      </div>
    </Link>
  );
}
