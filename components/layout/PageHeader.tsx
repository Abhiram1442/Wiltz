'use client';

import { type ReactNode } from 'react';
import { type LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  accentColor?: string;
  children?: ReactNode;
}

export function PageHeader({ label, title, description, icon: Icon, accentColor = '#e10600', children }: PageHeaderProps) {
  return (
    <div className="relative border-b border-white/[0.08] py-12 overflow-hidden bg-gradient-to-b from-[var(--w-surface)] via-[var(--w-bg)] to-[var(--w-bg)]">
      <div
        className="absolute top-0 left-1/4 w-96 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: `${accentColor}10` }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="w-2 h-2 rounded-full block"
            style={{ backgroundColor: accentColor }}
          />
          <span
            className="text-[12px] font-mono"
            style={{ color: '#a3a9b8' }}
          >
            {label}
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-white leading-none">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-[#a3a9b8] mt-3 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 pt-6 border-t border-white/[0.06]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
