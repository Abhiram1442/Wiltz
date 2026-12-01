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
      className="group rounded-xl bg-[var(--w-surface)] border border-[var(--w-border)] flex flex-col justify-between overflow-hidden transition-colors duration-160 hover:bg-[var(--w-raised)] hover:border-[rgba(238,240,245,0.12)]"
    >
      {/* Red accent strip */}
      <div className="h-[2px] w-full bg-[var(--w-red)]" />

      <div>
        {/* Track visual */}
        <div className="relative h-40 bg-[var(--w-bg)] flex items-center justify-center p-6 border-b border-[var(--w-border)] overflow-hidden">
          {CIRCUIT_IMAGES[circuit.id] && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={CIRCUIT_IMAGES[circuit.id]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-30 transition-opacity duration-300"
              loading="lazy"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[var(--w-bg)] via-[var(--w-bg)]/70 to-transparent pointer-events-none" />

          {CIRCUIT_SVG_PATHS[circuit.id] && (
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none">
              <path d={CIRCUIT_SVG_PATHS[circuit.id]} stroke="var(--w-red)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          )}

          <div className="relative text-center z-10">
            <span className="text-3xl block mb-2">{circuit.flagEmoji}</span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/40 border border-[var(--w-border)] text-[12px] font-mono font-medium text-[var(--w-text-secondary)]">
              <MapPin size={11} className="text-[var(--w-text-muted)]" />
              <span>{circuit.city}, {circuit.country}</span>
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-medium text-lg text-[var(--w-text)] leading-snug mb-3 line-clamp-2">
            {circuit.name}
          </h3>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-black/20 border border-[var(--w-border)] rounded-lg p-2.5">
              <div className="text-[10px] text-[var(--w-text-muted)]">Length</div>
              <div className="text-sm font-medium font-mono text-[var(--w-text)] mt-0.5">
                {circuit.trackLength}<span className="text-[9px] text-[var(--w-text-muted)] ml-0.5">km</span>
              </div>
            </div>

            <div className="bg-black/20 border border-[var(--w-border)] rounded-lg p-2.5">
              <div className="text-[10px] text-[var(--w-text-muted)]">Turns</div>
              <div className="text-sm font-medium font-mono text-[var(--w-text)] mt-0.5">
                {circuit.turns ?? '—'}
              </div>
            </div>

            <div className="bg-black/20 border border-[var(--w-border)] rounded-lg p-2.5">
              <div className="text-[10px] text-[var(--w-text-muted)]">Laps</div>
              <div className="text-sm font-medium font-mono text-[var(--w-text)] mt-0.5">
                {circuit.laps}
              </div>
            </div>
          </div>

          {/* Lap record */}
          <div className="mt-3 p-2.5 bg-white/[0.03] rounded-lg border border-[var(--w-border)] flex items-start gap-2.5">
            <Trophy size={13} className="text-[var(--w-text-muted)] shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="text-[var(--w-text-secondary)]">
                Lap record: <span className="font-medium font-mono text-[var(--w-text-secondary)]">{circuit.lapRecord}</span>
              </div>
              <div className="text-[10px] text-[var(--w-text-muted)] mt-0.5">
                {circuit.lapRecordHolder} ({circuit.lapRecordYear})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 bg-black/20 border-t border-[var(--w-border)] flex items-center justify-between text-[12px] text-[var(--w-text-muted)]">
        <span>Circuit profile</span>
        <ChevronRight size={14} />
      </div>
    </Link>
  );
}
