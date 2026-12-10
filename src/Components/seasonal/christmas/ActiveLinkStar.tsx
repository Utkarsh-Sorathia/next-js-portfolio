'use client';

import { useChristmas } from './ChristmasContext';

/** Tiny gold star under the active navbar link. The link must be `position: relative`. */
export default function ActiveLinkStar() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <svg className="xmas-navstar" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" />
    </svg>
  );
}
