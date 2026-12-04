import { type ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
}

export function GlassPanel({ children, className = '' }: GlassPanelProps) {
  return (
    <div className={`bg-white border border-[var(--w-border)] rounded-2xl shadow-[0_8px_24px_-12px_rgba(17,18,22,0.10)] ${className}`}>
      {children}
    </div>
  );
}
