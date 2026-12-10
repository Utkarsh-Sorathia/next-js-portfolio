'use client';

import { useChristmas } from './ChristmasContext';

/**
 * A soft layer of snow resting on a card's top edge. Placed inside CardBox, which is
 * `relative` + `overflow-hidden`, so it follows the card's rounded corners.
 */
export default function SnowCap({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <svg className={`xmas-snowcap${size === 'sm' ? ' xmas-snowcap--sm' : ''}`} viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        d="M0 0 H300 V5 C292 5 290 9 284 9 C278 9 277 5 268 5 C258 5 257 11 249 11 C242 11 240 6 230 6
           C220 6 219 8 210 8 C201 8 200 5 190 5 C181 5 179 12 171 12 C163 12 162 6 152 6 C143 6 141 8 132 8
           C124 8 122 5 112 5 C103 5 101 10 93 10 C85 10 84 6 74 6 C65 6 63 9 54 9 C46 9 45 5 36 5
           C27 5 25 11 17 11 C10 11 8 6 0 6 Z"
        fill="#F1F4F8"
        fillOpacity="0.92"
      />
    </svg>
  );
}
