'use client';

import { useChristmas } from './ChristmasContext';

/**
 * Small gold cap + hook that turns a round element (e.g. a timeline dot) into a bauble.
 * Absolutely positioned: the caller passes where the top-centre of the circle is.
 */
export default function OrnamentCap({ className = '' }: { className?: string }) {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <svg className={`xmas-orncap ${className}`} viewBox="0 0 16 14" aria-hidden="true" focusable="false">
      <path d="M8 1.2 C5.8 1.2 5.8 4.4 8 4.4 C10.2 4.4 10.2 1.2 8 1.2 Z" fill="none" stroke="#F5C76B" strokeWidth="1.2" />
      <rect x="3.5" y="4.6" width="9" height="6.2" rx="1.4" fill="#E0B45E" />
      <rect x="5" y="5.2" width="1.6" height="4.4" rx="0.8" fill="#FFF3D1" opacity="0.7" />
      <rect x="3.5" y="9.4" width="9" height="1.4" rx="0.7" fill="#000" opacity="0.25" />
    </svg>
  );
}
