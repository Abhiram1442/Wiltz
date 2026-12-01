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
    <div className="relative border-b border-white/10 py-14 overflow-hidden bg-gradient-to-b from-[#0e1015] via-[#07080a] to-[#07080a]">
      <div
        className="absolute top-0 left-1/4 w-96 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: `${accentColor}15` }}
      />
      <div
        className="absolute -top-10 right-1/4 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-50"
        style={{ backgroundColor: `${accentColor}08` }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="relative">
            <span
              className="w-2 h-2 rounded-full block"
              style={{ backgroundColor: accentColor }}
            />
            <span
              className="absolute inset-0 w-2 h-2 rounded-full animate-ping opacity-40"
              style={{ backgroundColor: accentColor }}
            />
          </div>
          <span
            className="text-xs font-mono font-bold uppercase tracking-widest"
            style={{ color: accentColor }}
          >
            {label}
          </span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none animate-fade-up">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-[#a1a8b3] mt-3 max-w-2xl font-medium leading-relaxed animate-fade-up stagger-1">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 pt-6 border-t border-white/[0.06] animate-fade-up stagger-2">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
