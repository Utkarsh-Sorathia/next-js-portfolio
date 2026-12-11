'use client';

import { useEffect, useRef, useState } from 'react';
import { useChristmas } from './ChristmasContext';
import { SLEIGH_EVENT } from './HeroTreeline';

/** One galloping reindeer silhouette facing right, drawn around (x, y). */
function Reindeer({ x, y, nose = false }: { x: number; y: number; nose?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* legs (gallop: front reaching forward, back kicking out) */}
      <path
        d="M9 3 L17 9 M7 4 L13 11 M-9 3 L-19 8 M-11 2 L-21 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* body, neck, head */}
      <ellipse cx="0" cy="0" rx="13" ry="5.2" />
      <path d="M8 -3 L14 -12 L18 -11 L12 0 Z" />
      <ellipse cx="18.5" cy="-12.5" rx="4.6" ry="2.6" transform="rotate(12 18.5 -12.5)" />
      <path d="M-13 -1 L-17 -4 L-15 0 Z" />
      {/* antlers */}
      <path
        d="M16 -15 L13 -22 M14.5 -18.5 L11 -19.5 M18 -15 L18.5 -22 M18.3 -19 L21.5 -20.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      {nose && <circle cx="23" cy="-11.5" r="1.6" fill="#DC5252" className="xmas-sleigh__nose" />}
    </g>
  );
}

/** Santa, sleigh and three reindeer as a single-colour silhouette (`currentColor`). */
export function SleighArt() {
  return (
    <svg viewBox="0 0 250 64" focusable="false">
      <g fill="currentColor">
        {/* reins */}
        <path
          d="M74 30 Q100 34 118 30 Q140 26 162 25 Q186 24 206 20"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
        {/* sack of presents */}
        <circle cx="30" cy="27" r="9.5" />
        <path d="M26 18 L30 13 L34 18 Z" />
        {/* Santa */}
        <circle cx="52" cy="27" r="8.5" />
        <circle cx="56" cy="15.5" r="4.6" />
        <path d="M52 13 L61 12.5 Q58 5 49 6 Z" />
        <circle cx="48.5" cy="6" r="1.8" />
        {/* sleigh body + curled runner */}
        <path d="M14 47 L72 47 Q80 38 74 30 L60 32 L44 34 L40 24 Q22 20 15 28 Z" />
        <path
          d="M8 40 Q5 52 18 53 L70 53 Q82 53 84 43"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M24 47 L22 53 M62 47 L64 53" stroke="currentColor" strokeWidth="1.6" />
        <Reindeer x={130} y={36} />
        <Reindeer x={172} y={32} />
        <Reindeer x={214} y={27} nose />
      </g>
    </svg>
  );
}

/**
 * Santa's sleigh and reindeer gliding across the hero sky (and past the moon) every
 * ~40s (or right away when the moon is clicked). A soft silhouette: darker against the moon, faintly lit against the night.
 * Decorative only; hidden for reduced-motion users.
 */
export default function SantaSleigh() {
  const { decor } = useChristmas();
  // Bumping the key remounts the sleigh, restarting its flight immediately (moon click).
  const [launch, setLaunch] = useState(0);
  const lastLaunch = useRef(0);

  useEffect(() => {
    const onLaunch = () => {
      // Ignore repeat clicks while a requested flight is still crossing the sky.
      if (Date.now() - lastLaunch.current < 9000) return;
      lastLaunch.current = Date.now();
      setLaunch((n) => n + 1);
    };
    window.addEventListener(SLEIGH_EVENT, onLaunch);
    return () => window.removeEventListener(SLEIGH_EVENT, onLaunch);
  }, []);

  if (!decor) return null;

  return (
    <div
      key={launch}
      className="xmas-sleigh"
      style={launch ? { animationDelay: '0s' } : undefined}
      aria-hidden="true"
    >
      <SleighArt />
    </div>
  );
}
