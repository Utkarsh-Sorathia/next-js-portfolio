'use client';

import { useChristmas } from './ChristmasContext';
import { useHolidayMoment } from './useHolidayMoment';

const Sparkle = ({ className }: { className: string }) => (
  <svg className={`xmas-sparkle ${className}`} viewBox="0 0 10 10" aria-hidden="true" focusable="false">
    <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" />
  </svg>
);

/** The badge changes by itself on 24 and 25 December (Indian time). */
const SPECIAL_DAYS: Partial<Record<string, { text: string; emoji: string }>> = {
  eve: { text: "It's Christmas Eve!", emoji: '🎅' },
  day: { text: 'Merry Christmas!', emoji: '🎄' },
};
const DEFAULT_BADGE = { text: 'Merry Christmas 2026', emoji: '🎄' };

/** Small seasonal badge (shown above the hero heading), with a few gold sparkles. */
export default function ChristmasGreeting() {
  const { greeting } = useChristmas();
  const badge = SPECIAL_DAYS[useHolidayMoment()] ?? DEFAULT_BADGE;
  if (!greeting) return null;

  return (
    <div className="xmas-greeting-wrap">
      <p className="xmas-greeting">
        <Sparkle className="xmas-sparkle--1" />
        <Sparkle className="xmas-sparkle--2" />
        <Sparkle className="xmas-sparkle--3" />
        {badge.text} <span aria-hidden="true">{badge.emoji}</span>
      </p>
    </div>
  );
}
