import { notFound } from 'next/navigation';
import { LEGENDS, getLegend } from '@/lib/legends-data';
import Link from 'next/link';
import { ArrowLeft, Trophy, Award, Flag, Quote, Star, Zap, Users, BookOpen } from 'lucide-react';

interface LegendPageProps {
  params: Promise<{ legendId: string }>;
}

export async function generateStaticParams() {
  return LEGENDS.map((l) => ({ legendId: l.id }));
}

export async function generateMetadata({ params }: LegendPageProps) {
  const { legendId } = await params;
  const legend = getLegend(legendId);
  return { title: legend ? `${legend.name} — WILTZ F1 Legends` : 'Legend — WILTZ F1' };
}

function getInkAccent(hex: string): string {
  const normalized = hex.toLowerCase();
  if (normalized === '#eef0f5' || normalized === '#ffffff' || normalized === '#ffd700') {
    return '#b58500';
  }
  return hex;
}

export default async function LegendProfilePage({ params }: LegendPageProps) {
  const { legendId } = await params;
  const legend = getLegend(legendId);
  if (!legend) notFound();

  const accent = getInkAccent(legend.color);

  const lifespan = legend.dateOfDeath
    ? `${legend.dateOfBirth} — ${legend.dateOfDeath}`
    : `Born ${legend.dateOfBirth}`;

  const initials = legend.name
    .split(' ')
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('');

  return (
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-20">
      {/* Back link */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
        <Link href="/history" className="inline-flex items-center gap-1.5 text-sm font-mono text-[var(--w-text-secondary)] hover:text-[var(--w-red)] transition-colors">
          <ArrowLeft size={14} />
          Back to Archive
        </Link>
      </div>

      {/* Editorial Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div
          className="relative rounded-2xl overflow-hidden border border-[var(--w-border)] bg-white shadow-sm"
          style={{ borderLeftColor: accent, borderLeftWidth: 5 }}
        >
          <div
            className="hidden md:block absolute right-10 top-1/2 -translate-y-1/2 font-display font-extrabold italic text-[14rem] select-none pointer-events-none leading-none opacity-[0.04]"
            style={{ color: accent }}
          >
            {legend.titles}x
          </div>

          <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-4xl">{legend.flagEmoji}</span>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--w-text-secondary)] font-semibold">
                  {legend.nationality}
                </span>
                <span className="text-xs font-mono text-[var(--w-text-muted)]">{lifespan}</span>
                <span
                  className="px-2.5 py-1 rounded text-[11px] font-mono font-bold border"
                  style={{
                    borderColor: `${accent}40`,
                    backgroundColor: `${accent}12`,
                    color: accent,
                  }}
                >
                  {legend.titles}x World Champion
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-[0.95]">
                {legend.name}
              </h1>
              <p className="text-sm text-[var(--w-text-secondary)] mt-2">{legend.birthplace}</p>

              <div className="grid grid-cols-4 gap-4 max-w-md mt-6 pt-5 border-t border-[var(--w-border)]">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono" style={{ color: accent }}>
                    {legend.stats.championships}
                  </div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-semibold">Titles</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[var(--w-text)] font-mono">{legend.stats.wins}</div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-semibold">Wins</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[var(--w-text)] font-mono">{legend.stats.podiums}</div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-semibold">Podiums</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[var(--w-text)] font-mono">{legend.stats.poles}</div>
                  <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] font-semibold">Poles</div>
                </div>
              </div>
            </div>

            <div className="shrink-0 relative">
              {legend.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={legend.imageUrl}
                  alt={legend.name}
                  className="h-48 md:h-60 w-auto rounded-xl object-contain bg-[var(--w-bg)] border border-[var(--w-border)] p-1"
                />
              ) : (
                <div
                  className="h-48 md:h-60 w-40 md:w-48 rounded-2xl flex items-center justify-center border border-[var(--w-border)] bg-[var(--w-bg)]"
                >
                  <span className="font-display text-6xl font-extrabold opacity-40" style={{ color: accent }}>
                    {initials}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Championship Years */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={16} className="text-amber-600" />
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800">
              World Championship Titles
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {legend.titleYears.map((year) => (
              <div
                key={year}
                className="px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-center shadow-xs"
              >
                <div className="text-xl font-bold font-mono text-amber-700">{year}</div>
                <div className="text-[10px] font-mono uppercase text-amber-600 font-semibold mt-0.5">Champion</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Biography */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 md:p-8 shadow-sm">
          <h2 className="section-header">Biography</h2>
          <p className="text-[15px] leading-relaxed text-[var(--w-text-secondary)]">
            {legend.bio}
          </p>
        </div>
      </div>

      {/* Career Statistics */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 md:p-8 shadow-sm">
          <h2 className="section-header">Career Statistics</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[
              { label: 'STARTS', value: legend.stats.raceStarts.toString() },
              { label: 'WINS', value: legend.stats.wins.toString() },
              { label: 'PODIUMS', value: legend.stats.podiums.toString() },
              { label: 'POLES', value: legend.stats.poles.toString() },
              { label: 'FASTEST LAPS', value: legend.stats.fastestLaps.toString() },
              { label: 'TITLES', value: legend.stats.championships.toString(), highlight: true },
            ].map(({ label, value, highlight }) => (
              <div key={label} className="text-center bg-[var(--w-bg)] border border-[var(--w-border)] rounded-xl p-3">
                <div className={`text-xl font-bold font-mono ${highlight ? 'text-amber-600' : 'text-[var(--w-text)]'}`}>
                  {value}
                </div>
                <div className="text-[10px] font-mono text-[var(--w-text-muted)] mt-1 font-semibold">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--w-border)]">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--w-text-secondary)] mb-2">
              <span>Win Conversion Rate</span>
              <span className="text-[var(--w-text)] font-bold">
                {legend.stats.raceStarts > 0 ? Math.round((legend.stats.wins / legend.stats.raceStarts) * 100) : 0}%
              </span>
            </div>
            <div className="h-2 w-full bg-[var(--w-raised)] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${legend.stats.raceStarts > 0 ? (legend.stats.wins / legend.stats.raceStarts) * 100 : 0}%`,
                  backgroundColor: accent,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Teams */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 shadow-sm">
          <h2 className="section-header">Constructors Driven For</h2>
          <div className="flex flex-wrap gap-2">
            {legend.teams.map((team) => (
              <span
                key={team}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--w-border)] bg-[var(--w-bg)] text-[var(--w-text)]"
              >
                {team}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Career Highlight */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div
          className="rounded-2xl border p-6 md:p-8 bg-white shadow-sm"
          style={{ borderLeftColor: accent, borderLeftWidth: 4 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Quote size={14} style={{ color: accent }} />
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider" style={{ color: accent }}>
              Defining Moment
            </h2>
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--w-text)] leading-snug">
            {legend.careerHighlight}
          </p>
        </div>
      </div>

      {/* Racing Style & Legacy */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--w-text-secondary)] mb-3">
              <Zap size={14} className="text-[var(--w-red)]" />
              Racing Style
            </h2>
            <p className="text-sm leading-relaxed text-[var(--w-text-secondary)]">{legend.racingStyle}</p>
          </div>

          <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--w-text-secondary)] mb-3">
              <Star size={14} className="text-amber-500" />
              Legacy
            </h2>
            <p className="text-sm leading-relaxed text-[var(--w-text-secondary)]">{legend.legacy}</p>
          </div>
        </div>
      </div>

      {/* Notable Records */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--w-text-secondary)] mb-4">
            <BookOpen size={14} style={{ color: accent }} />
            Notable Records &amp; Achievements
          </h2>
          <ul className="space-y-2.5">
            {legend.records.map((record, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[var(--w-text-secondary)]">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                <span>{record}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {legend.family && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
          <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--w-text-secondary)] mb-3">
              <Users size={14} />
              Family
            </h2>
            <p className="text-sm leading-relaxed text-[var(--w-text-secondary)]">{legend.family.details}</p>
          </div>
        </div>
      )}

      {/* Back to History */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <Link
          href="/history"
          className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-[var(--w-border)] hover:border-[var(--w-border-strong)] transition-all shadow-sm"
        >
          <div className="flex items-center gap-3">
            <ArrowLeft size={16} className="text-[var(--w-text-muted)] group-hover:text-[var(--w-red)] transition-colors" />
            <span className="font-semibold text-[var(--w-text)] group-hover:text-[var(--w-red)] transition-colors">
              Back to F1 History Archive
            </span>
          </div>
          <span className="text-xs text-[var(--w-text-muted)] font-mono">
            Explore all eras and legends
          </span>
        </Link>
      </div>
    </div>
  );
}
