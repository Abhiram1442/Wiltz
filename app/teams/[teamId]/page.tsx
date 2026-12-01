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
  return { title: team ? `${team.name} — Wiltz F1` : 'Team — Wiltz F1' };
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
    <div className="min-h-screen text-white pb-20">
      {/* Team color top bar */}
      <div className="h-[2px] w-full" style={{ backgroundColor: teamColor }} />

      {/* Hero */}
      <div className="relative bg-[#101218] border-b border-white/[0.08] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 relative z-10">
          <Link href="/teams" className="inline-flex items-center gap-1.5 text-sm text-[#6b7280] hover:text-white mb-6 transition-colors duration-150">
            <ArrowLeft size={14} />
            All teams
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                {standing && (
                  <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white font-mono text-sm font-medium">
                    P{standing.position}
                  </span>
                )}
                <span className="text-[12px] font-mono text-[#6b7280]">
                  Constructor
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-white leading-none">
                {team.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-[#a3a9b8]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#6b7280]" />
                  {team.base}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe size={13} className="text-[#6b7280]" />
                  {team.nationality}
                </span>
                {team.teamPrincipal && (
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-[#6b7280]" />
                    {team.teamPrincipal}
                  </span>
                )}
              </div>

              {team.championships !== undefined && team.championships > 0 && (
                <div className="flex items-center gap-1.5 mt-3 text-sm font-medium font-mono">
                  <Trophy size={14} className="text-[#ffd700]" />
                  <span className="text-[#ffd700]">{team.championships}</span>
                  <span className="text-[#a3a9b8]">World Constructor {team.championships === 1 ? 'Title' : 'Titles'}</span>
                </div>
              )}
            </div>

            {/* Car showcase */}
            <div className="relative w-full lg:w-[420px] h-48 rounded-xl overflow-hidden border border-white/[0.08] bg-[#0a0b0f] shrink-0">
              <div className="absolute inset-0 flex items-center justify-center">
                {team.carImageUrl ? (
                  <img
                    src={team.carImageUrl}
                    alt={`${team.name} 2026 car`}
                    className="animate-car-slide-in w-72 h-auto object-contain drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
                  />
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

              <div className="absolute top-3 left-4 text-[11px] font-mono text-[#6b7280] relative z-20">
                {team.carImageUrl ? '2026 car' : '2026 car concept'}
              </div>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono relative z-20">
                <span style={{ color: teamColor }} className="font-medium flex items-center gap-1">
                  <Gauge size={11} /> {team.chassis}
                </span>
                <span className="text-[#6b7280] font-medium flex items-center gap-1">
                  <Cpu size={11} /> {team.powerUnit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 space-y-8">
        {/* Technical specifications */}
        <section className="bg-[#101218] border border-white/[0.08] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/[0.06] flex items-center gap-2">
            <Wrench size={14} className="text-[#6b7280]" />
            <h2 className="text-[12px] font-mono text-[#6b7280]">Technical specifications</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/[0.06]">
            {[
              { label: 'Chassis', value: team.chassis, icon: Gauge },
              { label: 'Power unit', value: team.powerUnit, icon: Cpu },
              { label: 'Base', value: team.base, icon: MapPin },
              { label: 'Nationality', value: team.nationality, icon: Globe },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="p-5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280] mb-1.5">
                  <Icon size={11} className="text-[#6b7280]" />
                  <span>{label}</span>
                </div>
                <div className="text-sm font-medium text-white">{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 2026 driver lineup */}
        <section>
          <h2 className="text-[12px] font-mono text-[#6b7280] flex items-center gap-2 mb-4">
            <Flag size={14} className="text-[#6b7280]" />
            2026 driver lineup
          </h2>
          <div className={`grid gap-4 ${teamDrivers.length >= 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-1 max-w-md'}`}>
            {teamDrivers.map(driver => {
              if (!driver) return null;
              const dStanding = DRIVER_STANDINGS_2026.find(s => s.driverId === driver.id);
              return (
                <Link
                  key={driver.id}
                  href={`/drivers/${driver.id}`}
                  className="group bg-[#101218] border border-white/[0.08] rounded-xl p-5 hover:border-[rgba(238,240,245,0.12)] transition-colors duration-150 flex items-center gap-5"
                >
                  {driver.imageUrl ? (
                    <img
                      src={driver.imageUrl}
                      alt={driver.name}
                      className="w-20 h-20 rounded-xl object-cover object-top border border-white/[0.08] shrink-0"
                    />
                  ) : (
                    <div
                      className="w-20 h-20 rounded-xl flex items-center justify-center text-2xl font-medium border border-white/[0.08] shrink-0 bg-white/[0.03]"
                      style={{ color: teamColor }}
                    >
                      {driver.abbreviation}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{driver.flagEmoji}</span>
                      <span className="font-mono text-[12px] text-[#6b7280]">#{driver.number}</span>
                    </div>
                    <h3 className="font-medium text-lg text-white leading-tight">
                      {driver.name}
                    </h3>
                    <p className="text-[12px] text-[#6b7280] mt-0.5">{driver.nationality}</p>
                  </div>

                  {dStanding && (
                    <div className="text-right shrink-0">
                      <div className="font-semibold text-2xl font-mono text-white">{dStanding.points}</div>
                      <div className="text-[11px] text-[#6b7280]">pts</div>
                      <div className="text-[11px] text-[#6b7280] font-mono mt-0.5">P{dStanding.position}</div>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Constructor championship stats */}
        {standing && (
          <section className="bg-[#101218] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.06] flex items-center gap-2">
              <BarChart3 size={14} className="text-[#6b7280]" />
              <h2 className="text-[12px] font-mono text-[#6b7280]">2026 constructor championship</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/[0.04]">
              {[
                { label: 'Points', value: standing.points.toString() },
                { label: 'Wins', value: standing.wins.toString() },
                { label: 'Podiums', value: standing.podiums.toString() },
                { label: 'Position', value: `P${standing.position}` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-[#101218] p-6 text-center">
                  <div className="text-3xl font-semibold font-mono text-white tabular-nums">
                    {value}
                  </div>
                  <div className="text-[11px] text-[#6b7280] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Historical championships */}
        {team.championships !== undefined && team.championships > 0 && (
          <section className="bg-[#101218] border border-white/[0.08] rounded-xl p-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <Trophy size={22} className="text-[#ffd700]" />
              </div>
              <div>
                <div className="text-2xl font-semibold font-mono text-[#ffd700] tabular-nums">{team.championships}</div>
                <div className="text-[12px] text-[#6b7280]">
                  World Constructor {team.championships === 1 ? 'Championship' : 'Championships'}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Team principal */}
        {team.teamPrincipal && (
          <section className="bg-[#101218] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="h-[2px] w-full" style={{ backgroundColor: teamColor }} />

            <div className="p-6">
              <h2 className="text-[12px] font-mono text-[#6b7280] flex items-center gap-2 mb-5">
                <Users size={14} className="text-[#6b7280]" />
                Team leadership
              </h2>

              <div className="flex flex-col sm:flex-row gap-5">
                <div className="shrink-0">
                  {principal?.imageUrl ? (
                    <img
                      src={principal.imageUrl}
                      alt={principal.name}
                      className="w-24 h-24 rounded-xl object-cover object-top border border-white/[0.08]"
                    />
                  ) : (
                    <div
                      className="w-24 h-24 rounded-xl flex items-center justify-center text-3xl font-medium border border-white/[0.08] bg-white/[0.03]"
                      style={{ color: teamColor }}
                    >
                      {team.teamPrincipal.split(' ').map(w => w[0]).join('')}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-medium text-white leading-tight">
                    {principal?.name || team.teamPrincipal}
                  </h3>
                  <p className="text-sm font-medium mt-0.5" style={{ color: teamColor }}>
                    {principal?.fullTitle || 'Team Principal'}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[12px] text-[#a3a9b8]">
                    {principal?.nationality && (
                      <span className="flex items-center gap-1">
                        <Globe size={11} className="text-[#6b7280]" />
                        {principal.nationality}
                      </span>
                    )}
                    {principal?.yearsAsTP && (
                      <span
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium border"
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

                  {principal?.bio && (
                    <p className="text-sm text-[#a3a9b8] leading-relaxed mt-3">
                      {principal.bio}
                    </p>
                  )}

                  {principal?.previousRoles && principal.previousRoles.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-white/[0.06]">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280] mb-2">
                        <Briefcase size={10} />
                        <span>Previous roles</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {principal.previousRoles.map(role => (
                          <span
                            key={role}
                            className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-white/[0.04] text-[#a3a9b8] border border-white/[0.06]"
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

        {/* About */}
        {team.about && (
          <section className="bg-[#101218] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="h-[2px] w-full" style={{ backgroundColor: teamColor }} />

            <div className="p-6 md:p-8">
              <h2 className="text-[12px] font-mono text-[#6b7280] flex items-center gap-2 mb-6">
                <BookOpen size={14} className="text-[#6b7280]" />
                About {team.shortName}
              </h2>

              {/* Key facts */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {team.founded && (
                  <div className="bg-[#0a0b0f] border border-white/[0.06] rounded-lg p-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280] mb-2">
                      <Calendar size={10} />
                      <span>Founded</span>
                    </div>
                    <div className="text-xl font-semibold font-mono text-white tabular-nums">{team.founded}</div>
                  </div>
                )}
                {team.firstEntry && (
                  <div className="bg-[#0a0b0f] border border-white/[0.06] rounded-lg p-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280] mb-2">
                      <Flag size={10} />
                      <span>First F1 entry</span>
                    </div>
                    <div className="text-xl font-semibold font-mono text-white tabular-nums">{team.firstEntry}</div>
                  </div>
                )}
                {team.championships !== undefined && (
                  <div className="bg-[#0a0b0f] border border-white/[0.06] rounded-lg p-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280] mb-2">
                      <Trophy size={10} />
                      <span>Championships</span>
                    </div>
                    <div className={`text-xl font-semibold font-mono tabular-nums ${team.championships > 0 ? 'text-[#ffd700]' : 'text-white'}`}>
                      {team.championships}
                    </div>
                  </div>
                )}
              </div>

              {/* Timeline milestones */}
              {team.founded && team.firstEntry && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Milestone size={12} className="text-[#6b7280]" />
                    <span className="text-[11px] text-[#6b7280]">Key milestones</span>
                  </div>
                  <div className="relative pl-6 border-l-2 space-y-4" style={{ borderColor: `${teamColor}30` }}>
                    <div className="relative">
                      <div
                        className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                        style={{ borderColor: teamColor, backgroundColor: `${teamColor}30` }}
                      />
                      <div className="text-[12px] font-mono font-medium" style={{ color: teamColor }}>{team.founded}</div>
                      <div className="text-sm text-[#a3a9b8]">Team founded</div>
                    </div>
                    {team.firstEntry !== team.founded && (
                      <div className="relative">
                        <div
                          className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                          style={{ borderColor: teamColor, backgroundColor: `${teamColor}30` }}
                        />
                        <div className="text-[12px] font-mono font-medium" style={{ color: teamColor }}>{team.firstEntry}</div>
                        <div className="text-sm text-[#a3a9b8]">First Formula 1 entry</div>
                      </div>
                    )}
                    {team.championships !== undefined && team.championships > 0 && (
                      <div className="relative">
                        <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 border-[#ffd700] bg-[#ffd700]/30" />
                        <div className="text-[12px] font-mono font-medium text-[#ffd700]">
                          {team.championships} {team.championships === 1 ? 'Title' : 'Titles'}
                        </div>
                        <div className="text-sm text-[#a3a9b8]">World Constructor {team.championships === 1 ? 'Championship' : 'Championships'}</div>
                      </div>
                    )}
                    <div className="relative">
                      <div
                        className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                        style={{ borderColor: teamColor, backgroundColor: teamColor }}
                      />
                      <div className="text-[12px] font-mono font-medium" style={{ color: teamColor }}>2026</div>
                      <div className="text-sm text-[#a3a9b8]">Current season — new era regulations</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Team history text */}
              <p className="text-sm leading-relaxed text-[#a3a9b8]">
                {team.about}
              </p>

              {/* Team principal compact */}
              {team.teamPrincipal && (
                <div className="mt-6 pt-6 border-t border-white/[0.06]">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium border border-white/[0.08] shrink-0 bg-white/[0.03]"
                      style={{ color: teamColor }}
                    >
                      {team.teamPrincipal.split(' ').map(w => w[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">{principal?.name || team.teamPrincipal}</div>
                      <div className="text-[12px] text-[#6b7280]">{principal?.fullTitle || 'Team Principal'}</div>
                    </div>
                    {principal?.yearsAsTP && (
                      <div className="text-[11px] font-mono font-medium" style={{ color: teamColor }}>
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
