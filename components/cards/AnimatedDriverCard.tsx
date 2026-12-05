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
      className="group relative h-full rounded-2xl bg-[var(--w-surface)] border border-[var(--w-border)] flex flex-col justify-between overflow-hidden transition-all duration-150 hover:bg-[var(--w-raised)] hover:border-[var(--w-border-strong)]"
    >
      <div className="h-[3px] w-full" style={{ backgroundColor: teamColor }} />

      <div className="p-5 relative z-10 flex-1 flex flex-col">
        {/* Rank + Flag + Team */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#0b0405] border border-[var(--w-border)] text-xs font-bold font-mono text-white">
              P{rank}
            </span>
            <span className="text-lg" title={driver.nationality}>
              {driver.flagEmoji}
            </span>
          </div>

          <span
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[11px] font-semibold font-mono"
            style={{ backgroundColor: `${teamColor}16`, borderColor: `${teamColor}45`, color: teamColor }}
          >
            {team?.shortName || driver.team}
          </span>
        </div>

        {/* Driver portrait on crimson-black studio stage */}
        <div className="relative h-44 my-2 flex items-end justify-center overflow-hidden rounded-xl editorial-portrait-stage border border-[var(--w-border)]">
          {driver.imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={driver.imageUrl}
              alt={driver.name}
              className="h-44 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.8)] group-hover:scale-[1.03] transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="h-28 w-28 my-auto rounded-full bg-[var(--w-raised)] flex items-center justify-center text-2xl font-bold text-[var(--w-text-muted)] border border-[var(--w-border)]">
              {driver.abbreviation}
            </div>
          )}
        </div>

        {/* Identity */}
        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <div className="text-xs font-mono text-[var(--w-text-muted)] flex items-center gap-1.5">
              <span className="font-semibold text-[var(--w-text-secondary)]">{driver.abbreviation}</span>
              <span>&bull;</span>
              <span>#{driver.number}</span>
            </div>
            <div className="text-sm font-bold font-mono tabular-nums text-white">
              {points} <span className="text-[11px] font-normal text-[var(--w-text-muted)]">pts</span>
            </div>
          </div>

          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white leading-tight mt-1 group-hover:text-[#ff3b35] transition-colors">
            {driver.name}
          </h3>
        </div>

        {/* Career stats */}
        <div className="grid grid-cols-3 gap-2 mt-auto pt-4 text-center">
          <div className="bg-[#0b0405]/70 rounded-lg py-1.5 px-1 border border-[var(--w-border)]">
            <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">Podiums</div>
            <div className="text-xs font-bold font-mono tabular-nums text-white mt-0.5">{career?.podiums ?? 0}</div>
          </div>
          <div className="bg-[#0b0405]/70 rounded-lg py-1.5 px-1 border border-[var(--w-border)]">
            <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">GPs</div>
            <div className="text-xs font-bold font-mono tabular-nums text-white mt-0.5">
              {career ? (career.starts ?? career.raceStarts ?? 0) : '—'}
            </div>
          </div>
          <div className="bg-[#0b0405]/70 rounded-lg py-1.5 px-1 border border-[var(--w-border)]">
            <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">Titles</div>
            <div className="text-xs font-bold font-mono tabular-nums text-white mt-0.5 flex items-center justify-center gap-0.5">
              {career && (career.worldChampionships ?? career.championships ?? 0) > 0 ? (
                <>
                  <Trophy size={11} className="text-amber-400" />
                  <span>{career.worldChampionships ?? career.championships ?? 0}</span>
                </>
              ) : (
                <span>0</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-5 py-2.5 bg-[#120507] border-t border-[var(--w-border)] flex items-center justify-between text-xs font-mono font-semibold text-[var(--w-text-secondary)] group-hover:text-[#ff3b35] transition-colors">
        <span>Driver dossier</span>
        <ChevronRight size={14} />
      </div>
    </Link>
  );
}
