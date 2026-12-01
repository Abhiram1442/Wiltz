'use client';

import { Circuit } from '@/types/f1';
import Link from 'next/link';
import { Trophy, Gauge, Compass, MapPin, ChevronRight, Flag, CornerDownRight } from 'lucide-react';
import { CIRCUIT_IMAGES } from '@/lib/circuit-media';
import { CIRCUIT_SVG_PATHS } from '@/lib/circuit-maps';

interface CircuitCardProps {
  circuit: Circuit;
}

export function CircuitCard({ circuit }: CircuitCardProps) {
  return (
    <Link
      href={`/circuits/${circuit.id}`}
      className="group rounded-2xl f1-card-interactive flex flex-col justify-between overflow-hidden border border-white/10 hover:border-[#e10600]/60 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Top Accent Blade */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#e10600] via-[#00d2be]/70 to-transparent relative z-20" />

      <div>
        {/* Track Visual Stage with City Thumbnail */}
        <div className="relative h-44 bg-gradient-to-b from-[#161a24] via-[#0d1017] to-[#0a0c10] flex items-center justify-center p-6 border-b border-white/5 overflow-hidden">
          {/* City thumbnail background */}
          {CIRCUIT_IMAGES[circuit.id] && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={CIRCUIT_IMAGES[circuit.id]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-45 transition-opacity duration-500 group-hover:scale-105 transform"
              loading="lazy"
            />
          )}

          {/* Dark overlay for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/70 to-[#0a0c10]/20 pointer-events-none" />

          {/* Glowing Speed Beam */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#e10600]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

          {/* Track map silhouette */}
          {CIRCUIT_SVG_PATHS[circuit.id] && (
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full p-6 opacity-15 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none">
              <path d={CIRCUIT_SVG_PATHS[circuit.id]} stroke="#e10600" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          )}

          {/* Centerpiece */}
          <div className="relative text-center z-10 transform group-hover:scale-105 transition-transform duration-500">
            <span className="text-5xl block mb-2 drop-shadow-md">{circuit.flagEmoji}</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-white/10 text-xs font-mono font-bold text-[#00d2be] uppercase tracking-wider">
              <MapPin size={12} className="text-[#e10600]" />
              <span>{circuit.city}, {circuit.country}</span>
            </div>
          </div>

          {/* Corner Watermark */}
          <div className="absolute right-3 bottom-2 text-xs font-mono font-bold text-white/10 select-none">
            {circuit.laps} LAPS
          </div>
        </div>

        <div className="p-5">
          {/* Circuit Title */}
          <h3 className="font-black text-xl text-white tracking-tight leading-snug mb-3 group-hover:text-[#e10600] transition-colors line-clamp-2">
            {circuit.name}
          </h3>

          {/* Telemetry Metric Grid */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Compass size={10} className="text-[#00d2be]" />
                <span>Length</span>
              </div>
              <div className="text-sm font-black font-mono text-white mt-0.5">
                {circuit.trackLength}<span className="text-[9px] text-gray-500 font-normal ml-0.5">km</span>
              </div>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <CornerDownRight size={10} className="text-yellow-400" />
                <span>Turns</span>
              </div>
              <div className="text-sm font-black font-mono text-white mt-0.5">
                {circuit.turns ?? '—'}
              </div>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Flag size={10} className="text-[#e10600]" />
                <span>Laps</span>
              </div>
              <div className="text-sm font-black font-mono text-white mt-0.5">
                {circuit.laps}
              </div>
            </div>
          </div>

          {/* Official Lap Record Badge */}
          <div className="mt-3 p-2.5 bg-gradient-to-r from-purple-950/30 to-black/40 rounded-xl border border-purple-500/20 flex items-start gap-2.5">
            <Trophy size={14} className="text-[#b388ff] shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="text-gray-400">
                Lap Record: <span className="font-bold font-mono text-[#b388ff]">{circuit.lapRecord}</span>
              </div>
              <div className="text-[10px] text-gray-500 font-medium mt-0.5">
                {circuit.lapRecordHolder} ({circuit.lapRecordYear})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 py-3 bg-black/40 border-t border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-white transition">
        <span>Circuit Profile</span>
        <ChevronRight size={14} className="text-[#e10600] transform group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
