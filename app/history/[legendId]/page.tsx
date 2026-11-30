import { notFound } from 'next/navigation';
import { LEGENDS, getLegend } from '@/lib/legends-data';
import Link from 'next/link';
import { ArrowLeft, Trophy, Award, Flag, Timer, User, Quote, Star, Zap, Users, BookOpen } from 'lucide-react';

// ------------------------------------------------------------------
// Static Params & Metadata
// ------------------------------------------------------------------
interface LegendPageProps {
  params: Promise<{ legendId: string }>;
}

export async function generateStaticParams() {
  return LEGENDS.map(l => ({ legendId: l.id }));
}

export async function generateMetadata({ params }: LegendPageProps) {
  const { legendId } = await params;
  const legend = getLegend(legendId);
  return { title: legend ? `${legend.name} — WILTZ F1 Legends` : 'Legend — WILTZ F1' };
}

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------
export default async function LegendProfilePage({ params }: LegendPageProps) {
  const { legendId } = await params;
  const legend = getLegend(legendId);
  if (!legend) notFound();

  const lifespan = legend.dateOfDeath
    ? `${legend.dateOfBirth} — ${legend.dateOfDeath}`
    : `Born ${legend.dateOfBirth}`;

  const initials = legend.name
    .split(' ')
    .map(w => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('');

  return (
    <div className="min-h-screen text-white pb-20">
      {/* Back link */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
        <Link href="/history" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors">
          <ArrowLeft size={14} />
          History
        </Link>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Cinematic Hero Banner                                               */}
      {/* ------------------------------------------------------------------ */}
      <div className="animate-fade-up">
        <div
          className="relative max-w-7xl mx-auto px-4 md:px-8 mt-6 rounded-2xl overflow-hidden border border-white/[0.08]"
          style={{
            borderLeftColor: legend.color,
            borderLeftWidth: 4,
            background: `linear-gradient(135deg, #0e1015 0%, ${legend.color}08 50%, #14171f 100%)`,
          }}
        >
          {/* Giant ghosted championship count watermark */}
          <div
            className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 font-black italic text-[10rem] md:text-[16rem] select-none pointer-events-none font-mono leading-none"
            style={{ color: `${legend.color}0A` }}
          >
            {legend.titles}x
          </div>

          {/* Team color gradient glow */}
          <div
            className="absolute top-0 left-0 w-80 h-full opacity-20 pointer-events-none"
            style={{ background: `linear-gradient(to right, ${legend.color}, transparent)` }}
          />

          {/* Subtle bottom-right accent */}
          <div
            className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none"
            style={{ backgroundColor: legend.color }}
          />

          <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Text side */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-4xl">{legend.flagEmoji}</span>
                <span className="text-xs text-gray-400 font-semibold">{legend.nationality}</span>
                <span className="text-xs text-gray-600">{lifespan}</span>
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border"
                  style={{
                    borderColor: `${legend.color}40`,
                    backgroundColor: `${legend.color}15`,
                    color: legend.color,
                  }}
                >
                  {legend.titles}x World Champion
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none">
                {legend.name}
              </h1>
              <p className="text-sm text-gray-500 mt-2">{legend.birthplace}</p>

              <div className="flex items-center gap-6 mt-5">
                <div>
                  <div className="text-3xl font-black font-mono" style={{ color: legend.color }}>
                    {legend.stats.championships}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Titles</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-[#00d2be] font-mono">{legend.stats.wins}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Wins</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white font-mono">{legend.stats.podiums}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Podiums</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white font-mono">{legend.stats.poles}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Poles</div>
                </div>
              </div>
            </div>

            {/* Portrait / Initials Fallback */}
            <div className="shrink-0 relative">
              {legend.imageUrl ? (
                <img
                  src={legend.imageUrl}
                  alt={legend.name}
                  className="h-48 md:h-64 w-auto object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.8)]"
                />
              ) : (
                <div
                  className="h-48 md:h-64 w-40 md:w-52 rounded-2xl flex items-center justify-center border border-white/10"
                  style={{
                    background: `linear-gradient(135deg, ${legend.color}20, ${legend.color}05)`,
                  }}
                >
                  <span
                    className="text-6xl md:text-7xl font-black opacity-40"
                    style={{ color: legend.color }}
                  >
                    {initials}
                  </span>
                </div>
              )}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-60 blur-[1px]"
                style={{ backgroundColor: legend.color }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Championship Years                                                   */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="animate-fade-up bg-gradient-to-r from-yellow-400/[0.04] to-transparent border border-yellow-400/10 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={16} className="text-yellow-400 fill-yellow-400/30" />
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-yellow-400">
              World Championship Titles
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {legend.titleYears.map(year => (
              <div
                key={year}
                className="px-4 py-2.5 rounded-xl bg-yellow-400/10 border border-yellow-400/20 text-center"
              >
                <div className="text-xl font-black font-mono text-yellow-400">{year}</div>
                <div className="text-[9px] text-yellow-400/60 uppercase tracking-wider font-bold mt-0.5">Champion</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Biography                                                           */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '50ms' }}>
          <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
            <User size={14} className="text-[#00d2be]" />
            Biography
          </h2>
          <p className="text-[15px] leading-relaxed text-gray-300">
            {legend.bio}
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Career Statistics                                                    */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '100ms' }}>
          <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
            <Award size={14} className="text-yellow-400" />
            Career Statistics
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[
              { label: 'STARTS', value: legend.stats.raceStarts.toString() },
              { label: 'WINS', value: legend.stats.wins.toString() },
              { label: 'PODIUMS', value: legend.stats.podiums.toString() },
              { label: 'POLES', value: legend.stats.poles.toString() },
              { label: 'FASTEST LAPS', value: legend.stats.fastestLaps.toString() },
              { label: 'TITLES', value: legend.stats.championships.toString(), accent: true },
            ].map(({ label, value, accent }) => (
              <div key={label} className="text-center bg-[#0a0c10] border border-white/[0.06] rounded-xl p-3">
                <div className={`text-xl font-black ${accent ? 'text-yellow-400' : 'text-white'}`}>{value}</div>
                <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-1 font-bold">{label}</div>
              </div>
            ))}
          </div>

          {/* Win rate bar */}
          <div className="mt-5 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">
              <span>Win Rate</span>
              <span className="text-white font-mono">
                {legend.stats.raceStarts > 0 ? Math.round((legend.stats.wins / legend.stats.raceStarts) * 100) : 0}%
              </span>
            </div>
            <div className="h-2 w-full bg-white/[0.04] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${legend.stats.raceStarts > 0 ? (legend.stats.wins / legend.stats.raceStarts) * 100 : 0}%`,
                  backgroundColor: legend.color,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Teams                                                                */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '150ms' }}>
          <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
            <Flag size={14} style={{ color: legend.color }} />
            Teams
          </h2>
          <div className="flex flex-wrap gap-2">
            {legend.teams.map(team => (
              <span
                key={team}
                className="px-3 py-1.5 rounded-lg text-xs font-bold border border-white/[0.08] bg-white/[0.03] text-gray-300"
              >
                {team}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Career Highlight                                                     */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div
          className="animate-fade-up relative rounded-2xl overflow-hidden border p-6 md:p-8"
          style={{
            animationDelay: '200ms',
            borderColor: `${legend.color}20`,
            background: `linear-gradient(135deg, ${legend.color}08, transparent 60%)`,
          }}
        >
          <div
            className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[100px] opacity-[0.06] pointer-events-none"
            style={{ backgroundColor: legend.color }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Quote size={14} style={{ color: legend.color }} />
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest" style={{ color: legend.color }}>
                Career Highlight
              </h2>
            </div>
            <p className="text-lg font-bold text-white leading-relaxed">
              {legend.careerHighlight}
            </p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Racing Style & Legacy (side by side)                                */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Racing Style */}
          <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '250ms' }}>
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
              <Zap size={14} className="text-[#e10600]" />
              Racing Style
            </h2>
            <p className="text-sm leading-relaxed text-gray-300">
              {legend.racingStyle}
            </p>
          </div>

          {/* Legacy */}
          <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '300ms' }}>
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
              <Star size={14} className="text-[#ffd700]" />
              Legacy
            </h2>
            <p className="text-sm leading-relaxed text-gray-300">
              {legend.legacy}
            </p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Notable Records                                                      */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '350ms' }}>
          <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
            <BookOpen size={14} style={{ color: legend.color }} />
            Notable Records &amp; Achievements
          </h2>
          <ul className="space-y-2">
            {legend.records.map((record, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                <div
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: legend.color }}
                />
                <span>{record}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Family Info (optional)                                               */}
      {/* ------------------------------------------------------------------ */}
      {legend.family && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="animate-fade-up bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6" style={{ animationDelay: '400ms' }}>
            <h2 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
              <Users size={14} className="text-gray-500" />
              Family
            </h2>
            <p className="text-sm leading-relaxed text-gray-300">
              {legend.family.details}
            </p>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Back to History link                                                 */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <Link
          href="/history"
          className="animate-fade-up group flex items-center justify-between p-5 rounded-2xl bg-[#0e1015]/85 backdrop-blur-xl border border-white/[0.08] hover:border-white/20 transition-all"
          style={{ animationDelay: '450ms' }}
        >
          <div className="flex items-center gap-3">
            <ArrowLeft size={16} className="text-gray-500 group-hover:text-[#e10600] transition-colors" />
            <span className="font-bold text-white group-hover:text-[#e10600] transition-colors">
              Back to F1 History
            </span>
          </div>
          <span className="text-xs text-gray-500 font-mono">
            Explore all eras and legends
          </span>
        </Link>
      </div>
    </div>
  );
}
