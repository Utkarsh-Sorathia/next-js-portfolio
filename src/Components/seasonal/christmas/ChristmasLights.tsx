'use client';

import { useChristmas } from './ChristmasContext';

const COLORS = ['red', 'gold', 'green'] as const;
const BULBS = 24;

/**
 * A thin string of warm lights along the navbar's bottom edge (inside its padding).
 * Absolutely positioned (no layout impact) and never receives pointer events.
 * Every other bulb is hidden on small screens (christmas.css).
 */
export default function ChristmasLights() {
  const { lights } = useChristmas();
  if (!lights) return null;

  return (
    <div className="xmas-lights" aria-hidden="true">
      {Array.from({ length: BULBS }, (_, i) => (
        <span key={i} className="xmas-lights__seg">
          <svg className="xmas-lights__wire" viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M0 1 Q50 11 100 1" vectorEffect="non-scaling-stroke" />
          </svg>
          <span
            className={`xmas-lights__bulb xmas-lights__bulb--${COLORS[i % COLORS.length]}`}
            style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}
          />
        </span>
      ))}
    </div>
  );
}
