import { type ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
}

export function GlassPanel({ children, className = '' }: GlassPanelProps) {
  return (
    <div className={`bg-[var(--w-surface)] backdrop-blur-xl border border-[var(--w-border)] rounded-2xl shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75)] ${className}`}>
      {children}
    </div>
  );
}
