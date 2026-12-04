'use client';

import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: string;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    function calc() {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
      return {
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      };
    }
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hrs', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.mins },
    { label: 'Sec', value: timeLeft.secs },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-2 sm:gap-3">
          <div className="text-center bg-[var(--w-bg)] border border-[var(--w-border)] rounded-xl px-3 py-2 min-w-[54px]">
            <div className="font-mono font-semibold text-xl sm:text-2xl text-[var(--w-text)] tabular-nums leading-none">
              {String(u.value).padStart(2, '0')}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--w-text-muted)] mt-1">
              {u.label}
            </div>
          </div>
          {i < units.length - 1 && (
            <span className="text-[var(--w-text-muted)] font-mono text-lg leading-none">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
