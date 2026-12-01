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
      className="group relative rounded-xl bg-[var(--w-surface)] border border-[var(--w-border)] flex flex-col justify-between overflow-hidden transition-colors duration-160 hover:bg-[var(--w-raised)] hover:border-[rgba(238,240,245,0.12)]"
    >
      {/* Team color accent */}
      <div className="h-[2px] w-full" style={{ backgroundColor: teamColor }} />

      <div className="p-5 relative z-10">
        {/* Header: Position + Points */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-black/40 border border-[var(--w-border)] font-medium font-mono text-sm text-[var(--w-text)]">
              {rank}
            </span>
            <div>
              <span className="text-[11px] font-mono text-[var(--w-text-muted)]">
                {team.nationality}
              </span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xl font-medium font-mono tabular-nums" style={{ color: teamColor }}>
              {points}
            </div>
            <div className="text-[10px] text-[var(--w-text-muted)]">pts</div>
          </div>
        </div>

        {/* Car image */}
        <div className={`relative my-2 rounded-lg overflow-hidden border border-[var(--w-border)] ${isTopThree ? 'h-32' : 'h-24'}`}>
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              background: `linear-gradient(135deg, ${teamColor}30 0%, transparent 60%)`,
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            {team.carImageUrl ? (
              <img
                src={team.carImageUrl}
                alt={`${team.shortName} 2026 car`}
                className="w-48 h-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                loading="lazy"
                draggable={false}
              />
            ) : (
              <svg viewBox="0 0 200 60" className="w-44 h-auto opacity-15" fill="none">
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

          {/* Chassis + Power Unit */}
          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-[var(--w-text-muted)] z-10">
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
          <h3 className="text-lg font-medium text-[var(--w-text)] leading-tight">
            {team.shortName}
          </h3>
          <p className="text-[11px] text-[var(--w-text-muted)] mt-0.5 truncate">{team.name}</p>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--w-text-muted)]">W</span>
            <span className="font-mono font-medium text-[var(--w-text)]">{wins}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--w-text-muted)]">Pod</span>
            <span className="font-mono font-medium text-[var(--w-text)]">{podiums}</span>
          </div>
          {team.championships !== undefined && team.championships > 0 && (
            <div className="flex items-center gap-1 text-[var(--w-text-secondary)] font-mono font-medium ml-auto">
              <Trophy size={11} className="text-yellow-400" />
              <span>{team.championships}</span>
            </div>
          )}
        </div>

        {/* Driver lineup */}
        <div className="mt-4 pt-3 border-t border-[var(--w-border)]">
          <div className="text-[10px] text-[var(--w-text-muted)] mb-2 flex items-center gap-1.5">
            <Users size={10} />
            <span>2026 drivers</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {drivers.map((driver) => (
              <div
                key={driver.id}
                className="flex items-center gap-2 p-2 rounded-lg bg-black/20 border border-[var(--w-border)]"
              >
                {driver.imageUrl ? (
                  <img
                    src={driver.imageUrl}
                    alt={driver.name}
                    className="w-7 h-7 rounded-full object-cover object-top bg-white/5 border border-[var(--w-border)]"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-medium font-mono text-[var(--w-text-muted)]">
                    {driver.abbreviation}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--w-text)] truncate">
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
      <div className="px-5 py-2.5 bg-black/20 border-t border-[var(--w-border)] flex items-center justify-between text-[12px] text-[var(--w-text-muted)] relative z-10">
        <span>Team profile</span>
        <ChevronRight size={14} />
      </div>
    </Link>
  );
}
