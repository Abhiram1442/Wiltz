'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Driver } from '@/types/f1';
import { MOCK_DRIVERS, MOCK_TEAMS, MOCK_LIVE_RACE } from '@/lib/mock-data';
import { CIRCUIT_SVG_PATHS } from '@/lib/circuit-maps';

// ---------------------------------------------------------------------------
// Existing export — preserved for other components that reference it
// ---------------------------------------------------------------------------
export const CIRCUIT_TRACK_PATHS: Record<
  string,
  {
    name: string;
    path: string;
    viewBox: string;
    startFinish: [number, number];
    drsZones: string[];
    sectorPoints: [number, number][];
  }
> = {
  'albert-park': {
    name: 'Albert Park Grand Prix Circuit',
    viewBox: '0 0 600 400',
    path: 'M 140 330 C 120 330, 80 300, 90 260 C 100 220, 150 180, 160 140 C 170 100, 200 70, 250 65 C 300 60, 360 80, 420 70 C 470 60, 520 90, 530 140 C 540 190, 490 230, 460 250 C 430 270, 450 310, 410 330 C 370 350, 310 330, 270 340 C 230 350, 180 330, 140 330 Z',
    startFinish: [140, 330],
    drsZones: ['Turn 1-2 Straight', 'Lakeside Drive DRS', 'Turn 11-12 Fast Chicane'],
    sectorPoints: [[160, 140], [460, 250]],
  },
  bahrain: {
    name: 'Bahrain International Circuit',
    viewBox: '0 0 600 400',
    path: 'M 180 340 L 480 340 C 520 340, 530 310, 500 290 L 380 250 C 350 240, 360 200, 400 190 L 490 180 C 520 180, 520 130, 470 120 L 320 110 C 280 110, 240 80, 200 85 C 160 90, 140 130, 160 170 L 190 220 C 200 240, 170 270, 150 290 C 130 310, 150 340, 180 340 Z',
    startFinish: [220, 340],
    drsZones: ['Main Straight', 'Turns 3-4 Straight', 'Turns 10-11 Back Straight'],
    sectorPoints: [[400, 190], [200, 85]],
  },
  monza: {
    name: 'Autodromo Nazionale Monza',
    viewBox: '0 0 600 400',
    path: 'M 100 320 L 480 320 C 530 320, 550 280, 520 240 L 440 150 C 410 120, 380 90, 330 90 L 220 90 C 180 90, 150 120, 160 160 L 170 200 C 180 240, 130 270, 100 290 Z',
    startFinish: [180, 320],
    drsZones: ['Rettifilo Main Straight', 'Serraglio Straight to Ascari'],
    sectorPoints: [[440, 150], [220, 90]],
  },
  silverstone: {
    name: 'Silverstone Circuit',
    viewBox: '0 0 600 400',
    path: 'M 160 300 C 120 270, 130 200, 180 170 C 230 140, 240 80, 300 70 C 360 60, 420 90, 450 120 C 480 150, 520 160, 530 210 C 540 260, 490 300, 440 310 C 390 320, 350 270, 300 280 C 250 290, 200 330, 160 300 Z',
    startFinish: [160, 300],
    drsZones: ['Wellington Straight', 'Hangar Straight'],
    sectorPoints: [[300, 70], [440, 310]],
  },
};

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const TYRE_COLORS: Record<string, string> = {
  SOFT: '#ff3333',
  MEDIUM: '#ffd700',
  HARD: '#ffffff',
  INTERMEDIATE: '#39b54a',
  WET: '#0073cf',
};

const TYRE_BG: Record<string, string> = {
  SOFT: '#ff3333',
  MEDIUM: '#ffd700',
  HARD: '#cccccc',
  INTERMEDIATE: '#39b54a',
  WET: '#0073cf',
};

const TYRE_TEXT: Record<string, string> = {
  SOFT: '#fff',
  MEDIUM: '#000',
  HARD: '#000',
  INTERMEDIATE: '#fff',
  WET: '#fff',
};

const TYRE_SHORT: Record<string, string> = {
  SOFT: 'S',
  MEDIUM: 'M',
  HARD: 'H',
  INTERMEDIATE: 'I',
  WET: 'W',
};

const positions = MOCK_LIVE_RACE.positions;
const raceData = MOCK_LIVE_RACE;

// ---------------------------------------------------------------------------
// Interface
// ---------------------------------------------------------------------------
interface VirtualTrackViewProps {
  circuitKey?: string;
  selectedDriverId?: string;
  onSelectDriver?: (driver: Driver) => void;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function parseLapTimeSeconds(time: string | undefined): number {
  if (!time) return 0;
  const parts = time.split(':');
  if (parts.length === 2) return parseInt(parts[0], 10) * 60 + parseFloat(parts[1]);
  return parseFloat(parts[0]);
}

function deriveSectorTimes(lapTime: string | undefined): {
  s1: string;
  s2: string;
  s3: string;
} {
  if (!lapTime) return { s1: '--', s2: '--', s3: '--' };
  const total = parseLapTimeSeconds(lapTime);
  if (total <= 0) return { s1: '--', s2: '--', s3: '--' };
  return {
    s1: (total * 0.345).toFixed(1),
    s2: (total * 0.382).toFixed(1),
    s3: (total * 0.273).toFixed(1),
  };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export function VirtualTrackView({
  circuitKey = 'albert_park',
  selectedDriverId,
  onSelectDriver,
}: VirtualTrackViewProps) {
  // ---- State ----
  const [localSelectedId, setLocalSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [trackProgress, setTrackProgress] = useState(0);
  const [pathReady, setPathReady] = useState(0);
  const [telemetryTick, setTelemetryTick] = useState(0);

  // ---- Refs ----
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const totalLengthRef = useRef(0);

  // ---- Derived values ----
  const activeSelectedId = selectedDriverId ?? localSelectedId;
  const circuitPath =
    CIRCUIT_SVG_PATHS[circuitKey] ?? CIRCUIT_SVG_PATHS['albert_park'];

  const selectedPosition = activeSelectedId
    ? positions.find((p) => p.driverId === activeSelectedId)
    : null;
  const selectedDriver = activeSelectedId
    ? MOCK_DRIVERS[activeSelectedId]
    : null;
  const selectedTeam =
    selectedDriver ? MOCK_TEAMS[selectedDriver.teamId] : null;

  // ---- Effects ----

  // Track animation timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTrackProgress((prev) => (prev + 0.002) % 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Telemetry variation timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryTick((t) => t + 1);
    }, 700);
    return () => clearInterval(interval);
  }, []);

  // Detect path readiness
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (pathRef.current) {
        totalLengthRef.current = pathRef.current.getTotalLength();
        setPathReady((p) => p + 1);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [circuitPath]);

  // ---- Handlers ----
  const handleSelectDriver = useCallback(
    (driver: Driver) => {
      setLocalSelectedId(driver.id);
      onSelectDriver?.(driver);
    },
    [onSelectDriver],
  );

  // ---- Track position helpers ----
  const getTrackPoint = useCallback(
    (fraction: number): { x: number; y: number } | null => {
      if (!pathRef.current || totalLengthRef.current === 0) return null;
      const pt = pathRef.current.getPointAtLength(
        ((fraction % 1) + 1) % 1 * totalLengthRef.current,
      );
      return { x: pt.x, y: pt.y };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathReady],
  );

  const getDriverCoords = (position: number) => {
    if (!pathRef.current || totalLengthRef.current === 0) return null;
    const fraction =
      ((trackProgress + 1 - (position - 1) * 0.035) % 1 + 1) % 1;
    const pt = pathRef.current.getPointAtLength(
      fraction * totalLengthRef.current,
    );
    return { x: pt.x, y: pt.y };
  };

  const getAngleAt = (fraction: number): number => {
    if (!pathRef.current || totalLengthRef.current === 0) return 0;
    const len = totalLengthRef.current;
    const a = pathRef.current.getPointAtLength(
      (((fraction % 1) + 1) % 1) * len,
    );
    const b = pathRef.current.getPointAtLength(
      (((fraction + 0.01) % 1 + 1) % 1) * len,
    );
    return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  };

  // ---- Telemetry computations ----
  const baseSpeed = selectedPosition?.speed ?? 0;
  const speedVar = ((telemetryTick * 23 + 11) % 21) - 10;
  const speed =
    selectedPosition?.status === 'DNF'
      ? 0
      : Math.max(0, baseSpeed + speedVar);
  const rpm = Math.min(12500, Math.max(7000, Math.round(speed * 29.5)));
  const gear = speed === 0 ? 0 : Math.min(8, Math.max(1, Math.ceil(speed / 55)));
  const throttle =
    speed === 0 ? 0 : 70 + Math.abs((telemetryTick * 17 + 3) % 31);
  const brake = speed === 0 ? 0 : Math.abs((telemetryTick * 13 + 7) % 31);
  const drsOpen = speed > 300;
  const rpmFraction = (rpm - 7000) / (12500 - 7000);
  const gaugeCircumference = 2 * Math.PI * 45;
  const gaugeArcLength = gaugeCircumference * 0.75;
  const sectorTimes = deriveSectorTimes(selectedPosition?.bestLapTime);

  // ---- Label positions ----
  const sectorLabels = [
    { frac: 0.33, label: 'SECTOR 1' },
    { frac: 0.66, label: 'SECTOR 2' },
    { frac: 0.9, label: 'SECTOR 3' },
  ];
  const drsLabels = [
    { frac: 0.15, label: 'DRS ZONE' },
    { frac: 0.52, label: 'DRS ZONE' },
  ];
  const cornerFractions = Array.from({ length: 14 }, (_, i) => (i + 1) / 15.5);
  const sfPoint = getTrackPoint(0.0);
  const dirAngle = getAngleAt(0.48);
  const dirPoint = getTrackPoint(0.48);

  // ---- Weather ----
  const weather = raceData.weather;

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes vtv-pulse-ring {
              0%   { opacity: 0.7; }
              50%  { opacity: 0.15; }
              100% { opacity: 0.7; }
            }
            @keyframes vtv-live-dot {
              0%   { opacity: 1; }
              50%  { opacity: 0.4; }
              100% { opacity: 1; }
            }
            @keyframes vtv-glow {
              0%   { filter: drop-shadow(0 0 2px rgba(255,215,0,0.4)); }
              50%  { filter: drop-shadow(0 0 6px rgba(255,215,0,0.7)); }
              100% { filter: drop-shadow(0 0 2px rgba(255,215,0,0.4)); }
            }
            .vtv-scrollbar::-webkit-scrollbar { width: 4px; }
            .vtv-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .vtv-scrollbar::-webkit-scrollbar-thumb { background: #2a2f3a; border-radius: 2px; }
            .vtv-scrollbar::-webkit-scrollbar-thumb:hover { background: #3a4050; }
          `,
        }}
      />

      <div
        className="flex flex-col bg-[var(--w-bg)] rounded-xl overflow-hidden border border-white/[0.06]"
        style={{ minHeight: 700 }}
      >
        {/* ============================================================ */}
        {/* MAIN CONTENT ROW                                             */}
        {/* ============================================================ */}
        <div className="flex flex-1 overflow-hidden flex-col-reverse md:flex-row">
          {/* ---------------------------------------------------------- */}
          {/* RIGHT SIDEBAR — Live Positions & Telemetry                  */}
          {/* ---------------------------------------------------------- */}
          <div className="w-full md:w-[320px] flex-shrink-0 bg-[var(--w-surface)] border-l border-white/[0.06] flex flex-col overflow-hidden md:order-2">
            {/* Sidebar header */}
            <div className="px-4 py-3 border-b border-white/[0.06] bg-[var(--w-bg)]">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-500"
                  style={{ animation: 'vtv-live-dot 1.5s ease-in-out infinite' }}
                />
                <span
                  className="text-[11px] font-bold text-[#f4f6f8]"
                  style={{ fontFamily: 'var(--font-geist-sans)' }}
                >
                  Live Positions
                </span>
              </div>
            </div>

            {/* Position list */}
            <div className="flex-1 overflow-y-auto min-h-0 vtv-scrollbar">
              {positions.map((pos, idx) => {
                const driver = MOCK_DRIVERS[pos.driverId];
                if (!driver) return null;
                const team = MOCK_TEAMS[driver.teamId];
                const teamColor = team?.color ?? '#555';
                const isSelected = activeSelectedId === pos.driverId;
                const isDNF = pos.status === 'DNF';
                const isOdd = idx % 2 === 1;

                return (
                  <div key={pos.driverId}>
                    <button
                      type="button"
                      onClick={() => handleSelectDriver(driver)}
                      className="w-full text-left transition-colors duration-150"
                      style={{
                        borderLeft: `4px solid ${teamColor}`,
                        backgroundColor: isSelected
                          ? '#1a1f2e'
                          : isOdd
                            ? '#0e1015'
                            : '#111419',
                        opacity: isDNF ? 0.4 : 1,
                      }}
                    >
                      <div className="flex items-center gap-2 px-3 py-[7px]">
                        {/* Position number */}
                        <span
                          className="w-6 text-right text-[11px] text-[#a1a8b3]"
                          style={{ fontFamily: 'var(--font-geist-mono)' }}
                        >
                          {pos.position}
                        </span>

                        {/* Driver image + abbreviation */}
                        {driver.imageUrl ? (
                          <img
                            src={driver.imageUrl}
                            alt={driver.abbreviation}
                            className="w-6 h-6 rounded-full object-cover object-top border border-white/10 shrink-0"
                          />
                        ) : (
                          <span className="w-6 h-6 rounded-full bg-white/[0.06] flex items-center justify-center text-[9px] text-white/40 shrink-0">
                            {driver.abbreviation.slice(0, 2)}
                          </span>
                        )}
                        <span
                          className="w-10 text-sm font-bold text-[#f4f6f8]"
                          style={{ fontFamily: 'var(--font-geist-mono)' }}
                        >
                          {driver.abbreviation}
                        </span>

                        {/* Fastest lap indicator */}
                        {pos.fastestLap && (
                          <span className="w-[6px] h-[6px] rounded-full bg-purple-500 flex-shrink-0" />
                        )}

                        {/* Tyre badge */}
                        <span
                          className="ml-auto flex items-center gap-1 text-[10px]"
                          style={{ fontFamily: 'var(--font-geist-mono)' }}
                        >
                          <span
                            className="w-[16px] h-[16px] rounded-full flex items-center justify-center text-[9px] font-bold"
                            style={{
                              backgroundColor: TYRE_BG[pos.tyre] ?? '#555',
                              color: TYRE_TEXT[pos.tyre] ?? '#fff',
                            }}
                          >
                            {TYRE_SHORT[pos.tyre] ?? '?'}
                          </span>
                          <span className="text-[#666] w-4 text-right">
                            {pos.tyreAge}
                          </span>
                        </span>

                        {/* Gap */}
                        <span
                          className="w-[72px] text-right text-[11px] text-[#a1a8b3]"
                          style={{ fontFamily: 'var(--font-geist-mono)' }}
                        >
                          {isDNF ? 'DNF' : pos.gapToLeader === 'LEADER' ? 'LEADER' : pos.gapToLeader}
                        </span>
                      </div>
                    </button>

                    {/* Expanded row for selected driver */}
                    {isSelected && !isDNF && (
                      <div
                        className="px-4 py-2 border-t border-white/[0.04]"
                        style={{
                          backgroundColor: '#1a1f2e',
                          borderLeft: `4px solid ${teamColor}`,
                        }}
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#a1a8b3]">
                            {team?.name ?? ''}
                          </span>
                          <span
                            className="text-[#f4f6f8]"
                            style={{ fontFamily: 'var(--font-geist-mono)' }}
                          >
                            {pos.currentLapTime ?? '--'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* -------------------------------------------------------- */}
            {/* TELEMETRY PANEL                                           */}
            {/* -------------------------------------------------------- */}
            {activeSelectedId && selectedPosition && selectedDriver && (
              <div className="flex-shrink-0 border-t border-white/[0.08] bg-[var(--w-bg)] overflow-y-auto max-h-[55%] vtv-scrollbar">
                {/* Header */}
                <div className="px-4 py-2 border-b border-white/[0.04]">
                  <span
                    className="text-[10px] font-bold text-[#a1a8b3]"
                    style={{ fontFamily: 'var(--font-geist-sans)' }}
                  >
                    Telemetry — {selectedDriver.abbreviation}
                  </span>
                </div>

                {/* Speed display */}
                <div className="px-4 pt-3 pb-1 text-center">
                  <span
                    className="text-4xl font-bold text-[#f4f6f8]"
                    style={{ fontFamily: 'var(--font-geist-mono)' }}
                  >
                    {speed}
                  </span>
                  <span className="text-xs text-[#a1a8b3] ml-2">KMH</span>
                </div>

                {/* RPM Gauge */}
                <div className="flex justify-center py-1">
                  <svg viewBox="0 0 120 120" width="160" height="160">
                    <defs>
                      <linearGradient
                        id="vtv-rpm-grad"
                        x1="0"
                        y1="1"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="#22c55e" />
                        <stop offset="45%" stopColor="#eab308" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                    </defs>
                    {/* Background arc */}
                    <circle
                      cx="60"
                      cy="60"
                      r="45"
                      fill="none"
                      stroke="#1a1f2e"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${gaugeArcLength} ${gaugeCircumference}`}
                      transform="rotate(135, 60, 60)"
                    />
                    {/* Filled arc */}
                    <circle
                      cx="60"
                      cy="60"
                      r="45"
                      fill="none"
                      stroke="url(#vtv-rpm-grad)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${rpmFraction * gaugeArcLength} ${gaugeCircumference}`}
                      transform="rotate(135, 60, 60)"
                      style={{ transition: 'stroke-dasharray 0.4s ease' }}
                    />
                    {/* RPM value */}
                    <text
                      x="60"
                      y="56"
                      textAnchor="middle"
                      fill="#f4f6f8"
                      fontSize="17"
                      fontWeight="bold"
                      style={{ fontFamily: 'var(--font-geist-mono)' }}
                    >
                      {rpm.toLocaleString()}
                    </text>
                    <text
                      x="60"
                      y="72"
                      textAnchor="middle"
                      fill="#a1a8b3"
                      fontSize="9"
                      style={{ fontFamily: 'var(--font-geist-sans)' }}
                    >
                      RPM
                    </text>
                  </svg>
                </div>

                {/* Throttle / Gear / Brake row */}
                <div className="flex items-end justify-center gap-6 px-4 pb-3">
                  {/* Throttle bar */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-[14px] h-[72px] bg-[#1a1f2e] rounded-full overflow-hidden relative">
                      <div
                        className="absolute bottom-0 w-full rounded-full"
                        style={{
                          height: `${throttle}%`,
                          backgroundColor: '#6b7280',
                          transition: 'height 0.35s ease',
                        }}
                      />
                    </div>
                    <span
                      className="text-[8px] text-[#a1a8b3]"
                      style={{ fontFamily: 'var(--font-geist-sans)' }}
                    >
                      THR
                    </span>
                    <span
                      className="text-[10px] text-[#f4f6f8]"
                      style={{ fontFamily: 'var(--font-geist-mono)' }}
                    >
                      {throttle}%
                    </span>
                  </div>

                  {/* Gear display */}
                  <div className="flex flex-col items-center pb-1">
                    <span
                      className="text-[10px] text-[#a1a8b3]"
                      style={{ fontFamily: 'var(--font-geist-sans)' }}
                    >
                      GEAR
                    </span>
                    <span
                      className="text-3xl font-bold text-[#f4f6f8]"
                      style={{ fontFamily: 'var(--font-geist-mono)' }}
                    >
                      {gear}
                    </span>
                  </div>

                  {/* Brake bar */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-[14px] h-[72px] bg-[#1a1f2e] rounded-full overflow-hidden relative">
                      <div
                        className="absolute bottom-0 w-full rounded-full"
                        style={{
                          height: `${brake}%`,
                          backgroundColor: '#e10600',
                          transition: 'height 0.35s ease',
                        }}
                      />
                    </div>
                    <span
                      className="text-[8px] text-[#a1a8b3]"
                      style={{ fontFamily: 'var(--font-geist-sans)' }}
                    >
                      BRK
                    </span>
                    <span
                      className="text-[10px] text-[#f4f6f8]"
                      style={{ fontFamily: 'var(--font-geist-mono)' }}
                    >
                      {brake}%
                    </span>
                  </div>
                </div>

                {/* DRS status */}
                <div className="flex justify-center pb-3">
                  <span
                    className="px-3 py-1 rounded text-[10px] font-bold"
                    style={{
                      fontFamily: 'var(--font-geist-sans)',
                      backgroundColor: drsOpen
                        ? 'rgba(34,197,94,0.2)'
                        : 'rgba(255,255,255,0.05)',
                      color: drsOpen ? '#22c55e' : '#666',
                      border: drsOpen
                        ? '1px solid rgba(34,197,94,0.3)'
                        : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    DRS {drsOpen ? 'OPEN' : 'CLOSED'}
                  </span>
                </div>

                {/* Sector times */}
                <div className="px-4 pb-2">
                  <div className="flex gap-2">
                    {(['s1', 's2', 's3'] as const).map((s, i) => (
                      <div
                        key={s}
                        className="flex-1 text-center rounded py-1"
                        style={{ backgroundColor: '#14171f' }}
                      >
                        <div
                          className="text-[9px] text-[#a1a8b3]"
                          style={{ fontFamily: 'var(--font-geist-sans)' }}
                        >
                          S{i + 1}
                        </div>
                        <div
                          className="text-[12px] text-[#f4f6f8]"
                          style={{ fontFamily: 'var(--font-geist-mono)' }}
                        >
                          {sectorTimes[s]}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-center">
                    <span className="text-[9px] text-[#a1a8b3]">
                      Best Lap{' '}
                    </span>
                    <span
                      className="text-[12px] text-purple-400 font-bold"
                      style={{ fontFamily: 'var(--font-geist-mono)' }}
                    >
                      {selectedPosition.bestLapTime ?? '--'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* MAIN TRACK MAP (center)                                     */}
          {/* ---------------------------------------------------------- */}
          <div className="flex-1 relative bg-[#111111] overflow-hidden flex items-center justify-center md:order-1">
            {/* Grid background */}
            <div
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            {/* Track SVG */}
            <svg
              ref={svgRef}
              viewBox="0 0 200 200"
              className="w-full h-full max-w-[480px] max-h-[480px]"
              style={{
                transform: `scale(${zoom})`,
                transition: 'transform 0.3s ease',
                animation: 'vtv-glow 4s ease-in-out infinite',
              }}
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <filter id="vtv-track-glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Track outer glow */}
              <path
                d={circuitPath}
                fill="none"
                stroke="rgba(255,215,0,0.12)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Track background asphalt */}
              <path
                d={circuitPath}
                fill="none"
                stroke="#2a2a2a"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Main track line — gold */}
              <path
                ref={pathRef}
                d={circuitPath}
                fill="none"
                stroke="#FFD700"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="track-line"
                filter="url(#vtv-track-glow)"
              />

              {/* Racing line center */}
              <path
                d={circuitPath}
                fill="none"
                stroke="rgba(255,215,0,0.25)"
                strokeWidth="1"
                strokeDasharray="4 3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* ---- Track labels ---- */}
              {pathReady > 0 && (
                <>
                  {/* Start/Finish */}
                  {sfPoint && (
                    <g>
                      <line
                        x1={sfPoint.x - 4}
                        y1={sfPoint.y - 6}
                        x2={sfPoint.x - 4}
                        y2={sfPoint.y + 6}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <line
                        x1={sfPoint.x - 2}
                        y1={sfPoint.y - 6}
                        x2={sfPoint.x - 2}
                        y2={sfPoint.y + 6}
                        stroke="#000000"
                        strokeWidth="1.5"
                      />
                      <text
                        x={sfPoint.x + 2}
                        y={sfPoint.y - 8}
                        fill="#ffffff"
                        fontSize="4"
                        fontWeight="bold"
                        style={{ fontFamily: 'var(--font-geist-sans)' }}
                      >
                        START / FINISH
                      </text>
                    </g>
                  )}

                  {/* Sector labels */}
                  {sectorLabels.map(({ frac, label }) => {
                    const pt = getTrackPoint(frac);
                    if (!pt) return null;
                    return (
                      <text
                        key={label + frac}
                        x={pt.x}
                        y={pt.y - 10}
                        fill="#ffd700"
                        fontSize="4"
                        fontWeight="bold"
                        textAnchor="middle"
                        opacity={0.7}
                        style={{ fontFamily: 'var(--font-geist-sans)' }}
                      >
                        {label}
                      </text>
                    );
                  })}

                  {/* DRS zone labels */}
                  {drsLabels.map(({ frac, label }, i) => {
                    const pt = getTrackPoint(frac);
                    if (!pt) return null;
                    return (
                      <g key={'drs' + i}>
                        <text
                          x={pt.x}
                          y={pt.y + 12}
                          fill="#22c55e"
                          fontSize="3.5"
                          fontWeight="bold"
                          textAnchor="middle"
                          opacity={0.8}
                          style={{ fontFamily: 'var(--font-geist-sans)' }}
                        >
                          {label}
                        </text>
                        {/* DRS zone indicator line */}
                        <line
                          x1={pt.x - 8}
                          y1={pt.y + 7}
                          x2={pt.x + 8}
                          y2={pt.y + 7}
                          stroke="#22c55e"
                          strokeWidth="0.5"
                          opacity={0.5}
                        />
                      </g>
                    );
                  })}

                  {/* Corner numbers */}
                  {cornerFractions.map((frac, i) => {
                    const pt = getTrackPoint(frac);
                    if (!pt) return null;
                    return (
                      <text
                        key={'c' + i}
                        x={pt.x + 7}
                        y={pt.y + 1}
                        fill="#555555"
                        fontSize="3.5"
                        textAnchor="middle"
                        style={{ fontFamily: 'var(--font-geist-mono)' }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </text>
                    );
                  })}

                  {/* Direction arrow */}
                  {dirPoint && (
                    <g
                      transform={`translate(${dirPoint.x}, ${dirPoint.y}) rotate(${dirAngle})`}
                    >
                      <polygon
                        points="0,-2.5 6,0 0,2.5"
                        fill="#ffd700"
                        opacity={0.6}
                      />
                    </g>
                  )}

                  {/* ---- Driver dots ---- */}
                  {positions.map((pos) => {
                    if (pos.status === 'DNF') return null;
                    const driver = MOCK_DRIVERS[pos.driverId];
                    if (!driver) return null;
                    const team = MOCK_TEAMS[driver.teamId];
                    const teamColor = team?.color ?? '#888';
                    const isSelected = activeSelectedId === pos.driverId;
                    const coords = getDriverCoords(pos.position);
                    if (!coords) return null;

                    return (
                      <g
                        key={pos.driverId}
                        transform={`translate(${coords.x}, ${coords.y})`}
                        onClick={() => handleSelectDriver(driver)}
                        className="cursor-pointer"
                      >
                        {/* Pulsing ring for selected driver */}
                        {isSelected && (
                          <circle
                            r="7"
                            fill="none"
                            stroke={teamColor}
                            strokeWidth="1.5"
                          >
                            <animate
                              attributeName="r"
                              values="7;13;7"
                              dur="1.8s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="0.7;0;0.7"
                              dur="1.8s"
                              repeatCount="indefinite"
                            />
                          </circle>
                        )}

                        {/* Driver image circle */}
                        <defs>
                          <clipPath id={`clip-${pos.driverId}`}>
                            <circle r={isSelected ? 6 : 4.5} />
                          </clipPath>
                        </defs>
                        {driver.imageUrl ? (
                          <>
                            <image
                              href={driver.imageUrl}
                              x={isSelected ? -6 : -4.5}
                              y={isSelected ? -6 : -4.5}
                              width={isSelected ? 12 : 9}
                              height={isSelected ? 12 : 9}
                              clipPath={`url(#clip-${pos.driverId})`}
                              preserveAspectRatio="xMidYMin slice"
                            />
                            <circle
                              r={isSelected ? 6 : 4.5}
                              fill="none"
                              stroke={teamColor}
                              strokeWidth={isSelected ? 1.5 : 1}
                            />
                          </>
                        ) : (
                          <circle
                            r={isSelected ? 5.5 : 4}
                            fill={teamColor}
                            stroke={isSelected ? '#ffffff' : '#111111'}
                            strokeWidth={isSelected ? 1.2 : 0.8}
                          />
                        )}

                        {/* Driver abbreviation label */}
                        <text
                          x={isSelected ? 9 : 7}
                          y={1.5}
                          fill="#ffffff"
                          fontSize={isSelected ? 5.5 : 4.5}
                          fontWeight="bold"
                          style={{ fontFamily: 'var(--font-geist-mono)' }}
                        >
                          {driver.abbreviation}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}
            </svg>

            {/* Zoom controls — top right */}
            <div className="absolute top-4 right-4 flex flex-col gap-1.5">
              <button
                onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
                className="w-8 h-8 flex items-center justify-center rounded bg-[#1a1f2e]/80 backdrop-blur border border-white/[0.08] text-[#a1a8b3] hover:text-[#f4f6f8] hover:bg-[#1a1f2e] transition-colors"
                title="Zoom in"
              >
                <ZoomIn size={14} />
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))}
                className="w-8 h-8 flex items-center justify-center rounded bg-[#1a1f2e]/80 backdrop-blur border border-white/[0.08] text-[#a1a8b3] hover:text-[#f4f6f8] hover:bg-[#1a1f2e] transition-colors"
                title="Zoom out"
              >
                <ZoomOut size={14} />
              </button>
              <button
                onClick={() => setZoom(1)}
                className="w-8 h-8 flex items-center justify-center rounded bg-[#1a1f2e]/80 backdrop-blur border border-white/[0.08] text-[#a1a8b3] hover:text-[#f4f6f8] hover:bg-[#1a1f2e] transition-colors"
                title="Reset zoom"
              >
                <RotateCcw size={13} />
              </button>
            </div>

            {/* Circuit name overlay */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-white/[0.06] px-3 py-1.5 rounded">
              <div
                className="text-[9px] text-[#a1a8b3]"
                style={{ fontFamily: 'var(--font-geist-sans)' }}
              >
                Circuit
              </div>
              <div
                className="text-xs font-bold text-[#f4f6f8]"
                style={{ fontFamily: 'var(--font-geist-sans)' }}
              >
                {raceData.circuit.name}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* BOTTOM INFO BAR                                               */}
        {/* ============================================================ */}
        <div className="flex items-center justify-between px-5 py-3 bg-[var(--w-surface)] border-t border-white/[0.06] flex-wrap gap-3">
          {/* Left — session & lap */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-bold text-[#f4f6f8]"
                style={{
                  fontFamily: 'var(--font-geist-sans)',
                  backgroundColor: 'rgba(34,197,94,0.15)',
                  border: '1px solid rgba(34,197,94,0.25)',
                }}
              >
                <span
                  className="w-[6px] h-[6px] rounded-full bg-emerald-500"
                  style={{
                    animation: 'vtv-live-dot 1.5s ease-in-out infinite',
                  }}
                />
                RACE
              </span>
            </div>
            <span
              className="text-xs text-[#a1a8b3]"
              style={{ fontFamily: 'var(--font-geist-mono)' }}
            >
              LAP{' '}
              <span className="text-[#f4f6f8] font-bold">
                {raceData.race.currentLap}
              </span>
              /{raceData.race.totalLaps}
            </span>
          </div>

          {/* Center — track name */}
          <div
            className="text-xs font-bold text-[#f4f6f8] hidden md:block"
            style={{ fontFamily: 'var(--font-geist-sans)' }}
          >
            {raceData.circuit.name}
          </div>

          {/* Right — weather & battle mode */}
          <div className="flex items-center gap-4">
            {weather && (
              <div className="flex items-center gap-3 text-[11px] text-[#a1a8b3]">
                <span style={{ fontFamily: 'var(--font-geist-mono)' }}>
                  {weather.airTemp}°C AIR
                </span>
                <span className="text-[#555]">|</span>
                <span style={{ fontFamily: 'var(--font-geist-mono)' }}>
                  {weather.trackTemp}°C TRACK
                </span>
                <span className="text-[#555]">|</span>
                <span>{weather.condition}</span>
              </div>
            )}
            <button
              type="button"
              className="px-4 py-1.5 rounded text-[10px] font-bold text-white transition-colors"
              style={{
                fontFamily: 'var(--font-geist-sans)',
                backgroundColor: '#e10600',
                border: '1px solid rgba(225,6,0,0.6)',
              }}
              onClick={() => {
                /* visual only */
              }}
            >
              Enter Battle Mode
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
