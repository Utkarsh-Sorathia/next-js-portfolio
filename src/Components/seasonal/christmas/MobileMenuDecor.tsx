'use client';

import { useChristmas } from './ChristmasContext';
import { MenuForest } from './HeroTreeline';

/** Gold shimmer over the thin divider above "Blogs". The link must be `position: relative`. */
export function MenuDivider() {
  const { decor } = useChristmas();
  if (!decor) return null;
  return <span className="xmas-menu-divider" aria-hidden="true" />;
}

// Hand-placed so the flakes stay near the edges, away from the centred labels.
const FLAKES = [
  { left: 6, size: 3, duration: 15, delay: 0 },
  { left: 14, size: 2, duration: 19, delay: -7 },
  { left: 22, size: 3.5, duration: 17, delay: -12 },
  { left: 31, size: 2, duration: 21, delay: -3 },
  { left: 69, size: 2.5, duration: 20, delay: -15 },
  { left: 77, size: 3.5, duration: 16, delay: -5 },
  { left: 86, size: 2, duration: 18, delay: -10 },
  { left: 94, size: 3, duration: 22, delay: -17 },
];

/** A few slow flakes; the nearest positioned ancestor should clip them. */
export function MenuFlakes() {
  return (
    <>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="xmas-menu-flake"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </>
  );
}

/**
 * Snowy pines along the bottom of the open mobile menu, with a few slow flakes behind the
 * links. Adds a little height of its own so "Blogs" isn't sitting on the trees. The drawer
 * must be `relative overflow-hidden` and its <nav> must be `relative z-1`.
 */
export function MenuScene() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <div className="xmas-menu-scene" aria-hidden="true">
      <MenuFlakes />
      <MenuForest />
    </div>
  );
}
