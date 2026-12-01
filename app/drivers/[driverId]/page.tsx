import { notFound } from 'next/navigation';
import { DRIVERS_2026, TEAMS_2026, DRIVER_STANDINGS_2026, CAREER_STATS_2026 } from '@/lib/f1-2026-data';
import { DRIVER_PROFILES } from '@/lib/driver-profiles';
import { PointsBar } from '@/components/layout/PointsBar';
import Link from 'next/link';
import {
  ArrowLeft, Trophy, Zap, ChevronRight, User, Award, Flag,
  MapPin, Ruler, Weight, Globe2, Heart, Gamepad2, GraduationCap,
  Users, Baby, Milestone, Car,
} from 'lucide-react';

const DRIVER_BIOS: Record<string, string> = {
  ANT: 'The youngest World Championship leader in F1 history. The Italian prodigy made his F1 debut in 2026 with Mercedes and immediately dominated, winning 9 of the first 21 races.',
  VER: 'Four-time World Champion who dominated 2021-2024. Now racing with number 3 after Norris took the #1 as 2025 champion.',
  HAM: 'Seven-time World Champion and the most successful driver in F1 history. Joined Ferrari in 2026 after a legendary stint at Mercedes.',
  NOR: '2025 World Champion and the first McLaren title since 2008. Racing with #1 in 2026.',
  LEC: 'Monegasque star and consistent front-runner at Ferrari.',
  RUS: 'A quick and analytical racer who has been a regular podium contender at Mercedes since 2022, with multiple Grand Prix victories to his name.',
  PIA: 'The 2021 F3 and 2022 F2 champion who transitioned seamlessly into F1. A composed and fast racer for McLaren with race wins already on his record.',
  HAD: 'The 2024 F2 runner-up who earned his Red Bull Racing seat for 2026. A member of the Red Bull junior programme making his rookie season count.',
  LAW: 'New Zealander who impressed in stints at AlphaTauri and RB before securing a full-time seat. Known for his racecraft and composure under pressure.',
  GAS: 'Former AlphaTauri race winner and Red Bull driver who rebuilt his career at Alpine. A consistent points scorer with over 160 Grand Prix starts.',
  LIN: 'Red Bull junior and 2025 F2 frontrunner who stepped up to F1 with RB for 2026, making him one of the youngest drivers on the grid.',
  COL: 'Argentine racer who made his F1 debut with Williams in 2024 and moved to Alpine for 2026. A rising star from South America.',
  BEA: 'British talent who made memorable substitute appearances for Ferrari and Haas before landing a full-time seat. A Ferrari Driver Academy graduate.',
  BOR: 'The 2024 F2 champion from Brazil who joined Audi for their maiden F1 season. A methodical racer with strong junior pedigree.',
  HUL: 'One of the most experienced drivers on the grid with over 230 starts. Known for his qualifying speed and consistency across multiple teams.',
  SAI: 'A four-time Grand Prix winner who moved to Williams for 2026 after successful stints at McLaren and Ferrari.',
  OCO: 'French racer and Grand Prix winner who joined Haas for 2026 after racing for Alpine. A determined competitor with over a decade in the F1 paddock.',
  ALO: 'Two-time World Champion and the most experienced driver in F1 history with over 400 race starts. Still competing at the highest level with Aston Martin.',
  ALB: 'Thai-British racer who rebuilt his F1 career at Williams after racing for Red Bull. Known for extracting strong results from midfield machinery.',
  STR: 'Canadian racer and podium finisher who has been a mainstay at Aston Martin. The son of team owner Lawrence Stroll.',
  TSU: 'Japanese driver who has been a consistent presence for the Red Bull junior team since 2021. A fiery competitor with strong race pace.',
  PER: 'Mexican Grand Prix winner and former Red Bull Racing driver. Joined the new Cadillac team for their debut F1 season in 2026.',
};

function getDriverBio(driverId: string): string {
  if (DRIVER_BIOS[driverId]) return DRIVER_BIOS[driverId];
  const driver = DRIVERS_2026[driverId];
  const career = CAREER_STATS_2026[driverId];
  if (driver && career) {
    return `${driver.nationality} driver racing for ${driver.team} with ${career.raceStarts ?? 0} career starts and ${career.wins} wins.`;
  }
  if (driver) {
    return `${driver.nationality} driver currently racing for ${driver.team} in the 2026 FIA Formula One World Championship.`;
  }
  return '';
}

interface DriverPageProps {
  params: Promise<{ driverId: string }>;
}

export async function generateStaticParams() {
  return Object.keys(DRIVERS_2026).map(id => ({ driverId: id }));
}

export async function generateMetadata({ params }: DriverPageProps) {
  const { driverId } = await params;
  const driver = DRIVERS_2026[driverId.toUpperCase()];
  return { title: driver ? `${driver.name} — Wiltz F1` : 'Driver — Wiltz F1' };
}

export default async function DriverProfilePage({ params }: DriverPageProps) {
  const { driverId } = await params;
  const driver = DRIVERS_2026[driverId.toUpperCase()];
  if (!driver) notFound();

  const team = TEAMS_2026[driver.teamId];
  const standing = DRIVER_STANDINGS_2026.find(s => s.driverId === driver.id);
  const career = CAREER_STATS_2026[driver.id];
  const leaderPoints = DRIVER_STANDINGS_2026[0]?.points ?? 402;
  const bio = getDriverBio(driver.id);
  const profile = DRIVER_PROFILES[driver.id];
  const teamColor = team?.color || '#e10600';

  return (
    <div className="min-h-screen theme-red text-[#eef0f5] bg-[var(--w-bg)] pb-20">
      {/* Back link */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
        <Link href="/drivers" className="inline-flex items-center gap-1.5 text-sm text-[#6b7280] hover:text-white transition-colors duration-150">
          <ArrowLeft size={14} />
          All drivers
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div
          className="relative rounded-2xl overflow-hidden border border-[var(--w-border)] bg-[var(--w-surface)]"
          style={{ borderLeftColor: teamColor, borderLeftWidth: 4 }}
        >
          <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-4xl">{driver.flagEmoji}</span>
                <span className="text-[12px] text-[#a3a9b8]">{driver.nationality}</span>
                {driver.dateOfBirth && (
                  <span className="text-[12px] text-[#6b7280]">b. {driver.dateOfBirth}</span>
                )}
                <span
                  className="px-2 py-0.5 rounded text-[11px] font-mono font-medium border"
                  style={{
                    borderColor: `${teamColor}40`,
                    backgroundColor: `${teamColor}12`,
                    color: teamColor,
                  }}
                >
                  #{driver.number}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-medium text-white tracking-tight leading-none">
                {driver.name}
              </h1>
              <p className="text-[15px] mt-2 font-medium" style={{ color: teamColor }}>{team?.name}</p>
              <p className="text-[13px] text-[#6b7280] mt-1">{team?.chassis} &middot; {team?.powerUnit}</p>

              {standing && (
                <div className="flex items-center gap-6 mt-5">
                  <div>
                    <div className="text-2xl font-semibold text-white font-mono tabular-nums">P{standing.position}</div>
                    <div className="text-[11px] text-[#6b7280]">Championship</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-white font-mono tabular-nums">{standing.points}</div>
                    <div className="text-[11px] text-[#6b7280]">Points</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-white font-mono tabular-nums">{standing.wins}</div>
                    <div className="text-[11px] text-[#6b7280]">Wins</div>
                  </div>
                </div>
              )}
            </div>

            {driver.imageUrl && (
              <div className="shrink-0 relative">
                <img
                  src={driver.imageUrl}
                  alt={driver.name}
                  className="h-48 md:h-64 w-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)]"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Biography */}
      {bio && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
            <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-4">
              <User size={14} className="text-[#6b7280]" />
              About the driver
            </h2>
            <p className="text-[15px] leading-relaxed text-[#a3a9b8]">
              {bio}
            </p>
          </div>
        </div>
      )}

      {/* Personal Info */}
      {profile && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
            <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-5">
              <MapPin size={14} className="text-[#6b7280]" />
              Personal info
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              <div className="bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={12} className="text-[#6b7280]" />
                  <span className="text-[11px] text-[#6b7280]">Hometown</span>
                </div>
                <div className="text-sm font-medium text-white">{profile.hometown}</div>
              </div>

              <div className="bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <Ruler size={12} className="text-[#6b7280]" />
                  <span className="text-[11px] text-[#6b7280]">Height</span>
                </div>
                <div className="text-sm font-medium text-white">{profile.height}</div>
              </div>

              <div className="bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <Weight size={12} className="text-[#6b7280]" />
                  <span className="text-[11px] text-[#6b7280]">Weight</span>
                </div>
                <div className="text-sm font-medium text-white">{profile.weight}</div>
              </div>

              <div className="bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <Globe2 size={12} className="text-[#6b7280]" />
                  <span className="text-[11px] text-[#6b7280]">Languages</span>
                </div>
                <div className="text-sm font-medium text-white">{profile.personalDetails.languages.join(', ')}</div>
              </div>

              {profile.personalDetails.nickname && (
                <div className="bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={12} className="text-[#6b7280]" />
                    <span className="text-[11px] text-[#6b7280]">Nickname</span>
                  </div>
                  <div className="text-sm font-medium" style={{ color: teamColor }}>&ldquo;{profile.personalDetails.nickname}&rdquo;</div>
                </div>
              )}

              <div className="col-span-2 sm:col-span-2 lg:col-span-3 bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <Gamepad2 size={12} className="text-[#6b7280]" />
                  <span className="text-[11px] text-[#6b7280]">Hobbies and interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.personalDetails.hobbies.map((hobby) => (
                    <span
                      key={hobby}
                      className="px-2.5 py-1 rounded text-[12px] font-medium bg-white/[0.04] border border-[var(--w-border)] text-[#a3a9b8]"
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>

              {profile.personalDetails.education && (
                <div className="col-span-2 sm:col-span-1 bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3.5">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap size={12} className="text-[#6b7280]" />
                    <span className="text-[11px] text-[#6b7280]">Education</span>
                  </div>
                  <div className="text-sm font-medium text-white">{profile.personalDetails.education}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Family & Background */}
      {profile && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
            <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-5">
              <Users size={14} className="text-[#6b7280]" />
              Family and background
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                {profile.family.father && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-[var(--w-raised)] border border-[var(--w-border)] flex items-center justify-center shrink-0">
                      <User size={12} className="text-[#6b7280]" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#6b7280]">Father</div>
                      <div className="text-sm text-white">{profile.family.father}</div>
                    </div>
                  </div>
                )}

                {profile.family.mother && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-[var(--w-raised)] border border-[var(--w-border)] flex items-center justify-center shrink-0">
                      <Heart size={12} className="text-[#6b7280]" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#6b7280]">Mother</div>
                      <div className="text-sm text-white">{profile.family.mother}</div>
                    </div>
                  </div>
                )}

                {profile.family.siblings && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-[var(--w-raised)] border border-[var(--w-border)] flex items-center justify-center shrink-0">
                      <Users size={12} className="text-[#6b7280]" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#6b7280]">Siblings</div>
                      <div className="text-sm text-white">{profile.family.siblings}</div>
                    </div>
                  </div>
                )}

                {profile.family.partner && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-[var(--w-raised)] border border-[var(--w-border)] flex items-center justify-center shrink-0">
                      <Heart size={12} className="text-[#6b7280]" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#6b7280]">Partner</div>
                      <div className="text-sm text-white">{profile.family.partner}</div>
                    </div>
                  </div>
                )}

                {profile.family.children && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-[var(--w-raised)] border border-[var(--w-border)] flex items-center justify-center shrink-0">
                      <Baby size={12} className="text-[#6b7280]" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#6b7280]">Children</div>
                      <div className="text-sm text-white">{profile.family.children}</div>
                    </div>
                  </div>
                )}
              </div>

              {profile.family.familyBackground && (
                <div
                  className="h-full rounded-lg p-4 border border-[var(--w-border)] bg-[var(--w-raised)]"
                >
                  <div className="text-[11px] text-[#6b7280] mb-2">Background</div>
                  <p className="text-sm leading-relaxed text-[#a3a9b8]">{profile.family.familyBackground}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Career Timeline */}
      {profile && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
            <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-6">
              <Milestone size={14} className="text-[#6b7280]" />
              Career timeline
            </h2>

            <div className="relative pl-6 border-l-2 space-y-5" style={{ borderColor: `${teamColor}30` }}>
              {profile.careerHistory.juniorFormulae.map((achievement) => (
                <div key={achievement} className="relative">
                  <div
                    className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                    style={{ borderColor: `${teamColor}60`, backgroundColor: `${teamColor}20` }}
                  />
                  <div className="text-[11px] text-[#6b7280]">Junior formula</div>
                  <div className="text-sm text-white font-medium">{achievement}</div>
                </div>
              ))}

              <div className="relative">
                <div
                  className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                  style={{ borderColor: teamColor, backgroundColor: `${teamColor}40` }}
                />
                <div className="text-[12px] font-mono font-medium" style={{ color: teamColor }}>F1 debut</div>
                <div className="text-sm text-white font-medium">{profile.careerHistory.f1Debut}</div>
              </div>

              {profile.careerHistory.previousTeams.map((teamEntry) => (
                <div key={teamEntry} className="relative">
                  <div
                    className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                    style={{ borderColor: `${teamColor}60`, backgroundColor: `${teamColor}20` }}
                  />
                  <div className="flex items-center gap-2">
                    <Car size={12} className="text-[#6b7280]" />
                    <span className="text-sm text-white font-medium">{teamEntry}</span>
                  </div>
                </div>
              ))}

              <div className="relative">
                <div
                  className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2"
                  style={{ borderColor: teamColor, backgroundColor: teamColor }}
                />
                <div className="text-[12px] font-mono font-medium" style={{ color: teamColor }}>2026 — Present</div>
                <div className="text-sm text-white font-medium">{team?.name}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Racing Style & Career Highlight */}
      {profile && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
              <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-4">
                <Zap size={14} className="text-[#6b7280]" />
                Racing style
              </h2>
              <p className="text-[15px] leading-relaxed text-[#a3a9b8]">{profile.careerHistory.racingStyle}</p>
            </div>

            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
              <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-4">
                <Trophy size={14} className="text-[#6b7280]" />
                Career highlight
              </h2>
              <p className="text-[15px] leading-relaxed text-white font-medium">
                {profile.careerHistory.careerHighlight}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="grid sm:grid-cols-2 gap-4">
          {/* 2026 Season */}
          {standing && (
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
              <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-4">
                <Flag size={14} className="text-[#6b7280]" />
                2026 season
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Position', value: `P${standing.position}` },
                  { label: 'Points', value: standing.points.toString() },
                  { label: 'Wins', value: standing.wins.toString() },
                  { label: 'Podiums', value: standing.podiums.toString() },
                  { label: 'Poles', value: (standing.poles ?? 0).toString() },
                  { label: 'Fastest laps', value: (standing.fastestLaps ?? 0).toString() },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3">
                    <div className="text-lg font-medium text-white font-mono tabular-nums">{value}</div>
                    <div className="text-[11px] text-[#6b7280] mt-1">{label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--w-border)]">
                <div className="flex items-center justify-between text-[11px] text-[#6b7280] font-medium mb-2">
                  <span>Points vs leader ({leaderPoints} pts)</span>
                  <span className="text-white font-mono tabular-nums">{Math.round((standing.points / leaderPoints) * 100)}%</span>
                </div>
                <PointsBar points={standing.points} maxPoints={leaderPoints} color={teamColor} />
              </div>
            </div>
          )}

          {/* Career Stats */}
          {career && (
            <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6">
              <h2 className="flex items-center gap-2 text-[12px] font-mono text-[#6b7280] mb-4">
                <Award size={14} className="text-[#6b7280]" />
                Career statistics
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Starts', value: (career.starts ?? career.raceStarts ?? 0).toString() },
                  { label: 'Wins', value: career.wins.toString() },
                  { label: 'Podiums', value: career.podiums.toString() },
                  { label: 'Poles', value: (career.poles ?? career.polePositions ?? 0).toString() },
                  { label: 'Fastest laps', value: career.fastestLaps.toString() },
                  { label: 'Championships', value: (career.championships ?? career.worldChampionships ?? 0).toString() },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center bg-[var(--w-raised)] border border-[var(--w-border)] rounded-lg p-3">
                    <div className="text-lg font-medium text-white font-mono tabular-nums">{value}</div>
                    <div className="text-[11px] text-[#6b7280] mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {!career && !standing && (
          <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-8 text-center text-[#6b7280] mt-6">
            <p>Full statistics for this driver are not available yet.</p>
          </div>
        )}

        {/* Team Link */}
        {team && (
          <Link
            href={`/teams/${driver.teamId}`}
            className="group mt-6 flex items-center justify-between p-5 rounded-xl bg-[var(--w-surface)] border border-[var(--w-border)] hover:border-[rgba(238,240,245,0.12)] transition-colors duration-150"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-medium text-sm"
                style={{ backgroundColor: teamColor, color: team.textColor }}
              >
                {team.shortName.slice(0, 2)}
              </div>
              <div>
                <div className="font-medium text-white">{team.name}</div>
                <div className="text-[12px] text-[#6b7280]">{team.base} &middot; {team.chassis}</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-[#6b7280]" />
          </Link>
        )}
      </div>
    </div>
  );
}
