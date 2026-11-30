'use client';

import { CIRCUIT_SVG_PATHS } from '@/lib/circuit-maps';

interface TrackMapProps {
  circuitId: string;
  className?: string;
  color?: string;
  strokeWidth?: number;
}

export function TrackMap({ circuitId, className = '', color = '#e10600', strokeWidth = 2.5 }: TrackMapProps) {
  const path = CIRCUIT_SVG_PATHS[circuitId];
  if (!path) return null;

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d={path}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.9}
      />
      <path
        d={path}
        stroke={color}
        strokeWidth={strokeWidth * 3}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.08}
      />
    </svg>
  );
}
