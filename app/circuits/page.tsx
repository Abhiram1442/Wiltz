import { CIRCUITS_2026 } from '@/lib/f1-2026-data';
import { PageHeader } from '@/components/layout/PageHeader';
import { StaggeredGrid } from '@/components/layout/StaggeredGrid';
import { CircuitCard } from '@/components/cards/CircuitCard';
import { Compass } from 'lucide-react';

export const metadata = {
  title: '2026 Circuits — WILTZ F1',
  description: 'All 2026 FIA Formula One World Championship circuits — track lengths, lap records, corner profiles, and race distances.',
};

export default function CircuitsPage() {
  const circuits = Object.values(CIRCUITS_2026);

  return (
    <div className="min-h-screen theme-red text-white pb-20">
      <PageHeader
        label="Global Championship Venues"
        title="2026 Circuits"
        description="Track telemetry, circuit geometry, lap records, race distances, and corner profiles for every venue on the 2026 calendar."
        accentColor="#e10600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-[var(--w-text-muted)]">
            <Compass size={14} className="text-[var(--w-text-secondary)]" />
            <span>{circuits.length} World Championship Venues</span>
          </div>
        </div>

        <StaggeredGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {circuits.map((circuit) => (
            <CircuitCard key={circuit.id} circuit={circuit} />
          ))}
        </StaggeredGrid>
      </div>
    </div>
  );
}
