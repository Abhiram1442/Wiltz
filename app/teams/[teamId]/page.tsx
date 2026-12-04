import { notFound } from 'next/navigation';
import { TEAMS_2026, DRIVERS_2026, CONSTRUCTOR_STANDINGS_2026, DRIVER_STANDINGS_2026 } from '@/lib/f1-2026-data';
import { getTeamPrincipal } from '@/lib/team-principals';
import Link from 'next/link';
import { ArrowLeft, Gauge, Cpu, MapPin, Globe, Trophy, Users, Wrench, BarChart3, Flag, Calendar, BookOpen, Milestone, Briefcase } from 'lucide-react';

interface TeamPageProps {
  params: Promise<{ teamId: string }>;
}

export async function generateStaticParams() {
  return Object.keys(TEAMS_2026).map((id) => ({ teamId: id }));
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

  const standing = CONSTRUCTOR_STANDINGS_2026.find((s) => s.teamId === team.id);
  const teamDrivers = team.drivers.map((id) => DRIVERS_2026[id]).filter(Boolean);
  const teamColor = team.color || '#e10600';
  const principal = getTeamPrincipal(teamId);

  return (
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-20">
      {/* Team Color Top Bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: teamColor }} />

      {/* Hero Banner */}
      <div className="bg-white border-b border-[var(--w-border)]">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
          <Link href="/teams" className="inline-flex items-center gap-1.5 text-sm font-mono text-[var(--w-text-secondary)] hover:text-[var(--w-red)] mb-6 transition-colors">
            <ArrowLeft size={14} />
            All Constructors
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                {standing && (
                  <span className="px-3 py-1 rounded-lg font-bold font-mono text-sm bg-[var(--w-bg)] border border-[var(--w-border)] text-[var(--w-text)]">
                    P{standing.position}
                  </span>
                )}
                <span className="text-xs font-mono text-[var(--w-text-muted)] uppercase tracking-wider font-bold">
                  Constructor Dossier
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-[0.95]">
                {team.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-4 text-sm text-[var(--w-text-secondary)]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[var(--w-text-muted)]" />
                  {team.base}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe size={14} className="text-[var(--w-text-muted)]" />
                  {team.nationality}
                </span>
                {team.teamPrincipal && (
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-[var(--w-text-muted)]" />
                    {team.teamPrincipal}
                  </span>
                )}
              </div>

              {team.championships !== undefined && team.championships > 0 && (
                <div className="inline-flex items-center gap-1.5 mt-4 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold font-mono">
                  <Trophy size={13} className="text-amber-600" />
                  <span>{team.championships} World Constructor {team.championships === 1 ? 'Title' : 'Titles'}</span>
                </div>
              )}
            </div>

            {/* Car Showcase */}
            <div className="relative w-full lg:w-[420px] h-48 rounded-2xl overflow-hidden border border-[var(--w-border)] bg-[var(--w-bg)] shrink-0">
              <div
                className="absolute inset-0 opacity-20"
                style={{ background: `linear-gradient(135deg, ${teamColor}35 0%, transparent 65%)` }}
              />
              <div className="absolute inset-0 flex items-center justify-center pb-3">
                {team.carImageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={team.carImageUrl}
                    alt={`${team.name} 2026 car`}
                    className="animate-car-slide-in w-72 h-auto object-contain drop-shadow-[0_10px_18px_rgba(17,18,22,0.18)]"
                  />
                ) : (
                  <svg viewBox="0 0 240 80" className="w-64 h-auto opacity-30" fill="none">
                    <path
                      d="M15 52 L35 52 L42 42 L60 36 L85 30 L115 26 L155 24 L185 26 L198 32 L210 42 L218 52 L225 52"
                      stroke={teamColor}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="55" cy="55" r="10" stroke={teamColor} strokeWidth="2" opacity="0.5" />
                    <circle cx="195" cy="55" r="10" stroke={teamColor} strokeWidth="2" opacity="0.5" />
                  </svg>
                )}
              </div>

              <div className="absolute top-3 left-4 text-[10px] font-mono uppercase tracking-widest text-[var(--w-text-muted)] font-bold">
                {team.carImageUrl ? '2026 Spec Machine' : '2026 Car Concept'}
              </div>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[var(--w-text)]">
                <span className="font-bold flex items-center gap-1">
                  <Gauge size={12} className="text-[var(--w-red)]" /> {team.chassis}
                </span>
                <span className="text-[var(--w-text-secondary)] font-semibold flex items-center gap-1">
                  <Cpu size={12} /> {team.powerUnit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 space-y-8">
        {/* Technical Specifications */}
        <section className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[var(--w-border)] bg-[var(--w-bg)]/50 flex items-center gap-2">
            <Wrench size={14} className="text-[var(--w-red)]" />
            <h2 className="text-xs font-mono font-bold text-[var(--w-text-secondary)] uppercase tracking-widest">
              Technical Specifications
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--w-border)]">
            {[
              { label: 'Chassis', value: team.chassis, icon: Gauge },
              { label: 'Power Unit', value: team.powerUnit, icon: Cpu },
              { label: 'Base', value: team.base, icon: MapPin },
              { label: 'Nationality', value: team.nationality, icon: Globe },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="p-5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--w-text-muted)] uppercase tracking-wider font-bold mb-1.5">
                  <Icon size={11} />
                  <span>{label}</span>
                </div>
                <div className="text-sm font-bold text-[var(--w-text)]">{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 2026 Driver Lineup */}
        <section>
          <div className="section-header flex items-center gap-2">
            <Flag size={13} className="text-[var(--w-red)]" />
            2026 Driver Lineup
          </div>
          <div className={`grid gap-4 ${teamDrivers.length >= 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-1 max-w-md'}`}>
            {teamDrivers.map((driver) => {
              if (!driver) return null;
              const dStanding = DRIVER_STANDINGS_2026.find((s) => s.driverId === driver.id);
              return (
                <Link
                  key={driver.id}
                  href={`/drivers/${driver.id}`}
                  className="group bg-white border border-[var(--w-border)] rounded-2xl p-5 hover:border-[var(--w-border-strong)] hover:shadow-md transition-all flex items-center gap-5 shadow-sm"
                >
                  {driver.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={driver.imageUrl}
                      alt={driver.name}
                      className="w-20 h-20 rounded-xl object-cover object-top bg-[var(--w-bg)] border border-[var(--w-border)] shrink-0 group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-xl bg-[var(--w-bg)] flex items-center justify-center text-2xl font-bold border border-[var(--w-border)] shrink-0 text-[var(--w-text-secondary)]">
                      {driver.abbreviation}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{driver.flagEmoji}</span>
                      <span className="font-mono text-xs text-[var(--w-text-muted)] font-bold">#{driver.number}</span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-tight group-hover:text-[var(--w-red)] transition-colors">
                      {driver.name}
                    </h3>
                    <p className="text-xs text-[var(--w-text-secondary)] mt-0.5">{driver.nationality}</p>
                  </div>

                  {dStanding && (
                    <div className="text-right shrink-0">
                      <div className="font-bold text-2xl font-mono text-[var(--w-text)]">{dStanding.points}</div>
                      <div className="text-[10px] text-[var(--w-text-muted)] font-mono font-bold uppercase">PTS</div>
                      <div className="text-[11px] text-[var(--w-red)] font-mono font-semibold mt-0.5">P{dStanding.position}</div>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Constructor Championship Stats */}
        {standing && (
          <section className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[var(--w-border)] bg-[var(--w-bg)]/50 flex items-center gap-2">
              <BarChart3 size={14} className="text-[var(--w-red)]" />
              <h2 className="text-xs font-mono font-bold text-[var(--w-text-secondary)] uppercase tracking-widest">
                2026 Constructor Championship
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--w-border)]">
              {[
                { label: 'POINTS', value: standing.points.toString(), highlight: true },
                { label: 'WINS', value: standing.wins.toString() },
                { label: 'PODIUMS', value: standing.podiums.toString() },
                { label: 'POSITION', value: `P${standing.position}` },
              ].map(({ label, value, highlight }) => (
                <div key={label} className="p-6 text-center">
                  <div className={`text-3xl font-bold font-mono ${highlight ? 'text-[var(--w-red)]' : 'text-[var(--w-text)]'}`}>
                    {value}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--w-text-muted)] uppercase tracking-wider mt-1 font-bold">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Historical Championships */}
        {team.championships !== undefined && team.championships > 0 && (
          <section className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6">
            <div className="flex items-center gap-3.5">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-amber-200 shadow-xs">
                <Trophy size={22} className="text-amber-600" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-amber-800">{team.championships}</div>
                <div className="text-xs text-amber-700 font-mono font-bold uppercase tracking-wider">
                  World Constructor {team.championships === 1 ? 'Championship' : 'Championships'}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Team Principal */}
        {team.teamPrincipal && (
          <section className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
            <div className="h-1 w-full" style={{ backgroundColor: teamColor }} />
            <div className="p-6">
              <div className="section-header">Team Leadership</div>
              <div className="flex flex-col sm:flex-row gap-5">
                <div className="shrink-0">
                  {principal?.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={principal.imageUrl}
                      alt={principal.name}
                      className="w-24 h-24 rounded-xl object-cover object-top border border-[var(--w-border)] bg-[var(--w-bg)]"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-xl bg-[var(--w-bg)] flex items-center justify-center text-2xl font-bold border border-[var(--w-border)] text-[var(--w-text)]">
                      {team.teamPrincipal.split(' ').map((w) => w[0]).join('')}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-2xl font-extrabold uppercase text-[var(--w-text)] leading-tight">
                    {principal?.name || team.teamPrincipal}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--w-red)] mt-0.5">
                    {principal?.fullTitle || 'Team Principal'}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-[var(--w-text-secondary)]">
                    {principal?.nationality && (
                      <span className="flex items-center gap-1">
                        <Globe size={11} className="text-[var(--w-text-muted)]" />
                        {principal.nationality}
                      </span>
                    )}
                    {principal?.yearsAsTP && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold font-mono bg-[var(--w-bg)] border border-[var(--w-border)] text-[var(--w-text)]">
                        {principal.yearsAsTP}
                      </span>
                    )}
                  </div>

                  {principal?.bio && (
                    <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed mt-3">{principal.bio}</p>
                  )}

                  {principal?.previousRoles && principal.previousRoles.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[var(--w-border)]">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--w-text-muted)] uppercase tracking-wider font-bold mb-2">
                        <Briefcase size={10} />
                        <span>Previous Roles</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {principal.previousRoles.map((role) => (
                          <span
                            key={role}
                            className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-[var(--w-bg)] text-[var(--w-text-secondary)] border border-[var(--w-border)]"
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
          <section className="bg-white border border-[var(--w-border)] rounded-2xl overflow-hidden shadow-sm">
            <div className="h-1 w-full" style={{ backgroundColor: teamColor }} />
            <div className="p-6 md:p-8">
              <div className="section-header flex items-center gap-2">
                <BookOpen size={13} className="text-[var(--w-red)]" />
                About {team.shortName}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {team.founded && (
                  <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-xl p-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--w-text-muted)] uppercase tracking-wider font-bold mb-1.5">
                      <Calendar size={10} />
                      <span>Founded</span>
                    </div>
                    <div className="text-xl font-bold font-mono text-[var(--w-text)]">{team.founded}</div>
                  </div>
                )}
                {team.firstEntry && (
                  <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-xl p-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--w-text-muted)] uppercase tracking-wider font-bold mb-1.5">
                      <Flag size={10} />
                      <span>First F1 Entry</span>
                    </div>
                    <div className="text-xl font-bold font-mono text-[var(--w-text)]">{team.firstEntry}</div>
                  </div>
                )}
                {team.championships !== undefined && (
                  <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-xl p-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--w-text-muted)] uppercase tracking-wider font-bold mb-1.5">
                      <Trophy size={10} />
                      <span>Championships</span>
                    </div>
                    <div className={`text-xl font-bold font-mono ${team.championships > 0 ? 'text-amber-600' : 'text-[var(--w-text)]'}`}>
                      {team.championships}
                    </div>
                  </div>
                )}
              </div>

              {team.founded && team.firstEntry && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4 text-[10px] font-mono font-bold text-[var(--w-text-muted)] uppercase tracking-widest">
                    <Milestone size={12} />
                    <span>Key Milestones</span>
                  </div>
                  <div className="relative pl-6 border-l-2 space-y-4" style={{ borderColor: `${teamColor}50` }}>
                    <div className="relative">
                      <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 bg-white" style={{ borderColor: teamColor }} />
                      <div className="text-xs font-mono font-bold text-[var(--w-red)]">{team.founded}</div>
                      <div className="text-sm text-[var(--w-text-secondary)]">Team founded</div>
                    </div>
                    {team.firstEntry !== team.founded && (
                      <div className="relative">
                        <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 bg-white" style={{ borderColor: teamColor }} />
                        <div className="text-xs font-mono font-bold text-[var(--w-red)]">{team.firstEntry}</div>
                        <div className="text-sm text-[var(--w-text-secondary)]">First Formula 1 entry</div>
                      </div>
                    )}
                    {team.championships !== undefined && team.championships > 0 && (
                      <div className="relative">
                        <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 border-amber-500 bg-amber-100" />
                        <div className="text-xs font-mono font-bold text-amber-700">
                          {team.championships} {team.championships === 1 ? 'Title' : 'Titles'}
                        </div>
                        <div className="text-sm text-[var(--w-text-secondary)]">
                          World Constructor {team.championships === 1 ? 'Championship' : 'Championships'}
                        </div>
                      </div>
                    )}
                    <div className="relative">
                      <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2" style={{ borderColor: teamColor, backgroundColor: teamColor }} />
                      <div className="text-xs font-mono font-bold text-[var(--w-red)]">2026</div>
                      <div className="text-sm text-[var(--w-text-secondary)]">Current season &mdash; new era regulations</div>
                    </div>
                  </div>
                </div>
              )}

              <p className="text-sm leading-relaxed text-[var(--w-text-secondary)]">{team.about}</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
