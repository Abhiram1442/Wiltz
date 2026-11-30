import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CIRCUITS_2026, CALENDAR_2026, DRIVERS_2026, TEAMS_2026 } from '@/lib/f1-2026-data';
import { CIRCUIT_IMAGES, CIRCUIT_PLACES, type PlaceType } from '@/lib/circuit-media';
import { CIRCUIT_SVG_PATHS } from '@/lib/circuit-maps';
import {
  ArrowLeft, MapPin, Trophy, Gauge, Flag, CornerDownRight, Timer, Ruler,
  Zap, Wind, Mountain, Building2, TreePine, Camera, Waves, Landmark as LandmarkIcon,
  Theater, Eye, Columns, Ticket, Castle, Trees, GalleryVerticalEnd,
} from 'lucide-react';
import type { Metadata } from 'next';

/** Look up a driver record by their full display name. */
function findDriverByName(name: string) {
  return Object.values(DRIVERS_2026).find(
    (d) => d.name === name || d.name.endsWith(name),
  );
}

// ------------------------------------------------------------------
// Icon mapping for place types
// ------------------------------------------------------------------
function placeIcon(type: PlaceType) {
  switch (type) {
    case 'Landmark': return <LandmarkIcon size={16} className="text-[#e10600]" />;
    case 'Marina': return <Waves size={16} className="text-blue-400" />;
    case 'Circuit Feature': return <Flag size={16} className="text-[#00d2be]" />;
    case 'Nature': return <Mountain size={16} className="text-green-400" />;
    case 'Culture': return <Theater size={16} className="text-amber-400" />;
    case 'Viewpoint': return <Eye size={16} className="text-purple-400" />;
    case 'Architecture': return <Columns size={16} className="text-sky-400" />;
    case 'Entertainment': return <Ticket size={16} className="text-pink-400" />;
    case 'Historic': return <Castle size={16} className="text-yellow-500" />;
    case 'District': return <Building2 size={16} className="text-orange-400" />;
    case 'Park': return <Trees size={16} className="text-emerald-400" />;
    case 'Museum': return <GalleryVerticalEnd size={16} className="text-indigo-400" />;
    default: return <MapPin size={16} className="text-gray-400" />;
  }
}

// ------------------------------------------------------------------
// Circuit characteristics — descriptive text for each circuit
// ------------------------------------------------------------------
const CIRCUIT_CHARACTERISTICS: Record<string, { type: string; description: string }> = {
  albert_park: {
    type: 'Semi-street circuit',
    description: 'A fast, flowing circuit through parkland with a mix of high-speed corners and tight chicanes. The smooth surface and open surrounds create a unique semi-street character beloved by drivers.',
  },
  shanghai: {
    type: 'Technical power circuit',
    description: 'Designed by Hermann Tilke, the Shanghai circuit features the demanding multi-apex Turn 1 sequence and long back straight. Heavy braking zones and variable grip levels test car setup and driver adaptability.',
  },
  suzuka: {
    type: 'High-speed technical circuit',
    description: 'A legendary figure-of-eight layout with fearsome high-speed Esses, the challenging 130R corner, and demanding elevation changes. Suzuka rewards precision, bravery, and mechanical grip.',
  },
  miami: {
    type: 'High-speed street circuit',
    description: 'Built around Hard Rock Stadium, this modern circuit combines long straights with technical low-speed sections. The variable surface grip and high temperatures challenge tyre management.',
  },
  villeneuve: {
    type: 'Low-downforce stop-start circuit',
    description: 'An unforgiving semi-permanent circuit on an island in the St. Lawrence River. Concrete walls line the track, punishing errors severely. The Wall of Champions at the final chicane is legendary.',
  },
  monaco: {
    type: 'Tight street circuit',
    description: 'The jewel in the F1 crown — a tight, twisting street circuit through the principality with minimal overtaking opportunities. Qualifying is paramount, and concentration must be absolute for 78 laps.',
  },
  catalunya: {
    type: 'Balanced technical circuit',
    description: 'The traditional test venue offers a complete mix of corner types. The long Turn 3 right-hander and final-sector chicane challenge aero balance and mechanical grip alike.',
  },
  red_bull_ring: {
    type: 'Short high-altitude power circuit',
    description: 'Set in the Styrian mountains, this compact circuit features dramatic elevation changes, three heavy braking zones, and long full-throttle sections. High altitude affects engine performance.',
  },
  silverstone: {
    type: 'High-speed flowing circuit',
    description: 'Home of British motorsport, Silverstone tests aerodynamic performance through its sweeping Maggotts-Becketts-Chapel complex and fast Copse corner. One of the highest average speed circuits on the calendar.',
  },
  spa: {
    type: 'High-speed power circuit',
    description: 'The mighty Spa-Francorchamps — 7km of roller-coaster elevation changes through the Ardennes forest. Eau Rouge, Raidillon, Blanchimont, and Pouhon are among the most thrilling corners in motorsport.',
  },
  hungaroring: {
    type: 'Tight twisty circuit',
    description: 'Often compared to Monaco without walls, the Hungaroring is a narrow, twisting circuit where overtaking is difficult. Mechanical grip and downforce are prioritized over straight-line speed.',
  },
  zandvoort: {
    type: 'Banked coastal circuit',
    description: 'Set among the Dutch coastal dunes, Zandvoort features dramatic banked corners at Turns 3 and 14. The narrow, old-school layout rewards committed driving and precise car placement.',
  },
  monza: {
    type: 'Ultra-high-speed power circuit',
    description: 'The Temple of Speed — a historic parkland circuit where cars run minimal downforce for peak straight-line velocity. Monza produces slipstream battles and the highest top speeds of the season.',
  },
  madring: {
    type: 'Modern technical circuit',
    description: 'Madrid\'s brand-new purpose-built circuit designed for exciting racing with multiple overtaking zones. A modern addition to the calendar featuring contemporary safety standards and track design philosophy.',
  },
  baku: {
    type: 'High-speed street circuit',
    description: 'A dramatic street circuit combining a medieval old town section with a 2.2km full-throttle blast along the Caspian Sea. Extreme contrasts between tight, low-speed corners and flat-out straights.',
  },
  sepang: {
    type: 'Technical tropical circuit',
    description: 'A Tilke masterpiece returning to the calendar. Wide run-off areas, long straights, and demanding corner sequences. Tropical heat and sudden monsoon rains make strategy unpredictable.',
  },
  marina_bay: {
    type: 'Night street circuit',
    description: 'F1\'s original night race through the streets of Singapore. Twenty-three turns, bumpy surfaces, extreme humidity, and a grueling two-hour race distance make this the most physically demanding event.',
  },
  americas: {
    type: 'Modern multi-character circuit',
    description: 'Inspired by great corners from circuits worldwide. The dramatic Turn 1 uphill climb, the flowing esses sector, and long back straight create a circuit that tests every aspect of car and driver.',
  },
  rodriguez: {
    type: 'High-altitude power circuit',
    description: 'At 2,285m above sea level, the thin air reduces downforce and engine power significantly. The Foro Sol stadium section provides an electric atmosphere unmatched anywhere else.',
  },
  interlagos: {
    type: 'Short anti-clockwise circuit',
    description: 'An iconic short-lap circuit running anti-clockwise through the hills of Sao Paulo. Variable weather, passionate fans, and dramatic elevation changes create legendary races.',
  },
  vegas: {
    type: 'High-speed night street circuit',
    description: 'A spectacular night race down the Las Vegas Strip. Long straights between casino-lined corners, cold track temperatures, and low grip produce exciting and unpredictable racing.',
  },
  losail: {
    type: 'Fast flowing circuit',
    description: 'A fast, free-flowing desert circuit with long corners that stress tyres and aero heavily. The floodlit night race brings cooler temperatures but the sustained high-speed corners test endurance.',
  },
  yas_marina: {
    type: 'Twilight technical circuit',
    description: 'The traditional season finale running from daylight into night. Tight hotel-section corners contrast with long straights, while the marina setting provides a spectacular backdrop.',
  },
  jeddah: {
    type: 'Ultra-fast street circuit',
    description: 'The fastest street circuit on the calendar with average speeds exceeding 250 km/h. Twenty-seven turns between concrete walls create a relentless, high-commitment challenge with minimal margin for error.',
  },
};

// ------------------------------------------------------------------
// Static params & metadata
// ------------------------------------------------------------------
export function generateStaticParams() {
  return Object.keys(CIRCUITS_2026).map((circuitId) => ({ circuitId }));
}

type Props = { params: Promise<{ circuitId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { circuitId } = await params;
  const circuit = CIRCUITS_2026[circuitId];
  if (!circuit) return { title: 'Circuit Not Found — WILTZ F1' };

  return {
    title: `${circuit.name} — WILTZ F1`,
    description: `${circuit.name} in ${circuit.city}, ${circuit.country}. Track length ${circuit.trackLength} km, ${circuit.laps} laps, lap record ${circuit.lapRecord} by ${circuit.lapRecordHolder}.`,
  };
}

// ------------------------------------------------------------------
// Page component
// ------------------------------------------------------------------
export default async function CircuitDetailPage({ params }: Props) {
  const { circuitId } = await params;
  const circuit = CIRCUITS_2026[circuitId];
  if (!circuit) notFound();

  // Find the 2026 race winner for this circuit
  const completedRace = CALENDAR_2026.find(
    (r) => r.circuitId === circuitId && r.status === 'COMPLETED'
  );

  const characteristics = CIRCUIT_CHARACTERISTICS[circuitId] || {
    type: 'Racing circuit',
    description: 'A world-class FIA Grade 1 circuit hosting the Formula One World Championship.',
  };

  return (
    <div className="min-h-screen text-white pb-20">
      {/* Header */}
      <div className="relative border-b border-white/10 overflow-hidden bg-gradient-to-b from-[#0e1015] via-[#07080a] to-[#07080a]">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/4 w-96 h-48 rounded-full blur-3xl pointer-events-none bg-[#e10600]/10" />
        <div className="absolute top-0 right-1/4 w-72 h-36 rounded-full blur-3xl pointer-events-none bg-[#00d2be]/8" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 pb-12 relative z-10">
          {/* Back link */}
          <Link
            href="/circuits"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400 uppercase tracking-wider hover:text-[#00d2be] transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            All Circuits
          </Link>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-5xl">{circuit.flagEmoji}</span>
                <div>
                  <span className="text-xs font-mono font-bold text-[#e10600] uppercase tracking-widest block">
                    {circuit.city}, {circuit.country}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <MapPin size={12} className="text-[#00d2be]" />
                    <span className="text-xs text-gray-400 font-medium">{circuit.timezone}</span>
                  </div>
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
                {circuit.name}
              </h1>
            </div>

            {/* Circuit type badge */}
            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#14171F] border border-white/10 text-sm font-bold text-[#00d2be]">
                <Zap size={14} />
                {characteristics.type}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          <StatCard
            icon={<Ruler size={16} className="text-[#00d2be]" />}
            label="Track Length"
            value={`${circuit.trackLength} km`}
          />
          <StatCard
            icon={<CornerDownRight size={16} className="text-yellow-400" />}
            label="Turns"
            value={`${circuit.turns ?? '—'}`}
          />
          <StatCard
            icon={<Flag size={16} className="text-[#e10600]" />}
            label="Race Laps"
            value={`${circuit.laps}`}
          />
          <StatCard
            icon={<Gauge size={16} className="text-purple-400" />}
            label="Race Distance"
            value={`${circuit.raceDistance} km`}
          />
          <StatCard
            icon={<Timer size={16} className="text-[#b388ff]" />}
            label="Lap Record"
            value={circuit.lapRecord}
          />
          <StatCard
            icon={<Trophy size={16} className="text-yellow-400" />}
            label="Record Holder"
            value={circuit.lapRecordHolder}
            sub={circuit.lapRecordYear !== 2026 || circuit.lapRecord !== 'N/A' ? `${circuit.lapRecordYear}` : undefined}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left column — track visual + characteristics */}
          <div className="lg:col-span-2 space-y-6">
            {/* City hero image */}
            <div className="rounded-2xl border border-white/10 overflow-hidden bg-gradient-to-br from-[#14171F] to-[#0D0F14]">
              <div className="relative h-64 md:h-80">
                {CIRCUIT_IMAGES[circuitId] ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={CIRCUIT_IMAGES[circuitId]}
                    alt={`${circuit.city}, ${circuit.country}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14171F] to-[#0D0F14]" />
                )}
                {/* Gradient overlay for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <Camera size={14} className="text-[#00d2be]" />
                    <span className="text-xs font-mono font-bold text-[#00d2be] uppercase tracking-widest">
                      {circuit.city}, {circuit.country}
                    </span>
                  </div>
                  <div className="text-lg font-black text-white uppercase tracking-wider mb-1">
                    {circuit.name}
                  </div>
                  <div className="text-xs font-mono text-gray-300">
                    {circuit.trackLength} km | {circuit.turns ?? '—'} turns | {circuit.laps} laps
                  </div>
                </div>
              </div>
            </div>

            {/* Track layout diagram */}
            {CIRCUIT_SVG_PATHS[circuitId] && (
              <div className="rounded-2xl border border-white/10 bg-[#0D0F14] p-6">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#e10600] mb-4 flex items-center gap-2">
                  <Flag size={14} />
                  Track Layout
                </h2>
                <div className="flex items-center justify-center py-4">
                  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm h-auto">
                    <path d={CIRCUIT_SVG_PATHS[circuitId]} stroke="#e10600" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9} />
                    <path d={CIRCUIT_SVG_PATHS[circuitId]} stroke="#e10600" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.08} />
                  </svg>
                </div>
                <div className="flex items-center justify-center gap-6 text-xs font-mono text-gray-500 mt-2">
                  <span>{circuit.trackLength} km</span>
                  <span className="text-white/20">|</span>
                  <span>{circuit.turns ?? '—'} turns</span>
                  <span className="text-white/20">|</span>
                  <span>{characteristics.type}</span>
                </div>
              </div>
            )}

            {/* Circuit characteristics */}
            <div className="rounded-2xl border border-white/10 bg-[#0D0F14] p-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00d2be] mb-4 flex items-center gap-2">
                <Wind size={14} />
                Circuit Characteristics
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm">
                {characteristics.description}
              </p>

              {/* Visual characteristic tags */}
              <div className="flex flex-wrap gap-2 mt-5">
                <CharacteristicTag icon={<Ruler size={12} />} label={`${circuit.trackLength} km`} />
                <CharacteristicTag icon={<CornerDownRight size={12} />} label={`${circuit.turns ?? '—'} turns`} />
                {circuit.trackLength > 5.5 && (
                  <CharacteristicTag icon={<Zap size={12} />} label="Long layout" />
                )}
                {circuit.trackLength < 4.5 && (
                  <CharacteristicTag icon={<Building2 size={12} />} label="Short layout" />
                )}
                {(circuit.turns ?? 0) > 18 && (
                  <CharacteristicTag icon={<CornerDownRight size={12} />} label="Technical" />
                )}
                {(circuit.turns ?? 0) <= 12 && (
                  <CharacteristicTag icon={<Gauge size={12} />} label="Power-focused" />
                )}
                {characteristics.type.toLowerCase().includes('street') && (
                  <CharacteristicTag icon={<Building2 size={12} />} label="Street circuit" />
                )}
                {characteristics.type.toLowerCase().includes('high-speed') && (
                  <CharacteristicTag icon={<Zap size={12} />} label="High-speed" />
                )}
                {['spa', 'red_bull_ring', 'interlagos', 'americas'].includes(circuitId) && (
                  <CharacteristicTag icon={<Mountain size={12} />} label="Elevation changes" />
                )}
                {['spa', 'albert_park', 'monza'].includes(circuitId) && (
                  <CharacteristicTag icon={<TreePine size={12} />} label="Parkland setting" />
                )}
              </div>
            </div>

            {/* Places & Landmarks */}
            {(CIRCUIT_PLACES[circuitId]?.length ?? 0) > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0D0F14] p-6">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#e10600] mb-5 flex items-center gap-2">
                  <MapPin size={14} />
                  Places &amp; Landmarks
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {CIRCUIT_PLACES[circuitId].map((place) => (
                    <div
                      key={place.name}
                      className="rounded-xl bg-white/[0.03] border border-white/10 p-4 hover:border-[#00d2be]/40 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="shrink-0 mt-0.5 p-2 rounded-lg bg-white/5 border border-white/10">
                          {placeIcon(place.type)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white leading-tight mb-1">
                            {place.name}
                          </div>
                          <div className="text-xs text-gray-400 leading-relaxed">
                            {place.description}
                          </div>
                          <span className="inline-block mt-2 text-[10px] font-bold font-mono uppercase tracking-wider text-[#00d2be]/70 px-2 py-0.5 rounded bg-[#00d2be]/10 border border-[#00d2be]/20">
                            {place.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column — race info & record */}
          <div className="space-y-6">
            {/* 2026 Race result — premium winner card */}
            {completedRace && completedRace.winner && (() => {
              const winnerDriver = findDriverByName(completedRace.winner);
              const winnerTeam = winnerDriver ? TEAMS_2026[winnerDriver.teamId] : undefined;

              return (
                <div className="rounded-2xl border border-yellow-500/30 bg-[#0D0F14] overflow-hidden animate-gold-glow">
                  {/* Gold accent bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-amber-500" />

                  <div className="p-6">
                    <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-yellow-500 mb-5 flex items-center gap-2">
                      <Trophy size={14} className="animate-trophy-bounce" />
                      2026 Race Winner
                    </h2>

                    <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-yellow-500/15 via-amber-500/5 to-transparent border border-yellow-500/20 p-5">
                      {/* Shimmer sweep */}
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent animate-shimmer" />
                      </div>

                      <div className="relative flex items-center gap-4">
                        {/* Driver headshot */}
                        {winnerDriver?.imageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={winnerDriver.imageUrl}
                            alt={completedRace.winner}
                            className="w-16 h-16 rounded-full object-cover object-top border-2 shadow-[0_0_16px_rgba(234,179,8,0.35)] bg-black/60"
                            style={{
                              borderColor: winnerTeam?.color ?? '#eab308',
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-500/10 border-2 border-yellow-500/40 flex items-center justify-center shadow-[0_0_16px_rgba(234,179,8,0.35)]">
                            <Trophy size={24} className="text-yellow-400" />
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          {/* Team color accent line */}
                          {winnerTeam && (
                            <div
                              className="w-10 h-0.5 rounded-full mb-2"
                              style={{ backgroundColor: winnerTeam.color }}
                            />
                          )}
                          <div className="text-xl font-black text-white leading-tight">
                            {completedRace.winner}
                          </div>
                          {winnerTeam && (
                            <div className="text-xs font-bold mt-1" style={{ color: winnerTeam.color }}>
                              {winnerTeam.name}
                            </div>
                          )}
                          <div className="text-[11px] text-gray-400 font-mono mt-1.5">
                            Round {completedRace.round} &mdash; {completedRace.name}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Lap record — premium purple electric styling */}
            <div className="rounded-2xl border border-purple-500/25 bg-[#0D0F14] overflow-hidden animate-purple-glow">
              {/* Purple accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-purple-600 via-[#b388ff] to-purple-500" />

              <div className="p-6">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#b388ff] mb-5 flex items-center gap-2">
                  <Zap size={14} className="text-[#b388ff]" />
                  Lap Record
                </h2>

                <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-purple-950/40 via-purple-900/20 to-black/40 border border-purple-500/20 p-6 text-center">
                  {/* Shimmer sweep */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/8 to-transparent animate-shimmer" />
                  </div>

                  {/* Lightning bolts decorative */}
                  <div className="absolute top-2 left-3 text-purple-500/20">
                    <Zap size={18} />
                  </div>
                  <div className="absolute bottom-2 right-3 text-purple-500/20">
                    <Zap size={18} />
                  </div>

                  <div className="relative">
                    {circuit.lapRecord !== 'N/A' ? (
                      <>
                        <div className="text-5xl font-black font-mono text-[#b388ff] mb-2 tracking-tight drop-shadow-[0_0_20px_rgba(179,136,255,0.4)]">
                          {circuit.lapRecord}
                        </div>
                        <div className="text-sm text-white font-bold">
                          {circuit.lapRecordHolder}
                        </div>
                        {circuit.lapRecordYear && (
                          <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[11px] text-purple-300 font-mono font-bold">
                            <Timer size={11} />
                            Set in {circuit.lapRecordYear}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="text-3xl font-black font-mono text-purple-400/50 mb-2">
                          --:--.---
                        </div>
                        <div className="text-xs text-gray-500 font-mono">
                          New circuit &mdash; no record yet
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Race distance breakdown */}
            <div className="rounded-2xl border border-white/10 bg-[#0D0F14] p-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                <Flag size={14} className="text-[#e10600]" />
                Race Distance
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Lap Length</span>
                  <span className="text-sm font-black font-mono text-white">{circuit.trackLength} km</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Total Laps</span>
                  <span className="text-sm font-black font-mono text-white">{circuit.laps}</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Race Distance</span>
                  <span className="text-sm font-black font-mono text-[#00d2be]">{circuit.raceDistance} km</span>
                </div>
                {circuit.turns && (
                  <>
                    <div className="h-px bg-white/5" />
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Corners</span>
                      <span className="text-sm font-black font-mono text-white">{circuit.turns} turns</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Back to circuits link */}
            <Link
              href="/circuits"
              className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-[#14171F] border border-white/10 text-sm font-bold text-gray-400 hover:text-white hover:border-[#e10600]/60 transition-all"
            >
              <ArrowLeft size={14} />
              Back to All Circuits
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// Sub-components
// ------------------------------------------------------------------

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl bg-[#0D0F14] border border-white/10 p-4">
      <div className="flex items-center gap-1.5 mb-2">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{label}</span>
      </div>
      <div className="text-lg font-black font-mono text-white leading-tight truncate">{value}</div>
      {sub && <div className="text-[10px] text-gray-500 font-mono mt-0.5">{sub}</div>}
    </div>
  );
}

function CharacteristicTag({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-gray-300">
      {icon}
      {label}
    </span>
  );
}
