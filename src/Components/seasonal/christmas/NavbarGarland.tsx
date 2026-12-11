'use client';

import { useChristmas } from './ChristmasContext';
import PineStrip from './PineStrip';

/**
 * Evergreen garland on the navbar's bottom edge, which the lights then hang from.
 * Render right before <ChristmasLights /> (the CSS relies on them being siblings).
 */
export default function NavbarGarland() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <div className="xmas-navbar-garland" aria-hidden="true">
      <PineStrip id="xmas-navbar-pine" />
    </div>
  );
}
