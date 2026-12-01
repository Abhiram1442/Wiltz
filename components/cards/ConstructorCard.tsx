'use client';

import { Team, Driver } from '@/types/f1';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trophy, ChevronRight, Gauge, Cpu, MapPin, Users } from 'lucide-react';
import { useState, useCallback } from 'react';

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
  const router = useRouter();
  const [isDrivingOff, setIsDrivingOff] = useState(false);

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (!team.carImageUrl) return; // let normal navigation happen
    e.preventDefault();
    setIsDrivingOff(true);
    setTimeout(() => {
      router.push(`/teams/${team.id}`);
    }, 450);
  }, [team.id, team.carImageUrl, router]);

  return (
    <Link
      href={`/teams/${team.id}`}
      onClick={handleClick}
      className={`group relative rounded-2xl flex flex-col justify-between overflow-hidden border transition-all duration-300 hover:-translate-y-1 ${
        isTopThree
          ? 'border-white/15 hover:border-white/30'
          : 'border-white/[0.08] hover:border-white/20'
      }`}
      style={{
        background: 'linear-gradient(135deg, #0D0F14 0%, #0a0c10 50%, #07080a 100%)',
        boxShadow: isTopThree
          ? `0 0 40px -10px ${teamColor}25, 0 10px 30px -15px rgba(0,0,0,0.6)`
          : `0 10px 30px -15px ${teamColor}15`,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 50px -8px ${teamColor}40, 0 20px 40px -15px rgba(0,0,0,0.7)`; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = isTopThree ? `0 0 40px -10px ${teamColor}25, 0 10px 30px -15px rgba(0,0,0,0.6)` : `0 10px 30px -15px ${teamColor}15`; }}
    >
      {/* Top Brand Stripe */}
      <div
        className="h-1.5 w-full relative z-20"
        style={{
          background: `linear-gradient(90deg, ${teamColor}, ${teamColor}88 70%, transparent)`,
        }}
      />

      {/* Podium badge for top 3 */}
      {isTopThree && (
        <div className={`absolute top-4 right-4 z-30 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
          rank === 1
            ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black shadow-[0_0_16px_rgba(234,179,8,0.4)]'
            : rank === 2
              ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-black shadow-[0_0_12px_rgba(156,163,175,0.3)]'
              : 'bg-gradient-to-br from-amber-600 to-amber-700 text-black shadow-[0_0_12px_rgba(217,119,6,0.3)]'
        }`}>
          {rank === 1 ? '1st' : rank === 2 ? '2nd' : '3rd'}
        </div>
      )}

      {/* Atmospheric Radial Aura */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-[0.07] group-hover:opacity-[0.18] transition-opacity duration-700 pointer-events-none"
        style={{ backgroundColor: teamColor }}
      />

      <div className="p-6 relative z-10">
        {/* Header: Position + Nationality */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <span
              className={`flex items-center justify-center w-10 h-10 rounded-xl font-black font-mono text-sm ${
                rank === 1
                  ? 'bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 border border-yellow-400/30 text-yellow-400'
                  : rank === 2
                    ? 'bg-gradient-to-br from-gray-300/15 to-gray-400/5 border border-gray-400/25 text-gray-300'
                    : rank === 3
                      ? 'bg-gradient-to-br from-amber-600/15 to-amber-700/5 border border-amber-600/25 text-amber-500'
                      : 'bg-black/60 border border-white/10 text-white/70'
              }`}
            >
              {rank}
            </span>
            <div>
              <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                {team.nationality}
              </span>
              {team.base && (
                <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-0.5">
                  <MapPin size={9} />
                  <span>{team.base}</span>
                </div>
              )}
            </div>
          </div>

          {/* Points Display */}
          <div className="text-right">
            <div className="text-2xl font-black font-mono" style={{ color: teamColor }}>
              {points}
            </div>
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              PTS
            </div>
          </div>
        </div>

        {/* Car Image Section */}
        <div className={`car-hover-container relative my-3 rounded-xl overflow-hidden border border-white/5 group-hover:border-white/10 transition-all ${isTopThree ? 'h-36' : 'h-28'}`}>
          {/* Team color gradient background */}
          <div
            className="absolute inset-0 opacity-[0.12] group-hover:opacity-[0.2] transition-opacity duration-500"
            style={{
              background: `linear-gradient(135deg, ${teamColor}40 0%, transparent 50%, ${teamColor}20 100%)`,
            }}
          />
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          {/* Speed lines (visible on hover) */}
          <div className="speed-lines">
            <div className="speed-line" />
            <div className="speed-line" />
            <div className="speed-line" />
            <div className="speed-line" />
          </div>

          {/* Car image or fallback silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            {team.carImageUrl ? (
              <img
                src={team.carImageUrl}
                alt={`${team.shortName} 2026 car`}
                className={`car-image w-52 h-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)] ${
                  isDrivingOff ? 'animate-car-drive-off' : ''
                }`}
                loading="lazy"
                draggable={false}
              />
            ) : (
              <svg viewBox="0 0 200 60" className="w-48 h-auto opacity-20 group-hover:opacity-30 transition-opacity duration-500 group-hover:translate-x-2" fill="none">
                <path
                  d="M20 40 L35 40 L40 32 L55 28 L75 25 L95 22 L130 20 L155 22 L165 25 L175 32 L180 40 L185 40"
                  stroke={teamColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="50" cy="42" r="8" stroke={teamColor} strokeWidth="1.5" opacity="0.6" />
                <circle cx="160" cy="42" r="8" stroke={teamColor} strokeWidth="1.5" opacity="0.6" />
                <path d="M80 24 L90 15 L120 13 L135 18" stroke={teamColor} strokeWidth="1.5" opacity="0.4" />
                <path d="M140 20 L180 18 L185 22" stroke={teamColor} strokeWidth="1" opacity="0.3" />
              </svg>
            )}
          </div>

          {/* Car shadow */}
          <div className="car-shadow" />

          {/* Chassis + Power Unit info */}
          <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider relative z-10">
            <span className="font-bold flex items-center gap-1 text-gray-400">
              <Gauge size={10} /> {team.chassis}
            </span>
            <span className="text-gray-500 font-bold flex items-center gap-1">
              <Cpu size={10} /> {team.powerUnit}
            </span>
          </div>
        </div>

        {/* Team Name */}
        <div className="mt-4">
          <h3 className="text-xl font-black text-white tracking-tight leading-tight group-hover:text-[#e10600] transition-colors">
            {team.shortName}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{team.name}</p>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-4 mt-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 font-bold">W</span>
            <span className="font-mono font-black text-white">{wins}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 font-bold">POD</span>
            <span className="font-mono font-black text-white">{podiums}</span>
          </div>
          {team.championships !== undefined && team.championships > 0 && (
            <div className="flex items-center gap-1 text-yellow-400 font-mono font-bold ml-auto">
              <Trophy size={11} className="fill-yellow-400" />
              <span>{team.championships}</span>
            </div>
          )}
        </div>

        {/* Driver Lineup */}
        <div className="mt-4 pt-4 border-t border-white/5">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Users size={10} />
            <span>2026 Driver Lineup</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {drivers.map((driver) => (
              <div
                key={driver.id}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] border border-white/5 group-hover:border-white/10 transition"
              >
                {driver.imageUrl ? (
                  <img
                    src={driver.imageUrl}
                    alt={driver.name}
                    className="w-7 h-7 rounded-full object-cover object-top bg-white/5 border border-white/10"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold font-mono text-white/60">
                    {driver.abbreviation}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {driver.name.split(' ').pop()}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500">
                    #{driver.number}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-6 py-3 bg-black/30 border-t border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500 group-hover:text-gray-300 transition relative z-10">
        <span>View Team Profile</span>
        <ChevronRight size={14} className="text-[#e10600] transform group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
