'use client';

import { Team, Driver } from '@/types/f1';
import Link from 'next/link';
import { Trophy, ChevronRight, Gauge, Cpu, Users } from 'lucide-react';

interface ConstructorCardProps {
  team: Team;
  rank: number;
  points: number;
  wins: number;
  podiums: number;
  drivers: Driver[];
  isTopThree?: boolean;
}

export function ConstructorCard({ team, rank, points, wins, podiums, drivers, isTopThree = false }: ConstructorCardProps) {
  const teamColor = team.color || '#e10600';

  return (
    <Link
      href={`/teams/${team.id}`}
      className="group relative rounded-2xl bg-white border border-[var(--w-border)] flex flex-col justify-between overflow-hidden transition-all duration-150 shadow-sm hover:shadow-md hover:border-[var(--w-border-strong)]"
    >
      <div className="h-[3px] w-full" style={{ backgroundColor: teamColor }} />

      <div className="p-5 relative z-10">
        {/* Header: Position + Points */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--w-bg)] border border-[var(--w-border)] font-bold font-mono text-sm text-[var(--w-text)]">
              P{rank}
            </span>
            <span className="text-xs font-mono text-[var(--w-text-muted)]">
              {team.nationality}
            </span>
          </div>

          <div className="text-right">
            <div className="text-xl font-bold font-mono tabular-nums text-[var(--w-text)]">
              {points}
            </div>
            <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">pts</div>
          </div>
        </div>

        {/* Car showcase */}
        <div className={`relative my-2 rounded-xl overflow-hidden border border-[var(--w-border)] bg-[var(--w-bg)] ${isTopThree ? 'h-32' : 'h-28'}`}>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `linear-gradient(135deg, ${teamColor}25 0%, transparent 65%)`,
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center pb-4">
            {team.carImageUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={team.carImageUrl}
                alt={`${team.shortName} 2026 car`}
                className="w-52 h-auto object-contain drop-shadow-[0_6px_12px_rgba(17,18,22,0.16)] group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                draggable={false}
              />
            ) : (
              <svg viewBox="0 0 200 60" className="w-44 h-auto opacity-30" fill="none">
                <path
                  d="M20 40 L35 40 L40 32 L55 28 L75 25 L95 22 L130 20 L155 22 L165 25 L175 32 L180 40 L185 40"
                  stroke={teamColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="50" cy="42" r="8" stroke={teamColor} strokeWidth="1.5" opacity="0.6" />
                <circle cx="160" cy="42" r="8" stroke={teamColor} strokeWidth="1.5" opacity="0.6" />
              </svg>
            )}
          </div>

          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-[var(--w-text-secondary)] z-10">
            <span className="flex items-center gap-1">
              <Gauge size={10} /> {team.chassis}
            </span>
            <span className="flex items-center gap-1">
              <Cpu size={10} /> {team.powerUnit}
            </span>
          </div>
        </div>

        {/* Team name */}
        <div className="mt-3">
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-tight group-hover:text-[var(--w-red)] transition-colors">
            {team.shortName}
          </h3>
          <p className="text-xs text-[var(--w-text-secondary)] mt-0.5 truncate">{team.name}</p>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--w-text-muted)] font-mono">W</span>
            <span className="font-mono font-bold text-[var(--w-text)]">{wins}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--w-text-muted)] font-mono">POD</span>
            <span className="font-mono font-bold text-[var(--w-text)]">{podiums}</span>
          </div>
          {team.championships !== undefined && team.championships > 0 && (
            <div className="flex items-center gap-1 text-[var(--w-text-secondary)] font-mono font-bold ml-auto">
              <Trophy size={12} className="text-amber-500" />
              <span>{team.championships}</span>
            </div>
          )}
        </div>

        {/* Driver lineup */}
        <div className="mt-4 pt-3 border-t border-[var(--w-border)]">
          <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] mb-2 flex items-center gap-1.5">
            <Users size={10} />
            <span>2026 drivers</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {drivers.map((driver) => (
              <div
                key={driver.id}
                className="flex items-center gap-2 p-2 rounded-lg bg-[var(--w-bg)] border border-[var(--w-border)]"
              >
                {driver.imageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={driver.imageUrl}
                    alt={driver.name}
                    className="w-7 h-7 rounded-full object-cover object-top bg-white border border-[var(--w-border)]"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[var(--w-raised)] flex items-center justify-center text-[10px] font-bold font-mono text-[var(--w-text-secondary)]">
                    {driver.abbreviation}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--w-text)] truncate">
                    {driver.name.split(' ').pop()}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--w-text-muted)]">
                    #{driver.number}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 bg-[var(--w-bg)]/60 border-t border-[var(--w-border)] flex items-center justify-between text-xs font-mono font-semibold text-[var(--w-text-secondary)] group-hover:text-[var(--w-red)] transition-colors">
        <span>Constructor dossier</span>
        <ChevronRight size={14} />
      </div>
    </Link>
  );
}
