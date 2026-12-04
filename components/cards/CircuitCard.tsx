'use client';

import { Circuit } from '@/types/f1';
import Link from 'next/link';
import { Trophy, ChevronRight, MapPin } from 'lucide-react';
import { CIRCUIT_IMAGES } from '@/lib/circuit-media';
import { CIRCUIT_SVG_PATHS } from '@/lib/circuit-maps';

interface CircuitCardProps {
  circuit: Circuit;
}

export function CircuitCard({ circuit }: CircuitCardProps) {
  return (
    <Link
      href={`/circuits/${circuit.id}`}
      className="group rounded-2xl bg-white border border-[var(--w-border)] flex flex-col justify-between overflow-hidden transition-all duration-150 shadow-sm hover:shadow-md hover:border-[var(--w-border-strong)]"
    >
      <div className="h-[3px] w-full bg-[var(--w-red)]" />

      <div>
        {/* Track visual */}
        <div className="relative h-44 bg-[#111216] flex items-center justify-center p-6 border-b border-[var(--w-border)] overflow-hidden">
          {CIRCUIT_IMAGES[circuit.id] && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={CIRCUIT_IMAGES[circuit.id]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25 pointer-events-none" />

          {CIRCUIT_SVG_PATHS[circuit.id] && (
            <svg
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full p-6 opacity-35 group-hover:opacity-55 transition-opacity duration-300 pointer-events-none"
            >
              <path
                d={CIRCUIT_SVG_PATHS[circuit.id]}
                stroke="#ffffff"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          )}

          <div className="relative text-center z-10">
            <span className="text-3xl block mb-2 drop-shadow">{circuit.flagEmoji}</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-xs font-mono font-medium text-white">
              <MapPin size={11} className="text-[var(--w-red)]" />
              <span>{circuit.city}, {circuit.country}</span>
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-tight mb-3 line-clamp-2 group-hover:text-[var(--w-red)] transition-colors">
            {circuit.name}
          </h3>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-2.5">
              <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">Length</div>
              <div className="text-sm font-bold font-mono text-[var(--w-text)] mt-0.5">
                {circuit.trackLength}<span className="text-[10px] text-[var(--w-text-muted)] ml-0.5">km</span>
              </div>
            </div>

            <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-2.5">
              <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">Turns</div>
              <div className="text-sm font-bold font-mono text-[var(--w-text)] mt-0.5">
                {circuit.turns ?? '—'}
              </div>
            </div>

            <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-2.5">
              <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)]">Laps</div>
              <div className="text-sm font-bold font-mono text-[var(--w-text)] mt-0.5">
                {circuit.laps}
              </div>
            </div>
          </div>

          {/* Lap record */}
          <div className="mt-3 p-3 bg-[var(--w-bg)] rounded-lg border border-[var(--w-border)] flex items-start gap-2.5">
            <Trophy size={13} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="text-[var(--w-text-secondary)]">
                Lap record: <span className="font-bold font-mono text-[var(--w-text)]">{circuit.lapRecord}</span>
              </div>
              <div className="text-[11px] text-[var(--w-text-muted)] mt-0.5">
                {circuit.lapRecordHolder} ({circuit.lapRecordYear})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 bg-[var(--w-bg)]/60 border-t border-[var(--w-border)] flex items-center justify-between text-xs font-mono font-semibold text-[var(--w-text-secondary)] group-hover:text-[var(--w-red)] transition-colors">
        <span>Circuit guide</span>
        <ChevronRight size={14} />
      </div>
    </Link>
  );
}
