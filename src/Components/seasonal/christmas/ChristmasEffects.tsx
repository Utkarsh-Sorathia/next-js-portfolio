'use client';

import { usePathname } from 'next/navigation';
import { useChristmas } from './ChristmasContext';
import FestiveTab from './FestiveTab';

/** Snow stays off where it would get in the way: long-form reading and the admin panel. */
const isSnowFreePath = (path: string) => path.startsWith('/admin') || path.startsWith('/blogs/');

/**
 * Page-wide effects, mounted once in the root layout.
 *
 * - Snowfall: pure CSS, two tiled layers of flakes drifting down via `transform` only
 *   (GPU-composited, no JS per frame). Sits at z-index -1, behind all content; the hero,
 *   which has a solid background, gets its own layer from christmas.css via `:has()`.
 * - Glow: a static, very faint red/green/gold wash behind the content (decorations toggle).
 * - Festive tab: Christmas-tree favicon + "come back" title while the tab is hidden.
 */
export default function ChristmasEffects() {
  const { snow, decor } = useChristmas();
  const pathname = usePathname() ?? '/';
  if (pathname.startsWith('/admin')) return null;

  const showSnow = snow && !isSnowFreePath(pathname);

  return (
    <>
      <FestiveTab />
      {decor && <div className="xmas-glow" aria-hidden="true" />}
      {showSnow && (
        <div className="xmas-snow" aria-hidden="true">
          <div className="xmas-snow__layer xmas-snow__layer--far" />
          <div className="xmas-snow__layer xmas-snow__layer--near" />
        </div>
      )}
    </>
  );
}
