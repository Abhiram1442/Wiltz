import { notFound } from 'next/navigation';
import { TEAMS_2026, DRIVERS_2026, CONSTRUCTOR_STANDINGS_2026, DRIVER_STANDINGS_2026 } from '@/lib/f1-2026-data';
import { getTeamPrincipal } from '@/lib/team-principals';
import Link from 'next/link';
import { ArrowLeft, Gauge, Cpu, MapPin, Globe, Trophy, Users, Wrench, BarChart3, Flag, Calendar, BookOpen, Milestone, Briefcase } from 'lucide-react';

interface TeamPageProps {
  params: Promise<{ teamId: string }>;
}

export async function generateStaticParams() {
  return Object.keys(TEAMS_2026).map(id => ({ teamId: id }));
}

export async function generateMetadata({ params }: TeamPageProps) {
  const { teamId } = await params;
  const team = TEAMS_2026[teamId];
  return { title: team ? `${team.name} — WILTZ F1` : 'Team — WILTZ F1' };
}

export default async function TeamProfilePage({ params }: TeamPageProps) {
  const { teamId } = await params;
  const team = TEAMS_2026[teamId];
  if (!team) notFound();

  const standing = CONSTRUCTOR_STANDINGS_2026.find(s => s.teamId === team.id);
  const teamDrivers = team.drivers.map(id => DRIVERS_2026[id]).filter(Boolean);
  const teamColor = team.color || '#e10600';
  const principal = getTeamPrincipal(teamId);

  return (
    <div className="min-h-screen theme-red text-white pb-20">
      {/* Team Color Top Bar */}
      <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${teamColor}, ${teamColor}66 80%, transparent)` }} />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-b from-[var(--w-surface)] to-[var(--w-bg)] border-b border-white/10 overflow-hidden">
        {/* Background team color aura */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-[120px] opacity-[0.08] pointer-events-none"
          style={{ backgroundColor: teamColor }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-[80px] opacity-[0.05] pointer-events-none"
          style={{ backgroundColor: teamColor }}
        />

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 relative z-10">
          <Link href="/teams" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={14} />
            All Teams
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                {standing && (
                  <span
                    className={`px-3 py-1.5 rounded-xl font-black font-mono text-sm ${
                      standing.position === 1
                        ? 'bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 border border-yellow-400/30 text-yellow-400'
                        : standing.position === 2
                          ? 'bg-gradient-to-br from-gray-300/15 to-gray-400/5 border border-gray-400/25 text-gray-300'
                          : standing.position === 3
                            ? 'bg-gradient-to-br from-amber-600/15 to-amber-700/5 border border-amber-600/25 text-amber-500'
                            : 'bg-black/60 border border-white/10 text-white/70'
                    }`}
                  >
                    P{standing.position}
                  </span>
                )}
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider font-bold">
                  Constructor
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
                {team.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-[#a1a8b3]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-gray-500" />
                  {team.base}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe size={13} className="text-gray-500" />
                  {team.nationality}
                </span>
                {team.teamPrincipal && (
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-gray-500" />
                    {team.teamPrincipal}
                  </span>
                )}
              </div>

              {team.championships !== undefined && team.championships > 0 && (
                <div className="flex items-center gap-1.5 mt-3 text-yellow-400 text-sm font-bold font-mono">
                  <Trophy size={14} className="fill-yellow-400" />
                  <span>{team.championships} World Constructor {team.championships === 1 ? 'Title' : 'Titles'}</span>
                </div>
              )}
            </div>

            {/* Car Showcase */}
            <div className="relative w-full lg:w-[420px] h-48 rounded-xl overflow-hidden border border-white/5 shrink-0">
              {/* Team color gradient background */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  background: `linear-gradient(135deg, ${teamColor}50 0%, transparent 40%, transparent 60%, ${teamColor}30 100%)`,
                }}
              />
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

              {/* Car image with entrance animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                {team.carImageUrl ? (
                  <div className="relative">
                    {/* Motion blur trail copy */}
                    <img
                      src={team.carImageUrl}
                      alt=""
                      aria-hidden="true"
                      className="motion-blur-trail w-72 h-auto object-contain absolute inset-0"
                    />
                    {/* Main car image */}
                    <img
                      src={team.carImageUrl}
                      alt={`${team.name} 2026 car`}
                      className="animate-car-slide-in w-72 h-auto object-contain drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)] relative z-10"
                    />
                  </div>
                ) : (
                  <svg viewBox="0 0 240 80" className="w-64 h-auto opacity-25" fill="none">
                    <path
                      d="M15 52 L35 52 L42 42 L60 36 L85 30 L115 26 L155 24 L185 26 L198 32 L210 42 L218 52 L225 52"
                      stroke={teamColor}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="55" cy="55" r="10" stroke={teamColor} strokeWidth="2" opacity="0.5" />
                    <circle cx="195" cy="55" r="10" stroke={teamColor} strokeWidth="2" opacity="0.5" />
                    <path d="M95 28 L108 16 L148 13 L165 20" stroke={teamColor} strokeWidth="2" opacity="0.4" />
                    <path d="M170 23 L218 20 L225 26" stroke={teamColor} strokeWidth="1.5" opacity="0.3" />
                    <path d="M60 36 L40 30 L15 32" stroke={teamColor} strokeWidth="1.5" opacity="0.3" />
                  </svg>
                )}
              </div>

              {/* Label */}
              <div className="absolute top-3 left-4 text-[9px] font-mono uppercase tracking-widest text-gray-600 font-bold relative z-20">
                {team.carImageUrl ? '2026 Car' : '2026 Car Concept'}
              </div>

              {/* Chassis + Power Unit */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider relative z-20">
                <span style={{ color: teamColor }} className="font-bold flex items-center gap-1">
                  <Gauge size={11} /> {team.chassis}
                </span>
                <span className="text-gray-400 font-bold flex items-center gap-1">
                  <Cpu size={11} /> {team.powerUnit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 space-y-8">
        {/* Technical Specifications */}
        <section className="bg-[#0D0F14]/90 backdrop-blur-xl border border-white/[0.08] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
            <Wrench size={14} className="text-gray-500" />
            <h2 className="text-xs font-bold text-[#a1a8b3] uppercase tracking-widest">Technical Specifications</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/5">
            {[
              { label: 'Chassis', value: team.chassis, icon: Gauge },
              { label: 'Power Unit', value: team.powerUnit, icon: Cpu },
              { label: 'Base', value: team.base, icon: MapPin },
              { label: 'Nationality', value: team.nationality, icon: Globe },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="p-5">
                <div className="flex items-center gap-1.5 text-[10px] text-[#a1a8b3] uppercase tracking-wider font-bold mb-1.5">
                  <Icon size={11} className="text-gray-500" />
                  <span>{label}</span>
                </div>
                <div className="text-sm font-bold text-white">{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 2026 Driver Lineup */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Flag size={14} className="text-gray-500" />
            <h2 className="text-xs font-bold text-[#a1a8b3] uppercase tracking-widest">2026 Driver Lineup</h2>
          </div>
          <div className={`grid gap-4 ${teamDrivers.length >= 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-1 max-w-md'}`}>
            {teamDrivers.map(driver => {
              if (!driver) return null;
              const dStanding = DRIVER_STANDINGS_2026.find(s => s.driverId === driver.id);
              return (
                <Link
                  key={driver.id}
                  href={`/drivers/${driver.id}`}
                  className="group bg-[#0D0F14]/90 backdrop-blur-xl border border-white/[0.08] rounded-xl p-5 hover:border-white/20 transition-all duration-300 flex items-center gap-5"
                  style={{
                    boxShadow: `inset 0 1px 0 0 ${teamColor}15`,
                  }}
                >
                  {driver.imageUrl ? (
                    <img
                      src={driver.imageUrl}
                      alt={driver.name}
                      className="w-20 h-20 rounded-xl object-cover object-top border border-white/10 shrink-0 shadow-lg group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div
                      className="w-20 h-20 rounded-xl flex items-center justify-center text-2xl font-black border border-white/10 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${teamColor}20, transparent)`,
                        color: teamColor,
                      }}
                    >
                      {driver.abbreviation}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{driver.flagEmoji}</span>
                      <span className="font-mono text-xs text-gray-400 font-bold">#{driver.number}</span>
                    </div>
                    <h3 className="font-black text-lg text-white leading-tight group-hover:text-[#e10600] transition-colors">
                      {driver.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">{driver.nationality}</p>
                  </div>

                  {dStanding && (
                    <div className="text-right shrink-0">
                      <div className="font-black text-2xl font-mono" style={{ color: teamColor }}>{dStanding.points}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">PTS</div>
                      <div className="text-[10px] text-gray-600 font-mono mt-0.5">P{dStanding.position}</div>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Constructor Championship Stats */}
        {standing && (
          <section className="bg-[#0D0F14]/90 backdrop-blur-xl border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
              <BarChart3 size={14} className="text-gray-500" />
              <h2 className="text-xs font-bold text-[#a1a8b3] uppercase tracking-widest">2026 Constructor Championship</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5">
              {[
                { label: 'POINTS', value: standing.points.toString(), accent: true },
                { label: 'WINS', value: standing.wins.toString() },
                { label: 'PODIUMS', value: standing.podiums.toString() },
                { label: 'POSITION', value: `P${standing.position}` },
              ].map(({ label, value, accent }) => (
                <div key={label} className="bg-[#0D0F14] p-6 text-center">
                  <div
                    className={`text-3xl font-black font-mono ${accent ? '' : 'text-white'}`}
                    style={accent ? { color: teamColor } : undefined}
                  >
                    {value}
                  </div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-1 font-bold">{label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Historical Championships */}
        {team.championships !== undefined && team.championships > 0 && (
          <section className="bg-gradient-to-r from-yellow-400/[0.04] to-transparent border border-yellow-400/10 rounded-xl p-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20">
                <Trophy size={22} className="text-yellow-400 fill-yellow-400/30" />
              </div>
              <div>
                <div className="text-2xl font-black font-mono text-yellow-400">{team.championships}</div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                  World Constructor {team.championships === 1 ? 'Championship' : 'Championships'}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Team Principal — Enhanced */}
        {team.teamPrincipal && (
          <section
            className="relative bg-[#0D0F14]/90 backdrop-blur-xl border border-white/[0.08] rounded-xl overflow-hidden"
            style={{ boxShadow: `0 0 60px -20px ${teamColor}10` }}
          >
            {/* Team color accent stripe */}
            <div
              className="h-1 w-full"
              style={{ background: `linear-gradient(90deg, ${teamColor}, ${teamColor}44 60%, transparent)` }}
            />

            {/* Background aura */}
            <div
              className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-[80px] opacity-[0.04] pointer-events-none"
              style={{ backgroundColor: teamColor }}
            />

            <div className="p-6 relative z-10">
              <div className="flex items-center gap-2 mb-5">
                <Users size={14} style={{ color: teamColor }} />
                <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: teamColor }}>
                  Team Leadership
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-5">
                {/* Principal image or initials */}
                <div className="shrink-0">
                  {principal?.imageUrl ? (
                    <img
                      src={principal.imageUrl}
                      alt={principal.name}
                      className="w-24 h-24 rounded-xl object-cover object-top border border-white/10 shadow-lg"
                    />
                  ) : (
                    <div
                      className="w-24 h-24 rounded-xl flex items-center justify-center text-3xl font-black border border-white/10"
                      style={{
                        background: `linear-gradient(135deg, ${teamColor}20, ${teamColor}05)`,
                        color: teamColor,
                      }}
                    >
                      {team.teamPrincipal.split(' ').map(w => w[0]).join('')}
                    </div>
                  )}
                </div>

                {/* Principal details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-black text-white leading-tight">
                    {principal?.name || team.teamPrincipal}
                  </h3>
                  <p className="text-sm font-bold mt-0.5" style={{ color: teamColor }}>
                    {principal?.fullTitle || 'Team Principal'}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-[#a1a8b3]">
                    {principal?.nationality && (
                      <span className="flex items-center gap-1">
                        <Globe size={11} className="text-gray-500" />
                        {principal.nationality}
                      </span>
                    )}
                    {principal?.yearsAsTP && (
                      <span
                        className="px-2 py-0.5 rounded-md text-[10px] font-bold font-mono border"
                        style={{
                          borderColor: `${teamColor}30`,
                          backgroundColor: `${teamColor}10`,
                          color: teamColor,
                        }}
                      >
                        {principal.yearsAsTP}
                      </span>
                    )}
                  </div>

                  {/* Bio */}
                  {principal?.bio && (
                    <p className="text-sm text-gray-400 leading-relaxed mt-3">
                      {principal.bio}
                    </p>
                  )}

                  {/* Previous Roles */}
                  {principal?.previousRoles && principal.previousRoles.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-white/5">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">
                        <Briefcase size={10} />
                        <span>Previous Roles</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {principal.previousRoles.map(role => (
                          <span
                            key={role}
                            className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-white/[0.04] text-gray-400 border border-white/[0.06]"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        {team.about && (
          <section
            className="relative bg-[#0D0F14]/90 backdrop-blur-xl border border-white/[0.08] rounded-xl overflow-hidden animate-fade-up"
            style={{
              boxShadow: `0 0 60px -20px ${teamColor}15`,
            }}
          >
            {/* Team color accent stripe at top */}
            <div
              className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, ${teamColor}, ${teamColor}66 60%, transparent)`,
              }}
            />

            {/* Background aura */}
            <div
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-[100px] opacity-[0.04] pointer-events-none"
              style={{ backgroundColor: teamColor }}
            />

            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-6">
                <BookOpen size={14} style={{ color: teamColor }} />
                <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: teamColor }}>
                  About {team.shortName}
                </h2>
              </div>

              {/* Key Facts Row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {team.founded && (
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-4">
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">
                      <Calendar size={10} />
                      <span>Founded</span>
                    </div>
                    <div className="text-xl font-black font-mono text-white">{team.founded}</div>
                  </div>
                )}
                {team.firstEntry && (
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-4">
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">
                      <Flag size={10} />
                      <span>First F1 Entry</span>
                    </div>
                    <div className="text-xl font-black font-mono text-white">{team.firstEntry}</div>
                  </div>
                )}
                {team.championships !== undefined && (
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-4">
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">
                      <Trophy size={10} />
                      <span>Championships</span>
                    </div>
                    <div className="text-xl font-black font-mono" style={{ color: team.championships > 0 ? '#ffd700' : 'white' }}>
                      {team.championships}
                    </div>
                  </div>
                )}
              </div>

              {/* Timeline Milestones */}
              {team.founded && team.firstEntry && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Milestone size={12} className="text-gray-500" />
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Key Milestones</span>
                  </div>
                  <div className="relative pl-6 border-l-2 space-y-4" style={{ borderColor: `${teamColor}30` }}>
                    <div className="relative">
                      <div
                        className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                        style={{ borderColor: teamColor, backgroundColor: `${teamColor}30` }}
                      />
                      <div className="text-xs font-mono font-bold" style={{ color: teamColor }}>{team.founded}</div>
                      <div className="text-sm text-gray-300">Team founded</div>
                    </div>
                    {team.firstEntry !== team.founded && (
                      <div className="relative">
                        <div
                          className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                          style={{ borderColor: teamColor, backgroundColor: `${teamColor}30` }}
                        />
                        <div className="text-xs font-mono font-bold" style={{ color: teamColor }}>{team.firstEntry}</div>
                        <div className="text-sm text-gray-300">First Formula 1 entry</div>
                      </div>
                    )}
                    {team.championships !== undefined && team.championships > 0 && (
                      <div className="relative">
                        <div
                          className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 border-yellow-400 bg-yellow-400/30"
                        />
                        <div className="text-xs font-mono font-bold text-yellow-400">
                          {team.championships} {team.championships === 1 ? 'Title' : 'Titles'}
                        </div>
                        <div className="text-sm text-gray-300">World Constructor {team.championships === 1 ? 'Championship' : 'Championships'}</div>
                      </div>
                    )}
                    <div className="relative">
                      <div
                        className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                        style={{ borderColor: teamColor, backgroundColor: teamColor }}
                      />
                      <div className="text-xs font-mono font-bold" style={{ color: teamColor }}>2026</div>
                      <div className="text-sm text-gray-300">Current season - new era regulations</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Team History */}
              <div className="relative">
                <p className="text-sm leading-relaxed text-[#a1a8b3]">
                  {team.about}
                </p>
              </div>

              {/* Team Principal Detail (compact) */}
              {team.teamPrincipal && (
                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black border border-white/10 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${teamColor}20, transparent)`,
                        color: teamColor,
                      }}
                    >
                      {team.teamPrincipal.split(' ').map(w => w[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-white">{principal?.name || team.teamPrincipal}</div>
                      <div className="text-xs text-gray-500">{principal?.fullTitle || 'Team Principal'}</div>
                    </div>
                    {principal?.yearsAsTP && (
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider" style={{ color: teamColor }}>
                        {principal.yearsAsTP}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
