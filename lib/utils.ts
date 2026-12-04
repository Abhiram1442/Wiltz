// lib/utils.ts — Utility helpers

import { TyreCompound, RaceStatus, RaceEventType, DriverStatus } from '@/types/f1';

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getTyreColor(compound: TyreCompound): string {
  switch (compound) {
    case 'SOFT': return 'text-red-600';
    case 'MEDIUM': return 'text-amber-600';
    case 'HARD': return 'text-gray-800';
    case 'INTERMEDIATE': return 'text-emerald-600';
    case 'WET': return 'text-blue-600';
  }
}

export function getTyreBg(compound: TyreCompound): string {
  switch (compound) {
    case 'SOFT': return 'bg-red-600';
    case 'MEDIUM': return 'bg-amber-400';
    case 'HARD': return 'bg-white border border-gray-300';
    case 'INTERMEDIATE': return 'bg-emerald-600';
    case 'WET': return 'bg-blue-600';
  }
}

export function getTyreTextColor(compound: TyreCompound): string {
  switch (compound) {
    case 'HARD': return 'text-gray-900';
    case 'MEDIUM': return 'text-black';
    default: return 'text-white';
  }
}

export function getRaceStatusColor(status: RaceStatus): string {
  switch (status) {
    case 'GREEN_FLAG': return 'bg-emerald-600 text-white';
    case 'SAFETY_CAR': return 'bg-amber-400 text-black';
    case 'VIRTUAL_SAFETY_CAR': return 'bg-amber-300 text-black';
    case 'RED_FLAG': return 'bg-red-600 text-white';
    case 'FORMATION_LAP': return 'bg-blue-600 text-white';
    case 'FINISHED': return 'bg-gray-600 text-white';
    case 'CANCELLED': return 'bg-gray-700 text-white';
    default: return 'bg-gray-600 text-white';
  }
}

export function getRaceStatusLabel(status: RaceStatus): string {
  switch (status) {
    case 'NOT_STARTED': return 'NOT STARTED';
    case 'FORMATION_LAP': return 'FORMATION LAP';
    case 'GREEN_FLAG': return 'GREEN FLAG';
    case 'SAFETY_CAR': return 'SAFETY CAR';
    case 'VIRTUAL_SAFETY_CAR': return 'VIRTUAL SAFETY CAR';
    case 'RED_FLAG': return 'RED FLAG';
    case 'FINISHED': return 'FINISHED';
    case 'CANCELLED': return 'CANCELLED';
  }
}

export function getEventTypeColor(type: RaceEventType): string {
  switch (type) {
    case 'OVERTAKE': return 'text-emerald-700';
    case 'PIT_STOP': return 'text-blue-700';
    case 'FASTEST_LAP': return 'text-purple-700';
    case 'YELLOW_FLAG': return 'text-amber-700';
    case 'SAFETY_CAR': return 'text-amber-700';
    case 'VIRTUAL_SAFETY_CAR': return 'text-amber-700';
    case 'RED_FLAG': return 'text-red-700';
    case 'PENALTY': return 'text-orange-700';
    case 'RACE_START': return 'text-emerald-700';
    case 'RACE_FINISH': return 'text-f1-red';
    case 'GREEN_FLAG': return 'text-emerald-700';
    case 'LAP': return 'text-gray-600';
    default: return 'text-gray-700';
  }
}

export function getEventTypeBadge(type: RaceEventType): string {
  switch (type) {
    case 'OVERTAKE': return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    case 'PIT_STOP': return 'bg-blue-50 text-blue-800 border border-blue-200';
    case 'FASTEST_LAP': return 'bg-purple-50 text-purple-800 border border-purple-200';
    case 'YELLOW_FLAG': return 'bg-amber-50 text-amber-800 border border-amber-200';
    case 'SAFETY_CAR': return 'bg-amber-100 text-amber-900 border border-amber-300';
    case 'RED_FLAG': return 'bg-red-50 text-red-800 border border-red-200';
    case 'PENALTY': return 'bg-orange-50 text-orange-800 border border-orange-200';
    case 'RACE_START': return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    case 'GREEN_FLAG': return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    default: return 'bg-gray-100 text-gray-700 border border-gray-200';
  }
}

export function getEventTypeLabel(type: RaceEventType): string {
  return type.replace(/_/g, ' ');
}

export function getDriverStatusColor(status: DriverStatus): string {
  switch (status) {
    case 'RUNNING': return 'text-emerald-700';
    case 'PIT': return 'text-blue-700';
    case 'OUT': return 'text-gray-500';
    case 'DNF': return 'text-red-600';
    case 'DSQ': return 'text-orange-600';
    case 'DNS': return 'text-gray-500';
  }
}

export function formatPositionChange(current: number, previous: number): {
  symbol: string;
  label: string;
  color: string;
  gained: number;
} {
  const diff = previous - current;
  if (diff > 0) {
    return { symbol: '↑', label: `+${diff}`, color: 'text-emerald-700', gained: diff };
  } else if (diff < 0) {
    return { symbol: '↓', label: `${diff}`, color: 'text-red-600', gained: diff };
  }
  return { symbol: '—', label: '—', color: 'text-gray-400', gained: 0 };
}

export function formatLapTime(time: string): string {
  return time;
}

export function formatCountdown(targetDate: string): string {
  const target = new Date(targetDate);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return 'RACE STARTED';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });
}

export function formatShortDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
