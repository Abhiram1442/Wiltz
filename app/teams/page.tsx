import { TEAMS_2026, DRIVERS_2026, CONSTRUCTOR_STANDINGS_2026 } from '@/lib/f1-2026-data';
import { PageHeader } from '@/components/layout/PageHeader';
import { StaggeredGrid } from '@/components/layout/StaggeredGrid';
import { ConstructorCard } from '@/components/cards/ConstructorCard';

export const metadata = {
  title: '2026 Constructors — WILTZ F1',
  description: '2026 Formula 1 constructors championship standings, team profiles, chassis specifications, and driver lineups for all 11 teams.',
};

export default function TeamsPage() {
  const standings = CONSTRUCTOR_STANDINGS_2026;

  return (
    <div className="min-h-screen text-white pb-20">
      <PageHeader
        label="Constructors Championship"
        title="2026 Constructors"
        description="Championship standings, team specifications, power unit manufacturers, factory bases, and driver pairings for the 2026 FIA Formula One World Championship."
        accentColor="#00d2be"
      />

      {/* Top 3 Constructors - Featured */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-2">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d2be]" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00d2be]">
            Top 3 Constructors
          </span>
        </div>
        <StaggeredGrid className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6">
          {standings.slice(0, 3).map((s) => {
            const team = TEAMS_2026[s.teamId];
            if (!team) return null;
            const teamDrivers = team.drivers.map(id => DRIVERS_2026[id]).filter(Boolean);

            return (
              <ConstructorCard
                key={team.id}
                team={team}
                rank={s.position}
                points={s.points}
                wins={s.wins}
                podiums={s.podiums}
                drivers={teamDrivers}
                isTopThree
              />
            );
          })}
        </StaggeredGrid>
      </div>

      {/* Remaining Constructors */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-10">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500">
            Midfield & Newcomers
          </span>
        </div>
        <StaggeredGrid className="grid sm:grid-cols-1 lg:grid-cols-2 gap-5">
          {standings.slice(3).map((s) => {
            const team = TEAMS_2026[s.teamId];
            if (!team) return null;
            const teamDrivers = team.drivers.map(id => DRIVERS_2026[id]).filter(Boolean);

            return (
              <ConstructorCard
                key={team.id}
                team={team}
                rank={s.position}
                points={s.points}
                wins={s.wins}
                podiums={s.podiums}
                drivers={teamDrivers}
              />
            );
          })}
        </StaggeredGrid>
      </div>
    </div>
  );
}
