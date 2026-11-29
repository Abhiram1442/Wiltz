// lib/calendar-utils.ts — Add-to-calendar helpers for F1 race events

import type { Race } from '@/types/f1';
import { CIRCUITS_2026 } from '@/lib/f1-2026-data';

/**
 * Format a Date to Google Calendar's required YYYYMMDDTHHMMSSZ format.
 */
function toGoogleDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/**
 * Format a Date to ICS DTSTART/DTEND format: YYYYMMDDTHHMMSSZ
 */
function toICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/**
 * Generate a Google Calendar event URL for a race.
 */
export function generateGoogleCalendarUrl(race: Race): string {
  const circuit = CIRCUITS_2026[race.circuitId];
  const start = new Date(race.startTime);
  // F1 races typically last ~2 hours
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `F1: ${race.name}`,
    dates: `${toGoogleDate(start)}/${toGoogleDate(end)}`,
    details: [
      `Round ${race.round} of the 2026 FIA Formula One World Championship`,
      circuit ? `Circuit: ${circuit.name}` : '',
      circuit ? `Track Length: ${circuit.trackLength} km | Laps: ${circuit.laps}` : '',
      'Watch live on F1 TV or your local broadcaster.',
    ].filter(Boolean).join('\n'),
    location: circuit ? `${circuit.name}, ${circuit.city}, ${race.country}` : race.country,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generate ICS (iCalendar) file content for a race.
 */
export function generateICSContent(race: Race): string {
  const circuit = CIRCUITS_2026[race.circuitId];
  const start = new Date(race.startTime);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const now = new Date();

  const description = [
    `Round ${race.round} of the 2026 FIA Formula One World Championship`,
    circuit ? `Circuit: ${circuit.name}` : '',
    circuit ? `Track Length: ${circuit.trackLength} km | Laps: ${circuit.laps}` : '',
  ].filter(Boolean).join('\\n');

  const location = circuit
    ? `${circuit.name}\\, ${circuit.city}\\, ${race.country}`
    : race.country;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WILTZ F1//Race Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `DTSTAMP:${toICSDate(now)}`,
    `UID:${race.id}@wiltz-f1`,
    `SUMMARY:F1: ${race.name}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    `DESCRIPTION:F1: ${race.name} starts in 30 minutes`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

/**
 * Trigger an ICS file download for a race.
 */
export function downloadICS(race: Race): void {
  const content = generateICSContent(race);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `f1-${race.shortName.toLowerCase().replace(/\s+/g, '-')}-2026.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
