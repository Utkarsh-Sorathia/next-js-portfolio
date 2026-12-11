'use client';

import { useId } from 'react';
import { useChristmas } from './ChristmasContext';

/**
 * Decorative Santa hat, absolutely positioned over an avatar. Size and position are
 * percentages of the avatar box (see `.xmas-hat--*` in christmas.css), so it stays
 * aligned at every breakpoint. The avatar's parent must be `position: relative`.
 */
export default function SantaHat({ variant }: { variant: 'nav' | 'about' | 'chat' | 'lost' }) {
  const { hat } = useChristmas();
  const uid = useId().replace(/:/g, '');
  if (!hat) return null;

  const red = `xmas-hat-red-${uid}`;
  const fur = `xmas-hat-fur-${uid}`;
  const pom = `xmas-hat-pom-${uid}`;

  return (
    <svg
      className={`xmas-hat xmas-hat--${variant}`}
      viewBox="0 0 100 80"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={red} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#F27474" />
          <stop offset="0.45" stopColor="#DC5252" />
          <stop offset="1" stopColor="#9B2C2C" />
        </linearGradient>
        <linearGradient id={fur} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D9DEE5" />
        </linearGradient>
        <radialGradient id={pom} cx="0.38" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D3D8E0" />
        </radialGradient>
      </defs>

      {/* Cone, flopping over to the right */}
      <path
        d="M10 62 C16 34 36 10 62 8 C80 7 91 16 92 30 C86 24 79 23 74 28 C79 38 84 50 88 62 Z"
        fill={`url(#${red})`}
      />
      {/* Fold shadow */}
      <path d="M74 28 C79 38 84 50 88 62 L80 62 C77 50 74 40 70 32 Z" fill="#000" opacity="0.18" />
      {/* Highlight */}
      <path d="M22 54 C27 36 40 20 56 15" stroke="#fff" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Pom-pom */}
      <circle cx="91" cy="32" r="8.5" fill={`url(#${pom})`} />

      {/* Fur brim with a soft, uneven top edge */}
      <rect x="5" y="56" width="90" height="18" rx="9" fill={`url(#${fur})`} />
      <g fill="#FFFFFF">
        <circle cx="14" cy="57.5" r="3.2" />
        <circle cx="26" cy="56.5" r="3.4" />
        <circle cx="39" cy="56.2" r="3.1" />
        <circle cx="52" cy="56.4" r="3.4" />
        <circle cx="65" cy="56.6" r="3.1" />
        <circle cx="78" cy="57" r="3.3" />
        <circle cx="88" cy="58" r="2.8" />
      </g>
      <rect x="5" y="66" width="90" height="8" rx="4" fill="#000" opacity="0.07" />
    </svg>
  );
}
