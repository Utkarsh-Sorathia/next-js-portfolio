'use client';

import { useChristmas } from './ChristmasContext';

const COLOURS = ['red', 'gold', 'green'] as const;

/**
 * Small bauble to the left of a link; the current page gets a gold star instead.
 * - `menu` (open mobile menu) and `nav` (desktop navbar) are absolutely positioned, so the
 *   label doesn't move. The label's wrapper must be `position: relative`.
 * - `inline` (footer links) sits in the text flow like a bullet.
 * - `tile` (search palette) is centred by its parent, in place of the row's icon.
 */
export default function LinkOrnament({
  index,
  active = false,
  variant,
}: {
  index: number;
  active?: boolean;
  variant: 'menu' | 'nav' | 'inline' | 'tile';
}) {
  const { decor } = useChristmas();
  if (!decor) return null;

  if (active) {
    return (
      <svg className={`xmas-link-star xmas-link-star--${variant}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 1.5 L15.1 8.4 L22.6 9.2 L17 14.2 L18.6 21.6 L12 17.8 L5.4 21.6 L7 14.2 L1.4 9.2 L8.9 8.4 Z" />
      </svg>
    );
  }

  return (
    <span
      className={`xmas-link-bauble xmas-link-bauble--${variant} xmas-ornament--${COLOURS[index % COLOURS.length]}`}
      aria-hidden="true"
    />
  );
}
