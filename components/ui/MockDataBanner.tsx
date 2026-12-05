'use client';

import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

export function MockDataBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="alert"
      className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2"
    >
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-amber-300 text-xs">
          <AlertTriangle size={14} className="text-amber-400" aria-hidden="true" />
          <span>
            <strong>SIMULATED TIMING:</strong> Demo telemetry active for preview purposes.
          </span>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="text-amber-400/70 hover:text-amber-300 text-xs shrink-0 font-medium"
          aria-label="Dismiss mock data notice"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

export function LiveDataUnavailable({ lastUpdated }: { lastUpdated?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center bg-[var(--w-surface)] border border-[var(--w-border)] rounded-2xl">
      <AlertTriangle size={32} className="text-[var(--w-red)]" />
      <h3 className="text-lg font-bold text-white">LIVE DATA UNAVAILABLE</h3>
      {lastUpdated && (
        <p className="text-sm text-[var(--w-text-secondary)]">
          Last successful update: <span className="text-white font-mono">{lastUpdated}</span>
        </p>
      )}
      <p className="text-sm text-[var(--w-text-muted)]">Retrying...</p>
    </div>
  );
}

export function Spinner() {
  return (
    <div className="flex items-center justify-center py-8">
      <div
        className="w-6 h-6 border-2 border-white/15 border-t-[#e10600] rounded-full animate-spin"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
