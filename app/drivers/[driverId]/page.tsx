import { notFound } from 'next/navigation';
import { DRIVERS_2026, TEAMS_2026, DRIVER_STANDINGS_2026, CAREER_STATS_2026 } from '@/lib/f1-2026-data';
import { PointsBar } from '@/components/layout/PointsBar';
import Link from 'next/link';
import { ArrowLeft, Trophy, Zap, ChevronRight, User, Award, Flag, Timer } from 'lucide-react';

// ------------------------------------------------------------------
// Driver Biographies
// ------------------------------------------------------------------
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

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------
interface DriverPageProps {
  params: Promise<{ driverId: string }>;
}

export async function generateStaticParams() {
  return Object.keys(DRIVERS_2026).map(id => ({ driverId: id }));
}

export async function generateMetadata({ params }: DriverPageProps) {
  const { driverId } = await params;
  const driver = DRIVERS_2026[driverId.toUpperCase()];
  return { title: driver ? `${driver.name} — WILTZ F1` : 'Driver — WILTZ F1' };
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

  return (
    <div className="min-h-screen text-white pb-20">
      {/* Back link */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
        <Link href="/drivers" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors">
          <ArrowLeft size={14} />
          All Drivers
        </Link>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Cinematic Hero Banner                                               */}
      {/* ------------------------------------------------------------------ */}
      <div className="animate-fade-up">
        <div
          className="relative max-w-7xl mx-auto px-4 md:px-8 mt-6 rounded-2xl overflow-hidden border border-white/[0.08]"
          style={{
            borderLeftColor: team?.color,
            borderLeftWidth: 4,
            background: `linear-gradient(135deg, #0e1015 0%, ${team?.color}08 50%, #14171f 100%)`,
          }}
        >
          {/* Giant ghosted number watermark */}
          <div
            className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 font-black italic text-[10rem] md:text-[16rem] select-none pointer-events-none font-mono leading-none"
            style={{ color: `${team?.color}0A` }}
          >
            {driver.number}
          </div>

          {/* Team color gradient glow */}
          <div
            className="absolute top-0 left-0 w-80 h-full opacity-20 pointer-events-none"
            style={{ background: `linear-gradient(to right, ${team?.color || '#e10600'}, transparent)` }}
          />

          {/* Subtle bottom-right accent */}
          <div
            className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none"
            style={{ backgroundColor: team?.color }}
          />

          <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Text side */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-4xl">{driver.flagEmoji}</span>
                <span className="text-xs text-gray-400 font-semibold">{driver.nationality}</span>
                {driver.dateOfBirth && (
                  <span className="text-xs text-gray-600">b. {driver.dateOfBirth}</span>
                )}
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border"
                  style={{
                    borderColor: `${team?.color}40`,
                    backgroundColor: `${team?.color}15`,
                    color: team?.color,
                  }}
                >
                  #{driver.number}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none">
                {driver.name}
              </h1>
              <p className="text-lg mt-2 font-bold" style={{ color: team?.color }}>{team?.name}</p>
              <p className="text-sm text-gray-500 mt-1">{team?.chassis} &middot; {team?.powerUnit}</p>

              {standing && (
                <div className="flex items-center gap-6 mt-5">
                  <div>
                    <div className="text-3xl font-black text-[#e10600]">P{standing.position}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Championship</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-[#00d2be] font-mono">{standing.points}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Points</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-white font-mono">{standing.wins}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Wins</div>
                  </div>
                </div>
              )}
            </div>

            {/* Driver portrait */}
            {driver.imageUrl && (
              <div className="shrink-0 relative">
                <img
                  src={driver.imageUrl}
                  alt={driver.name}
                  className="h-48 md:h-64 w-auto object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.8)]"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] opacity-60 blur-[1px]"
                  style={{ backgroundColor: team?.color }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* About the Driver (Biography)                                        */}
      {/* ------------------------------------------------------------------ */}
      {bio && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
              <User size={14} className="text-[#00d2be]" />
              About the Driver
            </h2>
            <p className="text-[15px] leading-relaxed text-gray-300">
              {bio}
            </p>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Stats Section                                                       */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="grid sm:grid-cols-2 gap-6">
          {/* 2026 Season */}
          {standing && (
            <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '100ms' }}>
              <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
                <Flag size={14} className="text-[#e10600]" />
                2026 Season
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'POSITION', value: `P${standing.position}`, accent: true },
                  { label: 'POINTS', value: standing.points.toString() },
                  { label: 'WINS', value: standing.wins.toString() },
                  { label: 'PODIUMS', value: standing.podiums.toString() },
                  { label: 'POLES', value: (standing.poles ?? 0).toString() },
                  { label: 'FASTEST LAPS', value: (standing.fastestLaps ?? 0).toString() },
                ].map(({ label, value, accent }) => (
                  <div key={label} className="text-center bg-[#0a0c10] border border-white/[0.06] rounded-xl p-3">
                    <div className={`text-xl font-black ${accent ? 'text-[#e10600]' : 'text-white'}`}>{value}</div>
                    <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-1 font-bold">{label}</div>
                  </div>
                ))}
              </div>

              {/* Points bar relative to leader */}
              <div className="mt-5 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">
                  <span>Points vs Leader ({leaderPoints} PTS)</span>
                  <span className="text-white font-mono">{Math.round((standing.points / leaderPoints) * 100)}%</span>
                </div>
                <PointsBar points={standing.points} maxPoints={leaderPoints} color={team?.color || '#e10600'} />
              </div>
            </div>
          )}

          {/* Career Stats */}
          {career && (
            <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '200ms' }}>
              <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
                <Award size={14} className="text-yellow-400" />
                Career Statistics
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'STARTS', value: (career.starts ?? career.raceStarts ?? 0).toString() },
                  { label: 'WINS', value: career.wins.toString() },
                  { label: 'PODIUMS', value: career.podiums.toString() },
                  { label: 'POLES', value: (career.poles ?? career.polePositions ?? 0).toString() },
                  { label: 'FASTEST LAPS', value: career.fastestLaps.toString() },
                  { label: 'CHAMPIONSHIPS', value: (career.championships ?? career.worldChampionships ?? 0).toString(), accent: (career.championships ?? career.worldChampionships ?? 0) > 0 },
                ].map(({ label, value, accent }) => (
                  <div key={label} className="text-center bg-[#0a0c10] border border-white/[0.06] rounded-xl p-3">
                    <div className={`text-xl font-black ${accent ? 'text-yellow-400' : 'text-white'}`}>{value}</div>
                    <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-1 font-bold">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* No stats note */}
        {!career && !standing && (
          <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 text-center text-gray-500 mt-6">
            <p>Full statistics for this driver are not available yet.</p>
          </div>
        )}

        {/* Team Link Card */}
        {team && (
          <Link
            href={`/teams/${driver.teamId}`}
            className="animate-fade-up group mt-6 flex items-center justify-between p-5 rounded-2xl bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#e10600]/40 transition-all"
            style={{ animationDelay: '300ms' }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
                style={{ backgroundColor: team.color, color: team.textColor }}
              >
                {team.shortName.slice(0, 2)}
              </div>
              <div>
                <div className="font-bold text-white group-hover:text-[#e10600] transition-colors">{team.name}</div>
                <div className="text-xs text-gray-500">{team.base} &middot; {team.chassis}</div>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-500 group-hover:text-[#e10600] group-hover:translate-x-1 transition-all" />
          </Link>
        )}
      </div>
    </div>
  );
}
