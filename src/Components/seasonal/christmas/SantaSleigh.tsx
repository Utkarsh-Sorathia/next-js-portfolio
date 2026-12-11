'use client';

import { useEffect, useRef, useState } from 'react';
import { useChristmas } from './ChristmasContext';
import { SLEIGH_EVENT } from './HeroTreeline';

const RED = '#dc4a4a';
const GOLD = '#f5c76b';

/** One galloping reindeer facing right, drawn around (x, y). `lead` gets the glowing red nose. */
function Reindeer({ x, y, lead = false }: { x: number; y: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* legs (gallop: front reaching forward, back kicking out) */}
      <path
        d="M9 3 L17 9 M7 4 L13 11 M-9 3 L-19 8 M-11 2 L-21 4"
        stroke="#8a5d38"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* body, neck, head, tail */}
      <g fill="#a8764a">
        <ellipse cx="0" cy="0" rx="13" ry="5.2" />
        <path d="M8 -3 L14 -12 L18 -11 L12 0 Z" />
        <ellipse cx="18.5" cy="-12.5" rx="4.6" ry="2.6" transform="rotate(12 18.5 -12.5)" />
        <path d="M-13 -1 L-17 -4 L-15 0 Z" />
      </g>
      {/* antlers */}
      <path
        d="M16 -15 L13 -22 M14.5 -18.5 L11 -19.5 M18 -15 L18.5 -22 M18.3 -19 L21.5 -20.5"
        stroke="#d9b98a"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      {/* harness */}
      <path d="M7 -5 Q5 0 7 5 M-9 -4 L10 -4" stroke="#e05555" strokeWidth="1.5" fill="none" />
      {lead && (
        <g fill="#ff5a5a">
          <circle cx="23" cy="-11.5" r="5" opacity="0.35" />
          <circle cx="23" cy="-11.5" r="2" />
        </g>
      )}
    </g>
  );
}

// Fairy lights along the reins and the sleigh's side: [x, y, hidden on phones]
const LIGHTS: [number, number, boolean][] = [
  [95, 32.4, false], [108, 31.7, true], [148, 26.2, false], [188, 23.4, false],
  [22, 45, false], [34, 46, true], [46, 46.3, false], [58, 45.6, true], [70, 43.5, false],
];
const LIGHT_COLOURS = ['#ff6b6b', '#ffd27a', '#4ade80'];

// Gold sparkles left behind the sleigh: [x, y, radius, opacity, twinkle delay]
const TRAIL: [number, number, number, number, number][] = [
  [-19.9, 40.8, 1.6, 0.76, 0.63], [-11.4, 40.4, 1.7, 0.83, 0.64], [-78.7, 59.5, 0.9, 0.3, 1.22],
  [-18.5, 46.9, 1.6, 0.78, 0.44], [-13.3, 40.9, 1.6, 0.82, 0.34], [-79.4, 60.4, 0.9, 0.29, 1.29],
  [-69.5, 43.1, 1.0, 0.37, 0.5], [-55.4, 54.6, 1.1, 0.48, 1.37], [-75.8, 40.5, 0.9, 0.32, 0.97],
  [-59.1, 50.0, 1.1, 0.45, 0.28], [-42.2, 40.6, 1.3, 0.59, 1.5], [-74.6, 52.4, 0.9, 0.33, 0.48],
  [-78.0, 53.3, 0.9, 0.31, 1.41], [-73.3, 51.2, 0.9, 0.34, 0.66], [-53.0, 47.8, 1.2, 0.5, 0.26],
  [-26.8, 52.0, 1.5, 0.71, 0.07], [1.9, 45.9, 1.8, 0.94, 0.45], [-47.6, 48.3, 1.2, 0.55, 0.55],
  [-84.8, 43.5, 0.8, 0.25, 0.66], [-16.5, 48.0, 1.6, 0.79, 0.44], [-31.6, 51.6, 1.4, 0.67, 0.51],
  [-49.6, 57.3, 1.2, 0.53, 0.16], [-0.2, 42.1, 1.8, 0.92, 1.22], [-54.4, 43.8, 1.2, 0.49, 0.53],
  [-13.8, 45.5, 1.6, 0.81, 0.07], [-61.2, 59.1, 1.1, 0.44, 1.53], [-64.2, 61.1, 1.0, 0.41, 0.03],
  [-25.2, 54.1, 1.5, 0.72, 1.24], [-36.6, 55.8, 1.4, 0.63, 0.99], [-70.9, 45.6, 1.0, 0.36, 0.31],
  [-39.6, 41.5, 1.3, 0.61, 0.61], [-82.1, 47.1, 0.8, 0.27, 0.02], [2.1, 41.5, 1.8, 0.94, 1.25],
  [-32.2, 44.0, 1.4, 0.67, 0.16],
];

/**
 * Santa in a red sleigh with three reindeer, fairy lights, a lantern and a short trail of
 * gold sparkles (drawn to the left of the viewBox, so the svg needs `overflow: visible`).
 */
export function SleighArt() {
  return (
    <svg viewBox="0 0 250 64" focusable="false">
      {TRAIL.map(([x, y, r, opacity, delay], i) => (
        // The twinkle animates the group, so each sparkle keeps its own faded opacity.
        <g key={i} className={`xmas-sleigh__twinkle${i % 2 ? ' xmas-sleigh__extra' : ''}`} style={{ animationDelay: `-${delay}s` }}>
          <circle cx={x} cy={y} r={r} fill={i % 3 ? GOLD : '#fff3cf'} opacity={opacity} />
        </g>
      ))}

      {/* reins */}
      <path d="M74 30 Q100 34 118 30 Q140 26 162 25 Q186 24 206 20" stroke="#e0b45e" strokeWidth="1.1" fill="none" />

      {/* sack of presents */}
      <path d="M26 18 L30 13 L34 18 Z" fill="#8a6238" />
      <circle cx="30" cy="27" r="9.5" fill="#8a6238" />
      <path d="M25.5 18.5 H34.5" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />

      {/* Santa: coat, belt, face, beard, hat */}
      <circle cx="52" cy="27" r="8.5" fill={RED} />
      <path d="M44 29.5 Q52 33 60 29.5" stroke="#1f1f23" strokeWidth="1.8" fill="none" />
      <circle cx="56" cy="15.5" r="4.6" fill="#f2c6a0" />
      <path d="M52.2 17 Q53 23 58 22.5 Q62 20.5 60.3 17 Q57 19 52.2 17 Z" fill="#fff" />
      <path d="M52 13 L61 12.5 Q58 5 49 6 Z" fill={RED} />
      <path d="M51.6 13.2 L61.2 12.7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="48.5" cy="6" r="2.1" fill="#fff" />

      {/* sleigh body, gold trim and curled runner */}
      <path d="M14 47 L72 47 Q80 38 74 30 L60 32 L44 34 L40 24 Q22 20 15 28 Z" fill="#b02e35" />
      <g stroke={GOLD} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 28 Q22 20 40 24 L44 34 L60 32 L74 30" strokeWidth="1.7" />
        <path d="M19 41 Q45 45 72 40" strokeWidth="1.2" opacity="0.8" />
        <path d="M8 40 Q5 52 18 53 L70 53 Q82 53 84 43" strokeWidth="2.2" />
        <path d="M24 47 L22 53 M62 47 L64 53" strokeWidth="1.6" />
      </g>

      <Reindeer x={130} y={36} />
      <Reindeer x={172} y={32} />
      <Reindeer x={214} y={27} lead />

      {LIGHTS.map(([x, y, extra], i) => (
        <g
          key={i}
          className={`xmas-sleigh__twinkle${extra ? ' xmas-sleigh__extra' : ''}`}
          style={{ animationDelay: `${(-i * 0.35).toFixed(2)}s` }}
          fill={LIGHT_COLOURS[i % 3]}
        >
          <circle cx={x} cy={y} r="4.6" opacity="0.3" />
          <circle cx={x} cy={y} r="1.7" />
        </g>
      ))}

      {/* lantern on the front */}
      <g fill="#ffd27a">
        <circle cx="80" cy="33" r="12" opacity="0.14" />
        <circle cx="80" cy="33" r="7" opacity="0.28" />
        <circle cx="80" cy="33" r="2.4" fill="#ffe9b0" />
      </g>
    </svg>
  );
}

/**
 * Santa's sleigh and reindeer gliding across the hero sky (and past the moon) every
 * 30s (or right away when the moon is clicked). Fewer lights and sparkles on phones, where he is smaller.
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
      // (Flight times match the xmas-sleigh-fly keyframes in christmas.css.)
      const flightMs = window.innerWidth >= 768 ? 18_000 : 9_000;
      if (Date.now() - lastLaunch.current < flightMs) return;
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
      <span className="xmas-sleigh__ho">
        <span>Ho ho ho!</span>
      </span>
      <SleighArt />
    </div>
  );
}
