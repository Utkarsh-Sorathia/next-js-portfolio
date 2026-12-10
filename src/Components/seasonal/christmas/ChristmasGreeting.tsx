'use client';

import { useChristmas } from './ChristmasContext';

const Sparkle = ({ className }: { className: string }) => (
  <svg className={`xmas-sparkle ${className}`} viewBox="0 0 10 10" aria-hidden="true" focusable="false">
    <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" />
  </svg>
);

/** Small seasonal badge (shown above the hero heading), with a few gold sparkles. */
export default function ChristmasGreeting() {
  const { greeting } = useChristmas();
  if (!greeting) return null;

  return (
    <div className="xmas-greeting-wrap">
      <p className="xmas-greeting">
        <Sparkle className="xmas-sparkle--1" />
        <Sparkle className="xmas-sparkle--2" />
        <Sparkle className="xmas-sparkle--3" />
        Merry Christmas 2026 <span aria-hidden="true">🎄</span>
      </p>
    </div>
  );
}
