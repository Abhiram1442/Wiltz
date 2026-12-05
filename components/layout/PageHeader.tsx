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
    <div className="relative border-b border-[var(--w-border)] py-10 md:py-12 overflow-hidden bg-gradient-to-b from-[#23070b]/90 via-[#130507]/85 to-transparent">
      <div
        className="absolute -top-10 right-1/4 w-[28rem] h-56 rounded-full blur-3xl pointer-events-none opacity-45"
        style={{ backgroundColor: `${accentColor}26` }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className="w-2.5 h-2.5 rounded-sm block shrink-0"
            style={{ backgroundColor: accentColor }}
          />
          {Icon && <Icon size={13} className="text-[var(--w-text-muted)]" />}
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] font-semibold text-[var(--w-text-secondary)]">
            {label}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.96]">
          {title}
        </h1>

        {description && (
          <p className="text-sm sm:text-[15px] text-[var(--w-text-secondary)] mt-3 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}

        {children && (
          <div className="mt-7 pt-5 border-t border-[var(--w-border)]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
