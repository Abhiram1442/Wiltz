'use client';

import { useState } from 'react';
import { DRIVERS_2026, TEAMS_2026, DRIVER_STANDINGS_2026, CAREER_STATS_2026 } from '@/lib/f1-2026-data';
import { PageHeader } from '@/components/layout/PageHeader';
import { StaggeredGrid } from '@/components/layout/StaggeredGrid';
import { AnimatedDriverCard } from '@/components/cards/AnimatedDriverCard';
import { Users, Search } from 'lucide-react';

export default function DriversPage() {
  const [selectedTeam, setSelectedTeam] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const teams = ['ALL', ...Object.values(TEAMS_2026).map((t) => t.id)];
  const totalDrivers = DRIVER_STANDINGS_2026.length;

  const filteredStandings = DRIVER_STANDINGS_2026.filter((s) => {
    const driver = DRIVERS_2026[s.driverId];
    if (!driver) return false;
    const matchesTeam = selectedTeam === 'ALL' || driver.teamId === selectedTeam;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      driver.name.toLowerCase().includes(q) ||
      driver.nationality.toLowerCase().includes(q) ||
      driver.abbreviation.toLowerCase().includes(q);
    return matchesTeam && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-20">
      <PageHeader
        label="FIA Formula One World Championship"
        title="2026 Grid Lineup"
        description="Official driver roster, championship standings, career milestones, and editorial dossiers."
        icon={Users}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Team Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
            {teams.map((tId) => {
              const team = TEAMS_2026[tId];
              const active = selectedTeam === tId;
              return (
                <button
                  key={tId}
                  onClick={() => setSelectedTeam(tId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all shrink-0 border ${
                    active
                      ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                      : 'bg-[var(--w-bg)] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)]'
                  }`}
                >
                  {tId === 'ALL' ? 'All Constructors' : team?.shortName || tId}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-56 shrink-0">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--w-text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter driver..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[var(--w-bg)] border border-[var(--w-border)] text-xs text-[var(--w-text)] placeholder:text-[var(--w-text-muted)] focus:border-[var(--w-red)] focus:outline-none"
            />
          </div>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--w-text-secondary)]">
            <Users size={14} className="text-[var(--w-red)]" />
            <span>
              {selectedTeam === 'ALL' && !searchQuery
                ? `${totalDrivers} Active Competitors`
                : `Showing ${filteredStandings.length} of ${totalDrivers} Competitors`}
            </span>
          </div>
        </div>

        <StaggeredGrid className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStandings.map((s) => {
            const driver = DRIVERS_2026[s.driverId];
            const team = TEAMS_2026[s.teamId];
            const career = CAREER_STATS_2026[s.driverId];
            if (!driver) return null;

            return (
              <AnimatedDriverCard
                key={driver.id}
                driver={driver}
                team={team}
                rank={s.position}
                points={s.points}
                career={career}
              />
            );
          })}
        </StaggeredGrid>
      </div>
    </div>
  );
}
